// Stage 8, batch 3. The QA armor stand is selected by its dedicated tag.
player.onChat("qa8track", function (test) {
    let qa8TrackPlayer = MCFunctionFields.self(MCFunctionFields.noSelectorCondition())
    let qa8TrackEntity = MCFunctionFields.allEntities(
        MCFunctionFields.addTagFilter("cbx_qa8_track_m", false,
            MCFunctionFields.addNumberCondition(MCFunctionFields.SelectorNumberConditionType.Count, 1,
                MCFunctionFields.noSelectorCondition()))
    )
    if (test == 4) {
        Command.cameraCommand(qa8TrackPlayer, Command.cameraActionEntityCompact(
            Command.cameraEntityAttachOption(qa8TrackEntity)))
    } else if (test == 5) {
        Command.cameraCommand(qa8TrackPlayer, Command.cameraActionEntityCompact(
            Command.cameraEntityDetachOption()))
    } else if (test == 6) {
        Command.cameraCommand(qa8TrackPlayer, Command.cameraActionEntityCompact(
            Command.cameraEntityTrackDirect(qa8TrackEntity)))
    } else if (test == 7) {
        Command.cameraCommand(qa8TrackPlayer, Command.cameraActionEntityCompact(
            Command.cameraEntityTrackOffset(qa8TrackEntity, Command.cameraTargetCenterOffset(0, 1, 0))))
    } else if (test == 8) {
        Command.cameraCommand(qa8TrackPlayer, Command.cameraActionEntityCompact(
            Command.cameraEntityRemoveOption()))
    } else if (test == 90) {
        Command.cameraCommand(qa8TrackPlayer, Command.cameraActionSetChain(
            MCFunctionCameraPresetLibrary.free(),
            Command.cameraSetChainPos(MCFunctionPositionFields.absolute(17.5, 224, 59.5),
                Command.cameraSetChainRot(MCFunctionRotationFields.absolute(180, 20), Command.cameraSetChainEnd()))
        ))
    } else if (test == 91) {
        Command.cameraCommand(qa8TrackPlayer, Command.cameraActionClear())
    }
})
