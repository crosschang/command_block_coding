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
    MCFunctionExecuteRun: run, MCFunctionFields: fields, MCFunctionPositionFields: positions } = context;

let captured;
const executeAudioCommand = Command.executeAudioCommand;
Command.executeAudioCommand = command => { captured = command; };

const event = ast.MobEvent;
const flag = ast.OptionalCommandFlag;
const player = fields.namedPlayerTarget('Alex Smith');
const selfSelector = fields.self(fields.noSelectorCondition());
const self = fields.targetSelector(selfSelector);
const nearestPlayer = fields.targetSelector(fields.nearestPlayer(fields.noSelectorCondition()));
const operatorAction = Command.OperatorAction;
const noCondition = fields.noSelectorCondition();
const agentCondition = fields.addEntityTypeCondition(fields.entity('minecraft:agent'), undefined, noCondition);
const nearestAgent = fields.nearestEntity(agentCondition).selector;
assert.equal(compiler.compileSelector(fields.nearestEntity(noCondition).selector), '@n');
assert.equal(compiler.compileSelector(nearestAgent), '@n[type=minecraft:agent]');
assert.equal(validator.hasError(validator.validateSelector(nearestAgent)), false);
assert.ok(validator.validatePlayerReference(ast.createSelectorPlayerTarget(nearestAgent))
    .some(issue => issue.code === 'PLAYER_TARGET_SELECTOR_CONTEXT'));
const lock = ast.CodeBuilderLock;
const editor = ast.CodeBuilderEditor;
const language = ast.CodeBuilderLanguage;
const lesson = 'https://minecraft.makecode.com/';
const tutorial = 'github:example/course/intro';
const payload = '{"message":"수업 시작"}';

const cases = [
    ['remove @c', 'removeEntity', [fields.ownAgent(noCondition)]],
    ['remove @v', 'removeEntity', [fields.allAgents(noCondition)]],
    ['remove @e[type=minecraft:agent]', 'removeEntity', [fields.allEntities(agentCondition)]],
    ['weather rain 42', 'weatherSet', [Command.WeatherChoice.Rain, Command.weatherDuration(42)]],
    ['weather rain 600', 'weatherSet', [Command.WeatherChoice.Rain, Command.weatherDuration(600)]],
    ['weather rain', 'weatherSet', [Command.WeatherChoice.Rain]],
    ['inputpermission set @s camera enabled', 'inputPermissionSet',
        [selfSelector, Command.InputPermissionChoice.Camera, Command.InputStateChoice.Enabled]],
    ['takepicture @s', 'takePicture', [self]],
    ['takepicture ~ ~2 ~1 "Alex Smith"', 'takePicture',
        [player, Command.takePictureSourcePosition(positions.relative(0, 2, 1))]],
    ['takepicture @n[type=minecraft:tripod_camera] @p', 'takePicture',
        [nearestPlayer, Command.takePictureSourceCamera(Command.takePictureNearestCamera())]],
    ['takepicture @s', 'takePicturePlayer', [self]],
    ['takepicture ~ ~2 ~1 "Alex Smith"', 'takePictureAt', [positions.relative(0, 2, 1), player]],
    ['takepicture @n[type=minecraft:tripod_camera] @p', 'takePictureWithCamera',
        [Command.takePictureNearestCamera(), nearestPlayer]],
    ['permission set @s', 'permissionSet', [self]],
    ['permission set "Alex Smith" visitor', 'permissionSet', [player, ast.PermissionLevel.Visitor]],
    ['permission set @p member', 'permissionSet', [nearestPlayer, ast.PermissionLevel.Member]],
    ['permission set @p operator', 'permissionSet', [nearestPlayer, ast.PermissionLevel.Operator]],
    ['tell @s Hello!', 'tell', [selfSelector, 'Hello!']],
    ['tell @s Hello!', 'tell', [selfSelector, 'Hello!', ast.TellAlias.Tell]],
    ['msg @s 수업 시작', 'tell', [selfSelector, '수업 시작', ast.TellAlias.Msg]],
    ['w @s Hello again!', 'tell', [selfSelector, 'Hello again!', ast.TellAlias.W]],
    ['codebuilder reset @s', 'codeBuilderReset', [self]],
    ['codebuilder reset "Alex Smith"', 'codeBuilderReset', [player]],
    ['codebuilder navigate @s false ' + lesson + '#tutorial:' + tutorial, 'codeBuilderNavigate',
        [self, false, lesson + '#tutorial:' + tutorial]],
    ['codebuilder navigate @p true ' + lesson + '?lockedEditor=1&lang=ko#tutorial:blocks:' + tutorial,
        'codeBuilderNavigate', [nearestPlayer, true, lesson + '#tutorial:' + tutorial,
            lock.On, editor.Blocks, language.Korean]],
    ['codebuilder navigate @s true ' + lesson + '?lesson=first&lang=en#tutorial:py:' + tutorial,
        'codeBuilderNavigate', [self, true,
            lesson + '?lockedEditor=1&lesson=first&LANG=ko&lang=ja#tutorial:js:' + tutorial,
            lock.Off, editor.Python, language.English]],
    ['codebuilder navigate @s true ' + lesson + '?lockedEditor=1&lang=en#tutorial:ts:' + tutorial,
        'codeBuilderNavigate', [self, true, lesson + '?lockedEditor=1&lang=en#tutorial:ts:' + tutorial,
            lock.Preserve, editor.Preserve, language.Preserve]],
    ['codebuilder navigate @s true ' + lesson + '?lang=ko#tutorial:js:/tutorials/intro',
        'codeBuilderNavigate', [self, true, lesson + '?lang=ko#tutorial:/tutorials/intro',
            undefined, editor.JavaScript]],
    ['codebuilder navigate @s true ' + lesson + '#tutorial:' + tutorial,
        'codeBuilderNavigate', [self, true, lesson + '?lockedEditor=1#tutorial:' + tutorial, lock.Off]],
    ['wsserver wss://example.invalid:443/session?lesson=one', 'wsServer',
        ['wss://example.invalid:443/session?lesson=one']],
    ['wsserver 127.0.0.1:19131', 'wsServer', ['127.0.0.1:19131']],
    ['resourceuri clear', 'resourceUriClear', []],
    ['resourceuri default', 'resourceUriClearTarget', [Command.resourceUriTargetDefault()]],
    ['resourceuri default https://example.invalid/lesson', 'resourceUriDefault',
        ['https://example.invalid/lesson']],
    ['resourceuri named "Lesson One"', 'resourceUriClearTarget', [Command.resourceUriTargetNamed('Lesson One')]],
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
    ['op "Alex Smith"', 'setOperator', [player, operatorAction.Grant]],
    ['deop "Alex Smith"', 'setOperator', [player, operatorAction.Revoke]],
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

check(ast.createExecuteCommand([{ kind: ast.ExecuteClauseKind.As, target: self.target }],
    run.tell(selfSelector, 'Private reply', ast.TellAlias.W).command), 'execute as @s run w @s Private reply');

const invalid = [
    ['REMOVE_TARGET_REQUIRED', 'removeEntity', []],
    ['TESTFOR_KIND_INVALID', 'testFor', []],
    ['PLAYER_TARGET_MISSING', 'testFor', [Command.testForEntityCheck()]],
    ['TESTFORBLOCK_POSITION_REQUIRED', 'testFor', [Command.testForBlockCheck(undefined, fields.block('minecraft:stone'))]],
    ['TESTFORBLOCK_ID_INVALID', 'testFor', [Command.testForBlockCheck(positions.relative(0, 0, 0), fields.block('bad id'))]],
    ['AREA_POSITION_REQUIRED', 'testFor', [Command.testForBlocksCheck(positions.absolute(0, 64, 0))]],
    ['TESTFORBLOCKS_SCAN_INVALID', 'testFor', [Command.testForBlocksCheck(
        positions.absolute(0, 64, 0), positions.absolute(2, 64, 2), positions.absolute(10, 64, 0), 99)]],
    ['INPUTPERMISSION_STATE_INVALID', 'inputPermissionSet',
        [selfSelector, Command.InputPermissionChoice.Camera]],
    ['INPUTPERMISSION_TARGET_REQUIRED', 'inputPermissionQuery', [undefined, Command.InputPermissionChoice.Camera]],
    ['INPUTPERMISSION_TYPE_INVALID', 'inputPermissionQuery', [selfSelector, 99]],
    ['INPUTPERMISSION_STATE_INVALID', 'inputPermissionQuery', [selfSelector, Command.InputPermissionChoice.Camera, 99]],
    ['PACKSTACK_TYPE_INVALID', 'packStack', [99]],
    ['PACKSTACK_DETAILS_INVALID', 'packStack', [ast.PackStackType.Server, 99]],
    ['PLAYER_TARGET_MISSING', 'takePicture', []],
    ['TAKEPICTURE_POSITION', 'takePicture', [self, Command.takePictureSourcePosition()]],
    ['TAKEPICTURE_CAMERA', 'takePicture', [self, Command.takePictureSourceCamera()]],
    ['PLAYER_TARGET_MISSING', 'takePicturePlayer', []],
    ['TAKEPICTURE_POSITION', 'takePictureAt', [undefined, self]],
    ['TAKEPICTURE_CAMERA', 'takePictureWithCamera', [undefined, self]],
    ['PLAYER_TARGET_MISSING', 'permissionSet', [undefined, ast.PermissionLevel.Member]],
    ['PERMISSION_LEVEL', 'permissionSet', [self, 99]],
    ['TELL_ALIAS_INVALID', 'tell', [selfSelector, 'Hello!', 99]],
    ['PLAYER_TARGET_MISSING', 'codeBuilderReset', [undefined]],
    ['CODEBUILDER_URL', 'codeBuilderNavigate', [self, true, '']],
    ['CODEBUILDER_URL', 'codeBuilderNavigate', [self, true, lesson + '\ncodebuilder reset @a']],
    ['CODEBUILDER_URL', 'codeBuilderNavigate', [self, true, lesson + 'bad url']],
    ['CODEBUILDER_AUTO_OPEN', 'codeBuilderNavigate', [self, undefined, lesson]],
    ['CODEBUILDER_TUTORIAL_URL', 'codeBuilderNavigate', [self, true, lesson + '#editor', undefined, editor.Blocks]],
    ['CODEBUILDER_LOCK', 'codeBuilderNavigate', [self, true, lesson, 99]],
    ['CODEBUILDER_EDITOR', 'codeBuilderNavigate', [self, true, lesson + '#tutorial:' + tutorial, undefined, 99]],
    ['CODEBUILDER_LANGUAGE', 'codeBuilderNavigate', [self, true, lesson, undefined, undefined, 99]],
    ['WSSERVER_URI', 'wsServer', ['']],
    ['WSSERVER_URI', 'wsServer', ['wss://example.invalid\nlist']],
    ['WSSERVER_URI', 'wsServer', ['wss://example.invalid path']],
    ['RESOURCEURI_QUERY_UNSUPPORTED', 'resourceUri', []],
    ['RESOURCEURI_QUERY_UNSUPPORTED', 'resourceUriManage', [Command.ResourceUriManageAction.Show]],
    ['RESOURCEURI_URI', 'resourceUriDefault', []],
    ['RESOURCEURI_URI', 'resourceUriDefault', ['']],
    ['RESOURCEURI_URI', 'resourceUriNamed', ['Lesson One']],
    ['RESOURCEURI_URI', 'resourceUriNamed', ['Lesson One', '']],
    ['RESOURCEURI_URI', 'resourceUriConfigure', [Command.resourceUriTargetDefault()]],
    ['RESOURCEURI_URI', 'resourceUriConfigure', [Command.resourceUriTargetNamed('Lesson One'), '']],
    ['RESOURCEURI_NAME', 'resourceUriClearTarget', [Command.resourceUriTargetNamed('')]],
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
    ['OPERATOR_ACTION', 'setOperator', [player, 99]],
    ['PLAYER_TARGET_MISSING', 'op', [undefined]],
    ['PLAYER_TARGET_USE_SELECTOR', 'deop', [fields.namedPlayerTarget('@a')]]
];

for (const [code, block, args] of invalid) {
    captured = undefined;
    Command[block](...args);
    const issues = validator.validateCommand(captured);
    assert.ok(validator.hasError(issues) && issues.some(issue => issue.code === code), code);
    if (code.startsWith('RESOURCEURI_')) assert.equal(compiler.compileCommand(captured), '', block);
}

console.log('PASS: ' + cases.length + ' command cases and ' + invalid.length + ' invalid inputs.');

context.MCFunctionPreview.executeSummon = command => { captured = command; };
const zombie = fields.entity('minecraft:zombie');
const offset = positions.relative(0, 2, 1);
const origin = positions.relative(0, 0, 0);
const noOrientation = Command.summonNoOrientation();
const facing = Command.summonFacingEntityOption(fields.nearestPlayer(noCondition));
const rotation = Command.summonRotation(context.MCFunctionRotationFields.relative(90, 0));

const summonCases = [
    ['summon minecraft:zombie', [zombie], () => Command.summonSimple(zombie)],
    ['summon minecraft:zombie "경비병"', [zombie, '경비병'],
        () => Command.summonSimple(zombie, '경비병')],
    ['summon minecraft:zombie ~ ~2 ~1', [zombie, '', offset],
        () => Command.summonSimple(zombie, '', offset)],
    ['summon minecraft:zombie "경비병" ~ ~2 ~1', [zombie, '경비병', offset, noOrientation],
        () => Command.summonAdvanced(zombie, offset, noOrientation, '', '경비병')],
    ['summon minecraft:zombie ~ ~ ~ facing @p " " "경비병"', [zombie, '경비병', undefined, facing],
        () => Command.summonAdvanced(zombie, origin, facing, '', '경비병')],
    ['summon minecraft:zombie ~ ~2 ~1 facing @p', [zombie, '', offset, facing],
        () => Command.summonAdvanced(zombie, offset, facing)],
    ['summon minecraft:zombie ~ ~2 ~1 ~90 ~ minecraft:as_baby "경비병"',
        [zombie, '경비병', offset, rotation, 'minecraft:as_baby'],
        () => Command.summonAdvanced(zombie, offset, rotation, 'minecraft:as_baby', '경비병')]
];

for (const [expected, args, legacy] of summonCases) {
    captured = undefined;
    legacy();
    check(captured, expected);
    captured = undefined;
    Command.summon(...args);
    check(captured, expected);
}

Command.summon(zombie, '', offset, noOrientation, 'minecraft:as_baby');
assert.ok(validator.validateCommand(captured).some(issue => issue.code === 'SUMMON_ORIENTATION_REQUIRED_FOR_EVENT'));
console.log('PASS: ' + summonCases.length + ' matching SUMMON outputs and spawn-event validation.');

const blockStates = context.MCFunctionBlockStateFields;
const testForArea = [positions.absolute(0, 64, 0), positions.absolute(2, 64, 2), positions.absolute(10, 64, 0)];
const testForPosition = positions.relative(0, -1, 0);
const testForLog = fields.block('minecraft:oak_log');
const horizontalLog = blockStates.text('pillar_axis', 'x', blockStates.none());
const deferred = [
    ['testfor @p', 'testFor', [Command.testForEntityCheck(Command.testForNearestPlayer())]],
    ['testfor "Alex Smith"', 'testFor', [Command.testForEntityCheck(player)]],
    ['testfor @e[type=minecraft:agent]', 'testFor',
        [Command.testForEntityCheck(fields.targetSelector(fields.allEntities(agentCondition)))]],
    ['testforblock ~ ~-1 ~ minecraft:stone', 'testFor',
        [Command.testForBlockCheck(testForPosition, fields.block('minecraft:stone'), blockStates.none())]],
    ['testforblock ~ ~-1 ~ minecraft:oak_log ["pillar_axis"="x"]', 'testFor',
        [Command.testForBlockCheck(testForPosition, testForLog, horizontalLog)]],
    ['testforblocks 0 64 0 2 64 2 10 64 0', 'testFor', [Command.testForBlocksCheck(...testForArea)]],
    ['testforblocks 0 64 0 2 64 2 10 64 0 all', 'testFor',
        [Command.testForBlocksCheck(...testForArea, Command.TestForScanChoice.All)]],
    ['testforblocks 0 64 0 2 64 2 10 64 0 masked', 'testFor',
        [Command.testForBlocksCheck(...testForArea, Command.TestForScanChoice.Masked)]],
    ['weather query', 'weatherQuery', []],
    ['inputpermission query @s camera', 'inputPermissionQuery', [selfSelector, Command.InputPermissionChoice.Camera]],
    ['inputpermission query @s movement enabled', 'inputPermissionQuery',
        [selfSelector, Command.InputPermissionChoice.Movement, Command.InputStateChoice.Enabled]],
    ['inputpermission query @s movement disabled', 'inputPermissionQuery',
        [selfSelector, Command.InputPermissionChoice.Movement, Command.InputStateChoice.Disabled]],
    ['list', 'listPlayers', []],
    ['packstack server', 'packStack', [ast.PackStackType.Server]],
    ['packstack client', 'packStack', [ast.PackStackType.Client, ast.PackStackDetails.Default]],
    ['packstack server verbose', 'packStack', [ast.PackStackType.Server, ast.PackStackDetails.Verbose]],
    ['packstack client verbose exclude-vanilla', 'packStack',
        [ast.PackStackType.Client, ast.PackStackDetails.VerboseWithoutVanilla]]
];

const { FunctionFile, MCFunctionPreview: preview, MCFunctionRuntime: runtime, MCFunctionOrderedPreview: ordered } = context;
Command.executeAudioCommand = executeAudioCommand;
const notices = [];
preview.previewSay = message => notices.push(message);
FunctionFile.allowCommandExecution = () => true;
context.player = { execute(line) { assert.fail('Deferred query submitted to Minecraft: ' + line); } };

FunctionFile.capturePreviewAction = () => false;
for (const [code, block, args] of invalid.filter(([code]) => code.startsWith('RESOURCEURI_'))) {
    Command[block](...args);
    assert.ok(notices.pop().includes(code), block);
}

let activeNode;
FunctionFile.capturePreviewAction = (issues, replay, node) => {
    assert.equal(validator.hasError(issues), false, JSON.stringify(issues));
    activeNode = node;
    return true;
};
const entityDestination = Command.teleportDestinationTarget(fields.targetSelector(fields.nearestEntity(agentCondition)));
Command.teleportUnified(entityDestination, fields.BooleanLiteral.False);
check(activeNode, 'tp @s @n[type=minecraft:agent] false');
Command.teleportUnified(entityDestination, fields.BooleanLiteral.True);
check(activeNode, 'tp @s @n[type=minecraft:agent] true');
Command.teleportUnified(Command.teleportDestinationPosition(positions.absolute(10, 64, -20)),
    fields.BooleanLiteral.False);
check(activeNode, 'tp 10 64 -20 false');
check(ast.createTeleportSelfCommand(entityDestination.destination), 'tp @n[type=minecraft:agent]');

for (const [expected, block, args] of deferred) {
    activeNode = undefined;
    Command[block](...args);
    check(activeNode, expected);
    assert.equal(runtime.isBridgeDisplayQuery(activeNode), true);
}
assert.equal(notices.length, 0);

const nested = ast.createExecuteCommand([{ kind: ast.ExecuteClauseKind.As, target: self.target }], activeNode);
check(nested, 'execute as @s run packstack client verbose exclude-vanilla');
assert.equal(runtime.displayQueryLeaf(nested), activeNode);
assert.ok(ordered.prepareFunctionChunk([nested]).encoded.startsWith('0000003f'));

FunctionFile.capturePreviewAction = () => false;
assert.equal(context.MCFunctionCBX12Bridge.isEnabled(), false);
const firstRoutes = [];
context.MCFunctionCBX12Bridge.execute = node => firstRoutes.push(compiler.compileCommand(node));
context.MCFunctionExecutePreview.execute = () => assert.fail('First modern EXECUTE used the direct preview');
Command.execute(Command.executeIfEntity(Command.ExecutePolarity.If, self, Command.executeEnd()),
    new Command.ExecuteRunValue(ast.createSayCommand('FIRST_EXECUTE')));
assert.deepEqual(firstRoutes, ['execute if entity @s run say FIRST_EXECUTE']);
assert.equal(context.MCFunctionCBX12Bridge.isPlayerScoped(), true);
console.log('PASS: modern EXECUTE uses the player-scoped bridge on the first command.');

const listRequests = [];
context.TimeQuery = { GameTime: 1 };
context.gameplay = { timeQuery: () => 42 };
context.player.execute = line => { listRequests.push(line); return true; };
const noticesBeforeList = notices.length;
Command.listPlayers();
assert.equal(listRequests.length, 1);
assert.match(listRequests[0], /^scriptevent cbxq4:req cbxq442x\d+x\d{6}\|players_display\|0$/);
assert.equal(notices.length, noticesBeforeList, 'submission alone does not say the list was read');
context.player.execute = () => false;
Command.listPlayers();
assert.match(notices.at(-1), /LIST_QUERY_SEND_FAILED/);
const blockedList = { kind: ast.CommandKind.ListPlayers };
assert.equal(runtime.displayQueryLeaf(blockedList), blockedList);
assert.ok(ordered.prepareFunctionChunk([blockedList]).encoded.startsWith('0000003f'));
const querySubmits = [];
const submit = ordered.submit;
ordered.submit = (name, nodes) => querySubmits.push(nodes.map(compiler.compileCommand).join('\n'));
for (const [, block, args] of deferred.filter(([, block]) => block !== 'listPlayers'))
    Command[block](...args);
assert.deepEqual(querySubmits, deferred.filter(([, block]) => block !== 'listPlayers')
    .map(([expected]) => expected));
Command.timeQuery(Command.TimeQueryChoice.GameTime);
assert.match(notices.at(-1), /TIME QUERY gametime: 42 ticks/);
assert.equal(querySubmits.length, deferred.length - 1);
ordered.submit = submit;
context.RuntimeBridge.select(context.RuntimeBridge.Transport.Original);
context.player.execute = line => assert.fail('LIST requested with bridge disabled: ' + line);
Command.listPlayers();
assert.match(notices.at(-1), /QUERY_BRIDGE_UNAVAILABLE/);
console.log('PASS: standalone and ordered query blocks select the correct bridge protocol.');

const exportOnlyBlocks = ['permissionSet', 'setOperator', 'op', 'deop', 'kick'];
const exportOnlyCases = cases.filter(([, block]) => exportOnlyBlocks.includes(block));
const exportOnlyNodes = [];
FunctionFile.capturePreviewAction = (issues, _replay, node) => {
    assert.equal(validator.hasError(issues), false);
    exportOnlyNodes.push(node);
    return true;
};
for (const [expected, block, args] of exportOnlyCases) {
    Command[block](...args);
    assert.equal(compiler.compileCommand(exportOnlyNodes.at(-1)), expected);
}

FunctionFile.capturePreviewAction = () => false;
context.player.execute = line => assert.fail('Export-only command executed: ' + line);
context.MCFunctionCBX12Bridge.execute = () => assert.fail('Export-only command sent to the bridge');
for (const [, block, args] of exportOnlyCases) {
    Command[block](...args);
    assert.match(notices.pop(), /PREVIEW_EXPORT_ONLY/);
}
const restricted = exportOnlyNodes[0];
Command.execute(Command.executeEnd(), new Command.ExecuteRunValue(restricted));
assert.match(notices.pop(), /PREVIEW_EXPORT_ONLY/);
const restrictedExecute = ast.createExecuteCommand([], restricted);
assert.equal(ordered.prepareFunctionChunk([ast.createSayCommand('first'), restrictedExecute]), undefined);
ordered.submit('export_only', [ast.createSayCommand('first'), restricted]);
assert.match(notices.pop(), /PREVIEW_EXPORT_ONLY/);
console.log('PASS: administration blocks remain exportable and never send Preview commands.');

for (const raw of [
    'reload', '/RELOAD all', 'say before\rreload', 'execute positioned ~ ~ ~ run reload',
    'execute as @e[name="run test"] run execute if score run test matches 1 run minecraft:reload',
    'execute if block ~ ~ ~ stone ["some_key" = "run"] run reload',
    'execute @s ~ ~ ~ detect ~ ~-1 ~ stone 0 reload',
]) {
    const node = ast.createRawCommand(raw);
    assert.ok(validator.validateCommand(node).some(issue => issue.code === 'RAW_RELOAD_DISABLED'), raw);
    assert.equal(compiler.compileCommand(node), '', raw);
    Command.raw(raw);
    assert.match(notices.pop(), /RAW_RELOAD_DISABLED/);
}
const nestedReload = ast.createExecuteCommand([], ast.createRawCommand('reload'));
assert.equal(compiler.compileCommand(nestedReload), '');
for (const raw of [
    'permission set @s member', 'OP @s', 'say before\nexecute at @s run deop @s',
    'execute rotated as @s run kick @p Session ended',
]) {
    const node = ast.createRawCommand(raw);
    check(node, raw);
    assert.equal(runtime.previewRestriction(node), ast.RawCommandRestriction.ExportOnly, raw);
    assert.equal(ordered.prepareFunctionChunk([node]), undefined, raw);
    Command.raw(raw);
    assert.match(notices.pop(), /PREVIEW_EXPORT_ONLY/);
}
for (const raw of [
    'say reload', '# reload\nsay kick', 'execute positioned ~ ~ ~ run say run reload',
    'execute if score op test matches 1 run say kick', 'function lesson/reload',
    'tellraw @s {"rawtext":[{"text":"reload now"}]}',
]) {
    const node = ast.createRawCommand(raw);
    check(node, raw);
    assert.equal(runtime.previewRestriction(node), ast.RawCommandRestriction.None, raw);
}
console.log('PASS: RAW rejects reload for Preview and export and restricts administration commands only in Preview.');

const chatOnly = ast.RawCommandRestriction.GameChatOnly;
for (const [name, args] of [
    ['setMaxPlayers', [8]],
    ['wsServer', ['wss://example.invalid']],
    ['scriptDiagnostics', [ast.ScriptCaptureAction.Stop]],
    ['scriptDebuggerConnect', []],
    ['scriptDebuggerListen', [19144]],
    ['scriptDebuggerClose', []],
    ['scriptProfiler', [ast.ScriptCaptureAction.Stop]],
]) {
    Command[name](...args);
    assert.match(notices.pop(), /PREVIEW_GAME_CHAT_REQUIRED/);
}
for (const raw of [
    'setmaxplayers 8', '/CONNECT wss://example.invalid', 'minecraft:wsserver wss://example.invalid',
    'script debugger close',
    'execute as @s run execute at @s run script profiler stop',
    'execute @s ~ ~ ~ script diagnostics stopcapture',
    'op @p\nsay before\nexecute as @s run connect wss://example.invalid',
]) {
    const node = ast.createRawCommand(raw);
    check(node, raw);
    assert.equal(runtime.previewRestriction(node), chatOnly, raw);
    assert.equal(ordered.prepareFunctionChunk([node]), undefined, raw);
    Command.raw(raw);
    assert.match(notices.pop(), /PREVIEW_GAME_CHAT_REQUIRED/);
}
const chatOnlyExecute = ast.createExecuteCommand([], ast.createRawCommand('setmaxplayers 8'));
Command.execute(Command.executeEnd(), new Command.ExecuteRunValue(chatOnlyExecute));
assert.match(notices.pop(), /PREVIEW_GAME_CHAT_REQUIRED/);
ordered.submit('chat_only', [ast.createSayCommand('first'), chatOnlyExecute]);
assert.match(notices.pop(), /PREVIEW_GAME_CHAT_REQUIRED/);
assert.equal(ordered.prepareFunctionChunk([ast.createSayCommand('first'), chatOnlyExecute]), undefined);
assert.equal(compiler.compileCommand(ast.createRawCommand('script debugger close\nreload')), '');
for (const raw of ['say script', 'scriptevent example:connect test', '# wsserver\nsay connect',
    'execute if score script test matches 1 run say setmaxplayers']) {
    assert.equal(runtime.previewRestriction(ast.createRawCommand(raw)), ast.RawCommandRestriction.None, raw);
}
const resourceProject = context.MCFunctionResourceProject;
const dialogueDocuments = resourceProject.dialogueDocuments;
resourceProject.dialogueDocuments = () => [{
    scenes: [{
        sceneTag: 'teacher',
        npcName: context.ResourceText.plain('Teacher'),
        text: context.ResourceText.plain('Developer tools'),
        buttons: [{
            name: context.ResourceText.plain('Run'),
            commands: [ast.createRawCommand('script profiler stop')]
        }]
    }]
}];
context.MCFunctionResourceDialoguePreview.show('teacher', 'en_US');
assert.match(notices.pop(), /PREVIEW_GAME_CHAT_REQUIRED/);
resourceProject.dialogueDocuments = dialogueDocuments;
console.log('PASS: teacher/developer commands require game chat while command output is preserved.');

const reloadCases = [Command.ReloadChoice.Default, Command.ReloadChoice.All, 99];
FunctionFile.capturePreviewAction = () => assert.fail('Disabled reload generated a command');
const notificationsBeforeReload = notices.length;
for (const scope of reloadCases) Command.reload(scope);
assert.equal(notices.length, notificationsBeforeReload);
console.log('PASS: disabled RELOAD never generates or executes a command.');

const queryAbility = ast.createAbilityCommand(self.target, ast.AbilityAction.Query, 'mute');
const setAbility = (target, value) =>
    ast.createAbilityCommand(target.target, ast.AbilityAction.Set, 'mute', value);
const traderQuery = context.MCFunctionBlocks.createMobEventCommand(event.WanderingTrader);
const traderSet = value => context.MCFunctionBlocks.createMobEventCommand(event.WanderingTrader, value);
const hint = command => {
    const start = notices.length;
    preview.noticeUnavailableQueryOutput(command);
    return notices.slice(start);
};
assert.match(hint(queryAbility)[0], /mute = 알 수 없음/);
assert.match(hint(traderQuery)[0], /wandering_trader_event = 알 수 없음/);
preview.observeCommand(setAbility(self, true), false);
preview.observeCommand(setAbility(nearestPlayer, true), true);
assert.match(hint(queryAbility)[0], /mute = 알 수 없음/);
preview.observeCommand(setAbility(self, false), true);
assert.match(hint(queryAbility)[0], /mute = false/);
preview.observeSessionBooleanSetting(setAbility(self, true));
assert.match(hint(queryAbility)[0], /mute = true/);
assert.ok(hint(ast.createAbilityCommand(nearestPlayer.target, ast.AbilityAction.Query, 'mute'))
    .every(notice => !notice.includes('SESSION_KNOWN')));
preview.observeSessionBooleanSetting(traderSet(flag.False));
preview.observeCommand(traderSet(flag.True), false);
preview.observeSessionBooleanSetting(traderQuery);
assert.match(hint(traderQuery)[0], /wandering_trader_event = false/);
assert.match(hint(context.MCFunctionBlocks.createMobEventCommand(event.All))[0], /events_enabled = 알 수 없음/);
preview.observeCommand(traderSet(flag.True), true);
assert.match(hint(traderQuery)[0], /wandering_trader_event = true/);
console.log('PASS: ABILITY and MOBEVENT show independent session hints for successful explicit settings.');
