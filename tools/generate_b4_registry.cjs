#!/usr/bin/env node
'use strict';
/** B4-only registry generation; does not read or write legacy Registry outputs. */
const fs = require('node:fs');
const path = require('node:path');
const args=process.argv.slice(2);
const rootIndex=args.indexOf('--root');
const root = rootIndex>=0 ? path.resolve(args[rootIndex+1]||'') : path.resolve(__dirname, '..');
const source = path.join(root, 'registry/source/bedrock');
const out = path.join(root, 'src/libraries');
const check = args.includes('--check');
const allowed = rootIndex>=0 ? args.filter((_,i)=>i!==rootIndex&&i!==rootIndex+1) : args;
if (allowed.some(a => a!=='--check') || (rootIndex>=0&&!args[rootIndex+1])) {
  console.error('Usage: node tools/generate_b4_registry.cjs [--check]'); process.exit(2);
}
function load(file, kind) {
  const json = JSON.parse(fs.readFileSync(path.join(source, file), 'utf8'));
  if (!Array.isArray(json.items) || json.items.length === 0) throw Error(`${file}: non-empty items required`);
  const seen = new Set();
  for (const item of json.items) {
    if (typeof item !== 'string' || !item.trim() || item !== item.trim()) throw Error(`${file}: invalid entry ${JSON.stringify(item)}`);
    const pattern = kind === 'camera' || kind === 'fog' ? /^[a-z0-9_.-]+:[a-z0-9_.\/-]+$/ : /^[a-zA-Z0-9_.:\/-]+$/;
    if (!pattern.test(item)) throw Error(`${file}: unsupported ID ${item}`);
    if (seen.has(item)) throw Error(`${file}: duplicate ID ${item}`);
    seen.add(item);
  }
  return json.items;
}
function local(id) { return id.includes(':') ? id.split(':').slice(1).join(':') : id; }
function camel(id) {
  const pieces = local(id).split(/[^A-Za-z0-9]+/).filter(Boolean);
  if (!pieces.length) throw Error('Could not derive a function name: '+id);
  let name = pieces[0].toLowerCase() + pieces.slice(1).map(x=>x[0].toUpperCase()+x.slice(1)).join('');
  if (/^[0-9]/.test(name)) name = 'id'+name;
  if (['default','class','function','delete','new','return','constructor','set','get','custom','controller','free'].includes(name)) name += 'Value';
  return name;
}
function token(id) { return local(id).replace(/[^A-Za-z0-9]+/g,'_').replace(/^_+|_+$/g,'').toLowerCase(); }
const cameraLegacy = new Map([
 ['minecraft:first_person','firstPerson'],['minecraft:third_person','thirdPerson'],
 ['minecraft:third_person_front','thirdPersonFront'],['minecraft:free','free'],
 ['minecraft:fixed_boom','fixedBoom'],['minecraft:follow_orbit','followOrbit'],
 ['minecraft:control_scheme_camera','controlSchemeCamera']]);
const fogLegacy = new Map([['minecraft:fog_default','fogDefault'],['minecraft:fog_plains','fogPlains'],['minecraft:fog_desert','fogDesert']]);
const animationLegacy = new Map([['animation.creeper.swelling','creeperSwelling']]);
function validateNames(entries, fn, bid, label) {
  const names = new Set(), ids = new Set();
  for (const entry of entries) {
    const name = fn(entry), blockId = bid(entry);
    if (!/^[a-zA-Z_$][\w$]*$/.test(name)) throw Error(`${label}: invalid function name ${name}`);
    if (names.has(name)) throw Error(`${label}: function collision ${name}`);
    if (ids.has(blockId)) throw Error(`${label}: block ID collision ${blockId}`);
    names.add(name);ids.add(blockId);
  }
}
function camera(entries) {
 const fn = id=>cameraLegacy.get(id)||camel(id);
 const bid = id=>'mcfunction_camera_library_'+token(id);
 validateNames(entries,fn,bid,'camera');
 const lines=['/** AUTO-GENERATED reporters from registry/source/bedrock/camera_presets.json. */','namespace MCFunctionCameraPresetLibrary {'];
 entries.forEach((id,i)=>{
    lines.push(`    //% group="Built-in" weight=${Math.max(50,98-i)}`);
    lines.push(`    //% blockId=${bid(id)}`);
    lines.push(`    //% block="camera ${id}"`);
    lines.push(`    export function ${fn(id)}(): Command.CameraPresetValue {`);
    lines.push(`        return new Command.CameraPresetValue(${JSON.stringify(id)});`);
    lines.push('    }');
 });
 lines.push('}','');return lines.join('\n');
}
/** Official client_entity references are authoring hints, not /playanimation capability claims. */
function ownerCatalog() {
 const file=path.join(root,'registry/derived/bedrock/animation_owner_links.json');
 if(!fs.existsSync(file))return {animations:{},controllers:{}};
 const data=JSON.parse(fs.readFileSync(file,'utf8'));
 if(data.schemaVersion!==1 || !data.animations || !data.controllers) throw Error('Invalid official animation owner link metadata');
 for(const group of [data.animations,data.controllers]) {
   if(typeof group!=='object' || Array.isArray(group))throw Error('Invalid owner ID mapping');
   for(const [id,owners] of Object.entries(group)) {
     if(!/^(animation\.|controller\.animation\.)[a-zA-Z0-9_.:\/-]+$/.test(id) || !Array.isArray(owners) || !owners.length || owners.some(o=>typeof o!=='string'||!/^[a-z0-9_.-]+:[a-z0-9_.-]+$/.test(o)) || new Set(owners).size!==owners.length)
       throw Error('Invalid animation owner mapping for '+id);
   }
 }
 return data;
}
function entityGroup(entityId) {
 return entityId.split(':').slice(1).join(':').split(/[_\-]+/).filter(Boolean).map(s=>s[0].toUpperCase()+s.slice(1)).join(' ');
}
function assignedGroup(id,owners) {
 const set=owners[id]||[];
 return set.length===1?entityGroup(set[0]):set.length>1?'Shared / Common':'Unmapped';
}
function groupList(entries,owners) {
 return ['Direct Input', ...new Set(entries.map(id=>assignedGroup(id,owners)))].filter(g=>g!=='Shared / Common'&&g!=='Unmapped').concat(
  entries.some(id=>assignedGroup(id,owners)==='Shared / Common')?['Shared / Common']:[],
  entries.some(id=>assignedGroup(id,owners)==='Unmapped')?['Unmapped']:[]);
}
function groupMetadata(groups) {return "//% groups='"+JSON.stringify(groups)+"'";}
function ownerChecks(catalog,animations,controllers) {
 // References may include IDs defined in other RP sources or bundled extensions;
 // never mistake missing entries for an error or silently invent a catalog item.
 const knownA=new Set(animations),knownC=new Set(controllers);
 const mappedA=Object.keys(catalog.animations).filter(id=>knownA.has(id)).length;
 const mappedC=Object.keys(catalog.controllers).filter(id=>knownC.has(id)).length;
 if(Object.keys(catalog.animations).length||Object.keys(catalog.controllers).length)
   console.log(`ANIMATION OWNER LINKS: matched animation ${mappedA}/${animations.length}, controller ${mappedC}/${controllers.length}`);
}
function animation(entries, owners) {
 const fn=id=>animationLegacy.get(id)||camel(id);
 const bid=id=>'mcfunction_animation_reference_'+token(id).replace(/^animation_/,'');
 validateNames(entries,fn,bid,'animation');
 const groups=groupList(entries,owners);
 const lines=['/** AUTO-GENERATED: original block IDs preserved; grouping derived from Mojang vanilla client_entity references. */',groupMetadata(groups),'namespace MCFunctionAnimationLibrary {'];
 entries.forEach((id,i)=>{
   lines.push(`    //% group=${JSON.stringify(assignedGroup(id,owners))} weight=${Math.max(50,90-i)}`);
   lines.push(`    //% blockId=${bid(id)}`);
   lines.push(`    //% block="${id}${id==='animation.creeper.swelling'?' (creeper)':''}"`);
   lines.push(`    export function ${fn(id)}(): AnimationValue {`);
   lines.push(`        return new AnimationValue(${JSON.stringify(id)});`);
   lines.push('    }');
 });
 lines.push('}','');return lines.join('\n');
}
function animationControllers(entries,owners) {
 const fn=id=>{const v=camel(id.replace(/^controller\.animation\./,''));return 'animationController'+v[0].toUpperCase()+v.slice(1);};
 const legacyBid=id=>'mcfunction_animation_controller_reference_'+token(id).replace(/^controller_animation_/,'');
 const newBid=id=>'mcfunction_animation_controller_library_'+token(id).replace(/^controller_animation_/,'');
 validateNames(entries,fn,legacyBid,'legacy animation controller');
 validateNames(entries,fn,newBid,'new animation controller');
 const groups=groupList(entries,owners);
 const lines=['/** Backward-compatibility: old controller APIs and block IDs stay callable, but are hidden from the new toolbox. */','namespace MCFunctionAnimationLibrary {'];
 entries.forEach(id=>{
   lines.push(`    //% blockHidden=true`);
   lines.push(`    //% blockId=${legacyBid(id)}`);
   lines.push(`    //% block="${id}"`);
   lines.push(`    export function ${fn(id)}(): ControllerValue {`);
   lines.push(`        return new ControllerValue(${JSON.stringify(id)});`);
   lines.push('    }');
 });
 lines.push('}','');
 lines.push('/** Separate MakeCode category for official animation controllers. */',groupMetadata(groups),'namespace MCFunctionAnimationControllerLibrary {');
 entries.forEach((id,i)=>{
   lines.push(`    //% group=${JSON.stringify(assignedGroup(id,owners))} weight=${Math.max(50,90-i)}`);
   lines.push(`    //% blockId=${newBid(id)}`);
   lines.push(`    //% block="${id}"`);
   lines.push(`    export function ${fn(id)}(): MCFunctionAnimationLibrary.ControllerValue {`);
   lines.push(`        return new MCFunctionAnimationLibrary.ControllerValue(${JSON.stringify(id)});`);
   lines.push('    }');
 });
 lines.push('}','');return lines.join('\n');
}
/** Optional official fog media metadata: never synthesize a field from the ID name. */
function fogMediaCatalog(){
 const file=path.join(root,'registry/derived/bedrock/fog_media.json');
 if(!fs.existsSync(file))return {};
 const data=JSON.parse(fs.readFileSync(file,'utf8'));
 if(data.schemaVersion!==1 || !data.entries || typeof data.entries!=='object' || Array.isArray(data.entries))
   throw Error('Invalid fog media registry metadata');
 const valid=['air','weather','water','lava','lava_resistance','powder_snow'];
 for(const [id,row] of Object.entries(data.entries)){
   if(id!==row?.id || !/^[a-z0-9_.-]+:[a-z0-9_.\/-]+$/.test(id))throw Error('Invalid fog media ID: '+id);
   for(const field of ['distance','volumetric','volumetricScattering']){
     if(!Array.isArray(row[field]) || row[field].some(x=>!valid.includes(x)) || new Set(row[field]).size!==row[field].length)
       throw Error('Invalid fog media field for '+id+': '+field);
   }
 }
 return data.entries;
}
function fogTooltip(id,metadata){
 const row=metadata[id];
 if(!row)return 'Mojang usage metadata unavailable; check the installed resource pack and game version.';
 const toText=list=>list.length?list.join(', '):'none specified';
 return 'Mojang Vanilla RP; distance: '+toText(row.distance)+'; volumetric density: '+
   toText(row.volumetric)+'; media coefficients: '+toText(row.volumetricScattering)+
   '. These are JSON fields, not proof of in-game rendering; missing types can inherit another fog layer.';
}
/* B4 FOG ENVIRONMENT GROUPS v2 — exact media combinations, one reporter per ID. */
const FOG_ENVIRONMENT_GROUPS = ['Direct Input','Air + Water','Water Only',
  'Air + Water + Weather','Lava Included','Powder Snow','Other / Unknown'];
/** Official resource JSON fields are authoring metadata, not evidence of Education rendering. */
function fogEnvironmentGroup(id,media) {
 const row=media[id];
 if(!row)return 'Other / Unknown';
 const set=new Set([...row.distance,...row.volumetric,...row.volumetricScattering]);
 const exact=(fields)=>set.size===fields.length&&fields.every(field=>set.has(field));
 if(exact(['water']))return 'Water Only';
 if(exact(['powder_snow']))return 'Powder Snow';
 if(exact(['air','water']))return 'Air + Water';
 if(exact(['air','water','weather']))return 'Air + Water + Weather';
 const lavaTypes=['air','water','weather','lava','lava_resistance'];
 if((set.has('lava')||set.has('lava_resistance')) &&
     [...set].every(field=>lavaTypes.includes(field))) return 'Lava Included';
 // Preserve unsupported/future combinations without guessing their intended environment.
 return 'Other / Unknown';
}
function fog(entries) {
 const fn=id=>fogLegacy.get(id)||camel(id);
 const bid=id=>'mcfunction_fog_builtin_'+token(id).replace(/^fog_/,'');
 validateNames(entries,fn,bid,'fog');
 const media=fogMediaCatalog();
 const activeGroups=new Set(entries.map(id=>fogEnvironmentGroup(id,media)));
 const orderedGroups=FOG_ENVIRONMENT_GROUPS.filter(group=>group==='Direct Input'||activeGroups.has(group));
 const lines=['/** AUTO-GENERATED reporters from registry/source/bedrock/fogs.json. */',
   groupMetadata(orderedGroups), 'namespace MCFunctionFogLibrary {'];
 entries.forEach((id,i)=>{
   const group=fogEnvironmentGroup(id,media);
   lines.push(`    //% group=${JSON.stringify(group)} weight=${Math.max(50,90-i)}`);
   lines.push(`    //% blockId=${bid(id)}`);
   lines.push(`    //% block="fog ${id}"`);
   if(media[id])lines.push(`    //% tooltip=${JSON.stringify(fogTooltip(id,media))}`);
   lines.push(`    export function ${fn(id)}(): FogValue { return new FogValue(${JSON.stringify(id)}); }`);
 });
 lines.push('}','');return lines.join('\n');
}
const animations=load('animations.json','animation');
const controllers=load('animation_controllers.json','controller');
const ownerMap=ownerCatalog();
ownerChecks(ownerMap,animations,controllers);
const plans=[
 ['camera_preset_library.generated.ts',camera(load('camera_presets.json','camera'))],
 ['animation_library.generated.ts',animation(animations,ownerMap.animations) + animationControllers(controllers,ownerMap.controllers)],
 ['fog_library.generated.ts',fog(load('fogs.json','fog'))]
];
const {metadata,decorate,planRegistryHelp,applyRegistryHelp}=require('./sync_registry_help.cjs');
const helpMetadata=metadata(root,'b4');
const nav=require('./registry_navigation.cjs');
// The editorial policy belongs to the generator; owner metadata belongs to the
// staged candidate (never read live owner links during an isolated update).
const navigation=nav.loadNavigation(path.resolve(__dirname,'..'));
const navigationMetadata=nav.metadata(root,'b4');
let changes=0;
for(const [file,raw] of plans){
 const expected=nav.decorateNavigation(file,decorate(file,raw,helpMetadata).text,navigation,navigationMetadata).text;
 const target=path.join(out,file),actual=fs.existsSync(target)?fs.readFileSync(target,'utf8'):null;
 if(actual!==expected){
   changes++; console.log(`${check?'OUTDATED':'GENERATED'} ${path.relative(root,target)}`);
   if(!check) {fs.mkdirSync(out,{recursive:true});fs.writeFileSync(target,expected,'utf8');}
 } else {console.log(`UNCHANGED ${path.relative(root,target)}`);}
}
console.log(`${check?'Check':'Generation'} finished: ${changes} changed; legacy registry outputs untouched.`);
if(check && changes) process.exitCode=1;
// --root is used for isolated candidate generation without an extension
// manifest or locale resources. Only sync labels in the live extension.
if(rootIndex < 0 && !(check && changes)) {
  const {planRegistryLabels, applyRegistryLabels} = require('./sync_registry_labels.cjs');
  const localeChanges = applyRegistryLabels(planRegistryLabels({root, scope:'b4'}),check);
  if(check && localeChanges) process.exitCode=1;
  const helpChanges=applyRegistryHelp(planRegistryHelp({root,scope:'b4'}),check);
  if(check && helpChanges) process.exitCode=1;
}
