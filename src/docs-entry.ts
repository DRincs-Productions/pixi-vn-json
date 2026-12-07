/**
 * Documentation-only entry point.
 *
 * These types are used internally by the schema (e.g. `PixiVNJsonSoundPlayProps`)
 * but are otherwise never exported from the package's public API. TypeDoc only
 * expands the full member list of an external type when it is reachable from one
 * of its `entryPoints`, so this file exists purely to give the generated wiki
 * something to expand into — it is not part of `src/index.ts` and is not bundled
 * into `dist`.
 */
export type {
    ImageContainerOptions,
    ImageSprite,
    ImageSpriteOptions,
    MediaInterface,
    MoveInOutProps,
    PushInOutProps,
    ShowWithDissolveTransitionProps,
    ShowWithFadeTransitionProps,
    SoundPlayOptionsWithChannel,
    TextOptions,
    ZoomInOutProps,
} from "@drincs/pixi-vn";
export type { AnimationOptions, SequenceOptions } from "@drincs/pixi-vn/animejs";
