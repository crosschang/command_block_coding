/** Node + TypeScript; independent AST audit of fixed Registry ID labels. */
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const ts = require('typescript');
const {planRegistryLabels, applyRegistryLabels} = require('../../tools/sync_registry_labels.cjs');
const root = path.resolve(__dirname, '../..');
const read = p => fs.readFileSync(path.join(root,p),'utf8');
const manifest = JSON.parse(read('pxt.json'));
const locales = Object.fromEntries(['ko','ja'].map(lang => [lang,
    JSON.parse(read('_locales/' + lang + '/' + manifest.name + '-strings.json'))]));
const prefixes = new Map([
    ['MCFunctionItemLibrary', ['item','아이템','アイテム']],
    ['MCFunctionBlockLibrary', ['block','블록','ブロック']],
    ['MCFunctionEntityLibrary', ['entity','엔티티','エンティティ']],
    ['MCFunctionEffectLibrary', ['effect','효과','効果']],
    ['MCFunctionParticleLibrary', ['particle','파티클','パーティクル']],
    ['MCFunctionSoundLibrary', ['sound','소리','サウンド']],
    ['MCFunctionMusicLibrary', ['track','음악 트랙','音楽トラック']],
    ['MCFunctionFamilyLibrary', ['family','엔티티 계열','ファミリー']],
    ['MCFunctionEntityEventLibrary', ['event','이벤트','イベント']],
    ['MCFunctionSpawnEventLibrary', ['spawn event','스폰 이벤트','スポーンイベント']],
    ['MCFunctionEnchantmentLibrary', ['enchantment','마법 부여','エンチャント']],
    ['MCFunctionGameruleLibrary', ['gamerule','게임 규칙','ゲームルール']],
    ['MCFunctionCameraPresetLibrary', ['camera','카메라 프리셋','カメラプリセット']],
    ['MCFunctionFogLibrary', ['fog','안개','フォグ']]
]);
const counts = new Map(), seenIds = new Set(), seenKeys = new Set();
let unprefixed = 0, stateReporters = 0;
for (const file of manifest.files.filter(p=>p.startsWith('src/libraries/') && p.endsWith('.ts'))) {
    const source = read(file);
    const tree = ts.createSourceFile(file,source,ts.ScriptTarget.Latest,true);
    assert.equal(tree.parseDiagnostics.length,0,file);
    function visit(node,ns='') {
        if(ts.isModuleDeclaration(node)) ns=node.name.text;
        if(ts.isFunctionDeclaration(node) && node.name) {
            const annotations = (ts.getLeadingCommentRanges(source,node.getFullStart()) || [])
                .map(r=>source.slice(r.pos,r.end)).filter(s=>s.startsWith('//%')).join('\n');
            const labelRaw = annotations.match(/\bblock=("(?:[^"\\]|\\.)*")/)?.[1];
            const bid = annotations.match(/\bblockId=([\w$-]+)/)?.[1];
            if(bid && labelRaw) {
                assert(!seenIds.has(bid),'duplicate blockId: ' + bid);
                seenIds.add(bid);
                const hidden=/\b(?:hidden|blockHidden)=true\b/.test(annotations);
                const key=ns+'.'+node.name.text+'|block', label=JSON.parse(labelRaw);
                assert(!seenKeys.has(key),'duplicate function: ' + key);
                seenKeys.add(key);
                if(!hidden && ns==='MCFunctionBlockStateLibrary' && label.includes(' = ')) {
                    const state=label.split(' = ')[0];
                    for (const lang of ['ko','ja']) assert((locales[lang][key]||label).startsWith(state),key);
                    stateReporters++;
                }
                if(!hidden && node.parameters.length===0) {
                    const expected=prefixes.get(ns);
                    const animation=ns==='MCFunctionAnimationLibrary'||ns==='MCFunctionAnimationControllerLibrary';
                    if(expected || animation) {
                        const returned=node.body.statements.find(ts.isReturnStatement)?.expression;
                        const literals=[];
                        function collect(n) {
                            if(ts.isStringLiteral(n)) literals.push(n.text);
                            ts.forEachChild(n,collect);
                        }
                        assert(returned,key);
                        collect(returned);
                        assert.equal(literals.length,1,key);
                        const id=literals[0];
                        if(animation) {
                            assert(label===id || (id==='animation.creeper.swelling' && label===id+' (creeper)'),key);
                            for(const lang of ['ko','ja']) assert.equal(locales[lang][key]||label,label,key);
                            unprefixed++;
                        } else {
                            const [en,ko,ja]=expected;
                            let owner='';
                            if(ns==='MCFunctionEntityEventLibrary'||ns==='MCFunctionSpawnEventLibrary') {
                                const suffix=' '+en+' '+id;
                                assert(label.endsWith(suffix),key);
                                owner=label.slice(0,-suffix.length)+' ';
                                assert(!owner.includes('recommended '),key);
                            }
                            assert.equal(label,owner+en+' '+id,key);
                            assert.equal(locales.ko[key],owner+ko+' '+id,key+' ko');
                            assert.equal(locales.ja[key],owner+ja+' '+id,key+' ja');
                            counts.set(ns,(counts.get(ns)||0)+1);
                        }
                    }
                }
            }
        }
        ts.forEachChild(node,n=>visit(n,ns));
    }
    visit(tree);
}
assert.equal(counts.size,prefixes.size);
for (const [ns,ko,ja] of [
    ['MCFunctionEntityEventLibrary','이벤트 ID 직접 입력 $eventId','イベント ID を入力 $eventId'],
    ['MCFunctionSpawnEventLibrary','스폰 이벤트 ID 직접 입력 $eventId','スポーンイベント ID を入力 $eventId']
]) {
    assert.equal(locales.ko[ns+'.custom|block'],ko);
    assert.equal(locales.ja[ns+'.custom|block'],ja);
}
const fixed=[...counts.values()].reduce((a,b)=>a+b,0);
const all=planRegistryLabels({root});
assert.equal(all.fixed,fixed);
assert.equal(all.direct,2);
assert.equal(applyRegistryLabels(all,true),0,'committed locale resources must be synchronized');

// Simulate B4 candidate generation with a removed ID + a newly added ID.
// Ensure the isolated stage can plan both locale resources without writes;
// only the target category changes and a malformed label is rejected.
const temp=fs.mkdtempSync(path.join(os.tmpdir(),'cbx-reg-label-test-'));
try {
    const live=path.join(temp,'live'),stage=path.join(temp,'stage');
    const resources=['ko','ja'].map(l=>'_locales/'+l+'/'+manifest.name+'-strings.json');
    const copies=['pxt.json','registry/derived/bedrock/registry_navigation.json',...resources,'src/libraries/camera_preset_library.ts','src/libraries/fog_library.ts','src/fields/id_shadow_defaults.ts'];
    for(const rel of copies) {
        const dest=path.join(live,rel);
        fs.mkdirSync(path.dirname(dest),{recursive:true});fs.writeFileSync(dest,read(rel),'utf8');
    }
    const camera='src/libraries/camera_preset_library.generated.ts';
    const fog='src/libraries/fog_library.generated.ts';
    for(const rel of [camera,fog]) {
        const dest=path.join(stage,rel);
        fs.mkdirSync(path.dirname(dest),{recursive:true});fs.writeFileSync(dest,read(rel),'utf8');
    }
    const cameraPath=path.join(stage,camera), beforeCamera=fs.readFileSync(cameraPath,'utf8');
    const afterCamera=beforeCamera.replace('mcfunction_camera_library_first_person','mcfunction_camera_library_fixture_test')
        .replace('camera minecraft:first_person','camera minecraft:fixture_test')
        .replace('function firstPerson()','function fixtureTest()')
        .replace('"minecraft:first_person"','"minecraft:fixture_test"');
    assert.notEqual(afterCamera,beforeCamera);
    fs.writeFileSync(cameraPath,afterCamera);
    const b4=planRegistryLabels({root:live,scope:'b4',generatedRoot:stage});
    assert.equal(b4.plans.filter(p=>p.before!==p.after).length,2);
    assert.equal(applyRegistryLabels(b4,true),2);
    for(const p of b4.plans) {
        const a=JSON.parse(p.before),b=JSON.parse(p.after);
        const keys=[...new Set([...Object.keys(a),...Object.keys(b)])].filter(k=>a[k]!==b[k]).sort();
        assert.deepEqual(keys,['MCFunctionCameraPresetLibrary.firstPerson|block','MCFunctionCameraPresetLibrary.fixtureTest|block']);
        assert(b['MCFunctionCameraPresetLibrary.fixtureTest|block'].endsWith(' minecraft:fixture_test'));
        assert.equal(fs.readFileSync(p.file,'utf8'),p.before);
    }
    assert.equal(applyRegistryLabels(b4),2);
    assert.equal(applyRegistryLabels(planRegistryLabels({root:live,scope:'b4',generatedRoot:stage}),true),0);
    const afterResources=resources.map(r=>fs.readFileSync(path.join(live,r),'utf8'));
    fs.writeFileSync(cameraPath,afterCamera.replace('camera minecraft:fixture_test','camera minecraft:wrong_id'));
    assert.throws(()=>planRegistryLabels({root:live,scope:'b4',generatedRoot:stage}),/exact returned ID/);
    resources.forEach((r,i)=>assert.equal(fs.readFileSync(path.join(live,r),'utf8'),afterResources[i]));
} finally { fs.rmSync(temp,{recursive:true,force:true}); }
console.log('PASS: '+fixed+' fixed Registry IDs in 14 categories; '+unprefixed+' visible animation/controller labels; '+
    stateReporters+' state reporters; generated direct labels, isolated candidate sync, stale key cleanup and rejection.');
