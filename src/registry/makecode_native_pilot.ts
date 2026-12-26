// Adapter between the native numeric selectors and existing CBX command inputs.
namespace MCFunctionMakeCodeNativePilot {
    export function resolve(kind: string, value: number): string {
        let id = lookup(kind, value);
        if (id) return id;

        let details = kind + " " + value;
        let reason = pendingReason(kind, value);
        if (reason === "legacy_dye") {
            FunctionFile.reportStructureError(
                "NATIVE_ID_UNMAPPED_LEGACY_DYE",
                MCFunctionNotice.text(
                    "Education에서 기본 구형 염료 상수가 지급되지 않았습니다: " + details + ". 신형 RED_DYE, GREEN_DYE, YELLOW_DYE 또는 Registry ID를 사용하세요.",
                    "The legacy dye selection did not give an item in Education: " + details + ". Use RED_DYE, GREEN_DYE, YELLOW_DYE or a Registry ID.",
                    "Education で旧式の染料選択はアイテムを付与できませんでした: " + details + "。新しい染料またはレジストリ ID を使用してください。"
                )
            );
        } else if (reason === "chalkboard") {
            FunctionFile.reportStructureError(
                "NATIVE_ID_UNMAPPED_CHALKBOARD",
                MCFunctionNotice.text(
                    "교육용 칠판은 확인한 Education SETBLOCK 대상 목록에 없습니다. 다른 명령의 매핑도 미확인입니다: " + details + ".",
                    "Education chalkboards were not present in the checked SETBLOCK block list; other command mappings are unverified: " + details + ".",
                    "確認した Education の SETBLOCK 一覧に黒板はありません。他のコマンドの対応も未確認です: " + details + "。"
                )
            );
        } else {
            FunctionFile.reportStructureError(
                "NATIVE_ID_UNMAPPED",
                MCFunctionNotice.text(
                    "MakeCode에 등록되지 않은 값: " + details + ". Registry 또는 직접 입력 ID 블록을 사용하세요.",
                    "Unmapped MakeCode value: " + details + ". Use a Registry or direct ID block.",
                    "MakeCode の未登録値: " + details + "。レジストリまたは直接入力 ID ブロックを使用してください。"
                )
            );
        }
        // Nonempty invalid token; never omit an optional ID or substitute air/default.
        return "[CBX_NATIVE_ID_UNMAPPED " + details + "]";
    }

    // Item sockets are historically strings. The private, invalid-ID token
    // preserves the exact numeric selection across those sockets without a
    // global side table or a public API/type change. Only the GIVE adapter
    // converts it to real AST id + data. Other commands reject it safely.
    export function itemSelectionToken(value: number): string {
        return "[CBX_NATIVE_ITEM " + value + "]";
    }

    export function blockItemSelectionToken(value: number): string {
        return "[CBX_NATIVE_BLOCK_ITEM " + value + "]";
    }

    export function resolveItem(value: number): string {
        // The two native pickers share the inventory catalog. Item-domain
        // values always win. Only block values with separate GIVE evidence
        // may fall back; never assume that every placeable block is an item.
        let id = lookup("item", value);
        if (id) {
            if (lookupGiveData(value) != undefined) return itemSelectionToken(value);
            return id;
        }
        if (!pendingReason("item", value)) {
            let blockId = lookupBlockGiveId(value);
            if (blockId) {
                if (lookupBlockGiveData(value) != undefined) return blockItemSelectionToken(value);
                return blockId;
            }
        }
        return resolve("item", value);
    }

    function rejectBlockItem(id: string): string {
        FunctionFile.reportStructureError(
            "BLOCK_ITEM_UNMAPPED",
            MCFunctionNotice.text(
                "지급용 아이템 매핑을 확인할 수 없는 블록: " + id + ". 지급 가능한 아이템 Registry 또는 직접 입력 ID를 사용하세요.",
                "No supported inventory item mapping for block: " + id + ". Use an item Registry or direct item ID that can be given.",
                "アイテムへの変換が確認できないブロック: " + id + "。付与可能なアイテムのレジストリまたは直接入力 ID を使ってください。"
            )
        );
        // A nonempty invalid ID prevents accidental omission by optional item sockets.
        return "[CBX_BLOCK_ITEM_UNMAPPED " + id + "]";
    }

    // Both explicit block-to-item reporters use one command Registry policy.
    // The Bedrock ID intersection is a candidate, not an Education runtime guarantee.
    function resolvePlacedBlockIdAsItem(id: string): string {
        if (!id) return rejectBlockItem("");
        if (MCFunctionRegistryLookup.isCustomNamespace(id)) return id;
        let canonical = id.indexOf(":") < 0 ? "minecraft:" + id : id;
        if (isExcludedBlockItem(canonical)) return rejectBlockItem(canonical);
        let alias = lookupPlacedBlockItemAlias(canonical);
        if (alias) return alias;
        if (MCFunctionRegistryLookup.isKnownBlock(canonical) && MCFunctionRegistryLookup.isKnownItem(canonical)) return canonical;
        return rejectBlockItem(canonical);
    }

    // Resolve in the BLOCK domain, even if an item constant shares its number.
    export function resolveBlockAsItem(value: number): string {
        let id = lookup("block", value);
        if (!id) return rejectBlockItem("MakeCode block " + value);
        let verified = lookupBlockGiveId(value);
        if (verified) {
            if (lookupBlockGiveData(value) != undefined) return blockItemSelectionToken(value);
            return verified;
        }
        return resolvePlacedBlockIdAsItem(id);
    }

    export function resolveBlockValueAsItem(block: MCFunctionFields.BlockValue): string {
        if (!block) return rejectBlockItem("");
        if (block.nativeMakeCodeValue != undefined) return resolveBlockAsItem(block.nativeMakeCodeValue);
        // An origin-less block-state predicate cannot be converted to item data.
        if (block.nativeState) return rejectBlockItem(block.blockId);
        return resolvePlacedBlockIdAsItem(block.blockId);
    }

    export function makeGiveStack(
        itemId: string, amount?: number, data?: number,
        components?: MCFunctionAST.ItemCommandComponents
    ): MCFunctionAST.ItemStack {
        let value = lookupItemSelection(itemId);
        let nativeData: number = undefined;
        if (value != undefined) {
            itemId = lookup("item", value);
            nativeData = lookupGiveData(value);
        } else {
            let blockValue = lookupBlockItemSelection(itemId);
            if (blockValue != undefined) {
                itemId = lookupBlockGiveId(blockValue);
                nativeData = lookupBlockGiveData(blockValue);
            }
        }
        let result = MCFunctionAST.createItemStack(itemId, amount, data != undefined ? data : nativeData);
        result.components = components;
        // Actual AST data is authoritative. Metadata is for conflict diagnostics.
        if (nativeData != undefined) result.nativeSelectionData = nativeData;
        return result;
    }
}
