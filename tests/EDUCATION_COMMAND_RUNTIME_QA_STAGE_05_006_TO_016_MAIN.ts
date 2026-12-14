// Check both marker positions and start states before each execution.

player.onChat("qa5context", function (test, variant) {
    if (test == 6) {
        player.say("QA-05-006 BEGIN")
        ExecuteOne.execute(
            Command.executeAs(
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
                Command.executeEnd()
            ),
            MCFunctionExecuteRun.scoreboard(
                Command.scoreboardPlayersScore(
                    Command.ScoreboardNumberMode.Add,
                    MCFunctionFields.targetSelector(MCFunctionFields.self(MCFunctionFields.noSelectorCondition())),
                    "qa5_runs",
                    1
                )
            )
        )
        player.say("QA-05-006 RETURN")
    } else if (test == 7) {
        if (variant == 1) {
            player.say("QA-05-007 V1 BEGIN")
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
                    Command.executeEnd()
                ),
                MCFunctionExecuteRun.setblock(
                    MCFunctionPositionFields.relative(0, 1, 0),
                    MCFunctionBlockLibrary.custom("minecraft:gold_block"),
                    MCFunctionBlockStateFields.none()
                )
            )
            player.say("QA-05-007 V1 RETURN")
        } else if (variant == 2) {
            player.say("QA-05-007 V2 BEGIN")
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
                    Command.executeEnd()
                ),
                MCFunctionExecuteRun.scoreboard(
                    Command.scoreboardPlayersScore(
                        Command.ScoreboardNumberMode.Add,
                        MCFunctionFields.targetSelector(MCFunctionFields.self(MCFunctionFields.noSelectorCondition())),
                        "qa5_runs",
                        1
                    )
                )
            )
            player.say("QA-05-007 V2 RETURN")
        }
    } else if (test == 8) {
        if (variant == 1) {
            player.say("QA-05-008 V1 BEGIN")
            ExecuteOne.execute(
                Command.executePositioned(
                    MCFunctionPositionFields.absolute(14.75, 222, 51),
                    Command.executeAlign("x", Command.executeEnd())
                ),
                MCFunctionExecuteRun.setblock(
                    MCFunctionPositionFields.relative(0.5, 0, 0),
                    MCFunctionBlockLibrary.custom("minecraft:gold_block"),
                    MCFunctionBlockStateFields.none()
                )
            )
            player.say("QA-05-008 V1 RETURN")
        } else if (variant == 2) {
            player.say("QA-05-008 V2 BEGIN")
            ExecuteOne.execute(
                Command.executePositioned(MCFunctionPositionFields.absolute(14.75, 222, 51), Command.executeEnd()),
                MCFunctionExecuteRun.setblock(
                    MCFunctionPositionFields.relative(0.5, 0, 0),
                    MCFunctionBlockLibrary.custom("minecraft:gold_block"),
                    MCFunctionBlockStateFields.none()
                )
            )
            player.say("QA-05-008 V2 RETURN")
        }
    } else if (test == 9) {
        if (variant == 1) {
            player.say("QA-05-009 V1 BEGIN")
            ExecuteOne.execute(
                Command.executeAnchored(Command.ExecuteAnchorChoice.Feet, Command.executeEnd()),
                MCFunctionExecuteRun.setblock(
                    MCFunctionPositionFields.local(0, 0, 2),
                    MCFunctionBlockLibrary.custom("minecraft:gold_block"),
                    MCFunctionBlockStateFields.none()
                )
            )
            player.say("QA-05-009 V1 RETURN")
        } else if (variant == 2) {
            player.say("QA-05-009 V2 BEGIN")
            ExecuteOne.execute(
                Command.executeAnchored(Command.ExecuteAnchorChoice.Eyes, Command.executeEnd()),
                MCFunctionExecuteRun.setblock(
                    MCFunctionPositionFields.local(0, 0, 2),
                    MCFunctionBlockLibrary.custom("minecraft:gold_block"),
                    MCFunctionBlockStateFields.none()
                )
            )
            player.say("QA-05-009 V2 RETURN")
        }
    } else if (test == 10) {
        player.say("QA-05-010 V0 BEGIN")
        ExecuteOne.execute(
            Command.executePositioned(
                MCFunctionPositionFields.absolute(14, 220, 51),
                Command.executeFacingPosition(
                    MCFunctionPositionFields.absolute(22, 220, 51),
                    Command.executeEnd()
                )
            ),
            MCFunctionExecuteRun.setblock(
                MCFunctionPositionFields.local(0, 0, 2),
                MCFunctionBlockLibrary.custom("minecraft:gold_block"),
                MCFunctionBlockStateFields.none()
            )
        )
        player.say("QA-05-010 V0 RETURN")
    } else if (test == 11) {
        if (variant == 1) {
            player.say("QA-05-011 V1 BEGIN")
            ExecuteOne.execute(
                Command.executePositioned(
                    MCFunctionPositionFields.absolute(14, 220, 51),
                    Command.executeFacingEntity(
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
                        Command.ExecuteAnchorChoice.Feet,
                        Command.executeEnd()
                    )
                ),
                MCFunctionExecuteRun.setblock(
                    MCFunctionPositionFields.local(0, 0, 4),
                    MCFunctionBlockLibrary.custom("minecraft:gold_block"),
                    MCFunctionBlockStateFields.none()
                )
            )
            player.say("QA-05-011 V1 RETURN")
        } else if (variant == 2) {
            player.say("QA-05-011 V2 BEGIN")
            ExecuteOne.execute(
                Command.executePositioned(
                    MCFunctionPositionFields.absolute(14, 220, 51),
                    Command.executeFacingEntity(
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
                        Command.ExecuteAnchorChoice.Eyes,
                        Command.executeEnd()
                    )
                ),
                MCFunctionExecuteRun.setblock(
                    MCFunctionPositionFields.local(0, 0, 4),
                    MCFunctionBlockLibrary.custom("minecraft:gold_block"),
                    MCFunctionBlockStateFields.none()
                )
            )
            player.say("QA-05-011 V2 RETURN")
        }
    } else if (test == 12) {
        if (variant == 1) {
            player.say("QA-05-012 V1 BEGIN")
            ExecuteOne.execute(
                Command.executeIn(
                    Command.ExecuteDimensionChoice.Nether,
                    Command.executePositioned(MCFunctionPositionFields.absolute(14, 102, 51), Command.executeEnd())
                ),
                MCFunctionExecuteRun.setblock(
                    MCFunctionPositionFields.relative(0, 0, 0),
                    MCFunctionBlockLibrary.custom("minecraft:gold_block"),
                    MCFunctionBlockStateFields.none()
                )
            )
            player.say("QA-05-012 V1 RETURN")
        } else if (variant == 2) {
            player.say("QA-05-012 V2 BEGIN")
            ExecuteOne.execute(
                Command.executeIn(
                    Command.ExecuteDimensionChoice.Overworld,
                    Command.executePositioned(MCFunctionPositionFields.absolute(14, 102, 51), Command.executeEnd())
                ),
                MCFunctionExecuteRun.setblock(
                    MCFunctionPositionFields.relative(0, 0, 0),
                    MCFunctionBlockLibrary.custom("minecraft:gold_block"),
                    MCFunctionBlockStateFields.none()
                )
            )
            player.say("QA-05-012 V2 RETURN")
        }
    } else if (test == 13) {
        player.say("QA-05-013 V0 BEGIN")
        ExecuteOne.execute(
            Command.executePositioned(MCFunctionPositionFields.absolute(22, 220, 51), Command.executeEnd()),
            MCFunctionExecuteRun.setblock(
                MCFunctionPositionFields.relative(0, 1, 0),
                MCFunctionBlockLibrary.custom("minecraft:gold_block"),
                MCFunctionBlockStateFields.none()
            )
        )
        player.say("QA-05-013 V0 RETURN")
    } else if (test == 14) {
        if (variant == 1) {
            player.say("QA-05-014 V1 BEGIN")
            ExecuteOne.execute(
                Command.executeEntityContext(
                    Command.ExecuteEntityContextMode.PositionedAs,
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
                    Command.executeEnd()
                ),
                MCFunctionExecuteRun.setblock(
                    MCFunctionPositionFields.relative(0, 1, 0),
                    MCFunctionBlockLibrary.custom("minecraft:gold_block"),
                    MCFunctionBlockStateFields.none()
                )
            )
            player.say("QA-05-014 V1 RETURN")
        } else if (variant == 2) {
            player.say("QA-05-014 V2 BEGIN")
            ExecuteOne.execute(
                Command.executeEntityContext(
                    Command.ExecuteEntityContextMode.PositionedAs,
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
                    Command.executeEnd()
                ),
                MCFunctionExecuteRun.scoreboard(
                    Command.scoreboardPlayersScore(
                        Command.ScoreboardNumberMode.Add,
                        MCFunctionFields.targetSelector(MCFunctionFields.self(MCFunctionFields.noSelectorCondition())),
                        "qa5_runs",
                        1
                    )
                )
            )
            player.say("QA-05-014 V2 RETURN")
        }
    } else if (test == 15) {
        if (variant == 1) {
            ExecuteOne.execute(
                Command.executePositioned(
                    MCFunctionPositionFields.absolute(14, 220, 51),
                    Command.executeRotated(MCFunctionRotationFields.absolute(0, 0), Command.executeEnd())
                ),
                MCFunctionExecuteRun.setblock(
                    MCFunctionPositionFields.local(0, 0, 2),
                    MCFunctionBlockLibrary.custom("minecraft:gold_block"),
                    MCFunctionBlockStateFields.none()
                )
            )
        } else if (variant == 2) {
            ExecuteOne.execute(
                Command.executePositioned(
                    MCFunctionPositionFields.absolute(14, 220, 51),
                    Command.executeRotated(MCFunctionRotationFields.absolute(90, 0), Command.executeEnd())
                ),
                MCFunctionExecuteRun.setblock(
                    MCFunctionPositionFields.local(0, 0, 2),
                    MCFunctionBlockLibrary.custom("minecraft:gold_block"),
                    MCFunctionBlockStateFields.none()
                )
            )
        }
    } else if (test == 16) {
        ExecuteOne.execute(
            Command.executePositioned(
                MCFunctionPositionFields.absolute(14, 220, 51),
                Command.executeEntityContext(
                    Command.ExecuteEntityContextMode.RotatedAs,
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
                    Command.executeEnd()
                )
            ),
            MCFunctionExecuteRun.setblock(
                MCFunctionPositionFields.local(0, 0, 2),
                MCFunctionBlockLibrary.custom("minecraft:gold_block"),
                MCFunctionBlockStateFields.none()
            )
        )
    }
})
