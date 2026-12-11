import type { PixiVNJsonOperation } from "@drincs/pixi-vn-json/schema";

/** The label step an operation runs in. */
export interface PixiVNJsonStepContext {
    /** The id of the label. */
    labelId: string;
    /** The index of the step in the label, from 0. */
    stepIndex: number;
}

/** The parts of an Anime.js `id` given by {@link getAnimationId}. */
export interface PixiVNJsonAnimationIdParts extends PixiVNJsonStepContext {
    /** The effect or transition type (`shake`, `movein`, ...), `animate` or `timeline`. */
    name: string;
}

const SEPARATOR = " - ";

/**
 * The Anime.js `id` of the animation that an operation starts in a label step:
 * `"{label id} - {name} - {step index}"`, for example `"start - shake - 4"`. The id lets the
 * AnimatorKit editor find the animation, and the step that wrote it.
 */
export function getAnimationId({ labelId, name, stepIndex }: PixiVNJsonAnimationIdParts): string {
    return [labelId, name, stepIndex].join(SEPARATOR);
}

/**
 * Reads an id written by {@link getAnimationId}. Ids that Pixi'VN derives from it for the other
 * animations of a transition (`"start - movein - 4 (old out)"`) are not read.
 */
export function parseAnimationId(id: string): PixiVNJsonAnimationIdParts | undefined {
    const parts = id.split(SEPARATOR);
    if (parts.length < 3) return undefined;
    const step = parts.pop() as string;
    const name = parts.pop() as string;
    if (!/^\d+$/.test(step) || !name) return undefined;
    return { labelId: parts.join(SEPARATOR), name, stepIndex: Number(step) };
}

/** The name an operation's animation gets in its id, or `undefined` if it starts no animation. */
export function getAnimationName(operation: PixiVNJsonOperation): string | undefined {
    const value = operation as { type: string; transition?: { type?: unknown } };
    switch (value.type) {
        case "animate":
            return "animate";
        case "animate-sequence":
        case "timeline":
            return "timeline";
        case "image":
        case "video":
        case "asprite":
        case "imagecontainer":
        case "text":
        case "canvaselement":
            return typeof value.transition?.type === "string" ? value.transition.type : undefined;
        default:
            return EFFECT_TYPES.has(value.type) ? value.type : undefined;
    }
}

const EFFECT_TYPES = new Set([
    "shake",
    "bounce",
    "pulse",
    "hop",
    "wiggle",
    "nod",
    "sway",
    "punch",
    "glitch",
    "chromatic-aberration",
    "shockwave",
    "radial-blur",
    "blur-pulse",
    "vignette-pulse",
    "desaturate",
    "glow-pulse",
]);

/**
 * Returns a copy of `operation` whose animation has the `id` given by {@link getAnimationId}: in
 * the `props` of an animation or effect, in the options of a sequence or timeline, in the
 * `transition.props` of a show or remove. An `id` written in the operation is replaced.
 */
export function withAnimationId<T extends PixiVNJsonOperation>(
    operation: T,
    context: PixiVNJsonStepContext,
): T {
    const name = getAnimationName(operation);
    if (name === undefined) return operation;
    const id = getAnimationId({ ...context, name });
    const value = operation as Record<string, unknown> & {
        type: string;
        transition?: Record<string, unknown>;
    };
    const merge = (object: unknown) => ({ ...(isObject(object) ? object : {}), id });
    switch (value.type) {
        case "animate":
            return ("props" in value
                ? { ...value, props: merge(value.props) }
                : { ...value, options: merge(value.options) }) as unknown as T;
        case "animate-sequence":
        case "timeline":
            return { ...value, options: merge(value.options) } as unknown as T;
        default:
            if (value.transition) {
                return {
                    ...value,
                    transition: { ...value.transition, props: merge(value.transition.props) },
                } as unknown as T;
            }
            return { ...value, props: merge(value.props) } as unknown as T;
    }
}

function isObject(value: unknown): value is Record<string, unknown> {
    return !!value && typeof value === "object" && !Array.isArray(value);
}
