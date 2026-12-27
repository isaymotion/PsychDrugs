// Learn pass 3 content: Cognitive enhancers and anti-amyloid drugs, a whole-class lesson (cholinesterase inhibitors,
// memantine and the fixed combination, anti-amyloid antibodies). Historical entries (tacrine, aducanumab) are left out.
// Run from PsychDrugs/:
//   node ../pd-dev/tools/learn/pass3_cognitive.js [--live]            first run; --live writes a NEW lesson as reviewed today (Manila time), else draft
//   node ../pd-dev/tools/learn/pass3_cognitive.js --force [--keep]    rewrite; --keep: keep the statuses and dates found, for corrections Isay approved
// Writes classes['cognitive'] into data/learn.js. Every line comes from the reviewed entries named in `from`
//. Refuses to overwrite a lesson or part marked reviewed unless --force.
const fs=require('fs'),path=require('path');global.window={};const root=process.cwd();
['drugs','learn','library','library-more'].forEach(f=>require(path.join(root,'data',f+'.js')));
const D=window.PD,L=window.PD_LEARN,LIB=window.PD_LIB,ID='cognitive',TP='Cognitive enhancers and anti-amyloid drugs',BY={},err=[];
D.drugs.forEach(d=>{if(d.cls===ID&&d.status==='reviewed'&&!d.historical&&!d.kind)BY[d.id]=d;});
const ALL=Object.keys(BY);
const src=ids=>ids.map(i=>{if(!BY[i]){err.push('source '+i);return null;}const s=BY[i].sources[0];return{label:s.label,url:s.url};}).filter(Boolean);
// a particular source of one entry, found by a word in its label (guidelines, NHS pages)
const sx=(i,re)=>{const s=((BY[i]||{}).sources||[]).find(x=>re.test(x.label));if(!s){err.push('source '+i+' '+re);return{};}return{label:s.label,url:s.url};};
const lib=k=>{const s=LIB.src[k]||window.PD_LIB2.src[k];if(!s){err.push('lib '+k);return{};}return{label:s[0],url:s[1]};};
const LIVE=process.argv.includes('--live')&&!L.classes[ID],TODAY=new Date(Date.now()+8*3600e3).toISOString().slice(0,10);
const draft=o=>Object.assign({status:LIVE?'reviewed':'draft',reviewed:LIVE?TODAY:null},o);
// w: [[wrong option, why not]...]; the right answer moves by a fixed rotation; options that are drug names get their id
const nameId={};ALL.forEach(i=>nameId[BY[i].name]=i);
const opt=t=>nameId[t]?{t,drug:nameId[t]}:{t};
function Q(id,pool,topic,stem,right,w,why,from,x){
  const n=(+id.match(/\d+$/)[0])%4,o=w.map(a=>opt(a[0])),wn=w.map(a=>a[1]||'');o.splice(n,0,opt(right));wn.splice(n,0,'');
  if(w.length!==3)err.push(id+' options');
  return Object.assign({id,pool,topic:topic+': '+TP,kind:'fact',stem,options:o,answer:n,why,whyNot:wn,from},x||{});
}
const CHEI=['donepezil','galantamine','rivastigmine'],NMDA=['memantine','memantine-donepezil'],AMY=['lecanemab','donanemab'];
const FIX='memantine-donepezil',CHOL=CHEI.concat([FIX]),SEV=['donepezil','memantine',FIX,'rivastigmine'],RESTART=['galantamine','rivastigmine'],KID=['galantamine','memantine',FIX];
const boxed={sharedLabel:'No shared box',shared:'There is **no box for the whole class**. 2 of the 7 drugs here have a US boxed warning: the two anti-amyloid antibodies. **No box does not mean no serious risk**: cholinesterase inhibitors can slow the heart and cause fainting and GI bleeding.',
 exceptions:[{drugs:AMY,text:'**ARIA** (brain oedema and haemorrhage on MRI), including haemorrhage over 1 cm, **can be fatal**. **ApoE4 homozygotes** have a higher risk: **test ApoE4 before treatment**. ARIA can look like a stroke: **exclude ARIA first** before giving a thrombolytic. **In the EU** they are not used with two ApoE4 copies, and are not started in anyone on an anticoagulant.'}],
 none:ALL.filter(i=>!AMY.includes(i)),sources:src(AMY)};

const M=(n,title,text,drugs,more)=>({id:'cg-mk-'+String(n).padStart(2,'0'),title,text,drugs,sources:src(drugs).concat(more||[])});
const mustKnow=[
 M(1,'What they do and which stages','Cholinesterase inhibitors raise {{acetylcholine}} in the brain. Labelled stages of Alzheimer dementia: donepezil {{mild, moderate and severe}}; galantamine {{mild to moderate}}; rivastigmine capsules and solution mild to moderate, but its patch {{mild to severe}}. Rivastigmine is also labelled for mild to moderate {{Parkinson disease}} dementia. Galantamine is {{not approved}} for mild cognitive impairment: its trials there had more deaths than placebo.',CHEI),
 M(2,'Gut effects and slow steps','{{Nausea}}, vomiting, diarrhoea or poor appetite are the usual problems; follow {{weight}}. Go up slowly: donepezil to 10 mg after {{4 to 6 weeks}}, galantamine after at least {{4 weeks}} per step, rivastigmine capsules at least {{2 weeks}} per step (4 in Parkinson dementia), patch after at least 4 weeks. The rivastigmine {{patch}} causes much less nausea than capsules.',CHEI),
 M(3,'Slow pulse, fainting and falls','These drugs can cause {{bradycardia}}, {{heart block}} and {{syncope}}; the combination label says even without known conduction disease. Check {{pulse}} and ask about fainting and {{falls}}. With rivastigmine, {{beta-blockers}} (especially cardioselective ones) add to this and are not recommended when there are signs of bradycardia. UK labels warn of added slowing with donepezil and galantamine too. Heart block was seen in one patient on galantamine and {{digoxin}}.',CHOL),
 M(4,'Other cholinergic cautions','Watch for {{peptic ulcer and GI bleeding}} (especially with {{NSAIDs}} or a past ulcer), worse {{asthma or COPD}} or other lung disease, {{seizures}} and {{urinary obstruction}}. Effects add up with {{succinylcholine}}-type relaxants: tell the anaesthetist. {{Anticholinergic}} drugs and these drugs work against each other.',CHOL),
 M(5,'Donepezil','Taken in the {{evening}}; half-life about {{70 hours}}. The {{23 mg}} tablet is only for moderate to severe disease after at least {{3 months}} on 10 mg; do not split, crush or chew it. It causes clearly more {{nausea}} than 10 mg, more so under {{55 kg}}. There is a weekly patch. {{QT prolongation}} and torsade de pointes have been reported with donepezil: consider an ECG if there is QT risk.',['donepezil',FIX]),
 M(6,'Galantamine','Maximum {{16 mg a day}} in moderate liver impairment or CrCl {{9 to 59}}; not recommended in {{severe}} liver impairment or CrCl under 9. {{Serious skin reactions}} are a label warning: stop at the first sign of rash unless it is clearly not from the drug. Stopped for more than {{3 days}}: restart at the lowest dose. {{CYP2D6}} inhibitors lower its clearance; ketoconazole (CYP3A4) raises exposure.',['galantamine']),
 M(7,'Rivastigmine','Broken down by {{esterases}}, not liver CYP enzymes. Wear {{one patch}} at a time; extra patches have caused overdose. After more than {{3 days}} off, restart at {{4.6 mg/24 h}} (patch) or {{1.5 mg twice a day}} (capsules). A past allergic-type {{patch-site reaction}} is a contraindication (oral label: unless allergy testing is negative), as is hypersensitivity to {{carbamates}}.',['rivastigmine']),
 M(8,'Memantine and the combination','Memantine is an uncompetitive {{NMDA}} blocker for {{moderate to severe}} disease. In severe kidney impairment (CrCl 5 to 29) the target drops to {{5 mg twice a day}} (ER {{14 mg}}); UK labels also lower it at CrCl 30 to 49. {{Alkaline urine}} raises levels. The fixed capsule with donepezil is for moderate to severe disease in people already stable on {{donepezil 10 mg}}; donepezil cautions still apply.',NMDA),
 M(9,'Anti-amyloid: who and the box','Lecanemab and donanemab are for {{mild cognitive impairment or mild dementia}} with {{confirmed amyloid}}. Both are boxed for {{ARIA}}, which can be fatal. Test {{ApoE4}} before treatment: {{homozygotes}} have more ARIA. ARIA can mimic {{stroke}}: exclude ARIA first before a thrombolytic.',AMY),
 M(10,'Anti-amyloid: MRI, blood thinners and infusions','Both need a recent baseline MRI, and more for symptoms. Lecanemab: MRI at {{1, 2, 3 and 6 months}}. Donanemab: before infusions {{2, 3, 4 and 7}}. US labels: great or extra caution with {{anticoagulants}} and other antithrombotics; fatal brain haemorrhage has followed {{thrombolytics}}. Watch for {{infusion reactions}} and allergy. Lecanemab is IV {{every 2 weeks}} or weekly SC at the start; donanemab is IV every {{4 weeks}} and can be stopped when plaque is minimal. The EU is stricter: no start on an anticoagulant, none with two ApoE4 copies, and different lecanemab MRI timing.',AMY)];

const mk=n=>'cg-mk-'+String(n).padStart(2,'0'),MD=BY[FIX]?BY[FIX].name:FIX;
const questions=[
 Q('cg-q-01','pre','Boxed warnings','The boxed warning on lecanemab and donanemab is about which problem?','Brain swelling and bleeding',[['Slow pulse and heart block','A cholinergic effect of the cholinesterase inhibitors.'],['Serious skin reactions','A label warning for galantamine.'],['Overdose from extra patches','A medication error listed for rivastigmine.']],'This is ARIA, which can be fatal.',AMY,{mk:mk(9)}),
 Q('cg-q-02','pre','Uses','Which of these drugs is labelled for Parkinson disease dementia?','Rivastigmine',[['Donepezil','Labelled for Alzheimer dementia at all stages.'],['Galantamine','Labelled for mild to moderate Alzheimer dementia.'],['Memantine','Labelled for moderate to severe Alzheimer dementia.']],'The patch, capsules and solution are labelled for it, mild to moderate.',['rivastigmine','donepezil','galantamine','memantine'],{mk:mk(1)}),
 Q('cg-q-03','pre','Mechanism','How does memantine act?','Blocks NMDA receptors',[['Inhibits cholinesterase','That is donepezil, galantamine and rivastigmine.'],['Clears amyloid plaque','That is lecanemab and donanemab.'],['Activates NMDA receptors','It blocks this receptor; it does not switch it on.']],'It is an uncompetitive NMDA-receptor antagonist.',['memantine','donepezil','lecanemab',FIX],{mk:mk(8)}),
 Q('cg-q-04','pre','Interactions','Which of these is expected to raise memantine levels markedly?','Alkaline urine',[['Taking it with food','Food has no effect on the combination capsule.'],['Mild kidney disease','Exposure rises only about 4%.'],['Adding donepezil','No pharmacokinetic interaction with donepezil.']],'At urine pH 8 clearance falls about 80%.',['memantine',FIX],{mk:mk(8)}),
 Q('cg-q-05','pre','Before starting','Which test do the labels call for before an anti-amyloid antibody?','ApoE4 genotype',[['Urine pH','Urine pH risk factors matter for memantine.'],['Serum drug level','No drug-level test is listed for these antibodies.'],['Liver enzymes','No liver test is listed; the antibodies were not studied in liver disease.']],'Homozygotes have a higher risk of ARIA.',AMY,{mk:mk(9)}),

 Q('cg-q-06','post','Stages','Which of these is labelled for mild to moderate Alzheimer dementia only, in all its forms?','Galantamine',[['Donepezil','Labelled for mild, moderate and severe.'],['Rivastigmine','Its patch is labelled up to severe.'],[MD,'Labelled for moderate to severe.']],'Galantamine tablets and ER capsules are labelled for mild to moderate.',['galantamine','donepezil','rivastigmine',FIX],{mk:mk(1)}),
 Q('cg-q-07','post','Titration','A woman starts donepezil 5 mg. When may the dose go to 10 mg?','After 4 to 6 weeks',[['After 1 week','A trial used a 1-week step; the label says 4 to 6 weeks.'],['After 3 months','3 months on 10 mg is the wait before 23 mg.'],['After 1 to 2 weeks','2 weeks is the minimum capsule step for rivastigmine in Alzheimer disease; donepezil needs 4 to 6.']],'Slow steps limit the gut effects.',['donepezil','rivastigmine'],{mk:mk(2),kind:'case'}),
 Q('cg-q-08','post','Heart rate','A man on rivastigmine shows signs of bradycardia. What does the entry say about atenolol?','Not recommended',[['Fine with the patch','Bradycardia and heart block are listed for rivastigmine as a whole.'],['Preferred blocker','Atenolol and other cardioselective ones are named especially.'],['Only levels change','The concern is additive slowing of the heart.']],'Additive bradycardia and syncope.',['rivastigmine'],{mk:mk(3),kind:'case'}),
 Q('cg-q-09','post','Anticholinergics','Which of these work against a cholinesterase inhibitor?','Anticholinergic drugs',[['Neuromuscular blockers','Their effect adds up with these drugs.'],['Cholinergic agonists','Bethanechol adds to the cholinergic effect.'],['Anti-inflammatory drugs','NSAIDs add to the risk of GI bleeding.']],'They act in opposite directions on acetylcholine.',CHOL,{mk:mk(4)}),
 Q('cg-q-10','post','Donepezil 23 mg','Which side effect is clearly more common with donepezil 23 mg than with 10 mg?','Nausea',[['Headache','Listed for the patch; not the main 23 mg difference.'],['Muscle cramps','Listed for 10 mg against placebo.'],['Constipation','Listed among memantine effects.']],'Nausea was 12% with 23 mg and 3% with 10 mg.',['donepezil','memantine'],{mk:mk(5)}),
 Q('cg-q-11','post','Kidney limit','A man with CrCl 30 takes galantamine. What daily dose is generally not exceeded?','16 mg a day',[['24 mg a day','That is the usual extended-release maximum.'],['32 mg a day','32 mg was less well tolerated and no more effective.'],['8 mg a day','That is the extended-release starting dose.']],'CrCl 9 to 59 mL/min: generally not above 16 mg.',['galantamine'],{mk:mk(6),kind:'case'}),
 Q('cg-q-12','post','Restart rule','A woman has had no rivastigmine patch for 5 days. At what strength does she restart?','4.6 mg/24 h',[['9.5 mg/24 h','That is the effective dose in mild to moderate disease, reached again by titration.'],['13.3 mg/24 h','That is the top strength.'],['Two 4.6 patches','Only one patch is worn at a time.']],'After more than 3 days off, restart at the lowest strength.',['rivastigmine'],{mk:mk(7),kind:'case'}),
 Q('cg-q-13','post','Combination','Who is the fixed memantine and donepezil capsule labelled for?','Moderate to severe, on donepezil 10 mg',[['Mild to moderate, on no treatment','Cholinesterase inhibitors such as galantamine are labelled there.'],['Mild to moderate, on galantamine 16 mg','The label asks for stability on donepezil, not galantamine.'],['Parkinson dementia, on rivastigmine','Rivastigmine is the drug labelled for Parkinson dementia.']],'Patients must be stabilised on donepezil 10 mg once a day.',[FIX,'galantamine','rivastigmine'],{mk:mk(8)}),
 Q('cg-q-14','post','Who qualifies','For which patients are lecanemab and donanemab labelled?','Early disease, amyloid confirmed',[['Severe disease, amyloid confirmed','The labelled stages are MCI or mild dementia.'],['Early disease, amyloid not tested','Amyloid pathology must be confirmed.'],['Any stage, if ApoE4 is positive','ApoE4 is a risk test, not the entry ticket.']],'MCI or mild dementia with confirmed amyloid.',AMY,{mk:mk(9)}),
 Q('cg-q-15','post','Stroke mimic','A woman on lecanemab has stroke-like symptoms. What must be thought of before a thrombolytic?','ARIA as the cause',[['Infusion reaction','An infusion reaction, mostly at the first infusion; it is not the stroke mimic warned about.'],['Alkaline urine','That matters for memantine levels.'],['Cholinergic crisis','That is overdose of a cholinesterase inhibitor.']],'A fatal brain haemorrhage followed a thrombolytic; exclude ARIA first.',['lecanemab'],{mk:mk(10),kind:'case'}),

 Q('cg-q-16','retest','Nausea','What is true of the rivastigmine patch compared with the capsules?','Much less nausea',[['Taken with meals','The capsules are taken with meals.'],['Worn twice a day','The patch is once a day; capsules are twice a day.'],['No skin problems','Skin reactions at the patch site are listed.']],'Capsules had nausea 47% against 12% on placebo; the 9.5 mg patch 7% against 5%.',['rivastigmine'],{mk:mk(2)}),
 Q('cg-q-17','retest','Fainting','A man on donepezil faints twice. Which of its effects must be checked for?','Slow pulse or block',[['Brain oedema (ARIA)','ARIA goes with the anti-amyloid antibodies.'],['Kidney stone disease','Not listed for any drug in this lesson.'],['Alkaline urine','That raises memantine levels.']],'Bradycardia, heart block and syncope are listed.',['donepezil','lecanemab','memantine'],{mk:mk(3),kind:'case'}),
 Q('cg-q-18','retest','Surgery','A woman on donepezil needs surgery. With which drug may the effect add up?','Succinylcholine',[['Metoclopramide','The listed concern is with rivastigmine: movement side effects.'],['Ketamine','An NMDA antagonist: caution with memantine.'],['Digoxin','Heart block was seen with it and galantamine.']],'Tell the anaesthetist before surgery.',['donepezil',FIX],{mk:mk(4),kind:'case'}),
 Q('cg-q-19','retest','Skin','Which of these lists serious skin reactions as a label warning?','Galantamine',[['Donepezil','Its skin item is application-site reactions with the patch.'],['Memantine','It lists Stevens-Johnson syndrome among post-marketing reports, not as a label warning.'],['Lecanemab','Its listed reactions are infusion reactions and allergy; its box is about ARIA.']],'Stop at the first sign of a rash, unless it is clearly not from the drug.',['galantamine','donepezil','memantine','lecanemab'],{mk:mk(6)}),
 Q('cg-q-20','retest','Kidney','What is the immediate-release memantine target with CrCl 5 to 29?','5 mg twice a day',[['10 mg twice a day','That is the usual target.'],['14 mg twice a day','14 mg is the ER target, once a day.'],['28 mg once a day','That is the usual ER target.']],'Severe renal impairment lowers the target.',['memantine'],{mk:mk(8)}),
 Q('cg-q-21','retest','Patch site','How long before the same rivastigmine patch spot is used again?','14 days',[['1 day','A new patch goes on each day, but on another spot.'],['3 days','3 days is the limit in the restart rule.'],['7 days','7 days is how often the donepezil patch is changed.']],'Rotate sites.',['rivastigmine','donepezil'],{mk:mk(7)}),
 Q('cg-q-22','retest','MRI','Before which donanemab infusions is a routine MRI done, after the baseline?','2, 3, 4 and 7',[['1, 2, 3 and 6','These are the lecanemab months.'],['3 and 5 only','The lecanemab 1-month MRI is before the 3rd IV or 5th SC dose.'],['1, 2, 3 and 4','Infusions 1 to 3 are the step-up doses; the routine MRIs are before 2, 3, 4 and 7.']],'An MRI is also done for any symptoms.',AMY,{mk:mk(10)}),
 Q('cg-q-23','retest','Stopping','Which drug may be stopped once amyloid PET shows plaque is minimal?','Donanemab',[['Lecanemab','After 18 months it is continued or moved to maintenance.'],['Memantine','Not an amyloid-clearing drug; PET does not guide it.'],['Galantamine','Not an amyloid-clearing drug; PET does not guide it.']],'The label says to consider stopping.',['donanemab','lecanemab','memantine','galantamine'],{mk:mk(9)})];

const AC=ids=>src(ids);
const receptors=[
 {target:'Cholinesterase enzyme (inhibited)',effect:'More acetylcholine, with gut upset, slow pulse and other cholinergic effects',dim:null,note:'Donepezil, galantamine and rivastigmine, and the donepezil part of the fixed capsule. Rivastigmine also blocks butyrylcholinesterase.',sources:AC(CHOL)},
 {target:'NMDA glutamate receptor (blocked)',effect:'Treats moderate to severe disease; dizziness, headache, confusion and constipation can occur',dim:null,note:'Memantine, an uncompetitive antagonist. It is not a cholinesterase inhibitor.',sources:AC(NMDA)},
 {target:'Aggregated amyloid beta (antibody)',effect:'Less amyloid plaque, with ARIA and infusion reactions',dim:null,note:'Lecanemab.',sources:AC(['lecanemab'])},
 {target:'Modified amyloid beta in plaques (antibody)',effect:'Plaque clearance, with ARIA and infusion reactions',dim:null,note:'Donanemab.',sources:AC(['donanemab'])}];

const monitoring=draft({tracks:[
 {id:'chei',label:'Cholinesterase inhibitors',title:'Cholinesterase inhibitors: gut, heart and bleeding',steps:[
   {when:'Before starting',what:'Heart rhythm problems, fainting, **beta-blockers** and other drugs that slow the heart (such as digoxin), QT risk and QT-prolonging drugs (reported with all three; UK labels warn for donepezil and galantamine), **ulcer** history, NSAIDs, asthma or COPD, seizures, urinary obstruction; **anticholinergic** drugs; hypersensitivity (carbamates for rivastigmine; piperidine derivatives for donepezil); for galantamine, **kidney and liver** function'},
   {when:'During titration',what:'**Nausea, vomiting**, appetite, **weight** and fluid intake'},
   {when:'At each review',what:'**Pulse**; fainting, dizziness and **falls**; **ECG** if heart disease, QT risk or bradycardia'},
   {when:'Throughout',what:'**Black stools** or anaemia, especially with NSAIDs or past ulcer'},
   {when:'Rash on galantamine',what:'**Stop at the first sign** unless clearly not from the drug. Suspected serious reaction: do not restart; urgent senior review'},
   {when:'Before surgery',what:'**Tell the anaesthetist**'},
   {when:'Laboratory tests',what:'No laboratory monitoring required by the donepezil, galantamine or rivastigmine labels'}],from:CHOL},
 {id:'patch',label:'Rivastigmine patch',title:'Rivastigmine patch: one patch, healthy skin',steps:[
   {when:'Before starting',what:'Past **allergic-type patch reaction** or carbamate hypersensitivity (contraindications)'},
   {when:'Each day',what:'**Remove the old patch** first; only **one patch** on; a caregiver checks'},
   {when:'Skin',what:'Rotate sites; do not reuse a spot for **14 days**; watch for reactions'},
   {when:'Titration and 13.3 mg/24 h',what:'**Nausea, vomiting**, weight and hydration'},
   {when:'Mild to moderate liver impairment',what:'Consider **4.6 mg/24 h** to start and for maintenance; no data if severe'},
   {when:'Under 50 kg',what:'Titrate carefully; consider **4.6 mg/24 h** if toxicity appears'},
   {when:'Overdose',what:'**Remove every patch**. With symptoms it is an emergency: **call for senior help**. No new patch for at least 24 hours, even if well'}],from:['rivastigmine']},
 {id:'mem',label:'Memantine',title:'Memantine: kidneys and urine pH',steps:[
   {when:'Before starting',what:'**Creatinine clearance** (Cockcroft-Gault) to choose the target dose'},
   {when:'CrCl 30 to 49',what:'US: no change. UK: 10 mg a day, up to 20 mg after at least 7 days if tolerated'},
   {when:'CrCl under 5 or on dialysis',what:'No labelled dose: get **senior advice**'},
   {when:'At each review',what:'New **confusion**, dizziness or falls; **seizure** history'},
   {when:'Urine pH',what:'Severe UTI, renal tubular acidosis, diet change, **alkalinising drugs**'},
   {when:'Laboratory tests',what:'No laboratory monitoring required by the label'}],from:['memantine']},
 {id:'abstart',label:'Antibody: before the first dose',title:'Anti-amyloid antibodies: before the first dose',head:['Check','What is needed'],steps:[
   {when:'Stage',what:'**MCI or mild dementia**'},
   {when:'Amyloid',what:'**Confirmed** amyloid pathology'},
   {when:'Gene test',what:'**ApoE4** status, with counselling. EU: not used with two copies'},
   {when:'Scan',what:'**Recent baseline MRI**'},
   {when:'Medicines',what:'**Anticoagulants** and other antithrombotics: great or extra caution (US labels). **EU: do not start** on an anticoagulant'},
   {when:'Lecanemab trial exclusions',what:'More than 4 microhaemorrhages, prior haemorrhage over 1 cm, superficial siderosis, vasogenic oedema, aneurysm or vascular malformation. The EU contraindicates several of these MRI findings'},
   {when:'Allergy',what:'**Contraindicated** after serious hypersensitivity to the drug or its excipients'}],from:AMY},
 {id:'aria',label:'MRI and ARIA',title:'Anti-amyloid MRI schedule and ARIA',head:['When or what','What to do'],steps:[
   {when:'Lecanemab (US label)',what:'MRI at **1, 2, 3 and 6 months** (1 month: before the 3rd IV or 5th SC dose), reviewed before the next dose; extra vigilance in the **first 14 weeks**'},
   {when:'Donanemab (US label)',what:'MRI before infusions **2, 3, 4 and 7**; extra vigilance in the **first 24 weeks**'},
   {when:'Headache, confusion, vision change, dizziness, nausea, gait difficulty, focal signs or seizure',what:'**Urgent review and MRI**. Seizure or status epilepticus is an emergency: call for senior help'},
   {when:'ARIA-E',what:'Continue if asymptomatic and mild on MRI (mild symptoms: clinical judgment); **suspend** if MRI or symptoms are moderate or severe. Resume only after MRI resolution and symptoms gone'},
   {when:'ARIA-H',what:'Continue only if asymptomatic and mild; otherwise **suspend**. Resume only when stable and symptoms gone. Severe: also decide whether to stop for good'},
   {when:'Haemorrhage over 1 cm',what:'**Suspend**, then decide on stopping'},
   {when:'Infusion reaction',what:'**Slow or stop**; consider premedication'},
   {when:'EU rules: MRI',what:'Lecanemab: before the 3rd, 5th, 7th and 14th infusions. Donanemab: before 2, 3, 4 and 7, plus before the 12th in ApoE4 heterozygotes or after earlier ARIA'},
   {when:'EU rules: stopping',what:'Lecanemab: at moderate Alzheimer disease. Donanemab: once plaque is cleared, never beyond 18 months. EU rules for stopping after ARIA are also stricter: see the study guide'}],from:AMY},
 {id:'stop',label:'Interruptions and stopping',title:'Missed doses, restarts and stopping',head:['Drug','What the entry says'],steps:[
   {when:'Galantamine',what:'Stopped for **more than 3 days**: restart at the lowest dose'},
   {when:'Rivastigmine',what:'3 days or fewer: same or lower dose. **More than 3 days**: 4.6 mg/24 h or 1.5 mg twice a day, then retitrate'},
   {when:'Donepezil patch',what:'Missed or fallen off: new patch at once, then change 7 days later'},
   {when:'Fixed combination',what:'Missed dose: next one as scheduled; **never double**'},
   {when:'Lecanemab',what:'Missed IV: as soon as possible. Missed SC: within 6 days, then the usual day'},
   {when:'Donanemab',what:'Missed: same dose as soon as possible, then every 4 weeks. **Consider stopping** when PET shows minimal plaque'}],from:RESTART.concat(['donepezil',FIX],AMY)}],
 questions:[
 Q('cg-mon-1','part','Monitoring','After the baseline, when are lecanemab MRIs done?','Months 1, 2, 3 and 6',[['Months 3, 6, 9 and 12'],['Months 6, 12 and 18'],['Only with new symptoms']],'At 1, 2, 3 and 6 months, and urgently for symptoms.',['lecanemab']),
 Q('cg-mon-2','part','Monitoring','For how long does the donanemab entry ask for extra ARIA vigilance?','First 24 weeks',[['First 14 weeks'],['First 4 weeks'],['First 18 months']],'24 weeks for donanemab; 14 weeks is the lecanemab figure.',['donanemab','lecanemab']),
 Q('cg-mon-3','part','Monitoring','A man on donepezil is seen for review. Which check is listed?','Pulse and fainting',[['Urine pH and drug level'],['ApoE4 and amyloid scan'],['Weekly blood counts']],'Heart rate, and ask about fainting, dizziness or falls.',['donepezil'],{kind:'case'}),
 Q('cg-mon-4','part','Monitoring','What should a caregiver check with a rivastigmine patch?','Only one patch is on',[['The patch site is shaved'],['The patch is cut to size'],['Lotion is under the patch']],'Extra patches have caused overdose.',['rivastigmine']),
 Q('cg-mon-5','part','Monitoring','What is used to choose the memantine target dose?','Creatinine clearance',[['Liver enzyme levels'],['Serum memantine level'],['ApoE4 genotype result']],'Severe renal impairment lowers the target.',['memantine']),
 Q('cg-mon-6','part','Monitoring','A woman on galantamine develops a rash. What does the entry advise?','Stop and review',[['Raise the dose'],['Carry on as before'],['Add a second drug']],'Serious skin reactions are a label warning.',['galantamine'],{kind:'case'})]});

const interactions=draft({lead:'The pairs worth knowing by heart. Every drug page has its own list.',pairs:[
 {a:'Donepezil, galantamine or rivastigmine (also the fixed capsule)',b:'anticholinergic drugs',text:'They **work against each other**. With rivastigmine, not recommended unless necessary.',dir:'risk',from:CHOL},
 {a:'Cholinesterase inhibitors',b:'succinylcholine-type muscle relaxants',text:'Effects **add up**. Tell the anaesthetist before surgery.',dir:'risk',from:CHOL},
 {a:'Cholinesterase inhibitors',b:'bethanechol and other cholinergic drugs',text:'Cholinergic effects **add up**. With rivastigmine, not recommended unless necessary. The galantamine entry includes other cholinesterase inhibitors.',dir:'risk',from:CHOL},
 {a:'Cholinesterase inhibitors',b:'NSAIDs',text:'More risk of **ulcer and GI bleeding**.',dir:'risk',from:CHOL},
 {a:'Rivastigmine',b:'beta-blockers, especially atenolol and other cardioselective ones',text:'**Bradycardia and syncope** add up. Not recommended when there are signs of bradycardia.',dir:'risk',from:['rivastigmine']},
 {a:'Donepezil, galantamine or the fixed capsule',b:'beta-blockers',text:'**Slowing of the heart** can add up (UK labels). Check the pulse and ask about fainting. Galantamine: also digoxin, some calcium channel blockers and amiodarone.',dir:'risk',from:['donepezil','galantamine',FIX]},
 {a:'Donepezil (also the fixed capsule) or galantamine',b:'drugs that can cause torsade de pointes, such as some antiarrhythmics, antipsychotics and macrolides',text:'**QT risk** (UK labels): caution, and consider an ECG.',dir:'risk',from:['donepezil','galantamine',FIX]},
 {a:'Rivastigmine',b:'metoclopramide',text:'**Not recommended**: extrapyramidal effects add up.',dir:'no',from:['rivastigmine']},
 {a:'Galantamine',b:'digoxin',text:'**Heart block** was seen in one patient on both. Levels showed no meaningful change.',dir:'risk',from:['galantamine']},
 {a:'Galantamine',b:'CYP2D6 inhibitors such as fluoxetine or paroxetine',text:'Exposure **rises**: clearance falls 25 to 33% with several; paroxetine raised bioavailability about 40%.',dir:'up',from:['galantamine']},
 {a:'Galantamine',b:'ketoconazole, erythromycin or cimetidine',text:'Exposure **rises**: about 30%, 10% and 16%.',dir:'up',from:['galantamine']},
 {a:'Donepezil (also the fixed capsule)',b:'CYP3A or CYP2D6 inhibitors',text:'Levels **can rise**. Ketoconazole raised exposure 36%.',dir:'up',from:['donepezil',FIX]},
 {a:'Donepezil (also the fixed capsule)',b:'inducers such as carbamazepine, phenytoin or rifampin',text:'Levels **can fall**.',dir:'down',from:['donepezil',FIX]},
 {a:'Memantine',b:'urine alkalinisers (acetazolamide, sodium bicarbonate)',text:'Levels **rise**: clearance falls about 80% at urine pH 8.',dir:'up',from:NMDA},
 {a:'Memantine',b:'amantadine, ketamine or dextromethorphan',text:'Other NMDA antagonists: **use caution**.',dir:'risk',from:NMDA},
 {a:'Lecanemab or donanemab',b:'anticoagulants, antiplatelets or thrombolytics',text:'**Brain haemorrhage** risk. US labels: great or extra caution; fatal haemorrhage has followed thrombolytics. **EU: do not start on an anticoagulant**, and avoid thrombolytics unless the need is immediately life-threatening with no alternative.',dir:'risk',from:AMY}],
 questions:[
 Q('cg-int-1','part','Interactions','A man on memantine starts acetazolamide. What happens to memantine clearance?','It falls',[['It rises'],['It is unchanged'],['It doubles']],'Alkaline urine cuts clearance, by about 80% at pH 8.',['memantine'],{kind:'case'}),
 Q('cg-int-2','part','Interactions','A woman on galantamine starts paroxetine. What is expected?','Exposure rises',[['Exposure falls'],['No change at all'],['Effect is blocked']],'Paroxetine raised bioavailability about 40%.',['galantamine'],{kind:'case'}),
 Q('cg-int-3','part','Interactions','What can carbamazepine do to donepezil levels?','Lower them',[['Raise them'],['Keep them'],['Double them']],'CYP3A inducers can lower donepezil.',['donepezil']),
 Q('cg-int-4','part','Interactions','What does the rivastigmine entry say about metoclopramide?','Not recommended',[['No interaction'],['Preferred choice'],['Halve the patch']],'Movement side effects add up.',['rivastigmine']),
 Q('cg-int-5','part','Interactions','Which of these is named as not recommended with rivastigmine unless necessary?','Oxybutynin',[['Warfarin'],['Diazepam'],['Fluoxetine']],'It is anticholinergic. No pharmacokinetic interaction was seen with the other three.',['rivastigmine']),
 Q('cg-int-6','part','Interactions','A man on an anticoagulant is being considered for lecanemab. What does the US label say?','Use great caution',[['Contraindicated'],['No added risk'],['Halve the dose']],'Haemorrhage over 1 cm was seen in 2.5% of those on anticoagulants in the trial. The EU is stricter: starting it in someone on an anticoagulant is contraindicated.',['lecanemab'],{kind:'case'})]});

const special=draft({cols:[
 {id:'kidney',label:'Kidney',shared:'No specific advice does not mean no risk. Read the entry.',cats:[
  ['Lower maximum or target; galantamine not recommended at very low clearance',{galantamine:'Maximum 16 mg a day at CrCl 9 to 59; not recommended under 9',memantine:'CrCl 5 to 29: target 5 mg twice a day or 14 mg ER; UK also lowers it at 30 to 49','memantine-donepezil':'CrCl 5 to 29: maximum 14/10 mg'}],
  ['Lower doses may be all that is tolerated',{rivastigmine:'Capsules, moderate to severe impairment; no patch study'}],
  ['No dose change stated',{donepezil:'Clearance no different in 11 patients with CrCl under 18'}],
  ['Not studied',{lecanemab:'Not expected to be cleared by the kidneys',donanemab:'Not renally cleared'}]]},
 {id:'liver',label:'Liver',shared:'No specific advice does not mean no risk. Read the entry.',cats:[
  ['Not recommended if severe',{galantamine:'Moderate: maximum 16 mg a day'}],
  ['Lower dose to consider',{rivastigmine:'Mild to moderate: consider the 4.6 mg/24 h patch; severe: no data'}],
  ['No change if mild or moderate; severe not studied',{memantine:'Severe: use caution','memantine-donepezil':''}],
  ['No dose change stated',{donepezil:'Clearance 20% lower in alcoholic cirrhosis'}],
  ['Not studied',{lecanemab:'Not expected to be metabolised by the liver',donanemab:'Not hepatically cleared'}]]},
 {id:'older',label:'Older adults',shared:'The rows group what each entry says about age. No difference seen is not the same as no risk.',cats:[
  ['Low body weight matters',{donepezil:'No important age difference; under 55 kg on 23 mg: more side effects and dropouts',rivastigmine:'No overall age difference; low weight raises exposure'}],
  ['Trial ages given; no age advice stated',{galantamine:'Trial average 75',memantine:'Trial average about 76'}],
  ['No age difference reported',{'memantine-donepezil':'In most side effects',lecanemab:'Most trial patients 65 or older',donanemab:'Trial mean age 73'}]]},
 {id:'children',label:'Under 18',cats:[
  ['Not recommended',{rivastigmine:'Not established'}],
  ['Not established',{donepezil:'',galantamine:'',memantine:'Autism trials showed no benefit','memantine-donepezil':'Memantine failed in autism trials',lecanemab:'',donanemab:''}]]},
 {id:'pregnancy',label:'Pregnancy',shared:'Read the full entry before drawing any conclusion. None of these entries reports adequate human data.',cats:[
  ['No or too few human data',{donepezil:'More rat stillbirths with late dosing',galantamine:'Animal developmental toxicity near or above the clinical dose',rivastigmine:'No adequate human data; no embryo-fetal effects in rats or rabbits, tested only to 2 and 4 times the human dose',memantine:'Rat fetal effects above the human dose','memantine-donepezil':'Some animal fetal effects above the human dose',lecanemab:'No data',donanemab:'No data'}]]}]});
special.cols.forEach(c=>{const seen={};c.cats=c.cats.map(([label,drugs])=>{Object.keys(drugs).forEach(id=>{if(!BY[id])err.push('special '+c.id+' unknown '+id);if(seen[id])err.push('special '+c.id+' twice '+id);seen[id]=1;});return{label,drugs};});ALL.forEach(id=>{if(!seen[id])err.push('special '+c.id+' missing '+id);});});

const LV={N:0,L:1,M:2,H:3},LN={N:'none or minimal',L:'low',M:'moderate',H:'high'},DL={gi:'GI effects',cardiac:'bradycardia or syncope',liver:'liver risk',interact:'drug interactions',burden:'monitoring burden'};
const K=(n,dim,most,right,wrong)=>{const id='cg-case-'+String(n).padStart(2,'0'),pos=(n*3)%4,o=wrong.slice();o.splice(pos,0,right);const l=x=>LV[BY[x].profile[dim]];
  wrong.forEach(w=>{if((most?l(right)-l(w):l(w)-l(right))<2)err.push(id+' gap '+w);});
  return{id,pool:'part',topic:'Profiles: '+TP,kind:'case',stem:'Looking only at '+DL[dim]+' in the app\'s profiles, which of these four is rated '+(most?'highest':'lowest')+'?',options:o.map(x=>({t:BY[x].name,drug:x})),answer:pos,
   why:'**'+BY[right].name+'** is rated '+LN[BY[right].profile[dim]]+' for '+DL[dim]+'.',whyNot:o.map(x=>x===right?'':'Rated '+LN[BY[x].profile[dim]]+'.'),cmp:dim,from:o};};
const plus=(q,t)=>{q.why+=' '+t;return q;};
const cases=draft({note:'A study question about drug profiles. It is not a treatment recommendation.',questions:[
 plus(K(1,'gi',1,'donepezil',['memantine','lecanemab','donanemab']),'Weight and food intake are followed with it.'),
 plus(K(2,'gi',0,'memantine',['donepezil','galantamine','rivastigmine']),'Low is not none: vomiting and constipation are still listed.'),
 plus(K(3,'gi',0,'lecanemab',['memantine-donepezil','donepezil','rivastigmine']),'It has its own boxed warning, for ARIA.'),
 plus(K(4,'cardiac',0,'donanemab',['donepezil','galantamine','rivastigmine']),'This says nothing about its other dangers: it is boxed for ARIA.'),
 plus(K(5,'cardiac',0,'lecanemab',['donepezil','rivastigmine','memantine-donepezil']),'The fixed capsule counts because it contains donepezil. The antibody is not safe for that: it is boxed for ARIA.'),
 plus(K(6,'burden',1,'lecanemab',['donepezil','memantine','rivastigmine']),'It needs serial MRI.'),
 plus(K(7,'burden',1,'donanemab',['galantamine','memantine-donepezil','memantine']),'It needs serial MRI.'),
 plus(K(8,'gi',1,'rivastigmine',['memantine','donanemab','lecanemab']),'The patch causes much less nausea than the capsules.')]});

const mnemonics=draft({items:[
 {id:'cg-mn-1',kind:'app',title:'Cholinesterase inhibitors: four effects to ask about',phrase:'Slow Pulse, Upset Gut',letters:[['S','Syncope and falls'],['P','Pulse slows; heart block can occur'],['U','Ulcer and GI bleeding'],['G','Gut upset and weight loss']],note:'Not the full list. Seizures, urinary obstruction, lung disease and anaesthetic relaxants also matter.',from:CHOL},
 {id:'cg-mn-2',kind:'app',title:'Galantamine and rivastigmine after a break',phrase:'Over Three, Start Low',letters:[['O','Over 3 days off either drug: go back to the lowest dose'],['T','Three days or fewer off rivastigmine: the same or a lower dose'],['S','Start again with the usual slow steps'],['L','Lowest doses: rivastigmine patch 4.6 mg/24 h or capsule 1.5 mg twice a day; galantamine 4 mg twice a day or ER 8 mg']],note:'The galantamine entry gives only the rule for more than 3 days off.',from:RESTART},
 {id:'cg-mn-3',kind:'app',title:'Rivastigmine patch rules',phrase:'One Clean Patch',letters:[['O','Old patch comes off first; one at a time'],['C','Clean, dry, hairless, intact skin with no lotion'],['P','Pick a new spot: no reuse for 14 days']],note:'Not the full list. The patch is changed every 24 hours; a past allergic-type patch-site reaction is a contraindication. Upper or lower back is preferred; upper arm or chest if the back cannot be reached.',from:['rivastigmine']},
 {id:'cg-mn-4',kind:'app',title:'Memantine: three things to check',phrase:'Urine, Kidneys, NMDA',letters:[['U','Urine made alkaline raises levels'],['K','Kidneys: severe impairment needs a lower target'],['N','NMDA antagonists such as amantadine and ketamine: caution']],note:'Not the full list. Seizure history and new confusion or falls also matter.',from:['memantine']},
 {id:'cg-mn-5',kind:'app',title:'Before an anti-amyloid antibody',phrase:'Prove Gene, Scan Thinners',letters:[['P','Proof of amyloid, at MCI or mild dementia'],['G','Genotype for ApoE4, with counselling'],['S','Scan: a recent baseline MRI'],['T','Thinners: anticoagulants, antiplatelets and clot busters call for great or extra care']],note:'Not the full list. Allergy and past bleeding or siderosis on MRI also matter. The thinners line is the US wording: the EU does not allow a start on an anticoagulant, or use with two ApoE4 copies.',from:AMY},
 {id:'cg-mn-6',kind:'app',title:'Anti-amyloid MRI schedules',phrase:'Lecanemab months, Donanemab doses',letters:[['L','Lecanemab counts months: 1, 2, 3 and 6'],['D','Donanemab counts doses: before infusions 2, 3, 4 and 7']],note:'These are US label timings. Both need a baseline MRI and an urgent MRI for new symptoms. Extra vigilance lasts 14 weeks with lecanemab and 24 weeks with donanemab.',from:AMY}]});
mnemonics.items.forEach(m=>{const caps=m.phrase.split(' ').filter(w=>/^[A-Z]/.test(w)),init=caps.length===1?caps[0]:caps.map(w=>w[0]).join('');if(init!==m.letters.map(l=>l[0]).join(''))err.push('letters '+m.id);m.letters.forEach(l=>{if(l[1][0]!==l[0])err.push('letter '+m.id+' '+l);});});

const lesson=draft({rxActs:true,boxed,mustKnow,
 tags:[{label:'US box for ARIA',drugs:AMY},{label:'Contains a cholinesterase inhibitor',drugs:CHOL},{label:'Has a form labelled for severe dementia',drugs:SEV},{label:'Labelled for Parkinson disease dementia',drugs:['rivastigmine']},{label:'Restart low after more than 3 days off',drugs:RESTART},{label:'Lower maximum or target in kidney impairment',drugs:KID}],
 familyRule:'**Cholinesterase inhibitors** raise acetylcholine: expect gut upset, and watch for a slow pulse, fainting, bleeding and weight loss. **Memantine** blocks NMDA receptors, is for moderate to severe disease and depends on the kidneys and urine pH. **Anti-amyloid antibodies** are only for early disease with confirmed amyloid, and bring ARIA, ApoE4 testing and repeat MRI. For antipsychotics in dementia and Lewy body disease, see the study guide.',
 receptors,questions,monitoring,interactions,special,cases,mnemonics});

// checks
const ids={};Object.keys(L.classes).filter(k=>k!==ID).map(k=>L.classes[k]).concat(Object.values(L.effects)).forEach(c=>{(c.questions||[]).concat(...['monitoring','interactions','cases'].map(k=>(c[k]||{}).questions||[])).forEach(q=>ids[q.id]=1);});
const qs=questions.concat(monitoring.questions,interactions.questions,cases.questions);
qs.forEach(q=>{if(ids[q.id])err.push('dup '+q.id);ids[q.id]=1;if(q.options.length!==4||new Set(q.options.map(o=>o.t)).size!==4)err.push('options '+q.id);if(q.mk&&!mustKnow.some(m=>m.id===q.mk))err.push('mk '+q.id);
 if(q.cmp&&q.pool!=='part'){const l=i=>LV[BY[i].profile[q.cmp]],r=l(q.options[q.answer].drug);q.options.forEach((o,i)=>{if(i!==q.answer&&Math.abs(l(o.drug)-r)<2)err.push('gap '+q.id+' '+o.t);});}});
const n=p=>questions.filter(q=>q.pool===p).length;if(n('pre')!==5||n('post')!==10||n('retest')!==8||mustKnow.length!==10)err.push('counts');
mustKnow.forEach(m=>{if(!questions.some(q=>q.pool==='post'&&q.mk===m.id))err.push('no post question for '+m.id);});
mustKnow.concat(mnemonics.items,qs.filter(q=>!q.id.startsWith('cg-'))).forEach(x=>{if(!x.id.startsWith('cg-'))err.push('id '+x.id);});
JSON.stringify(lesson,(k,v)=>{if((k==='from'||k==='drugs')&&Array.isArray(v))v.forEach(i=>{if(!BY[i])err.push(k+' '+i);});if(k==='url'&&!/^https:/.test(v))err.push('url '+v);return v;});
if(/kaplan|sadock|stahl|—/i.test(JSON.stringify(lesson)))err.push('banned text');
// claims that depend on the entries
const same=(what,a,b)=>{if(a.slice().sort().join()!==b.slice().sort().join())err.push(what+': '+a.join());};
same('boxed',ALL.filter(i=>(BY[i].boxed||[]).length),AMY);
AMY.forEach(i=>{const b=BY[i].boxed.join(' ');['ARIA','fatal','ApoE4','thrombolytic','1 cm'].forEach(w=>{if(!b.includes(w))err.push('shared box '+i+' '+w);});});
const grp=g=>ALL.filter(i=>BY[i].group===g),has=(i,f,re)=>re.test([].concat(BY[i][f]||[]).filter(t=>!/^In Namzaric/.test(t)).join(' '));
same('chei',grp('chei'),CHEI);same('nmda',grp('nmda'),NMDA);same('amyloid',grp('amyloid'),AMY);
if(ALL.length!==7||boxed.none.length!==5)err.push('group counts');
same('severe',ALL.filter(i=>BY[i].ind.includes('severe')),SEV);
same('pdd',ALL.filter(i=>BY[i].ind.includes('pdd')),['rivastigmine']);
same('mild to moderate only',ALL.filter(i=>BY[i].ind.join()==='mild'),['galantamine']);
same('early',ALL.filter(i=>BY[i].ind.includes('early')),AMY);
same('restart',ALL.filter(i=>/more than 3 days/i.test(BY[i].dose.notes.join(' '))),RESTART);
same('kidney limit',ALL.filter(i=>/not recommended below|target 5 mg|target 14\/10/i.test(BY[i].special.renal)),KID);
same('anticholinergic',ALL.filter(i=>has(i,'interactions',/anticholinergic/i)),CHOL);
same('succinylcholine',ALL.filter(i=>has(i,'interactions',/succinylcholine/i)),CHOL);
same('bethanechol',ALL.filter(i=>has(i,'interactions',/bethanechol/i)),CHOL);
same('beta-blockers',ALL.filter(i=>has(i,'interactions',/beta-blocker/i)),CHOL);
same('digoxin heart block',ALL.filter(i=>has(i,'interactions',/heart block.*digoxin/i)),['galantamine']);
same('carbamates',ALL.filter(i=>has(i,'interactions',/carbamates/i)),['rivastigmine']);
same('piperidine derivatives',ALL.filter(i=>has(i,'interactions',/piperidine derivatives/i)),['donepezil',FIX]);
same('cholinomimetics not recommended',ALL.filter(i=>has(i,'interactions',/cholinomimetic.*not recommended unless necessary/i)),['rivastigmine']);
same('NSAIDs',ALL.filter(i=>/NSAID/.test(BY[i].effects.serious.concat(BY[i].monitoring).join(' '))),CHOL);
same('under 18 not recommended',ALL.filter(i=>/not recommended/i.test(BY[i].special.pediatric)),['rivastigmine']);
same('QT',ALL.filter(i=>/QTc? prolongation/.test(BY[i].effects.serious.join(' '))),['donepezil','galantamine','rivastigmine',FIX]);
const old=L.classes[ID];if(old&&!process.argv.includes('--force')&&[old].concat(Object.values(old)).some(x=>x&&x.status==='reviewed'))err.push('reviewed content; use --force');
if(err.length){console.error(err.join('\n'));process.exit(1);}
// --keep (with --force): a correction Isay has approved keeps the status and review date already in data/learn.js
if(old&&process.argv.includes('--keep'))[[lesson,old]].concat(['monitoring','interactions','special','cases','mnemonics'].map(k=>[lesson[k],old[k]||{}])).forEach(([n,o])=>{if(o.status){n.status=o.status;n.reviewed=o.reviewed;}});
L.classes[ID]=lesson;
const f=path.join(root,'data/learn.js'),head=fs.readFileSync(f,'utf8').split('window.PD_LEARN')[0];
fs.writeFileSync(f,head+'window.PD_LEARN = '+JSON.stringify(L,null,1)+';\n');console.log('ok',ALL.length,'drugs,',qs.length,'questions');
