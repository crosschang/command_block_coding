'use strict';
// Static generated navigation plus official PXT metadata check. Not UI latency
// or Minecraft command execution evidence.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const navTool=require('../../tools/registry_navigation.cjs');
const root=path.resolve(__dirname,'../..');
const load=rel=>fs.readFileSync(path.join(root,rel),'utf8');
const nav=navTool.loadNavigation(root);
const samples=[
    ['entity','minecraft:pig','Farm Animals'],
    ['entity','minecraft:zombie','Undead Monsters'],
    ['entity','minecraft:guardian','Aquatic Monsters'],
    ['entity','minecraft:npc','Players Villagers and NPCs'],
    ['entity','minecraft:agent','Education and Utility Objects'],
    ['entity','custom:future_fixture','Other Entities'],
    ['family','mob','Shared Entities'],
    ['entity_event','minecraft:entity_spawned','Undead Monsters','minecraft:zombie'],
    ['spawn_event','minecraft:entity_spawned','Farm Animals','minecraft:pig'],
    ['animation','animation.creeper.swelling','Other Monsters'],
    ['animation','animation.cbx_unmapped_fixture','Unmapped References'],
    ['sound','mob.baby_wolf.ambient','Pets and Wildlife'],
    ['sound','block.copper_chest.open','Device and Storage Sounds'],
    ['sound','block.future_fixture.ambient','Other Block Sounds'],
    ['sound','step.stone','Walking and Jumping Sounds'],
    ['sound','unknown_fixture','Other Sounds'],
    ['particle','minecraft:basic_flame_particle','Fire Smoke and Heat'],
    ['particle','minecraft:future_fixture','Other Particles'],
    ['effect','speed','Movement and Mining Effects'],
    ['enchantment','sharpness','Melee Weapon Enchantments'],
    ['gamerule','randomtickspeed','World and Environment Rules'],
    ['music','record.cat','Music Discs']
];
const core=navTool.metadata(root,'core'),b4=navTool.metadata(root,'b4');
for(const [kind,id,want,owner] of samples)
    assert.equal(navTool.choose(nav,kind==='animation'||kind==='controller'?b4:core,{kind,id,owner}),want,kind+' '+id);
assert.equal(navTool.choose(nav,{owners:null},{kind:'animation',id:'animation.creeper.swelling'}),'Other Monsters');
assert.equal(navTool.choose(nav,{owners:null},{kind:'animation',id:'animation.unknown_fixture'}),'Unmapped References');
const expectedParents={entity:3,family:1,entity_event:1,spawn_event:1,animation:1,controller:1,
    sound:1,particle:1,music:1,effect:1,enchantment:2,gamerule:1};
const allRows=[];
for(const kind of [...navTool.coreKinds,'animation','fog','camera_preset']){
    const file='src/libraries/'+kind+'_library.generated.ts',actual=load(file);
    const result=navTool.decorateNavigation(file,actual,nav,['animation','fog','camera_preset'].includes(kind)?b4:core);
    assert.equal(result.text,actual,file+' stale navigation');
    assert.equal(navTool.decorateNavigation(file,navTool.stripNavigation(actual),nav,['animation','fog','camera_preset'].includes(kind)?b4:core).text,actual);
    const ids=[...actual.matchAll(/\/\/% blockId=([\w$-]+)/g)].map(m=>m[1]);
    assert.equal(new Set(ids).size,ids.length,file+' duplicate block IDs');
    const publicCount=ids.length-(actual.match(/\/\/% blockHidden=true/g)||[]).length-
        (['entity_event','spawn_event'].includes(kind)?1:0);
    assert.equal(result.rows.length,publicCount,file+' public reporter coverage');
    allRows.push(...result.rows);
}
for(const kind of [...navTool.coreKinds,...navTool.b4Kinds]) {
    const rows=allRows.filter(r=>r.kind===kind), child=nav.fixed.children[kind];
    const counts=Object.fromEntries(nav.orders[kind].map(g=>[g,0]));
    for(const r of rows)counts[r.semantic]++;
    const max=child?rows.length+child.directCount:Math.max(...Object.values(counts));
    assert(max<=nav.config.maxFlyoutBlocks,kind+' over budget');
    console.log(kind+': '+rows.length+' fixed IDs; '+(child?'one fixed-ID child, '+max+' visible blocks':Object.values(counts).filter(n=>n>0).length+' nonempty child categories; largest '+max));
}
for(const lang of ['ko','ja']){
    const locale=JSON.parse(load('_locales/'+lang+'/command_block_coding-strings.json'));
    for(const c of navTool.navigationLabels(nav,'all'))assert.equal(locale[c.key],c[lang]);
}
// Tag budget is a fail-closed guard for future Registry growth, not deletion.
const fixture=Array.from({length:201},(_,i)=>'    //% group="Registry"\n    //% blockId=fixture'+i+'\n    //% block="entity future_fixture_'+i+'"\n    export function fixture'+i+'(): string { return "minecraft:future_fixture_'+i+'"; }').join('\n');
assert.throws(()=>navTool.decorateNavigation('entity_library.generated.ts','namespace MCFunctionEntityLibrary {\n'+fixture+'\n}\n',nav,core),/budget exceeded/);
const fixedFixture=fixture.split('\n').slice(0,200*4).join('\n').replaceAll('entity future_fixture_','effect future_fixture_');
assert.throws(()=>navTool.decorateNavigation('effect_library.generated.ts','namespace MCFunctionEffectLibrary {\n'+fixedFixture+'\n}\n',nav,core),/budget exceeded/);


function verifyPxtApis(apis){
    const by=apis.byQName, umbrella=by[nav.fixed.namespace];
    assert.deepEqual(umbrella.attributes.subcategories,Object.values(nav.fixed.children).map(c=>c.name));
    assert.deepEqual(umbrella.attributes.groups,nav.fixedGroups);
    assert.equal(umbrella.attributes.block,'OTHER ID');
    const blocks=global.pxtc.getBlocksInfo(apis).blocks;
    const routed=blocks.filter(s=>s.attributes.blockNamespace===nav.fixed.namespace&&!s.attributes.blockHidden&&!s.attributes.hidden&&!s.attributes.advanced);
    assert.equal(routed.length,allRows.filter(r=>nav.fixed.children[r.kind]).length+Object.values(nav.fixed.children).reduce((sum,c)=>sum+c.directCount,0));
    assert(routed.every(s=>s.attributes.subcategory),'No fixed IDs at umbrella root');

    for(const kind of [...navTool.coreKinds,...navTool.b4Kinds]){
        const ns=navTool.nsFor(kind),rows=allRows.filter(r=>r.kind===kind);
        const child=nav.fixed.children[kind];
        if(!child)assert.deepEqual(by[ns].attributes.subcategories,nav.orders[kind],ns+' category order');
        const publicSymbols=Object.values(by).filter(s=>s.namespace===ns&&s.attributes.blockId&&!s.attributes.blockHidden&&!s.attributes.advanced);
        const parent=publicSymbols.filter(s=>!s.attributes.subcategory);
        if(child){
            assert.equal(parent.length,0,ns+' no old drawer');
            assert.equal(publicSymbols.length,rows.length+child.directCount,ns+' visible reporter count');
            assert(publicSymbols.every(s=>s.attributes.blockNamespace===nav.fixed.namespace&&s.attributes.subcategory===child.name));
            assert.equal(routed.filter(s=>s.attributes.subcategory===child.name).length,publicSymbols.length);
            const direct=publicSymbols.filter(s=>!rows.some(r=>r.blockId===s.attributes.blockId));
            assert.equal(direct.length,child.directCount);
            assert(direct.every(s=>['Direct Input','Numeric ID','Custom'].includes(s.attributes.group)));

        }else{
            assert.equal(parent.length,expectedParents[kind],ns+' direct/native parent reporters');
            assert.equal(publicSymbols.length,rows.length+parent.length,ns+' visible reporter count');
        }
        for(const row of rows){
            const s=by[ns+'.'+row.name];
            assert(s,ns+'.'+row.name);
            assert.equal(s.attributes.blockId,row.blockId);
            assert.equal(s.attributes.subcategory,row.subcategory);
            if(child)assert.equal(s.attributes.group,row.group);
            assert(s.attributes.jsDoc.includes(row.id),row.id+' JSDoc');
            assert(!s.attributes.blockHidden&&!s.attributes.advanced);
        }
        if(!child)for(const g of nav.orders[kind])assert.equal(publicSymbols.filter(s=>s.attributes.subcategory===g).length,rows.filter(r=>r.subcategory===g).length,ns+' '+g);
    }
    const util=global.pxt.Util;
    for(const lang of ['ko','ja']){
        util.setUserLanguage(lang);
        util.copySubcategoryStrings(JSON.parse(load('_locales/'+lang+'/command_block_coding-strings.json')));
        for(const c of navTool.navigationLabels(nav,'all'))assert.equal(util.rlf(c.key),c[lang]);
    }
    util.setUserLanguage('en');
    console.log('PASS official PXT metadata: semantic Registry parent/child membership, localized labels, IDs and help intact');
}
if(require.main===module)console.log('PASS Registry navigation static coverage, semantic cases, fallback and budget');
async function verifyLocalizedPxtApis(apis){
    const manifest=JSON.parse(load('pxt.json'));
    const pkg={id:'this',config:manifest,readFile:load,
        bundledStringsForFile:global.pxt.Package.prototype.bundledStringsForFile};
    for(const [lang,label] of [['ko','기타 ID'],['ja','その他 ID']]){
        const name=nav.fixed.namespace;
        const subset={byQName:{[name]:JSON.parse(JSON.stringify(apis.byQName[name]))}};
        try{
            global.pxt.Util.setUserLanguage(lang);
            const loaded=await global.pxt.Package.prototype.packageLocalizationStringsAsync.call(pkg,lang);
            await global.pxtc.localizeApisAsync(subset,{localizationStringsAsync:async()=>loaded});
            assert.equal(subset.byQName[name].attributes.block,label,lang+' localized toolbox name');
        }finally{
            global.pxt.Util.setUserLanguage('en');
        }
    }
    console.log('PASS actual PXT package-localized OTHER ID toolbox name (KO/JA).');
}
module.exports={verifyPxtApis,verifyLocalizedPxtApis};
