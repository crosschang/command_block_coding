// Stage 9, batches 8 and 9. Test only after the matching scenes are ready.
// Native path: load qa9_native.json in a behavior pack and tag one test NPC
// qa9_dialogue_npc. Give it the default title and text from scene qa9_a.
// Live path: use the existing CBX dialogue preview behavior and UI packs.
// For 44, create the dummy objective qa9_btn044 and set qa9test to 0.
// Open the preview, choose button 6 once, close QA-B, then list qa9test's scores.
// Remove the objective after the test.
// For 46, change qa9DialogueUpdated to true, rerun in the same world, and
// check the revised body and the sixth button's new destination.
const qa9DialogueUpdated = false

player.onChat("qa9dialogue", function (test) {
    const npcTag = MCFunctionFields.addTagFilter("qa9_dialogue_npc", false,
        MCFunctionFields.noSelectorCondition())
    const npc = MCFunctionFields.targetSelector(MCFunctionFields.nearestEntity(
        MCFunctionFields.addEntityTypeCondition(
            MCFunctionFields.entity("minecraft:npc"), undefined, npcTag)))
    const host = MCFunctionFields.targetSelector(MCFunctionFields.self(MCFunctionFields.noSelectorCondition()))
    if (test == 39) {
        Command.dialogue(npc, Command.dialogueActionOpen(host))
    } else if (test == 40) {
        Command.dialogue(npc, Command.dialogueActionOpen(host, "qa9_b"))
    } else if (test == 41) {
        Command.dialogue(npc, Command.dialogueActionChange("qa9_b"))
    } else if (test == 42) {
        Command.dialogue(npc, Command.dialogueActionChange("qa9_b", host))
    } else if (test == 410) {
        Command.dialogue(npc, Command.dialogueActionChange("qa9_a"))
    } else if (test == 420) {
        Command.dialogue(npc, Command.dialogueActionChange("qa9_a", host))
    }
})

DialogueC.file("qa9_live", "1.20.80", function () {
    DialogueC.scene("qa9_live_a", ResourceText.plain("QA-A 미리보기"),
        ResourceText.plain(qa9DialogueUpdated ? "수정된 본문" : "원래 본문"), function () {
            DialogueC.button(ResourceText.plain("선택 1"), function () {})
            DialogueC.button(ResourceText.plain("선택 2"), function () {})
            DialogueC.button(ResourceText.plain("선택 3"), function () {})
            DialogueC.button(ResourceText.plain("선택 4"), function () {})
            DialogueC.button(ResourceText.plain("선택 5"), function () {})
            DialogueC.button(ResourceText.plain("선택 6"), function () {
                DialogueOne.command("scoreboard players add qa9test qa9_btn044 1")
                DialogueC.nextScene(qa9DialogueUpdated ? "qa9_live_c" : "qa9_live_b")
            })
        })
    DialogueC.scene("qa9_live_b", ResourceText.plain("QA-B 미리보기"),
        ResourceText.plain("원래 목적지"), function () {})
    DialogueC.scene("qa9_live_c", ResourceText.plain("QA-C 미리보기"),
        ResourceText.plain("수정된 목적지"), function () {})
})

player.onChat("qa9dialoguepreview", function (test) {
    if (test == 43 || test == 44 || test == 46) {
        ResourceFiles.previewLiveDialogue("qa9_live_a")
    }
})
