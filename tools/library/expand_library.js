// Library expansion for PsychDrugs. Run from PsychDrugs/: node ../pd-dev/tools/library/expand_library.js  -> data/library-more.js
// Reads tools/library/expand/*.json (written from open sources by topic name only; no text from Isay's Stahl app was given to the writers).
// `ev` notes stay in the JSON for checkers and are not shipped. Sections keep the status they already have; new ones are draft.
const fs=require('fs'),path=require('path');global.window={};const root=process.cwd(),dir=path.join(__dirname,'expand'),err=[];
require(path.join(root,'data/drugs.js'));require(path.join(root,'data/library.js'));const D=window.PD,L=window.PD_LIB,BY={};
D.drugs.forEach(d=>{if(d.status==='reviewed'&&!d.historical)BY[d.id]=d;});
const J=f=>JSON.parse(fs.readFileSync(path.join(dir,f+'.json'),'utf8'));
const src={},items=[];const byUrl={},alias={};Object.entries(L.src).forEach(([k,v])=>byUrl[norm(v[1])]=k);
function norm(u){return u.replace(/^https?:\/\/(www\.)?/,'').replace(/\/$/,'').toLowerCase();}
function addSrc(S){for(const k in S){const n=norm(S[k][1]);if(byUrl[n]){alias[k]=byUrl[n];continue;}byUrl[n]=k;src[k]=S[k];}}
const files=fs.readdirSync(dir).filter(f=>/^[a-hjkl]\.json$/.test(f)).map(f=>f[0]).sort();
files.forEach(f=>{const j=J(f);addSrc(j.sources);items.push(...j.items);});const X=J('i'),FX=require(path.join(dir,'fixes.js'));addSrc(X.sources);addSrc(FX.sources);
if(fs.existsSync(path.join(dir,'k-mon.json'))){const m=J('k-mon');addSrc(m.sources);X.monitoring.push(...m.rows);}
// l.json rewrites rows of g.json; later files win
const last=new Map();items.forEach(o=>last.set(o.kind+(o.of||'')+o.id,o));items.length=0;items.push(...last.values());
const used=new Set();items.forEach(o=>{const k=o.kind==='more'?(o.of==='target'?'more':'mnt'):o.kind,x=(FX[k]||{})[o.id];if(!x)return;used.add(k+o.id);const {f,add,...r}=x;Object.assign(o,r);for(const n in f||{})o.facts[n]=f[n];if(add)o.facts.push(...add);});
['target','more','nt','circuit'].forEach(k=>Object.keys(FX[k]||{}).forEach(i=>used.has(k+i)||err.push('fix not used '+k+' '+i)));
const K=a=>[...new Set((a||[]).map(k=>alias[k]||k))].map(k=>{if(!src[k]&&!L.src[k])err.push('source '+k);return k;});
const F=a=>(a||[]).map(f=>({t:f.t,s:K(f.s)})),PR=a=>(a||[]).map(p=>({n:p.n,r:p.r,s:K(p.s)}));
const clean=o=>{Object.keys(o).forEach(k=>{if(o[k]==null||(Array.isArray(o[k])&&!o[k].length&&!['nts','targets'].includes(k)))delete o[k];});return o;};
const dg=o=>{const r={};for(const d in o||{}){if(BY[d])r[d]=o[d];}return r;};
const targets=[],nts=[],circuits=[],more={nts:{},targets:{}};
for(const o of items){
 if(o.kind==='target')targets.push(clean({id:o.id,name:o.name,fam:o.fam,nt:o.nt,sum:o.sum.replace(/\*\*/g,''),loc:o.loc,signal:o.signal,stim:o.stim,block:o.block,facts:F(o.facts),drugs:dg(o.drugs),others:o.others,s:K(o.s)}));
 else if(o.kind==='nt')nts.push(Object.assign(clean({id:o.id,name:o.name,abbr:o.abbr,aka:o.aka,sum:o.sum,make:o.make,end:o.end,rec:o.rec,paths:PR(o.paths),receptors:PR(o.receptors),facts:F(o.facts),s:K(o.s)}),{clinic:o.clinic||[],targets:o.targets||[]}));
 else if(o.kind==='circuit')circuits.push({id:o.id,full:1,group:o.group,sym:o.sym,cir:o.cir.replace(/\*\*/g,''),idea:o.idea,nts:o.nts||[],aim:o.aim,targets:o.targets||[],s:K(o.s),...(o.from?{from:o.from}:{})});
 else if(o.kind==='more')more[o.of==='nt'?'nts':'targets'][o.id]=clean({loc:o.loc,signal:o.signal,paths:PR(o.paths),receptors:PR(o.receptors),facts:F(o.facts),others:o.others,s:K(o.s)});
}
const T=new Set(L.targets.concat(targets).map(t=>t.id)),N=new Set(L.nts.concat(nts).map(t=>t.id)),ids=new Set();
[['t',L.targets.concat(targets)],['n',L.nts.concat(nts)],['c',L.circuits.concat(circuits)]].forEach(([p,a])=>a.forEach(x=>{if(ids.has(p+x.id))err.push('dup '+p+x.id);ids.add(p+x.id);}));
targets.forEach(t=>{if(t.nt&&!N.has(t.nt))err.push('nt of '+t.id);});nts.concat(circuits).forEach(c=>{(c.targets||[]).forEach(x=>T.has(x)||err.push('target '+x+' in '+c.id));(c.nts||[]).forEach(x=>N.has(x)||err.push('nt '+x+' in '+c.id));});
Object.keys(more.targets).forEach(x=>T.has(x)||err.push('more '+x));Object.keys(more.nts).forEach(x=>N.has(x)||err.push('more '+x));
const had=new Set(L.nbn.flatMap(r=>r.drugs)),nbn=(()=>{const o=[],m={};X.nbn.forEach(r=>r.drugs.forEach(d=>{const x=Object.assign({},r,(FX.nbn||{})[d]||{}),k=[x.old,x.dom,x.mode,x.official].join('|');if(!m[k])o.push(m[k]={...x,drugs:[]});m[k].drugs.push(d);}));return o;})().map(r=>({old:r.old,dom:r.dom,mode:r.mode,drugs:r.drugs.filter(d=>BY[d]&&!had.has(d)&&had.add(d)),official:!!r.official,s:K(r.s)})).filter(r=>r.drugs.length);
nbn.forEach(r=>{if(r.official&&!r.s.length)err.push('nbn unsourced '+r.drugs);});
const occupancy={};for(const k in X.occupancy){const o=X.occupancy[k];o.src=K(o.src);let at=0;o.bands.forEach(b=>{if(b.from!==at)err.push('band '+k);at=b.to;});if(at!==100)err.push('band end '+k);o.notes=o.notes||[];if(!T.has(k))err.push('occ '+k);occupancy[k]=o;}
const monitoring={};X.monitoring.forEach(r=>{(monitoring[r.list]=monitoring[r.list]||[]).push({p:r.p,b:r.b||'',e:r.e||'',o:r.o||'',a:r.a||'',s:K(r.s)});});
const t=X.thalamic,pathway={path:{id:'thalamic',label:'Thalamic',from:t.from,to:t.to,role:t.role},text:t.text,src:K(t.s)};
const f=path.join(root,'data/library-more.js');let st={};if(fs.existsSync(f)){require(f);st=(window.PD_LIB2||{}).status||{};}
const status={};['nts','targets','circuits','nbn','monitoring','diagrams'].forEach(k=>status[k]=st[k]||'draft');
// one spelling, and no remarks about the writing itself
const spell=o=>{if(typeof o==='string')return o.replace(/\bNoradrenaline/g,'Norepinephrine').replace(/\bnoradrenaline/g,'norepinephrine').replace(/\b([Aa])drenaline/g,(m,a)=>a==='A'?'Epinephrine':'epinephrine');if(Array.isArray(o))return o.map(spell);if(o&&typeof o==='object'){for(const k in o)if(k!=='aka')o[k]=spell(o[k]);}return o;};
[nts,targets,circuits,nbn,monitoring,occupancy,more].forEach(spell);
[nts,targets,circuits,more.nts,more.targets].forEach(a=>Object.values(a).forEach(o=>{const t=JSON.stringify(o);const m=t.match(/.{30}\b(the|this|cited|these) (cited )?(source|review)s?\b.{20}/i);if(m)console.warn('wording?',o.id||'',m[0]);}));
circuits.forEach(c=>(c.from||[]).forEach(d=>BY[d]||err.push('from '+d)));
const body={nts,targets,circuits,nbn,monitoring,occupancy,pathway,more},all=JSON.stringify(body);if(/kaplan|sadock|stahl|—/i.test(all+JSON.stringify(src)))err.push('banned text');
Object.keys(src).forEach(k=>{if(!all.includes('"'+k+'"'))delete src[k];});
if(err.length){console.error([...new Set(err)].join('\n'));process.exit(1);}
fs.writeFileSync(f,'/* Library expansion, joined onto data/library.js by js/libmerge.js. Built by tools/library/expand_library.js on the learn-tools branch: edit there.\n   Written for this app from the open sources in `src`; every fact names its own. No textbook text.\n   status per section: draft until Isay marks it reviewed; store builds leave drafts out. */\nwindow.PD_LIB2 = '+JSON.stringify({status,src,...body})+';\n');
console.log('ok',nts.length,'transmitters,',targets.length,'targets,',circuits.length,'circuits,',nbn.reduce((n,r)=>n+r.drugs.length,0),'NbN drugs,',Object.keys(more.targets).length+'+'+Object.keys(more.nts).length,'deepened,',Object.keys(src).length,'new sources');
