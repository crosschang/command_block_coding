// QA-05-027 combinations. Prepare each condition and marker area before invoking a function.

FunctionFile.define("qa5chain_c", function () {
    Command.say("qa5chain_c BEFORE")
    ExecuteC.execute(function () {
        ExecuteC.atEntity(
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
        ExecuteC.ifEntity(
            Command.ExecutePolarity.If,
            MCFunctionFields.targetSelector(
                MCFunctionFields.allEntities(
                    MCFunctionFields.addTagFilter(
                        "qa5_e2",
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
        ExecuteC.ifBlock(
            Command.ExecutePolarity.Unless,
            MCFunctionPositionFields.relative(0, 1, 0),
            MCFunctionBlockLibrary.custom("minecraft:glass")
        )
        ExecuteC.ifScore(
            Command.ExecutePolarity.If,
            Command.scoreboardFakePlayer("qa5a"),
            "qa5_cond",
            MCFunctionFields.rangeMinMax(7, 7)
        )
        ExecuteC.run(
            MCFunctionExecuteRun.scoreboard(
                Command.scoreboardPlayersScore(
                    Command.ScoreboardNumberMode.Add,
                    Command.scoreboardFakePlayer("#run"),
                    "qa5_runs",
                    1
                )
            )
        )
    })
    Command.say("qa5chain_c AFTER")
})

FunctionFile.define("qa5chain_one", function () {
    Command.say("qa5chain_one BEFORE")
    ExecuteOne.execute(
        Command.executeAt(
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
            ),
            Command.executeIfEntity(
                Command.ExecutePolarity.If,
                MCFunctionFields.targetSelector(
                    MCFunctionFields.allEntities(
                        MCFunctionFields.addTagFilter(
                            "qa5_e2",
                            false,
                            MCFunctionFields.addNumberCondition(
                                MCFunctionFields.SelectorNumberConditionType.Count,
                                1,
                                MCFunctionFields.noSelectorCondition()
                            )
                        )
                    )
                ),
                Command.executeIfBlock(
                    Command.ExecutePolarity.Unless,
                    MCFunctionPositionFields.relative(0, 1, 0),
                    MCFunctionBlockLibrary.custom("minecraft:glass"),
                    Command.executeIfScore(
                        Command.ExecutePolarity.If,
                        Command.scoreboardFakePlayer("qa5a"),
                        "qa5_cond",
                        MCFunctionFields.rangeMinMax(7, 7),
                        Command.executeEnd()
                    )
                )
            )
        ),
        MCFunctionExecuteRun.scoreboard(
            Command.scoreboardPlayersScore(
                Command.ScoreboardNumberMode.Add,
                Command.scoreboardFakePlayer("#run"),
                "qa5_runs",
                1
            )
        )
    )
    Command.say("qa5chain_one AFTER")
})

FunctionFile.define("qa5order_at_first_c", function () {
    ExecuteC.execute(function () {
        ExecuteC.atEntity(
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
        ExecuteC.positioned(MCFunctionPositionFields.absolute(14, 220, 51))
        ExecuteC.ifBlock(
            Command.ExecutePolarity.If,
            MCFunctionPositionFields.relative(0, 1, 0),
            MCFunctionBlockLibrary.custom("minecraft:stone")
        )
        ExecuteC.run(
            MCFunctionExecuteRun.setblock(
                MCFunctionPositionFields.relative(0, 2, 0),
                MCFunctionBlockLibrary.custom("minecraft:gold_block"),
                MCFunctionBlockStateFields.none()
            )
        )
    })
})

FunctionFile.define("qa5order_at_first_one", function () {
    ExecuteOne.execute(
        Command.executeAt(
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
            ),
            Command.executePositioned(
                MCFunctionPositionFields.absolute(14, 220, 51),
                Command.executeIfBlock(
                    Command.ExecutePolarity.If,
                    MCFunctionPositionFields.relative(0, 1, 0),
                    MCFunctionBlockLibrary.custom("minecraft:stone"),
                    Command.executeEnd()
                )
            )
        ),
        MCFunctionExecuteRun.setblock(
            MCFunctionPositionFields.relative(0, 2, 0),
            MCFunctionBlockLibrary.custom("minecraft:gold_block"),
            MCFunctionBlockStateFields.none()
        )
    )
})

FunctionFile.define("qa5order_pos_first_c", function () {
    ExecuteC.execute(function () {
        ExecuteC.positioned(MCFunctionPositionFields.absolute(14, 220, 51))
        ExecuteC.atEntity(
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
        ExecuteC.ifBlock(
            Command.ExecutePolarity.If,
            MCFunctionPositionFields.relative(0, 1, 0),
            MCFunctionBlockLibrary.custom("minecraft:stone")
        )
        ExecuteC.run(
            MCFunctionExecuteRun.setblock(
                MCFunctionPositionFields.relative(0, 2, 0),
                MCFunctionBlockLibrary.custom("minecraft:gold_block"),
                MCFunctionBlockStateFields.none()
            )
        )
    })
})

FunctionFile.define("qa5order_pos_first_one", function () {
    ExecuteOne.execute(
        Command.executePositioned(
            MCFunctionPositionFields.absolute(14, 220, 51),
            Command.executeAt(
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
                ),
                Command.executeIfBlock(
                    Command.ExecutePolarity.If,
                    MCFunctionPositionFields.relative(0, 1, 0),
                    MCFunctionBlockLibrary.custom("minecraft:stone"),
                    Command.executeEnd()
                )
            )
        ),
        MCFunctionExecuteRun.setblock(
            MCFunctionPositionFields.relative(0, 2, 0),
            MCFunctionBlockLibrary.custom("minecraft:gold_block"),
            MCFunctionBlockStateFields.none()
        )
    )
})

FunctionFile.define("qa5turn0_c", function () {
    ExecuteC.execute(function () {
        ExecuteC.atEntity(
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
        ExecuteC.positioned(MCFunctionPositionFields.relative(0, 2, 0))
        ExecuteC.rotated(MCFunctionRotationFields.absolute(0, 0))
        ExecuteC.ifEntity(
            Command.ExecutePolarity.If,
            MCFunctionFields.targetSelector(
                MCFunctionFields.allEntities(
                    MCFunctionFields.addTagFilter(
                        "qa5_e2",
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
        ExecuteC.run(
            MCFunctionExecuteRun.setblock(
                MCFunctionPositionFields.local(0, 0, 2),
                MCFunctionBlockLibrary.custom("minecraft:gold_block"),
                MCFunctionBlockStateFields.none()
            )
        )
    })
})

FunctionFile.define("qa5turn0_one", function () {
    ExecuteOne.execute(
        Command.executeAt(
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
            ),
            Command.executePositioned(
                MCFunctionPositionFields.relative(0, 2, 0),
                Command.executeRotated(
                    MCFunctionRotationFields.absolute(0, 0),
                    Command.executeIfEntity(
                        Command.ExecutePolarity.If,
                        MCFunctionFields.targetSelector(
                            MCFunctionFields.allEntities(
                                MCFunctionFields.addTagFilter(
                                    "qa5_e2",
                                    false,
                                    MCFunctionFields.addNumberCondition(
                                        MCFunctionFields.SelectorNumberConditionType.Count,
                                        1,
                                        MCFunctionFields.noSelectorCondition()
                                    )
                                )
                            )
                        ),
                        Command.executeEnd()
                    )
                )
            )
        ),
        MCFunctionExecuteRun.setblock(
            MCFunctionPositionFields.local(0, 0, 2),
            MCFunctionBlockLibrary.custom("minecraft:gold_block"),
            MCFunctionBlockStateFields.none()
        )
    )
})

FunctionFile.define("qa5turn90_c", function () {
    ExecuteC.execute(function () {
        ExecuteC.atEntity(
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
        ExecuteC.positioned(MCFunctionPositionFields.relative(0, 2, 0))
        ExecuteC.rotated(MCFunctionRotationFields.absolute(90, 0))
        ExecuteC.ifEntity(
            Command.ExecutePolarity.If,
            MCFunctionFields.targetSelector(
                MCFunctionFields.allEntities(
                    MCFunctionFields.addTagFilter(
                        "qa5_e2",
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
        ExecuteC.run(
            MCFunctionExecuteRun.setblock(
                MCFunctionPositionFields.local(0, 0, 2),
                MCFunctionBlockLibrary.custom("minecraft:gold_block"),
                MCFunctionBlockStateFields.none()
            )
        )
    })
})

FunctionFile.define("qa5turn90_one", function () {
    ExecuteOne.execute(
        Command.executeAt(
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
            ),
            Command.executePositioned(
                MCFunctionPositionFields.relative(0, 2, 0),
                Command.executeRotated(
                    MCFunctionRotationFields.absolute(90, 0),
                    Command.executeIfEntity(
                        Command.ExecutePolarity.If,
                        MCFunctionFields.targetSelector(
                            MCFunctionFields.allEntities(
                                MCFunctionFields.addTagFilter(
                                    "qa5_e2",
                                    false,
                                    MCFunctionFields.addNumberCondition(
                                        MCFunctionFields.SelectorNumberConditionType.Count,
                                        1,
                                        MCFunctionFields.noSelectorCondition()
                                    )
                                )
                            )
                        ),
                        Command.executeEnd()
                    )
                )
            )
        ),
        MCFunctionExecuteRun.setblock(
            MCFunctionPositionFields.local(0, 0, 2),
            MCFunctionBlockLibrary.custom("minecraft:gold_block"),
            MCFunctionBlockStateFields.none()
        )
    )
})
