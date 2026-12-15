// Stage 8, batch 2. Run each case separately from chat.
player.onChat("qa8view", function (test) {
    let qa8ViewTarget = MCFunctionFields.self(MCFunctionFields.noSelectorCondition())
    if (test == 13) {
        Command.cameraCommand(qa8ViewTarget, Command.cameraActionFadeCompact(
            Command.cameraFadeTimeColor(
                Command.cameraFadeTime(1, 2, 1),
                Command.cameraFadeColor(0, 0, 255)
            )
        ))
    } else if (test == 14) {
        Command.cameraCommand(qa8ViewTarget, Command.cameraActionFovCompact(
            Command.cameraFovSetDirect(50)
        ))
    } else if (test == 15) {
        Command.cameraCommand(qa8ViewTarget, Command.cameraActionFovCompact(
            Command.cameraFovSetEased(50, Command.cameraEase(2, MCFunctionAST.CameraEaseType.Linear))
        ))
    } else if (test == 16) {
        Command.cameraCommand(qa8ViewTarget, Command.cameraActionFovCompact(
            Command.cameraFovClearDirect()
        ))
    } else if (test == 17) {
        Command.cameraCommand(qa8ViewTarget, Command.cameraActionFovCompact(
            Command.cameraFovClearEased(Command.cameraEase(2, MCFunctionAST.CameraEaseType.Linear))
        ))
    }
})
