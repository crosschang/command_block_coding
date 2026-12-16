// Stage 8, batch 4. The preset and spline IDs refer to behavior-pack data.
player.onChat("qa8resource", function (test) {
    let target = MCFunctionFields.self(MCFunctionFields.noSelectorCondition())
    if (test == 2) {
        Command.cameraCommand(target, Command.cameraActionSetChain(
            Command.cameraPresetCustom("qa8:fixed"),
            Command.cameraSetChainDefault()
        ))
    } else if (test == 9) {
        Command.cameraCommand(target, Command.cameraActionSpline("qa8:path"))
    }
})
