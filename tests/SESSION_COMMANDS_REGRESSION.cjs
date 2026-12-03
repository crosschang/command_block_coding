/** Run from the repository root with TypeScript available to Node. */
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const ts = require('typescript');

const manifest = require('../pxt.json');
const source = manifest.files.filter(file => file.endsWith('.ts') && file !== 'main.ts')
    .map(file => fs.readFileSync(file, 'utf8')).join('\n');
const context = vm.createContext({});
vm.runInContext(ts.transpileModule(source, {
    compilerOptions: { target: ts.ScriptTarget.ES5 }
}).outputText, context);
const { Command, MCFunctionAST: ast, MCFunctionCompiler: compiler, MCFunctionValidator: validator,
    MCFunctionExecuteRun: run, MCFunctionFields: fields } = context;

let captured;
Command.executeAudioCommand = command => { captured = command; };

const event = ast.MobEvent;
const flag = ast.OptionalCommandFlag;
const player = fields.namedPlayerTarget('Alex Smith');
const payload = '{"message":"수업 시작"}';

const cases = [
    ['wsserver wss://example.invalid:443/session?lesson=one', 'wsServer',
        ['wss://example.invalid:443/session?lesson=one']],
    ['wsserver 127.0.0.1:19131', 'wsServer', ['127.0.0.1:19131']],
    ['resourceuri', 'resourceUri', []],
    ['resourceuri clear', 'resourceUriClear', []],
    ['resourceuri default', 'resourceUriDefault', []],
    ['resourceuri default', 'resourceUriDefault', ['']],
    ['resourceuri default https://example.invalid/lesson', 'resourceUriDefault',
        ['https://example.invalid/lesson']],
    ['resourceuri named "Lesson One"', 'resourceUriNamed', ['Lesson One']],
    ['resourceuri named "Lesson One"', 'resourceUriNamed', ['Lesson One', '']],
    ['resourceuri named "Lesson One" https://example.invalid/lesson', 'resourceUriNamed',
        ['Lesson One', 'https://example.invalid/lesson']],
    ['toggledownfall', 'toggleDownfall', []],
    ['mobevent minecraft:pillager_patrols_event', 'mobEvent', [event.PillagerPatrols]],
    ['mobevent minecraft:wandering_trader_event true', 'mobEvent', [event.WanderingTrader, flag.True]],
    ['mobevent minecraft:ender_dragon_event false', 'mobEvent', [event.EnderDragon, flag.False]],
    ['mobevent events_enabled', 'mobEvent', [event.All, flag.Omitted]],
    ['daylock', 'dayLock', []],
    ['daylock', 'dayLock', [flag.Omitted]],
    ['daylock true', 'dayLock', [flag.True]],
    ['daylock false', 'dayLock', [flag.False]],
    ['scriptevent lesson:start ' + payload, 'scriptEvent', ['lesson:start', payload]],
    ['me is ready to start', 'me', ['is ready to start']],
    ['kick "Alex Smith" Session ended', 'kick', [player, 'Session ended']],
    ['op "Alex Smith"', 'op', [player]],
    ['deop "Alex Smith"', 'deop', [player]]
];

function check(command, expected) {
    const issues = validator.validateCommand(command);
    assert.equal(validator.hasError(issues), false, JSON.stringify(issues));
    assert.equal(compiler.compileCommand(command), expected);
}

for (const [expected, block, args] of cases) {
    captured = undefined;
    Command[block](...args);
    check(captured, expected);
    if (run[block]) check(run[block](...args).command, expected);
}

const invalid = [
    ['WSSERVER_URI', 'wsServer', ['']],
    ['WSSERVER_URI', 'wsServer', ['wss://example.invalid\nlist']],
    ['WSSERVER_URI', 'wsServer', ['wss://example.invalid path']],
    ['RESOURCEURI_NAME', 'resourceUriNamed', ['']],
    ['RESOURCEURI_URI', 'resourceUriDefault', ['   ']],
    ['RESOURCEURI_URI', 'resourceUriNamed', ['Lesson', 'https://example.invalid\nlist']],
    ['MOBEVENT_EVENT', 'mobEvent', [99]],
    ['OPTIONAL_COMMAND_FLAG', 'mobEvent', [event.All, 99]],
    ['OPTIONAL_COMMAND_FLAG', 'dayLock', [99]],
    ['SCRIPTEVENT_ID', 'scriptEvent', ['start', 'ready']],
    ['SCRIPTEVENT_ID', 'scriptEvent', ['lesson::start', 'ready']],
    ['SCRIPTEVENT_ID', 'scriptEvent', ['minecraft:start', 'ready']],
    ['SCRIPTEVENT_MESSAGE', 'scriptEvent', ['lesson:start', '']],
    ['SCRIPTEVENT_MESSAGE', 'scriptEvent', ['lesson:start', 'x'.repeat(2049)]],
    ['ME_MESSAGE', 'me', ['ready\nstart']],
    ['KICK_REASON', 'kick', [player, '']],
    ['PLAYER_TARGET_MISSING', 'op', [undefined]],
    ['PLAYER_TARGET_USE_SELECTOR', 'deop', [fields.namedPlayerTarget('@a')]]
];

for (const [code, block, args] of invalid) {
    captured = undefined;
    Command[block](...args);
    const issues = validator.validateCommand(captured);
    assert.ok(validator.hasError(issues) && issues.some(issue => issue.code === code), code);
}

console.log('PASS: ' + cases.length + ' command cases and ' + invalid.length + ' invalid inputs.');
