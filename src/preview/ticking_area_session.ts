/** Preview-only history of acknowledged TICKINGAREA settings.
 * Never a live list, world count, or proof of current existence.
 * No changes to canonical commands, receiver events, or behavior pack.
 */
namespace MCFunctionTickingAreaSession {
    interface Entry {
        dimension: MCFunctionAST.ExecuteDimension;
        name: string;
        preload: string;
        requestId: string;
        stale: boolean;
    }
    interface Context {
        leaf: MCFunctionAST.CommandNode;
        single: boolean;
        dimension: MCFunctionAST.ExecuteDimension;
    }
    const entries: Entry[] = [];
    const MAX_ENTRIES = 64;
    const DISPLAY_LIMIT = 12;

    function context(node: MCFunctionAST.CommandNode): Context {
        const result: Context = {leaf: node, single: true, dimension: undefined};
        let depth = 0;
        while (result.leaf && result.leaf.kind == MCFunctionAST.CommandKind.Execute) {
            const execute = <MCFunctionAST.ExecuteCommand>result.leaf;
            result.leaf = execute.run;
            depth++;
            if (depth > 1) result.single = false;
            if (depth > 16) {
                result.leaf = undefined;
                return result;
            }
            for (let i = 0; i < execute.clauses.length; i++) {
                const clause = execute.clauses[i];
                switch (clause.kind) {
                    case MCFunctionAST.ExecuteClauseKind.In:
                        result.dimension = clause.dimension;
                        break;
                    case MCFunctionAST.ExecuteClauseKind.At:
                        // AT resets the dimension to the selected entity's dimension.
                        result.dimension = undefined;
                        if (!clause.target || MCFunctionCompiler.compilePlayerTarget(clause.target) != "@s")
                            result.single = false;
                        break;
                    case MCFunctionAST.ExecuteClauseKind.As:
                        if (!clause.target || MCFunctionCompiler.compilePlayerTarget(clause.target) != "@s")
                            result.single = false;
                        break;
                    case MCFunctionAST.ExecuteClauseKind.IfEntity:
                    case MCFunctionAST.ExecuteClauseKind.UnlessEntity:
                    case MCFunctionAST.ExecuteClauseKind.IfBlock:
                    case MCFunctionAST.ExecuteClauseKind.UnlessBlock:
                    case MCFunctionAST.ExecuteClauseKind.IfBlocks:
                    case MCFunctionAST.ExecuteClauseKind.UnlessBlocks:
                    case MCFunctionAST.ExecuteClauseKind.IfScoreMatches:
                    case MCFunctionAST.ExecuteClauseKind.UnlessScoreMatches:
                    case MCFunctionAST.ExecuteClauseKind.IfScoreCompare:
                    case MCFunctionAST.ExecuteClauseKind.UnlessScoreCompare:
                    case MCFunctionAST.ExecuteClauseKind.Positioned:
                    case MCFunctionAST.ExecuteClauseKind.Rotated:
                    case MCFunctionAST.ExecuteClauseKind.Align:
                    case MCFunctionAST.ExecuteClauseKind.Anchored:
                    case MCFunctionAST.ExecuteClauseKind.FacingPosition:
                        break;
                    default:
                        // Entity-dependent clauses may fork or change context.
                        result.single = false;
                        break;
                }
            }
        }
        return result;
    }

    function knownDimension(dimension: MCFunctionAST.ExecuteDimension): boolean {
        return dimension === MCFunctionAST.ExecuteDimension.Overworld ||
            dimension === MCFunctionAST.ExecuteDimension.Nether ||
            dimension === MCFunctionAST.ExecuteDimension.TheEnd;
    }

    function dimensionName(dimension: MCFunctionAST.ExecuteDimension): string {
        if (dimension === MCFunctionAST.ExecuteDimension.Overworld) return "overworld";
        if (dimension === MCFunctionAST.ExecuteDimension.Nether) return "nether";
        return "the_end";
    }

    function absolute(position: MCFunctionAST.Position): boolean {
        return !!position && position.x.mode === MCFunctionAST.CoordinateMode.Absolute &&
            position.y.mode === MCFunctionAST.CoordinateMode.Absolute &&
            position.z.mode === MCFunctionAST.CoordinateMode.Absolute;
    }

    function namedReference(area: MCFunctionAST.TickingAreaCommand): string {
        if (area.action === MCFunctionAST.TickingAreaAction.Add) return area.name || "";
        return area.reference && !area.reference.position ? area.reference.name || "" : "";
    }

    function isQuery(area: MCFunctionAST.TickingAreaCommand): boolean {
        return area.action === MCFunctionAST.TickingAreaAction.List ||
            (area.action === MCFunctionAST.TickingAreaAction.Preload && area.preload === undefined);
    }

    function invalidate(dimension?: MCFunctionAST.ExecuteDimension, name?: string): void {
        for (let i = 0; i < entries.length; i++) {
            const entry = entries[i];
            if ((!knownDimension(dimension) || entry.dimension === dimension) &&
                (!name || entry.name.toLowerCase() === name.toLowerCase()))
                entry.stale = true;
        }
    }

    /** An attempted change without an individual verified success is only uncertainty.
     * Prepared opaque batches, raw and arbitrary function calls may change any area.
     */
    export function notePotentialChanges(nodes: MCFunctionAST.CommandNode[]): void {
        if (!nodes) {
            invalidate();
            return;
        }
        for (let i = 0; i < nodes.length; i++) {
            const ctx = context(nodes[i]);
            if (!ctx.leaf) {
                invalidate();
                continue;
            }
            const kind = ctx.leaf.kind;
            if (kind === MCFunctionAST.CommandKind.Raw || kind === MCFunctionAST.CommandKind.McFunction ||
                kind === MCFunctionAST.CommandKind.ScriptEvent || kind === MCFunctionAST.CommandKind.Dialogue ||
                kind === MCFunctionAST.CommandKind.Schedule) {
                invalidate();
                continue;
            }
            if (kind !== MCFunctionAST.CommandKind.TickingArea) continue;
            const area = <MCFunctionAST.TickingAreaCommand>ctx.leaf;
            if (isQuery(area)) continue;
            if (!ctx.single || !knownDimension(ctx.dimension)) invalidate();
            else invalidate(ctx.dimension, namedReference(area));
        }
    }

    function find(dimension: MCFunctionAST.ExecuteDimension, name: string): number {
        for (let i = 0; i < entries.length; i++)
            if (entries[i].dimension === dimension && entries[i].name === name) return i;
        return -1;
    }

    function record(ctx: Context, area: MCFunctionAST.TickingAreaCommand, id: string): void {
        const name = namedReference(area);
        if (!ctx.single || !knownDimension(ctx.dimension) || !name) return;
        if (area.action === MCFunctionAST.TickingAreaAction.Add) {
            if (!area.area || !absolute(area.area.origin) ||
                (area.area.kind === MCFunctionAST.AreaKind.Box && !absolute(area.area.end))) return;
        } else if (area.action !== MCFunctionAST.TickingAreaAction.Remove &&
            area.action !== MCFunctionAST.TickingAreaAction.Preload) return;
        const index = find(ctx.dimension, name);
        if (index >= 0) entries.removeAt(index);
        if (area.action === MCFunctionAST.TickingAreaAction.Remove) return;
        if (entries.length >= MAX_ENTRIES) entries.removeAt(0);
        entries.push({dimension: ctx.dimension, name: name,
            preload: area.preload === undefined ? "" : area.preload ? "true" : "false",
            requestId: id, stale: false});
    }

    function notice(text: string): void {
        MCFunctionPreview.previewSay("INFO [SESSION_KNOWN] TICKINGAREA " + text);
    }

    function limitation(): string {
        return MCFunctionNotice.text(
            " · 이번 실행의 마지막 성공 응답 기록(현재 월드 상태 아님)",
            " · Last acknowledged settings in this run (not current world state)",
            " · 今回の実行で最後に成功応答を確認した設定（現在のワールド状態ではありません）");
    }

    function unknown(): string {
        return MCFunctionNotice.text("확인된 기록 없음(실제 존재 여부 미확인)",
            "No acknowledged record (actual existence unknown)", "確認済み履歴なし（実際の存在は不明）");
    }

    function displayEntry(entry: Entry): void {
        const preload = entry.preload || MCFunctionNotice.text("알 수 없음", "unknown", "不明");
        notice(dimensionName(entry.dimension) + " / " + entry.name + " / preload=" + preload +
            (entry.stale ? MCFunctionNotice.text(" · 이후 변경 가능(불확실)", " · Subsequent change possible (uncertain)",
                " · その後の変更の可能性あり（不確実）") : "") +
            (MCFunctionOrderedPreview.isDiagnosticsEnabled() ? " · ACK " + entry.requestId : ""));
    }

    function display(ctx: Context, area: MCFunctionAST.TickingAreaCommand): void {
        const all = area.action === MCFunctionAST.TickingAreaAction.List && area.allDimensions === true;
        if (!ctx.single || (!all && !knownDimension(ctx.dimension))) {
            notice(MCFunctionNotice.text("단일 실행 차원을 확인할 수 없어 이 범위의 기록을 표시하지 않습니다.",
                "Single execution dimension not established; no scoped history shown.",
                "単一実行ディメンションを確認できないため、この範囲の履歴は表示しません。"));
            return;
        }
        if (area.action === MCFunctionAST.TickingAreaAction.Preload) {
            const name = namedReference(area);
            const index = name ? find(ctx.dimension, name) : -1;
            notice(dimensionName(ctx.dimension) + " / preload" + limitation());
            if (index < 0) notice(unknown());
            else displayEntry(entries[index]);
            return;
        }
        notice((all ? "all-dimensions" : dimensionName(ctx.dimension)) + limitation());
        let count = 0;
        for (let i = entries.length - 1; i >= 0; i--) {
            const entry = entries[i];
            if (!all && entry.dimension !== ctx.dimension) continue;
            if (count < DISPLAY_LIMIT) displayEntry(entry);
            count++;
        }
        if (count === 0) notice(unknown());
        if (count > DISPLAY_LIMIT)
            notice(MCFunctionNotice.text("최근 기록 일부만 표시합니다.", "Showing only recent records.", "最近の履歴の一部のみ表示します。"));
    }

    /** Called ONLY after the per-player nonce-bound waitReceipt has returned.
     * DONE for a single mutation is not proof of persistence; READBACK_UNAVAILABLE
     * for a typed query may show the history. A false condition's DONE stays silent.
     */
    export function acceptReceipt(route: string, node: MCFunctionAST.CommandNode, expectedId: string,
        actualId: string, status: MCFunctionOrderedPreview.AckStatus, trustedSingle: boolean): void {
        if (!trustedSingle || !expectedId || expectedId !== actualId ||
            (route !== "native_command" && route !== "query")) return;
        const ctx = context(node);
        if (!ctx.leaf || ctx.leaf.kind !== MCFunctionAST.CommandKind.TickingArea) return;
        const area = <MCFunctionAST.TickingAreaCommand>ctx.leaf;
        if (isQuery(area)) {
            if (status === MCFunctionOrderedPreview.AckStatus.ReadbackUnavailable) display(ctx, area);
        } else if (route === "native_command" && status === MCFunctionOrderedPreview.AckStatus.Done) {
            record(ctx, area, expectedId);
        }
    }
}
