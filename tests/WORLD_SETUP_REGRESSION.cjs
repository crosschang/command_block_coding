/** Run from the repository root with TypeScript available to Node. */
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const ts = require('typescript');

const manifest = JSON.parse(fs.readFileSync('pxt.json', 'utf8'));
const files = manifest.files.filter(file => file.endsWith('.ts') && file !== 'main.ts');
const source = files.map(file => fs.readFileSync(file, 'utf8')).join('\n');
const context = vm.createContext({});
vm.runInContext(ts.transpileModule(source, { compilerOptions: { target: ts.ScriptTarget.ES5 } }).outputText, context);
const { Command, MCFunctionAST: ast, MCFunctionCompiler: compiler, MCFunctionValidator: validator,
    MCFunctionExecuteRun: run, MCFunctionBlocks: adapter, MCFunctionPositionFields: positions,
    MCFunctionFields: fields } = context;

let captured;
Command.executeAudioCommand = command => { captured = command; };

const player = fields.namedPlayerTarget('Alex Smith');
const position = positions.relative(0, 0, 1);
const no = Command.placeFlag(fields.BooleanLiteral.False);
const yes = Command.placeFlag(fields.BooleanLiteral.True);
const apply = Command.placeLiquid(ast.PlaceLiquid.ApplyWaterlogging);
const ignore = Command.placeLiquid(ast.PlaceLiquid.IgnoreWaterlogging);
const feature = 'minecraft:undecorated_jungle_tree_feature';
const rule = 'minecraft:warped_fungus_feature';
const structure = 'minecraft:trial_chambers';
const pool = 'example:structures/village';
const target = 'example:start';
const jigsawOptions = Command.placeJigsawOptions(position, no, yes, apply);
const structureOptions = Command.placeStructureOptions(position, no, yes, no, ignore);

const valid = [
    ['recipe give "Alex Smith" minecraft:wooden_pickaxe',
        () => Command.recipe(ast.RecipeAction.Give, player, 'minecraft:wooden_pickaxe'),
        () => run.recipe(ast.RecipeAction.Give, player, 'minecraft:wooden_pickaxe')],
    ['recipe take "Alex Smith" *',
        () => Command.recipe(ast.RecipeAction.Take, player, Command.recipeAll()),
        () => run.recipe(ast.RecipeAction.Take, player, Command.recipeAll())],
    ['place feature ' + feature,
        () => Command.placeFeature(feature, Command.placePositionNone()),
        () => run.placeFeature(feature)],
    ['place featurerule ' + rule + ' ~ ~ ~1',
        () => Command.placeFeatureRule(rule, position),
        () => run.placeFeatureRule(rule, position)],
    ['place jigsaw ' + pool + ' ' + target + ' 0',
        () => Command.placeJigsaw(pool, target, 0, Command.placeOptionsNone()),
        () => run.placeJigsaw(pool, target, 0)],
    ['place jigsaw ' + pool + ' ' + target + ' 2 ~ ~ ~1 false true apply_waterlogging',
        () => Command.placeJigsaw(pool, target, 2, jigsawOptions),
        () => run.placeJigsaw(pool, target, 2, jigsawOptions)],
    ['place structure ' + structure,
        () => Command.placeStructure(structure, Command.placeStructureOptions(Command.placePositionNone())),
        () => run.placeStructure(structure)],
    ['place structure ' + structure + ' ~ ~ ~1 false true false ignore_waterlogging',
        () => Command.placeStructure(structure, structureOptions),
        () => run.placeStructure(structure, structureOptions)],
    ['place structure ' + structure + ' ~ ~ ~1 false',
        () => Command.placeStructure(structure, Command.placeStructureOptions(position, no,
            Command.placeFlagNone(), Command.placeFlagNone(), Command.placeLiquidNone()))],
    ['setmaxplayers 8', () => Command.setMaxPlayers(8)]
];

function check(command, expected) {
    const issues = validator.validateCommand(command);
    assert.equal(validator.hasError(issues), false, JSON.stringify(issues));
    assert.equal(compiler.compileCommand(command), expected);
}

for (const [expected, statement, reporter] of valid) {
    captured = undefined;
    statement();
    check(captured, expected);
    if (reporter) check(reporter().command, expected);
}

const invalid = [
    [adapter.createRecipeCommand(99, player, 'minecraft:wooden_pickaxe'), 'RECIPE_ACTION'],
    [adapter.createRecipeCommand(ast.RecipeAction.Take, player, 'bad recipe'), 'RECIPE_ID'],
    [adapter.createPlaceCommand(ast.PlaceKind.FeatureRule, '@s'), 'PLACE_ID'],
    [adapter.createPlaceCommand(ast.PlaceKind.Jigsaw, pool, undefined, '', 1), 'PLACE_JIGSAW_INPUT'],
    [adapter.createPlaceCommand(ast.PlaceKind.Jigsaw, pool, undefined, target, -1), 'PLACE_MAX_DEPTH'],
    [adapter.createPlaceCommand(ast.PlaceKind.Jigsaw, pool, { keepJigsaws: false }, target, 1), 'PLACE_OPTION_ORDER'],
    [adapter.createPlaceCommand(ast.PlaceKind.Structure, structure, { position: position.position,
        keepJigsaws: false }), 'PLACE_OPTION_ORDER'],
    [adapter.createPlaceCommand(ast.PlaceKind.Structure, structure, { position: position.position,
        ignoreStartHeight: false, liquid: ast.PlaceLiquid.ApplyWaterlogging }), 'PLACE_OPTION_ORDER'],
    [adapter.createPlaceCommand(ast.PlaceKind.Jigsaw, pool, structureOptions.options, target, 1), 'PLACE_OPTION_KIND'],
    [adapter.createSetMaxPlayersCommand(0), 'SETMAXPLAYERS_COUNT'],
    [adapter.createSetMaxPlayersCommand(2.5), 'SETMAXPLAYERS_COUNT']
];

for (const [command, code] of invalid) {
    const issues = validator.validateCommand(command);
    assert.ok(validator.hasError(issues) && issues.some(issue => issue.code === code), code);
}
console.log('PASS: ' + valid.length + ' command cases and ' + invalid.length + ' invalid inputs.');
