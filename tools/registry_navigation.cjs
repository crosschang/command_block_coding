'use strict';
// Generator-only semantic partitions. No runtime ID or command conversion.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const rel='registry/derived/bedrock/registry_navigation.json';
const namespace={
    entity:'Entity',family:'Family',entity_event:'EntityEvent',spawn_event:'SpawnEvent',
    sound:'Sound',particle:'Particle',music:'Music',effect:'Effect',enchantment:'Enchantment',
    gamerule:'Gamerule',animation:'Animation',controller:'AnimationController',fog:'Fog',camera_preset:'CameraPreset'
};
const nsFor=k=>'MCFunction'+namespace[k]+'Library';
const kindFor=ns=>Object.keys(namespace).find(k=>nsFor(k)===ns);
const b4Kinds=['animation','controller','fog','camera_preset'];
const coreKinds=Object.keys(namespace).filter(k=>!b4Kinds.includes(k));
const local=id=>id.startsWith('minecraft:')?id.slice('minecraft:'.length):id;
function index(groups) {
    const result=new Map();
    for(const [group,ids] of Object.entries(groups))for(const id of ids) {
        assert(!result.has(id),'Duplicate navigation token '+id);
        result.set(id,group);
    }
    return result;
}
function loadNavigation(root) {
    const config=JSON.parse(fs.readFileSync(path.join(root,rel),'utf8'));
    assert.equal(config.schemaVersion,1);
    assert.equal(config.maxFlyoutBlocks,200);
    const entities=index(config.entities.groups), blocks=index(config.sound.blockTokens);
    const soundPrefixes=index(config.sound.prefixes), musicPrefixes=index(config.music.prefixes);
    const flat=Object.fromEntries(Object.entries(config.flat).map(([k,v])=>[k,index(v.groups)]));
    const entityOrder=[...Object.keys(config.entities.groups),config.entities.fallback];
    const fixed=config.fixedRegistry;
    assert.equal(fixed.namespace,'MCFunctionFixedIdLibrary');
    const orders={
        entity:entityOrder, entity_event:entityOrder,spawn_event:entityOrder,
        family:[...entityOrder,config.shared],
        animation:[...entityOrder,config.shared,config.unmapped],
        controller:[...entityOrder,config.shared,config.unmapped],
        sound:[...entityOrder.filter(g=>g!==config.entities.fallback),
            ...Object.keys(config.sound.blockTokens),config.sound.blockFallback,...Object.keys(config.sound.prefixes),config.sound.fallback],
        music:[...Object.keys(config.music.prefixes),config.music.fallback],
        ...Object.fromEntries(Object.entries(config.flat).map(([k,v])=>[k,[...Object.keys(v.groups),v.fallback]])),
        ...fixed.existingGroups
    };
    for(const [kind,order] of Object.entries(orders)) {
        assert.equal(new Set(order).size,order.length,kind+' duplicate categories');
        for(const name of order) {
            assert(/^[A-Za-z0-9 /+-]+$/.test(name),name);
            for(const lang of ['ko','ja'])if(!fixed.existingGroups[kind])assert(config.categories[name]?.[lang]?.trim(),lang+' '+name);
        }
    }
    for(const [alias,target] of Object.entries(config.entityTokenAliases)) {
        assert(!entities.has(alias),'Alias conflicts with canonical entity '+alias);
        assert(entities.has(target),'Alias target not classified '+target);
    }
    const entity=id=>entities.get(local(id))||config.entities.fallback;
    const token=id=>entities.get(id)||entities.get(config.entityTokenAliases[id]);
    const fixedGroups=['Direct Input','Numeric ID'];
    for(const kind of Object.keys(fixed.children)){
        assert(orders[kind]&&Number.isInteger(fixed.children[kind].directCount),kind);
        if(kind==='gamerule')fixedGroups.push(...orders[kind].flatMap(g=>Object.keys(fixed.ruleTypes).map(t=>g+' - '+t)));
        else fixedGroups.push(...orders[kind]);
    }
    fixedGroups.push('Custom');
    assert.equal(new Set(fixedGroups).size,fixedGroups.length,'duplicate fixed-ID group name');
    return {config,orders,entity,token,blocks,soundPrefixes,musicPrefixes,flat,fixed,fixedGroups};
}
function metadata(root,scope) {
    const read=(file,optional=false)=>{
        const src=path.join(root,'registry/derived/bedrock',file+'.json');
        return optional&&!fs.existsSync(src)?null:JSON.parse(fs.readFileSync(src,'utf8'));
    };
    return scope==='b4'?{owners:read('animation_owner_links',true)}:{
        families:new Map(read('families').entries.map(x=>[x.id,x.entities])),
        rules:new Map(JSON.parse(fs.readFileSync(path.join(root,'registry/source/bedrock/gamerules.json'),'utf8')).entries.map(x=>[x.id,x.valueKind]))
    };
}
function choose(nav,data,row) {
    const {kind,id,owner}=row, {config,entity,token}=nav;
    if(kind==='entity')return entity(id);
    if(kind==='entity_event'||kind==='spawn_event')return entity(owner);
    if(kind==='family') {
        const owners=data.families.get(id);
        assert(owners?.length,'Missing family owners '+id);
        const groups=new Set(owners.map(entity));
        return groups.size===1?[...groups][0]:config.shared;
    }
    if(kind==='animation'||kind==='controller'){
        const owners=data.owners?.[kind==='animation'?'animations':'controllers']?.[id]||[];
        if(owners.length===1)return entity(owners[0]);
        if(owners.length>1)return config.shared;
        // If owner metadata is unavailable, the ID's reference token helps
        // navigation only. The original Unmapped group and JSDoc remain intact.
        return token(id.split('.')[kind==='animation'?1:2])||config.unmapped;
    }
    if(kind==='sound') {
        const [prefix,subject]=id.split('.');
        if(prefix==='mob')return token(subject)||'Other Entity Sounds';
        if(prefix==='block')return nav.blocks.get(subject)||config.sound.blockFallback;
        return nav.soundPrefixes.get(prefix)||config.sound.fallback;
    }
    if(kind==='music')return nav.musicPrefixes.get(id.split('.')[0])||config.music.fallback;
    assert(nav.flat[kind],'Unexpected navigation kind '+kind);
    return nav.flat[kind].get(local(id))||config.flat[kind].fallback;
}
const selectedFile=file=>coreKinds.concat('animation','fog','camera_preset').some(k=>path.basename(file)===k+'_library.generated.ts');
function stripNavigation(text) {
    return text.replace(/^    \/\/% subcategory="[^"\r\n]+"\r?\n/gm,'')
        .replace(/^\/\/% subcategories='[^'\r\n]+'\r?\n/gm,'')
        .replace(/^    \/\/% blockNamespace=MCFunctionFixedIdLibrary\r?\n/gm,'');
}
function decorateNavigation(file,text,nav,data) {
    if(!selectedFile(file))return {text,rows:[]}; // Item, Block and block states unchanged.
    const base=stripNavigation(text), rows=[], usedNs=new Set();
    const namespaces=[...base.matchAll(/^namespace (\w+)\s*\{/gm)];
    const expected=[...base.matchAll(/^    export function [\w$]+\(/gm)].length;
    const re=/^((?:    \/\/%[^\r\n]*\r?\n)+)    export function ([\w$]+)\(([^\r\n)]*)\):([^\r\n{]+)\{[^{}]*?\}/gm;
    let nsIndex=0,count=0;
    const annotated=base.replace(re,(fragment,annotations,name,params,type,offset)=>{
        count++;
        while(nsIndex+1<namespaces.length&&namespaces[nsIndex+1].index<offset)nsIndex++;
        const ns=namespaces[nsIndex]?.[1],kind=kindFor(ns);
        assert(kind,file+': '+ns);
        if(/\bblockHidden=true\b/.test(annotations))return fragment;
        assert(/\bblockId=/.test(annotations),'Missing block ID '+ns+'.'+name);
        if(params.trim()) {
            assert(['entity_event','spawn_event'].includes(kind)&&name==='custom'&&params==='eventId: string','Unexpected direct input '+name);
            return fragment;
        }
        const literals=fragment.slice(fragment.indexOf('return ')).match(/"(?:[^"\\]|\\.)*"/g);
        assert(literals?.length===1,'Expected literal return '+name);
        const id=JSON.parse(literals[0]);
        let owner;
        if(kind==='entity_event'||kind==='spawn_event'){
            const label=JSON.parse(annotations.match(/\/\/% block=("(?:[^"\\]|\\.)*")/)[1]);
            const suffix=(kind==='entity_event'?' event ':' spawn event ')+id;
            assert(label.endsWith(suffix),'Invalid event label '+label);
            const token=label.slice(0,-suffix.length);
            owner=token.includes(':')?token:'minecraft:'+token;
        }
        const child=nav.fixed.children[kind];
        const oldGroup=annotations.match(/\bgroup="([^"]+)"/)?.[1];
        const semantic=nav.fixed.existingGroups[kind]?oldGroup:choose(nav,data,{kind,id,owner});
        assert(nav.orders[kind].includes(semantic),kind+' invalid semantic group '+semantic);
        const subcategory=child?child.name:semantic;
        const group=child?(kind==='gamerule'?semantic+' - '+data.rules.get(id):semantic):oldGroup;
        if(child)assert(nav.fixedGroups.includes(group),kind+' invalid fixed-ID group '+group);
        const blockId=annotations.match(/\bblockId=([\w$-]+)/)[1];
        rows.push({kind,ns,name,id,owner,subcategory,semantic,group,blockId});
        if(!child)usedNs.add(ns);
        const nl=annotations.includes('\r\n')?'\r\n':'\n';
        const body=child?fragment.replace(/\bgroup="[^"]+"/,'group='+JSON.stringify(group)):fragment;
        assert(!child||oldGroup,kind+' missing original group');
        return '    //% subcategory='+JSON.stringify(subcategory)+nl+
            (child?'    //% blockNamespace='+nav.fixed.namespace+nl:'')+body;
    });
    assert.equal(count,expected,file+': unexpected generated structure');
    assert(rows.length>0,file+': empty generated Registry');
    assert.equal(new Set(rows.map(r=>r.blockId)).size,rows.length,'Duplicate block IDs');
    const counts=new Map();
    for(const row of rows){
        const key=row.ns+'/'+row.subcategory,n=(counts.get(key)||0)+1;
        const direct=nav.fixed.children[row.kind]?.directCount||0;
        assert(n+direct<=nav.config.maxFlyoutBlocks,'Registry navigation budget exceeded: '+key+' ('+(n+direct)+')');
        counts.set(key,n);
    }
    // Animation contains a second, legacy hidden namespace declaration.
    // Only its first (public reporter) declaration receives the order.
    const emitted=new Set();
    const result=annotated.replace(/^namespace (\w+)\s*\{/gm,(line,ns)=>{
        if(!usedNs.has(ns)||emitted.has(ns))return line;
        emitted.add(ns);
        return "//% subcategories='"+JSON.stringify(nav.orders[kindFor(ns)])+"'\n"+line;
    });
    return {text:result,rows};
}
function navigationLabels(nav,scope) {
    const kinds=scope==='core'?coreKinds:scope==='b4'?b4Kinds:[...coreKinds,...b4Kinds];
    const labels=new Map();
    const add=(name,label,type)=>{
        const key='{id:'+type+'}'+name;
        labels.set(key,{name,key,ko:label.ko,ja:label.ja});
    };
    for(const kind of kinds){
        const child=nav.fixed.children[kind];
        if(!child){
            for(const g of nav.orders[kind])add(g,nav.config.categories[g],'subcategory');
            continue;
        }
        add(child.name,child,'subcategory');
        if(nav.fixed.existingGroups[kind]){
            if(kind==='fog')add('Other / Unknown',{ko:'기타·미확인',ja:'その他・未確認'},'group');
            continue; // Existing Fog/Camera group translations stay intact.
        }
        for(const g of nav.orders[kind]){
            const cat=nav.config.categories[g];
            if(kind==='gamerule'){
                for(const [type,tr] of Object.entries(nav.fixed.ruleTypes)){
                    add(g+' - '+type,{ko:cat.ko+' · '+tr.ko,ja:cat.ja+'・'+tr.ja},'group');
                }
            }else add(g,cat,'group');
        }
    }
    return [...labels.values()];
}
module.exports={rel,loadNavigation,metadata,choose,decorateNavigation,stripNavigation,navigationLabels,coreKinds,b4Kinds,nsFor};
