/** Run from the repository root with TypeScript available to Node. */
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const ts = require('typescript');
const sources = require('../pxt.json').files
    .filter(file => file.endsWith('.ts') && file !== 'main.ts')
    .map(file => fs.readFileSync(file, 'utf8')).join('\n');
const context = vm.createContext({});
vm.runInContext(ts.transpileModule(sources, {
    compilerOptions: { target: ts.ScriptTarget.ES5 }
}).outputText, context);
const { Command: command, FunctionFile, ResourceText, MCFunctionAST: ast,
    MCFunctionFields: fields, MCFunctionPositionFields: positions,
    MCFunctionCompiler: compiler, MCFunctionValidator: validator } = context;

let captured;
FunctionFile.allowCommandExecution = () => true;
FunctionFile.capturePreviewAction = (issues, replay, node) => {
    assert.ok(node, 'Command must use the shared structured-command capture path');
    captured = { node, issues };
    return true;
};

function capture(invoke) {
    captured = undefined;
    invoke();
    assert.ok(captured);
    return captured;
}

let checked = 0;
function matches(unified, previous) {
    const old = capture(previous);
    const current = capture(unified);
    assert.equal(validator.hasError(old.issues), false, JSON.stringify(old.issues));
    assert.deepEqual(current.issues, old.issues);
    assert.equal(compiler.compileCommand(current.node), compiler.compileCommand(old.node));
    checked++;
}

const player = fields.namedPlayerTarget('Alex Smith');
const self = fields.targetSelector(fields.self(fields.noSelectorCondition()));
const relative = positions.relative(0, 2, 1);
const absolute = positions.absolute(10, 64, -8);
const direction = ast.AgentDirection.Back;
const item = 'minecraft:stone';
const testName = 'lesson:example';
const functionId = 'lesson/init';
const uri = 'https://example.invalid/lesson';
const yes = fields.BooleanLiteral.True;
const no = fields.BooleanLiteral.False;

for (const setting of ['CameraRelative', 'CameraRelativeStrafe', 'PlayerRelative',
    'PlayerRelativeStrafe', 'LockedPlayerRelativeStrafe']) {
    matches(() => command.controlScheme(player, command.ControlSchemeSetting[setting]),
        () => command.controlSchemeSet(player, command.ControlSchemeChoice[setting]));
}
matches(() => command.controlScheme(player, command.ControlSchemeSetting.Clear),
    () => command.controlSchemeClear(player));

const cause = command.damageCauseChoice(command.DamageCauseChoice.EntityAttack);
matches(() => command.damage(player, 0), () => command.damageApply(player, 0));
matches(() => command.damage(self, 3, cause), () => command.damageApply(self, 3, cause));
matches(() => command.damage(self, 3, cause, player), () => command.damageFromEntity(self, 3, cause, player));
matches(() => command.placeFeatureByKind(command.PlaceFeatureKind.Feature, 'minecraft:tree'),
    () => command.placeFeature('minecraft:tree'));
matches(() => command.placeFeatureByKind(command.PlaceFeatureKind.FeatureRule, 'minecraft:rule', relative),
    () => command.placeFeatureRule('minecraft:rule', relative));
matches(() => command.locate(command.LocateChoice.Biome, 'minecraft:plains'),
    () => command.locateBiome('minecraft:plains'));
for (const options of [undefined, command.locateNewChunks(no), command.locateNewChunks(yes)]) {
    matches(() => command.locate(command.LocateChoice.Structure, 'minecraft:village', options),
        () => command.locateStructure('minecraft:village', options));
}

for (const [scope, previous] of [['All', 'scheduleClear'], ['Delay', 'scheduleDelayClear'],
    ['Area', 'scheduleAreaClearFunction']]) {
    matches(() => command.scheduleCancel(command.ScheduleCancelScope[scope], functionId),
        () => command[previous](functionId));
}
// PXT parses nonempty .defl values as numbers when a caller omits the argument.
assert.ok(/functionId\.defl=""\s+export function scheduleAreaClearNamed\(/.test(sources),
    'The optional SCHEDULE function must use an empty PXT default');
assert.ok(/ability\.defl=""\s+export function abilityQuery\(/.test(sources),
    'The optional ABILITY name must use an empty PXT default');
for (const [invoke, expected] of [
    [() => command.scheduleAreaClearNamed('qa_box'), 'schedule on_area_loaded clear tickingarea qa_box'],
    [() => command.scheduleAreaClearNamed('qa_box', ''), 'schedule on_area_loaded clear tickingarea qa_box'],
    [() => command.scheduleAreaClearNamed('qa_box', functionId), 'schedule on_area_loaded clear tickingarea qa_box lesson/init'],
    [() => command.ability(self, command.abilityQuery()), 'ability @s'],
    [() => command.ability(self, command.abilityQuery('')), 'ability @s'],
    [() => command.ability(self, command.abilityQuery('mayfly')), 'ability @s mayfly']
]) {
    const { node, issues } = capture(invoke);
    assert.equal(validator.hasError(issues), false, JSON.stringify(issues));
    assert.equal(compiler.compileCommand(node), expected);
    checked++;
}
const gameTestSource = fs.readFileSync('src/blocks/gametest_blocks.ts', 'utf8');
assert.doesNotMatch(gameTestSource, /(?:width|height|depth|tag|rotationSteps|host)\.defl=/);
assert.doesNotMatch(gameTestSource, /port\.defl=[^\n]+\n\s*export function scriptDebuggerConnect/);
for (const [invoke, expected] of [
    [() => command.gameTestCreate(testName), 'gametest create lesson:example'],
    [() => command.gameTestCreate(testName, 5), 'gametest create lesson:example 5'],
    [() => command.gameTestCreate(testName, 5, 3, 7), 'gametest create lesson:example 5 3 7'],
    [() => command.runGameTest(testName, command.gameTestRunOnceMode()), 'gametest run lesson:example'],
    [() => command.gameTestRunSet(command.GameTestSetMode.Once), 'gametest runset'],
    [() => command.gameTestRunSet(command.GameTestSetMode.Once, 'suite:default', 0), 'gametest runset suite:default 0'],
    [() => command.scriptDebuggerConnect(), 'script debugger connect'],
    [() => command.scriptDebuggerConnect('127.0.0.1', 19144), 'script debugger connect 127.0.0.1 19144']
]) {
    const { node, issues } = capture(invoke);
    assert.equal(validator.hasError(issues), false, JSON.stringify(issues));
    assert.equal(compiler.compileCommand(node), expected);
    checked++;
}
const structureSource = fs.readFileSync('src/blocks/structure_blocks.ts', 'utf8');
assert.doesNotMatch(structureSource, /(?:integrity|seed|seconds)\.defl=/);
const rotation = ast.StructureRotation.Deg90;
const mirror = ast.StructureMirror.X;
for (const [options, suffix] of [
    [command.structureLoadOptions(rotation, mirror), '90_degrees x'],
    [command.structureLoadOptions(rotation, mirror, false, true), '90_degrees x false true'],
    [command.structureLoadAnimatedOptions(rotation, mirror, ast.StructureAnimationMode.BlockByBlock, 3),
        '90_degrees x block_by_block 3'],
    [command.structureLoadOptions(rotation, mirror, true, true, false, 50, 'qa_seed'),
        '90_degrees x true true false 50 qa_seed']
]) {
    const { node, issues } = capture(() => command.structureLoad('qa_load', absolute, options));
    assert.equal(validator.hasError(issues), false, JSON.stringify(issues));
    assert.equal(compiler.compileCommand(node), 'structure load qa_load 10 64 -8 ' + suffix);
    checked++;
}
for (const action of [ast.ScriptCaptureAction.Start, ast.ScriptCaptureAction.Stop]) {
    matches(() => command.scriptCapture(command.ScriptCaptureKind.Diagnostics, action),
        () => command.scriptDiagnostics(action));
    matches(() => command.scriptCapture(command.ScriptCaptureKind.Profiler, action),
        () => command.scriptProfiler(action));
}

const destination = command.teleportDestinationPosition(relative);
const facing = command.teleportFacingPositionOption(absolute);
matches(() => command.teleportUnified(destination, no), () => command.teleportSelf(destination, no));
matches(() => command.teleportUnified(destination, yes, player, command.teleportNoOrientation()),
    () => command.teleportTargetReference(player, destination, yes));
matches(() => command.teleportUnified(destination, no, command.teleportImplicitVictim(), facing),
    () => command.teleportSelf(destination, no, facing));
matches(() => command.teleportUnified(destination, yes, player, facing),
    () => command.teleportTargetReference(player, destination, yes, facing));
const entityDestination = command.teleportDestinationTarget(player);
matches(() => command.teleportUnified(entityDestination, yes), () => command.teleportSelf(entityDestination, yes));

for (const target of [undefined, player]) {
    matches(() => command.playerSpawnPoint(command.spawnPointActionSet(), target),
        () => command.spawnpointShared(target));
    matches(() => command.playerSpawnPoint(command.spawnPointActionClear(), target),
        () => command.clearSpawnPoint(target));
}
matches(() => command.playerSpawnPoint(command.spawnPointActionSet(absolute), player),
    () => command.spawnpointShared(player, absolute));

for (const [call, choices, variants, input] of [
    ['agentMoveOrAct', command.AgentMovementAction, ['Move', 'Interact', 'Attack', 'Destroy', 'Till'], direction],
    ['agentSense', command.AgentSenseAction, ['Detect', 'DetectRedstone', 'Inspect', 'InspectData'], direction],
    ['agentQuerySlot', command.AgentSlotQuery, ['GetItemCount', 'GetItemSpace', 'GetItemDetail'], 27]
]) {
    for (const action of variants) {
        matches(() => command[call](choices[action], input), () => command['agent' + action](input));
    }
}

const handling = command.replaceItemKeep();
const count = command.giveCount(3);
const data = command.giveData(0);
const components = fields.addCanDestroy(fields.itemComponents(), fields.block('minecraft:stone'));
matches(() => command.replaceItem(command.replaceItemDestinationBlock(absolute, 0), item),
    () => command.replaceItemBlock(absolute, 0, item));
matches(() => command.replaceItem(command.replaceItemDestinationEntity(player, ast.SlotLocation.Hotbar, 1),
    item, handling, count, data, components),
    () => command.replaceItemEntity(player, ast.SlotLocation.Hotbar, 1, item, handling, count, data, components));

const rawText = ResourceText.text('수업 시작');
const location = command.TitleLocationChoice.Actionbar;
matches(() => command.titleRaw(player, command.titleRawShow(location, rawText)),
    () => command.titleRawSet(player, location, rawText));
for (const action of [command.titleClear(), command.titleReset(), command.titleTimes(10, 70, 20)]) {
    matches(() => command.titleRaw(player, action), () => command.titleRawControl(player, action));
}

const aimOptions = command.aimAssistOptions(45, 30, 8, command.AimAssistModeChoice.Angle, 'example:preset');
for (const options of [undefined, aimOptions]) {
    matches(() => command.aimAssist(player, command.aimAssistActionSet(options)),
        () => command.aimAssistSet(player, options));
}
matches(() => command.aimAssist(player, command.aimAssistActionPreset('example:preset')),
    () => command.aimAssistSetPreset(player, 'example:preset'));
matches(() => command.aimAssist(player, command.aimAssistActionClear()),
    () => command.aimAssistClear(player));

matches(() => command.tickingAreaAddRegion(command.scheduleBox(relative, absolute)),
    () => command.tickingAreaAdd(relative, absolute));
const preload = command.areaPreloadValue(false);
matches(() => command.tickingAreaAddRegion(command.scheduleCircle(absolute, 1), 'classroom', preload),
    () => command.tickingAreaAddCircle(absolute, 1, 'classroom', preload));

for (const rotation of [undefined, 0, 2]) {
    matches(() => command.runGameTest(testName, command.gameTestRunOnceMode(), rotation),
        () => command.gameTestRun(testName, rotation));
    matches(() => command.runGameTest(testName, command.gameTestRunRepeatMode(3, false), rotation),
        () => command.gameTestRunRepeated(testName, false, 3, rotation));
}
matches(() => command.timeSet(command.timeValuePreset(command.TimePresetChoice.Noon)),
    () => command.timeSetPreset(command.TimePresetChoice.Noon));
matches(() => command.timeSet(command.timeValueTicks(0)), () => command.timeSetTicks(0));

matches(() => command.resourceUriManage(command.ResourceUriManageAction.Clear), () => command.resourceUriClear());
matches(() => command.resourceUriConfigure(command.resourceUriTargetDefault(), uri),
    () => command.resourceUriDefault(uri));
matches(() => command.resourceUriConfigure(command.resourceUriTargetNamed('Class Room'), uri),
    () => command.resourceUriNamed('Class Room', uri));

const invalid = [
    ['DAMAGE_SOURCE_CAUSE_REQUIRED', () => command.damage(self, 1, undefined, player)],
    ['PLACE_KIND', () => command.placeFeatureByKind(ast.PlaceKind.Jigsaw, 'example:tree')],
    ['LOCATE_NEW_CHUNKS', () => command.locate(command.LocateChoice.Biome, 'minecraft:plains', command.locateNewChunks(no))],
    ['SCHEDULE_ACTION_INVALID', () => command.scheduleCancel(ast.ScheduleAction.DelayAdd, functionId)],
    ['SCHEDULE_FUNCTION_INVALID', () => command.scheduleClear('')],
    ['SCHEDULE_FUNCTION_INVALID', () => command.scheduleAreaClearNamed('qa_box', 'bad path')],
    ['ABILITY_QUERY_INVALID', () => command.ability(self, command.abilityQuery('bad name'))],
    ['SCRIPT_CAPTURE_ACTION', () => command.scriptCapture(99, ast.ScriptCaptureAction.Start)],
    ['PLAYER_TARGET_MISSING', () => command.playerSpawnPoint(command.spawnPointActionSet(absolute))],
    ['AGENT_ACTION', () => command.agentMoveOrAct(99, direction)],
    ['REPLACEITEM_TARGET_KIND', () => command.replaceItem(undefined, item)],
    ['TITLE_TEXT_INVALID', () => command.titleRaw(player, command.titleShow(location, 'plain'))],
    ['AREA_FORM_INVALID', () => command.tickingAreaAddRegion(command.scheduleNamedArea('classroom'))],
    ['TICKINGAREA_PRELOAD_NEEDS_NAME', () => command.tickingAreaAddRegion(command.scheduleCircle(absolute, 1), undefined, preload)],
    ['GAMETEST_REPEAT', () => command.runGameTest(testName, command.gameTestRunRepeatMode(0, false))],
    ['RESOURCEURI_ACTION', () => command.resourceUriManage(ast.ResourceUriAction.Named)]
];
for (const [code, invoke] of invalid) {
    const { issues } = capture(invoke);
    assert.ok(issues.some(issue => issue.code === code && issue.level === validator.ValidationLevel.Error),
        code + ' ' + JSON.stringify(issues));
}
console.log('PASS: ' + checked + ' matching command outputs and ' + invalid.length + ' invalid combinations.');
