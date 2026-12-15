player.onChat("qa6scores", function (test) {
    if (test == 13) {
        Command.scoreboard(Command.scoreboardPlayersList())
    } else if (test == 14) {
        Command.scoreboard(Command.scoreboardPlayersList(MCFunctionFields.namedPlayerTarget("nl1")))
    } else if (test == 15) {
        qa6ReadScore()
    }
})

function qa6ReadScore() {
    if (!MCFunctionLiveQuery.calibrate()) {
        player.say("QA6 SCORE READ NOT_CALIBRATED")
        return
    }
    let scoreTicket = MCFunctionLiveQuery.requestScore(MCFunctionFields.namedPlayerTarget("nl1"), "qa6_a")
    let scoreResult = MCFunctionLiveQuery.tryRead(scoreTicket)
    for (let attempt = 0; attempt < 12 && MCFunctionLiveQuery.status(scoreResult) == "PENDING"; attempt++) {
        loops.pause(400)
        scoreResult = MCFunctionLiveQuery.tryRead(scoreTicket)
    }
    if (MCFunctionLiveQuery.status(scoreResult) == "PENDING") {
        MCFunctionLiveQuery.cancel(scoreTicket)
    }
    if (MCFunctionLiveQuery.success(scoreResult)) {
        player.say("QA6 SCORE READ " + MCFunctionLiveQuery.numberValue(scoreResult))
    } else {
        player.say("QA6 SCORE READ " + MCFunctionLiveQuery.status(scoreResult))
    }
}
