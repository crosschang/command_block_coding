// Stage 8, batch 6. Use the same follow-orbit baseline for each case.
player.onChat("qa8offset", function (test) {
    let qa8OffsetTarget = MCFunctionFields.self(MCFunctionFields.noSelectorCondition())
    if (test == 90) {
        Command.cameraCommand(qa8OffsetTarget, Command.cameraActionSetChain(
            MCFunctionCameraPresetLibrary.followOrbit(), Command.cameraSetChainEnd()
        ))
    } else if (test == 91) {
        Command.cameraCommand(qa8OffsetTarget, Command.cameraActionClear())
    } else if (test >= 26 && test <= 31) {
        Command.cameraCommand(qa8OffsetTarget, Command.cameraActionSetChain(
            MCFunctionCameraPresetLibrary.followOrbit(), qa8OffsetOptions(test)
        ))
    } else if (test >= 40 && test <= 45) {
        Command.cameraCommand(qa8OffsetTarget, Command.cameraActionSetChain(
            MCFunctionCameraPresetLibrary.followOrbit(),
            Command.cameraSetChainEase(
                Command.cameraEase(2, MCFunctionAST.CameraEaseType.Linear),
                qa8OffsetOptions(test - 14)
            )
        ))
    }
})

function qa8OffsetOptions(test: number): Command.CameraSetChainValue {
    let qa8OffsetEnd = Command.cameraSetChainEnd()
    let qa8ViewOffset = Command.cameraViewOffset(1, 0)
    let qa8EntityOffset = Command.cameraSetChainEntity(Command.cameraEntityOffset(0, 1, 0))
    let qa8OffsetRotation = MCFunctionRotationFields.absolute(90, 0)
    if (test == 26) {
        return Command.cameraSetChainView(qa8ViewOffset, qa8OffsetEnd)
    } else if (test == 27) {
        return qa8EntityOffset
    } else if (test == 28) {
        return Command.cameraSetChainView(qa8ViewOffset, qa8EntityOffset)
    } else if (test == 29) {
        return Command.cameraSetChainRot(qa8OffsetRotation,
            Command.cameraSetChainView(qa8ViewOffset, qa8OffsetEnd))
    } else if (test == 30) {
        return Command.cameraSetChainRot(qa8OffsetRotation, qa8EntityOffset)
    }
    return Command.cameraSetChainRot(qa8OffsetRotation,
        Command.cameraSetChainView(qa8ViewOffset, qa8EntityOffset))
}
