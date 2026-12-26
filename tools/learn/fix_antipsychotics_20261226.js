// One-off corrections to the reviewed antipsychotics lesson, approved by Isay on 2026-12-26 ("Yes to all").
// Run from PsychDrugs/: node ../pd-dev/tools/learn/fix_antipsychotics_20261226.js   (safe to run twice)
// The pilot parts (boxed, depots) have no builder, so they are patched in data/learn.js. Statuses and dates are not touched.
const fs=require('fs'),path=require('path');global.window={};const root=process.cwd();
['drugs','learn'].forEach(f=>require(path.join(root,'data',f+'.js')));
const D=window.PD,L=window.PD_LEARN,C=L.classes.antipsychotics,log=[];
// 1. boxed card: every reviewed, current antipsychotic whose entry has no boxed warning
const none=D.drugs.filter(d=>d.cls==='antipsychotics'&&d.status==='reviewed'&&!d.historical&&!d.kind&&!d.boxed.length).map(d=>d.id).sort();
if(JSON.stringify(C.boxed.none)!==JSON.stringify(none)){log.push('boxed.none '+C.boxed.none.length+' -> '+none.length);C.boxed.none=none;}
// 2. depots: unit for creatinine clearance
C.depots.forEach(d=>{if(d.extra==='Injections not recommended if CrCl is under 50'){d.extra='Injections not recommended if creatinine clearance is under 50 mL/min';log.push('depot '+d.drug);}});
// 3. interactions: the QT pair read oddly
C.interactions.pairs.forEach(p=>{if(p.a==='Two QT-prolonging drugs'&&p.b==='each other'){p.a='Any QT-prolonging antipsychotic';p.b='another QT-prolonging drug';log.push('QT pair');}});
const f=path.join(root,'data/learn.js'),head=fs.readFileSync(f,'utf8').split('window.PD_LEARN')[0];
fs.writeFileSync(f,head+'window.PD_LEARN = '+JSON.stringify(L,null,1)+';\n');console.log(log.length?log.join('\n'):'nothing to change');
