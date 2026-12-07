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
    const messages = [], forms = [], timers = [], replies = [];
    let receive, leave;
    const player = { id: 'student', typeId: 'minecraft:player', isValid: true,
        sendMessage: text => messages.push(text) };
    const receiver = fs.readFileSync(process.argv[2], 'utf8').replace(/^import .*;\r?\n/gm, '');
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
            assert.ok(replies.length, 'expected an intentional form response');
            return replies.shift();
        }
    }
    vm.runInContext(receiver, vm.createContext({
        console, ActionFormData: Form, FormCancelationReason: { UserBusy: 'busy' },
        system: { runTimeout(handler, ticks) { if (ticks !== 2400) timers.push(handler); },
            afterEvents: { scriptEventReceive: { subscribe(handler) { receive = handler; } } } },
        world: { afterEvents: { playerLeave: { subscribe(handler) { leave = handler; } } } },
    }));
    const deliver = line => {
        const [, id, data] = /^scriptevent (\S+) (.+)$/.exec(line);
        receive({ id, message: data, sourceEntity: player });
        return true;
    };
    const flush = async () => {
        while (timers.length) {
            timers.shift()();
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
    replies.push({ selection: 0 }, { selection: 0 });
    makeCode(author('항구로 변경', 'harbor'), deliver);
    await flush();
    assert.deepEqual(forms.at(-2), ['마을', ['항구로 변경', '끝내기']]);
    assert.deepEqual(forms.at(-1), ['항구', ['닫기']]);
    assert(messages.some(line => line.includes('SELECTED') && line.includes('항구로 변경')));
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
    const interrupted = makeCode(author('이동', 'square'), line => !line.includes(':part '));
    assert(interrupted.sent.at(-1).includes(':cancel '));
    assert(!interrupted.sent.some(line => line.includes(':commit ')));
    console.log('PASS: scoped blocks, scene transitions, updated snapshots, six-button limit, and native dialogue export.');
}

verify().catch(error => { console.error(error); process.exitCode = 1; });
