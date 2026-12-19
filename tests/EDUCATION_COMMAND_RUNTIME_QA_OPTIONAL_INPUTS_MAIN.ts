// Append once to the existing UsedThis project.
player.onChat("qaoptready", function () {
    player.say("QAOPT_READY")
})

player.onChat("qaoptevent", function (test) {
    const calf = MCFunctionFields.targetSelector(MCFunctionFields.allEntities(
        MCFunctionFields.addEntityTypeCondition(
            MCFunctionEntityLibrary.cow(), MCFunctionFields.BooleanLiteral.False,
            MCFunctionFields.addTextCondition(
                MCFunctionFields.SelectorTextConditionType.Tag, "qaopt_calf",
                MCFunctionFields.BooleanLiteral.False, MCFunctionFields.noSelectorCondition()
            )
        )
    ))
    if (test == 1) {
        player.say("QAOPT_EVENT_1_BEGIN")
        Command.eventEntity(calf, "minecraft:ageable_grow_up")
        player.say("QAOPT_EVENT_1_RETURN")
    } else if (test == 2) {
        player.say("QAOPT_EVENT_2_BEGIN")
        Command.eventEntity(calf, "minecraft:ageable_grow_up", "")
        player.say("QAOPT_EVENT_2_RETURN")
    } else if (test == 3) {
        player.say("QAOPT_EVENT_3_BEGIN")
        Command.eventEntity(calf, "qa4:missing")
        player.say("QAOPT_EVENT_3_RETURN")
    } else if (test == 4) {
        player.say("QAOPT_EVENT_4_BEGIN")
        Command.eventEntity(calf, "qa4:missing", "")
        player.say("QAOPT_EVENT_4_RETURN")
    }
})

player.onChat("qaoptschedule", function (test) {
    if (test == 1) {
        player.say("QAOPT_SCHEDULE_1_BEGIN")
        Command.scheduleAreaClearNamed("qaopt_a")
        player.say("QAOPT_SCHEDULE_1_RETURN")
    } else if (test == 2) {
        player.say("QAOPT_SCHEDULE_2_BEGIN")
        Command.scheduleAreaClearNamed("qaopt_a", "")
        player.say("QAOPT_SCHEDULE_2_RETURN")
    }
})

player.onChat("qaoptability", function (test) {
    const host = MCFunctionFields.targetSelector(MCFunctionFields.self(MCFunctionFields.noSelectorCondition()))
    if (test == 1) {
        player.say("QAOPT_ABILITY_1_BEGIN")
        Command.ability(host, Command.abilityQuery())
        player.say("QAOPT_ABILITY_1_RETURN")
    } else if (test == 2) {
        player.say("QAOPT_ABILITY_2_BEGIN")
        Command.ability(host, Command.abilityQuery(""))
        player.say("QAOPT_ABILITY_2_RETURN")
    }
})
