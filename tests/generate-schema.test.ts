import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const rootDir = join(dirname(fileURLToPath(import.meta.url)), "..");

function readGeneratedSchema() {
    const pkg = JSON.parse(readFileSync(join(rootDir, "package.json"), "utf-8"));
    const schemaPath = join(rootDir, "schemas", pkg.version, "schema.json");
    return JSON.parse(readFileSync(schemaPath, "utf-8"));
}

/** Follows a chain of `$ref`s (e.g. a named `...Props` wrapper pointing at an `External_*` definition). */
function resolveRef(schema, node) {
    while (node.$ref) {
        node = schema.definitions[node.$ref.replace("#/definitions/", "")];
    }
    return node;
}

describe("generate-schema script", () => {
    it(
        "resolves external PixiJS option types instead of leaving them fully unconstrained",
        () => {
            // Regression coverage: `props?: ImageSpriteOptions` (from `@drincs/pixi-vn`) used to
            // fall back to `{}` (accept anything) because the generator only walked types
            // declared in this package's own `src/schema`, never into external packages. That
            // let a typo like `props: { x: "asd" }` through validation completely silently.
            execFileSync("node", ["scripts/generate-schema.mjs"], { cwd: rootDir, stdio: "pipe" });
            const schema = readGeneratedSchema();

            const imageShow = schema.definitions.PixiVNJsonCanvasImageVideoShow;
            expect(imageShow).toBeDefined();

            const resolvedProps = resolveRef(schema, imageShow.properties.props);

            expect(resolvedProps.properties.x).toEqual({ type: "number" });
            expect(resolvedProps.properties.y).toEqual({ type: "number" });

            const animatedSpriteShow = schema.definitions.PixiVNJsonCanvasAnimatedSpriteShow;
            expect(animatedSpriteShow.properties.type.const).toBe("asprite");
            expect(animatedSpriteShow.properties.operationType.const).toBe("show");
        },
        30_000,
    );

    it("rejects unknown keys on external PixiJS option types (e.g. a typo'd prop name)", () => {
        // Regression coverage: `buildExternalObjectSchema` enumerated the real property list of
        // types like `ImageContainerOptions` (so `xAlign`/`yAlign` etc. were individually typed),
        // but never set `additionalProperties: false` on the resulting object schema. A typo'd
        // key — e.g. `# show imagecontainer james [...] xAlin 0.5` instead of `xAlign` — was
        // therefore a perfectly valid "extra" property as far as JSON Schema/ajv were concerned,
        // so it silently did nothing at runtime with no warning anywhere in the pipeline.
        const schema = readGeneratedSchema();

        const containerShow = schema.definitions.PixiVNJsonCanvasImageContainerShow;
        expect(containerShow).toBeDefined();

        const resolvedProps = resolveRef(schema, containerShow.properties.props);

        expect(resolvedProps.properties.xAlign).toBeDefined();
        expect(resolvedProps.properties.xAlin).toBeUndefined();
        expect(resolvedProps.additionalProperties).toBe(false);
    });

    it("uses Anime.js playback options and exact sequence tuple shapes", () => {
        const { definitions } = readGeneratedSchema();
        const { properties } = definitions.PixiVNJsonAnimateBaseOptions;
        expect(properties).toHaveProperty("loopDelay");
        expect(properties).toHaveProperty("spring");
        expect(properties).not.toHaveProperty("repeat");
        const [single, withOptions] =
            definitions.PixiVNJsonAnimateSequence.properties.sequence.items.anyOf;
        expect(single).toMatchObject({ type: "array", minItems: 1, maxItems: 1 });
        expect(withOptions).toMatchObject({ type: "array", minItems: 2, maxItems: 2 });
        const schema = { definitions };
        const options = resolveRef(schema, withOptions.items[1]);
        expect(options.properties).toHaveProperty("position");
        expect(options.properties).not.toHaveProperty("at");
    });

    it("marks the old animation shapes as deprecated and keeps the new ones", () => {
        const { definitions } = readGeneratedSchema();
        expect(definitions.PixiVNJsonAnimateBase.deprecated).toBe(true);
        expect(definitions.PixiVNJsonAnimateSequence.deprecated).toBe(true);
        expect(definitions.PixiVNJsonAnimate.deprecated).toBeUndefined();
        expect(definitions.PixiVNJsonAnimate.required).toEqual(["type", "alias", "props"]);
        expect(definitions.PixiVNJsonTimeline.required).toEqual(["type", "steps"]);
        expect(definitions.PixiVNJsonCanvasAnimate.anyOf).toHaveLength(4);
    });

    it("types the options of `props` and still accepts any property to animate", () => {
        // `props` is `Keyframes & options`: a plain `allOf` of an open record and a closed options
        // object would reject every property to animate (`x`, `alpha`, ...).
        const schema = readGeneratedSchema();
        for (const props of [
            resolveRef(schema, schema.definitions.PixiVNJsonAnimate.properties.props),
            resolveRef(schema, schema.definitions.PixiVNJsonTimelineAdd.properties.props),
        ]) {
            expect(props.allOf).toBeUndefined();
            expect(props.additionalProperties).toBe(true);
            expect(props.properties).toHaveProperty("duration");
            expect(props.properties).toHaveProperty("ease");
            // The interpreter sets the Anime.js id of every animation (see withAnimationId).
            expect(props.properties.id).toBe(false);
        }
    });

    it("rejects an `id` in the options of animations, effects and transitions", () => {
        const { definitions } = readGeneratedSchema();
        for (const name of [
            "PixiVNJsonAnimateBaseOptions",
            "PixiVNJsonAnimateSequenceOptions",
            "External_ShakeEffectProps_d1",
            "External_MoveInOutProps_d1",
        ]) {
            expect(definitions[name].properties.id).toBe(false);
        }
    });

    it("de-duplicates repeated external types via $ref instead of ballooning the schema", () => {
        // Regression guard: before de-duplicating identical named external types (the same
        // `SpriteOptions`-derived shape appears under image show/edit, inside
        // `ImageContainerOptions<T>`, ...) into a shared `$ref`, inlining a fresh copy at every
        // use site blew the schema up from ~450KB to over 22MB.
        const schema = readGeneratedSchema();
        const sizeInBytes = Buffer.byteLength(JSON.stringify(schema), "utf-8");
        expect(sizeInBytes).toBeLessThan(5 * 1024 * 1024);

        const externalDefinitionCount = Object.keys(schema.definitions).filter((key) =>
            key.startsWith("External_"),
        ).length;
        expect(externalDefinitionCount).toBeGreaterThan(0);
    });
});
