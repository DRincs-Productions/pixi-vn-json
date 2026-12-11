import type { CanvasBaseInterface, ImageSprite } from "@drincs/pixi-vn";
import type {
    AnimationOptions,
    Keyframes,
    SegmentOptions,
    SequenceOptions,
    TimingOptions,
} from "@drincs/pixi-vn/animejs";
import type { UPDATE_PRIORITY } from "pixi.js";

/** Anime.js easing name or cubic Bezier control points. */
type AnimationEase = string | [number, number, number, number];

/**
 * Where a step of a timeline starts: a number (seconds from the start), `"+=0.5"`, `"-=0.5"`, `"<"` (end of the
 * previous step), `"<<"` (start of the previous step), a label, `"label+=0.2"`, ...
 */
export type PixiVNJsonTimelinePosition = number | string;

/**
 * Additional options controlling the animation (duration in seconds, easing, loops, etc.).
 */
export interface PixiVNJsonAnimateBaseOptions extends AnimationOptions {
    ease?: AnimationEase;
}

/**
 * The properties to animate and the options of the animation, in the same object, as in `canvas.animate`:
 * every key of `AnimationOptions` (`duration` in seconds, `delay`, `ease`, `loop`, ...) is an option, every
 * other key is a property to animate (a target value or an array of values). Do not set `id`: the interpreter
 * gives the animation the id `"{label id} - animate - {step index}"`.
 * @example
 * { "x": 600, "alpha": [0, 1], "duration": 1.2, "ease": "inOutQuad" }
 */
export type PixiVNJsonAnimateProps<T extends CanvasBaseInterface<any> = ImageSprite> =
    Keyframes<T> & PixiVNJsonAnimateBaseOptions;

/**
 * Animates one or more canvas elements, like `canvas.animate(alias, props, priority)`.
 */
export type PixiVNJsonAnimate<T extends CanvasBaseInterface<any>> = {
    type: "animate";
    /**
     * Alias (or list of aliases) of the canvas elements to animate.
     */
    alias: string | string[];
    /**
     * The properties to animate and the options of the animation, in the same object.
     */
    props: PixiVNJsonAnimateProps<T>;
    /**
     * Pixi.js update priority for this animation ticker callback.
     */
    priority?: UPDATE_PRIORITY;
};

/**
 * Animates one or more canvas elements simultaneously using keyframe-based animation.
 * @deprecated Use {@link PixiVNJsonAnimate}: `{ "type": "animate", "alias": ..., "props": { ...keyframes, ...options } }`.
 */
export type PixiVNJsonAnimateBase<T extends CanvasBaseInterface<any>> = {
    type: "animate";
    /**
     * Alias (or list of aliases) of the canvas elements to animate.
     */
    alias: string | string[];
    /**
     * The keyframes that define the animation values over time.
     */
    keyframes: Keyframes<T>;
    /**
     * Additional options controlling the animation (duration in seconds, easing, loops, etc.).
     */
    options?: PixiVNJsonAnimateBaseOptions;
    /**
     * Pixi.js update priority for this animation ticker callback.
     */
    priority?: UPDATE_PRIORITY;
};

/**
 * Additional options controlling the playback of a timeline (or of a sequence).
 */
export interface PixiVNJsonAnimateSequenceOptions extends SequenceOptions {}

interface AnimateSegmentOptions extends SegmentOptions {
    ease?: AnimationEase;
}
/**
 * Animates a canvas element using a sequence of segments (timeline-based animation).
 * @deprecated Use {@link PixiVNJsonTimeline}: `{ "type": "timeline", "steps": [{ "type": "add", "alias": ..., "props": { ...keyframes, ...timing }, "position": ... }] }`.
 */
export type PixiVNJsonAnimateSequence<T extends CanvasBaseInterface<any>> = {
    type: "animate-sequence";
    /**
     * Alias of the canvas element to animate.
     */
    alias: string;
    /**
     * Ordered list of animation segments, each optionally including timing and a position.
     */
    sequence: ([Keyframes<T>] | [Keyframes<T>, AnimateSegmentOptions])[];
    /**
     * Additional options controlling the sequence playback.
     */
    options?: PixiVNJsonAnimateSequenceOptions;
    /**
     * Pixi.js update priority for this animation ticker callback.
     */
    priority?: UPDATE_PRIORITY;
};

/**
 * The timing of one step of a timeline (duration and delay in seconds, ease, ...).
 */
export interface PixiVNJsonTimelineTiming extends TimingOptions {
    ease?: AnimationEase;
}

/**
 * Adds an animation to a timeline, like `canvas.timeline(...).add(alias, props, position)`.
 */
export type PixiVNJsonTimelineAdd<T extends CanvasBaseInterface<any> = ImageSprite> = {
    type: "add";
    /**
     * Alias (or list of aliases) of the canvas elements to animate.
     */
    alias: string | string[];
    /**
     * The properties to animate and the timing of this step, in the same object.
     */
    props: Keyframes<T> & PixiVNJsonTimelineTiming;
    /**
     * Where the step starts. By default, when the previous step ends.
     */
    position?: PixiVNJsonTimelinePosition;
};

/**
 * Names a point of a timeline, like `canvas.timeline(...).label(name, position)`.
 */
export type PixiVNJsonTimelineLabel = {
    type: "label";
    /**
     * The name of the label, usable as `position` by the following steps.
     */
    name: string;
    /**
     * Where the label is. By default, the end of the previous step.
     */
    position?: PixiVNJsonTimelinePosition;
};

/**
 * Plays several animations on a timeline, like `canvas.timeline(options, priority).add(...).label(...).play()`.
 */
export type PixiVNJsonTimeline<T extends CanvasBaseInterface<any>> = {
    type: "timeline";
    /**
     * The steps of the timeline, in order.
     */
    steps: (PixiVNJsonTimelineAdd<T> | PixiVNJsonTimelineLabel)[];
    /**
     * The options of the whole timeline (`loop`, `alternate`, `playbackRate`, `completeOnContinue`, ...).
     */
    options?: PixiVNJsonAnimateSequenceOptions;
    /**
     * Pixi.js update priority for this animation ticker callback.
     */
    priority?: UPDATE_PRIORITY;
};

/**
 * Union of all canvas animation operations.
 */
type PixiVNJsonCanvasAnimate<T extends CanvasBaseInterface<any> = ImageSprite> =
    | PixiVNJsonAnimate<T>
    | PixiVNJsonTimeline<T>
    | PixiVNJsonAnimateBase<T>
    | PixiVNJsonAnimateSequence<T>;

export default PixiVNJsonCanvasAnimate;
