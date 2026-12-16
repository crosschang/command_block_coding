// Stage 9, batch 5. The nl15 client observes each result; nl1 keeps UsedThis open.
// Use the same tutorial for all variants; restore the target's editor state between runs.
const qa9CodeBuilderTarget = MCFunctionFields.namedPlayerTarget("nl15")
const qa9Tutorial = "https://minecraft.makecode.com/#tutorial:github:crosschang/literacy_class_makecode/class2/PIS_v14"

player.onChat("qa9cbnav", function (test, variant) {
    if (test == 23) {
        Command.codeBuilderNavigate(qa9CodeBuilderTarget, true, qa9Tutorial)
    } else if (test == 24 && (variant == 0 || variant == 1)) {
        Command.codeBuilderNavigate(qa9CodeBuilderTarget, variant == 1, qa9Tutorial)
    } else if (test == 25 && variant == 0) {
        Command.codeBuilderNavigate(qa9CodeBuilderTarget, true, qa9Tutorial, MCFunctionAST.CodeBuilderLock.Off)
    } else if (test == 25 && variant == 1) {
        Command.codeBuilderNavigate(qa9CodeBuilderTarget, true, qa9Tutorial, MCFunctionAST.CodeBuilderLock.On)
    } else if (test == 26 && variant == 0) {
        Command.codeBuilderNavigate(qa9CodeBuilderTarget, true, qa9Tutorial, MCFunctionAST.CodeBuilderLock.Preserve, MCFunctionAST.CodeBuilderEditor.Blocks)
    } else if (test == 26 && variant == 1) {
        Command.codeBuilderNavigate(qa9CodeBuilderTarget, true, qa9Tutorial, MCFunctionAST.CodeBuilderLock.Preserve, MCFunctionAST.CodeBuilderEditor.JavaScript)
    } else if (test == 26 && variant == 2) {
        Command.codeBuilderNavigate(qa9CodeBuilderTarget, true, qa9Tutorial, MCFunctionAST.CodeBuilderLock.Preserve, MCFunctionAST.CodeBuilderEditor.Preserve, MCFunctionAST.CodeBuilderLanguage.Korean)
    } else if (test == 26 && variant == 3) {
        Command.codeBuilderNavigate(qa9CodeBuilderTarget, true, qa9Tutorial, MCFunctionAST.CodeBuilderLock.Preserve, MCFunctionAST.CodeBuilderEditor.Preserve, MCFunctionAST.CodeBuilderLanguage.English)
    }
})

// QA-09-027. After checking nl15's prepared session and recovery path,
// run this separately and re-enter the tutorial with qa9cbnav 23 0.
player.onChat("qa9cbreset", function () {
    Command.codeBuilderReset(qa9CodeBuilderTarget)
})
