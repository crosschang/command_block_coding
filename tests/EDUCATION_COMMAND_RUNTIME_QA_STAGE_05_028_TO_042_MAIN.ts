// Preserve the initial scoreboard display slots and verify targets before running.

player.onChat("qa5board", function (test, variant) {
    if (test == 28) {
        Command.scoreboard(
            Command.scoreboardObjectiveManage(
                Command.ScoreboardObjectiveEditChoice.Add,
                "qa5_extra",
                "QA 5 Extra"
            )
        )
    } else if (test == 29) {
        Command.scoreboard(
            Command.scoreboardObjectiveManage(Command.ScoreboardObjectiveEditChoice.Remove, "qa5_extra")
        )
    } else if (test == 30) {
        if (variant == 1) {
            Command.scoreboard(
                Command.scoreboardObjectiveDisplayCompact(
                    Command.ScoreboardSlotChoice.Sidebar,
                    "qa5_cond",
                    Command.ScoreboardDisplaySortMode.Ascending
                )
            )
        } else if (variant == 2) {
            Command.scoreboard(
                Command.scoreboardObjectiveDisplayCompact(
                    Command.ScoreboardSlotChoice.Sidebar,
                    "qa5_cond",
                    Command.ScoreboardDisplaySortMode.Descending
                )
            )
        }
    } else if (test == 31) {
        Command.scoreboard(
            Command.scoreboardObjectiveDisplayCompact(
                Command.ScoreboardSlotChoice.List,
                "qa5_cond",
                Command.ScoreboardDisplaySortMode.None
            )
        )
    } else if (test == 32) {
        Command.scoreboard(
            Command.scoreboardObjectiveDisplayCompact(
                Command.ScoreboardSlotChoice.BelowName,
                "qa5_cond",
                Command.ScoreboardDisplaySortMode.None
            )
        )
    } else if (test == 33) {
        if (variant == 1) {
            Command.scoreboard(
                Command.scoreboardObjectiveDisplayCompact(
                    Command.ScoreboardSlotChoice.Sidebar,
                    "",
                    Command.ScoreboardDisplaySortMode.None
                )
            )
        } else if (variant == 2) {
            Command.scoreboard(
                Command.scoreboardObjectiveDisplayCompact(
                    Command.ScoreboardSlotChoice.List,
                    "",
                    Command.ScoreboardDisplaySortMode.None
                )
            )
        } else if (variant == 3) {
            Command.scoreboard(
                Command.scoreboardObjectiveDisplayCompact(
                    Command.ScoreboardSlotChoice.BelowName,
                    "",
                    Command.ScoreboardDisplaySortMode.None
                )
            )
        }
    } else if (test == 34) {
        if (variant == 1) {
            Command.scoreboard(
                Command.scoreboardPlayersScore(
                    Command.ScoreboardNumberMode.Set,
                    Command.scoreboardFakePlayer("#a"),
                    "qa5_cond",
                    0
                )
            )
        } else if (variant == 2) {
            Command.scoreboard(
                Command.scoreboardPlayersScore(
                    Command.ScoreboardNumberMode.Set,
                    Command.scoreboardFakePlayer("#a"),
                    "qa5_cond",
                    8
                )
            )
        }
    } else if (test == 35) {
        Command.scoreboard(
            Command.scoreboardPlayersScore(
                Command.ScoreboardNumberMode.Add,
                Command.scoreboardFakePlayer("#a"),
                "qa5_cond",
                2
            )
        )
    } else if (test == 36) {
        Command.scoreboard(
            Command.scoreboardPlayersScore(
                Command.ScoreboardNumberMode.Remove,
                Command.scoreboardFakePlayer("#a"),
                "qa5_cond",
                2
            )
        )
    } else if (test == 37) {
        if (variant == 1) {
            Command.scoreboard(
                Command.scoreboardPlayersOperation(
                    Command.scoreboardFakePlayer("#a"),
                    "qa5_cond",
                    Command.ScoreboardOperatorChoice.Add,
                    Command.scoreboardFakePlayer("#b"),
                    "qa5_cond"
                )
            )
        } else if (variant == 2) {
            Command.scoreboard(
                Command.scoreboardPlayersOperation(
                    Command.scoreboardFakePlayer("#a"),
                    "qa5_cond",
                    Command.ScoreboardOperatorChoice.Swap,
                    Command.scoreboardFakePlayer("#b"),
                    "qa5_cond"
                )
            )
        }
    } else if (test == 38) {
        Command.scoreboard(
            Command.scoreboardPlayersRandom(Command.scoreboardFakePlayer("#a"), "qa5_cond", 2, 4)
        )
    } else if (test == 39) {
        Command.scoreboard(Command.scoreboardPlayersReset(Command.scoreboardFakePlayer("#a"), "qa5_cond"))
    } else if (test == 40) {
        if (variant == 1) {
            Command.scoreboard(
                Command.scoreboardPlayersTest(Command.scoreboardFakePlayer("#a"), "qa5_cond", "7", "7")
            )
        } else if (variant == 2) {
            Command.scoreboard(
                Command.scoreboardPlayersTest(Command.scoreboardFakePlayer("#a"), "qa5_cond", "8", "9")
            )
        }
    } else if (test == 41) {
        Command.tag(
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
            ),
            Command.tagAdd("qa5_mark")
        )
    } else if (test == 42) {
        Command.tag(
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
            ),
            Command.tagRemove("qa5_mark")
        )
    }
})
