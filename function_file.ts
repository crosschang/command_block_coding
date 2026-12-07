/**
 * Represents .mcfunction files and function metadata in Blocks/JavaScript.
 *
 * Canonical project meaning:
 *   FunctionFile.define("main", ...) -> functions/main.mcfunction
 *   FunctionFile.tickJson(...)       -> functions/tick.json
 *   FunctionFile.tickValue("main")   -> one tick.json values[] entry
 *
 * Structural policy:
 *   - define() and tickJson() are top-level project containers.
 *   - define() cannot be nested inside define() or tickJson().
 *   - tickJson() cannot be nested inside define() or tickJson().
 *   - tickValue() belongs only inside tickJson().
 *   - Minecraft command blocks are rejected while tickJson() is collecting values.
 *
 * Minecraft Education runtime preview:
 *   - define() first captures the function body without changing the world.
 *   - Definition Validation runs before any chat command is registered.
 *   - Valid FunctionFiles receive runnable chat commands.
 *   - Invalid FunctionFiles receive diagnostic-only chat handlers; no command executes.
 *   - The validated action plan is replayed later when chat/function/tick invokes it.
 *   - Runtime world state (selectors, scores, tags, blocks, etc.) is still evaluated
 *     when the validated plan actually executes.
 *
 * NOTE: Standard PXT callback statement inputs do not expose a custom Blockly
 * connection type through normal GitHub Extension annotations. The canonical
 * API and runtime guards below therefore enforce the project structure, while
 * the future Converter/Project Validator must also validate parsed JavaScript.
 */
//% color=#9966FF weight=95 icon="\uf15b"
//% groups='["FUNCTION FILE", "TICK.JSON"]'
namespace FunctionFile {
    let functionNames: string[] = [];
    let functionHandlers: (() => void)[] = [];
    let functionValid: boolean[] = [];
    let functionCommands: MCFunctionAST.CommandNode[][] = [];
    let functionPlanComplete: boolean[] = [];
    let preparedChunks: MCFunctionOrderedPreview.PreparedChunk[] = [];
    let chunkPreparationScheduled = false;
    let definitionRevision = 0;
    let chunkReadyNoticeShown = false;
    let registeredChatFunctionNames: string[] = [];
    let registeredChatDiagnosticNames: string[] = [];

    // Project-level representation of functions/tick.json.
    // Keep declaration order because Minecraft executes the listed functions in order.
    let tickFile: MCFunctionProject.TickFile = MCFunctionProject.createTickFile();
    let tickPreviewStarted = false;
    let collectingTickValues = false;

    // Preview-only structural context. This does not change exported command meaning.
    let functionExecutionDepth = 0;
    let reportedStructureErrorCodes: string[] = [];
    let reportedInvalidFunctionNames: string[] = [];

    // Definition Validation capture state.
    // Command.* calls append validated replay actions here instead of touching the world.
    let collectingDefinitionActions = false;
    let definitionActions: (() => void)[] = [];
    let definitionCommands: MCFunctionAST.CommandNode[] = [];
    let definitionPlanComplete = true;
    let definitionIssues: MCFunctionValidator.ValidationIssue[] = [];
    let definitionStructureError = false;
    // True only if an actual GAMERULE LIST command was captured by a valid function.
    // A standalone reporter or a QUERY/SET must not activate the Registry chat viewer.
    let definitionHasGameruleList = false;

    /**
     * Define one mcfunction file.
     * The callback body becomes the command list for that file in Converter Edition.
     *
     * Runtime Preview performs Definition Validation immediately. Invalid functions
     * are kept in the internal registry so function/tick references cannot fall back
     * accidentally. An error-only chat handler displays their diagnostics instead
     * of executing any captured action.
     */
    //% blockId=function_file_define
    //% group="FUNCTION FILE" weight=100
    //% block="mcfunction file %name"
    //% name.shadow="text"
    //% name.defl="main"
    //% blockAllowMultiple=1
    //% topblock=true
    export function define(name: string, handler: () => void): void {
        if (MCFunctionResourceProject.rejectInDefinition("FunctionFile definition")) return;
        if (ExecuteC.rejectNestedDefinition()) return;
        // Human-facing diagnostics viewer. Multiple define() calls are safe because
        // the runtime registers this chat command only once per program run.
        MCFunctionDiagnostics.ensureChatRegistered();

        if (MCFunctionDiagnostics.isReservedChatCommand(name) ||
            MCFunctionPreview.isReservedGameRuleCatalogChatCommand(name)) {
            let reservedIssues: MCFunctionValidator.ValidationIssue[] = [{
                level: MCFunctionValidator.ValidationLevel.Error,
                code: "FUNCTION_NAME_RESERVED",
                message: MCFunctionDiagnostics.isReservedChatCommand(name)
                    ? "mcfunction name " + name + " is reserved for the project diagnostic viewer."
                    : "mcfunction name cbi_rules is reserved for the Gamerule Registry viewer."
            }];

            register(name, createPreparedHandler([]), false, [], false);
            MCFunctionDiagnostics.replaceDefinitionIssues(name, reservedIssues);
            reportDefinitionComplete(name, reservedIssues, false);
            return;
        }

        if (collectingTickValues) {
            reportStructureError(
                "FUNCTION_FILE_IN_TICK_JSON",
                "mcfunction file cannot be defined inside tick.json. Use function entries only."
            );
            return;
        }

        if (functionExecutionDepth > 0) {
            reportStructureError(
                "FUNCTION_FILE_NESTED",
                "mcfunction file cannot be defined inside another mcfunction file. Define it at the workspace top level."
            );
            return;
        }

        prepareDefinition(name, handler);
    }

    /**
     * Runtime-preview resolver.
     * Returns true whenever the function ID belongs to this MakeCode project.
     * Invalid definitions also return true so Preview never falls through to an
     * unrelated Behavior Pack function with the same ID.
     */
    export function runPreview(name: string, showProgress = false): boolean {
        if (MCFunctionResourceProject.rejectInDefinition("FunctionFile execution")) return true;
        if (ExecuteC.rejectNestedDefinition()) return true;
        MCFunctionOrderedPreview.recordExecutionStage("RESOLVE " + name);
        for (let i = 0; i < functionNames.length; i++) {
            if (functionNames[i] == name) {
                if (!functionValid[i]) {
                    MCFunctionOrderedPreview.markRejected();
                    reportInvalidFunctionRun(name);
                    return true;
                }

                RuntimeBridge.initializePreview();
                if (MCFunctionOrderedPreview.isEnabled()) {
                    const prepared = preparedChunks[i];
                    if (prepared && MCFunctionOrderedPreview.usesChunkTransport()) {
                        MCFunctionOrderedPreview.submitPrepared(name, prepared, showProgress);
                        return true;
                    }
                    MCFunctionOrderedPreview.recordExecutionStage("FLATTEN_BEGIN " + name);
                    let ordered = buildOrderedPlan(name, MCFunctionOrderedPreview.maxSteps(), true);
                    MCFunctionOrderedPreview.recordExecutionStage("FLATTEN_RETURN steps=" + (ordered ? ordered.length : 0));
                    if (ordered) MCFunctionOrderedPreview.submit(name, ordered, showProgress, true);
                    else MCFunctionOrderedPreview.markRejected();
                    // Never silently fall back to the legacy handler.
                    return true;
                }
                invokePreparedHandler(functionHandlers[i]);
                return true;
            }
        }

        if (MCFunctionOrderedPreview.isReceiptMode())
            MCFunctionOrderedPreview.markRejected();
        return false;
    }

    /**
     * Define the project-level functions/tick.json file.
     *
     * Canonical body rule: ONLY FunctionFile.tickValue("path/to/function") entries.
     * Their order becomes the future tick.json "values" array order.
     *
     * This is project/function metadata, not a Minecraft command AST node.
     */
    //% blockId=function_file_tick_json
    //% group="TICK.JSON" weight=100
    //% block="tick.json"
    //% topblock=true
    export function tickJson(handler: () => void): void {
        if (MCFunctionResourceProject.rejectInDefinition("tick.json definition")) return;
        if (ExecuteC.rejectNestedDefinition()) return;
        if (collectingTickValues) {
            reportStructureError(
                "TICK_JSON_NESTED",
                "tick.json cannot be nested inside tick.json."
            );
            return;
        }

        if (functionExecutionDepth > 0) {
            reportStructureError(
                "TICK_JSON_IN_FUNCTION_FILE",
                "tick.json cannot be defined inside an mcfunction file. Define it at the workspace top level."
            );
            return;
        }

        // There is only one functions/tick.json per Behavior Pack. The block editor
        // treats this as a top-level container. If JavaScript contains another
        // declaration, the future Project Validator/Converter must report it.
        // Preview keeps the latest declaration active to remain deterministic.
        tickFile = MCFunctionProject.createTickFile();
        collectingTickValues = true;
        handler();
        collectingTickValues = false;

        startTickPreview();
    }

    /**
     * Add one function path to the current tick.json "values" array.
     * This is the ONLY canonical statement allowed inside FunctionFile.tickJson().
     */
    //% blockId=function_file_tick_value
    //% group="TICK.JSON" weight=90
    //% block="function %name"
    //% name.shadow="text"
    //% name.defl="tick/main"
    //% blockAllowMultiple=1
    //% topblock=false
    export function tickValue(name: string): void {
        if (!collectingTickValues) {
            reportStructureError(
                "TICK_VALUE_OUTSIDE_TICK_JSON",
                "tick.json function entry can only be used inside tick.json."
            );
            return;
        }

        // Preserve declaration order. Do not de-duplicate here: tick.json is an
        // ordered JSON array, and repeating the same function ID is meaningful data
        // that should survive a round-trip exactly as authored.
        MCFunctionProject.addTickValue(tickFile, name);
    }

    /**
     * Guard used by Command.* runtime preview.
     * Commands are valid in mcfunction files, but not in tick.json metadata.
     */
    export function allowCommandExecution(): boolean {
        if (MCFunctionResourceProject.rejectInDefinition("Minecraft command")) return false;
        if (!collectingTickValues) {
            return true;
        }

        reportStructureError(
            "COMMAND_IN_TICK_JSON",
            "tick.json accepts only FunctionFile.tickValue() entries. Minecraft commands are not allowed here."
        );
        return false;
    }

    /**
     * Hidden Definition Validation hook used by Command.* and specialized Preview adapters.
     *
     * During FunctionFile.define() the command is validated and its replay action is
     * captured, but the action is NOT executed. Returning true means the caller must
     * stop because Definition Validation consumed the command.
     */
    export function capturePreviewAction(
        issues: MCFunctionValidator.ValidationIssue[],
        action: () => void,
        command?: MCFunctionAST.CommandNode
    ): boolean {
        // EXECUTE C RUN captures existing Command.* statement AST before it
        // can execute; outside EXECUTE C the existing FunctionFile path applies.
        if (ExecuteC.captureRunCommand(issues, command)) return true;
        if (!collectingDefinitionActions) {
            return false;
        }

        for (let i = 0; i < issues.length; i++) {
            addDefinitionIssueUnique(issues[i]);
        }

        if (!MCFunctionValidator.hasError(issues)) {
            // Preview limitations are diagnostic hints, not canonical syntax
            // validation errors. Store them for ?, functionName?, and the
            // Definition summary without altering the AST/compiler.
            if (command) {
                let compatibilityIssues = MCFunctionPreview.previewCompatibilityIssues(command);
                for (let i = 0; i < compatibilityIssues.length; i++) {
                    addDefinitionIssueUnique(compatibilityIssues[i]);
                }
            }
            definitionActions.push(action);
            if (command) definitionCommands.push(command);
            else definitionPlanComplete = false;
            // Metadata follows the captured command AST, not the presence of a
            // detached reporter or source-code text. No Minecraft state is read.
            if (command && command.kind == MCFunctionAST.CommandKind.Gamerule &&
                (<MCFunctionAST.GameRuleCommand>command).action == MCFunctionAST.GameRuleAction.List) {
                definitionHasGameruleList = true;
            }
        }

        return true;
    }

    /** Preview/debug helper for future project-level validation and tests. */
    export function isCollectingTickValues(): boolean {
        return collectingTickValues;
    }

    /** Bridge route configuration is Preview metadata, not function/tick content. */
    export function allowBridgeConfiguration(): boolean {
        if (MCFunctionResourceProject.rejectInDefinition("Preview control")) return false;
        if (ExecuteC.rejectNestedDefinition()) return false;
        if (collectingTickValues) {
            reportStructureError(
                "BRIDGE_CONFIG_IN_TICK_JSON",
                "PREVIEW bridge route must be at workspace top level, not inside tick.json."
            );
            return false;
        }
        if (collectingDefinitionActions || functionExecutionDepth > 0) {
            reportStructureError(
                "BRIDGE_CONFIG_IN_FUNCTION_FILE",
                "PREVIEW bridge route must be at workspace top level, not inside mcfunction file."
            );
            return false;
        }
        return true;
    }

    function addDefinitionIssueUnique(
        issue: MCFunctionValidator.ValidationIssue
    ): void {
        for (let i = 0; i < definitionIssues.length; i++) {
            let current = definitionIssues[i];
            if (
                current.level == issue.level &&
                current.code == issue.code &&
                current.message == issue.message
            ) {
                return;
            }
        }

        definitionIssues.push(issue);
    }

    function prepareDefinition(name: string, handler: () => void): void {
        // Save/restore capture state defensively. Nested FunctionFile.define() is
        // rejected above, but this keeps the internal gate deterministic if the
        // implementation is reused later by another project-level validation pass.
        let previousCollecting = collectingDefinitionActions;
        let previousActions = definitionActions;
        let previousCommands = definitionCommands;
        let previousPlanComplete = definitionPlanComplete;
        let previousIssues = definitionIssues;
        let previousStructureError = definitionStructureError;
        let previousHasGameruleList = definitionHasGameruleList;

        collectingDefinitionActions = true;
        definitionActions = [];
        definitionCommands = [];
        definitionPlanComplete = true;
        definitionIssues = [];
        definitionStructureError = false;
        definitionHasGameruleList = false;

        functionExecutionDepth++;
        handler();
        functionExecutionDepth--;

        let actions = definitionActions;
        let commands = definitionCommands;
        let planComplete = definitionPlanComplete;
        let issues = definitionIssues;
        let structureError = definitionStructureError;
        let hasGameruleList = definitionHasGameruleList;

        collectingDefinitionActions = previousCollecting;
        definitionActions = previousActions;
        definitionCommands = previousCommands;
        definitionPlanComplete = previousPlanComplete;
        definitionIssues = previousIssues;
        definitionStructureError = previousStructureError;
        definitionHasGameruleList = previousHasGameruleList;

        let valid = !structureError && !MCFunctionValidator.hasError(issues);
        let preparedHandler = createPreparedHandler(actions);
        register(name, preparedHandler, valid, commands, planComplete);

        MCFunctionDiagnostics.replaceDefinitionIssues(name, issues);
        reportDefinitionComplete(name, issues, structureError);

        // A valid definition can expose the optional Gamerule Registry viewer.
        // An invalid one must never make cbi_rules available by accident.
        if (valid && hasGameruleList) {
            MCFunctionPreview.ensureGameRuleCatalogChatRegistered();
        }

        // One dispatcher per non-reserved function name. On validation failure,
        // typing that same name shows diagnostics, NOT the prepared actions.
        // This registration is Preview-only and does not change .mcfunction AST.
        ensureFunctionChatRegistered(name);
    }

    /**
     * Derive one ordered Preview plan without mutating the canonical AST.
     * Inline locally defined function calls. External functions remain typed
     * function AST nodes and are executed by the pack's native command engine.
     * An unconditional recursive call exceeds this pilot's finite plan: block
     * Preview only, but do not turn legitimate Minecraft recursion into a
     * canonical AST/Validator error.
     */
    function buildOrderedPlan(name: string, limit: number, reportErrors: boolean): MCFunctionAST.CommandNode[] {
        let result: MCFunctionAST.CommandNode[] = [];
        let stack: string[] = [];
        if (!appendOrdered(name, result, stack, limit, reportErrors)) return undefined;
        return result;
    }

    function appendOrdered(name: string, result: MCFunctionAST.CommandNode[],
        stack: string[], limit: number, reportErrors: boolean): boolean {
        if (stack.length >= 8 || stack.indexOf(name) >= 0) {
            if (reportErrors)
                MCFunctionPreview.previewSay("ERROR [P4O2C_RECURSIVE] " + name + " cannot be flattened.");
            return false;
        }
        let index = -1;
        for (let i = 0; i < functionNames.length; i++) {
            if (functionNames[i] == name) { index = i; break; }
        }
        if (index < 0) {
            if (reportErrors) MCFunctionPreview.previewSay("ERROR [P4O2C_LOCAL_NOT_FOUND] " + name);
            return false;
        }
        if (!functionValid[index] || !functionPlanComplete[index]) {
            if (reportErrors)
                MCFunctionPreview.previewSay("ERROR [P4O2C_INCOMPLETE] " + name +
                    " invalid or missing captured AST.");
            return false;
        }
        stack.push(name);
        let nodes = functionCommands[index];
        for (let j = 0; j < nodes.length; j++) {
            let node = nodes[j];
            if (node.kind == MCFunctionAST.CommandKind.Comment) continue;
            if (node.kind == MCFunctionAST.CommandKind.McFunction) {
                let targetName = (<MCFunctionAST.McFunctionCommand>node).functionId;
                let found = false;
                for (let k = 0; k < functionNames.length; k++) {
                    if (functionNames[k] == targetName) { found = true; break; }
                }
                if (found) {
                    if (!appendOrdered(targetName, result, stack, limit, reportErrors)) return false;
                    continue;
                }
            }
            result.push(node);
            if (limit > 0 && result.length > limit) {
                if (reportErrors) MCFunctionPreview.previewSay("ERROR [P4O2C_PLAN_LIMIT] " + name);
                return false;
            }
        }
        stack.pop();
        return true;
    }

    function createPreparedHandler(actions: (() => void)[]): () => void {
        return function () {
            for (let i = 0; i < actions.length; i++) {
                actions[i]();
            }
        };
    }

    function countDefinitionIssues(
        issues: MCFunctionValidator.ValidationIssue[],
        level: MCFunctionValidator.ValidationLevel
    ): number {
        let count = 0;
        for (let i = 0; i < issues.length; i++) {
            if (issues[i].level == level) count++;
        }
        return count;
    }

    function reportDefinitionComplete(
        name: string,
        issues: MCFunctionValidator.ValidationIssue[],
        structureError: boolean
    ): void {
        let errorCount = countDefinitionIssues(
            issues,
            MCFunctionValidator.ValidationLevel.Error
        );
        let warningCount = countDefinitionIssues(
            issues,
            MCFunctionValidator.ValidationLevel.Warning
        );
        let infoCount = countDefinitionIssues(
            issues,
            MCFunctionValidator.ValidationLevel.Info
        );

        // Structural errors captured inside a FunctionFile are also inserted into
        // definitionIssues by reportStructureError(), so do not double-count them.
        let valid = !structureError && errorCount == 0;
        // Chunked Preview emits one ready notice after preparation. The detail
        // viewer still exposes warnings and information from individual definitions.
        if (valid && RuntimeBridge.willUseChunkedFunctionPreview()) return;

        if (errorCount == 0 && warningCount == 0 && infoCount == 0) {
            MCFunctionPreview.previewSay(name + ": OK.");
            return;
        }

        let summary = name + ":";
        if (errorCount > 0) {
            summary = summary + " " + errorCount +
                (errorCount == 1 ? " error" : " errors");
        }
        if (warningCount > 0) {
            summary = summary + " " + warningCount +
                (warningCount == 1 ? " warning" : " warnings");
        }
        if (infoCount > 0) {
            summary = summary + " " + infoCount + " info";
        }
        summary = summary + ".";

        // Keep each definition line short. The once-only Preview.ready() guide
        // explains ? and name? after all definitions are registered.
        if (!valid) {
            summary = summary + " Execution blocked.";
        } else {
            summary = summary + " Execution allowed.";
        }
        MCFunctionPreview.previewSay(summary);
    }

    function startTickPreview(): void {
        if (tickPreviewStarted) {
            return;
        }

        tickPreviewStarted = true;

        loops.forever(function () {
            // Approximate Minecraft's 20 TPS gameplay tick for editor preview.
            // The exported Behavior Pack tick.json remains the runtime authority.
            loops.pause(50);

            for (let i = 0; i < tickFile.values.length; i++) {
                let functionId = tickFile.values[i];

                // Prefer MakeCode-defined FunctionFile plans. If the function only
                // exists in an active Behavior Pack, reuse the normal function command
                // path so fallback still uses AST -> Validator -> Compiler.
                if (!runPreview(functionId)) {
                    Command.mcFunction(functionId);
                }
            }
        });
    }

    function invokePreparedHandler(handler: () => void): void {
        functionExecutionDepth++;
        handler();
        functionExecutionDepth--;
    }

    /**
     * Register one direct chat dispatcher per function name. Normal execution
     * does not echo stored diagnostics; invalid functions show only a blocked
     * hint. Detailed inspection uses functionName? without executing commands.
     * Internal runPreview() retains the one-time error throttle for loops.
     */
    function ensureFunctionChatRegistered(name: string): void {
        if (!name || name.length == 0) return;
        // These names belong to existing internal viewers. Never shadow them.
        if (MCFunctionDiagnostics.isReservedChatCommand(name) ||
            MCFunctionPreview.isReservedGameRuleCatalogChatCommand(name)) return;

        for (let i = 0; i < registeredChatFunctionNames.length; i++) {
            if (registeredChatFunctionNames[i] == name) return;
        }
        registeredChatFunctionNames.push(name);
        player.onChat(name, function () {
            MCFunctionOrderedPreview.recordExecutionStage("CHAT_ENTER " + name);
            for (let i = 0; i < functionNames.length; i++) {
                if (functionNames[i] != name) continue;
                if (!functionValid[i]) {
                    // Running an invalid function remains forbidden. Keep chat
                    // output minimal; detailed causes belong to the explicit
                    // read-only diagnostic command (functionName?).
                    MCFunctionDiagnostics.showBlockedExecutionHint(name);
                    return;
                }
                // Normal execution must be quiet about stored WARNING/INFO.
                // Only functionName? and ? show diagnostics.
                // This avoids delayed tellraw lines interleaving with the
                // actual function output, without changing Validator policy.
                runPreview(name, true);
                return;
            }
        });

        // PXT treats whitespace-separated chat tokens as arguments. Register the
        // exact command "name?" as a separate 0-argument handler instead of
        // requiring "name ?". Never invoke the stored command plan here.
        // Minecraft function IDs should not contain spaces or a question mark.
        if (name.indexOf("?") >= 0 || name.indexOf(" ") >= 0) return;
        let queryName = name + "?";
        for (let i = 0; i < registeredChatDiagnosticNames.length; i++) {
            if (registeredChatDiagnosticNames[i] == queryName) return;
        }
        registeredChatDiagnosticNames.push(queryName);
        player.onChat(queryName, function () {
            MCFunctionDiagnostics.showFunctionDetailsOnly(name);
        });
    }

    function register(name: string, handler: () => void, valid: boolean,
        commands: MCFunctionAST.CommandNode[], complete: boolean): void {
        // A later definition can change any caller's flattened local function list.
        preparedChunks = [];
        definitionRevision++;
        scheduleChunkPreparation();
        // If Blocks <-> JavaScript is refreshed, replace an existing definition
        // rather than keeping duplicate entries in our own preview registry.
        for (let i = 0; i < functionNames.length; i++) {
            if (functionNames[i] == name) {
                functionHandlers[i] = handler;
                functionValid[i] = valid;
                functionCommands[i] = commands;
                functionPlanComplete[i] = complete;
                return;
            }
        }

        functionNames.push(name);
        functionHandlers.push(handler);
        functionValid.push(valid);
        functionCommands.push(commands);
        functionPlanComplete.push(complete);
    }

    function scheduleChunkPreparation(): void {
        if (chunkPreparationScheduled) return;
        chunkPreparationScheduled = true;
        loops.runInBackground(function () {
            // Coalesce consecutive declarations before resolving forward references.
            let revision = definitionRevision;
            loops.pause(100);
            while (revision != definitionRevision) {
                revision = definitionRevision;
                loops.pause(100);
            }
            chunkPreparationScheduled = false;
            if (!RuntimeBridge.willUseChunkedFunctionPreview()) return;
            let anyPrepared = false;
            for (let i = 0; i < functionNames.length; i++) {
                const nodes = buildOrderedPlan(functionNames[i], 0, false);
                if (!nodes) continue;
                const prepared = MCFunctionOrderedPreview.prepareFunctionChunk(nodes);
                if (prepared) {
                    preparedChunks[i] = prepared;
                    anyPrepared = true;
                }
            }
            if (anyPrepared && !chunkReadyNoticeShown) {
                chunkReadyNoticeShown = true;
                MCFunctionPreview.previewSay("INFO [P4O2H_READY] 실행 준비 완료");
            }
        });
    }

    function reportInvalidFunctionRun(name: string): void {
        for (let i = 0; i < reportedInvalidFunctionNames.length; i++) {
            if (reportedInvalidFunctionNames[i] == name) {
                return;
            }
        }

        reportedInvalidFunctionNames.push(name);
        MCFunctionPreview.previewSay(
            "ERROR: mcfunction " + name + " is unavailable because definition validation failed."
        );
    }

    export function captureDefinitionStructureError(code: string, message: string): boolean {
        if (!collectingDefinitionActions) return false;
        definitionStructureError = true;
        addDefinitionIssueUnique({
            level: MCFunctionValidator.ValidationLevel.Error,
            code: code,
            message: message
        });
        return true;
    }

    export function reportStructureError(code: string, message: string): void {
        if (captureDefinitionStructureError(code, message)) return;
        if (MCFunctionResourceProject.captureStructureError(code, message)) return;

        // Avoid flooding chat when invalid project structure is reached from a
        // tick function. One message per structural error code is enough for Preview.
        for (let i = 0; i < reportedStructureErrorCodes.length; i++) {
            if (reportedStructureErrorCodes[i] == code) {
                return;
            }
        }

        reportedStructureErrorCodes.push(code);
        MCFunctionPreview.previewSay("PROJECT ERROR [" + code + "]: " + message);
    }
}

/**
 * Minecraft Education runtime preview helper.
 *
 * Place this as the first statement of a FunctionFile while testing in-game.
 * It is PREVIEW metadata and must be ignored by the future .mcfunction Converter.
 */
//% color="#00A67E" weight=96 icon="\uf144" block="PREVIEW"
namespace Preview {
    let diagnosticGuideShown = false;

    //% blockId=mcfunction_preview_ready
    //% block="▶ PREVIEW READY"
    //% weight=100
    export function ready(): void {
        Command.say("MCFunction Preview Ready")
        // Show the guidance once, after top-level FunctionFile.define calls.
        // This is Preview metadata; it is never part of .mcfunction output.
        if (!diagnosticGuideShown) {
            diagnosticGuideShown = true;
            MCFunctionDiagnostics.showReadyGuide();
        }
    }

    /** 서버나 클라이언트 팩의 개수를 요청합니다. 이름·UUID·버전은 게임 채팅의 /packstack verbose에서 확인합니다. */
    //% blockId=cbx_preview_request_pack_count group="조회"
    //% block="팩 개수 조회 요청 $stack | $details"
    export function requestPackCount(stack: MCFunctionAST.PackStackType,
        details: MCFunctionAST.PackStackDetails = MCFunctionAST.PackStackDetails.Default): MCFunctionLiveQuery.Ticket {
        return MCFunctionLiveQuery.requestPackCount(stack, details);
    }

    /** 날씨와 함께 실측값, 이벤트 관측값, 저장 관측값 중 어느 것인지 돌려줍니다. */
    //% blockId=cbx_preview_request_weather group="조회"
    //% block="날씨 조회 요청"
    export function requestWeather(): MCFunctionLiveQuery.Ticket {
        return MCFunctionLiveQuery.requestWeather();
    }

    /** 내 위치를 기준으로 가까운 바이옴을 찾습니다. Minecraft Education 26.32에서는 Beta APIs가 필요합니다. */
    //% blockId=cbx_preview_request_biome group="조회"
    //% block="가까운 바이옴 좌표 조회 요청 $biome"
    //% biome.defl="minecraft:plains"
    export function requestClosestBiome(biome: string): MCFunctionLiveQuery.Ticket {
        return MCFunctionLiveQuery.requestClosestBiome(biome);
    }

    /** 요청 후 다른 이벤트에서 읽습니다. PENDING은 서버 응답 대기 상태입니다. */
    //% blockId=cbx_preview_read_query group="조회"
    //% block="조회 요청 $ticket 결과 읽기"
    export function readQuery(ticket: MCFunctionLiveQuery.Ticket): MCFunctionLiveQuery.Result {
        if (FunctionFile.allowBridgeConfiguration()) return MCFunctionLiveQuery.tryRead(ticket);
        return MCFunctionLiveQuery.tryRead(undefined);
    }

    //% blockId=cbx_preview_query_status group="조회"
    //% block="조회 결과 $result 의 상태"
    export function queryStatus(result: MCFunctionLiveQuery.Result): string {
        return MCFunctionLiveQuery.status(result);
    }

    /** 결과가 없으면 -1을 반환합니다. 팩 개수 0과 구별됩니다. */
    //% blockId=cbx_preview_pack_count group="조회"
    //% block="조회 결과 $result 의 팩 개수"
    export function packCount(result: MCFunctionLiveQuery.Result): number {
        return result && result.ok && result.kind == MCFunctionLiveQuery.Kind.PackCount ? result.numberValue : -1;
    }

    /** 맑음, 비, 뇌우를 반환합니다. 값이 없으면 빈 문자열입니다. */
    //% blockId=cbx_preview_weather_text group="조회"
    //% block="조회 결과 $result 의 날씨"
    export function weatherText(result: MCFunctionLiveQuery.Result): string {
        return result && result.ok && result.kind == MCFunctionLiveQuery.Kind.Weather ? result.items[0] : "";
    }

    /** 성공 상태를 확인한 뒤 사용합니다. 좌표는 요청한 플레이어의 차원 기준입니다. */
    //% blockId=cbx_preview_biome_position group="조회"
    //% block="조회 결과 $result 의 바이옴 위치"
    export function biomePosition(result: MCFunctionLiveQuery.Result): MCFunctionPositionFields.PositionValue {
        if (!result || !result.ok || result.kind != MCFunctionLiveQuery.Kind.ClosestBiome) return undefined;
        const coordinates = result.items[0].split(" ");
        return MCFunctionPositionFields.absolute(parseInt(coordinates[0], 10),
            parseInt(coordinates[1], 10), parseInt(coordinates[2], 10));
    }
}
