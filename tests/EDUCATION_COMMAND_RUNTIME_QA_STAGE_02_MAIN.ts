player.onChat("qa2message", function () {
    Command.say("QA02-001 broadcast")
    Command.tell(MCFunctionFields.self(MCFunctionFields.noSelectorCondition()), "QA02-002 tell", MCFunctionAST.TellAlias.Tell)
    Command.tell(MCFunctionFields.self(MCFunctionFields.noSelectorCondition()), "QA02-003 msg", MCFunctionAST.TellAlias.Msg)
    Command.tell(MCFunctionFields.self(MCFunctionFields.noSelectorCondition()), "QA02-004 w", MCFunctionAST.TellAlias.W)
    Command.me("QA02-005 acting")
    Command.tellRaw(MCFunctionFields.targetSelector(MCFunctionFields.self(MCFunctionFields.noSelectorCondition())), ResourceText.join(ResourceText.plain("QA02-006 "), ResourceText.plain("joined")))
    Command.tellRaw(MCFunctionFields.targetSelector(MCFunctionFields.self(MCFunctionFields.noSelectorCondition())), ResourceText.join(ResourceText.plain("QA02-007 "), ResourceText.join(ResourceText.selector("@s"), ResourceText.join(ResourceText.plain(" "), ResourceText.join(ResourceText.score("#qa2", "cbxqa2"), ResourceText.join(ResourceText.plain(" "), ResourceText.translate("item.apple.name")))))))
})

player.onChat("qa2a8", function () {
    Command.title(MCFunctionFields.targetSelector(MCFunctionFields.self(MCFunctionFields.noSelectorCondition())), Command.titleTimes(0, 120, 0))
    Command.title(MCFunctionFields.targetSelector(MCFunctionFields.self(MCFunctionFields.noSelectorCondition())), Command.titleShow(Command.TitleLocationChoice.Title, "QA02-008 title"))
})

player.onChat("qa2a9", function () {
    Command.title(MCFunctionFields.targetSelector(MCFunctionFields.self(MCFunctionFields.noSelectorCondition())), Command.titleTimes(0, 120, 0))
    Command.title(MCFunctionFields.targetSelector(MCFunctionFields.self(MCFunctionFields.noSelectorCondition())), Command.titleShow(Command.TitleLocationChoice.Subtitle, "QA02-009 subtitle"))
    Command.title(MCFunctionFields.targetSelector(MCFunctionFields.self(MCFunctionFields.noSelectorCondition())), Command.titleShow(Command.TitleLocationChoice.Title, "QA02 subtitle marker"))
})

player.onChat("qa2a10", function () {
    Command.title(MCFunctionFields.targetSelector(MCFunctionFields.self(MCFunctionFields.noSelectorCondition())), Command.titleShow(Command.TitleLocationChoice.Actionbar, "QA02-010 actionbar"))
})

player.onChat("qa2a11", function () {
    Command.title(MCFunctionFields.targetSelector(MCFunctionFields.self(MCFunctionFields.noSelectorCondition())), Command.titleClear())
})

player.onChat("qa2z12", function () {
    Command.title(MCFunctionFields.targetSelector(MCFunctionFields.self(MCFunctionFields.noSelectorCondition())), Command.titleTimes(0, 0, 0))
    Command.title(MCFunctionFields.targetSelector(MCFunctionFields.self(MCFunctionFields.noSelectorCondition())), Command.titleShow(Command.TitleLocationChoice.Title, "QA02 zero-duration control"))
})

player.onChat("qa2a12", function () {
    Command.title(MCFunctionFields.targetSelector(MCFunctionFields.self(MCFunctionFields.noSelectorCondition())), Command.titleTimes(0, 0, 0))
    Command.title(MCFunctionFields.targetSelector(MCFunctionFields.self(MCFunctionFields.noSelectorCondition())), Command.titleReset())
    Command.title(MCFunctionFields.targetSelector(MCFunctionFields.self(MCFunctionFields.noSelectorCondition())), Command.titleShow(Command.TitleLocationChoice.Title, "QA02-012 reset"))
})

player.onChat("qa2a13", function () {
    Command.title(MCFunctionFields.targetSelector(MCFunctionFields.self(MCFunctionFields.noSelectorCondition())), Command.titleTimes(0, 120, 0))
    Command.title(MCFunctionFields.targetSelector(MCFunctionFields.self(MCFunctionFields.noSelectorCondition())), Command.titleShow(Command.TitleLocationChoice.Title, "QA02-013 six seconds"))
})

player.onChat("qa2cleartext", function () {
    Command.title(MCFunctionFields.targetSelector(MCFunctionFields.self(MCFunctionFields.noSelectorCondition())), Command.titleClear())
    Command.title(MCFunctionFields.targetSelector(MCFunctionFields.self(MCFunctionFields.noSelectorCondition())), Command.titleReset())
})

player.onChat("qa2a14", function () {
    Command.titleRaw(MCFunctionFields.targetSelector(MCFunctionFields.self(MCFunctionFields.noSelectorCondition())), Command.titleTimes(0, 120, 0))
    Command.titleRaw(MCFunctionFields.targetSelector(MCFunctionFields.self(MCFunctionFields.noSelectorCondition())), Command.titleRawShow(Command.TitleLocationChoice.Title, ResourceText.plain("QA02-014 title")))
})

player.onChat("qa2a15", function () {
    Command.titleRaw(MCFunctionFields.targetSelector(MCFunctionFields.self(MCFunctionFields.noSelectorCondition())), Command.titleTimes(0, 120, 0))
    Command.titleRaw(MCFunctionFields.targetSelector(MCFunctionFields.self(MCFunctionFields.noSelectorCondition())), Command.titleRawShow(Command.TitleLocationChoice.Subtitle, ResourceText.plain("QA02-015 subtitle")))
    Command.titleRaw(MCFunctionFields.targetSelector(MCFunctionFields.self(MCFunctionFields.noSelectorCondition())), Command.titleRawShow(Command.TitleLocationChoice.Title, ResourceText.plain("QA02 subtitle marker")))
})

player.onChat("qa2a16", function () {
    Command.titleRaw(MCFunctionFields.targetSelector(MCFunctionFields.self(MCFunctionFields.noSelectorCondition())), Command.titleRawShow(Command.TitleLocationChoice.Actionbar, ResourceText.plain("QA02-016 actionbar")))
})

player.onChat("qa2a17", function () {
    Command.titleRaw(MCFunctionFields.targetSelector(MCFunctionFields.self(MCFunctionFields.noSelectorCondition())), Command.titleClear())
})

player.onChat("qa2z18", function () {
    Command.titleRaw(MCFunctionFields.targetSelector(MCFunctionFields.self(MCFunctionFields.noSelectorCondition())), Command.titleTimes(0, 0, 0))
    Command.titleRaw(MCFunctionFields.targetSelector(MCFunctionFields.self(MCFunctionFields.noSelectorCondition())), Command.titleRawShow(Command.TitleLocationChoice.Title, ResourceText.plain("QA02 zero-duration control")))
})

player.onChat("qa2a18", function () {
    Command.titleRaw(MCFunctionFields.targetSelector(MCFunctionFields.self(MCFunctionFields.noSelectorCondition())), Command.titleTimes(0, 0, 0))
    Command.titleRaw(MCFunctionFields.targetSelector(MCFunctionFields.self(MCFunctionFields.noSelectorCondition())), Command.titleReset())
    Command.titleRaw(MCFunctionFields.targetSelector(MCFunctionFields.self(MCFunctionFields.noSelectorCondition())), Command.titleRawShow(Command.TitleLocationChoice.Title, ResourceText.plain("QA02-018 reset")))
})

player.onChat("qa2a19", function () {
    Command.titleRaw(MCFunctionFields.targetSelector(MCFunctionFields.self(MCFunctionFields.noSelectorCondition())), Command.titleTimes(0, 120, 0))
    Command.titleRaw(MCFunctionFields.targetSelector(MCFunctionFields.self(MCFunctionFields.noSelectorCondition())), Command.titleRawShow(Command.TitleLocationChoice.Title, ResourceText.plain("QA02-019 six seconds")))
})

player.onChat("qa2clearraw", function () {
    Command.titleRaw(MCFunctionFields.targetSelector(MCFunctionFields.self(MCFunctionFields.noSelectorCondition())), Command.titleClear())
    Command.titleRaw(MCFunctionFields.targetSelector(MCFunctionFields.self(MCFunctionFields.noSelectorCondition())), Command.titleReset())
})

player.onChat("qa2time", function () {
    Command.timeSet(Command.timeValuePreset(Command.TimePresetChoice.Night))
    player.say("QA02-020 " + gameplay.timeQuery(TimeQuery.DayTime))
    Command.timeSet(Command.timeValueTicks(6000))
    player.say("QA02-021 " + gameplay.timeQuery(TimeQuery.DayTime))
    Command.timeAddTicks(1200)
    player.say("QA02-022 " + gameplay.timeQuery(TimeQuery.DayTime))
})

player.onChat("qa2clearweather", function () {
    Command.weatherSet(Command.WeatherChoice.Clear)
})

player.onChat("qa2rain", function () {
    Command.weatherSet(Command.WeatherChoice.Rain)
})

player.onChat("qa2thunder", function () {
    Command.weatherSet(Command.WeatherChoice.Thunder, Command.weatherDuration(12))
})

player.onChat("qa2short", function () {
    Command.weatherSet(Command.WeatherChoice.Rain, Command.weatherDuration(6))
})

player.onChat("qa2difficulty", function () {
    Command.difficultySet(Command.DifficultyChoice.Hard)
})

player.onChat("qa2keepinventory0", function () {
    Command.gamerule(Command.gameruleBooleanAction(MCFunctionGameruleLibrary.keepinventory(), MCFunctionFields.BooleanLiteral.True))
})

player.onChat("qa2keepinventory1", function () {
    Command.gamerule(Command.gameruleBooleanAction(MCFunctionGameruleLibrary.keepinventory(), MCFunctionFields.BooleanLiteral.False))
})

player.onChat("qa2randomtickspeed0", function () {
    Command.gamerule(Command.gameruleIntegerAction(MCFunctionGameruleLibrary.randomtickspeed(), 0))
})

player.onChat("qa2randomtickspeed1", function () {
    Command.gamerule(Command.gameruleIntegerAction(MCFunctionGameruleLibrary.randomtickspeed(), 3))
})

player.onChat("qa2playerwaypoints0", function () {
    Command.gamerule(Command.gameruleEnumAction(MCFunctionGameruleLibrary.playerwaypoints(), "everyone"))
})

player.onChat("qa2playerwaypoints1", function () {
    Command.gamerule(Command.gameruleEnumAction(MCFunctionGameruleLibrary.playerwaypoints(), "off"))
})

player.onChat("qa2lock", function () {
    Command.dayLock()
})

player.onChat("qa2locked", function () {
    Command.dayLock(MCFunctionAST.OptionalCommandFlag.True)
})

player.onChat("qa2unlocked", function () {
    Command.dayLock(MCFunctionAST.OptionalCommandFlag.False)
})

player.onChat("qa2toggle", function () {
    Command.toggleDownfall()
})

player.onChat("qa2mob", function () {
    Command.mobEvent(MCFunctionAST.MobEvent.WanderingTrader)
})

player.onChat("qa2mobon", function () {
    Command.mobEvent(MCFunctionAST.MobEvent.WanderingTrader, MCFunctionAST.OptionalCommandFlag.True)
})

player.onChat("qa2moboff", function () {
    Command.mobEvent(MCFunctionAST.MobEvent.WanderingTrader, MCFunctionAST.OptionalCommandFlag.False)
})

Preview.ready()

player.onChat("qa2rawsubafter", function () {
    Command.titleRaw(MCFunctionFields.targetSelector(MCFunctionFields.self(MCFunctionFields.noSelectorCondition())), Command.titleTimes(0, 200, 0))
    Command.titleRaw(MCFunctionFields.targetSelector(MCFunctionFields.self(MCFunctionFields.noSelectorCondition())), Command.titleRawShow(Command.TitleLocationChoice.Title, ResourceText.plain("QA02 marker before subtitle")))
    Command.titleRaw(MCFunctionFields.targetSelector(MCFunctionFields.self(MCFunctionFields.noSelectorCondition())), Command.titleRawShow(Command.TitleLocationChoice.Subtitle, ResourceText.plain("QA02-015 subtitle after title")))
})

player.onChat("qa2thunderlong", function () {
    Command.weatherSet(Command.WeatherChoice.Thunder, Command.weatherDuration(90))
})

player.onChat("wqrain", function () {
    Command.weatherSet(Command.WeatherChoice.Rain, Command.weatherDuration(600))
})

player.onChat("wqthunder", function () {
    Command.weatherSet(Command.WeatherChoice.Thunder, Command.weatherDuration(600))
})
