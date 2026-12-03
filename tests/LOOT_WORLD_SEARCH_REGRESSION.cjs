/** Run from the repository root with TypeScript available to Node. */
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const ts = require('typescript');

const manifest = JSON.parse(fs.readFileSync('pxt.json', 'utf8'));
const sources = manifest.files.filter(file => file.endsWith('.ts') && file !== 'main.ts');
const input = sources.map(file => fs.readFileSync(file, 'utf8')).join('\n');
const js = ts.transpileModule(input, { compilerOptions: { target: ts.ScriptTarget.ES5 } }).outputText;
const submitted = [];
const captured = [];
const context = vm.createContext({ player: {
    execute(line) {
        submitted.push(line);
        return true;
    }
} });
vm.runInContext(js, context);
const { Command, MCFunctionAST: ast, MCFunctionCompiler: compiler, MCFunctionValidator: validator,
    MCFunctionExecuteRun: run, MCFunctionBlocks: adapter, MCFunctionPositionFields: positions,
    MCFunctionFields: fields } = context;
context.CommandKind = ast.CommandKind;
context.RuntimeBridge.initializePreview = () => {};
context.MCFunctionRuntime.resolve = () => context.MCFunctionRuntime.Route.MakeCode;
context.MCFunctionTagListDirect.tryDisplay = () => false;
context.MCFunctionPreview.tryHandleQuery = () => ({ handled: false });
context.MCFunctionPreview.observeCommand = () => {};
context.FunctionFile.allowCommandExecution = () => true;
context.FunctionFile.capturePreviewAction = () => false;

function check(expected, statement, reporter) {
    statement();
    assert.equal(submitted.pop(), expected);
    const command = reporter().command;
    assert.equal(validator.hasError(validator.validateCommand(command)), false);
    assert.equal(compiler.compileCommand(command), expected);
}

const player = new fields.TargetValue(ast.createNamedPlayerTarget('Alex Smith'));
const entity = new fields.TargetValue(ast.createSelectorPlayerTarget(ast.createSelector(ast.SelectorBase.AllEntities)));
const position = positions.absolute(9, 64, -7);
const minePosition = positions.relative(0, -1, 0);
const destinations = [
    [Command.lootGive(player), 'give "Alex Smith"'],
    [Command.lootInsert(position), 'insert 9 64 -7'],
    [Command.lootSpawn(position), 'spawn 9 64 -7'],
    [Command.lootReplaceBlock(position, 2, Command.lootCountNone()), 'replace block 9 64 -7 slot.container 2'],
    [Command.lootReplaceBlock(position, 2, Command.lootCount(0)), 'replace block 9 64 -7 slot.container 2 0'],
    [Command.lootReplaceEntity(entity, ast.SlotLocation.Hotbar, 2), 'replace entity @e slot.hotbar 2'],
    [Command.lootReplaceEntity(entity, ast.SlotLocation.Hotbar, 2, Command.lootCount(3)), 'replace entity @e slot.hotbar 2 3']
];
const tools = [
    [undefined, ''], [Command.lootToolNone(), ''],
    [Command.lootHeldTool(Command.LootHandChoice.MainHand), ' mainhand'],
    [Command.lootHeldTool(Command.LootHandChoice.OffHand), ' offhand'],
    [Command.lootItemTool('minecraft:iron_pickaxe'), ' minecraft:iron_pickaxe']
];
for (const [tool, suffix] of tools) {
    const sources = [
        [Command.lootKill(entity, tool), 'kill @e'],
        [Command.lootTable('chests/abandoned_mineshaft', tool), 'loot "chests/abandoned_mineshaft"'],
        [Command.lootMine(minePosition, tool), 'mine ~ ~-1 ~']
    ];
    for (const [destination, prefix] of destinations) {
        for (const [source, body] of sources) {
            check('loot ' + prefix + ' ' + body + suffix,
                () => Command.loot(destination, source), () => run.loot(destination, source));
        }
    }
}

const x = Command.spreadCoordinateRelative(0);
const z = Command.spreadCoordinateAbsolute(-2.5);
for (const [height, suffix] of [[undefined, ''], [Command.spreadHeightNone(), ''],
    [Command.spreadCoordinateAbsolute(0), ' 0'], [Command.spreadCoordinateRelative(4), ' ~4']]) {
    check('spreadplayers ~ -2.5 0 10.5 @e' + suffix,
        () => Command.spreadPlayers(x, z, 0, 10.5, entity, height),
        () => run.spreadPlayers(x, z, 0, 10.5, entity, height));
}

check('locate biome minecraft:plains', () => Command.locateBiome('minecraft:plains'),
    () => run.locateBiome('minecraft:plains'));
for (const [option, suffix] of [[undefined, ''], [Command.locateNewChunksNone(), ''],
    [Command.locateNewChunks(fields.BooleanLiteral.False), ' false'],
    [Command.locateNewChunks(fields.BooleanLiteral.True), ' true']]) {
    check('locate structure minecraft:village' + suffix,
        () => Command.locateStructure('minecraft:village', option),
        () => run.locateStructure('minecraft:village', option));
}

const mine = Command.lootMine(minePosition);
const invalid = [
    [adapter.createLootCommand(undefined, mine), 'LOOT_DESTINATION_REQUIRED'],
    [adapter.createLootCommand(Command.lootGive(player), undefined), 'LOOT_SOURCE_REQUIRED'],
    [adapter.createLootCommand(Command.lootReplaceBlock(position, -1), mine), 'LOOT_SLOT_ID'],
    [adapter.createLootCommand(Command.lootReplaceBlock(position, 0, Command.lootCount(-1)), mine), 'LOOT_SLOT_COUNT'],
    [adapter.createLootCommand(Command.lootReplaceEntity(entity, 99, 0), mine), 'LOOT_EQUIPMENT_SLOT'],
    [adapter.createLootCommand(Command.lootSpawn(position), Command.lootTable('bad\nline')), 'LOOT_TABLE_INVALID'],
    [adapter.createLootCommand(Command.lootSpawn(position),
        Command.lootMine(minePosition, Command.lootItemTool('two words'))), 'ITEM_ID_INVALID'],
    [adapter.createSpreadPlayersCommand(Command.spreadHeightNone(), z, 0, 10, entity), 'SPREADPLAYERS_CENTER'],
    [adapter.createSpreadPlayersCommand(x, z, -1, 10, entity), 'SPREADPLAYERS_MINIMUM_DISTANCE'],
    [adapter.createSpreadPlayersCommand(x, z, 0, Infinity, entity), 'SPREADPLAYERS_MAX_RANGE'],
    [adapter.createSpreadPlayersCommand(x, z, 0, 10, entity,
        Command.spreadCoordinateAbsolute(NaN)), 'SPREADPLAYERS_MAX_HEIGHT'],
    [adapter.createLocateCommand(ast.LocateKind.Biome, 'plains again'), 'LOCATE_ID'],
    [adapter.createLocateCommand(ast.LocateKind.Biome, '@s'), 'LOCATE_ID'],
    [adapter.createLocateCommand(ast.LocateKind.Biome, 'minecraft:plains',
        Command.locateNewChunks(fields.BooleanLiteral.False)), 'LOCATE_NEW_CHUNKS']
];
for (const [command, errorCode] of invalid) {
    const issues = validator.validateCommand(command);
    assert.ok(validator.hasError(issues) && issues.some(issue => issue.code === errorCode), errorCode);
}

const nested = adapter.createExecuteCommand([{ kind: ast.ExecuteClauseKind.As, target: entity.target }],
    run.loot(destinations[4][0], mine).command);
assert.equal(validator.hasError(validator.validateCommand(nested)), false);
assert.equal(compiler.compileCommand(nested), 'execute as @e run loot replace block 9 64 -7 slot.container 2 0 mine ~ ~-1 ~');

context.FunctionFile.capturePreviewAction = (issues, action, command) => {
    assert.equal(validator.hasError(issues), false);
    captured.push(command.kind);
    return true;
};
Command.loot(destinations[4][0], mine);
Command.spreadPlayers(x, z, 0, 10.5, entity);
Command.locateBiome('minecraft:plains');
assert.deepEqual(captured, [ast.CommandKind.Loot, ast.CommandKind.SpreadPlayers, ast.CommandKind.Locate]);
assert.equal(submitted.length, 0);
console.log('PASS: 114 statement/RUN command combinations, 14 validation cases, nested EXECUTE and FunctionFile capture.');
