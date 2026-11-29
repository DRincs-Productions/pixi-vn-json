import { LabelJson } from "@drincs/pixi-vn-json/interpreter";
import type { PixiVNJsonLabelStep } from "@drincs/pixi-vn-json/schema";
import { Game } from "@drincs/pixi-vn";
import { stepHistory } from "@drincs/pixi-vn/history";
import { NarrationManagerStatic, narration, RegisteredLabels } from "@drincs/pixi-vn/narration";
import { expect, test } from "vitest";
import { importPixiVNJson } from "../src";

test("getStepSha distinguishes steps by their content", () => {
    const label = new LabelJson("sha_label", [
        { dialogue: "a" },
        { dialogue: "b" },
        { dialogue: "a" },
        () => ({ dialogue: "generated" }),
    ]);

    const shas = [0, 1, 2, 3].map((index) => label.getStepSha(index));
    expect(shas.every((sha) => typeof sha === "string")).toBe(true);
    expect(shas[0]).not.toBe(shas[1]);
    expect(shas[0]).toBe(shas[2]); // identical content, identical sha
    expect(shas[3]).not.toBe(shas[0]);
    expect(label.getStepSha(-1)).toBeUndefined();
    expect(label.getStepSha(4)).toBeUndefined();
});

test("getStepSha changes when a step is edited", () => {
    const before = new LabelJson("sha_label", [{ dialogue: "Hello" }]);
    const after = new LabelJson("sha_label", [{ dialogue: "hello" }]);
    expect(before.getStepSha(0)).not.toBe(after.getStepSha(0));
});

// Needs the save validation added in @drincs/pixi-vn 1.9.10.
test.runIf(typeof NarrationManagerStatic.validateOpenedLabels === "function")(
    "a save made on a JSON step that was later changed goes back to the previous step",
    async () => {
        const original: PixiVNJsonLabelStep[] = [
            { dialogue: "s0" },
            { dialogue: "s1" },
            { dialogue: "s2" },
        ];
        Game.clear();
        stepHistory.goBackMode = "step";
        await importPixiVNJson({ labels: { sha_save: original } });
        await narration.call("sha_save", {});
        await narration.continue({});
        await narration.continue({});
        expect(narration.dialogue?.text).toBe("s2");
        const save = structuredClone(await Game.exportGameState());

        // the game is updated: the step the player saved on is changed
        Game.clear();
        RegisteredLabels.clear();
        await importPixiVNJson({
            labels: { sha_save: [{ dialogue: "s0" }, { dialogue: "s1" }, { dialogue: "s2 v2" }] },
        });
        await Game.restoreGameState(save);

        expect(narration.dialogue?.text).toBe("s1");
        await narration.continue({});
        expect(narration.dialogue?.text).toBe("s2 v2");
    },
);
