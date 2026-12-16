// Stage 8, batch 7. Run each visual effect independently.
player.onChat("qa8effects", function (test) {
    let qa8EffectsSelf = MCFunctionFields.self(MCFunctionFields.noSelectorCondition())
    if (test == 46) {
        Command.cameraShakeAdd(qa8EffectsSelf, Command.cameraShakeIntensity(0.5),
            Command.cameraShakeSeconds(3), Command.cameraShakeType(Command.CameraShakeChoice.Positional))
    } else if (test == 47) {
        Command.cameraShakeAdd(qa8EffectsSelf, Command.cameraShakeIntensity(0.5),
            Command.cameraShakeSeconds(3), Command.cameraShakeType(Command.CameraShakeChoice.Rotational))
    } else if (test == 48) {
        Command.cameraShakeStop(qa8EffectsSelf)
    } else if (test == 49) {
        Command.hudSet(qa8EffectsSelf, Command.HudVisibilityChoice.Hide, Command.hudElement(Command.HudElementChoice.Hotbar))
    } else if (test == 50) {
        Command.hudSet(qa8EffectsSelf, Command.HudVisibilityChoice.Hide, Command.hudElement(Command.HudElementChoice.All))
    } else if (test == 51) {
        Command.hudSet(qa8EffectsSelf, Command.HudVisibilityChoice.Reset, Command.hudElement(Command.HudElementChoice.All))
    } else if (test == 52) {
        Command.fog(MCFunctionFields.targetSelector(qa8EffectsSelf),
            Command.fogPush(MCFunctionFogLibrary.custom("qa8:red"), "qa8_a"))
    } else if (test == 53) {
        Command.fog(MCFunctionFields.targetSelector(qa8EffectsSelf), Command.fogPop("qa8_a"))
    } else if (test == 54) {
        Command.fog(MCFunctionFields.targetSelector(qa8EffectsSelf), Command.fogRemove("qa8_a"))
    }
})
