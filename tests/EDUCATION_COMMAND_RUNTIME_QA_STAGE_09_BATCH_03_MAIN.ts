// Stage 9, batch 3. Run qa9inventory <case> only after checking its initial state.
// Inspect Agent slots and nearby drops before and after each case.
// Run case 12 as setup for 11 and 13 only with slot 1 empty.
// For 14, start with slots 1 and 2 empty and no unrelated Agent items.
player.onChat("qa9inventory", function (test) {
    if (test == 10) {
        Command.agentCollect("minecraft:stone")
    } else if (test == 11) {
        Command.agentTransfer(1, 2, 2)
    } else if (test == 12) {
        Command.agentSetItem(1, "minecraft:stone", 5, 0)
    } else if (test == 13) {
        Command.agentDrop(1, 2, MCFunctionAST.AgentDirection.Forward)
    } else if (test == 14) {
        Command.agentDropAll(MCFunctionAST.AgentDirection.Forward)
    } else if (test == 140) {
        Command.agentSetItem(1, "minecraft:stone", 5, 0)
        Command.agentSetItem(2, "minecraft:cobblestone", 3, 0)
    }
})
