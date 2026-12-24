// This adapter intentionally does not change existing ID or AST types.
namespace MCFunctionMakeCodeNativePilot {
    export function resolve(kind: string, value: number): string {
        let id = lookup(kind, value);
        if (id) return id;

        let details = kind + " " + value;
        FunctionFile.reportStructureError(
            "NATIVE_ID_UNMAPPED",
            MCFunctionNotice.text(
                "MakeCode 시험판에 등록되지 않은 값: " + details + ". Registry 또는 직접 입력 ID 블록을 사용하세요.",
                "Unmapped MakeCode pilot value: " + details + ". Use a Registry or direct ID block.",
                "MakeCode 試験版の未登録値: " + details + "。レジストリまたは直接入力 ID ブロックを使用してください。"
            )
        );
        // Never omit an optional ID or silently substitute air/default. The
        // nonempty invalid token is rejected by existing ID validators.
        return "[CBX_NATIVE_ID_UNMAPPED " + details + "]";
    }
}
