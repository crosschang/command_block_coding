const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const ts = require('typescript');

const source = require('../pxt.json').files
    .filter(file => file.endsWith('.ts') && file !== 'main.ts')
    .map(file => fs.readFileSync(file, 'utf8')).join('\n');
const nativeCommands = [];
const context = vm.createContext({
    player: { onChat() {}, say() {}, execute(line) { nativeCommands.push(line); return true; } },
    loops: { pause() {}, runInBackground() {} }
});
vm.runInContext(ts.transpileModule(source, {
    compilerOptions: { target: ts.ScriptTarget.ES5 }
}).outputText, context);

const { Command, FunctionFile, RuntimeBridge, MCFunctionAST: ast, MCFunctionCompiler: compiler,
    MCFunctionValidator: validator, MCFunctionOrderedPreview: ordered } = context;
const name = 'completion_probe:always_pass';
const cases = [
    ['gameTestCreate', [name], 'gametest create ' + name],
    ['gameTestCreate', [name, 3], 'gametest create ' + name + ' 3'],
    ['gameTestCreate', [name, 3, 4, 5], 'gametest create ' + name + ' 3 4 5'],
    ['gameTestRun', [name], 'gametest run ' + name],
    ['gameTestRun', [name, 0], 'gametest run ' + name + ' 0'],
    ['gameTestRunRepeated', [name, false, 2], 'gametest run ' + name + ' false 2'],
    ['gameTestRunRepeated', [name, true, 2, 1], 'gametest run ' + name + ' true 2 1'],
    ['gameTestRunSet', [Command.GameTestSetMode.Once], 'gametest runset'],
    ['gameTestRunSet', [Command.GameTestSetMode.Once, 'lesson'], 'gametest runset lesson'],
    ['gameTestRunSet', [Command.GameTestSetMode.UntilFailure, 'lesson', 0], 'gametest runsetuntilfail lesson 0'],
    ['gameTestRunPlaced', [Command.GameTestNearbyTarget.ThisTest], 'gametest runthis'],
    ['gameTestRunPlaced', [Command.GameTestNearbyTarget.Nearby], 'gametest runthese'],
    ['gameTestPosition', [], 'gametest pos'],
    ['gameTestManage', [Command.GameTestManageAction.StopAll], 'gametest stopall'],
    ['gameTestManage', [Command.GameTestManageAction.ClearAll], 'gametest clearall'],
    ['scriptDiagnostics', [ast.ScriptCaptureAction.Start], 'script diagnostics startcapture'],
    ['scriptDiagnostics', [ast.ScriptCaptureAction.Stop], 'script diagnostics stopcapture'],
    ['scriptDebuggerConnect', [], 'script debugger connect'],
    ['scriptDebuggerConnect', ['127.0.0.1'], 'script debugger connect 127.0.0.1'],
    ['scriptDebuggerConnect', ['127.0.0.1', 19144], 'script debugger connect 127.0.0.1 19144'],
    ['scriptDebuggerListen', [1], 'script debugger listen 1'],
    ['scriptDebuggerListen', [65535], 'script debugger listen 65535'],
    ['scriptDebuggerClose', [], 'script debugger close'],
    ['scriptProfiler', [ast.ScriptCaptureAction.Start], 'script profiler start'],
    ['scriptProfiler', [ast.ScriptCaptureAction.Stop], 'script profiler stop']
];
const execute = Command.executeAudioCommand;
let command;
Command.executeAudioCommand = value => { command = value; };
for (const [name, args, expected] of cases) {
    Command[name](...args);
    assert.equal(validator.hasError(validator.validateCommand(command)), false, expected);
    assert.equal(compiler.compileCommand(command), expected);
}

const invalid = [
    ['gameTestCreate', [name, undefined, 4], 'GAMETEST_SIZE_ORDER'],
    ['gameTestCreate', [name, 3, -1], 'GAMETEST_SIZE'],
    ['gameTestRun', ['name\nsay invalid'], 'GAMETEST_NAME'],
    ['gameTestRun', [name, 1.5], 'GAMETEST_ROTATION'],
    ['gameTestRunRepeated', [name, undefined, 2], 'GAMETEST_REPEAT'],
    ['gameTestRunRepeated', [name, true, 0], 'GAMETEST_REPEAT'],
    ['gameTestRunSet', [Command.GameTestSetMode.Once, undefined, 0], 'GAMETEST_TAG'],
    ['scriptDiagnostics', [99], 'SCRIPT_CAPTURE_ACTION'],
    ['scriptDebuggerConnect', [undefined, 19144], 'SCRIPT_DEBUGGER_HOST'],
    ['scriptDebuggerConnect', [''], 'SCRIPT_DEBUGGER_HOST'],
    ['scriptDebuggerConnect', ['127.0.0.1\nsay invalid'], 'SCRIPT_DEBUGGER_HOST'],
    ['scriptDebuggerConnect', ['127.0.0.1', 19144.5], 'SCRIPT_DEBUGGER_PORT'],
    ['scriptDebuggerListen', [], 'SCRIPT_DEBUGGER_PORT'],
    ['scriptDebuggerListen', [0], 'SCRIPT_DEBUGGER_PORT'],
    ['scriptDebuggerListen', [65536], 'SCRIPT_DEBUGGER_PORT'],
    ['scriptProfiler', [99], 'SCRIPT_PROFILER_ACTION']
];
for (const [name, args, code] of invalid) {
    Command[name](...args);
    assert.ok(validator.validateCommand(command).some(issue =>
        issue.code === code && issue.level === validator.ValidationLevel.Error), code);
}

Command.executeAudioCommand = execute;
RuntimeBridge.select(RuntimeBridge.Transport.Original);
Command.gameTestRun(name);
assert.ok(nativeCommands.includes('gametest run ' + name));
const submit = ordered.submit;
let compiled = [];
ordered.isEnabled = () => true;
ordered.submit = (id, plan) => {
    assert.equal(id, 'gametest_probe');
    compiled = Array.from(plan, line => compiler.compileCommand(line));
};
FunctionFile.define('gametest_probe', () => {
    Command.gameTestRunRepeated(name, true, 2, 0);
    Command.scriptDiagnostics(ast.ScriptCaptureAction.Stop);
    Command.scriptDebuggerListen(19144);
    Command.scriptDebuggerClose();
    Command.scriptProfiler(ast.ScriptCaptureAction.Start);
    Command.scriptProfiler(ast.ScriptCaptureAction.Stop);
});
assert.equal(FunctionFile.runPreview('gametest_probe'), true);
assert.deepEqual(compiled, [
    'gametest run ' + name + ' true 2 0',
    'script diagnostics stopcapture',
    'script debugger listen 19144',
    'script debugger close',
    'script profiler start',
    'script profiler stop'
]);

ordered.submit = submit;
const messages = [];
context.MCFunctionPreview.previewSay = message => messages.push(message);
const countBeforeReject = nativeCommands.length;
assert.equal(FunctionFile.runPreview('gametest_probe'), true);
assert.match(messages.at(-1), /PREVIEW_GAME_CHAT_REQUIRED/);
assert.equal(nativeCommands.length, countBeforeReject);

console.log('PASS GameTest and Script serialization, argument validation and function capture.');
