// Run with TypeScript available and pass the local preview receiver's main.js.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const ts = require('typescript');

const root = path.resolve(__dirname, '../..');
const config = require('../../pxt.json');
const files = config.files.filter(file => file.endsWith('.ts') && file !== 'main.ts');
const program = ts.createProgram([...files.map(file => path.join(root, file)),
    path.join(__dirname, 'chunk_preview_api.d.ts')], {
    target: ts.ScriptTarget.ES5, module: ts.ModuleKind.None, outFile: 'test.js',
});
assert.deepEqual(ts.getPreEmitDiagnostics(program).map(issue =>
    ts.flattenDiagnosticMessageText(issue.messageText, '\n')), []);
let extension;
program.emit(undefined, (_file, data) => { extension = data; });

function author(label, destination, ending = '') {
    return `
DialogueC.file("village", "1.20.80", function () {
    DialogueC.scene("village", ResourceText.plain("마을"), ResourceText.plain("안내"), function () {
        DialogueC.button(ResourceText.plain(${JSON.stringify(label)}), function () {
            DialogueC.nextScene(${JSON.stringify(destination)});
        });
        DialogueC.button(ResourceText.plain("끝내기"), function () {});
    });
});
DialogueC.file("destinations", "1.20.80", function () {
    DialogueC.scene("square", ResourceText.plain("광장"), ResourceText.plain("광장입니다"), function () {
        DialogueC.button(ResourceText.plain("돌아가기"), function () { DialogueC.nextScene("village"); });
    });
    DialogueC.scene("harbor", ResourceText.plain("항구"), ResourceText.plain("항구입니다"), function () {});
});
${ending}
ResourceFiles.previewLiveDialogue("village");`;
}

function makeCode(code, deliver = () => true) {
    const sent = [], messages = [];
    const context = vm.createContext({
        console, Math, loops: { forever() {}, pause() {}, runInBackground() {} },
        player: { onChat() {}, say: line => messages.push(line), execute(line) {
            if (line.startsWith('scriptevent ')) {
                sent.push(line);
                return deliver(line);
            }
            messages.push(line);
            return true;
        } },
    });
    vm.runInContext(extension, context);
    vm.runInContext(code, context);
    return { sent, messages, context };
}

async function verify() {
    const messages = [], forms = [], timers = [], replies = [], commands = [], timingLogs = [];
    const formContents = [];
    let receive, leave, score = 0;
    const player = { id: 'student', typeId: 'minecraft:player', isValid: true, commandPermissionLevel: 1,
        runCommand(line) {
            commands.push(line);
            if (line === 'scoreboard players add qa9test qa9_btn044 1') score++;
            return { successCount: line === 'say zero' ? 0 : 1 };
        },
        sendMessage: text => messages.push(text) };
    const script = file => fs.readFileSync(file, 'utf8')
        .replace(/^import .*;\r?\n/gm, '').replace(/^export function /gm, 'function ');
    const receiver = script(process.argv[2]);
    const localizerPath = path.join(path.dirname(process.argv[2]), 'localization.js');
    const localizer = script(fs.existsSync(localizerPath) ? localizerPath :
        path.join(root, '../ProjectSrc/CBXLiveDialogue/localization.js'));
    const executor = vm.createContext({
        system: { run() {}, afterEvents: { scriptEventReceive: { subscribe() {} } } },
        previewWeatherRevision: () => 0, recordPreviewWeather() {},
    });
    vm.runInContext(localizer, executor);
    vm.runInContext(script(process.argv[3] ||
        path.join(root, '../ProjectSrc/CBXExecuteBridge/execution.js')), executor);
    class Form {
        title(value) {
            assert(value.startsWith("§r§r§r"));
            this.heading = value.slice("§r§r§r".length);
            return this;
        }
        body(value) { this.text = value; return this; }
        button(value) { (this.buttons ??= []).push(value); return this; }
        async show(target) {
            assert.equal(target, player);
            forms.push([this.heading, this.buttons]);
            formContents.push(this.text);
            assert.ok(replies.length, 'expected an intentional form response');
            return replies.shift();
        }
    }
    const dialogue = vm.createContext({
        console: { warn: line => timingLogs.push(line) },
        ActionFormData: Form, FormCancelationReason: { UserBusy: 'busy' },
        CommandPermissionLevel: { GameDirectors: 1 },
        system: { currentTick: 0,
            runTimeout(handler, ticks) { if (ticks !== 2400) timers.push([handler, ticks]); },
            afterEvents: { scriptEventReceive: { subscribe(handler) { receive = handler; } } } },
        world: { afterEvents: { playerLeave: { subscribe(handler) { leave = handler; } } } },
    });
    vm.runInContext(localizer, dialogue);
    vm.runInContext(receiver, dialogue);
    const npc = { isValid: true, typeId: 'minecraft:npc', nameTag: '이름표',
        getComponent(type) {
            assert.equal(type, 'minecraft:npc');
            return { name: '마을 안내원' };
        } };
    const seenTargets = [];
    let linkedTargets = [npc];
    dialogue.registerDialoguePreview('qa', executor.runDialogueButtonCommands, (caller, target, scope, useTargets) => {
        assert.equal(caller, player);
        assert.equal(scope, '');
        seenTargets.push(target);
        if (target === '@e[tag=guide]') return useTargets(linkedTargets);
        assert.equal(target, '@s');
        return useTargets([player]);
    });
    const deliver = line => {
        const [, id, data] = /^scriptevent (\S+) (.+)$/.exec(line);
        dialogue.system.currentTick++;
        receive({ id, message: data, sourceEntity: player });
        return true;
    };
    const flush = async () => {
        while (timers.length) {
            const [handler, ticks] = timers.shift();
            dialogue.system.currentTick += ticks;
            handler();
            await new Promise(resolve => setImmediate(resolve));
        }
    };
    replies.push({ canceled: true, cancelationReason: 'busy' }, { selection: 0 },
        { selection: 0 }, { selection: 1 });
    const first = makeCode(author('광장으로', 'square'), deliver);
    await flush();
    assert.deepEqual(forms.map(([name]) => name), ['마을', '마을', '광장', '마을']);
    assert(!forms.some(([name]) => name === '항구'));
    const exported = JSON.parse(first.context.ResourceFiles.text('dialogue/village.json'));
    const native = exported['minecraft:npc_dialogue'].scenes[0].buttons[0].commands;
    assert.deepEqual(native, ['/dialogue open @s @initiator square']);

    const linkedDialogue = author('광장으로', 'square').replace('ResourceFiles.previewLiveDialogue("village");', `
        const npcTarget = MCFunctionFields.targetSelector(MCFunctionFields.allEntities(
            MCFunctionFields.addTagFilter("guide", false, MCFunctionFields.noSelectorCondition())));
        const recipient = MCFunctionFields.targetSelector(MCFunctionFields.self(MCFunctionFields.noSelectorCondition()));
        Command.dialogue(npcTarget, Command.dialogueActionOpen(recipient, "village"));
    `);
    replies.push({ selection: 0 }, { canceled: true });
    makeCode(linkedDialogue, deliver);
    await flush();
    assert.deepEqual(seenTargets.splice(0), ['@e[tag=guide]', '@s']);
    assert.deepEqual(forms.slice(-2).map(([title]) => title), ['§0§r마을 안내원', '§0§r마을 안내원']);
    assert.equal(formContents.at(-2), '§l마을§r\n\n안내');
    assert.equal(formContents.at(-1), '§l광장§r\n\n광장입니다');
    npc.getComponent = () => { throw new Error('unsupported component'); };
    replies.push({ canceled: true });
    makeCode(linkedDialogue, deliver);
    await flush();
    assert.equal(forms.at(-1)[0], '§0§r이름표');
    npc.nameTag = '   ';
    replies.push({ canceled: true });
    makeCode(linkedDialogue, deliver);
    await flush();
    assert.equal(forms.at(-1)[0], '§0§rminecraft:\nnpc');
    npc.typeId = 'school:quest_guide';
    replies.push({ canceled: true });
    makeCode(linkedDialogue, deliver);
    await flush();
    assert.equal(forms.at(-1)[0], '§0§rschool:\nquest_g…');
    assert.equal(timingLogs.length, 0);
    receive({ id: 'cbxlivedialogue:timing', message: 'on', sourceEntity: player });
    npc.nameTag = '마을 안내원 테스트 긴 이름';
    replies.push({ canceled: true, cancelationReason: 'busy' }, { selection: 0 }, { canceled: true });
    makeCode(linkedDialogue, deliver);
    await flush();
    assert.deepEqual(forms.slice(-3).map(([title]) => title), Array(3).fill('§0§r마을 안내원\n테스트 긴…'));
    assert.equal(npc.nameTag, '마을 안내원 테스트 긴 이름');
    const [, begin, commit, ready, show] = /begin=(\d+) commit=(\d+) ready=(\d+) show=(\d+)/.exec(timingLogs[0]);
    assert(+begin < +commit);
    assert(+commit <= +ready);
    assert.equal(+show - +ready, 30);
    assert(timingLogs.some(line => line.includes('result=UserBusy attempt=1')));
    assert(timingLogs.some(line => line.includes('scene=village attempt=2')));
    receive({ id: 'cbxlivedialogue:timing', message: 'off', sourceEntity: player });
    npc.nameTag = 'Forest Welcome Guide for Visitors';
    replies.push({ canceled: true });
    makeCode(linkedDialogue, deliver);
    await flush();
    assert.equal(forms.at(-1)[0], '§0§rForest\nWelcome…');
    assert(!messages.at(-2).includes('begin='));
    linkedTargets = [npc, { ...npc }];
    const linkedCount = forms.length;
    makeCode(linkedDialogue, deliver);
    await flush();
    assert.equal(forms.length, linkedCount);
    assert(messages.some(line => line.endsWith('NPC_TARGET_REQUIRES_ONE_ENTITY')));
    player.commandPermissionLevel = 0;
    makeCode(linkedDialogue, deliver);
    await flush();
    assert.equal(forms.length, linkedCount);
    assert(messages.some(line => line.endsWith('DIALOGUE_PERMISSION_REQUIRED')));
    player.commandPermissionLevel = 1;
    const nativeOpen = makeCode(linkedDialogue.replace('Command.dialogue(npcTarget,',
        'RuntimeBridge.select(RuntimeBridge.Transport.Original);\nCommand.dialogue(npcTarget,')
        .replace('dialogueActionOpen(recipient, "village")', 'dialogueActionOpen(recipient, "installed")'));
    assert(nativeOpen.messages.includes('dialogue open @e[tag=guide] @s installed'));

    replies.push({ selection: 0 }, { selection: 0 });
    makeCode(author('항구로 변경', 'harbor'), deliver);
    await flush();
    assert.deepEqual(forms.at(-2), ['마을', ['항구로 변경', '끝내기']]);
    assert.deepEqual(forms.at(-1), ['항구', ['닫기']]);
    assert(messages.some(line => line.includes('SELECTED') && line.includes('항구로 변경')));
    const withCommands = lines => author('명령', 'harbor').replace('DialogueC.nextScene("harbor");',
        lines.map(line => 'DialogueOne.command(' + JSON.stringify(line) + ');').join('\n') +
        'DialogueC.nextScene("harbor");');
    replies.push({ selection: 0 }, { selection: 0 });
    makeCode(withCommands(['scoreboard players add qa9test qa9_btn044 1', 'say done']), deliver);
    await flush();
    assert.deepEqual(commands.splice(0), ['scoreboard players add qa9test qa9_btn044 1', 'say done']);
    assert.equal(score, 1);
    assert.equal(forms.at(-1)[0], '항구');
    replies.push({ selection: 0 });
    makeCode(withCommands(['say before', 'say zero', 'say after']), deliver);
    await flush();
    assert.deepEqual(commands.splice(0), ['say before', 'say zero']);
    assert.equal(forms.at(-1)[0], '마을');
    assert(messages.some(line => line.includes('BUTTON_COMMAND_FAILED') && line.includes('step=2 ZERO_RESULT')));
    assert.equal(executor.runDialogueButtonCommands(player, ['say before', 'execute as @s run reload']).step, 2);
    assert.equal(commands.length, 0);
    const choices = count => `DialogueC.file("choices", "1.20.80", function () {
        DialogueC.scene("choices", ResourceText.plain("선택지"), ResourceText.plain("고르세요"), function () {
            ${Array.from({ length: count }, (_, index) =>
                `DialogueC.button(ResourceText.plain("선택 ${index + 1}"), function () {});`).join('\n')}
        });
    });
    ResourceFiles.previewLiveDialogue("choices");`;
    replies.push({ selection: 5 });
    const six = makeCode(choices(6), deliver);
    await flush();
    assert.deepEqual(forms.at(-1)[1], Array.from({ length: 6 }, (_, index) => `선택 ${index + 1}`));
    assert(messages.some(line => line.includes("SELECTED") && line.includes("6 · 선택 6")));
    const sixExported = JSON.parse(six.context.ResourceFiles.text("dialogue/choices.json"));
    assert.equal(sixExported["minecraft:npc_dialogue"].scenes[0].buttons.length, 6);
    const seven = makeCode(choices(7), deliver);
    assert.equal(seven.sent.length, 0);
    assert.equal(seven.context.ResourceFiles.outputs().length, 0);
    assert(seven.messages.some(line => line.includes("최대 6개")));
    const shown = forms.length;
    seven.context.MCFunctionResourceProject.validate = () => [];
    seven.context.ResourceFiles.previewLiveDialogue("choices");
    await flush();
    assert.equal(forms.length, shown);
    assert(messages.some(line => line.includes("REJECTED") && line.includes("BUTTON_LIMIT choices")));
    for (const [locale, title, button, fallback] of [
        ['ko_KR', 'CBX 팝업 시험', '확인', '[번역 없음: lesson.name]'],
        ['en_US', 'CBX Popup Test', 'OK', '[Missing translation: lesson.name]'],
        ['ja_JP', 'CBX ポップアップテスト', '確認', '[翻訳なし: lesson.name]'],
    ]) {
        player.clientSystemInfo = { locale };
        replies.push({ canceled: true });
        deliver('scriptevent cbxlivedialogue:probe run');
        await flush();
        assert.deepEqual(forms.at(-1), [title, [button]]);
        const render = dialogue.prepareText({ rawtext: [{ translate: 'lesson.name' }] }, () => undefined);
        assert.equal(render(player), fallback);
    }
    delete player.clientSystemInfo;
    leave({ playerId: player.id });

    const missing = makeCode(author('이동', 'unknown'));
    assert.equal(missing.sent.length, 0);
    assert(missing.messages.some(line => line.includes('마을') || line.includes('village')));
    const wrongContext = makeCode(author('이동', 'square', 'DialogueC.nextScene("square");'));
    assert.equal(wrongContext.sent.length, 0);
    assert(wrongContext.messages.some(line => line.includes('DIALOGUE_NEXT_SCENE_CONTEXT')));
    const duplicate = makeCode(author('이동', 'square').replace(
        'DialogueC.nextScene("square");', 'DialogueC.nextScene("square"); DialogueC.nextScene("harbor");'));
    assert.equal(duplicate.sent.length, 0);
    assert(duplicate.messages.some(line => line.includes('DIALOGUE_NEXT_SCENE_DUPLICATE')));
    const administration = makeCode(author('운영', 'square').replace(
        'DialogueC.nextScene("square");', 'DialogueOne.command("kick @initiator Session ended");'));
    assert.equal(administration.sent.length, 0);
    assert(administration.messages.some(line => line.includes('PREVIEW_EXPORT_ONLY')));
    const administrationExport = JSON.parse(administration.context.ResourceFiles.text('dialogue/village.json'));
    assert.deepEqual(administrationExport['minecraft:npc_dialogue'].scenes[0].buttons[0].commands,
        ['/kick @initiator Session ended']);

    const interrupted = makeCode(author('이동', 'square'), line => !line.includes(':part '));
    assert(interrupted.sent.at(-1).includes(':cancel '));
    assert(!interrupted.sent.some(line => line.includes(':commit ')));
    console.log('PASS: linked NPC names and type IDs, preview permissions, scene transitions, six-button limit, and native dialogue export.');
}

verify().catch(error => { console.error(error); process.exitCode = 1; });
