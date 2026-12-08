import type { CanvasBaseInterface, ImageSprite } from "@drincs/pixi-vn";
import type {
    AnimationOptions,
    Keyframes,
    SegmentOptions,
    SequenceOptions,
} from "@drincs/pixi-vn/animejs";
import type { UPDATE_PRIORITY } from "pixi.js";

/** Anime.js easing name or cubic Bézier control points. */
type AnimationEase = string | [number, number, number, number];

/**
 * Additional options controlling the animation (duration in seconds, easing, loops, etc.).
 */
export interface PixiVNJsonAnimateBaseOptions extends AnimationOptions {
    ease?: AnimationEase;
}
/**
 * Animates one or more canvas elements simultaneously using keyframe-based animation.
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
 * Additional options controlling the sequence playback.
 */
export interface PixiVNJsonAnimateSequenceOptions extends SequenceOptions {}

interface AnimateSegmentOptions extends SegmentOptions {
    ease?: AnimationEase;
}
/**
 * Animates a canvas element using a sequence of segments (timeline-based animation).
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
 * Union of all canvas animation operations â€” keyframe-based or sequence-based.
 */
type PixiVNJsonCanvasAnimate<T extends CanvasBaseInterface<any> = ImageSprite> =
    | PixiVNJsonAnimateBase<T>
    | PixiVNJsonAnimateSequence<T>;

export default PixiVNJsonCanvasAnimate;
