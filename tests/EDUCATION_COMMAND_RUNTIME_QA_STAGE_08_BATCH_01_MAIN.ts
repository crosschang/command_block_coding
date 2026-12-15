// Stage 8, batch 1. Run each case separately from chat.
player.onChat("qa8camera", function (test) {
    let target = MCFunctionFields.self(MCFunctionFields.noSelectorCondition())
    if (test == 1) {
        Command.cameraCommand(target, Command.cameraActionSetChain(
            MCFunctionCameraPresetLibrary.free(),
            Command.cameraSetChainEnd()
        ))
    } else if (test == 3) {
        Command.cameraCommand(target, Command.cameraActionClear())
    } else if (test == 10) {
        Command.cameraCommand(target, Command.cameraActionFadeCompact())
    } else if (test == 11) {
        Command.cameraCommand(target, Command.cameraActionFadeCompact(
            Command.cameraFadeColorOnly(Command.cameraFadeColor(255, 0, 0))
        ))
    } else if (test == 12) {
        Command.cameraCommand(target, Command.cameraActionFadeCompact(
            Command.cameraFadeTimeOnly(Command.cameraFadeTime(1, 2, 1))
        ))
    }
})
