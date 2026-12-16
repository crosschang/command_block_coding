// Stage 9, batch 4. Prepare the world or slots before each qa9query call.
// For slot queries, enter the slot explicitly. qa9queryraw reports the
// success flag from player.execute for comparison with the block call.
player.onChat("qa9query", function (test, slot) {
    const forward = MCFunctionAST.AgentDirection.Forward
    if (test == 15) {
        Command.agentGetPosition()
    } else if (test == 16) {
        Command.agentSense(Command.AgentSenseAction.Detect, forward)
    } else if (test == 17) {
        Command.agentSense(Command.AgentSenseAction.DetectRedstone, forward)
    } else if (test == 18) {
        Command.agentSense(Command.AgentSenseAction.Inspect, forward)
    } else if (test == 19) {
        Command.agentSense(Command.AgentSenseAction.InspectData, forward)
    } else if (test == 20) {
        Command.agentQuerySlot(Command.AgentSlotQuery.GetItemCount, slot)
    } else if (test == 21) {
        Command.agentQuerySlot(Command.AgentSlotQuery.GetItemSpace, slot)
    } else if (test == 22) {
        Command.agentQuerySlot(Command.AgentSlotQuery.GetItemDetail, slot)
    }
})

player.onChat("qa9queryraw", function (test, slot) {
    const commands = [
        "getposition", "detect forward", "detectredstone forward",
        "inspect forward", "inspectdata forward", "getitemcount ",
        "getitemspace ", "getitemdetail "
    ]
    if (test < 15 || test > 22 || (test >= 20 && slot != 1 && slot != 2)) {
        return
    }
    let command = "agent " + commands[test - 15]
    if (test >= 20) {
        command += slot
    }
    player.say("QA09 RAW " + test + " " + slot + " success=" + player.execute(command))
})
