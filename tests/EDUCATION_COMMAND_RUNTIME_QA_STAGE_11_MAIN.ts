
// Run in the existing CBX QA world. Prepare the matching fixtures before each case.
// For case 7, qa11gt 7 1 stops on failure and qa11gt 7 0 continues.
// For the other GameTest cases, pass 0 as the second chat argument.
player.onChat("qa11gt", function (test, stopOnFailure) {
    if (test == 1) {
        Command.gameTestManage(Command.GameTestManageAction.ClearAll)
    } else if (test == 2) {
        Command.gameTestCreate("qa11:created")
    } else if (test == 3) {
        Command.gameTestCreate("qa11:sized", 5, 3, 7)
    } else if (test == 4) {
        Command.gameTestPosition()
    } else if (test == 5) {
        Command.runGameTest("qa11:pass", Command.gameTestRunOnceMode())
    } else if (test == 6) {
        Command.runGameTest("qa11:pass", Command.gameTestRunRepeatMode(3, false), 1)
    } else if (test == 7) {
        Command.runGameTest("qa11:fail", Command.gameTestRunRepeatMode(3, stopOnFailure == 1))
    } else if (test == 8) {
        Command.gameTestRunSet(Command.GameTestSetMode.Once, "qa11_batch", 0)
    } else if (test == 9) {
        Command.gameTestRunSet(Command.GameTestSetMode.UntilFailure, "qa11_batch", 0)
    } else if (test == 10) {
        Command.gameTestRunPlaced(Command.GameTestNearbyTarget.Nearby)
    } else if (test == 11) {
        Command.gameTestRunPlaced(Command.GameTestNearbyTarget.ThisTest)
    } else if (test == 12) {
        Command.gameTestManage(Command.GameTestManageAction.StopAll)
    }
})

// Start debugger cases only after preparing a local debugger and its close control.
// qa11script 13 0 uses defaults. qa11script 13 1 explicitly uses the QA port.
player.onChat("qa11script", function (test, variant) {
    if (test == 13 && variant == 0) {
        Command.scriptDebuggerConnect()
    } else if (test == 13 && variant == 1) {
        Command.scriptDebuggerConnect("127.0.0.1", 19144)
    } else if (test == 14) {
        Command.scriptDebuggerListen(19144)
    } else if (test == 15) {
        Command.scriptDebuggerClose()
    } else if (test == 16) {
        Command.scriptCapture(Command.ScriptCaptureKind.Diagnostics, MCFunctionAST.ScriptCaptureAction.Start)
    } else if (test == 17) {
        Command.scriptCapture(Command.ScriptCaptureKind.Diagnostics, MCFunctionAST.ScriptCaptureAction.Stop)
    } else if (test == 18) {
        Command.scriptCapture(Command.ScriptCaptureKind.Profiler, MCFunctionAST.ScriptCaptureAction.Start)
    } else if (test == 19) {
        Command.scriptCapture(Command.ScriptCaptureKind.Profiler, MCFunctionAST.ScriptCaptureAction.Stop)
    }
})

player.onChat("qa11event", function (test) {
    if (test == 20) {
        Command.scriptEvent("qa11:known", "QA11-020")
    } else if (test == 21) {
        Command.scriptEvent("qa11:known", "시험 메시지 한글  2칸")
    } else if (test == 22) {
        Command.scriptEvent("qa11:unknown", "QA11-022")
    } else if (test == 220) {
        Command.scriptEvent("qa11:known", "QA11-022-CONTROL")
    }
})

player.onChat("qa11raw", function (test) {
    if (test == 25) {
        Command.raw("say QA11-025")
    } else if (test == 26) {
        Command.say("QA11-026-before")
        Command.raw("setblock invalid")
        Command.say("QA11-026-after")
    }
})
