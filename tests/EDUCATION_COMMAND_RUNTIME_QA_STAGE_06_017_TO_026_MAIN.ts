// Run only after recording the case's world state.
player.onChat("qa6state", function (test, variant) {
    if (test == 17) {
        Command.gamerule(Command.gameruleQueryAction(MCFunctionGameruleLibrary.dodaylightcycle()))
    } else if (test == 18) {
        Command.gamerule(Command.gameruleQueryAction(MCFunctionGameruleLibrary.randomtickspeed()))
    } else if (test == 19) {
        Command.gamerule(Command.gameruleQueryAction(MCFunctionGameruleLibrary.playerwaypoints()))
    } else if (test == 20) {
        if (variant == 1) {
            if (MCFunctionLiveQuery.calibrate()) {
                qa6ReadState(MCFunctionLiveQuery.requestGamerule(MCFunctionGameruleLibrary.dodaylightcycle()), "DAYLIGHT")
            }
        } else if (variant == 2) {
            if (MCFunctionLiveQuery.calibrate()) {
                qa6ReadState(MCFunctionLiveQuery.requestGamerule(MCFunctionGameruleLibrary.randomtickspeed()), "RANDOMTICK")
            }
        }
    } else if (test == 21) {
        if (variant == 1) {
            Command.tag(MCFunctionFields.allPlayers(MCFunctionFields.addNameFilter("nl1", false, MCFunctionFields.noSelectorCondition())), Command.tagList())
        } else if (variant == 2) {
            Command.tag(MCFunctionFields.allPlayers(MCFunctionFields.addNameFilter("nl15", false, MCFunctionFields.noSelectorCondition())), Command.tagList())
        }
    } else if (test == 22) {
        if (MCFunctionLiveQuery.calibrate()) {
            qa6ReadState(MCFunctionLiveQuery.requestOwnTag("qa6_mark"), "OWN TAG")
        }
    } else if (test == 24 && variant == 1) {
        Command.weatherSet(Command.WeatherChoice.Rain, Command.weatherDuration(600))
    } else if (test >= 23 && test <= 26) {
        Command.weatherQuery()
    }
})

function qa6ReadState(stateTicket: MCFunctionLiveQuery.Ticket, label: string) {
    let stateResponse = QueryReadback.readLive(stateTicket)
    for (let attempt = 0; attempt < 12 && QueryReadback.state(stateResponse) == QueryReadback.State.Pending; attempt++) {
        loops.pause(400)
        stateResponse = QueryReadback.readLive(stateTicket)
    }
    if (QueryReadback.state(stateResponse) == QueryReadback.State.Pending) {
        MCFunctionLiveQuery.cancel(stateTicket)
    }
    if (QueryReadback.hasBoolean(stateResponse)) {
        player.say("QA6 " + label + " " + QueryReadback.booleanOr(stateResponse, false))
    } else if (QueryReadback.hasNumber(stateResponse)) {
        player.say("QA6 " + label + " " + QueryReadback.numberOr(stateResponse, 0))
    } else {
        player.say("QA6 " + label + " " + QueryReadback.reason(stateResponse))
    }
}
