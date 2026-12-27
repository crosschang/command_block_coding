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
// Official Mojang bedrock-samples resource_pack/texts/languages.json.
const locales = {
    Korean:'ko_KR', English:'en_US', EnglishUK:'en_GB', Japanese:'ja_JP',
    ChineseSimplified:'zh_CN', ChineseTraditional:'zh_TW', Bulgarian:'bg_BG',
    Czech:'cs_CZ', Danish:'da_DK', German:'de_DE', Greek:'el_GR', SpanishSpain:'es_ES',
    SpanishMexico:'es_MX', Finnish:'fi_FI', FrenchCanada:'fr_CA', FrenchFrance:'fr_FR',
    Hungarian:'hu_HU', Indonesian:'id_ID', Italian:'it_IT', Norwegian:'nb_NO',
    Dutch:'nl_NL', Polish:'pl_PL', PortugueseBrazil:'pt_BR', PortuguesePortugal:'pt_PT',
    Russian:'ru_RU', Slovak:'sk_SK', Swedish:'sv_SE', Turkish:'tr_TR', Ukrainian:'uk_UA'
};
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
    const preview=visible.filter(b=>effective(b)==='ResourceFiles');
    assert.deepEqual(new Set(preview.map(b=>b.attributes.blockId)),new Set([
        'mcresource_dialogue_live_preview','mcresource_open_npc_dialogue',
        'mcresource_dialogue_locale','mcresource_dialogue_preview_language'
    ]));
    assert.deepEqual(apis.byQName.ResourceFiles.attributes.groups,['Preview']);
    const diagnostics=apis.byQName['ResourceFiles.diagnostics'];
    assert.equal(diagnostics.attributes.blockId,'mcresource_file_diagnostics');
    assert(diagnostics.attributes.blockHidden);
    const language=global.pxt.blocks.compileInfo(apis.byQName['ResourceFiles.dialogueLocale']).parameters[0];
    assert.equal(language.defaultValue,'ResourceFiles.DialogueLanguage.Korean');
    const members=global.pxt.blocks.getEnumDropdownValues(apis,language.type);
    assert.deepEqual(new Set(members.map(m=>m.qName)),
        new Set(Object.keys(locales).map(k=>'ResourceFiles.DialogueLanguage.'+k)));
    assert.equal(members.length,29);
    for (const [name, defaultLocale] of [
        ['LanguageFile.define','English'], ['ResourceFiles.previewLiveDialogue','Korean'],
        ['ResourceFiles.openNpcDialogue','Korean'], ['ResourceFiles.setPreviewLanguage','Korean']
    ]) {
        const param=global.pxt.blocks.compileInfo(apis.byQName[name]).actualNameToParam.locale;
        assert.equal(param.shadowBlockId,'mcresource_dialogue_locale',name);
        assert.equal(param.defaultValue,'ResourceFiles.DialogueLanguage.'+defaultLocale,name);
    }
    const optional=global.pxt.blocks.compileInfo(apis.byQName['ResourceFiles.previewLiveDialogue']).actualNameToParam.locale;
    assert(optional.isOptional);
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
    console.log('PASS real PXT Dialogue Preview: diagnostics hidden, 29 locale choices, common selector and defaults.');
    console.log('PASS real PXT Dialogue toolbox: one category, C-shaped 6 / Single Block 19, both API namespaces and Preview retained, KO/JA group labels.');
}
// Check the actual localized namespace metadata, not only the group strings.
async function verifyLocalizedPxtApis(apis){
    const manifest=JSON.parse(fs.readFileSync(path.join(root,'pxt.json'),'utf8'));
    const pkg={id:'this',config:manifest,readFile:f=>fs.readFileSync(path.join(root,f),'utf8'),
        bundledStringsForFile:global.pxt.Package.prototype.bundledStringsForFile};
    for(const lang of ['ko','ja']){
        const names=['DialogueC','ResourceFiles','ResourceFiles.dialogueLocale','ResourceFiles.setPreviewLanguage',
            ...Object.keys(locales).map(k=>'ResourceFiles.DialogueLanguage.'+k)];
        const subset={byQName:Object.fromEntries(names.map(k=>[k,JSON.parse(JSON.stringify(apis.byQName[k]))]))};
        try {
            global.pxt.Util.setUserLanguage(lang);
            const loaded=await global.pxt.Package.prototype.packageLocalizationStringsAsync.call(pkg,lang);
            await global.pxtc.localizeApisAsync(subset,{localizationStringsAsync:async()=>loaded});
            // PXT toolboxeditor uses md.block for the category name.
            assert.equal(subset.byQName.DialogueC.attributes.block,'DIALOGUE',lang+' localized toolbox name');
            assert.equal(subset.byQName.ResourceFiles.attributes.block,lang==='ko'?'대화 미리보기':'会話プレビュー');
            for (const [name,code] of Object.entries(locales)) {
                const key='ResourceFiles.DialogueLanguage.'+name;
                const label=subset.byQName[key].attributes.block;
                assert.equal(label,loaded[key+'|block'],lang+' '+name);
                assert(label.endsWith('('+code+')') && label!==apis.byQName[key].attributes.block,lang+' '+name);
            }
            assert.equal(subset.byQName['ResourceFiles.setPreviewLanguage'].attributes.block,
                loaded['ResourceFiles.setPreviewLanguage|block']);
        } finally {
            global.pxt.Util.setUserLanguage('en');
        }
    }
    console.log('PASS actual PXT package localization: DIALOGUE / DIALOGUE PREVIEW category names, all 29 locale labels and language setting in KO/JA.');
}
function verifyLanguageXml(xml) {
    for (const name of ['English','Japanese','FrenchCanada','Ukrainian','ChineseTraditional']) {
        assert(xml.includes('>ResourceFiles.DialogueLanguage.'+name+'</field>'),name);
    }
    for(const id of ['mcresource_lang_file_define','mcresource_dialogue_live_preview',
        'mcresource_open_npc_dialogue','mcresource_dialogue_preview_language',
        'mcresource_file_diagnostics','mcresource_dialogue_locale']) {
        assert(xml.includes('type="'+id+'"'),id);
    }
    for (const text of ['de_DE','xx_YY']) assert(xml.includes('>'+text+'</field>'),text);
    console.log('PASS PXT JS → Blocks XML: common locale selector, explicit and omitted preview language, custom text, hidden diagnostics API.');
}
// Run actual extension resource AST, validator, codec, adapters and preview sender
// under a minimal player.execute mock. No receiver or Minecraft is simulated.
function verifyLocaleRuntime() {
    const vm=require('node:vm'), ts=require('typescript');
    const sent=[], notices=[];
    let blocked=false;
    const env={
        player:{execute:command=>{sent.push(command); return true;}},
        FunctionFile:{allowBridgeConfiguration:()=>!blocked,
            isRunningPreviewFunction:()=>false, captureDefinitionStructureError:()=>false},
        MCFunctionPreview:{previewSay:message=>notices.push(message)},
        MCFunctionRuntime:{rejectRestrictedPreview:()=>false},
        MCFunctionValidator:{ValidationLevel:{Error:0,Warning:1,Info:2},
            hasError:issues=>issues.some(i=>i.level===0)},
        MCFunctionAST:{CommandKind:{Dialogue:1}, DialogueAction:{Open:1}},
        MCFunctionCompiler:{compilePlayerTarget:target=>target}
    };
    vm.createContext(env);
    for (const file of ['src/preview/notice_language.ts','src/project/resource_ast.ts',
        'src/project/resource_validator.ts','src/project/resource_project.ts',
        'src/project/resource_codec.ts','src/preview/resource_preview.ts',
        'src/preview/resource_dialogue_preview.ts','src/blocks/resource_blocks.ts']) {
        const source=fs.readFileSync(path.join(root,file),'utf8');
        vm.runInContext(ts.transpileModule(source,{compilerOptions:{target:ts.ScriptTarget.ES5,
            module:ts.ModuleKind.None}}).outputText,env,{filename:file});
    }
    const R=env.ResourceFiles, L=env.LanguageFile, D=env.DialogueFile, T=env.ResourceText;
    assert.equal(R.DialogueLanguage.Korean,0); assert.equal(R.DialogueLanguage.English,1);
    for(const [name,code] of Object.entries(locales)) {
        assert.equal(R.dialogueLocale(R.DialogueLanguage[name]),code);
        assert(env.MCFunctionResourceValidator.localeValid(code));
        L.define(code,()=> {
            for(const key of ['title','body','button','unused']) L.entry('dialogue.'+key,code+' '+key);
        });
    }
    D.define('qa/lang','1.20.80',()=>D.scene('intro',T.translate('dialogue.title'),
        T.translate('dialogue.body'),()=>D.button(T.translate('dialogue.button'),()=>{})));
    assert.equal(JSON.parse(L.languagesJson()).length,29);
    for(const code of Object.values(locales)) assert(L.output(code).includes(code+' body'));
    function snapshot(run) {
        sent.length=0;
        run();
        const chunks=sent.filter(v=>v.startsWith('scriptevent cbxlivedialogue:part '));
        assert(chunks.length>0);
        const encoded=chunks.map(c=>c.split(' ')[4]).join('');
        let json=''; for(let i=0;i<encoded.length;i+=4) json+=String.fromCharCode(parseInt(encoded.slice(i,i+4),16));
        return JSON.parse(json);
    }
    assert.equal(snapshot(()=>R.previewLiveDialogue('intro')).locale,'ko_KR');
    for (const code of Object.values(locales)) {
        const data=snapshot(()=>R.previewLiveDialogue('intro',code));
        assert.equal(data.locale,code);
        assert.equal(data.scenes[0].title.rawtext[0].translate,'dialogue.title');
        assert.equal(data.scenes[0].body.rawtext[0].translate,'dialogue.body');
        assert.equal(data.scenes[0].buttons[0].label.rawtext[0].translate,'dialogue.button');
        const selected=data.entries.filter(e=>e[0]===code);
        assert.equal(selected.length,3);
        for (const key of ['title','body','button']) assert(selected.some(e=>e[1]==='dialogue.'+key&&e[2]===code+' '+key));
        assert.equal(data.entries.length,code==='en_US'?3:6);
        assert(data.entries.every(e=>e[0]===code||e[0]==='en_US'));
        assert(!data.entries.some(e=>e[1]==='dialogue.unused'));
    }
    R.setPreviewLanguage('ja_JP');
    assert.equal(snapshot(()=>R.previewLiveDialogue('intro')).locale,'ja_JP');
    assert.equal(snapshot(()=>R.previewLiveDialogue('intro','de_DE')).locale,'de_DE');
    assert.equal(snapshot(()=>R.previewLiveDialogue('intro')).locale,'ja_JP');
    const auto=snapshot(()=>assert(env.MCFunctionResourceDialoguePreview.tryOpen({
        kind:1,action:1,sceneName:'intro',npc:'@e',player:'@p'
    })));
    assert.equal(auto.locale,'ja_JP');
    assert.deepEqual(auto.open,{npc:'@e',player:'@p'});
    blocked=true; R.setPreviewLanguage('en_US'); blocked=false;
    assert.equal(snapshot(()=>R.previewLiveDialogue('intro')).locale,'ja_JP');
    R.setPreviewLanguage('bad'); assert(notices.length>0);
    assert.equal(snapshot(()=>R.previewLiveDialogue('intro')).locale,'ja_JP');
    sent.length=0; R.previewLiveDialogue('intro','bad'); assert.equal(sent.length,0);
    R.setPreviewLanguage('xx_YY');
    const missing=snapshot(()=>R.previewLiveDialogue('intro'));
    assert.equal(missing.locale,'xx_YY'); assert(missing.entries.every(e=>e[0]==='en_US'));
    sent.length=0;
    for(const code of Object.values(locales)) R.openNpcDialogue('intro',code);
    assert.deepEqual(sent,Object.values(locales).map(c=>'scriptevent cbxnpcconfig:open intro '+c));
    assert(R.diagnostics().includes('DIALOGUE_EDUCATION_VERSION'),'legacy diagnosis remains callable');
    console.log('PASS mocked resource sender: 29 locale mappings and LANG outputs; all title/body/button entries, en_US fallback payload, selected and default locale, automatic DIALOGUE OPEN, direct custom/invalid codes, existing diagnostics and installed NPC event.');
}
module.exports={verifyPxtApis,verifyLocalizedPxtApis,verifyLanguageXml,verifyLocaleRuntime};
if(require.main===module) verifyLocaleRuntime();
