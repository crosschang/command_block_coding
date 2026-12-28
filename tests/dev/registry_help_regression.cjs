'use strict';
const assert=require('node:assert/strict');
const fs=require('node:fs');
const os=require('node:os');
const path=require('node:path');
const {spawnSync}=require('node:child_process');
const {files,metadata,decorate,stripHelp,planRegistryHelp,applyRegistryHelp}=require('../../tools/sync_registry_help.cjs');
const root=path.resolve(__dirname,'../..');
const read=rel=>fs.readFileSync(path.join(root,rel),'utf8');
const manifest=JSON.parse(read('pxt.json'));
const locale=lang=>'_locales/'+lang+'/command_block_coding-jsdoc-strings.json';
const langs=['ko','ja'];
const plan=planRegistryHelp({root});
assert.equal(plan.changes.length,0,'stale generated help');
const rows=new Map(plan.rows.map(r=>[r.key,r]));
assert.equal(rows.size,plan.rows.length);
const versionBoilerplate=[
    /(?:Check|Verify) Education version support\./,
    /Education 버전(?: 지원 여부를 확인하세요\.|별 지원 확인 필요\.)/,
    /Education のバージョン(?:対応|別対応)を確認してください。/
];
const counts={};
for(const row of rows.values()) {
    counts[row.kind]=(counts[row.kind]||0)+1;
    for(const [i,help] of row.help.entries())assert(!versionBoilerplate[i].test(help),row.key+' redundant version notice');
    for(const [i,lang] of langs.entries()) {
        assert(row.help[i+1].match(i===0?/[가-힣]/:/[\u3040-\u30ff]/),lang+' '+row.key);
        if(!row.direct) assert(row.help[i+1].includes(row.id),row.key);
    }
}
const catalogs=langs.map(lang=>JSON.parse(read(locale(lang))));
for(const [i,lang] of langs.entries()) {
    assert(manifest.files.includes(locale(lang)));
    for(const row of rows.values())assert.equal(catalogs[i][row.key],row.help[i+1],row.key);
    const stateCount=Object.keys(catalogs[i]).filter(k=>/^MCFunctionBlockStateLibrary\.(?!custom)\w+$/.test(k)).length;
    assert(stateCount>=126,'missing pre-existing state help '+lang);
    for(const [key,value] of Object.entries(catalogs[i]))if(/^MCFunctionBlockStateLibrary\./.test(key))
        assert(!versionBoilerplate[i+1].test(value),lang+' '+key+' redundant version notice');
}
const find=(kind,id)=>plan.rows.find(r=>r.kind===kind&&r.id===id);
assert.match(find('block','minecraft:oak_log').help[0],/pillar_axis=\w\|\w\|\w/);
assert.match(find('gamerule','randomtickspeed').help[0],/0.*4096/);
assert.match(find('gamerule','playerwaypoints').help[0],/everyone, off/);
assert.match(find('enchantment','aqua_affinity').help[0],/1\.\.1/);
assert.match(find('fog','minecraft:fog_default').help[0],/volumetric density/);
assert(plan.rows.filter(r=>r.direct).every(r=>r.help[0].includes('Custom namespaces')));
assert(plan.rows.filter(r=>r.kind==='spawn_event'&&!r.direct).every(r=>r.help[0].includes('Optional')));
assert(plan.rows.filter(r=>r.kind==='entity_event'&&!r.direct).every(r=>r.help[0].includes('Owner in behavior metadata')));
for(const file of files('all')){
    assert(manifest.files.includes(file));
    const raw=read(file), decorated=decorate(file,stripHelp(raw),metadata(root,'all'));
    assert.equal(decorated.text,raw,file+' regeneration mismatch');
}
for(const file of ['src/libraries/block_state_library.ts','src/libraries/block_state_library.generated.ts']){
    assert(!versionBoilerplate[0].test(read(file)),file+' redundant version notice');
    assert.match(read(file),/Bedrock Registry values:/,file+' allowed-value help');
    assert.match(read(file),/Example block IDs/,file+' state example help');
}
assert(!versionBoilerplate[0].test(read('tools/generate_registry.ps1')),'generator must not restore boilerplate');
assert.equal(planRegistryHelp({root,scope:'core'}).changes.length,0);
assert.equal(planRegistryHelp({root,scope:'b4'}).changes.length,0);

// Use the real B4 generator against an isolated candidate and ensure locale
// additions/removals and unrelated manual + core values survive repeated updates.
const temp=fs.mkdtempSync(path.join(os.tmpdir(),'cbx-help-test-'));
try {
    const live=path.join(temp,'live'),stage=path.join(temp,'stage');
    for(const rel of langs.map(locale)){
        const dst=path.join(live,rel);fs.mkdirSync(path.dirname(dst),{recursive:true});fs.copyFileSync(path.join(root,rel),dst);
    }
    for(const rel of ['registry/source/bedrock/camera_presets.json','registry/source/bedrock/fogs.json',
        'registry/source/bedrock/animations.json','registry/source/bedrock/animation_controllers.json',
        'registry/derived/bedrock/animation_owner_links.json','registry/derived/bedrock/fog_media.json']){
        const dst=path.join(stage,rel);fs.mkdirSync(path.dirname(dst),{recursive:true});fs.copyFileSync(path.join(root,rel),dst);
    }
    const cameraPath=path.join(stage,'registry/source/bedrock/camera_presets.json');
    const original=fs.readFileSync(cameraPath,'utf8'),newCamera=JSON.parse(original);
    newCamera.items.push('minecraft:cbx_fixture_help');
    const key='MCFunctionCameraPresetLibrary.cbxFixtureHelp';
    const run=()=>{
        const p=spawnSync(process.execPath,[path.join(root,'tools/generate_b4_registry.cjs'),'--root',stage],{encoding:'utf8'});
        assert.equal(p.status,0,p.stderr+p.stdout);
        const plan=planRegistryHelp({root:live,scope:'b4',generatedRoot:stage});
        assert(plan.changes.every(c=>c.target.startsWith(live)), 'candidate JSDoc was not generated');
        applyRegistryHelp(plan);
    };
    fs.writeFileSync(cameraPath,JSON.stringify(newCamera));run();
    for(const [i,lang] of langs.entries()){
        const result=JSON.parse(fs.readFileSync(path.join(live,locale(lang)),'utf8'));
        assert(result[key].includes('minecraft:cbx_fixture_help'));
        for(const [k,v] of Object.entries(catalogs[i]))assert.equal(result[k],v,'unexpected change '+k);
    }
    assert.equal(planRegistryHelp({root:live,scope:'b4',generatedRoot:stage}).changes.length,0);
    fs.writeFileSync(cameraPath,original);run();
    for(const lang of langs)assert.equal(fs.readFileSync(path.join(live,locale(lang)),'utf8'),read(locale(lang)));
    // Reject a conflicting manual translation rather than overwriting it.
    const target=path.join(live,locale('ko')), conflict=JSON.parse(fs.readFileSync(target));
    conflict['MCFunctionCameraPresetLibrary.firstPerson']='수동 설명';
    fs.writeFileSync(target,JSON.stringify(conflict));
    assert.throws(()=>planRegistryHelp({root:live,scope:'b4',generatedRoot:stage}),/Conflicting manual help/);
}finally{fs.rmSync(temp,{recursive:true,force:true});}
console.log('PASS Registry help coverage, exact IDs, metadata, scoped generation, addition/removal and idempotence: '+JSON.stringify(counts));

// Optional exact PXT compiler comment parser + package localization loader.
// No game/editor invoked. Run with pxt-core@13.2.21 and typescript in NODE_PATH.
if(process.argv.includes('--pxt')) (async()=>{
    const ts=require('typescript');
    const pxtPackage=require.resolve('pxt-core/package.json');
    assert.equal(JSON.parse(fs.readFileSync(pxtPackage,'utf8')).version,'13.2.21');
    require(path.join(path.dirname(pxtPackage),'built/pxt.js'));
    const px=global.pxt,pc=global.pxtc;
    px.appTarget={id:'minecraft',appTheme:{},bundledpkgs:{}};
    const symbols={};
    for(const file of files('all')){
        const text=read(file), tree=ts.createSourceFile(file,text,ts.ScriptTarget.Latest,true);
        function visit(node,ns=''){
            if(ts.isModuleDeclaration(node))ns=node.name.text;
            if(ts.isFunctionDeclaration(node)){
                const key=ns+'.'+node.name.text, row=rows.get(key);
                const isHidden=/\bblockHidden=true\b/.test(text.slice(node.getFullStart(),node.getStart(tree)));
                if(!isHidden){
                    assert(row,'public reporter not covered: '+key);
                    const attrs=pc.parseCommentString(text.slice(node.getFullStart(),node.getStart(tree)));
                    assert.equal(attrs.jsDoc,row.help[0],key+' English PXT jsDoc');
                    symbols[key]={qName:key,name:node.name.text,namespace:ns,attributes:attrs,kind:3,
                        parameters:node.parameters.map(p=>({name:p.name.getText(tree),type:p.type.getText(tree)})),
                        retType:node.type.getText(tree)};
                }
            }
            ts.forEachChild(node,c=>visit(c,ns));
        }
        visit(tree);
    }
    assert.equal(Object.keys(symbols).length,rows.size);
    const pkg={id:'this',config:manifest,readFile:read,bundledStringsForFile:px.Package.prototype.bundledStringsForFile};
    for(const [i,lang] of langs.entries()){
        pc.Util.setUserLanguage(lang);
        const loaded=await px.Package.prototype.packageLocalizationStringsAsync.call(pkg,lang);
        for(const row of rows.values())assert.equal(loaded[row.key],row.help[i+1],row.key+' PXT file lookup');
        await pc.localizeApisAsync({byQName:symbols},{localizationStringsAsync:async()=>loaded});
        for(const row of rows.values())assert.equal(symbols[row.key].attributes.jsDoc,row.help[i+1],row.key+' localized PXT help');
    }
    console.log('PASS official PXT 13.2.21 JSDoc parser, package locale loading and API localization for '+rows.size+' reporters (EN/KO/JA).');
})().catch(e=>{console.error(e);process.exitCode=1;});
