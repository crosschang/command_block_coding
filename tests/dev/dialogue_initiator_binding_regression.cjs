// Node >= 24, AST/compiler/snapshot smoke test. No PXT compilation or game execution.
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const cp = require("node:child_process");
const root = process.argv[2] || path.resolve(__dirname, "../..");
const read = file => fs.readFileSync(path.join(root, file), "utf8");
const pxt = JSON.parse(read("pxt.json"));
const dependencies = pxt.files.filter(file => /^(src\/ast|commands)\/.+\.ts$/.test(file) ||
    /^src\/project\/resource_(ast|codec)\.ts$/.test(file));
// Node transform-types does not resolve unqualified exports across repeated
// namespace declarations. Merge the AST namespace bodies for this smoke test,
// preserving their PXT file order; the actual repository files stay untouched.
const merged = [];
const files = [];
for (const file of dependencies) {
    const code = read(file);
    const match = code.match(/(?:^|\n)namespace MCFunctionAST\s*\{([\s\S]*)\}\s*$/);
    if (match) merged.push(match[1]);
    else files.push(file);
}
files.push("src/compiler/compiler.ts", "src/preview/resource_dialogue_preview.ts");
const fixture = String.raw`
import assert from "node:assert/strict";
const AST = MCFunctionAST, R = MCFunctionResource, C = MCFunctionCompiler;
const sel = base => ({base,filters:[],scores:[],hasItems:[]});
const target = selector => ({kind:AST.PlayerTargetKind.Selector,selector});
const exec = (clauses,run) => ({kind:AST.CommandKind.Execute,clauses,run});
const who = sel(AST.SelectorBase.Initiator), self = sel(AST.SelectorBase.Self);
const tag = {kind:AST.CommandKind.Tag,target:who,action:AST.TagActionKind.Add,name:"result"};
const normal = {...tag,target:self};
const give = {kind:AST.CommandKind.Give,target:who,item:{id:"minecraft:bread"}};
const raw = {kind:AST.CommandKind.Raw,raw:"tag @initiator add unsafe"};
const func = {kind:AST.CommandKind.McFunction,functionId:"sample"};
const nested = exec([{kind:AST.ExecuteClauseKind.As,target:target(self)}],
  exec([{kind:AST.ExecuteClauseKind.IfEntity,target:target(who)}],tag));
const literal = {kind:AST.CommandKind.TellRaw,target:target(who),message:R.raw({kind:R.TextPartKind.Text,value:"한글 🐷 @initiator"})};
const literalOnly = {...literal,target:target(self)};
const filtered = {...tag,target:{...who,filters:[{key:"tag",value:"x",inverted:false}]}};
const indirect = exec([{kind:AST.ExecuteClauseKind.As,target:target(who)}],func);
const rawNested = exec([{kind:AST.ExecuteClauseKind.As,target:target(who)}],raw);
const bind = cmd => C.dialogueInitiatorBinding(cmd,C.compileCommand(cmd));
assert.equal(C.compileCommand(tag),"tag @initiator add result");
assert.deepEqual(bind(tag),{line:"tag @initiator add result",positions:[4]});
assert.deepEqual(bind(give),{line:"give @initiator minecraft:bread",positions:[5]});
assert.equal(bind(normal),undefined);
assert.equal(bind(raw),undefined);assert.equal(bind(indirect),undefined);assert.equal(bind(rawNested),undefined);
assert.deepEqual(bind(nested).positions,[C.compileCommand(nested).indexOf("@initiator"), C.compileCommand(nested).lastIndexOf("@initiator")]);
assert.deepEqual(bind(literal).positions,[8]);assert.deepEqual(bind(literalOnly).positions,[]);
assert.deepEqual(bind(filtered).positions,[]);
assert.equal(C.compileCommand(tag),"tag @initiator add result");
console.log("PASS typed selectors, nesting, opaque leaves, literal, filtered and normal command regression");
const buttons = [{name:R.plain("A"),commands:[normal,give,nested,literal,literalOnly,raw,filtered,indirect]}];
const scene=R.scene("intro",R.plain("NPC"),R.raw({kind:R.TextPartKind.Translate,value:"test.body"}));scene.buttons=buttons;
const doc=R.dialogue("test","1.17");doc.scenes.push(scene);
const MCFunctionResourceProject = {allowDialoguePreview:()=>true,dialogueDocuments:()=>[doc],languageDocuments:()=>[{locale:"ko_KR",entries:[{key:"test.body",value:"안녕"}]}],validate:()=>[]};
const MCFunctionResourceValidator={localeValid:()=>true};
const MCFunctionRuntime={rejectRestrictedPreview:()=>false};
const MCFunctionNotice={text:x=>x};
const MCFunctionPreview={previewSay:x=>{throw Error(x)}};
const MCFunctionValidator={ValidationLevel:{Error:0}};
const events=[];
const player={execute:line=>{events.push(line);return true}};
MCFunctionResourceDialoguePreview.show("intro","ko_KR");
const parts=events.filter(e=>e.startsWith("scriptevent cbxlivedialogue:part ")).map(e=>e.split(" ").at(-1));
const hex=parts.join("");let data="";for(let i=0;i<hex.length;i+=4)data+=String.fromCharCode(parseInt(hex.slice(i,i+4),16));
const preview=JSON.parse(data), wire=preview.scenes[0].buttons[0].commands;
assert.equal(wire[0],C.compileCommand(normal));
assert.deepEqual(wire[1],{kind:"initiator-v1",...bind(give)});
assert.deepEqual(wire[2],{kind:"initiator-v1",...bind(nested)});
assert.deepEqual(wire[3],{kind:"initiator-v1",...bind(literal)});
assert.deepEqual(wire[4],{kind:"initiator-v1",...bind(literalOnly)});
assert.equal(wire[5],C.compileCommand(raw));assert.deepEqual(wire[6],{kind:"initiator-v1",...bind(filtered)});
assert.equal(wire[7],C.compileCommand(indirect));
assert.deepEqual(preview.entries,[["ko_KR","test.body","안녕"]]);
assert.deepEqual(JSON.parse(MCFunctionResourceCodec.dialogue(doc))["minecraft:npc_dialogue"].scenes[0].buttons[0].commands,
    buttons[0].commands.map(c=>"/"+C.compileCommand(c)));
assert.ok(events.at(-1).startsWith("scriptevent cbxlivedialogue:commit "));
console.log("PASS actual snapshot transport, language and canonical NPC export unchanged");
`;
const temp=fs.mkdtempSync(path.join(os.tmpdir(),"cbx-initiator-"));
try {
    const script=path.join(temp,"fixtures.ts");
    fs.writeFileSync(script,"namespace MCFunctionAST {\n"+merged.join("\n")+"\n}\n"+files.map(read).join("\n")+"\n"+fixture);
    cp.execFileSync(process.execPath,["--experimental-transform-types",script],{stdio:"inherit"});
} finally { fs.rmSync(temp,{recursive:true,force:true}); }
