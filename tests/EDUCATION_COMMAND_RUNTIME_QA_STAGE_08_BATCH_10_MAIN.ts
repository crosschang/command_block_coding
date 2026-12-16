// Stage 8, batch 10. Pass two numbers to qa8input in UsedThis.
// For 69/70, give only the host and observer the tag cbx_qa8_input_pair.
// Record both players' original movement permissions, then disable the host
// and keep the observer enabled. Restore permissions and remove the tags afterward.
player.onChat("qa8input", function (test, variant) {
    let inputHost = MCFunctionFields.self(MCFunctionFields.noSelectorCondition())
    let inputPair = MCFunctionFields.allPlayers(
        MCFunctionFields.addTagFilter("cbx_qa8_input_pair", false,
            MCFunctionFields.noSelectorCondition()))
    if (test == 67) {
        Command.inputPermissionSet(inputHost, Command.InputPermissionChoice.Movement,
            Command.InputStateChoice.Disabled)
    } else if (test == 68) {
        Command.inputPermissionSet(inputHost, Command.InputPermissionChoice.Movement,
            Command.InputStateChoice.Enabled)
    } else if (test == 69) {
        Command.inputPermissionQuery(inputPair, Command.InputPermissionChoice.Movement)
    } else if (test == 70 && variant == 0) {
        Command.inputPermissionQuery(inputPair, Command.InputPermissionChoice.Movement,
            Command.InputStateChoice.Enabled)
    } else if (test == 70 && variant == 1) {
        Command.inputPermissionQuery(inputPair, Command.InputPermissionChoice.Movement,
            Command.InputStateChoice.Disabled)
    }
})
