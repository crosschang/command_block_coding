player.onChat("qa4xp", function (variant) {
    if (variant == 1) {
        player.say("QA-04-082 SELF BEGIN")
        Command.xp(1, MCFunctionAST.XpUnit.Levels)
        player.say("QA-04-082 SELF RETURN")
    } else if (variant == 2) {
        player.say("QA-04-082 P2 BEGIN")
        Command.xp(1, MCFunctionAST.XpUnit.Levels, MCFunctionFields.targetSelector(MCFunctionFields.allPlayers(MCFunctionFields.addTagFilter("qa04_p2", false, MCFunctionFields.noSelectorCondition()))))
        player.say("QA-04-082 P2 RETURN")
    }
})

player.onChat("qa4state", function (test) {
    if (test < 83 || test > 88 || test % 1 != 0) {
        return
    }

    player.say("QA-04-0" + test + " BEGIN")

    if (test == 83) {
        Command.recipe(MCFunctionAST.RecipeAction.Give, MCFunctionFields.targetSelector(MCFunctionFields.self(MCFunctionFields.noSelectorCondition())), "minecraft:wooden_pickaxe")
    } else if (test == 84) {
        Command.recipe(MCFunctionAST.RecipeAction.Take, MCFunctionFields.targetSelector(MCFunctionFields.self(MCFunctionFields.noSelectorCondition())), "minecraft:wooden_pickaxe")
    } else if (test == 85) {
        Command.recipe(MCFunctionAST.RecipeAction.Give, MCFunctionFields.targetSelector(MCFunctionFields.self(MCFunctionFields.noSelectorCondition())), Command.recipeAll())
    } else if (test == 86) {
        Command.recipe(MCFunctionAST.RecipeAction.Take, MCFunctionFields.targetSelector(MCFunctionFields.self(MCFunctionFields.noSelectorCondition())), Command.recipeAll())
    } else if (test == 87) {
        Command.gamemode(MCFunctionAST.GameMode.Survival)
    } else if (test == 88) {
        Command.gamemode(MCFunctionAST.GameMode.Survival, MCFunctionFields.allPlayers(MCFunctionFields.addTagFilter("qa04_p2", false, MCFunctionFields.noSelectorCondition())))
    }

    player.say("QA-04-0" + test + " RETURN")
})
