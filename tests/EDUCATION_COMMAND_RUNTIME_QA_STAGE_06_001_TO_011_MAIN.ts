// Add to UsedThis for QA-06-001~011. Supply baseline and cleanup in game chat.
player.onChat("qa6query", function (test) {
    if (test == 1) {
        Command.timeQuery(Command.TimeQueryChoice.DayTime)
    } else if (test == 2) {
        Command.timeQuery(Command.TimeQueryChoice.GameTime)
    } else if (test == 3) {
        Command.timeQuery(Command.TimeQueryChoice.Day)
    } else if (test == 4) {
        Command.listPlayers()
    } else if (test == 5) {
        qa6ShowPlayerSnapshot()
    } else if (test == 6) {
        Command.packStack(MCFunctionAST.PackStackType.Server)
    } else if (test == 7) {
        Command.packStack(MCFunctionAST.PackStackType.Server, MCFunctionAST.PackStackDetails.Verbose)
    } else if (test == 8) {
        Command.packStack(MCFunctionAST.PackStackType.Server, MCFunctionAST.PackStackDetails.VerboseWithoutVanilla)
    } else if (test == 9) {
        Command.packStack(MCFunctionAST.PackStackType.Client)
    } else if (test == 10) {
        Command.packStack(MCFunctionAST.PackStackType.Client, MCFunctionAST.PackStackDetails.Verbose)
    } else if (test == 11) {
        Command.packStack(MCFunctionAST.PackStackType.Client, MCFunctionAST.PackStackDetails.VerboseWithoutVanilla)
    }
})

// Read the snapshot into MakeCode and build the displayed text there.
function qa6ShowPlayerSnapshot() {
    if (!MCFunctionLiveQuery.calibrate()) {
        player.say("QA6 LIST READ NOT_CALIBRATED")
        return
    }
    let ticket = MCFunctionLiveQuery.request(MCFunctionLiveQuery.Kind.Players, 0)
    let result = MCFunctionLiveQuery.tryRead(ticket)
    for (let attempt = 0; attempt < 12 && MCFunctionLiveQuery.status(result) == "PENDING"; attempt++) {
        loops.pause(400)
        result = MCFunctionLiveQuery.tryRead(ticket)
    }
    if (MCFunctionLiveQuery.status(result) == "PENDING") {
        MCFunctionLiveQuery.cancel(ticket)
    }
    if (MCFunctionLiveQuery.success(result)) {
        let message = "QA6 LIST READ " + MCFunctionLiveQuery.total(result)
        for (let index = 0; index < MCFunctionLiveQuery.total(result); index++) {
            message = message + " " + MCFunctionLiveQuery.item(result, index)
        }
        player.say(message)
    } else {
        player.say("QA6 LIST READ " + MCFunctionLiveQuery.status(result))
    }
}
