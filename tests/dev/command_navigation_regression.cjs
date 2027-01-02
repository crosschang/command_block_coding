'use strict';
// The real PXT getBlocksInfo applies blockNamespace overrides. Only metadata
// is grouped: namespaces, block IDs, signatures and command logic stay put.
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const root=path.resolve(__dirname,'../..');
const plan=[
    ['Messages and Dialogue Commands','메시지·대화','メッセージ・会話',16,'SAY TELL TELLRAW ME TITLE TITLERAW HUD DIALOGUE'],
    ['Player and Movement Commands','플레이어·이동','プレイヤー・移動',18,'TELEPORT SPAWNPOINT SETWORLDSPAWN SPREADPLAYERS GAMEMODE INPUTPERMISSION CONTROLSCHEME'],
    ['Inventory and Item Commands','인벤토리·아이템','インベントリ・アイテム',29,'GIVE CLEAR REPLACEITEM ENCHANT LOOT RECIPE XP'],
    ['Entity and Combat Commands','엔티티·전투','エンティティ・戦闘',31,'SUMMON KILL EFFECT DAMAGE EVENT RIDE MOBEVENT PLAYANIMATION'],
    ['Building and Exploration Commands','건축·탐험','建築・探索',38,'SETBLOCK FILL CLONE STRUCTURE PLACE LOCATE TICKINGAREA'],
    ['World and Environment Commands','월드·환경','ワールド・環境',17,'GAMERULE DIFFICULTY TIME WEATHER'],
    ['Camera and Visual Commands','카메라·시각 효과','カメラ・視覚効果',53,'CAMERA CAMERASHAKE AIMASSIST FOG PARTICLE'],
    ['Audio Commands','음향·음악','サウンド・音楽',12,'SOUND MUSIC'],
    ['Scoreboard Tags and Queries','스코어보드·태그·조회','スコアボード・タグ・照会',20,'SCOREBOARD TAG TESTFOR LIST'],
    ['Functions and Automation Commands','함수·자동화','関数・自動化',22,'FUNCTION SCHEDULE SCRIPT SCRIPTEVENT GAMETEST'],
    ['Server and Administration Commands','서버·관리','サーバー・管理',7,'KICK|OP / DEOP|PERMISSION|SETMAXPLAYERS|WSSERVER|PACKSTACK|RELOAD'],
    ['EXECUTE','EXECUTE','EXECUTE',145],
    ['Education Commands','교육용 명령','Education コマンド',31]
];
// Flat PXT group headings within COMMAND > EXECUTE. All dedicated RUN reporters
// follow the normal COMMAND child categories; the server/admin group is now populated by PACKSTACK.
const buildGroup = 'Single Block - Build and Conditions';
const runGroups = [
    ["RUN - Messages and Dialogue", "RUN · 메시지·대화", "RUN · メッセージ・会話", "Messages and Dialogue Commands", "say tell tellRaw title titleRaw me hud dialogue"],
    ["RUN - Player and Movement", "RUN · 플레이어·이동", "RUN · プレイヤー・移動", "Player and Movement Commands", "teleportSelf teleportTargetReference spawnpoint clearSpawnpoint setWorldSpawn spreadPlayers gamemode inputPermission inputPermissionQuery controlSchemeSet controlSchemeClear"],
    ["RUN - Inventory and Items", "RUN · 인벤토리·아이템", "RUN · インベントリ・アイテム", "Inventory and Item Commands", "giveFull clear enchant loot recipe xp replaceItem"],
    ["RUN - Entities and Combat", "RUN · 엔티티·전투", "RUN · エンティティ・戦闘", "Entity and Combat Commands", "summonSimpleFull summonAdvanced kill effect damage damageFromEntity eventEntity ride mobEvent playAnimation"],
    ["RUN - Building and Exploration", "RUN · 건축·탐험", "RUN · 建築・探索", "Building and Exploration Commands", "setblockFull fillFull clone structureSave structureLoad structureDelete placeFeature placeFeatureRule placeJigsaw placeStructure locateBiome locateStructure tickingAreaAddRegion tickingAreaRemove tickingAreaPreload tickingAreaList tickingAreaRemoveAll"],
    ["RUN - World and Environment", "RUN · 월드·환경", "RUN · ワールド・環境", "World and Environment Commands", "gamerule difficulty timeSetPreset timeSetTicks timeAddTicks timeQuery dayLock weather weatherQuery toggleDownfall"],
    ["RUN - Camera and Visual Effects", "RUN · 카메라·시각 효과", "RUN · カメラ・視覚効果", "Camera and Visual Commands", "camera cameraShakeAdd cameraShakeStop aimAssistSet aimAssistClear aimAssistPreset fog particle"],
    ["RUN - Audio", "RUN · 음향·음악", "RUN · サウンド・音楽", "Audio Commands", "playSound stopSound music"],
    ["RUN - Scoreboard Tags and Queries", "RUN · 스코어보드·태그·조회", "RUN · スコアボード・タグ・照会", "Scoreboard Tags and Queries", "scoreboard tagAction tagList listPlayers testFor"],
    ["RUN - Functions and Automation", "RUN · 함수·자동화", "RUN · 関数・自動化", "Functions and Automation Commands", "mcfunction scriptEvent scheduleDelayAdd scheduleAreaClearNamed scheduleAreaAdd scheduleCancel"],
    ["RUN - Server and Administration", "RUN · 서버·관리", "RUN · サーバー・管理", "Server and Administration Commands", "packStack"],
    ["RUN - Education Commands", "RUN · 교육용 명령", "RUN · Education コマンド", "Education Commands", "abilityMayfly abilitySet worldBuilder immutableWorld removeEntity agentInteract agentMoveOrAct agentTurn agentTeleport agentPlace agentCollect agentTransfer agentSetItem agentDrop agentDropAll agentCreate agentGetPosition agentQuerySlot codeBuilderNavigate codeBuilderReset takePicture resourceUriConfigure resourceUriClearTarget resourceUriClear"],
    ["RUN - Raw Command", "RUN · 명령어 직접 입력", "RUN · コマンド直接入力", null, "raw"],
];
const ns=b=>(b.attributes.blockNamespace||b.namespace).split('.')[0];
const previousCategories=new Set(['Command','ExecuteC','ExecuteOne','Education']);
function verifyPxtApis(apis) {
    const actual=global.pxtc.getBlocksInfo(apis).blocks;
    const visible=actual.filter(b=>!b.attributes.blockHidden&&!b.attributes.hidden&&!b.attributes.advanced);
    // PXT webapp determines categories from effective blockNamespace and
    // includes a subcategory only when that flyout has visible blocks.
    const commands=visible.filter(b=>previousCategories.has(ns(b)));
    assert.equal(commands.length,441,'visible command membership');
    assert.equal(new Set(commands.map(b=>b.attributes.blockId)).size,441);
    assert(commands.every(b=>ns(b)==='Command'),'old command drawer still visible');
    assert.deepEqual(apis.byQName.Command.attributes.subcategories,plan.map(c=>c[0]));
    const parent=commands.filter(b=>!b.attributes.subcategory);
    assert.deepEqual(new Set(parent.map(b=>b.attributes.blockId)),new Set(['command_comment','command_raw']));
    for(const [name,,,count,groupList] of plan){
        const blocks=commands.filter(b=>b.attributes.subcategory===name);
        assert.equal(blocks.length,count,name);
        assert(blocks.length<=200,name+' exceeds flyout budget');
        const allowed=groupList?.split(groupList.includes('|')?'|':' ');
        if(allowed)assert.deepEqual(new Set(blocks.map(b=>b.attributes.group)),new Set(allowed),name);
        for(const b of blocks)assert(apis.byQName.Command.attributes.groups.includes(b.attributes.group),b.qName+' missing group heading');
    }
    const execute=commands.filter(b=>b.attributes.subcategory==='EXECUTE');
    const groups=apis.byQName.Command.attributes.groups;
    const ordered=['C-shaped',buildGroup,...runGroups.map(r=>r[0])];
    assert.deepEqual(groups.filter(g=>ordered.includes(g)),ordered,'EXECUTE group order');
    assert.deepEqual(new Set(execute.map(b=>b.attributes.group)),new Set(ordered));
    assert.equal(execute.filter(b=>b.attributes.group==='C-shaped').length,17);
    const build=execute.filter(b=>b.attributes.group===buildGroup);
    assert.equal(build.length,17);
    assert(build.every(b=>!b.qName.startsWith('MCFunctionExecuteRun.')));
    assert.equal(execute.filter(b=>b.qName.startsWith('MCFunctionExecuteRun.')).length,111);
    for(const [group,,,category,members] of runGroups) {
        const actual=execute.filter(b=>b.attributes.group===group);
        const expected=members.split(' ').map(n=>'MCFunctionExecuteRun.'+n);
        assert.deepEqual(new Set(actual.map(b=>b.qName)),new Set(expected),group);
        assert.equal(actual.length,expected.length,group);
        if(category)assert(plan.some(c=>c[0]===category),group+' must follow a normal COMMAND family');
    }
    for(const shape of ['C-shaped',buildGroup]){
        const blocks=execute.filter(b=>b.attributes.group===shape).sort((a,b)=>b.attributes.weight-a.attributes.weight);
        assert.equal(blocks[0].qName,shape==='C-shaped'?'ExecuteC.execute':'ExecuteOne.execute');
        if(shape==='C-shaped')assert.equal(blocks.at(-1).qName,'ExecuteC.runC');
    }
    const by=new Map(commands.map(b=>[b.qName,b]));
    for(const [qName,category] of [
        ['Command.give','Inventory and Item Commands'],
        ['Command.setblock','Building and Exploration Commands'],
        ['ExecuteC.execute','EXECUTE'],
        ['ExecuteOne.execute','EXECUTE'],
        ['ExecuteOne.command','EXECUTE'],
        ['MCFunctionExecuteRun.say','EXECUTE'],
        ['MCFunctionExecuteRun.abilityMayfly','EXECUTE'],
        ['MCFunctionExecuteRun.worldBuilder','EXECUTE'],
        ['MCFunctionExecuteRun.immutableWorld','EXECUTE'],
        ['MCFunctionExecuteRun.removeEntity','EXECUTE'],
        ['MCFunctionExecuteRun.agentInteract','EXECUTE'],
        ['MCFunctionExecuteRun.codeBuilderNavigate','EXECUTE'],
        ['MCFunctionExecuteRun.codeBuilderReset','EXECUTE'],
        ['MCFunctionExecuteRun.takePicture','EXECUTE'],
        ['MCFunctionExecuteRun.resourceUriConfigure','EXECUTE'],
        ['MCFunctionExecuteRun.resourceUriClearTarget','EXECUTE'],
        ['MCFunctionExecuteRun.resourceUriClear','EXECUTE'],
        ['Command.worldBuilder','Education Commands'],
        ['MCFunctionFields.ownAgent','Education Commands']
    ]) {
        const b=by.get(qName);
        assert(b,qName);
        assert.equal(b.attributes.subcategory,category);
    }
    for(const [i,lang] of [[1,'ko'],[2,'ja']]){
        const locale=JSON.parse(fs.readFileSync(path.join(root,'_locales',lang,'command_block_coding-strings.json'),'utf8'));
        global.pxt.Util.setUserLanguage(lang);
        global.pxt.Util.copySubcategoryStrings(locale);
        assert.equal(global.pxt.Util.rlf('{id:group}C-shaped'),locale['{id:group}C-shaped']);
        assert.equal(global.pxt.Util.rlf('{id:group}Single Block'),lang==='ko'?'원블록':'単一ブロック');
        const buildLabel=lang==='ko'?'원블록 · 실행 및 조건 조립':'単一ブロック · 実行と条件の組み立て';
        assert.equal(locale['{id:group}'+buildGroup],buildLabel);
        assert.equal(global.pxt.Util.rlf('{id:group}'+buildGroup),buildLabel);
        for(const run of runGroups) {
            assert.equal(locale['{id:group}'+run[0]],run[i]);
            assert.equal(global.pxt.Util.rlf('{id:group}'+run[0]),run[i]);
        }
        for(const c of plan){
            assert.equal(locale['{id:subcategory}'+c[0]],c[i]);
            assert.equal(global.pxt.Util.rlf('{id:subcategory}'+c[0]),c[i]);
        }
    }
    global.pxt.Util.setUserLanguage('en');
    console.log('PASS actual PXT toolbox: 441 command blocks, one parent, 13 children, 2 direct tools, max 145, EXECUTE C-shaped 17 / Single Block build 17 / RUN 111 in 13 semantic groups, KO/JA labels and group headings.');
}
module.exports={verifyPxtApis};
