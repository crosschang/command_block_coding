// Append once to the existing UsedThis project. Use only in CBX QA.
// Prepare and restore fixtures as described in the QA plan before each case.

function qa19ConsoleSelf() {
    return MCFunctionFields.targetSelector(MCFunctionFields.self(MCFunctionFields.noSelectorCondition()))
}

function qa19Scope(x: number, y: number, z: number, nether: boolean, useStand: boolean) {
    let actor = qa19ConsoleSelf()
    let dimension = Command.ExecuteDimensionChoice.Overworld
    if (nether) {
        dimension = Command.ExecuteDimensionChoice.Nether
    }
    if (useStand) {
        actor = MCFunctionFields.targetSelector(MCFunctionFields.allEntities(
            MCFunctionFields.addEntityTypeCondition(MCFunctionEntityLibrary.armorStand(), MCFunctionFields.BooleanLiteral.False,
                MCFunctionFields.addTagFilter("qa19_actor", false,
                    MCFunctionFields.addNumberCondition(MCFunctionFields.SelectorNumberConditionType.Count, 1,
                        MCFunctionFields.noSelectorCondition())))))
    }
    return Command.executeTargetContext(Command.ExecuteTargetContextMode.As, actor,
        Command.executeTargetContext(Command.ExecuteTargetContextMode.At, qa19ConsoleSelf(),
            Command.executeIn(dimension,
                Command.executePositionContext(Command.ExecutePositionContextMode.Positioned,
                    MCFunctionPositionFields.absolute(x, y, z),
                    Command.executeRotated(MCFunctionRotationFields.absolute(-90, 0), Command.executeEnd())))))
}

function qa19PlaceFeature(position: MCFunctionPositionFields.PositionValue) {
    return MCFunctionExecuteRun.placeFeature("minecraft:undecorated_jungle_tree_feature", position)
}

function qa19PlaceFixture(jigsaw: boolean, water: boolean) {
    let liquid = MCFunctionAST.PlaceLiquid.IgnoreWaterlogging
    if (water) {
        liquid = MCFunctionAST.PlaceLiquid.ApplyWaterlogging
    }
    if (jigsaw) {
        return MCFunctionExecuteRun.placeJigsaw("cbxplaceqa:options_fixture", "cbxplaceqa:anchor", 1,
            Command.placeJigsawOptions(MCFunctionPositionFields.relative(0, 0, 0),
                Command.placeFlag(MCFunctionFields.BooleanLiteral.False),
                Command.placeFlag(MCFunctionFields.BooleanLiteral.False), Command.placeLiquid(liquid)))
    }
    return MCFunctionExecuteRun.placeStructure("cbxplaceqa:options_fixture",
        Command.placeStructureOptions(MCFunctionPositionFields.relative(0, 0, 0),
            Command.placeFlag(MCFunctionFields.BooleanLiteral.True),
            Command.placeFlag(MCFunctionFields.BooleanLiteral.False),
            Command.placeFlag(MCFunctionFields.BooleanLiteral.False), Command.placeLiquid(liquid)))
}

let qa19AimConfigured = false
let qa19AngleConfigured = false
let qa19AimX = 0
let qa19AimY = 0
let qa19AimZ = 0
let qa19AimYaw = 0
let qa19AimPitch = 0

player.onChat("qa19ready", function () {
    player.say("QA19_READY: qa19place 1-11 | qa19pos 1-5 | qa19run 1-14 | qa19edge 1-4")
})

player.onChat("qa19aim", function (x, y, z) {
    qa19AimX = x + 0.5
    qa19AimY = y
    qa19AimZ = z + 0.5
    qa19AimConfigured = true
    player.say("QA19 AIM " + qa19AimX + " " + qa19AimY + " " + qa19AimZ)
})

player.onChat("qa19angle", function (yaw, pitch) {
    qa19AimYaw = yaw
    qa19AimPitch = pitch
    qa19AngleConfigured = true
    player.say("QA19 ANGLE " + yaw + " " + pitch)
})

player.onChat("qa19place", function (test) {
    if (test < 1 || test > 11 || test != Math.floor(test)) {
        player.say("QA19: qa19place 1-11")
        return
    }

    player.say("QA19 PLACE BEGIN " + test)
    if (test == 1) {
        ExecuteOne.execute(
            Command.executeTargetContext(Command.ExecuteTargetContextMode.As, qa19ConsoleSelf(), Command.executeEnd()),
            qa19PlaceFeature(MCFunctionPositionFields.absolute(13, 245, 49)))
    } else if (test == 2) {
        ExecuteOne.execute(
            Command.executePositionContext(Command.ExecutePositionContextMode.Positioned,
                MCFunctionPositionFields.absolute(2, 250, 2),
                Command.executeTargetContext(Command.ExecuteTargetContextMode.At, qa19ConsoleSelf(), Command.executeEnd())),
            qa19PlaceFeature(MCFunctionPositionFields.relative(3, 25, 0)))
    } else if (test == 3) {
        ExecuteOne.execute(
            Command.executePositionContext(Command.ExecutePositionContextMode.Positioned,
                MCFunctionPositionFields.absolute(16.25, 245, 49.25),
                Command.executeRotated(MCFunctionRotationFields.absolute(-90, 0), Command.executeEnd())),
            qa19PlaceFeature(MCFunctionPositionFields.local(0, 0, 3)))
    } else if (test == 4) {
        ExecuteOne.execute(
            Command.executeIn(Command.ExecuteDimensionChoice.Nether,
                Command.executePositionContext(Command.ExecutePositionContextMode.Positioned,
                    MCFunctionPositionFields.absolute(14, 103, 51), Command.executeEnd())),
            qa19PlaceFixture(false, false))
    } else if (test == 5) {
        ExecuteOne.execute(qa19Scope(16.25, 245, 49.25, false, false),
            qa19PlaceFeature(MCFunctionPositionFields.local(0, 0, 6)))
    } else if (test == 6) {
        ExecuteOne.execute(qa19Scope(13, 245, 49, false, false),
            MCFunctionExecuteRun.placeFeatureRule("minecraft:jungle_after_surface_tall_grass_feature_rules",
                MCFunctionPositionFields.relative(0, 0, 0)))
    } else if (test >= 7 && test <= 10) {
        ExecuteOne.execute(qa19Scope(13, 250, 49, false, false), qa19PlaceFixture(test <= 8, test == 8 || test == 10))
    } else if (test == 11) {
        ExecuteOne.execute(
            Command.executeIfEntity(Command.ExecutePolarity.Unless, qa19ConsoleSelf(),
                qa19Scope(16.25, 245, 49.25, false, false)),
            qa19PlaceFeature(MCFunctionPositionFields.local(0, 0, 6)))
    }
    player.say("QA19 PLACE RETURN " + test)
})

player.onChat("qa19pos", function (test) {
    if (test < 1 || test > 5 || test != Math.floor(test)) {
        player.say("QA19: qa19pos 1-5")
        return
    }
    if ((test == 4 || test == 5) && (!qa19AimConfigured || !qa19AngleConfigured)) {
        player.say("QA19 POS: prepare qa19aim and qa19angle")
        return
    }

    player.say("QA19 POS BEGIN " + test)
    if (test == 1) {
        Command.gameTestCreate("qa11:sized", 5, 3, 7)
    } else if (test == 2) {
        Command.gameTestPosition()
    } else if (test == 3) {
        ExecuteOne.execute(
            Command.executeTargetContext(Command.ExecuteTargetContextMode.As, qa19ConsoleSelf(),
                Command.executeTargetContext(Command.ExecuteTargetContextMode.At, qa19ConsoleSelf(),
                    Command.executeIn(Command.ExecuteDimensionChoice.Overworld,
                        Command.executePositionContext(Command.ExecutePositionContextMode.Positioned,
                            MCFunctionPositionFields.relative(0, 0, 0),
                            Command.executeRotated(MCFunctionRotationFields.relative(0, 0), Command.executeEnd()))))),
            MCFunctionExecuteRun.raw("gametest pos"))
    } else if (test == 4 || test == 5) {
        let scope = Command.executeTargetContext(Command.ExecuteTargetContextMode.As, qa19ConsoleSelf(),
            Command.executeTargetContext(Command.ExecuteTargetContextMode.At, qa19ConsoleSelf(),
                Command.executeIn(Command.ExecuteDimensionChoice.Overworld,
                    Command.executePositionContext(Command.ExecutePositionContextMode.Positioned,
                        MCFunctionPositionFields.absolute(qa19AimX, qa19AimY, qa19AimZ),
                        Command.executeRotated(MCFunctionRotationFields.absolute(qa19AimYaw, qa19AimPitch), Command.executeEnd())))))
        if (test == 4) {
            ExecuteOne.execute(scope, MCFunctionExecuteRun.raw("gametest pos"))
        } else {
            ExecuteOne.execute(scope, MCFunctionExecuteRun.raw("gametest create qa19:scoped 5 3 7"))
        }
    }
    player.say("QA19 POS RETURN " + test)
})

player.onChat("qa19run", function (test) {
    if (test < 1 || test > 14 || test != Math.floor(test)) {
        player.say("QA19: qa19run 1-14")
        return
    }

    player.say("QA19 RUN BEGIN " + test)
    if (test == 1) {
        ExecuteOne.execute(qa19Scope(14.25, 103, 51.25, true, true),
            MCFunctionExecuteRun.teleport(qa19ConsoleSelf(), MCFunctionPositionFields.relative(2, 1, -3)))
    } else if (test == 2) {
        ExecuteOne.execute(qa19Scope(14.25, 103, 51.25, true, true),
            MCFunctionExecuteRun.teleport(qa19ConsoleSelf(), MCFunctionPositionFields.local(3, 1, 2)))
    } else if (test == 3) {
        ExecuteOne.execute(qa19Scope(14.25, 103, 51.25, true, true),
            MCFunctionExecuteRun.summonSimpleFull(MCFunctionEntityLibrary.armorStand(),
                "QA19Spawn", MCFunctionPositionFields.relative(2, 1, -3)))
    } else if (test == 4) {
        ExecuteOne.execute(qa19Scope(14.25, 103, 51.25, true, true),
            MCFunctionExecuteRun.summonSimpleFull(MCFunctionEntityLibrary.armorStand(),
                "QA19Spawn", MCFunctionPositionFields.local(3, 1, 2)))
    } else if (test == 5) {
        ExecuteOne.execute(qa19Scope(16.25, 224, 49.25, false, false),
            MCFunctionExecuteRun.camera(MCFunctionFields.self(MCFunctionFields.noSelectorCondition()),
                Command.cameraActionSetChain(MCFunctionCameraPresetLibrary.free(),
                    Command.cameraSetChainPos(MCFunctionPositionFields.local(0, 0, 3),
                        Command.cameraSetChainFacingPosition(Command.cameraFacingPosition(
                            MCFunctionPositionFields.absolute(22.5, 219, 49.5)))))))
    } else if (test == 6) {
        ExecuteOne.execute(qa19Scope(16.25, 221, 49.25, false, false),
            MCFunctionExecuteRun.particle(MCFunctionParticleLibrary.basicFlameParticle(),
                MCFunctionPositionFields.local(0, 0, 3)))
    } else if (test == 7) {
        ExecuteOne.execute(qa19Scope(16.25, 220, 49.25, false, false),
            MCFunctionExecuteRun.playSound(MCFunctionSoundLibrary.notePling(),
                MCFunctionFields.self(MCFunctionFields.noSelectorCondition()),
                MCFunctionPositionFields.relative(0, 0, 0)))
    } else if (test == 8) {
        ExecuteOne.execute(qa19Scope(16.25, 219, 49.25, false, false),
            MCFunctionExecuteRun.spawnpoint(qa19ConsoleSelf(), MCFunctionPositionFields.relative(2, 1, -3)))
    } else if (test == 9) {
        ExecuteOne.execute(qa19Scope(16.25, 245, 49.25, false, false),
            MCFunctionExecuteRun.setblock(MCFunctionPositionFields.local(0, 0, 6), MCFunctionBlockLibrary.goldBlock(),
                MCFunctionBlockStateFields.none()))
    } else if (test == 10) {
        ExecuteOne.execute(qa19Scope(16.25, 245, 49.25, false, false),
            MCFunctionExecuteRun.scoreboard(Command.scoreboardPlayersScore(Command.ScoreboardNumberMode.Add,
                Command.scoreboardFakePlayer("qa19_counter"), "qa19combo", 1)))
    } else if (test == 11) {
        ExecuteOne.execute(qa19Scope(16.25, 245, 49.25, false, false),
            MCFunctionExecuteRun.say("QA19_OTHER_RUN_SAY"))
    } else if (test == 12) {
        ExecuteOne.execute(qa19Scope(16.25, 245, 49.25, false, false),
            MCFunctionExecuteRun.structureLoad("qa3loadfix1220", MCFunctionPositionFields.local(0, 0, 6),
                Command.structureLoadOptions(MCFunctionAST.StructureRotation.Deg90, MCFunctionAST.StructureMirror.X)))
    } else if (test == 13) {
        ExecuteOne.execute(qa19Scope(16.25, 245, 49.25, false, false),
            MCFunctionExecuteRun.raw("schedule on_area_loaded clear tickingarea qaopt_a qa7/mark_a"))
    } else if (test == 14) {
        ExecuteOne.execute(qa19Scope(14.25, 103, 51.25, true, false),
            MCFunctionExecuteRun.locateBiome("minecraft:basalt_deltas"))
    }
    player.say("QA19 RUN RETURN " + test)
})

player.onChat("qa19edge", function (test) {
    if (test < 1 || test > 4 || test != Math.floor(test)) {
        player.say("QA19: qa19edge 1-4")
        return
    }

    player.say("QA19 EDGE BEGIN " + test)
    if (test == 1) {
        ExecuteOne.execute(Command.executeEnd(),
            qa19PlaceFeature(MCFunctionPositionFields.absolute(22, 245, 49)))
    } else if (test == 2) {
        ExecuteOne.execute(Command.executeEnd(), MCFunctionExecuteRun.raw("gametest pos"))
    } else if (test == 3) {
        ExecuteOne.execute(qa19Scope(16.25, 245, 49.25, false, false),
            ExecuteOne.command(Command.executeIfEntity(Command.ExecutePolarity.If, qa19ConsoleSelf(), Command.executeEnd()),
                qa19PlaceFeature(MCFunctionPositionFields.local(0, 0, 6))))
    } else if (test == 4) {
        ExecuteOne.execute(qa19Scope(16.25, 245, 49.25, false, false),
            ExecuteOne.command(Command.executeIfEntity(Command.ExecutePolarity.Unless, qa19ConsoleSelf(), Command.executeEnd()),
                qa19PlaceFeature(MCFunctionPositionFields.local(0, 0, 6))))
    }
    player.say("QA19 EDGE RETURN " + test)
})
