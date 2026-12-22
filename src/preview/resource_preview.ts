/** Dialogue preview and installed NPC scene opening use distinct bridge events. */
namespace MCFunctionResourcePreview {
    const frameSize = 96;
    const maxFrames = 256;
    let sequence = 0;
    let sending = false;

    function snapshot(scene: MCFunctionResource.DialogueScene, locale: string): string {
        const quote = MCFunctionResourceCodec.quote;
        const text = MCFunctionResourceCodec.text;
        let buttons = "";
        for (let i = 0; i < scene.buttons.length; i++) {
            if (i > 0) buttons += ",";
            buttons += text(scene.buttons[i].name);
        }

        let entries = "";
        const languages = MCFunctionResourceProject.languageDocuments();
        for (let i = 0; i < languages.length; i++) {
            const language = languages[i];
            if (language.locale != locale && language.locale != "en_US") continue;
            for (let j = 0; j < language.entries.length; j++) {
                const entry = language.entries[j];
                if (entries.length > 0) entries += ",";
                entries += "[" + quote(language.locale) + "," + quote(entry.key) +
                    "," + quote(entry.value) + "]";
            }
        }
        return "{\"scene\":" + quote(scene.sceneTag) + ",\"locale\":" + quote(locale) +
            ",\"title\":" + text(scene.npcName) + ",\"body\":" + text(scene.text) +
            ",\"buttons\":[" + buttons + "],\"entries\":[" + entries + "]}";
    }

    function findScene(sceneTag: string): MCFunctionResource.DialogueScene {
        const documents = MCFunctionResourceProject.dialogueDocuments();
        for (let i = 0; i < documents.length; i++) {
            const scenes = documents[i].scenes;
            for (let j = 0; j < scenes.length; j++) {
                if (scenes[j].sceneTag == sceneTag) return scenes[j];
            }
        }
        return undefined;
    }

    function frame(event: string, message: string): boolean {
        return player.execute("scriptevent cbxresource:" + event + " " + message);
    }

    export function openNpcDialogue(sceneTag: string, locale: string): void {
        if (!FunctionFile.allowBridgeConfiguration()) return;
        if (!MCFunctionResourceValidator.sceneTagValid(sceneTag) ||
            !MCFunctionResourceValidator.localeValid(locale)) {
            MCFunctionPreview.previewSay(MCFunctionNotice.text(
                "ERROR [NPC_DIALOGUE_INPUT] 장면 ID와 언어 코드(예: ko_KR)를 확인하세요.",
                "ERROR [NPC_DIALOGUE_INPUT] Check the scene ID and language code (e.g. en_US).",
                "ERROR [NPC_DIALOGUE_INPUT] シーン ID と言語コード（例: ja_JP）を確認してください。"));
            return;
        }
        if (!player.execute("scriptevent cbxnpcconfig:open " + sceneTag + " " + locale)) {
            MCFunctionPreview.previewSay(MCFunctionNotice.text(
                "WARNING [NPC_DIALOGUE_SEND] CBX 행동팩과 대화 열기 요청을 확인하세요.",
                "WARNING [NPC_DIALOGUE_SEND] Check the CBX behavior pack and the dialogue request.",
                "WARNING [NPC_DIALOGUE_SEND] CBX ビヘイビアーパックとダイアログを開くリクエストを確認してください。"));
        }
    }

    export function show(sceneTag: string, locale: string): void {
        if (!FunctionFile.allowBridgeConfiguration()) return;
        if (sending) {
            MCFunctionPreview.previewSay(MCFunctionNotice.text(
                "WARNING [RESOURCE_PREVIEW_BUSY] 리소스를 이미 전송하고 있습니다.",
                "WARNING [RESOURCE_PREVIEW_BUSY] A resource transfer is already in progress.",
                "WARNING [RESOURCE_PREVIEW_BUSY] リソースを送信中です。"));
            return;
        }
        const issues = MCFunctionResourceProject.validate();
        for (let i = 0; i < issues.length; i++) {
            const issue = issues[i];
            if (issue.level == MCFunctionValidator.ValidationLevel.Error) {
                MCFunctionPreview.previewSay("ERROR [" + issue.code + MCFunctionNotice.text(
                    "] 리소스 검증 보고서에서 위치와 수정 방법을 확인하세요.",
                    "] See the resource validation report for the location and how to fix it.",
                    "] リソースの検証結果で場所と修正方法を確認してください。"));
                return;
            }
        }
        const scene = findScene(sceneTag);
        if (!scene || !MCFunctionResourceValidator.localeValid(locale)) {
            MCFunctionPreview.previewSay(MCFunctionNotice.text(
                "ERROR [RESOURCE_PREVIEW_INPUT] 장면 ID와 언어 코드(예: ko_KR)를 확인하세요.",
                "ERROR [RESOURCE_PREVIEW_INPUT] Check the scene ID and language code (e.g. en_US).",
                "ERROR [RESOURCE_PREVIEW_INPUT] シーン ID と言語コード（例: ja_JP）を確認してください。"));
            return;
        }
        const data = snapshot(scene, locale);
        const encoded = MCFunctionOrderedPreview.encodeUtf16(data);
        const count = Math.ceil(encoded.length / frameSize);
        if (count > maxFrames) {
            MCFunctionPreview.previewSay(MCFunctionNotice.text(
                "ERROR [RESOURCE_PREVIEW_SIZE] 장면과 번역 데이터가 미리보기 전송 한도를 넘습니다.",
                "ERROR [RESOURCE_PREVIEW_SIZE] Scene and translation data exceed the preview transfer limit.",
                "ERROR [RESOURCE_PREVIEW_SIZE] シーンと翻訳のデータがプレビューの転送上限を超えています。"));
            return;
        }
        sending = true;
        const id = "r" + Math.floor(Math.random() * 1000000000) + "_" + (++sequence);
        let sent = frame("begin", id + " " + count + " " + encoded.length + " " +
            MCFunctionOrderedPreview.chunkHash(data));
        for (let i = 0; i < count && sent; i++) {
            sent = frame("part", id + " " + i + " " + encoded.substr(i * frameSize, frameSize));
        }
        if (sent) sent = frame("commit", id);
        if (!sent) {
            frame("cancel", id);
            MCFunctionPreview.previewSay(MCFunctionNotice.text(
                "WARNING [RESOURCE_PREVIEW_SEND] 전송 결과를 확인하세요. 요청 ID ",
                "WARNING [RESOURCE_PREVIEW_SEND] Check the transfer result. Request ID: ",
                "WARNING [RESOURCE_PREVIEW_SEND] 送信結果を確認してください。リクエスト ID: ") + id);
        }
        sending = false;
    }
}
