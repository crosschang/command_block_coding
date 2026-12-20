/** Run from the repository root with TypeScript installed. */
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const ts = require('typescript');

const source = require('../pxt.json').files
    .filter(file => file.endsWith('.ts') && file !== 'main.ts')
    .map(file => fs.readFileSync(file, 'utf8')).join('\n');
const nativeCommands = [];
const context = vm.createContext({
    FORWARD: 10, BACK: 11, LEFT: 12, RIGHT: 13, UP: 14, DOWN: 15,
    player: { onChat() {}, say() {}, execute(line) { nativeCommands.push(line); return true; } },
    loops: { pause() {}, runInBackground() {} }
});
vm.runInContext(ts.transpileModule(source, {
    compilerOptions: { target: ts.ScriptTarget.ES5 }
}).outputText, context);

const { Command, FunctionFile, MCFunctionAST: ast, MCFunctionCompiler: compiler,
    MCFunctionValidator: validator, MCFunctionFields: fields, MCFunctionPositionFields: positions,
    MCFunctionItemLibrary: items,
    MCFunctionOrderedPreview: ordered, MCFunctionCBX12Bridge: bridge } = context;
const directEntry = Command.executeAudioCommand;
let captured;
Command.executeAudioCommand = command => { captured = command; };
const direction = ast.AgentDirection;
const wool = items.orangeWool();
const cases = [
    ['agentMove', [direction.Forward], 'move forward'],
    ['agentTurn', [ast.AgentTurn.Left], 'turn left'],
    ['agentTeleport', [positions.relative(0, 1, 0)], 'tp ~ ~1 ~'],
    ['agentInteract', [direction.Back], 'interact back'],
    ['agentAttack', [direction.Right], 'attack right'],
    ['agentDestroy', [direction.Up], 'destroy up'],
    ['agentPlace', [27, direction.Forward], 'place 27 forward'],
    ['agentTill', [direction.Back], 'till back'],
    ['agentCollect', [wool], 'collect minecraft:orange_wool'],
    ['agentCollect', [], 'collect all'],
    ['agentTransfer', [1, 2, 3], 'transfer 1 2 3'],
    ['agentSetItem', [26, wool, 1, 0], 'setitem 26 minecraft:orange_wool 1 0'],
    ['agentDrop', [2, 1, direction.Back], 'drop 2 1 back'],
    ['agentDropAll', [direction.Down], 'dropall down'],
    ['agentGetPosition', [], 'getposition'],
    ['agentDetect', [direction.Down], 'detect down'],
    ['agentDetectRedstone', [direction.Forward], 'detectredstone forward'],
    ['agentInspect', [direction.Down], 'inspect down'],
    ['agentInspectData', [direction.Down], 'inspectdata down'],
    ['agentGetItemCount', [1], 'getitemcount 1'],
    ['agentGetItemSpace', [1], 'getitemspace 1'],
    ['agentGetItemDetail', [1], 'getitemdetail 1'],
    ['agentCreate', [], 'create']
];
for (const [block, args, expected] of cases) {
    captured = undefined;
    Command[block](...args);
    assert.equal(validator.hasError(validator.validateCommand(captured)), false, block);
    assert.equal(compiler.compileCommand(captured), 'agent ' + expected, block);
}

const invalid = [
    ['agentMove', [99], 'AGENT_DIRECTION'],
    ['agentTurn', [99], 'AGENT_TURN'],
    ['agentTeleport', [undefined], 'AGENT_POSITION'],
    ['agentPlace', [28, direction.Forward], 'AGENT_SLOT'],
    ['agentGetItemDetail', [1.5], 'AGENT_SLOT'],
    ['agentTransfer', [1, 1, 0], 'AGENT_SLOT'],
    ['agentDrop', [1, 0, direction.Down], 'AGENT_COUNT'],
    ['agentCollect', [''], 'AGENT_ITEM'],
    ['agentSetItem', [1, undefined, 1, 0], 'AGENT_ITEM'],
    ['agentSetItem', [1, wool, 1, -1], 'AGENT_ITEM_DATA']
];
for (const [block, args, expected] of invalid) {
    Command[block](...args);
    assert.ok(validator.validateCommand(captured).some(issue =>
        issue.level === validator.ValidationLevel.Error && issue.code === expected), block);
}

const noConditions = fields.noSelectorCondition();
const agentName = fields.addTextCondition(fields.SelectorTextConditionType.Name,
    'Alex.Agent', undefined, noConditions);
assert.equal(compiler.compileSelector(fields.ownAgent(noConditions).selector), '@c');
assert.equal(compiler.compileSelector(fields.allAgents(agentName).selector), '@v[name=Alex.Agent]');
const agentType = fields.addEntityTypeCondition(fields.entity('minecraft:agent'), undefined, noConditions);
for (const agentSelector of [fields.ownAgent, fields.allAgents]) {
    assert.ok(validator.validateSelector(agentSelector(agentType).selector)
        .some(issue => issue.code === 'SELECTOR_AGENT_TYPE'));
}
assert.ok(validator.validatePlayerReference(fields.targetSelector(fields.ownAgent(noConditions)).target)
    .some(issue => issue.code === 'PLAYER_TARGET_SELECTOR_CONTEXT'));

Command.executeAudioCommand = directEntry;
bridge.isEnabled = () => true;
bridge.execute = () => assert.fail('Agent commands should use the verified native MakeCode route.');
Command.agentTurn(ast.AgentTurn.Right);
assert.deepEqual(nativeCommands.filter(line => line.startsWith('agent ')), ['agent turn right']);

let orderedLines;
ordered.isEnabled = () => true;
ordered.submit = (name, plan) => {
    assert.equal(name, 'agent_probe');
    orderedLines = Array.from(plan, line => compiler.compileCommand(line));
};
FunctionFile.define('agent_probe', () => {
    Command.agentTurn(ast.AgentTurn.Left);
    Command.agentMove(direction.Forward);
});
assert.deepEqual(nativeCommands.filter(line => line.startsWith('agent ')), ['agent turn right']);
assert.equal(FunctionFile.runPreview('agent_probe'), true);
assert.deepEqual(orderedLines, ['agent turn left', 'agent move forward']);

const blockFile = fs.readFileSync('src/blocks/agent_blocks.ts', 'utf8');
const definitions = Array.from(blockFile.matchAll(/blockId=(command_agent_\w+)([^\n]*)/g));
assert.equal(new Set(definitions.map(match => match[1])).size, 25);
assert.equal(definitions.length, 25);
assert.equal(definitions.filter(match => !match[2].includes('blockHidden=true')).length, 13);
console.log('PASS Agent command serialization, validation, selector blocks, native routing and function capture.');
