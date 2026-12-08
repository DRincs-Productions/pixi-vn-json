/**
 * GENERATED FILE — do not edit by hand.
 * Produced by `scripts/generate-entrance-transition-schemas.mjs` from
 * `@drincs/pixi-vn`'s own transition prop types. Re-run that script (see its header comment) to
 * refresh this file after those types change.
 */

/**
 * JSON Schemas (usable as `@drincs/pixi-vn-ink`'s `HashtagHandlerOptions.keySchemas` values, or
 * with any other JSON Schema validator) for each entrance transition's own props, keyed by
 * transition name.
 */
export const entranceTransitionKeySchemas: Record<string, object> = {
    "dissolve": {
        "type": "object",
        "properties": {
            "completeOnContinue": {
                "type": "boolean"
            },
            "muted": {
                "type": "boolean"
            },
            "id": {
                "type": [
                    "string",
                    "number"
                ]
            },
            "reversed": {
                "type": "boolean"
            },
            "alternate": {
                "type": "boolean"
            },
            "loop": {
                "anyOf": [
                    {
                        "type": "number"
                    },
                    {
                        "const": false
                    },
                    {
                        "const": true
                    }
                ]
            },
            "frameRate": {
                "type": "number"
            },
            "playbackRate": {
                "type": "number"
            },
            "priority": {
                "type": "number"
            },
            "duration": {
                "type": "number"
            },
            "delay": {
                "type": "number"
            },
            "loopDelay": {
                "type": "number"
            },
            "autoplay": {
                "type": "boolean"
            },
            "ease": {
                "anyOf": [
                    {
                        "const": "linear"
                    },
                    {
                        "const": "none"
                    },
                    {
                        "const": "in"
                    },
                    {
                        "const": "out"
                    },
                    {
                        "const": "inOut"
                    },
                    {
                        "const": "inQuad"
                    },
                    {
                        "const": "outQuad"
                    },
                    {
                        "const": "inOutQuad"
                    },
                    {
                        "const": "inCubic"
                    },
                    {
                        "const": "outCubic"
                    },
                    {
                        "const": "inOutCubic"
                    },
                    {
                        "const": "inQuart"
                    },
                    {
                        "const": "outQuart"
                    },
                    {
                        "const": "inOutQuart"
                    },
                    {
                        "const": "inQuint"
                    },
                    {
                        "const": "outQuint"
                    },
                    {
                        "const": "inOutQuint"
                    },
                    {
                        "const": "inSine"
                    },
                    {
                        "const": "outSine"
                    },
                    {
                        "const": "inOutSine"
                    },
                    {
                        "const": "inCirc"
                    },
                    {
                        "const": "outCirc"
                    },
                    {
                        "const": "inOutCirc"
                    },
                    {
                        "const": "inExpo"
                    },
                    {
                        "const": "outExpo"
                    },
                    {
                        "const": "inOutExpo"
                    },
                    {
                        "const": "inBounce"
                    },
                    {
                        "const": "outBounce"
                    },
                    {
                        "const": "inOutBounce"
                    },
                    {
                        "const": "inBack"
                    },
                    {
                        "const": "outBack"
                    },
                    {
                        "const": "inOutBack"
                    },
                    {
                        "const": "inElastic"
                    },
                    {
                        "const": "outElastic"
                    },
                    {
                        "const": "inOutElastic"
                    },
                    {
                        "const": "out(p = 1.675)"
                    },
                    {
                        "const": "inOut(p = 1.675)"
                    },
                    {
                        "const": "inBack(overshoot = 1.7)"
                    },
                    {
                        "const": "outBack(overshoot = 1.7)"
                    },
                    {
                        "const": "inOutBack(overshoot = 1.7)"
                    },
                    {
                        "const": "inElastic(amplitude = 1, period = .3)"
                    },
                    {
                        "const": "outElastic(amplitude = 1, period = .3)"
                    },
                    {
                        "const": "inOutElastic(amplitude = 1, period = .3)"
                    },
                    {
                        "type": "string"
                    },
                    {
                        "type": "object"
                    }
                ]
            },
            "spring": {
                "type": "object"
            },
            "aliasToRemoveAfter": {
                "type": [
                    "string",
                    "object"
                ]
            },
            "tickerAliasToResume": {
                "type": [
                    "string",
                    "object"
                ]
            },
            "tickerIdToResume": {
                "type": [
                    "string",
                    "object"
                ]
            }
        },
        "additionalProperties": false
    },
    "fade": {
        "type": "object",
        "properties": {
            "completeOnContinue": {
                "type": "boolean"
            },
            "muted": {
                "type": "boolean"
            },
            "id": {
                "type": [
                    "string",
                    "number"
                ]
            },
            "reversed": {
                "type": "boolean"
            },
            "alternate": {
                "type": "boolean"
            },
            "loop": {
                "anyOf": [
                    {
                        "type": "number"
                    },
                    {
                        "const": false
                    },
                    {
                        "const": true
                    }
                ]
            },
            "frameRate": {
                "type": "number"
            },
            "playbackRate": {
                "type": "number"
            },
            "priority": {
                "type": "number"
            },
            "duration": {
                "type": "number"
            },
            "delay": {
                "type": "number"
            },
            "loopDelay": {
                "type": "number"
            },
            "autoplay": {
                "type": "boolean"
            },
            "ease": {
                "anyOf": [
                    {
                        "const": "linear"
                    },
                    {
                        "const": "none"
                    },
                    {
                        "const": "in"
                    },
                    {
                        "const": "out"
                    },
                    {
                        "const": "inOut"
                    },
                    {
                        "const": "inQuad"
                    },
                    {
                        "const": "outQuad"
                    },
                    {
                        "const": "inOutQuad"
                    },
                    {
                        "const": "inCubic"
                    },
                    {
                        "const": "outCubic"
                    },
                    {
                        "const": "inOutCubic"
                    },
                    {
                        "const": "inQuart"
                    },
                    {
                        "const": "outQuart"
                    },
                    {
                        "const": "inOutQuart"
                    },
                    {
                        "const": "inQuint"
                    },
                    {
                        "const": "outQuint"
                    },
                    {
                        "const": "inOutQuint"
                    },
                    {
                        "const": "inSine"
                    },
                    {
                        "const": "outSine"
                    },
                    {
                        "const": "inOutSine"
                    },
                    {
                        "const": "inCirc"
                    },
                    {
                        "const": "outCirc"
                    },
                    {
                        "const": "inOutCirc"
                    },
                    {
                        "const": "inExpo"
                    },
                    {
                        "const": "outExpo"
                    },
                    {
                        "const": "inOutExpo"
                    },
                    {
                        "const": "inBounce"
                    },
                    {
                        "const": "outBounce"
                    },
                    {
                        "const": "inOutBounce"
                    },
                    {
                        "const": "inBack"
                    },
                    {
                        "const": "outBack"
                    },
                    {
                        "const": "inOutBack"
                    },
                    {
                        "const": "inElastic"
                    },
                    {
                        "const": "outElastic"
                    },
                    {
                        "const": "inOutElastic"
                    },
                    {
                        "const": "out(p = 1.675)"
                    },
                    {
                        "const": "inOut(p = 1.675)"
                    },
                    {
                        "const": "inBack(overshoot = 1.7)"
                    },
                    {
                        "const": "outBack(overshoot = 1.7)"
                    },
                    {
                        "const": "inOutBack(overshoot = 1.7)"
                    },
                    {
                        "const": "inElastic(amplitude = 1, period = .3)"
                    },
                    {
                        "const": "outElastic(amplitude = 1, period = .3)"
                    },
                    {
                        "const": "inOutElastic(amplitude = 1, period = .3)"
                    },
                    {
                        "type": "string"
                    },
                    {
                        "type": "object"
                    }
                ]
            },
            "spring": {
                "type": "object"
            },
            "aliasToRemoveAfter": {
                "type": [
                    "string",
                    "object"
                ]
            },
            "tickerAliasToResume": {
                "type": [
                    "string",
                    "object"
                ]
            },
            "tickerIdToResume": {
                "type": [
                    "string",
                    "object"
                ]
            }
        },
        "additionalProperties": false
    },
    "movein": {
        "type": "object",
        "properties": {
            "direction": {
                "enum": [
                    "up",
                    "down",
                    "left",
                    "right"
                ]
            },
            "motionBlur": {
                "anyOf": [
                    {
                        "type": "number"
                    },
                    {
                        "const": false
                    },
                    {
                        "const": true
                    }
                ]
            },
            "completeOnContinue": {
                "type": "boolean"
            },
            "animateOldComponentOut": {
                "type": "boolean"
            },
            "muted": {
                "type": "boolean"
            },
            "id": {
                "type": [
                    "string",
                    "number"
                ]
            },
            "reversed": {
                "type": "boolean"
            },
            "alternate": {
                "type": "boolean"
            },
            "loop": {
                "anyOf": [
                    {
                        "type": "number"
                    },
                    {
                        "const": false
                    },
                    {
                        "const": true
                    }
                ]
            },
            "frameRate": {
                "type": "number"
            },
            "playbackRate": {
                "type": "number"
            },
            "priority": {
                "type": "number"
            },
            "duration": {
                "type": "number"
            },
            "delay": {
                "type": "number"
            },
            "loopDelay": {
                "type": "number"
            },
            "autoplay": {
                "type": "boolean"
            },
            "ease": {
                "anyOf": [
                    {
                        "const": "linear"
                    },
                    {
                        "const": "none"
                    },
                    {
                        "const": "in"
                    },
                    {
                        "const": "out"
                    },
                    {
                        "const": "inOut"
                    },
                    {
                        "const": "inQuad"
                    },
                    {
                        "const": "outQuad"
                    },
                    {
                        "const": "inOutQuad"
                    },
                    {
                        "const": "inCubic"
                    },
                    {
                        "const": "outCubic"
                    },
                    {
                        "const": "inOutCubic"
                    },
                    {
                        "const": "inQuart"
                    },
                    {
                        "const": "outQuart"
                    },
                    {
                        "const": "inOutQuart"
                    },
                    {
                        "const": "inQuint"
                    },
                    {
                        "const": "outQuint"
                    },
                    {
                        "const": "inOutQuint"
                    },
                    {
                        "const": "inSine"
                    },
                    {
                        "const": "outSine"
                    },
                    {
                        "const": "inOutSine"
                    },
                    {
                        "const": "inCirc"
                    },
                    {
                        "const": "outCirc"
                    },
                    {
                        "const": "inOutCirc"
                    },
                    {
                        "const": "inExpo"
                    },
                    {
                        "const": "outExpo"
                    },
                    {
                        "const": "inOutExpo"
                    },
                    {
                        "const": "inBounce"
                    },
                    {
                        "const": "outBounce"
                    },
                    {
                        "const": "inOutBounce"
                    },
                    {
                        "const": "inBack"
                    },
                    {
                        "const": "outBack"
                    },
                    {
                        "const": "inOutBack"
                    },
                    {
                        "const": "inElastic"
                    },
                    {
                        "const": "outElastic"
                    },
                    {
                        "const": "inOutElastic"
                    },
                    {
                        "const": "out(p = 1.675)"
                    },
                    {
                        "const": "inOut(p = 1.675)"
                    },
                    {
                        "const": "inBack(overshoot = 1.7)"
                    },
                    {
                        "const": "outBack(overshoot = 1.7)"
                    },
                    {
                        "const": "inOutBack(overshoot = 1.7)"
                    },
                    {
                        "const": "inElastic(amplitude = 1, period = .3)"
                    },
                    {
                        "const": "outElastic(amplitude = 1, period = .3)"
                    },
                    {
                        "const": "inOutElastic(amplitude = 1, period = .3)"
                    },
                    {
                        "type": "string"
                    },
                    {
                        "type": "object"
                    }
                ]
            },
            "spring": {
                "type": "object"
            },
            "aliasToRemoveAfter": {
                "type": [
                    "string",
                    "object"
                ]
            },
            "tickerAliasToResume": {
                "type": [
                    "string",
                    "object"
                ]
            },
            "tickerIdToResume": {
                "type": [
                    "string",
                    "object"
                ]
            }
        },
        "additionalProperties": false
    },
    "zoomin": {
        "type": "object",
        "properties": {
            "direction": {
                "enum": [
                    "up",
                    "down",
                    "left",
                    "right"
                ]
            },
            "completeOnContinue": {
                "type": "boolean"
            },
            "animateOldComponentOut": {
                "type": "boolean"
            },
            "muted": {
                "type": "boolean"
            },
            "id": {
                "type": [
                    "string",
                    "number"
                ]
            },
            "reversed": {
                "type": "boolean"
            },
            "alternate": {
                "type": "boolean"
            },
            "loop": {
                "anyOf": [
                    {
                        "type": "number"
                    },
                    {
                        "const": false
                    },
                    {
                        "const": true
                    }
                ]
            },
            "frameRate": {
                "type": "number"
            },
            "playbackRate": {
                "type": "number"
            },
            "priority": {
                "type": "number"
            },
            "duration": {
                "type": "number"
            },
            "delay": {
                "type": "number"
            },
            "loopDelay": {
                "type": "number"
            },
            "autoplay": {
                "type": "boolean"
            },
            "ease": {
                "anyOf": [
                    {
                        "const": "linear"
                    },
                    {
                        "const": "none"
                    },
                    {
                        "const": "in"
                    },
                    {
                        "const": "out"
                    },
                    {
                        "const": "inOut"
                    },
                    {
                        "const": "inQuad"
                    },
                    {
                        "const": "outQuad"
                    },
                    {
                        "const": "inOutQuad"
                    },
                    {
                        "const": "inCubic"
                    },
                    {
                        "const": "outCubic"
                    },
                    {
                        "const": "inOutCubic"
                    },
                    {
                        "const": "inQuart"
                    },
                    {
                        "const": "outQuart"
                    },
                    {
                        "const": "inOutQuart"
                    },
                    {
                        "const": "inQuint"
                    },
                    {
                        "const": "outQuint"
                    },
                    {
                        "const": "inOutQuint"
                    },
                    {
                        "const": "inSine"
                    },
                    {
                        "const": "outSine"
                    },
                    {
                        "const": "inOutSine"
                    },
                    {
                        "const": "inCirc"
                    },
                    {
                        "const": "outCirc"
                    },
                    {
                        "const": "inOutCirc"
                    },
                    {
                        "const": "inExpo"
                    },
                    {
                        "const": "outExpo"
                    },
                    {
                        "const": "inOutExpo"
                    },
                    {
                        "const": "inBounce"
                    },
                    {
                        "const": "outBounce"
                    },
                    {
                        "const": "inOutBounce"
                    },
                    {
                        "const": "inBack"
                    },
                    {
                        "const": "outBack"
                    },
                    {
                        "const": "inOutBack"
                    },
                    {
                        "const": "inElastic"
                    },
                    {
                        "const": "outElastic"
                    },
                    {
                        "const": "inOutElastic"
                    },
                    {
                        "const": "out(p = 1.675)"
                    },
                    {
                        "const": "inOut(p = 1.675)"
                    },
                    {
                        "const": "inBack(overshoot = 1.7)"
                    },
                    {
                        "const": "outBack(overshoot = 1.7)"
                    },
                    {
                        "const": "inOutBack(overshoot = 1.7)"
                    },
                    {
                        "const": "inElastic(amplitude = 1, period = .3)"
                    },
                    {
                        "const": "outElastic(amplitude = 1, period = .3)"
                    },
                    {
                        "const": "inOutElastic(amplitude = 1, period = .3)"
                    },
                    {
                        "type": "string"
                    },
                    {
                        "type": "object"
                    }
                ]
            },
            "spring": {
                "type": "object"
            },
            "aliasToRemoveAfter": {
                "type": [
                    "string",
                    "object"
                ]
            },
            "tickerAliasToResume": {
                "type": [
                    "string",
                    "object"
                ]
            },
            "tickerIdToResume": {
                "type": [
                    "string",
                    "object"
                ]
            }
        },
        "additionalProperties": false
    },
    "pushin": {
        "type": "object",
        "properties": {
            "direction": {
                "enum": [
                    "up",
                    "down",
                    "left",
                    "right"
                ]
            },
            "motionBlur": {
                "anyOf": [
                    {
                        "type": "number"
                    },
                    {
                        "const": false
                    },
                    {
                        "const": true
                    }
                ]
            },
            "completeOnContinue": {
                "type": "boolean"
            },
            "animateOldComponentOut": {
                "type": "boolean"
            },
            "muted": {
                "type": "boolean"
            },
            "id": {
                "type": [
                    "string",
                    "number"
                ]
            },
            "reversed": {
                "type": "boolean"
            },
            "alternate": {
                "type": "boolean"
            },
            "loop": {
                "anyOf": [
                    {
                        "type": "number"
                    },
                    {
                        "const": false
                    },
                    {
                        "const": true
                    }
                ]
            },
            "frameRate": {
                "type": "number"
            },
            "playbackRate": {
                "type": "number"
            },
            "priority": {
                "type": "number"
            },
            "duration": {
                "type": "number"
            },
            "delay": {
                "type": "number"
            },
            "loopDelay": {
                "type": "number"
            },
            "autoplay": {
                "type": "boolean"
            },
            "ease": {
                "anyOf": [
                    {
                        "const": "linear"
                    },
                    {
                        "const": "none"
                    },
                    {
                        "const": "in"
                    },
                    {
                        "const": "out"
                    },
                    {
                        "const": "inOut"
                    },
                    {
                        "const": "inQuad"
                    },
                    {
                        "const": "outQuad"
                    },
                    {
                        "const": "inOutQuad"
                    },
                    {
                        "const": "inCubic"
                    },
                    {
                        "const": "outCubic"
                    },
                    {
                        "const": "inOutCubic"
                    },
                    {
                        "const": "inQuart"
                    },
                    {
                        "const": "outQuart"
                    },
                    {
                        "const": "inOutQuart"
                    },
                    {
                        "const": "inQuint"
                    },
                    {
                        "const": "outQuint"
                    },
                    {
                        "const": "inOutQuint"
                    },
                    {
                        "const": "inSine"
                    },
                    {
                        "const": "outSine"
                    },
                    {
                        "const": "inOutSine"
                    },
                    {
                        "const": "inCirc"
                    },
                    {
                        "const": "outCirc"
                    },
                    {
                        "const": "inOutCirc"
                    },
                    {
                        "const": "inExpo"
                    },
                    {
                        "const": "outExpo"
                    },
                    {
                        "const": "inOutExpo"
                    },
                    {
                        "const": "inBounce"
                    },
                    {
                        "const": "outBounce"
                    },
                    {
                        "const": "inOutBounce"
                    },
                    {
                        "const": "inBack"
                    },
                    {
                        "const": "outBack"
                    },
                    {
                        "const": "inOutBack"
                    },
                    {
                        "const": "inElastic"
                    },
                    {
                        "const": "outElastic"
                    },
                    {
                        "const": "inOutElastic"
                    },
                    {
                        "const": "out(p = 1.675)"
                    },
                    {
                        "const": "inOut(p = 1.675)"
                    },
                    {
                        "const": "inBack(overshoot = 1.7)"
                    },
                    {
                        "const": "outBack(overshoot = 1.7)"
                    },
                    {
                        "const": "inOutBack(overshoot = 1.7)"
                    },
                    {
                        "const": "inElastic(amplitude = 1, period = .3)"
                    },
                    {
                        "const": "outElastic(amplitude = 1, period = .3)"
                    },
                    {
                        "const": "inOutElastic(amplitude = 1, period = .3)"
                    },
                    {
                        "type": "string"
                    },
                    {
                        "type": "object"
                    }
                ]
            },
            "spring": {
                "type": "object"
            },
            "aliasToRemoveAfter": {
                "type": [
                    "string",
                    "object"
                ]
            },
            "tickerAliasToResume": {
                "type": [
                    "string",
                    "object"
                ]
            },
            "tickerIdToResume": {
                "type": [
                    "string",
                    "object"
                ]
            }
        },
        "additionalProperties": false
    },
    "wipein": {
        "type": "object",
        "properties": {
            "angle": {
                "type": "number"
            },
            "direction": {
                "enum": [
                    "up",
                    "down",
                    "left",
                    "right"
                ]
            },
            "invert": {
                "type": "boolean"
            },
            "completeOnContinue": {
                "type": "boolean"
            },
            "animateOldComponentOut": {
                "type": "boolean"
            },
            "muted": {
                "type": "boolean"
            },
            "id": {
                "type": [
                    "string",
                    "number"
                ]
            },
            "reversed": {
                "type": "boolean"
            },
            "alternate": {
                "type": "boolean"
            },
            "loop": {
                "anyOf": [
                    {
                        "type": "number"
                    },
                    {
                        "const": false
                    },
                    {
                        "const": true
                    }
                ]
            },
            "frameRate": {
                "type": "number"
            },
            "playbackRate": {
                "type": "number"
            },
            "priority": {
                "type": "number"
            },
            "duration": {
                "type": "number"
            },
            "delay": {
                "type": "number"
            },
            "loopDelay": {
                "type": "number"
            },
            "autoplay": {
                "type": "boolean"
            },
            "ease": {
                "anyOf": [
                    {
                        "const": "linear"
                    },
                    {
                        "const": "none"
                    },
                    {
                        "const": "in"
                    },
                    {
                        "const": "out"
                    },
                    {
                        "const": "inOut"
                    },
                    {
                        "const": "inQuad"
                    },
                    {
                        "const": "outQuad"
                    },
                    {
                        "const": "inOutQuad"
                    },
                    {
                        "const": "inCubic"
                    },
                    {
                        "const": "outCubic"
                    },
                    {
                        "const": "inOutCubic"
                    },
                    {
                        "const": "inQuart"
                    },
                    {
                        "const": "outQuart"
                    },
                    {
                        "const": "inOutQuart"
                    },
                    {
                        "const": "inQuint"
                    },
                    {
                        "const": "outQuint"
                    },
                    {
                        "const": "inOutQuint"
                    },
                    {
                        "const": "inSine"
                    },
                    {
                        "const": "outSine"
                    },
                    {
                        "const": "inOutSine"
                    },
                    {
                        "const": "inCirc"
                    },
                    {
                        "const": "outCirc"
                    },
                    {
                        "const": "inOutCirc"
                    },
                    {
                        "const": "inExpo"
                    },
                    {
                        "const": "outExpo"
                    },
                    {
                        "const": "inOutExpo"
                    },
                    {
                        "const": "inBounce"
                    },
                    {
                        "const": "outBounce"
                    },
                    {
                        "const": "inOutBounce"
                    },
                    {
                        "const": "inBack"
                    },
                    {
                        "const": "outBack"
                    },
                    {
                        "const": "inOutBack"
                    },
                    {
                        "const": "inElastic"
                    },
                    {
                        "const": "outElastic"
                    },
                    {
                        "const": "inOutElastic"
                    },
                    {
                        "const": "out(p = 1.675)"
                    },
                    {
                        "const": "inOut(p = 1.675)"
                    },
                    {
                        "const": "inBack(overshoot = 1.7)"
                    },
                    {
                        "const": "outBack(overshoot = 1.7)"
                    },
                    {
                        "const": "inOutBack(overshoot = 1.7)"
                    },
                    {
                        "const": "inElastic(amplitude = 1, period = .3)"
                    },
                    {
                        "const": "outElastic(amplitude = 1, period = .3)"
                    },
                    {
                        "const": "inOutElastic(amplitude = 1, period = .3)"
                    },
                    {
                        "type": "string"
                    },
                    {
                        "type": "object"
                    }
                ]
            },
            "spring": {
                "type": "object"
            },
            "aliasToRemoveAfter": {
                "type": [
                    "string",
                    "object"
                ]
            },
            "tickerAliasToResume": {
                "type": [
                    "string",
                    "object"
                ]
            },
            "tickerIdToResume": {
                "type": [
                    "string",
                    "object"
                ]
            }
        },
        "additionalProperties": false
    },
    "irisin": {
        "type": "object",
        "properties": {
            "origin": {
                "type": "object"
            },
            "aspect": {
                "type": "number"
            },
            "direction": {
                "enum": [
                    "expand",
                    "contract"
                ]
            },
            "invert": {
                "type": "boolean"
            },
            "completeOnContinue": {
                "type": "boolean"
            },
            "animateOldComponentOut": {
                "type": "boolean"
            },
            "muted": {
                "type": "boolean"
            },
            "id": {
                "type": [
                    "string",
                    "number"
                ]
            },
            "reversed": {
                "type": "boolean"
            },
            "alternate": {
                "type": "boolean"
            },
            "loop": {
                "anyOf": [
                    {
                        "type": "number"
                    },
                    {
                        "const": false
                    },
                    {
                        "const": true
                    }
                ]
            },
            "frameRate": {
                "type": "number"
            },
            "playbackRate": {
                "type": "number"
            },
            "priority": {
                "type": "number"
            },
            "duration": {
                "type": "number"
            },
            "delay": {
                "type": "number"
            },
            "loopDelay": {
                "type": "number"
            },
            "autoplay": {
                "type": "boolean"
            },
            "ease": {
                "anyOf": [
                    {
                        "const": "linear"
                    },
                    {
                        "const": "none"
                    },
                    {
                        "const": "in"
                    },
                    {
                        "const": "out"
                    },
                    {
                        "const": "inOut"
                    },
                    {
                        "const": "inQuad"
                    },
                    {
                        "const": "outQuad"
                    },
                    {
                        "const": "inOutQuad"
                    },
                    {
                        "const": "inCubic"
                    },
                    {
                        "const": "outCubic"
                    },
                    {
                        "const": "inOutCubic"
                    },
                    {
                        "const": "inQuart"
                    },
                    {
                        "const": "outQuart"
                    },
                    {
                        "const": "inOutQuart"
                    },
                    {
                        "const": "inQuint"
                    },
                    {
                        "const": "outQuint"
                    },
                    {
                        "const": "inOutQuint"
                    },
                    {
                        "const": "inSine"
                    },
                    {
                        "const": "outSine"
                    },
                    {
                        "const": "inOutSine"
                    },
                    {
                        "const": "inCirc"
                    },
                    {
                        "const": "outCirc"
                    },
                    {
                        "const": "inOutCirc"
                    },
                    {
                        "const": "inExpo"
                    },
                    {
                        "const": "outExpo"
                    },
                    {
                        "const": "inOutExpo"
                    },
                    {
                        "const": "inBounce"
                    },
                    {
                        "const": "outBounce"
                    },
                    {
                        "const": "inOutBounce"
                    },
                    {
                        "const": "inBack"
                    },
                    {
                        "const": "outBack"
                    },
                    {
                        "const": "inOutBack"
                    },
                    {
                        "const": "inElastic"
                    },
                    {
                        "const": "outElastic"
                    },
                    {
                        "const": "inOutElastic"
                    },
                    {
                        "const": "out(p = 1.675)"
                    },
                    {
                        "const": "inOut(p = 1.675)"
                    },
                    {
                        "const": "inBack(overshoot = 1.7)"
                    },
                    {
                        "const": "outBack(overshoot = 1.7)"
                    },
                    {
                        "const": "inOutBack(overshoot = 1.7)"
                    },
                    {
                        "const": "inElastic(amplitude = 1, period = .3)"
                    },
                    {
                        "const": "outElastic(amplitude = 1, period = .3)"
                    },
                    {
                        "const": "inOutElastic(amplitude = 1, period = .3)"
                    },
                    {
                        "type": "string"
                    },
                    {
                        "type": "object"
                    }
                ]
            },
            "spring": {
                "type": "object"
            },
            "aliasToRemoveAfter": {
                "type": [
                    "string",
                    "object"
                ]
            },
            "tickerAliasToResume": {
                "type": [
                    "string",
                    "object"
                ]
            },
            "tickerIdToResume": {
                "type": [
                    "string",
                    "object"
                ]
            }
        },
        "additionalProperties": false
    },
    "splitin": {
        "type": "object",
        "properties": {
            "direction": {
                "enum": [
                    "inward",
                    "outward"
                ]
            },
            "orientation": {
                "enum": [
                    "horizontal",
                    "vertical"
                ]
            },
            "origin": {
                "type": "number"
            },
            "invert": {
                "type": "boolean"
            },
            "completeOnContinue": {
                "type": "boolean"
            },
            "animateOldComponentOut": {
                "type": "boolean"
            },
            "muted": {
                "type": "boolean"
            },
            "id": {
                "type": [
                    "string",
                    "number"
                ]
            },
            "reversed": {
                "type": "boolean"
            },
            "alternate": {
                "type": "boolean"
            },
            "loop": {
                "anyOf": [
                    {
                        "type": "number"
                    },
                    {
                        "const": false
                    },
                    {
                        "const": true
                    }
                ]
            },
            "frameRate": {
                "type": "number"
            },
            "playbackRate": {
                "type": "number"
            },
            "priority": {
                "type": "number"
            },
            "duration": {
                "type": "number"
            },
            "delay": {
                "type": "number"
            },
            "loopDelay": {
                "type": "number"
            },
            "autoplay": {
                "type": "boolean"
            },
            "ease": {
                "anyOf": [
                    {
                        "const": "linear"
                    },
                    {
                        "const": "none"
                    },
                    {
                        "const": "in"
                    },
                    {
                        "const": "out"
                    },
                    {
                        "const": "inOut"
                    },
                    {
                        "const": "inQuad"
                    },
                    {
                        "const": "outQuad"
                    },
                    {
                        "const": "inOutQuad"
                    },
                    {
                        "const": "inCubic"
                    },
                    {
                        "const": "outCubic"
                    },
                    {
                        "const": "inOutCubic"
                    },
                    {
                        "const": "inQuart"
                    },
                    {
                        "const": "outQuart"
                    },
                    {
                        "const": "inOutQuart"
                    },
                    {
                        "const": "inQuint"
                    },
                    {
                        "const": "outQuint"
                    },
                    {
                        "const": "inOutQuint"
                    },
                    {
                        "const": "inSine"
                    },
                    {
                        "const": "outSine"
                    },
                    {
                        "const": "inOutSine"
                    },
                    {
                        "const": "inCirc"
                    },
                    {
                        "const": "outCirc"
                    },
                    {
                        "const": "inOutCirc"
                    },
                    {
                        "const": "inExpo"
                    },
                    {
                        "const": "outExpo"
                    },
                    {
                        "const": "inOutExpo"
                    },
                    {
                        "const": "inBounce"
                    },
                    {
                        "const": "outBounce"
                    },
                    {
                        "const": "inOutBounce"
                    },
                    {
                        "const": "inBack"
                    },
                    {
                        "const": "outBack"
                    },
                    {
                        "const": "inOutBack"
                    },
                    {
                        "const": "inElastic"
                    },
                    {
                        "const": "outElastic"
                    },
                    {
                        "const": "inOutElastic"
                    },
                    {
                        "const": "out(p = 1.675)"
                    },
                    {
                        "const": "inOut(p = 1.675)"
                    },
                    {
                        "const": "inBack(overshoot = 1.7)"
                    },
                    {
                        "const": "outBack(overshoot = 1.7)"
                    },
                    {
                        "const": "inOutBack(overshoot = 1.7)"
                    },
                    {
                        "const": "inElastic(amplitude = 1, period = .3)"
                    },
                    {
                        "const": "outElastic(amplitude = 1, period = .3)"
                    },
                    {
                        "const": "inOutElastic(amplitude = 1, period = .3)"
                    },
                    {
                        "type": "string"
                    },
                    {
                        "type": "object"
                    }
                ]
            },
            "spring": {
                "type": "object"
            },
            "aliasToRemoveAfter": {
                "type": [
                    "string",
                    "object"
                ]
            },
            "tickerAliasToResume": {
                "type": [
                    "string",
                    "object"
                ]
            },
            "tickerIdToResume": {
                "type": [
                    "string",
                    "object"
                ]
            }
        },
        "additionalProperties": false
    },
    "blurin": {
        "type": "object",
        "properties": {
            "strength": {
                "type": "number"
            },
            "quality": {
                "type": "number"
            },
            "fadeComponent": {
                "type": "boolean"
            },
            "completeOnContinue": {
                "type": "boolean"
            },
            "animateOldComponentOut": {
                "type": "boolean"
            },
            "muted": {
                "type": "boolean"
            },
            "id": {
                "type": [
                    "string",
                    "number"
                ]
            },
            "reversed": {
                "type": "boolean"
            },
            "alternate": {
                "type": "boolean"
            },
            "loop": {
                "anyOf": [
                    {
                        "type": "number"
                    },
                    {
                        "const": false
                    },
                    {
                        "const": true
                    }
                ]
            },
            "frameRate": {
                "type": "number"
            },
            "playbackRate": {
                "type": "number"
            },
            "priority": {
                "type": "number"
            },
            "duration": {
                "type": "number"
            },
            "delay": {
                "type": "number"
            },
            "loopDelay": {
                "type": "number"
            },
            "autoplay": {
                "type": "boolean"
            },
            "ease": {
                "anyOf": [
                    {
                        "const": "linear"
                    },
                    {
                        "const": "none"
                    },
                    {
                        "const": "in"
                    },
                    {
                        "const": "out"
                    },
                    {
                        "const": "inOut"
                    },
                    {
                        "const": "inQuad"
                    },
                    {
                        "const": "outQuad"
                    },
                    {
                        "const": "inOutQuad"
                    },
                    {
                        "const": "inCubic"
                    },
                    {
                        "const": "outCubic"
                    },
                    {
                        "const": "inOutCubic"
                    },
                    {
                        "const": "inQuart"
                    },
                    {
                        "const": "outQuart"
                    },
                    {
                        "const": "inOutQuart"
                    },
                    {
                        "const": "inQuint"
                    },
                    {
                        "const": "outQuint"
                    },
                    {
                        "const": "inOutQuint"
                    },
                    {
                        "const": "inSine"
                    },
                    {
                        "const": "outSine"
                    },
                    {
                        "const": "inOutSine"
                    },
                    {
                        "const": "inCirc"
                    },
                    {
                        "const": "outCirc"
                    },
                    {
                        "const": "inOutCirc"
                    },
                    {
                        "const": "inExpo"
                    },
                    {
                        "const": "outExpo"
                    },
                    {
                        "const": "inOutExpo"
                    },
                    {
                        "const": "inBounce"
                    },
                    {
                        "const": "outBounce"
                    },
                    {
                        "const": "inOutBounce"
                    },
                    {
                        "const": "inBack"
                    },
                    {
                        "const": "outBack"
                    },
                    {
                        "const": "inOutBack"
                    },
                    {
                        "const": "inElastic"
                    },
                    {
                        "const": "outElastic"
                    },
                    {
                        "const": "inOutElastic"
                    },
                    {
                        "const": "out(p = 1.675)"
                    },
                    {
                        "const": "inOut(p = 1.675)"
                    },
                    {
                        "const": "inBack(overshoot = 1.7)"
                    },
                    {
                        "const": "outBack(overshoot = 1.7)"
                    },
                    {
                        "const": "inOutBack(overshoot = 1.7)"
                    },
                    {
                        "const": "inElastic(amplitude = 1, period = .3)"
                    },
                    {
                        "const": "outElastic(amplitude = 1, period = .3)"
                    },
                    {
                        "const": "inOutElastic(amplitude = 1, period = .3)"
                    },
                    {
                        "type": "string"
                    },
                    {
                        "type": "object"
                    }
                ]
            },
            "spring": {
                "type": "object"
            },
            "aliasToRemoveAfter": {
                "type": [
                    "string",
                    "object"
                ]
            },
            "tickerAliasToResume": {
                "type": [
                    "string",
                    "object"
                ]
            },
            "tickerIdToResume": {
                "type": [
                    "string",
                    "object"
                ]
            }
        },
        "additionalProperties": false
    },
    "pixelatein": {
        "type": "object",
        "properties": {
            "pixelSize": {
                "type": "number"
            },
            "direction": {
                "enum": [
                    "up-left",
                    "up-right",
                    "down-left",
                    "down-right"
                ]
            },
            "fadeComponent": {
                "type": "boolean"
            },
            "completeOnContinue": {
                "type": "boolean"
            },
            "animateOldComponentOut": {
                "type": "boolean"
            },
            "muted": {
                "type": "boolean"
            },
            "id": {
                "type": [
                    "string",
                    "number"
                ]
            },
            "reversed": {
                "type": "boolean"
            },
            "alternate": {
                "type": "boolean"
            },
            "loop": {
                "anyOf": [
                    {
                        "type": "number"
                    },
                    {
                        "const": false
                    },
                    {
                        "const": true
                    }
                ]
            },
            "frameRate": {
                "type": "number"
            },
            "playbackRate": {
                "type": "number"
            },
            "priority": {
                "type": "number"
            },
            "duration": {
                "type": "number"
            },
            "delay": {
                "type": "number"
            },
            "loopDelay": {
                "type": "number"
            },
            "autoplay": {
                "type": "boolean"
            },
            "ease": {
                "anyOf": [
                    {
                        "const": "linear"
                    },
                    {
                        "const": "none"
                    },
                    {
                        "const": "in"
                    },
                    {
                        "const": "out"
                    },
                    {
                        "const": "inOut"
                    },
                    {
                        "const": "inQuad"
                    },
                    {
                        "const": "outQuad"
                    },
                    {
                        "const": "inOutQuad"
                    },
                    {
                        "const": "inCubic"
                    },
                    {
                        "const": "outCubic"
                    },
                    {
                        "const": "inOutCubic"
                    },
                    {
                        "const": "inQuart"
                    },
                    {
                        "const": "outQuart"
                    },
                    {
                        "const": "inOutQuart"
                    },
                    {
                        "const": "inQuint"
                    },
                    {
                        "const": "outQuint"
                    },
                    {
                        "const": "inOutQuint"
                    },
                    {
                        "const": "inSine"
                    },
                    {
                        "const": "outSine"
                    },
                    {
                        "const": "inOutSine"
                    },
                    {
                        "const": "inCirc"
                    },
                    {
                        "const": "outCirc"
                    },
                    {
                        "const": "inOutCirc"
                    },
                    {
                        "const": "inExpo"
                    },
                    {
                        "const": "outExpo"
                    },
                    {
                        "const": "inOutExpo"
                    },
                    {
                        "const": "inBounce"
                    },
                    {
                        "const": "outBounce"
                    },
                    {
                        "const": "inOutBounce"
                    },
                    {
                        "const": "inBack"
                    },
                    {
                        "const": "outBack"
                    },
                    {
                        "const": "inOutBack"
                    },
                    {
                        "const": "inElastic"
                    },
                    {
                        "const": "outElastic"
                    },
                    {
                        "const": "inOutElastic"
                    },
                    {
                        "const": "out(p = 1.675)"
                    },
                    {
                        "const": "inOut(p = 1.675)"
                    },
                    {
                        "const": "inBack(overshoot = 1.7)"
                    },
                    {
                        "const": "outBack(overshoot = 1.7)"
                    },
                    {
                        "const": "inOutBack(overshoot = 1.7)"
                    },
                    {
                        "const": "inElastic(amplitude = 1, period = .3)"
                    },
                    {
                        "const": "outElastic(amplitude = 1, period = .3)"
                    },
                    {
                        "const": "inOutElastic(amplitude = 1, period = .3)"
                    },
                    {
                        "type": "string"
                    },
                    {
                        "type": "object"
                    }
                ]
            },
            "spring": {
                "type": "object"
            },
            "aliasToRemoveAfter": {
                "type": [
                    "string",
                    "object"
                ]
            },
            "tickerAliasToResume": {
                "type": [
                    "string",
                    "object"
                ]
            },
            "tickerIdToResume": {
                "type": [
                    "string",
                    "object"
                ]
            }
        },
        "additionalProperties": false
    },
    "flashin": {
        "type": "object",
        "properties": {
            "color": {
                "type": [
                    "string",
                    "number",
                    "object"
                ]
            },
            "maxAlpha": {
                "type": "number"
            },
            "holdDuration": {
                "type": "number"
            },
            "pulses": {
                "type": "number"
            },
            "fadeComponent": {
                "type": "boolean"
            },
            "completeOnContinue": {
                "type": "boolean"
            },
            "muted": {
                "type": "boolean"
            },
            "id": {
                "type": [
                    "string",
                    "number"
                ]
            },
            "reversed": {
                "type": "boolean"
            },
            "alternate": {
                "type": "boolean"
            },
            "loop": {
                "anyOf": [
                    {
                        "type": "number"
                    },
                    {
                        "const": false
                    },
                    {
                        "const": true
                    }
                ]
            },
            "frameRate": {
                "type": "number"
            },
            "playbackRate": {
                "type": "number"
            },
            "priority": {
                "type": "number"
            },
            "duration": {
                "type": "number"
            },
            "delay": {
                "type": "number"
            },
            "loopDelay": {
                "type": "number"
            },
            "autoplay": {
                "type": "boolean"
            },
            "ease": {
                "anyOf": [
                    {
                        "const": "linear"
                    },
                    {
                        "const": "none"
                    },
                    {
                        "const": "in"
                    },
                    {
                        "const": "out"
                    },
                    {
                        "const": "inOut"
                    },
                    {
                        "const": "inQuad"
                    },
                    {
                        "const": "outQuad"
                    },
                    {
                        "const": "inOutQuad"
                    },
                    {
                        "const": "inCubic"
                    },
                    {
                        "const": "outCubic"
                    },
                    {
                        "const": "inOutCubic"
                    },
                    {
                        "const": "inQuart"
                    },
                    {
                        "const": "outQuart"
                    },
                    {
                        "const": "inOutQuart"
                    },
                    {
                        "const": "inQuint"
                    },
                    {
                        "const": "outQuint"
                    },
                    {
                        "const": "inOutQuint"
                    },
                    {
                        "const": "inSine"
                    },
                    {
                        "const": "outSine"
                    },
                    {
                        "const": "inOutSine"
                    },
                    {
                        "const": "inCirc"
                    },
                    {
                        "const": "outCirc"
                    },
                    {
                        "const": "inOutCirc"
                    },
                    {
                        "const": "inExpo"
                    },
                    {
                        "const": "outExpo"
                    },
                    {
                        "const": "inOutExpo"
                    },
                    {
                        "const": "inBounce"
                    },
                    {
                        "const": "outBounce"
                    },
                    {
                        "const": "inOutBounce"
                    },
                    {
                        "const": "inBack"
                    },
                    {
                        "const": "outBack"
                    },
                    {
                        "const": "inOutBack"
                    },
                    {
                        "const": "inElastic"
                    },
                    {
                        "const": "outElastic"
                    },
                    {
                        "const": "inOutElastic"
                    },
                    {
                        "const": "out(p = 1.675)"
                    },
                    {
                        "const": "inOut(p = 1.675)"
                    },
                    {
                        "const": "inBack(overshoot = 1.7)"
                    },
                    {
                        "const": "outBack(overshoot = 1.7)"
                    },
                    {
                        "const": "inOutBack(overshoot = 1.7)"
                    },
                    {
                        "const": "inElastic(amplitude = 1, period = .3)"
                    },
                    {
                        "const": "outElastic(amplitude = 1, period = .3)"
                    },
                    {
                        "const": "inOutElastic(amplitude = 1, period = .3)"
                    },
                    {
                        "type": "string"
                    },
                    {
                        "type": "object"
                    }
                ]
            },
            "spring": {
                "type": "object"
            },
            "aliasToRemoveAfter": {
                "type": [
                    "string",
                    "object"
                ]
            },
            "tickerAliasToResume": {
                "type": [
                    "string",
                    "object"
                ]
            },
            "tickerIdToResume": {
                "type": [
                    "string",
                    "object"
                ]
            }
        },
        "additionalProperties": false
    },
    "glitchin": {
        "type": "object",
        "properties": {
            "strength": {
                "type": "number"
            },
            "bursts": {
                "type": "number"
            },
            "slices": {
                "type": "number"
            },
            "rgbSplit": {
                "type": "number"
            },
            "fadeComponent": {
                "type": "boolean"
            },
            "completeOnContinue": {
                "type": "boolean"
            },
            "animateOldComponentOut": {
                "type": "boolean"
            },
            "muted": {
                "type": "boolean"
            },
            "id": {
                "type": [
                    "string",
                    "number"
                ]
            },
            "reversed": {
                "type": "boolean"
            },
            "alternate": {
                "type": "boolean"
            },
            "loop": {
                "anyOf": [
                    {
                        "type": "number"
                    },
                    {
                        "const": false
                    },
                    {
                        "const": true
                    }
                ]
            },
            "frameRate": {
                "type": "number"
            },
            "playbackRate": {
                "type": "number"
            },
            "priority": {
                "type": "number"
            },
            "duration": {
                "type": "number"
            },
            "delay": {
                "type": "number"
            },
            "loopDelay": {
                "type": "number"
            },
            "autoplay": {
                "type": "boolean"
            },
            "ease": {
                "anyOf": [
                    {
                        "const": "linear"
                    },
                    {
                        "const": "none"
                    },
                    {
                        "const": "in"
                    },
                    {
                        "const": "out"
                    },
                    {
                        "const": "inOut"
                    },
                    {
                        "const": "inQuad"
                    },
                    {
                        "const": "outQuad"
                    },
                    {
                        "const": "inOutQuad"
                    },
                    {
                        "const": "inCubic"
                    },
                    {
                        "const": "outCubic"
                    },
                    {
                        "const": "inOutCubic"
                    },
                    {
                        "const": "inQuart"
                    },
                    {
                        "const": "outQuart"
                    },
                    {
                        "const": "inOutQuart"
                    },
                    {
                        "const": "inQuint"
                    },
                    {
                        "const": "outQuint"
                    },
                    {
                        "const": "inOutQuint"
                    },
                    {
                        "const": "inSine"
                    },
                    {
                        "const": "outSine"
                    },
                    {
                        "const": "inOutSine"
                    },
                    {
                        "const": "inCirc"
                    },
                    {
                        "const": "outCirc"
                    },
                    {
                        "const": "inOutCirc"
                    },
                    {
                        "const": "inExpo"
                    },
                    {
                        "const": "outExpo"
                    },
                    {
                        "const": "inOutExpo"
                    },
                    {
                        "const": "inBounce"
                    },
                    {
                        "const": "outBounce"
                    },
                    {
                        "const": "inOutBounce"
                    },
                    {
                        "const": "inBack"
                    },
                    {
                        "const": "outBack"
                    },
                    {
                        "const": "inOutBack"
                    },
                    {
                        "const": "inElastic"
                    },
                    {
                        "const": "outElastic"
                    },
                    {
                        "const": "inOutElastic"
                    },
                    {
                        "const": "out(p = 1.675)"
                    },
                    {
                        "const": "inOut(p = 1.675)"
                    },
                    {
                        "const": "inBack(overshoot = 1.7)"
                    },
                    {
                        "const": "outBack(overshoot = 1.7)"
                    },
                    {
                        "const": "inOutBack(overshoot = 1.7)"
                    },
                    {
                        "const": "inElastic(amplitude = 1, period = .3)"
                    },
                    {
                        "const": "outElastic(amplitude = 1, period = .3)"
                    },
                    {
                        "const": "inOutElastic(amplitude = 1, period = .3)"
                    },
                    {
                        "type": "string"
                    },
                    {
                        "type": "object"
                    }
                ]
            },
            "spring": {
                "type": "object"
            },
            "aliasToRemoveAfter": {
                "type": [
                    "string",
                    "object"
                ]
            },
            "tickerAliasToResume": {
                "type": [
                    "string",
                    "object"
                ]
            },
            "tickerIdToResume": {
                "type": [
                    "string",
                    "object"
                ]
            }
        },
        "additionalProperties": false
    },
    "twistin": {
        "type": "object",
        "properties": {
            "angle": {
                "type": "number"
            },
            "radius": {
                "type": "number"
            },
            "origin": {
                "type": "object"
            },
            "fadeComponent": {
                "type": "boolean"
            },
            "completeOnContinue": {
                "type": "boolean"
            },
            "animateOldComponentOut": {
                "type": "boolean"
            },
            "muted": {
                "type": "boolean"
            },
            "id": {
                "type": [
                    "string",
                    "number"
                ]
            },
            "reversed": {
                "type": "boolean"
            },
            "alternate": {
                "type": "boolean"
            },
            "loop": {
                "anyOf": [
                    {
                        "type": "number"
                    },
                    {
                        "const": false
                    },
                    {
                        "const": true
                    }
                ]
            },
            "frameRate": {
                "type": "number"
            },
            "playbackRate": {
                "type": "number"
            },
            "priority": {
                "type": "number"
            },
            "duration": {
                "type": "number"
            },
            "delay": {
                "type": "number"
            },
            "loopDelay": {
                "type": "number"
            },
            "autoplay": {
                "type": "boolean"
            },
            "ease": {
                "anyOf": [
                    {
                        "const": "linear"
                    },
                    {
                        "const": "none"
                    },
                    {
                        "const": "in"
                    },
                    {
                        "const": "out"
                    },
                    {
                        "const": "inOut"
                    },
                    {
                        "const": "inQuad"
                    },
                    {
                        "const": "outQuad"
                    },
                    {
                        "const": "inOutQuad"
                    },
                    {
                        "const": "inCubic"
                    },
                    {
                        "const": "outCubic"
                    },
                    {
                        "const": "inOutCubic"
                    },
                    {
                        "const": "inQuart"
                    },
                    {
                        "const": "outQuart"
                    },
                    {
                        "const": "inOutQuart"
                    },
                    {
                        "const": "inQuint"
                    },
                    {
                        "const": "outQuint"
                    },
                    {
                        "const": "inOutQuint"
                    },
                    {
                        "const": "inSine"
                    },
                    {
                        "const": "outSine"
                    },
                    {
                        "const": "inOutSine"
                    },
                    {
                        "const": "inCirc"
                    },
                    {
                        "const": "outCirc"
                    },
                    {
                        "const": "inOutCirc"
                    },
                    {
                        "const": "inExpo"
                    },
                    {
                        "const": "outExpo"
                    },
                    {
                        "const": "inOutExpo"
                    },
                    {
                        "const": "inBounce"
                    },
                    {
                        "const": "outBounce"
                    },
                    {
                        "const": "inOutBounce"
                    },
                    {
                        "const": "inBack"
                    },
                    {
                        "const": "outBack"
                    },
                    {
                        "const": "inOutBack"
                    },
                    {
                        "const": "inElastic"
                    },
                    {
                        "const": "outElastic"
                    },
                    {
                        "const": "inOutElastic"
                    },
                    {
                        "const": "out(p = 1.675)"
                    },
                    {
                        "const": "inOut(p = 1.675)"
                    },
                    {
                        "const": "inBack(overshoot = 1.7)"
                    },
                    {
                        "const": "outBack(overshoot = 1.7)"
                    },
                    {
                        "const": "inOutBack(overshoot = 1.7)"
                    },
                    {
                        "const": "inElastic(amplitude = 1, period = .3)"
                    },
                    {
                        "const": "outElastic(amplitude = 1, period = .3)"
                    },
                    {
                        "const": "inOutElastic(amplitude = 1, period = .3)"
                    },
                    {
                        "type": "string"
                    },
                    {
                        "type": "object"
                    }
                ]
            },
            "spring": {
                "type": "object"
            },
            "aliasToRemoveAfter": {
                "type": [
                    "string",
                    "object"
                ]
            },
            "tickerAliasToResume": {
                "type": [
                    "string",
                    "object"
                ]
            },
            "tickerIdToResume": {
                "type": [
                    "string",
                    "object"
                ]
            }
        },
        "additionalProperties": false
    },
    "warpin": {
        "type": "object",
        "properties": {
            "strength": {
                "type": "number"
            },
            "origin": {
                "type": "object"
            },
            "fadeComponent": {
                "type": "boolean"
            },
            "completeOnContinue": {
                "type": "boolean"
            },
            "animateOldComponentOut": {
                "type": "boolean"
            },
            "muted": {
                "type": "boolean"
            },
            "id": {
                "type": [
                    "string",
                    "number"
                ]
            },
            "reversed": {
                "type": "boolean"
            },
            "alternate": {
                "type": "boolean"
            },
            "loop": {
                "anyOf": [
                    {
                        "type": "number"
                    },
                    {
                        "const": false
                    },
                    {
                        "const": true
                    }
                ]
            },
            "frameRate": {
                "type": "number"
            },
            "playbackRate": {
                "type": "number"
            },
            "priority": {
                "type": "number"
            },
            "duration": {
                "type": "number"
            },
            "delay": {
                "type": "number"
            },
            "loopDelay": {
                "type": "number"
            },
            "autoplay": {
                "type": "boolean"
            },
            "ease": {
                "anyOf": [
                    {
                        "const": "linear"
                    },
                    {
                        "const": "none"
                    },
                    {
                        "const": "in"
                    },
                    {
                        "const": "out"
                    },
                    {
                        "const": "inOut"
                    },
                    {
                        "const": "inQuad"
                    },
                    {
                        "const": "outQuad"
                    },
                    {
                        "const": "inOutQuad"
                    },
                    {
                        "const": "inCubic"
                    },
                    {
                        "const": "outCubic"
                    },
                    {
                        "const": "inOutCubic"
                    },
                    {
                        "const": "inQuart"
                    },
                    {
                        "const": "outQuart"
                    },
                    {
                        "const": "inOutQuart"
                    },
                    {
                        "const": "inQuint"
                    },
                    {
                        "const": "outQuint"
                    },
                    {
                        "const": "inOutQuint"
                    },
                    {
                        "const": "inSine"
                    },
                    {
                        "const": "outSine"
                    },
                    {
                        "const": "inOutSine"
                    },
                    {
                        "const": "inCirc"
                    },
                    {
                        "const": "outCirc"
                    },
                    {
                        "const": "inOutCirc"
                    },
                    {
                        "const": "inExpo"
                    },
                    {
                        "const": "outExpo"
                    },
                    {
                        "const": "inOutExpo"
                    },
                    {
                        "const": "inBounce"
                    },
                    {
                        "const": "outBounce"
                    },
                    {
                        "const": "inOutBounce"
                    },
                    {
                        "const": "inBack"
                    },
                    {
                        "const": "outBack"
                    },
                    {
                        "const": "inOutBack"
                    },
                    {
                        "const": "inElastic"
                    },
                    {
                        "const": "outElastic"
                    },
                    {
                        "const": "inOutElastic"
                    },
                    {
                        "const": "out(p = 1.675)"
                    },
                    {
                        "const": "inOut(p = 1.675)"
                    },
                    {
                        "const": "inBack(overshoot = 1.7)"
                    },
                    {
                        "const": "outBack(overshoot = 1.7)"
                    },
                    {
                        "const": "inOutBack(overshoot = 1.7)"
                    },
                    {
                        "const": "inElastic(amplitude = 1, period = .3)"
                    },
                    {
                        "const": "outElastic(amplitude = 1, period = .3)"
                    },
                    {
                        "const": "inOutElastic(amplitude = 1, period = .3)"
                    },
                    {
                        "type": "string"
                    },
                    {
                        "type": "object"
                    }
                ]
            },
            "spring": {
                "type": "object"
            },
            "aliasToRemoveAfter": {
                "type": [
                    "string",
                    "object"
                ]
            },
            "tickerAliasToResume": {
                "type": [
                    "string",
                    "object"
                ]
            },
            "tickerIdToResume": {
                "type": [
                    "string",
                    "object"
                ]
            }
        },
        "additionalProperties": false
    },
    "ripplein": {
        "type": "object",
        "properties": {
            "origin": {
                "type": "object"
            },
            "amplitude": {
                "type": "number"
            },
            "wavelength": {
                "type": "number"
            },
            "speed": {
                "type": "number"
            },
            "fadeComponent": {
                "type": "boolean"
            },
            "completeOnContinue": {
                "type": "boolean"
            },
            "animateOldComponentOut": {
                "type": "boolean"
            },
            "muted": {
                "type": "boolean"
            },
            "id": {
                "type": [
                    "string",
                    "number"
                ]
            },
            "reversed": {
                "type": "boolean"
            },
            "alternate": {
                "type": "boolean"
            },
            "loop": {
                "anyOf": [
                    {
                        "type": "number"
                    },
                    {
                        "const": false
                    },
                    {
                        "const": true
                    }
                ]
            },
            "frameRate": {
                "type": "number"
            },
            "playbackRate": {
                "type": "number"
            },
            "priority": {
                "type": "number"
            },
            "duration": {
                "type": "number"
            },
            "delay": {
                "type": "number"
            },
            "loopDelay": {
                "type": "number"
            },
            "autoplay": {
                "type": "boolean"
            },
            "ease": {
                "anyOf": [
                    {
                        "const": "linear"
                    },
                    {
                        "const": "none"
                    },
                    {
                        "const": "in"
                    },
                    {
                        "const": "out"
                    },
                    {
                        "const": "inOut"
                    },
                    {
                        "const": "inQuad"
                    },
                    {
                        "const": "outQuad"
                    },
                    {
                        "const": "inOutQuad"
                    },
                    {
                        "const": "inCubic"
                    },
                    {
                        "const": "outCubic"
                    },
                    {
                        "const": "inOutCubic"
                    },
                    {
                        "const": "inQuart"
                    },
                    {
                        "const": "outQuart"
                    },
                    {
                        "const": "inOutQuart"
                    },
                    {
                        "const": "inQuint"
                    },
                    {
                        "const": "outQuint"
                    },
                    {
                        "const": "inOutQuint"
                    },
                    {
                        "const": "inSine"
                    },
                    {
                        "const": "outSine"
                    },
                    {
                        "const": "inOutSine"
                    },
                    {
                        "const": "inCirc"
                    },
                    {
                        "const": "outCirc"
                    },
                    {
                        "const": "inOutCirc"
                    },
                    {
                        "const": "inExpo"
                    },
                    {
                        "const": "outExpo"
                    },
                    {
                        "const": "inOutExpo"
                    },
                    {
                        "const": "inBounce"
                    },
                    {
                        "const": "outBounce"
                    },
                    {
                        "const": "inOutBounce"
                    },
                    {
                        "const": "inBack"
                    },
                    {
                        "const": "outBack"
                    },
                    {
                        "const": "inOutBack"
                    },
                    {
                        "const": "inElastic"
                    },
                    {
                        "const": "outElastic"
                    },
                    {
                        "const": "inOutElastic"
                    },
                    {
                        "const": "out(p = 1.675)"
                    },
                    {
                        "const": "inOut(p = 1.675)"
                    },
                    {
                        "const": "inBack(overshoot = 1.7)"
                    },
                    {
                        "const": "outBack(overshoot = 1.7)"
                    },
                    {
                        "const": "inOutBack(overshoot = 1.7)"
                    },
                    {
                        "const": "inElastic(amplitude = 1, period = .3)"
                    },
                    {
                        "const": "outElastic(amplitude = 1, period = .3)"
                    },
                    {
                        "const": "inOutElastic(amplitude = 1, period = .3)"
                    },
                    {
                        "type": "string"
                    },
                    {
                        "type": "object"
                    }
                ]
            },
            "spring": {
                "type": "object"
            },
            "aliasToRemoveAfter": {
                "type": [
                    "string",
                    "object"
                ]
            },
            "tickerAliasToResume": {
                "type": [
                    "string",
                    "object"
                ]
            },
            "tickerIdToResume": {
                "type": [
                    "string",
                    "object"
                ]
            }
        },
        "additionalProperties": false
    },
    "noisedissolvein": {
        "type": "object",
        "properties": {
            "edge": {
                "enum": [
                    "hard",
                    "soft"
                ]
            },
            "noiseScale": {
                "type": "number"
            },
            "seed": {
                "type": "number"
            },
            "fadeComponent": {
                "type": "boolean"
            },
            "completeOnContinue": {
                "type": "boolean"
            },
            "animateOldComponentOut": {
                "type": "boolean"
            },
            "muted": {
                "type": "boolean"
            },
            "id": {
                "type": [
                    "string",
                    "number"
                ]
            },
            "reversed": {
                "type": "boolean"
            },
            "alternate": {
                "type": "boolean"
            },
            "loop": {
                "anyOf": [
                    {
                        "type": "number"
                    },
                    {
                        "const": false
                    },
                    {
                        "const": true
                    }
                ]
            },
            "frameRate": {
                "type": "number"
            },
            "playbackRate": {
                "type": "number"
            },
            "priority": {
                "type": "number"
            },
            "duration": {
                "type": "number"
            },
            "delay": {
                "type": "number"
            },
            "loopDelay": {
                "type": "number"
            },
            "autoplay": {
                "type": "boolean"
            },
            "ease": {
                "anyOf": [
                    {
                        "const": "linear"
                    },
                    {
                        "const": "none"
                    },
                    {
                        "const": "in"
                    },
                    {
                        "const": "out"
                    },
                    {
                        "const": "inOut"
                    },
                    {
                        "const": "inQuad"
                    },
                    {
                        "const": "outQuad"
                    },
                    {
                        "const": "inOutQuad"
                    },
                    {
                        "const": "inCubic"
                    },
                    {
                        "const": "outCubic"
                    },
                    {
                        "const": "inOutCubic"
                    },
                    {
                        "const": "inQuart"
                    },
                    {
                        "const": "outQuart"
                    },
                    {
                        "const": "inOutQuart"
                    },
                    {
                        "const": "inQuint"
                    },
                    {
                        "const": "outQuint"
                    },
                    {
                        "const": "inOutQuint"
                    },
                    {
                        "const": "inSine"
                    },
                    {
                        "const": "outSine"
                    },
                    {
                        "const": "inOutSine"
                    },
                    {
                        "const": "inCirc"
                    },
                    {
                        "const": "outCirc"
                    },
                    {
                        "const": "inOutCirc"
                    },
                    {
                        "const": "inExpo"
                    },
                    {
                        "const": "outExpo"
                    },
                    {
                        "const": "inOutExpo"
                    },
                    {
                        "const": "inBounce"
                    },
                    {
                        "const": "outBounce"
                    },
                    {
                        "const": "inOutBounce"
                    },
                    {
                        "const": "inBack"
                    },
                    {
                        "const": "outBack"
                    },
                    {
                        "const": "inOutBack"
                    },
                    {
                        "const": "inElastic"
                    },
                    {
                        "const": "outElastic"
                    },
                    {
                        "const": "inOutElastic"
                    },
                    {
                        "const": "out(p = 1.675)"
                    },
                    {
                        "const": "inOut(p = 1.675)"
                    },
                    {
                        "const": "inBack(overshoot = 1.7)"
                    },
                    {
                        "const": "outBack(overshoot = 1.7)"
                    },
                    {
                        "const": "inOutBack(overshoot = 1.7)"
                    },
                    {
                        "const": "inElastic(amplitude = 1, period = .3)"
                    },
                    {
                        "const": "outElastic(amplitude = 1, period = .3)"
                    },
                    {
                        "const": "inOutElastic(amplitude = 1, period = .3)"
                    },
                    {
                        "type": "string"
                    },
                    {
                        "type": "object"
                    }
                ]
            },
            "spring": {
                "type": "object"
            },
            "aliasToRemoveAfter": {
                "type": [
                    "string",
                    "object"
                ]
            },
            "tickerAliasToResume": {
                "type": [
                    "string",
                    "object"
                ]
            },
            "tickerIdToResume": {
                "type": [
                    "string",
                    "object"
                ]
            }
        },
        "additionalProperties": false
    },
    "tvin": {
        "type": "object",
        "properties": {
            "lineThickness": {
                "type": "number"
            },
            "brightness": {
                "type": "number"
            },
            "scanlines": {
                "type": "boolean"
            },
            "completeOnContinue": {
                "type": "boolean"
            },
            "animateOldComponentOut": {
                "type": "boolean"
            },
            "muted": {
                "type": "boolean"
            },
            "id": {
                "type": [
                    "string",
                    "number"
                ]
            },
            "reversed": {
                "type": "boolean"
            },
            "alternate": {
                "type": "boolean"
            },
            "loop": {
                "anyOf": [
                    {
                        "type": "number"
                    },
                    {
                        "const": false
                    },
                    {
                        "const": true
                    }
                ]
            },
            "frameRate": {
                "type": "number"
            },
            "playbackRate": {
                "type": "number"
            },
            "priority": {
                "type": "number"
            },
            "duration": {
                "type": "number"
            },
            "delay": {
                "type": "number"
            },
            "loopDelay": {
                "type": "number"
            },
            "autoplay": {
                "type": "boolean"
            },
            "ease": {
                "anyOf": [
                    {
                        "const": "linear"
                    },
                    {
                        "const": "none"
                    },
                    {
                        "const": "in"
                    },
                    {
                        "const": "out"
                    },
                    {
                        "const": "inOut"
                    },
                    {
                        "const": "inQuad"
                    },
                    {
                        "const": "outQuad"
                    },
                    {
                        "const": "inOutQuad"
                    },
                    {
                        "const": "inCubic"
                    },
                    {
                        "const": "outCubic"
                    },
                    {
                        "const": "inOutCubic"
                    },
                    {
                        "const": "inQuart"
                    },
                    {
                        "const": "outQuart"
                    },
                    {
                        "const": "inOutQuart"
                    },
                    {
                        "const": "inQuint"
                    },
                    {
                        "const": "outQuint"
                    },
                    {
                        "const": "inOutQuint"
                    },
                    {
                        "const": "inSine"
                    },
                    {
                        "const": "outSine"
                    },
                    {
                        "const": "inOutSine"
                    },
                    {
                        "const": "inCirc"
                    },
                    {
                        "const": "outCirc"
                    },
                    {
                        "const": "inOutCirc"
                    },
                    {
                        "const": "inExpo"
                    },
                    {
                        "const": "outExpo"
                    },
                    {
                        "const": "inOutExpo"
                    },
                    {
                        "const": "inBounce"
                    },
                    {
                        "const": "outBounce"
                    },
                    {
                        "const": "inOutBounce"
                    },
                    {
                        "const": "inBack"
                    },
                    {
                        "const": "outBack"
                    },
                    {
                        "const": "inOutBack"
                    },
                    {
                        "const": "inElastic"
                    },
                    {
                        "const": "outElastic"
                    },
                    {
                        "const": "inOutElastic"
                    },
                    {
                        "const": "out(p = 1.675)"
                    },
                    {
                        "const": "inOut(p = 1.675)"
                    },
                    {
                        "const": "inBack(overshoot = 1.7)"
                    },
                    {
                        "const": "outBack(overshoot = 1.7)"
                    },
                    {
                        "const": "inOutBack(overshoot = 1.7)"
                    },
                    {
                        "const": "inElastic(amplitude = 1, period = .3)"
                    },
                    {
                        "const": "outElastic(amplitude = 1, period = .3)"
                    },
                    {
                        "const": "inOutElastic(amplitude = 1, period = .3)"
                    },
                    {
                        "type": "string"
                    },
                    {
                        "type": "object"
                    }
                ]
            },
            "spring": {
                "type": "object"
            },
            "aliasToRemoveAfter": {
                "type": [
                    "string",
                    "object"
                ]
            },
            "tickerAliasToResume": {
                "type": [
                    "string",
                    "object"
                ]
            },
            "tickerIdToResume": {
                "type": [
                    "string",
                    "object"
                ]
            }
        },
        "additionalProperties": false
    },
    "pinchin": {
        "type": "object",
        "properties": {
            "strength": {
                "type": "number"
            },
            "mode": {
                "enum": [
                    "pinch",
                    "bulge"
                ]
            },
            "radius": {
                "type": "number"
            },
            "origin": {
                "type": "object"
            },
            "fadeComponent": {
                "type": "boolean"
            },
            "completeOnContinue": {
                "type": "boolean"
            },
            "animateOldComponentOut": {
                "type": "boolean"
            },
            "muted": {
                "type": "boolean"
            },
            "id": {
                "type": [
                    "string",
                    "number"
                ]
            },
            "reversed": {
                "type": "boolean"
            },
            "alternate": {
                "type": "boolean"
            },
            "loop": {
                "anyOf": [
                    {
                        "type": "number"
                    },
                    {
                        "const": false
                    },
                    {
                        "const": true
                    }
                ]
            },
            "frameRate": {
                "type": "number"
            },
            "playbackRate": {
                "type": "number"
            },
            "priority": {
                "type": "number"
            },
            "duration": {
                "type": "number"
            },
            "delay": {
                "type": "number"
            },
            "loopDelay": {
                "type": "number"
            },
            "autoplay": {
                "type": "boolean"
            },
            "ease": {
                "anyOf": [
                    {
                        "const": "linear"
                    },
                    {
                        "const": "none"
                    },
                    {
                        "const": "in"
                    },
                    {
                        "const": "out"
                    },
                    {
                        "const": "inOut"
                    },
                    {
                        "const": "inQuad"
                    },
                    {
                        "const": "outQuad"
                    },
                    {
                        "const": "inOutQuad"
                    },
                    {
                        "const": "inCubic"
                    },
                    {
                        "const": "outCubic"
                    },
                    {
                        "const": "inOutCubic"
                    },
                    {
                        "const": "inQuart"
                    },
                    {
                        "const": "outQuart"
                    },
                    {
                        "const": "inOutQuart"
                    },
                    {
                        "const": "inQuint"
                    },
                    {
                        "const": "outQuint"
                    },
                    {
                        "const": "inOutQuint"
                    },
                    {
                        "const": "inSine"
                    },
                    {
                        "const": "outSine"
                    },
                    {
                        "const": "inOutSine"
                    },
                    {
                        "const": "inCirc"
                    },
                    {
                        "const": "outCirc"
                    },
                    {
                        "const": "inOutCirc"
                    },
                    {
                        "const": "inExpo"
                    },
                    {
                        "const": "outExpo"
                    },
                    {
                        "const": "inOutExpo"
                    },
                    {
                        "const": "inBounce"
                    },
                    {
                        "const": "outBounce"
                    },
                    {
                        "const": "inOutBounce"
                    },
                    {
                        "const": "inBack"
                    },
                    {
                        "const": "outBack"
                    },
                    {
                        "const": "inOutBack"
                    },
                    {
                        "const": "inElastic"
                    },
                    {
                        "const": "outElastic"
                    },
                    {
                        "const": "inOutElastic"
                    },
                    {
                        "const": "out(p = 1.675)"
                    },
                    {
                        "const": "inOut(p = 1.675)"
                    },
                    {
                        "const": "inBack(overshoot = 1.7)"
                    },
                    {
                        "const": "outBack(overshoot = 1.7)"
                    },
                    {
                        "const": "inOutBack(overshoot = 1.7)"
                    },
                    {
                        "const": "inElastic(amplitude = 1, period = .3)"
                    },
                    {
                        "const": "outElastic(amplitude = 1, period = .3)"
                    },
                    {
                        "const": "inOutElastic(amplitude = 1, period = .3)"
                    },
                    {
                        "type": "string"
                    },
                    {
                        "type": "object"
                    }
                ]
            },
            "spring": {
                "type": "object"
            },
            "aliasToRemoveAfter": {
                "type": [
                    "string",
                    "object"
                ]
            },
            "tickerAliasToResume": {
                "type": [
                    "string",
                    "object"
                ]
            },
            "tickerIdToResume": {
                "type": [
                    "string",
                    "object"
                ]
            }
        },
        "additionalProperties": false
    }
};
