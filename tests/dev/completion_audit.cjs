// Extension-only language service audit. No MakeCode project or world is opened.
// Usage and pinned inputs: docs/MAKECODE_COMPLETION_AUDIT_KO.md
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const crypto = require('node:crypto');
const ts = require(process.env.CBX_TYPESCRIPT || 'typescript');
const [pxtDir, previousDir] = process.argv.slice(2);
const root = path.resolve(__dirname, '../..');
const read = f => fs.readFileSync(f,'utf8');
assert(pxtDir, 'Pass a local microsoft/pxt source directory');
assert.equal(ts.version, '4.8.3');
function pinned(file, sha) {
    const text = read(path.join(pxtDir,file)).replace(/\r\n/g,'\n');
    const hash = crypto.createHash('sha1').update('blob '+Buffer.byteLength(text)+'\0'+text).digest('hex');
    assert.equal(hash,sha,file+' must match PXT a124ae6');
    return text;
}
function compile(src) {
    return ts.transpileModule(src,{compilerOptions:{target:ts.ScriptTarget.ES2018}}).outputText;
}
const monaco = pinned('pxteditor/monaco.ts','e390d500c7f0af8870db2c82fa952111867a5236');
const worker = pinned('webapp/src/tsworker.ts','51c59e00352d1dc9675902f8790edbc6657f1230');
const code = monaco.slice(monaco.indexOf('export function syncModels('),
    monaco.indexOf('export function initMonacoAsync(')).replace('export function','function');
const factory = vm.runInNewContext(compile(worker)+'\nself.customTSWorkerFactory',{self:{}});
function packageAt(dir) {
    const p = JSON.parse(read(path.join(dir,'pxt.json')));
    const files = p.files.filter(f=>f.endsWith('.ts'));
    const sources = new Map(files.map(f=>[f,read(path.join(dir,f))]));
    return {id:p.name,version:p.version,getFiles:()=>files,readFile:f=>sources.get(f)};
}
// Hold the registration table across calls, independently of worker restarts.
function registry() {
    const extra = {}, handles = {};
    const typescriptDefaults = {
        getExtraLibs:()=>({...extra}),
        addExtraLib(content,key) {
            extra[key]=content;
            return {dispose:()=>delete extra[key]};
        }
    };
    const sync = vm.runInNewContext(compile(code)+'\nsyncModels',
        {monaco:{languages:{typescript:{typescriptDefaults}}}});
    return {extra, load(pkg){sync({sortedDeps:()=>pkg?[pkg]:[]},handles,'main.ts',false)}};
}
class Host {
    constructor(files) {
        this.snapshots = new Map(Object.entries(files).map(([f,s])=>[f,ts.ScriptSnapshot.fromString(s)]));
        this.baseService = ts.createLanguageService(this);
    }
    getCompilationSettings(){return {target:ts.ScriptTarget.ES5,noLib:true,noImplicitAny:true,allowJs:false}}
    getScriptFileNames(){return [...this.snapshots.keys()]}
    getScriptSnapshot(f){return this.snapshots.get(f)}
    getScriptVersion(){return '1'}
    getCurrentDirectory(){return ''}
    getDefaultLibFileName(){return 'lib.d.ts'}
    fileExists(f){return this.snapshots.has(f)}
    readFile(f){const s=this.snapshots.get(f);return s && s.getText(0,s.getLength())}
    async getCompletionsAtPosition(file,pos){return this.baseService.getCompletionsAtPosition(file,pos,{})}
}
const Worker=factory(Host,ts,{});
const run='MCFunctionExecuteRun';
const groups=['Command','ExecuteC','ExecuteOne','Education',run];
function inventory(pkg) {
    const functions=[], enums=new Map(), namespaces=new Set(), hidden=[];
    for(const file of pkg.getFiles()) {
        const source=ts.createSourceFile(file,pkg.readFile(file),ts.ScriptTarget.ES5,true);
        assert.equal(source.parseDiagnostics.length,0,file);
        function visit(node,ns) {
            if(ts.isModuleDeclaration(node)){
                visit(node.body,ns?ns+'.'+node.name.text:node.name.text);
                return;
            }
            if(ts.isSourceFile(node)||ts.isModuleBlock(node)){
                for(const child of node.statements)visit(child,ns);
                return;
            }
            if(!ns||!node.modifiers?.some(m=>m.kind===ts.SyntaxKind.ExportKeyword))return;
            if(ts.isEnumDeclaration(node)) {
                enums.set(ns+'.'+node.name.text,node.members.map(m=>m.name.text));
                return;
            }
            if(!ts.isFunctionDeclaration(node)||!node.name)return;
            namespaces.add(ns);
            const meta=node.getFullText(source).slice(0,node.getLeadingTriviaWidth(source))
                .split('\n').filter(l=>/^\s*\/\/%/.test(l)).join(' ');
            const toolbox=meta.match(/\bblockNamespace=(\w+)/)?.[1]||ns;
            const visible=/\bblock(?:=|\s|$)/.test(meta)&&!/(?:blockHidden|hidden|advanced|deprecated)=true/.test(meta);
            const group=file.startsWith('src/libraries/')?'library':groups.includes(toolbox)?'command':'other';
            if(/\bhidden=true\b/.test(meta))hidden.push(ns+'.'+node.name.text);
            functions.push({ns,name:node.name.text,visible,group,file});
        }
        visit(source,'');
    }
    return {functions,enums,namespaces,hidden};
}
const current=packageAt(root);
const index=inventory(current);
async function inspect(label,table) {
    const positions=new Map();
    // One lookup per namespace, then compare every name against the returned set.
    // Do not model Monaco's UI ranking or assume a maximum number of visible rows.
    let main='';
    function add(id,text) {
        positions.set(id,main.length+text.indexOf('|'));
        main+=text.replace('|','')+';\n';
    }
    for(const ns of [...index.namespaces,...index.enums.keys()])add(ns,ns+'.|');
    add('direct',run+'.agent|');
    add('nested','ExecuteOne.execute(Command.executeEnd(), '+run+'.agent|)');
    add('hover',run+'.agentGetPosi|tion()');
    add('ability',run+'.ability|');
    const engine=new Worker({...table.extra,'main.ts':main});
    const get=async key=>new Set((await engine.getCompletionsAtPosition('main.ts',positions.get(key)))?.entries.map(e=>e.name)||[]);
    const matches=new Map();
    for(const ns of index.namespaces)matches.set(ns,await get(ns));
    const direct=[...await get('direct')].filter(n=>n.startsWith('agent')).sort();
    const nested=[...await get('nested')].filter(n=>n.startsWith('agent')).sort();
    assert.deepEqual(direct,nested);
    const ability=[...await get('ability')].filter(n=>n.startsWith('ability')).sort();
    const hover=ts.displayPartsToString(engine.baseService.getQuickInfoAtPosition('main.ts',positions.get('hover'))?.displayParts);
    const missing=[], counts={}, details={};
    function count(map,key,ok){
        const row=map[key]??={total:0,missing:0};
        row.total++;
        if(!ok)row.missing++;
    }
    for(const {ns,name,visible,group,file} of index.functions) {
        const ok=matches.get(ns).has(name);
        count(counts,'exported',ok);
        if(group==='library')count(counts,'libraryExports',ok);
        if(!ok)missing.push(ns+'.'+name);
        if(visible){
            count(counts,group,ok);
            if(group==='library' && file.endsWith('.generated.ts'))count(counts,'generated',ok);
            count(details,ns,ok);
            if(ns===run)count(counts,'RUN',ok);
        }
    }
    const missingEnums=[];
    for(const [ns,members] of index.enums){
        const set=await get(ns);
        for(const name of members) {
            const ok=set.has(name);
            count(counts,'enumMembers',ok);
            if(!ok)missingEnums.push(ns+'.'+name);
        }
    }
    const unexpected=missing.filter(name=>!index.hidden.includes(name));
    assert.deepEqual(missing.filter(name=>index.hidden.includes(name)),index.hidden);
    console.log(JSON.stringify({label,files:Object.keys(table.extra).length,counts,direct,ability,hover,
        hidden:index.hidden.length,unexpected,missingEnums,
        details:label==='fresh'?details:undefined}));
    engine.baseService.dispose();engine.service.dispose();
    return {unexpected,missingEnums,counts,direct,ability,hover};
}
async function main(){
    if(previousDir) {
        const previous=packageAt(previousDir);
        assert.equal(previous.version,'0.0.49');
        assert.equal(current.version,'0.0.50');
        assert.deepEqual(previous.getFiles(),current.getFiles());
        const reused=registry();
        reused.load(previous);
        reused.load(current);
        const stale=await inspect('same-path',reused);
        assert.deepEqual(stale.direct,['agentInteract']);
        assert.equal(stale.hover,'any');
        assert.deepEqual(stale.ability,['abilityMayfly']);
        const old=inventory(previous);
        const names=new Set(old.functions.map(f=>f.ns+'.'+f.name));
        const additions=index.functions.map(f=>f.ns+'.'+f.name).filter(n=>!names.has(n));
        assert.equal(additions.length,13);
        assert.deepEqual(stale.unexpected,additions);
        assert.equal(stale.counts.RUN.missing,13);
        assert.equal(stale.missingEnums.length,8);
        assert(stale.missingEnums.every(key=>key.startsWith(run+'.')));
        // Change just the RUN source registration. Keep all other old libraries.
        const runFile='src/blocks/c3_execute_run_blocks.ts';
        const omitRun={...current,getFiles:()=>current.getFiles().filter(f=>f!==runFile)};
        reused.load(omitRun);
        reused.load(current);
        const reloaded=await inspect('reload-run-only',reused);
        assert.deepEqual(reloaded.unexpected,[]);
        assert.deepEqual(reloaded.missingEnums,[]);
        assert.equal(reloaded.direct.length,13);
        assert.match(reloaded.hover,/Command\.ExecuteRunValue/);
        reused.load();
        assert.equal(Object.keys(reused.extra).length,0);
        reused.load(current);
        assert.deepEqual(reused.extra,Object.fromEntries(current.getFiles()
            .map(f=>[current.id+'/'+f,current.readFile(f)])));
    }
    const fresh=registry();
    fresh.load(current);
    const clean=await inspect('fresh',fresh);
    assert.equal(clean.counts.RUN.total,111);
    assert.equal(clean.direct.length,13);
    assert.match(clean.hover,/Command\.ExecuteRunValue/);
    assert.deepEqual(clean.ability,['abilityMayfly','abilitySet']);
    assert.deepEqual(clean.unexpected,[]);
    assert.deepEqual(clean.missingEnums,[]);
}
main().catch(e=>{console.error(e);process.exitCode=1});
