// Run in CBX QA after preparing each state in the stage 5 plan.

player.onChat("qa5test", function (test) {
    if (test == 1) {
        player.say("QA-05-001 BEGIN")
        Command.testFor(
            Command.testForEntityCheck(
                MCFunctionFields.targetSelector(
                    MCFunctionFields.allEntities(
                        MCFunctionFields.addTagFilter(
                            "qa5_e1",
                            false,
                            MCFunctionFields.addNumberCondition(
                                MCFunctionFields.SelectorNumberConditionType.Count,
                                1,
                                MCFunctionFields.noSelectorCondition()
                            )
                        )
                    )
                )
            )
        )
        player.say("QA-05-001 RETURN")
    } else if (test == 2) {
        player.say("QA-05-002 BEGIN")
        Command.testFor(
            Command.testForBlockCheck(
                MCFunctionPositionFields.absolute(14, 220, 61),
                MCFunctionBlockLibrary.custom("minecraft:stone")
            )
        )
        player.say("QA-05-002 RETURN")
    } else if (test == 3) {
        player.say("QA-05-003 BEGIN")
        Command.testFor(
            Command.testForBlockCheck(
                MCFunctionPositionFields.absolute(14, 220, 61),
                MCFunctionBlockLibrary.custom("minecraft:oak_log"),
                MCFunctionBlockStateFields.text("pillar_axis", "x", MCFunctionBlockStateFields.none())
            )
        )
        player.say("QA-05-003 RETURN")
    } else if (test == 4) {
        player.say("QA-05-004 BEGIN")
        Command.testFor(
            Command.testForBlocksCheck(
                MCFunctionPositionFields.absolute(14, 220, 65),
                MCFunctionPositionFields.absolute(16, 220, 65),
                MCFunctionPositionFields.absolute(20, 220, 65),
                Command.TestForScanChoice.All
            )
        )
        player.say("QA-05-004 RETURN")
    } else if (test == 5) {
        player.say("QA-05-005 BEGIN")
        Command.testFor(
            Command.testForBlocksCheck(
                MCFunctionPositionFields.absolute(14, 220, 65),
                MCFunctionPositionFields.absolute(16, 220, 65),
                MCFunctionPositionFields.absolute(20, 220, 65),
                Command.TestForScanChoice.Masked
            )
        )
        player.say("QA-05-005 RETURN")
    }
})
