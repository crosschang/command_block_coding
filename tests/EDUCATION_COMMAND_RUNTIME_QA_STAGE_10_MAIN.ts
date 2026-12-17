// CBX QA / UsedThis. Run one case at a time and restore its starting state.
// Record nl15's role and the current maximum first. Run kick last in the player group.
// Use qa10session <case> 0 for cases 1–7. Case 8 uses the requested maximum.
player.onChat("qa10session", function (test, maxPlayers) {
    const guest = MCFunctionFields.namedPlayerTarget("nl15")
    if (test == 1) {
        Command.permissionSet(guest)
    } else if (test == 2) {
        Command.permissionSet(guest, MCFunctionAST.PermissionLevel.Visitor)
    } else if (test == 3) {
        Command.permissionSet(guest, MCFunctionAST.PermissionLevel.Member)
    } else if (test == 4) {
        Command.permissionSet(guest, MCFunctionAST.PermissionLevel.Operator)
    } else if (test == 5) {
        Command.op(guest)
    } else if (test == 6) {
        Command.deop(guest)
    } else if (test == 7) {
        Command.kick(guest, "QA10-007 확인용")
    } else if (test == 8 && maxPlayers > 2) {
        Command.setMaxPlayers(maxPlayers)
    }
})

// Sample loopback values. Confirm the QA endpoints before running cases that set a URI.
player.onChat("qa10uri", function (test) {
    if (test == 11) {
        Command.resourceUriManage(Command.ResourceUriManageAction.Show)
    } else if (test == 12) {
        Command.resourceUriManage(Command.ResourceUriManageAction.Clear)
    } else if (test == 13) {
        Command.resourceUriConfigure(Command.resourceUriTargetDefault())
    } else if (test == 14) {
        Command.resourceUriConfigure(Command.resourceUriTargetDefault(), "https://localhost:8443/qa10-b")
    } else if (test == 15) {
        Command.resourceUriConfigure(Command.resourceUriTargetNamed("qa10_one"))
    } else if (test == 16) {
        Command.resourceUriConfigure(Command.resourceUriTargetNamed("qa10_one"), "https://localhost:8443/qa10-b")
    }
})

// Run this after the other groups, once the local WebSocket listener is ready.
// For QA-10-010, manually compare /connect and /wsserver using this same URI.
// Close the test connection and restore the previous connection after each attempt.
player.onChat("qa10ws9", function () {
    Command.wsServer("ws://127.0.0.1:8765")
})
