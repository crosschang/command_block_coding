#!/usr/bin/env node
'use strict';
// Deterministic, metadata-backed JSDoc for public generated Registry reporters.
// Source comments and both PXT locale files are planned before any write.
// No PXT/runtime dependency; this tool changes neither labels nor command values.
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');

const core = ['item','block','entity','effect','particle','sound','music','family','entity_event','spawn_event','enchantment','gamerule'];
const b4 = ['camera_preset','fog','animation'];
const files = scope => (scope === 'core' ? core : scope === 'b4' ? b4 : [...core, ...b4])
    .map(kind => 'src/libraries/' + kind + '_library.generated.ts');
const namespaces = {
    item:'Item', block:'Block', entity:'Entity', effect:'Effect', particle:'Particle',
    sound:'Sound', music:'Music', family:'Family', entity_event:'EntityEvent',
    spawn_event:'SpawnEvent', enchantment:'Enchantment', gamerule:'Gamerule',
    camera_preset:'CameraPreset', fog:'Fog', animation:'Animation', controller:'AnimationController'
};
const prefixes = ['Registry: ', '레지스트리: ', 'レジストリ: '];
const verify = ['Check Education version support.', 'Education 버전 지원 여부를 확인하세요.', 'Education のバージョン対応を確認してください。'];
const tri = (en,ko,ja) => [en,ko,ja];
const kinds = {
    item:tri('Item','아이템','アイテム'), block:tri('Block','블록','ブロック'),
    entity:tri('Entity','엔티티','エンティティ'), effect:tri('Effect','효과','効果'),
    particle:tri('Particle','파티클','パーティクル'), sound:tri('Sound','소리','サウンド'),
    music:tri('Music track','음악 트랙','音楽トラック'), family:tri('Entity family','엔티티 계열','ファミリー'),
    entity_event:tri('Event','이벤트','イベント'), spawn_event:tri('Spawn event','스폰 이벤트','スポーンイベント'),
    enchantment:tri('Enchantment','마법 부여','エンチャント'), gamerule:tri('Game rule','게임 규칙','ゲームルール'),
    camera_preset:tri('Camera preset','카메라 프리셋','カメラプリセット'), fog:tri('Fog','안개','フォグ'),
    animation:tri('Animation','애니메이션','アニメーション'), controller:tri('Animation controller','애니메이션 컨트롤러','アニメーションコントローラー')
};
const uses = {
    item:tri('Item ID for GIVE/CLEAR.','GIVE/CLEAR의 아이템 ID 입력에 사용합니다.','GIVE/CLEAR のアイテム ID 入力に使用します。'),
    block:tri('Block ID for SETBLOCK/FILL.','SETBLOCK/FILL의 블록 ID 입력에 사용합니다.','SETBLOCK/FILL のブロック ID 入力に使用します。'),
    entity:tri('Entity ID for SUMMON and type filters.','SUMMON 및 type 선택자 조건에 사용합니다.','SUMMON と type セレクター条件に使用します。'),
    effect:tri('Effect ID for EFFECT.','EFFECT의 효과 ID 입력에 사용합니다.','EFFECT の効果 ID 入力に使用します。'),
    particle:tri('Particle ID for PARTICLE.','PARTICLE의 파티클 ID 입력에 사용합니다.','PARTICLE のパーティクル ID 入力に使用します。'),
    sound:tri('Sound ID for PLAYSOUND/STOPSOUND.','PLAYSOUND/STOPSOUND의 소리 ID 입력에 사용합니다.','PLAYSOUND/STOPSOUND のサウンド ID 入力に使用します。'),
    music:tri('Track ID for MUSIC.','MUSIC의 트랙 ID 입력에 사용합니다.','MUSIC のトラック ID 入力に使用します。'),
    family:tri('Value for the family selector filter.','선택자의 family 조건에 사용합니다.','セレクターの family 条件に使用します。'),
    entity_event:tri('Event ID for EVENT ENTITY.','EVENT ENTITY의 이벤트 ID 입력에 사용합니다.','EVENT ENTITY のイベント ID 入力に使用します。'),
    spawn_event:tri('Optional event ID for SUMMON.','SUMMON의 선택적 스폰 이벤트 ID입니다.','SUMMON の省略可能なスポーンイベント ID です。'),
    enchantment:tri('Enchantment ID for ENCHANT.','ENCHANT의 마법 부여 ID 입력에 사용합니다.','ENCHANT のエンチャント ID 入力に使用します。'),
    gamerule:tri('Rule ID for GAMERULE.','GAMERULE의 규칙 ID 입력에 사용합니다.','GAMERULE のルール ID 入力に使用します。'),
    camera_preset:tri('Preset ID for CAMERA.','CAMERA의 프리셋 ID 입력에 사용합니다.','CAMERA のプリセット ID 入力に使用します。'),
    fog:tri('Fog ID for FOG PUSH.','FOG PUSH의 안개 ID 입력에 사용합니다.','FOG PUSH のフォグ ID 入力に使用します。'),
    animation:tri('Animation reference for PLAYANIMATION.','PLAYANIMATION의 애니메이션 참조값입니다.','PLAYANIMATION のアニメーション参照値です。'),
    controller:tri('Resource-pack controller reference, not a guarantee of command support.','리소스팩 컨트롤러 참조값이며 명령 지원을 보장하지 않습니다.','リソースパックのコントローラー参照値であり、コマンド対応を保証しません。')
};
const source = 'registry/source/bedrock/';
const derived = 'registry/derived/bedrock/';
function json(root, rel, optional=false) {
    const f=path.join(root,rel);
    if(optional && !fs.existsSync(f)) return null;
    return JSON.parse(fs.readFileSync(f,'utf8'));
}
const map = (rows,key='id') => new Map(rows.map(row=>[row[key],row]));
function metadata(root,scope) {
    const data={};
    if(scope!=='b4') {
        data.states=map(json(root,source+'block_states.json').states);
        data.usage=map(json(root,derived+'block_state_usage.json').blocks);
        data.families=map(json(root,derived+'families.json').entries);
        data.events=map(json(root,derived+'entity_events.json').entities,'entity');
        data.spawn=map(json(root,derived+'spawn_events.json').entities,'entity');
        data.enchants=map(json(root,source+'enchantments.json').entries);
        data.rules=map(json(root,source+'gamerules.json').entries);
        data.entityFamilies=new Map();
        for(const f of data.families.values()) for(const entity of f.entities) {
            if(!data.entityFamilies.has(entity))data.entityFamilies.set(entity,[]);
            data.entityFamilies.get(entity).push(f.id);
        }
    }
    if(scope!=='core') {
        data.owners=json(root,derived+'animation_owner_links.json',true);
        data.fog=json(root,derived+'fog_media.json',true)?.entries || {};
    }
    return data;
}
const unknown=tri('Metadata not listed.','관련 메타데이터가 확인되지 않았습니다.','関連メタデータは未確認です。');
const examples = (a,n=3) => a.slice(0,n).join(', ') + (a.length>n ? ' …' : '');
function formatValues(values) {
    if(values.length>=5 && values.every((v,i)=>Number.isInteger(v)&&v===values[0]+i))
        return values[0]+'..'+values[values.length-1];
    return values.map(String).join('|');
}
function build(row,d) {
    const {kind,id,owner,direct}=row;
    if(direct) return tri(
        'Enter a custom '+(kind==='spawn_event'?'optional SUMMON spawn event':'EVENT ENTITY event')+' ID. Custom namespaces are allowed. Verify that the target entity defines it.',
        (kind==='spawn_event'?'SUMMON의 선택적 스폰 이벤트':'EVENT ENTITY의 이벤트')+' ID를 직접 입력합니다. 커스텀 네임스페이스도 허용되며 대상 엔티티가 해당 이벤트를 정의하는지 확인하세요.',
        (kind==='spawn_event'?'SUMMON の省略可能なスポーンイベント':'EVENT ENTITY のイベント')+' ID を直接入力します。カスタム名前空間も使用でき、対象エンティティの定義を確認してください。'
    ).map((s,i)=>prefixes[i]+s+' '+verify[i]);
    const details=[];
    if(kind==='block') {
        const entry=d.usage.get(id);
        if(!entry) details.push(unknown);
        else if(!entry.states.length) details.push(tri('No states listed in Bedrock metadata.','Bedrock 메타데이터에 등록된 상태가 없습니다.','Bedrock メタデータに登録された状態はありません。'));
        else {
            const values=entry.states.map(s=> {
                const state=d.states.get(s); assert(state,'Missing state definition: '+s);
                return s+'='+formatValues(state.values);
            }).join('; ');
            details.push(tri('Bedrock states: '+values+'.','Bedrock 상태 및 허용값: '+values+'.','Bedrock の状態と許容値: '+values+'。'));
        }
    } else if(kind==='entity') {
        const fam=d.entityFamilies.get(id), events=d.events.get(id)?.events;
        if(fam)details.push(tri('Families: '+fam.join(', ')+'.','등록된 계열: '+fam.join(', ')+'.','登録ファミリー: '+fam.join(', ')+'。'));
        else details.push(tri('Family metadata not listed.','계열 메타데이터 미확인.','ファミリーメタデータ未確認。'));
        if(events) {
            const value=events.length+' ('+examples(events)+')';
            details.push(tri('Listed events: '+(events.length?value:'0')+'.','등록 이벤트: '+(events.length?value:'0')+'.','登録イベント: '+(events.length?value:'0')+'。'));
        } else details.push(tri('Event metadata not listed.','이벤트 메타데이터 미확인.','イベントメタデータ未確認。'));
    } else if(kind==='family') {
        const a=d.families.get(id)?.entities;
        if(a)details.push(tri('Listed entities ('+a.length+'): '+examples(a)+'.','등록 엔티티('+a.length+'): '+examples(a)+'.','登録エンティティ ('+a.length+'): '+examples(a)+'。'));
        else details.push(unknown);
    } else if(kind==='entity_event'||kind==='spawn_event') {
        const entry=(kind==='entity_event'?d.events:d.spawn).get(owner);
        assert(entry?.events.includes(id),'Event owner mismatch: '+owner+' '+id);
        details.push(tri('Owner in behavior metadata: '+owner+'.','행동 데이터에 정의된 엔티티: '+owner+'.','ビヘイビアデータの定義元: '+owner+'。'));
    } else if(kind==='enchantment') {
        const e=d.enchants.get(id);
        if(e)details.push(tri('Registry level: '+e.minLevel+'..'+e.maxLevel+'.','등록 레벨: '+e.minLevel+'..'+e.maxLevel+'.','登録レベル: '+e.minLevel+'..'+e.maxLevel+'。'));
        else details.push(unknown);
    } else if(kind==='gamerule') {
        const e=d.rules.get(id);
        if(e?.valueKind==='Boolean') details.push(tri('Value: true or false.','허용값: true 또는 false.','許容値: true または false。'));
        else if(e?.valueKind==='Integer') {
            const bounds=(e.minValue!==undefined?' ≥ '+e.minValue:'')+(e.maxValue!==undefined?' ≤ '+e.maxValue:'');
            details.push(tri('Integer'+bounds+'.','정수'+bounds+'.','整数'+bounds+'。'));
        } else if(e?.valueKind==='Enum' && Array.isArray(e.allowedValues)) {
            const values=e.allowedValues.join(', ');
            details.push(tri('Allowed values: '+values+'.','허용값: '+values+'.','許容値: '+values+'。'));
        } else details.push(unknown);
    } else if(kind==='fog') {
        const f=d.fog[id];
        if(f) {
            const show=(a,i)=>a.length?a.join(', '):['not specified','미지정','未指定'][i];
            details.push([0,1,2].map(i=>['Mojang RP: distance ', 'Mojang RP: 거리 ', 'Mojang RP: 距離 '][i]+show(f.distance,i)+
                ['; volumetric density ','; 체적 밀도 ','; 体積密度 '][i]+show(f.volumetric,i)+
                ['; media coefficients ','; 매질 계수 ','; 媒質係数 '][i]+show(f.volumetricScattering,i)+
                ['. JSON fields only; other layers may supply missing types.','. JSON 필드이며 미지정 유형은 다른 안개 레이어에서 상속될 수 있습니다.','。JSON フィールドのみ。未指定の種類は別のフォグ層から継承される場合があります。'][i]));
        } else details.push(unknown);
    } else if(kind==='animation'||kind==='controller') {
        const a=d.owners?.[kind==='animation'?'animations':'controllers']?.[id];
        if(a?.length)details.push(tri('Client entity references ('+a.length+'): '+examples(a)+'.','클라이언트 엔티티 참조('+a.length+'): '+examples(a)+'.','クライアントエンティティ参照 ('+a.length+'): '+examples(a)+'。'));
        else details.push(tri('Owner reference not mapped.','소유 엔티티 참조 미확인.','所有エンティティ参照は未確認。'));
    }
    const out=[0,1,2].map(i=>[prefixes[i]+kinds[kind][i]+' '+id+'.', uses[kind][i], ...details.map(t=>t[i]), verify[i]].join(' '));
    return out;
}
const managed = /^    \/\*\* Registry: [^\r\n]* \*\/\r?\n/gm;
function stripHelp(text) { return text.replace(managed,''); }
function decorate(file,text,d) {
    const base=stripHelp(text), rows=[];
    const namespaceMatches=[...base.matchAll(/^namespace (\w+)\s*\{/gm)];
    const exports=[...base.matchAll(/^    export function [\w$]+\(/gm)].length;
    let count=0, nsIndex=0;
    const re=/^((?:    \/\/%[^\r\n]*\r?\n)+)    export function ([\w$]+)\(([^\r\n)]*)\):([^\r\n{]+)\{[^{}]*?\}/gm;
    const next=base.replace(re,(fragment,annotations,name,params,type,offset)=>{
        count++;
        while(nsIndex+1<namespaceMatches.length && namespaceMatches[nsIndex+1].index<offset)nsIndex++;
        const ns=namespaceMatches[nsIndex]?.[1];
        const kind=Object.keys(namespaces).find(k=>'MCFunction'+namespaces[k]+'Library'===ns);
        assert(kind,file+': unknown namespace '+ns);
        if(/\bblockHidden=true\b/.test(annotations))return fragment;
        assert(/\bblockId=/.test(annotations),file+': missing blockId '+name);
        const direct=!!params.trim();
        let id='',owner;
        if(direct)assert((kind==='entity_event'||kind==='spawn_event')&&name==='custom'&&params==='eventId: string',file+': unexpected direct input '+name);
        else {
            const returned=fragment.slice(fragment.indexOf('return ')).match(/"(?:[^"\\]|\\.)*"/g);
            assert(returned?.length===1,file+': expected one literal return '+name);
            id=JSON.parse(returned[0]);
            assert(/^[A-Za-z0-9_.:/-]+$/.test(id),file+': unexpected ID '+id);
            if(kind==='entity_event'||kind==='spawn_event') {
                const label=JSON.parse(annotations.match(/\/\/% block=("(?:[^"\\]|\\.)*")/)[1]);
                const separator=kind==='entity_event'?' event ':' spawn event ';
                assert(label.endsWith(separator+id),file+': unexpected event label '+label);
                const token=label.slice(0,-(separator+id).length);
                owner=token.includes(':')?token:'minecraft:'+token;
            }
        }
        const key=ns+'.'+name;
        const help=build({kind,id,owner,direct},d);
        assert(!help[0].includes('*/')&&!help[0].includes('\n'),key+': invalid comment');
        rows.push({key,kind,id,direct,help});
        return '    /** '+help[0]+' */'+(annotations.includes('\r\n')?'\r\n':'\n')+fragment;
    });
    assert(count===exports && count>0,file+': unexpected generated structure: '+count+'/'+exports);
    assert.equal(new Set(rows.map(r=>r.key)).size,rows.length,file+': duplicate helper key');
    return {text:next,rows};
}
function planRegistryHelp({root,scope='all',generatedRoot=root,metadataRoot=generatedRoot}) {
    assert(['all','core','b4'].includes(scope));
    const data=metadata(metadataRoot,scope), rows=[], changes=[];
    for(const file of files(scope)) {
        const target=path.join(generatedRoot,file);
        const actual=fs.readFileSync(target,'utf8'), expected=decorate(file,actual,data);
        rows.push(...expected.rows);
        if(expected.text!==actual)changes.push({target,text:expected.text});
    }
    const selected=new Set((scope==='core'?core:scope==='b4'?[...b4,'controller']:[...core,...b4,'controller']).map(k=>'MCFunction'+namespaces[k]+'Library'));
    const keys=new Set(rows.map(r=>r.key));
    assert(keys.size===rows.length,'Duplicate Registry keys');
    for(const [i,lang] of [[1,'ko'],[2,'ja']]) {
        const target=path.join(root,'_locales',lang,'command_block_coding-jsdoc-strings.json');
        const actual=fs.readFileSync(target,'utf8'), catalog=JSON.parse(actual);
        // Remove only old generated entries owned by this scope; never remove manual help.
        for(const [key,value] of Object.entries(catalog))
            if(selected.has(key.split('.')[0]) && typeof value==='string' && value.startsWith(prefixes[i]) && !keys.has(key))delete catalog[key];
        for(const row of [...rows].sort((a,b)=>a.key<b.key?-1:a.key>b.key?1:0)) {
            // Never silently overwrite previously authored manual help.
            assert(catalog[row.key]===undefined || catalog[row.key].startsWith(prefixes[i]),'Conflicting manual help: '+lang+' '+row.key);
            catalog[row.key]=row.help[i];
        }
        const manual=Object.entries(catalog).filter(([key,value])=>!value.startsWith(prefixes[i]));
        const managedEntries=Object.entries(catalog).filter(([key,value])=>value.startsWith(prefixes[i]));
        const expected=JSON.stringify(Object.fromEntries([...manual,...managedEntries.sort(([a],[b])=>a<b?-1:a>b?1:0)]),null,4)+'\n';
        if(expected!==actual)changes.push({target,text:expected});
    }
    return {root,rows,changes};
}
function applyRegistryHelp(plan,check=false) {
    for(const p of plan.changes) {
        console.log((check?'OUTDATED ':'GENERATED ')+path.relative(plan.root,p.target));
        if(!check)fs.writeFileSync(p.target,p.text,'utf8');
    }
    console.log('Registry help: '+plan.rows.length+' public reporters; '+plan.changes.length+' changed files.');
    return plan.changes.length;
}
module.exports={metadata,decorate,stripHelp,planRegistryHelp,applyRegistryHelp,files};
if(require.main===module) {
    const args=process.argv.slice(2),root=path.resolve(__dirname,'..');
    if(args[0]==='--decorate') {
        // PowerShell passes its candidate via UTF-8 temporary file: no console encoding conversion.
        assert.equal(args.length,3,'--decorate <generated filename> <temp file>');
        const file=args[1],target=args[2];
        assert(core.some(k=>file===k+'_library.generated.ts'),'Unexpected core file '+file);
        const help=decorate(file,fs.readFileSync(target,'utf8'),metadata(root,'core')).text;
        const nav=require('./registry_navigation.cjs');
        const result=nav.decorateNavigation(file,help,nav.loadNavigation(root),nav.metadata(root,'core'));
        fs.writeFileSync(target,result.text,'utf8');
    } else {
        assert(args.length===1||args.length===3,'Usage: --write|--check [--scope all|core|b4]');
        const check=args[0]==='--check';assert(check||args[0]==='--write');
        const scope=args[2]||'all';if(args.length===3)assert.equal(args[1],'--scope');
        if(applyRegistryHelp(planRegistryHelp({root,scope}),check)&&check)process.exitCode=1;
    }
}
