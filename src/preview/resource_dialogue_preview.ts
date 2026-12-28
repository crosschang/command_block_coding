/** Sends a snapshot of reachable Dialogue scenes to the classroom preview pack. */
namespace MCFunctionResourceDialoguePreview {
    const eventPrefix = "cbxlivedialogue:";
    const chunkSize = 96;
    const maxChunks = 256;
    const hex = "0123456789abcdef";
    let session = "";
    let sequence = 0;
    let sending = false;
    let previewLocale = "ko_KR";

    function checkLocale(locale: string): boolean {
        if (MCFunctionResourceValidator.localeValid(locale)) return true;
        MCFunctionPreview.previewSay(MCFunctionNotice.text(
            "언어 코드는 en_US 또는 ko_KR 형식으로 입력하세요.",
            "Enter a language code such as en_US or ko_KR.",
            "en_US または ko_KR の形式で言語コードを入力してください。"));
        return false;
    }

    export function setLocale(locale: string): void {
        if (MCFunctionResourceProject.allowDialoguePreview() && checkLocale(locale)) previewLocale = locale;
    }

    export function getLocale(): string {
        return previewLocale;
    }

    function snapshot(start: string, locale: string, open?: MCFunctionAST.DialogueCommand): string {
        const docs = MCFunctionResourceProject.dialogueDocuments();
        const sceneTags: string[] = [];
        const scenes: MCFunctionResource.DialogueScene[] = [];
        for (let i = 0; i < docs.length; i++) {
            for (let j = 0; j < docs[i].scenes.length; j++) {
                sceneTags.push(docs[i].scenes[j].sceneTag);
                scenes.push(docs[i].scenes[j]);
            }
        }
        if (sceneTags.indexOf(start) < 0) return "";
        const reachable = [start];
        const translationKeys: string[] = [];
        function previewText(value: MCFunctionResource.TextValue): string {
            if (value && value.parts) {
                for (let i = 0; i < value.parts.length; i++) {
                    const part = value.parts[i];
                    if (part.kind === MCFunctionResource.TextPartKind.Translate &&
                        translationKeys.indexOf(part.value) < 0) translationKeys.push(part.value);
                }
            }
            return MCFunctionResourceCodec.text(value);
        }
        const quote = MCFunctionResourceCodec.quote;
        let data = "{\"start\":" + quote(start) + ",\"locale\":" + quote(locale);
        if (open) {
            data += ",\"open\":{\"npc\":" + quote(MCFunctionCompiler.compilePlayerTarget(open.npc)) +
                ",\"player\":" + quote(MCFunctionCompiler.compilePlayerTarget(open.player)) + "}";
        }
        data += ",\"scenes\":[";
        for (let i = 0; i < reachable.length; i++) {
            const scene = scenes[sceneTags.indexOf(reachable[i])];
            if (!scene) return "";
            if (i > 0) data += ",";
            data += "{\"id\":" + quote(scene.sceneTag) + ",\"title\":" + previewText(scene.npcName) +
                ",\"body\":" + previewText(scene.text) + ",\"buttons\":[";
            for (let j = 0; j < scene.buttons.length; j++) {
                const button = scene.buttons[j];
                if (j > 0) data += ",";
                data += "{\"label\":" + previewText(button.name);
                if (button.commands.length > 0) {
                    const commands: string[] = [];
                    for (let k = 0; k < button.commands.length; k++) {
                        if (MCFunctionRuntime.rejectRestrictedPreview(button.commands[k])) return undefined;
                        const line = MCFunctionCompiler.compileCommand(button.commands[k]);
                        const binding = MCFunctionCompiler.dialogueInitiatorBinding(button.commands[k], line);
                        if (binding) {
                            const positions: string[] = [];
                            for (let n = 0; n < binding.positions.length; n++)
                                positions.push("" + binding.positions[n]);
                            commands.push("{\"kind\":\"initiator-v1\",\"line\":" + quote(binding.line) +
                                ",\"positions\":[" + positions.join(",") + "]}");
                        } else commands.push(quote(line));
                    }
                    data += ",\"commands\":[" + commands.join(",") + "]";
                }
                if (button.nextScene !== undefined) {
                    if (reachable.indexOf(button.nextScene) < 0) reachable.push(button.nextScene);
                    data += ",\"next\":" + quote(button.nextScene);
                }
                data += "}";
            }
            data += "]}";
        }
        data += "],\"entries\":[";
        const languages = MCFunctionResourceProject.languageDocuments();
        let first = true;
        for (let i = 0; i < languages.length; i++) {
            const language = languages[i];
            if (language.locale !== locale && language.locale !== "en_US") continue;
            for (let j = 0; j < language.entries.length; j++) {
                const entry = language.entries[j];
                if (translationKeys.indexOf(entry.key) < 0) continue;
                if (!first) data += ",";
                data += "[" + quote(language.locale) + "," + quote(entry.key) + "," + quote(entry.value) + "]";
                first = false;
            }
        }
        return data + "]}";
    }

    export function tryOpen(command: MCFunctionAST.CommandNode): boolean {
        if (command.kind !== MCFunctionAST.CommandKind.Dialogue) return false;
        const dialogue = <MCFunctionAST.DialogueCommand>command;
        if (dialogue.action !== MCFunctionAST.DialogueAction.Open || !dialogue.sceneName) return false;
        if (FunctionFile.isRunningPreviewFunction()) return false;
        const documents = MCFunctionResourceProject.dialogueDocuments();
        for (let i = 0; i < documents.length; i++) {
            const scenes = documents[i].scenes;
            for (let j = 0; j < scenes.length; j++) {
                if (scenes[j].sceneTag !== dialogue.sceneName) continue;
                show(dialogue.sceneName, previewLocale, dialogue);
                return true;
            }
        }
        return false;
    }

    export function show(start: string, locale: string, open?: MCFunctionAST.DialogueCommand): void {
        if (!MCFunctionResourceProject.allowDialoguePreview() || !checkLocale(locale)) return;
        if (sending) {
            MCFunctionPreview.previewSay(MCFunctionNotice.text(
                "대화 데이터를 보내는 중입니다.",
                "Sending dialogue data.",
                "ダイアログデータを送信しています。"));
            return;
        }
        const issues = MCFunctionResourceProject.validate();
        for (let i = 0; i < issues.length; i++) {
            if (issues[i].level !== MCFunctionValidator.ValidationLevel.Error) continue;
            MCFunctionPreview.previewSay(issues[i].message);
            return;
        }
        const data = snapshot(start, locale, open);
        if (data === undefined) return;
        if (!data) {
            MCFunctionPreview.previewSay(MCFunctionNotice.text(
                "시작 장면을 찾을 수 없습니다. ",
                "Start scene not found: ",
                "開始シーンが見つかりません: ") + start);
            return;
        }
        const encodedLength = data.length * 4;
        const count = Math.ceil(encodedLength / chunkSize);
        if (count > maxChunks) {
            MCFunctionPreview.previewSay(MCFunctionNotice.text(
                "대화가 너무 깁니다. 미리보기 시작 장면의 범위를 줄이세요.",
                "The dialogue is too long. Reduce the range of scenes in the preview.",
                "ダイアログが長すぎます。プレビューするシーンの範囲を狭めてください。"));
            return;
        }
        let hash = 0;
        let encoded = "";
        for (let i = 0; i < data.length; i++) {
            const code = data.charCodeAt(i);
            hash = (hash * 31 + code) % 2147483647;
            encoded += hex.charAt(Math.floor(code / 4096)) + hex.charAt(Math.floor(code / 256) % 16) +
                hex.charAt(Math.floor(code / 16) % 16) + hex.charAt(code % 16);
        }
        if (!session) session = "r" + Math.floor(Math.random() * 1000000000);
        sequence++;
        const id = session + "_" + sequence;
        sending = true;
        try {
            sendSnapshot(id, encoded, count, hash);
        } finally {
            sending = false;
        }
    }

    function sendSnapshot(id: string, encoded: string, count: number, hash: number): void {
        const event = "scriptevent " + eventPrefix;
        if (!player.execute(event + "begin " + id + " " + count + " " + encoded.length + " " + hash)) {
            MCFunctionPreview.previewSay(MCFunctionNotice.text(
                "대화 시험 팩으로 보내기 요청을 시작하지 못했습니다.",
                "Could not start sending dialogue data to the preview pack.",
                "プレビューパックへのダイアログ送信を開始できませんでした。"));
            return;
        }
        for (let i = 0; i < count; i++) {
            if (!player.execute(event + "part " + id + " " + i + " " + encoded.substr(i * chunkSize, chunkSize))) {
                player.execute(event + "cancel " + id);
                MCFunctionPreview.previewSay(MCFunctionNotice.text(
                    "대화 데이터 전송이 중단됐습니다.",
                    "The dialogue transfer was interrupted.",
                    "ダイアログのデータ転送が中断されました。"));
                return;
            }
        }
        if (!player.execute(event + "commit " + id)) {
            player.execute(event + "cancel " + id);
            MCFunctionPreview.previewSay(MCFunctionNotice.text(
                "대화 데이터 전송 완료를 확인하지 못했습니다.",
                "Could not confirm that the dialogue transfer finished.",
                "ダイアログのデータ転送完了を確認できませんでした。"));
        }
    }
}

namespace ResourceFiles {
    /** Opens a preview of the authored dialogue scene using the configured language unless a language is specified. */
    //% group="Preview" weight=100
    //% blockId=mcresource_dialogue_live_preview
    //% block="Preview dialogue from scene $sceneTag || language $locale"
    //% sceneTag.shadow="text" sceneTag.defl="intro"
    //% locale.shadow="mcresource_dialogue_locale" locale.defl=ResourceFiles.DialogueLanguage.Korean
    //% expandableArgumentMode="enabled"
    export function previewLiveDialogue(sceneTag: string, locale?: string): void {
        MCFunctionResourceDialoguePreview.show(sceneTag,
            locale === undefined ? MCFunctionResourceDialoguePreview.getLocale() : locale);
    }

    /** Sets the default language for live dialogue previews and authored DIALOGUE OPEN commands. An explicit preview language overrides it for that preview only. */
    //% group="Preview" weight=98
    //% blockId=mcresource_dialogue_preview_language
    //% block="set dialogue preview language $locale"
    //% locale.shadow="mcresource_dialogue_locale" locale.defl=ResourceFiles.DialogueLanguage.Korean
    export function setPreviewLanguage(locale: string): void {
        MCFunctionResourceDialoguePreview.setLocale(locale);
    }
}
