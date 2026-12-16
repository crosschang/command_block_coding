// Stage 8, batch 11. Use qa8controls <case> in UsedThis.
// Set the native minecraft:follow_orbit camera and record the baseline before 71.
// Repeat the same inputs after 71 and 72. For 73-75, keep the camera and input
// device fixed and compare an aim target inside the cone with targets outside it.
// Observe 74 once the world recognizes minecraft:aim_assist_default.
// After 72 and 75, clear the QA camera separately to restore the original view.
player.onChat("qa8controls", function (test) {
    let controlHost = MCFunctionFields.targetSelector(
        MCFunctionFields.self(MCFunctionFields.noSelectorCondition()))
    if (test == 71) {
        Command.controlScheme(controlHost, Command.ControlSchemeSetting.CameraRelative)
    } else if (test == 72) {
        Command.controlScheme(controlHost, Command.ControlSchemeSetting.Clear)
    } else if (test == 73) {
        Command.aimAssist(controlHost, Command.aimAssistActionSet())
    } else if (test == 74) {
        Command.aimAssist(controlHost, Command.aimAssistActionSet(
            Command.aimAssistOptions(30, 20, 10, Command.AimAssistModeChoice.Angle,
                "minecraft:aim_assist_default")))
    } else if (test == 75) {
        Command.aimAssist(controlHost, Command.aimAssistActionClear())
    }
})
