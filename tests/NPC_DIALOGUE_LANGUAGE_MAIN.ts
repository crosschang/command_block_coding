// Copy into the MakeCode project that opens the bundled 0.0.12 NPC test scene.
player.onChat("npcscene", function (choice) {
    if (choice == 1) {
        ResourceFiles.openNpcDialogue("cbx_config_welcome",
            ResourceFiles.dialogueLocale(ResourceFiles.DialogueLanguage.Korean))
    } else if (choice == 2) {
        ResourceFiles.openNpcDialogue("cbx_config_welcome",
            ResourceFiles.dialogueLocale(ResourceFiles.DialogueLanguage.English))
    } else {
        player.say("npcscene 1 = 한국어 / npcscene 2 = English")
    }
})
