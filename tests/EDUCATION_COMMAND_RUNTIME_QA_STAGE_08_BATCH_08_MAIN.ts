// Stage 8, batch 8. In CBX QA, use qa8visual <case> after preparing the scene.
// 55/56: Stand near (16.5, 220, 53.5) and film both that point and B (21.5, 221, 52.5).
// 57/58: Prepare two allays of the same type. Tag only the target cbx_qa8_anim_m.
// Keep both in view and away from jukeboxes. Run the default and fully specified
// commands independently; let the animation end or recreate only the test allay.
player.onChat("qa8visual", function (test) {
    let testedAllay = MCFunctionFields.targetSelector(MCFunctionFields.allEntities(
        MCFunctionFields.addEntityTypeCondition(MCFunctionEntityLibrary.allay(),
            MCFunctionFields.BooleanLiteral.False,
            MCFunctionFields.addTagFilter("cbx_qa8_anim_m", false,
                MCFunctionFields.addNumberCondition(MCFunctionFields.SelectorNumberConditionType.Count, 1,
                    MCFunctionFields.noSelectorCondition())))
    ))
    if (test == 55) {
        Command.particle(MCFunctionParticleLibrary.basicFlameParticle())
    } else if (test == 56) {
        Command.particle(MCFunctionParticleLibrary.basicFlameParticle(),
            MCFunctionPositionFields.absolute(21.5, 221, 52.5))
    } else if (test == 57) {
        Command.playAnimation(testedAllay, MCFunctionAnimationLibrary.animationAllayDance())
    } else if (test == 58) {
        Command.playAnimation(testedAllay, MCFunctionAnimationLibrary.animationAllayDance(),
            Command.animationOptions("default", Command.animationBlend(0.5),
                Command.animationStop("query.anim_time > 3.0"),
                MCFunctionAnimationControllerLibrary.custom("controller.animation.allay.dancing")))
    }
})
