// Stage 8, batch 5. Reset the camera to the same start before each case.
player.onChat("qa8pose", function (test) {
    let qa8PoseTarget = MCFunctionFields.self(MCFunctionFields.noSelectorCondition())
    if (test == 91) {
        Command.cameraCommand(qa8PoseTarget, Command.cameraActionClear())
    } else if (test == 90) {
        Command.cameraCommand(qa8PoseTarget, Command.cameraActionSetChain(
            MCFunctionCameraPresetLibrary.free(),
            Command.cameraSetChainPos(
                MCFunctionPositionFields.absolute(16.5, 223, 53.5),
                Command.cameraSetChainRot(
                    MCFunctionRotationFields.absolute(35, 20),
                    Command.cameraSetChainEnd()
                )
            )
        ))
    } else if (test >= 18 && test <= 25) {
        Command.cameraCommand(qa8PoseTarget, Command.cameraActionSetChain(
            MCFunctionCameraPresetLibrary.free(),
            qa8PoseOptions(test)
        ))
    } else if (test >= 32 && test <= 39) {
        Command.cameraCommand(qa8PoseTarget, Command.cameraActionSetChain(
            MCFunctionCameraPresetLibrary.free(),
            Command.cameraSetChainEase(
                Command.cameraEase(2, MCFunctionAST.CameraEaseType.Linear),
                qa8PoseOptions(test - 14)
            )
        ))
    }
})

function qa8PoseOptions(test: number): Command.CameraSetChainValue {
    let qa8PosePosition = MCFunctionPositionFields.absolute(18.5, 224, 53.5)
    let qa8PoseRotation = MCFunctionRotationFields.absolute(90, 0)
    let qa8PoseFacingEntity = Command.cameraSetChainFacingEntity(
        Command.cameraFacingEntity(MCFunctionFields.allEntities(
            MCFunctionFields.addTagFilter("cbx_qa8_pose_m", false,
                MCFunctionFields.addNumberCondition(
                    MCFunctionFields.SelectorNumberConditionType.Count,
                    1,
                    MCFunctionFields.noSelectorCondition()
                )
            )
        ))
    )
    let qa8PoseFacingPosition = Command.cameraSetChainFacingPosition(
        Command.cameraFacingPosition(MCFunctionPositionFields.absolute(16.5, 221, 50.5))
    )

    if (test == 18) {
        return Command.cameraSetChainDefault()
    } else if (test == 19) {
        return Command.cameraSetChainPos(qa8PosePosition, Command.cameraSetChainEnd())
    } else if (test == 20) {
        return Command.cameraSetChainRot(qa8PoseRotation, Command.cameraSetChainEnd())
    } else if (test == 21) {
        return qa8PoseFacingEntity
    } else if (test == 22) {
        return qa8PoseFacingPosition
    } else if (test == 23) {
        return Command.cameraSetChainPos(qa8PosePosition,
            Command.cameraSetChainRot(qa8PoseRotation, Command.cameraSetChainEnd()))
    } else if (test == 24) {
        return Command.cameraSetChainPos(qa8PosePosition, qa8PoseFacingEntity)
    }
    return Command.cameraSetChainPos(qa8PosePosition, qa8PoseFacingPosition)
}
