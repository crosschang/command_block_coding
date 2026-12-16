// Stage 9, batch 2. Use qa9action <case> in UsedThis.
// Confirm slot 1 is empty before running the setup command (80).
// Remove leftover test items through the Agent inventory after QA-09-008.
player.onChat("qa9action", function (test) {
    if (test == 6) {
        Command.agentMoveOrAct(Command.AgentMovementAction.Attack, MCFunctionAST.AgentDirection.Forward)
    } else if (test == 7) {
        Command.agentMoveOrAct(Command.AgentMovementAction.Destroy, MCFunctionAST.AgentDirection.Forward)
    } else if (test == 8) {
        Command.agentPlace(1, MCFunctionAST.AgentDirection.Forward)
    } else if (test == 9) {
        Command.agentMoveOrAct(Command.AgentMovementAction.Till, MCFunctionAST.AgentDirection.Forward)
    } else if (test == 80) {
        Command.agentSetItem(1, "minecraft:stone", 5, 0)
    }
})
