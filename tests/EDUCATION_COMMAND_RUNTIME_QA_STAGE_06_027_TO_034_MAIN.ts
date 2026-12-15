player.onChat("qa6search", function (test, variant) {
    if (test == 27) {
        Command.locate(Command.LocateChoice.Biome, "minecraft:plains")
    } else if (test == 28) {
        Command.locate(Command.LocateChoice.Structure, "village")
    } else if (test == 29) {
        if (variant == 1) {
            Command.locate(Command.LocateChoice.Structure, "village", Command.locateNewChunks(MCFunctionFields.BooleanLiteral.True))
        } else if (variant == 2) {
            Command.locate(Command.LocateChoice.Structure, "village", Command.locateNewChunks(MCFunctionFields.BooleanLiteral.False))
        }
    } else if (test == 30) {
        qa6ReadClosestBiome()
    } else if (test == 31) {
        Command.locate(Command.LocateChoice.Biome, "minecraft:basalt_deltas")
    } else if (test == 32 && variant == 2) {
        Command.spreadPlayers(Command.spreadCoordinateRelative(-2), Command.spreadCoordinateRelative(-2), 4, 12, qa6SpreadTargets())
    } else if (test == 32 || test == 33) {
        Command.spreadPlayers(Command.spreadCoordinateAbsolute(16), Command.spreadCoordinateAbsolute(54), 4, 12, qa6SpreadTargets())
    } else if (test == 34) {
        Command.spreadPlayers(Command.spreadCoordinateAbsolute(16), Command.spreadCoordinateAbsolute(54), 4, 12, qa6SpreadTargets(), Command.spreadCoordinateAbsolute(246))
    }
})

function qa6SpreadTargets(): MCFunctionFields.TargetValue {
    return MCFunctionFields.targetSelector(MCFunctionFields.allPlayers(MCFunctionFields.addTagFilter("cbx_qa6_spread", false, MCFunctionFields.noSelectorCondition())))
}

function qa6ReadClosestBiome() {
    let biomeTicket = MCFunctionLiveQuery.requestClosestBiome("minecraft:plains")
    let biomeResult = MCFunctionLiveQuery.tryRead(biomeTicket)
    for (let attempt = 0; attempt < 12 && MCFunctionLiveQuery.status(biomeResult) == "PENDING"; attempt++) {
        loops.pause(400)
        biomeResult = MCFunctionLiveQuery.tryRead(biomeTicket)
    }
    if (MCFunctionLiveQuery.status(biomeResult) == "PENDING") {
        MCFunctionLiveQuery.cancel(biomeTicket)
    }
    if (MCFunctionLiveQuery.success(biomeResult)) {
        player.say("QA6 BIOME " + MCFunctionLiveQuery.status(biomeResult) + " " + MCFunctionLiveQuery.item(biomeResult, 0))
    } else {
        player.say("QA6 BIOME " + MCFunctionLiveQuery.status(biomeResult))
    }
}
