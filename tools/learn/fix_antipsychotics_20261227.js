// One-off correction to the reviewed antipsychotics lesson, approved by Isay on 2026-12-27 ("Fix 1-3 and 5").
// Run from PsychDrugs/: node ../pd-dev/tools/learn/fix_antipsychotics_20261227.js   (safe to run twice)
// Metabolic track: "Others: weigh often" overstated it. Only the olanzapine entry gives a monthly weight check; some others say "often" with no interval (checker report: research/fixes-2026-12-27b/CHECK.md).
const fs=require('fs'),path=require('path');global.window={};const root=process.cwd();
require(path.join(root,'data','learn.js'));
const L=window.PD_LEARN,T=L.classes.antipsychotics.monitoring.tracks.filter(t=>t.id==='metabolic')[0],log=[];
const M13='Olanzapine: weight every month. Some other entries ask for weight often, without giving an interval';
T.steps.forEach(s=>{if(s.when==='Months 1 to 3'&&s.what!==M13){s.what=M13;log.push('months 1 to 3');}
 if(s.when==='At 12 weeks'&&s.what==='Glucose or HbA1c, and lipids'){s.what='Weight, glucose or HbA1c, and lipids';log.push('12 weeks');}
 if(s.what==='Glucose and lipids every year, sooner if weight is rising. Olanzapine: weight every 3 months'){s.what='Weight, glucose and lipids every year, sooner if weight is rising. Olanzapine: weight every 3 months';log.push('after that');}});
const n='The 12-week and yearly checks are the schedule in the olanzapine, quetiapine, risperidone, paliperidone and aripiprazole entries. Only the olanzapine entry asks for weight every month at first. Other entries differ: some say often or periodically, some give no timing and some do not mention weight.';
if(T.note!==n){T.note=n;log.push('note');}
const f=path.join(root,'data/learn.js'),head=fs.readFileSync(f,'utf8').split('window.PD_LEARN')[0];
fs.writeFileSync(f,head+'window.PD_LEARN = '+JSON.stringify(L,null,1)+';\n');console.log(log.length?log.join('\n'):'nothing to change');
