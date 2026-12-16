// Stage 9, batch 1. Enter qa9agent <case> <variant> in UsedThis.
// Run 1 only with an account that has no Agent. Keep existing Agents intact.
// For 2-5, record the host Agent's initial position and direction before setup.
// Check the floor and space at A (19, 220, 44). Restore A and the initial
// heading between runs. For 5, compare the same lever switched by an NPC button.
player.onChat("qa9agent", function (test, variant) {
    if (test == 1) {
        Command.agentCreate()
    } else if (test == 2) {
        Command.agentTeleport(MCFunctionPositionFields.absolute(19, 220, 44))
    } else if (test == 3) {
        Command.agentMoveOrAct(Command.AgentMovementAction.Move, MCFunctionAST.AgentDirection.Forward)
    } else if (test == 4 && variant == 0) {
        Command.agentTurn(MCFunctionAST.AgentTurn.Left)
    } else if (test == 4 && variant == 1) {
        Command.agentTurn(MCFunctionAST.AgentTurn.Right)
    } else if (test == 5) {
        Command.agentMoveOrAct(Command.AgentMovementAction.Interact, MCFunctionAST.AgentDirection.Forward)
    }
})
