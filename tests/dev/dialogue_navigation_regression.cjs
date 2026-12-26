'use strict';
// Check the effective PXT toolbox namespace, while preserving both real
// DialogueC / DialogueOne API namespaces and the hidden legacy IDs.
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'../..');
const cIds=[
    'file','scene','button','button_next_scene','open_section','close_section'
].map(s=>'mcresource_shape_c_'+s);
const oneIds=[
    'scene_choices','scene_typed','button_choice','button_none','open_slot','close_slot',
    'open_none','close_none','button_command','section_command','on_open','on_close',
    'button_execute_run','open_execute_run','close_execute_run','button_command_run',
    'section_command_run','on_open_run','on_close_run'
].map(s=>'mcresource_shape_one_'+s);
function verifyPxtApis(apis){
    const actual=global.pxtc.getBlocksInfo(apis).blocks;
    const visible=actual.filter(b=>!b.attributes.blockHidden&&!b.attributes.hidden&&!b.attributes.advanced);
    const effective=b=>(b.attributes.blockNamespace||b.namespace).split('.')[0];
    const oldCategories=new Set(['DialogueC','DialogueOne','DialogueFile','DialogueScene','DialogueButton','DialogueEvent']);
    const dialogue=visible.filter(b=>oldCategories.has(effective(b)));
    assert.equal(dialogue.length,25);
    assert.equal(new Set(dialogue.map(b=>b.attributes.blockId)).size,25);
    assert(dialogue.every(b=>effective(b)==='DialogueC'),'a previous Dialogue category still has visible blocks');
    assert.equal(apis.byQName.DialogueC.attributes.block,'DIALOGUE');
    assert.deepEqual(apis.byQName.DialogueC.attributes.groups,['C-shaped','Single Block']);
    assert(dialogue.every(b=>!b.attributes.subcategory));
    for(const [group,ids,apiNamespace,first] of [
        ['C-shaped',cIds,'DialogueC','DialogueC.file'],
        ['Single Block',oneIds,'DialogueOne','DialogueOne.typed']
    ]){
        const blocks=dialogue.filter(b=>b.attributes.group===group);
        assert.deepEqual(new Set(blocks.map(b=>b.attributes.blockId)),new Set(ids));
        assert(blocks.every(b=>b.namespace===apiNamespace));
        assert.equal([...blocks].sort((a,b)=>b.attributes.weight-a.attributes.weight)[0].qName,first);
    }
    assert(visible.some(b=>effective(b)==='ResourceFiles'),'Dialogue Preview must stay separate');
    for(const k of ['DialogueFile.define','DialogueScene.scene','DialogueButton.button']){
        const sym=apis.byQName[k];
        assert(sym?.attributes.blockId&&sym.attributes.blockHidden,k+' legacy block visibility');
    }
    const util=global.pxt.Util;
    for(const [lang,c,one] of [['ko','C자형','원블록'],['ja','C 字型','単一ブロック']]){
        const table=JSON.parse(fs.readFileSync(path.join(root,'_locales',lang,'command_block_coding-strings.json'),'utf8'));
        util.setUserLanguage(lang);
        util.copySubcategoryStrings(table);
        assert.equal(table['{id:category}DIALOGUE'],'DIALOGUE');
        assert.equal(util.rlf('{id:group}C-shaped'),c);
        assert.equal(util.rlf('{id:group}Single Block'),one);
    }
    util.setUserLanguage('en');
    console.log('PASS real PXT Dialogue toolbox: one category, C-shaped 6 / Single Block 19, both API namespaces and Preview retained, KO/JA group labels.');
}
// Check the actual localized namespace metadata, not only the group strings.
async function verifyLocalizedPxtApis(apis){
    const manifest=JSON.parse(fs.readFileSync(path.join(root,'pxt.json'),'utf8'));
    const pkg={id:'this',config:manifest,readFile:f=>fs.readFileSync(path.join(root,f),'utf8'),
        bundledStringsForFile:global.pxt.Package.prototype.bundledStringsForFile};
    for(const lang of ['ko','ja']){
        const subset={byQName:{DialogueC:JSON.parse(JSON.stringify(apis.byQName.DialogueC))}};
        try {
            global.pxt.Util.setUserLanguage(lang);
            const loaded=await global.pxt.Package.prototype.packageLocalizationStringsAsync.call(pkg,lang);
            await global.pxtc.localizeApisAsync(subset,{localizationStringsAsync:async()=>loaded});
            // PXT toolboxeditor uses md.block for the category name.
            assert.equal(subset.byQName.DialogueC.attributes.block,'DIALOGUE',lang+' localized toolbox name');
        } finally {
            global.pxt.Util.setUserLanguage('en');
        }
    }
    console.log('PASS actual PXT package-localized DIALOGUE toolbox name (KO/JA).');
}
module.exports={verifyPxtApis,verifyLocalizedPxtApis};
