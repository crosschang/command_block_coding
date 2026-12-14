player.onChat("qa4spawn", function (test) {
    let spawnP2Name = ""
    if (test < 89 || test > 97 || test % 1 != 0) {
        return
    }
    if (test == 91 && spawnP2Name.length == 0) {
        player.say("QA-04-091 P2 NAME REQUIRED")
        return
    }

    player.say("QA-04-0" + test + " BEGIN")

    if (test == 89) {
        Command.playerSpawnPoint(Command.spawnPointActionSet())
    } else if (test == 90) {
        Command.playerSpawnPoint(Command.spawnPointActionSet(), MCFunctionFields.targetSelector(MCFunctionFields.allPlayers(MCFunctionFields.addTagFilter("qa04_p2", false, MCFunctionFields.noSelectorCondition()))))
    } else if (test == 91) {
        Command.playerSpawnPoint(Command.spawnPointActionSet(), MCFunctionFields.namedPlayerTarget(spawnP2Name))
    } else if (test == 92) {
        Command.playerSpawnPoint(Command.spawnPointActionSet(MCFunctionPositionFields.absolute(20, 220, 51)), MCFunctionFields.targetSelector(MCFunctionFields.self(MCFunctionFields.noSelectorCondition())))
    } else if (test == 93) {
        Command.playerSpawnPoint(Command.spawnPointActionSet(MCFunctionPositionFields.relative(6, 0, 0)), MCFunctionFields.targetSelector(MCFunctionFields.self(MCFunctionFields.noSelectorCondition())))
    } else if (test == 94) {
        Command.playerSpawnPoint(Command.spawnPointActionClear())
    } else if (test == 95) {
        Command.playerSpawnPoint(Command.spawnPointActionClear(), MCFunctionFields.targetSelector(MCFunctionFields.allPlayers(MCFunctionFields.addTagFilter("qa04_p2", false, MCFunctionFields.noSelectorCondition()))))
    } else if (test == 96) {
        Command.setWorldSpawnCompact()
    } else if (test == 97) {
        Command.setWorldSpawnCompact(MCFunctionPositionFields.absolute(20, 220, 51))
    }

    player.say("QA-04-0" + test + " RETURN")
})
