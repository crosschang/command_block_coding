// Append once to the existing UsedThis JavaScript. Run one chat input at a time.
// World fixtures and cleanup commands are in the v0.0.12 QA runbook.

function qa12SelfTarget(): MCFunctionFields.TargetValue {
    return MCFunctionFields.targetSelector(MCFunctionFields.self(MCFunctionFields.noSelectorCondition()))
}

player.onChat("qa12smoke", function (test) {
    if (test == 1) {
        Command.execute(
            Command.executeIfEntity(Command.ExecutePolarity.If, qa12SelfTarget(), Command.executeEnd()),
            MCFunctionExecuteRun.say("QA12_EXECUTE_OK")
        )
    } else if (test == 2) {
        Command.listPlayers()
    }
})

DialogueC.file("qa12_button_test", "1.20.80", function () {
    DialogueC.scene("qa12_dialogue_a", ResourceText.plain("QA-A 미리보기"), ResourceText.plain("6번을 선택하세요."), function () {
        DialogueC.button(ResourceText.plain("선택 1"), function () {})
        DialogueC.button(ResourceText.plain("선택 2"), function () {})
        DialogueC.button(ResourceText.plain("선택 3"), function () {})
        DialogueC.button(ResourceText.plain("선택 4"), function () {})
        DialogueC.button(ResourceText.plain("선택 5"), function () {})
        DialogueC.button(ResourceText.plain("선택 6"), function () {
            DialogueOne.command("scoreboard players add qa12test qa12_btn 1")
            DialogueC.nextScene("qa12_dialogue_b")
        })
    })
    DialogueC.scene("qa12_dialogue_b", ResourceText.plain("QA-B"), ResourceText.plain("정상 전환"), function () {})
    DialogueC.scene("qa12_dialogue_fail", ResourceText.plain("QA-A 실패 시험"), ResourceText.plain("두 번째 명령이 실패합니다."), function () {
        DialogueC.button(ResourceText.plain("실패 시험"), function () {
            DialogueOne.command("scoreboard players add qa12test qa12_btn 1")
            DialogueOne.command("testfor @s[tag=qa12_absent]")
            DialogueOne.command("scoreboard players add qa12test qa12_btn 10")
            DialogueC.nextScene("qa12_dialogue_b")
        })
    })
})

player.onChat("qa12dialogue", function (test) {
    if (test == 1) {
        ResourceFiles.previewLiveDialogue("qa12_dialogue_a")
    } else if (test == 2) {
        ResourceFiles.previewLiveDialogue("qa12_dialogue_fail")
    }
})

player.onChat("qa12area", function (test) {
    if (test == 6) {
        Command.tickingAreaList()
    } else if (test == 7) {
        Command.tickingAreaList(true)
    } else if (test == 8) {
        Command.tickingAreaPreload(Command.areaReferenceName("qa12_area"))
    } else if (test == 9) {
        Command.tickingAreaPreload(Command.areaReferencePosition(
            MCFunctionPositionFields.absolute(3072, 80, 3072)
        ))
    }
})

player.onChat("qa12locate", function (test, variant) {
    if (test == 27) {
        Command.locate(Command.LocateChoice.Biome, "minecraft:plains")
    } else if (test == 28) {
        Command.locate(Command.LocateChoice.Structure, "village")
    } else if (test == 29) {
        if (variant == 1) {
            Command.locate(Command.LocateChoice.Structure, "village",
                Command.locateNewChunks(MCFunctionFields.BooleanLiteral.True))
        } else if (variant == 2) {
            Command.locate(Command.LocateChoice.Structure, "village",
                Command.locateNewChunks(MCFunctionFields.BooleanLiteral.False))
        }
    } else if (test == 31) {
        Command.locate(Command.LocateChoice.Biome, "minecraft:basalt_deltas")
    }
})

FunctionFile.define("qa12scope_true", function () {
    Command.execute(
        Command.executeIfEntity(Command.ExecutePolarity.If, qa12SelfTarget(), Command.executeEnd()),
        MCFunctionExecuteRun.locateBiome("minecraft:plains")
    )
    Command.say("QA12_SCOPE_TRUE_AFTER")
})

FunctionFile.define("qa12scope_false", function () {
    Command.execute(
        Command.executeIfEntity(Command.ExecutePolarity.Unless, qa12SelfTarget(), Command.executeEnd()),
        MCFunctionExecuteRun.locateBiome("minecraft:plains")
    )
    Command.say("QA12_SCOPE_FALSE_AFTER")
})

FunctionFile.define("qa12scope_moved", function () {
    Command.execute(
        Command.executeIn(Command.ExecuteDimensionChoice.Nether,
            Command.executePositioned(MCFunctionPositionFields.absolute(16, 64, 48), Command.executeEnd())),
        MCFunctionExecuteRun.locateBiome("minecraft:basalt_deltas")
    )
    Command.say("QA12_SCOPE_MOVED_AFTER")
})

player.onChat("qa12scope", function (test) {
    if (test == 1) {
        FunctionFile.runPreview("qa12scope_true")
    } else if (test == 2) {
        FunctionFile.runPreview("qa12scope_false")
    } else if (test == 3) {
        FunctionFile.runPreview("qa12scope_moved")
    }
})

player.onChat("qa12tp", function () {
    const target = MCFunctionFields.targetSelector(MCFunctionFields.allEntities(
        MCFunctionFields.addTagFilter("qa12_tp", false, MCFunctionFields.noSelectorCondition())
    ))
    Command.teleportUnified(Command.teleportDestinationTarget(target), MCFunctionFields.BooleanLiteral.False)
})

player.onChat("qa12weather", function (test) {
    if (test == 1) {
        Command.weatherSet(Command.WeatherChoice.Rain, Command.weatherDuration(600))
    } else if (test == 2) {
        Command.weatherSet(Command.WeatherChoice.Rain)
    }
})

player.onChat("qa12uri", function (test) {
    if (test == 11) {
        Command.resourceUriManage(Command.ResourceUriManageAction.Show)
    } else if (test == 12) {
        Command.resourceUriManage(Command.ResourceUriManageAction.Clear)
    } else if (test == 13) {
        Command.resourceUriConfigure(Command.resourceUriTargetDefault())
    } else if (test == 14) {
        Command.resourceUriConfigure(Command.resourceUriTargetDefault(), "https://example.invalid/qa12-default")
    } else if (test == 15) {
        Command.resourceUriConfigure(Command.resourceUriTargetNamed("qa12_uri"))
    } else if (test == 16) {
        Command.resourceUriConfigure(Command.resourceUriTargetNamed("qa12_uri"), "https://example.invalid/qa12-named")
    } else if (test == 17) {
        Command.resourceUriClearTarget(Command.resourceUriTargetDefault())
    } else if (test == 18) {
        Command.resourceUriClearTarget(Command.resourceUriTargetNamed("qa12_uri"))
    }
})

// Beta follow-up. Append just this handler if the earlier QA code is already in UsedThis.
player.onChat("qa12beta", function (test) {
    if (test == 1) {
        const ticket = MCFunctionLiveQuery.requestClosestBiome("minecraft:plains")
        let result = MCFunctionLiveQuery.tryRead(ticket)
        for (let attempt = 0; attempt < 12 && MCFunctionLiveQuery.status(result) == "PENDING"; attempt++) {
            loops.pause(400)
            result = MCFunctionLiveQuery.tryRead(ticket)
        }
        const status = MCFunctionLiveQuery.status(result)
        if (status == "PENDING") {
            MCFunctionLiveQuery.cancel(ticket)
        }
        if (MCFunctionLiveQuery.success(result)) {
            player.say("QA12 BIOME_VALUE " + status + " " + MCFunctionLiveQuery.item(result, 0) + " " +
                MCFunctionLiveQuery.item(result, 1))
        } else {
            player.say("QA12 BIOME_VALUE " + status)
        }
    } else if (test == 2) {
        Command.gamerule(Command.gameruleQueryAction(MCFunctionGameruleLibrary.playerwaypoints()))
    } else if (test == 3) {
        Command.gamerule(Command.gameruleEnumAction(MCFunctionGameruleLibrary.playerwaypoints(), "everyone"))
    } else if (test == 4) {
        Command.gamerule(Command.gameruleEnumAction(MCFunctionGameruleLibrary.playerwaypoints(), "off"))
    }
})
