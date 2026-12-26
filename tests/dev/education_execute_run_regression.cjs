'use strict';
// Test the actual reporter, AST, validator and compiler without a game session.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const ts = require('typescript');
const root = path.resolve(__dirname, '../..');
const env = vm.createContext({});
const files = [
    'src/ast/command.ts', 'commands/c3_execute.ts', 'src/ast/selector.ts',
    'src/ast/player_target.ts', 'commands/agent.ts', 'commands/session_commands.ts', 'commands/c4_help_commands.ts',
    'src/fields/value_input.ts',
    'src/blocks/command_adapter.ts', 'src/blocks/c3_execute_blocks.ts',
    'src/blocks/c3_execute_run_blocks.ts', 'src/compiler/compiler.ts',
    'src/validator/validator.ts'
];
// Compile the partial namespaces together so cross-file unqualified AST names
// resolve just as they do in the extension's TypeScript program.
const source = files.map(file=>fs.readFileSync(path.join(root,file),'utf8')).join('\n');
const js = ts.transpileModule(source, { compilerOptions: {
    target: ts.ScriptTarget.ES5, module: ts.ModuleKind.None
}}).outputText;
vm.runInContext(js, env, {filename:'education-execute-run-bundle.js'});
const A = env.MCFunctionAST, C = env.Command, R = env.MCFunctionExecuteRun;
const compiler = env.MCFunctionCompiler, validator = env.MCFunctionValidator;
function target(base) {
    return {target:A.createSelectorPlayerTarget(A.createSelector(base))};
}
const self = target(A.SelectorBase.Self);
const initiator = target(A.SelectorBase.Initiator);
const admin = target(A.SelectorBase.AllPlayers);
admin.target.selector.filters.push(A.createSelectorFilter('tag','map_admin',false));
const url = 'https://minecraft.makecode.com/#editor';
const npc = C.executeAs(initiator, C.executeAt(self,C.executeEnd()));
const cmdBlock = C.executeAs(admin,C.executeEnd());
const chat = C.executeAs(self, C.executeAt(self,C.executeEnd()));
const bool = env.MCFunctionFields.BooleanLiteral;
const victim = {selector:A.createSelector(A.SelectorBase.AllEntities)};
victim.selector.filters.push(A.createSelectorFilter('tag','cbx_run_victim',false));
victim.selector.filters.push(A.createSelectorFilter('c','1',false));
const expected = [
    [npc,R.agentInteract(A.AgentDirection.Forward),'execute as @initiator at @s run agent interact forward'],
    [cmdBlock,R.codeBuilderNavigate(self,true,url),'execute as @a[tag=map_admin] run codebuilder navigate @s true '+url],
    [cmdBlock,R.codeBuilderReset(self),'execute as @a[tag=map_admin] run codebuilder reset @s'],
    [chat,R.abilityMayfly(self,bool.True),'execute as @s at @s run ability @s mayfly true'],
    [chat,R.abilityMayfly(self,bool.False),'execute as @s at @s run ability @s mayfly false'],
    [chat,R.worldBuilder(),'execute as @s at @s run worldbuilder'],
    [chat,R.immutableWorld(bool.True),'execute as @s at @s run immutableworld true'],
    [chat,R.immutableWorld(bool.False),'execute as @s at @s run immutableworld false'],
    [chat,R.removeEntity(victim),'execute as @s at @s run remove @e[tag=cbx_run_victim,c=1]'],
    // The false variant is syntax/serialization only, not a nested in-game PASS.
    [cmdBlock,R.codeBuilderNavigate(self,false,url),'execute as @a[tag=map_admin] run codebuilder navigate @s false '+url]
];
for (const [clauses, reporter, line] of expected) {
    assert(reporter instanceof C.ExecuteRunValue);
    const ast = R.nestedExecute(clauses,reporter).command;
    const issues = validator.validateCommand(ast);
    assert(!validator.hasError(issues),JSON.stringify(issues));
    assert.equal(compiler.compileCommand(ast),line);
}
for (const reporter of [
    R.agentInteract(-1),R.codeBuilderNavigate(self,true,''),R.codeBuilderReset(undefined),
    R.abilityMayfly(undefined,bool.True), R.removeEntity(undefined)
]) {
    const ast = R.nestedExecute(cmdBlock,reporter).command;
    assert(validator.hasError(validator.validateCommand(ast)));
}
console.log('PASS education EXECUTE RUN AST/validator/compiler: 10 valid cases, 5 invalid cases; no game execution.');
