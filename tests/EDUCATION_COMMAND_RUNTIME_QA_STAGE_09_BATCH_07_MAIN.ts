// Stage 9, batch 7. Enter qa9perm <case> in UsedThis.
// Record mayfly, World Builder and immutable world before changing them.
// Test mayfly in Survival while grounded on a safe surface. Use a second
// player with World Builder off for the immutable-world edit comparison.
player.onChat("qa9perm", function (test) {
    const host = MCFunctionFields.targetSelector(MCFunctionFields.self(MCFunctionFields.noSelectorCondition()))
    if (test == 31) {
        Command.ability(host, Command.abilityQuery("mayfly"))
    } else if (test == 32) {
        Command.ability(host, Command.abilityQuery())
    } else if (test == 33) {
        Command.ability(host, Command.abilitySet("mayfly", MCFunctionFields.BooleanLiteral.True))
    } else if (test == 34) {
        Command.ability(host, Command.abilitySet("mayfly", MCFunctionFields.BooleanLiteral.False))
    } else if (test == 35) {
        Command.worldBuilder()
    } else if (test == 36) {
        Command.immutableWorld()
    } else if (test == 37) {
        Command.immutableWorld(MCFunctionFields.BooleanLiteral.True)
    } else if (test == 38) {
        Command.immutableWorld(MCFunctionFields.BooleanLiteral.False)
    }
})
