import {
    getAnimationId,
    parseAnimationId,
    withAnimationId,
} from "@/interpreter/animation-id";
import LabelJson from "@/interpreter/LabelJson";
import { runOperation } from "@/interpreter/operation-utility";
import type { PixiVNJsonOperation } from "@/schema";
import { canvas, effects, transitions } from "@drincs/pixi-vn/canvas";
import { afterEach, expect, test, vi } from "vitest";

afterEach(() => {
    vi.restoreAllMocks();
});

const context = { labelId: "start", stepIndex: 4 };

test("getAnimationId and parseAnimationId read each other", () => {
    expect(getAnimationId({ labelId: "start", name: "shake", stepIndex: 4 })).toBe("start - shake - 4");
    expect(parseAnimationId("start_|_c-0 - chromatic-aberration - 12")).toEqual({
        labelId: "start_|_c-0",
        name: "chromatic-aberration",
        stepIndex: 12,
    });
    expect(parseAnimationId("intro - part 2 - movein - 0")?.labelId).toBe("intro - part 2");
});

test("parseAnimationId ignores ids that are not step ids", () => {
    expect(parseAnimationId("start - movein - 4 (old out)")).toBeUndefined();
    expect(parseAnimationId("intro - hero lift")).toBeUndefined();
    expect(parseAnimationId("hero")).toBeUndefined();
});

test("withAnimationId puts the id where each operation keeps its animation options", () => {
    const cases: [PixiVNJsonOperation, unknown][] = [
        [
            { type: "animate", alias: "hero", props: { x: 1, id: "mine" } },
            { type: "animate", alias: "hero", props: { x: 1, id: "start - animate - 4" } },
        ],
        [
            { type: "animate", alias: "hero", keyframes: { x: 1 } } as never,
            { type: "animate", alias: "hero", keyframes: { x: 1 }, options: { id: "start - animate - 4" } },
        ],
        [
            { type: "timeline", steps: [] } as never,
            { type: "timeline", steps: [], options: { id: "start - timeline - 4" } },
        ],
        [{ type: "shake", alias: "bg" }, { type: "shake", alias: "bg", props: { id: "start - shake - 4" } }],
        [
            {
                type: "image",
                operationType: "show",
                alias: "james",
                transition: { type: "movein", props: { direction: "right" } },
            },
            {
                type: "image",
                operationType: "show",
                alias: "james",
                transition: { type: "movein", props: { direction: "right", id: "start - movein - 4" } },
            },
        ],
    ];
    for (const [operation, expected] of cases) {
        const before = structuredClone(operation);
        expect(withAnimationId(operation, context)).toEqual(expected);
        expect(operation).toEqual(before);
    }
});

test("withAnimationId leaves operations that start no animation unchanged", () => {
    const show = { type: "image", operationType: "show", alias: "bg" } as PixiVNJsonOperation;
    expect(withAnimationId(show, context)).toBe(show);
    const sound = { type: "sound", operationType: "play", alias: "bgm" } as PixiVNJsonOperation;
    expect(withAnimationId(sound, context)).toBe(sound);
});

test("runOperation without a step context passes the operation unchanged", async () => {
    const spy = vi.spyOn(effects, "shakeEffect").mockResolvedValue(["ticker"]);
    await runOperation({ type: "shake", alias: "bg", props: { duration: 1 } }, {});
    expect(spy).toHaveBeenCalledWith("bg", { duration: 1 }, undefined);
});

test("a label step gives its animations the id of the label, the name and the step", async () => {
    const shake = vi.spyOn(effects, "shakeEffect").mockResolvedValue(["ticker"]);
    const animate = vi.spyOn(canvas, "animate").mockReturnValue(undefined as never);
    const label = new LabelJson("intro", [
        { operations: [{ type: "animate", alias: "hero", props: { y: 100, duration: 1 } }] },
        { operations: [{ type: "shake", alias: "bg" }] },
    ]);
    await label.getStepById(0)?.({}, { labelId: "intro" });
    await label.steps[1]({}, { labelId: "intro" });
    expect(animate).toHaveBeenCalledWith(
        "hero",
        { y: 100, duration: 1, id: "intro - animate - 0" },
        undefined,
    );
    expect(shake).toHaveBeenCalledWith("bg", { id: "intro - shake - 1" }, undefined);
});

test("a show transition gets the id of its step", async () => {
    vi.spyOn(canvas, "find").mockReturnValue(undefined);
    const moveIn = vi.spyOn(transitions, "moveIn").mockResolvedValue(["ticker"]);
    const label = new LabelJson("intro", [
        {
            operations: [
                {
                    type: "image",
                    operationType: "show",
                    alias: "james",
                    url: "james",
                    transition: { type: "movein", props: { direction: "right" } },
                },
            ],
        },
    ]);
    await label.getStepById(0)?.({}, { labelId: "intro" });
    expect(moveIn).toHaveBeenCalledWith(
        expect.objectContaining({ alias: "james" }),
        { direction: "right", id: "intro - movein - 0" },
        undefined,
    );
});
