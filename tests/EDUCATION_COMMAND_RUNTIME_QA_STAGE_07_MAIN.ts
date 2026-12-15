// Stage 7. Apply in UsedThis. Each chat input runs one test action.
player.onChat("qa7func", function (test) {
    if (test == 1) {
        Command.mcFunction("qa7/mark_a")
    } else if (test == 2) {
        Command.mcFunction("qa7/missing")
    }
})

player.onChat("qa7area", function (test, variant) {
    if (test == 3) {
        Command.tickingAreaAddRegion(qa7Box(), "qa7_box")
    } else if (test == 4) {
        Command.tickingAreaAddRegion(qa7Circle(), "qa7_circle")
    } else if (test == 5) {
        if (variant == 1) {
            Command.tickingAreaAddRegion(qa7PreloadBox(0), "qa7_pre_bare")
        } else if (variant == 2) {
            Command.tickingAreaAddRegion(qa7PreloadBox(32), "qa7_pre_false", Command.areaPreloadValue(false))
        } else if (variant == 3) {
            Command.tickingAreaAddRegion(qa7PreloadBox(64), "qa7_pre_true", Command.areaPreloadValue(true))
        }
    } else if (test == 6) {
        Command.tickingAreaList()
    } else if (test == 7) {
        Command.tickingAreaList(true)
    } else if (test == 8) {
        Command.tickingAreaPreload(Command.areaReferenceName("qa7_box"))
    } else if (test == 9) {
        Command.tickingAreaPreload(Command.areaReferencePosition(qa7AreaStart()))
    } else if (test == 10) {
        Command.tickingAreaPreload(Command.areaReferenceName("qa7_box"), Command.areaPreloadValue(true))
    } else if (test == 11) {
        Command.tickingAreaPreload(Command.areaReferencePosition(qa7AreaStart()), Command.areaPreloadValue(false))
    } else if (test == 12) {
        Command.tickingAreaRemove(Command.areaReferenceName("qa7_box"))
    } else if (test == 13) {
        Command.tickingAreaRemove(Command.areaReferencePosition(qa7AreaStart()))
    }
})

// QA-07-014. Run only after the native list confirms the target dimension has only QA areas.
player.onChat("qa7removeall", function (confirmedCase) {
    if (confirmedCase == 14) {
        Command.tickingAreaRemoveAll()
    }
})

player.onChat("qa7delay", function (test, variant) {
    if (test == 15) {
        Command.scheduleDelayAdd("qa7/mark_a", 40, MCFunctionAST.ScheduleTimeUnit.BareTicks)
    } else if (test == 16) {
        Command.scheduleDelayAdd("qa7/mark_a", 40, MCFunctionAST.ScheduleTimeUnit.Ticks)
    } else if (test == 17) {
        Command.scheduleDelayAdd("qa7/mark_a", 2, MCFunctionAST.ScheduleTimeUnit.Seconds)
    } else if (test == 18) {
        Command.scheduleDelayAdd("qa7/mark_a", 1, MCFunctionAST.ScheduleTimeUnit.Days)
    } else if (test >= 19 && test <= 21) {
        if (variant == 1) {
            Command.scheduleDelayAdd("qa7/mark_a", 8, MCFunctionAST.ScheduleTimeUnit.Seconds)
        } else if (variant == 2) {
            if (test == 19) {
                Command.scheduleDelayAdd("qa7/mark_a", 12, MCFunctionAST.ScheduleTimeUnit.Seconds)
            } else if (test == 20) {
                Command.scheduleDelayAdd("qa7/mark_a", 12, MCFunctionAST.ScheduleTimeUnit.Seconds, Command.scheduleDelayMode(MCFunctionAST.ScheduleDelayMode.Replace))
            } else {
                Command.scheduleDelayAdd("qa7/mark_a", 12, MCFunctionAST.ScheduleTimeUnit.Seconds, Command.scheduleDelayMode(MCFunctionAST.ScheduleDelayMode.Append))
            }
        }
    } else if (test == 22) {
        Command.scheduleCancel(Command.ScheduleCancelScope.Delay, "qa7/mark_a")
    }
})

player.onChat("qa7load", function (test) {
    if (test == 23) {
        Command.scheduleCancel(Command.ScheduleCancelScope.All, "qa7/mark_a")
    } else if (test == 24) {
        Command.scheduleAreaAdd(qa7Box(), "qa7/mark_a")
    } else if (test == 25) {
        Command.scheduleAreaAdd(qa7Circle(), "qa7/mark_a")
    } else if (test == 26) {
        Command.scheduleAreaAdd(Command.scheduleNamedArea("qa7_box"), "qa7/mark_a")
    } else if (test == 27) {
        Command.scheduleCancel(Command.ScheduleCancelScope.Area, "qa7/mark_a")
    } else if (test == 28) {
        Command.scheduleAreaClearNamed("qa7_box")
    } else if (test == 29) {
        Command.scheduleAreaClearNamed("qa7_box", "qa7/mark_a")
    }
})

function qa7AreaStart(): MCFunctionPositionFields.PositionValue {
    return MCFunctionPositionFields.absolute(3072, 80, 3072)
}

function qa7Box(): Command.AreaValue {
    return Command.scheduleBox(qa7AreaStart(), MCFunctionPositionFields.absolute(3088, 80, 3088))
}

function qa7Circle(): Command.AreaValue {
    return Command.scheduleCircle(qa7AreaStart(), 2)
}

function qa7PreloadBox(offset: number): Command.AreaValue {
    return Command.scheduleBox(
        MCFunctionPositionFields.absolute(3200 + offset, 80, 3200),
        MCFunctionPositionFields.absolute(3200 + offset, 80, 3216)
    )
}
