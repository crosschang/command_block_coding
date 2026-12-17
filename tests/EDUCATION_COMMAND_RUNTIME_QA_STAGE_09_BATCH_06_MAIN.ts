// Stage 9, batch 6. Record the host's photo count and prepare a distinct
// framing for each shot before running qa9photo <case> in UsedThis.
// For case 30, tag exactly one test tripod camera qa9_photo_camera.
player.onChat("qa9photo", function (test) {
    const photographer = MCFunctionFields.targetSelector(MCFunctionFields.self(MCFunctionFields.noSelectorCondition()))
    if (test == 28) {
        Command.takePicture(photographer)
    } else if (test == 29) {
        Command.takePicture(photographer, Command.takePictureSourcePosition(
            MCFunctionPositionFields.absolute(22, 222, 47)))
    } else if (test == 30) {
        const taggedCamera = MCFunctionFields.addTagFilter("qa9_photo_camera", false,
            MCFunctionFields.noSelectorCondition())
        const camera = MCFunctionFields.nearestEntity(MCFunctionFields.addEntityTypeCondition(
            MCFunctionFields.entity("minecraft:tripod_camera"), undefined, taggedCamera))
        Command.takePicture(photographer, Command.takePictureSourceCamera(camera))
    }
})
