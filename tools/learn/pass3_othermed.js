// Learn pass 3 content: Other medicines met in psychiatry, a whole-class lesson (cyclobenzaprine, lidocaine,
// dextromethorphan-quinidine, nabiximols, riluzole and dextromethorphan).
// Run from PsychDrugs/:
//   node ../pd-dev/tools/learn/pass3_othermed.js [--live]            first run; --live writes a NEW lesson as reviewed today (Manila time), else draft
//   node ../pd-dev/tools/learn/pass3_othermed.js --force [--keep]    rewrite; --keep: keep the statuses and dates found, for corrections Isay approved
// Writes classes['othermed'] into data/learn.js. Every line comes from the reviewed entries named in `from`
//. Refuses to overwrite a lesson or part marked reviewed unless --force.
const fs=require('fs'),path=require('path');global.window={};const root=process.cwd();
['drugs','learn','library','library-more'].forEach(f=>require(path.join(root,'data',f+'.js')));
const D=window.PD,L=window.PD_LEARN,LIB=window.PD_LIB,ID='othermed',TP='Other medicines met in psychiatry',BY={},err=[];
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


const PAIN=['cyclobenzaprine','lidocaine'],NEU=['dextromethorphan-quinidine','nabiximols','riluzole'],COUGH=['dextromethorphan'];
const CYC=['cyclobenzaprine'],DXM=['dextromethorphan'],DXQ=['dextromethorphan-quinidine'],LID=['lidocaine'],NAB=['nabiximols'],RIL=['riluzole'];
const MAOI=CYC.concat(DXM,DXQ),BOTHD=DXM.concat(DXQ);
const boxed={sharedLabel:'No boxed warnings',shared:'**None of the 6 entries lists a boxed warning.** Nabiximols is not sold in the US, so its entry rests on non-US product information. **No box does not mean no serious risk**: several of these have contraindications or warnings that matter as much. The main ones are below, not the full lists.',
 exceptions:[
  {drugs:CYC,text:'**No MAOI**, and none for 14 days after stopping one. **Serotonin syndrome**, tricyclic-like **arrhythmias and conduction delay**. Also contraindicated in recovery after a heart attack, arrhythmias, heart block or conduction disturbance, heart failure, hyperthyroidism and hypersensitivity.'},
  {drugs:DXM,text:'**Do not use with any MAOI**, or within 2 weeks of stopping one. **Serotonin syndrome** with other serotonergic drugs. Dangerous with alcohol or other CNS depressants; deaths reported.'},
  {drugs:DXQ,text:'**Contraindicated** with MAOIs (and within 14 days), with listed heart conditions such as prolonged QT and heart failure, and with QT-prolonging drugs cleared by CYP2D6. **QT prolongation** and torsades de pointes; **thrombocytopenia** and other immune reactions.'},
  {drugs:LID,text:'**CNS toxicity** at high levels: confusion, psychosis, seizures, breathing arrest. **FDA warning (2024)**: avoid over-the-counter skin pain products with more than 4% lidocaine.'},
  {drugs:NAB,text:'**Contraindicated** with a personal or family history of schizophrenia or other psychosis, severe personality disorder or other significant psychiatric disorder (other than depression due to the underlying illness), and in breastfeeding.'},
  {drugs:RIL,text:'**Liver injury**, sometimes fatal; **severe neutropenia**; **interstitial lung disease**; **pancreatitis**, including fatal cases.'}],
 none:CYC.concat(LID,DXQ,NAB,RIL,DXM),sources:src(CYC.concat(DXM,DXQ,LID,NAB,RIL)).concat([sx('lidocaine',/FDA warning on high-strength/)])};

const M=(n,title,text,drugs,more)=>({id:'om-mk-'+String(n).padStart(2,'0'),title,text,drugs,sources:src(drugs).concat(more||[])});
const mustKnow=[
 M(1,'Why these six are here','**Cyclobenzaprine**: {{tricyclic}}-like muscle relaxant. **Dextromethorphan**: cough medicine whose misuse can look like {{psychosis}}. **Dextromethorphan–quinidine**: its quinidine blocks {{CYP2D6}}, so some other drugs rise or work less well. **Lidocaine**: too much can cause confusion, psychosis and {{seizures}}. **Nabiximols** (not sold in the US): cannabinoid spray with {{psychiatric}} effects. **Riluzole**: studied in psychiatry, {{not proven}} for OCD or depression; fluvoxamine may raise its levels.',CYC.concat(DXM,DXQ,LID,NAB,RIL)),
 M(2,'Cyclobenzaprine acts like a tricyclic','No {{MAOI}}, and none for 14 days after stopping one. {{Serotonin syndrome}} risk with SSRIs, SNRIs, tricyclics, tramadol, bupropion, pethidine and verapamil. {{Anticholinergic}} and sedating. Contraindicated with {{heart}} problems such as arrhythmia, block, failure or recovery after a heart attack, and in {{hyperthyroidism}}. Spasm: up to {{2 to 3 weeks}}. Older adults: {{generally avoid}} (Beers Criteria).',CYC,[sx('cyclobenzaprine',/DailyMed: cyclobenzaprine/),sx('cyclobenzaprine',/Beers/)]),
 M(3,'Dextromethorphan: MAOIs and serotonin','**Do not use** with any {{MAOI}}, including selegiline, rasagiline and safinamide, or within {{2 weeks}} of stopping one. With other serotonergic drugs watch for {{serotonin syndrome}}. **Fluoxetine** and **paroxetine** also {{raise}} its levels. **Bupropion** raises them too. Alcohol, benzodiazepines and opioids add {{CNS depression}}. Serotonin syndrome is an emergency: call for senior help and follow the hospital protocol or poison centre advice.',DXM),
 M(4,'Dextromethorphan misuse','Misuse can look like {{psychosis}}: hallucinations, delusions, agitation; effects can resemble {{PCP}} or ketamine. Also {{nystagmus}}, unsteady gait, slurred speech, sweating, raised blood pressure. Combination products add harm: {{paracetamol}} (delayed liver injury), pseudoephedrine (raised blood pressure). A urine drug screen can be {{falsely positive}} for PCP, so confirm it. In unexplained psychosis or dissociation, {{ask}} about cough medicines.',DXM,[sx('dextromethorphan',/StatPearls/),sx('dextromethorphan',/false-positive/)]),
 M(5,'CYP2D6: the point of quinidine','Dextromethorphan is turned into dextrorphan by {{CYP2D6}}. Quinidine blocks it, raising dextromethorphan exposure about {{20-fold}}. Other drugs cleared by CYP2D6 also rise. **Desipramine** rose about {{8-fold}} (higher-dose combination): start much lower, no more than 40 mg a day. **Paroxetine** rose about {{1.7 to 2.3-fold}}: consider a lower start, no more than 35 mg a day. **Aripiprazole**: its label advises {{half}} the usual dose (no halving when it is an add-on for major depression). Codeine and hydrocodone may {{work less well}}.',BOTHD,[sx('dextromethorphan-quinidine',/Abilify/)]),
 M(6,'Before dextromethorphan–quinidine','For {{pseudobulbar affect}}. Contraindicated: MAOIs ({{14 days}} between them, in either direction); prolonged or congenital long {{QT}}, history suggesting torsades, {{heart failure}}, complete AV block without a pacemaker or high risk of it; quinidine, quinine or mefloquine, or a past low platelet count, hepatitis, bone marrow depression or lupus-like reaction to any of them; {{thioridazine}}, {{pimozide}} and other drugs that prolong QT and are cleared by CYP2D6; dextromethorphan hypersensitivity. {{ECG}} if at QT risk. Correct low potassium and magnesium.',DXQ),
 M(7,'Three dextromethorphan products','These products are not swapped for one another: check which one it is. **Cough products** (alone or in cold mixtures): {{over the counter}}, for {{cough}}. **With quinidine** (Nuedexta): for {{pseudobulbar affect}}, at most {{2 capsules}} in 24 hours. **With bupropion** (Auvelity): a different combination with its own page, which lists all its uses; one is FDA approval for agitation in {{Alzheimer}} dementia; dextromethorphan–quinidine is {{not approved}} for that.',BOTHD,[sx('dextromethorphan-quinidine',/Auvelity/)]),
 M(8,'Lidocaine patch and toxicity','Patch for post-herpetic neuralgia: up to {{3 patches}} on intact skin, at most {{12 hours}} in 24. No {{heat}} over it. Toxicity: agitation, confusion, {{psychosis}}, then seizures and breathing arrest. Blue or grey skin: {{methaemoglobinaemia}}. Either is an emergency: call for senior help and follow the hospital protocol or poison centre advice. FDA: avoid over-the-counter skin pain products with more than {{4%}} lidocaine (not the labelled 5% patch). {{Fluvoxamine}} and propranolol raise levels; severe {{liver}} disease raises the toxicity risk.',LID,[sx('lidocaine',/FDA warning on high-strength/),sx('lidocaine',/systemic toxicity/)]),
 M(9,'Riluzole','Approved for {{ALS}} only; not proven for OCD or depression. Liver tests before, {{monthly}} for 3 months, then periodically; do not use if transaminases are above {{5 times}} the upper limit; stop for signs of liver dysfunction. Fever: check {{neutrophils}}. New cough or breathlessness: look for {{interstitial lung disease}} and stop at once if it develops. Abdominal pain: check for {{pancreatitis}}; stop if suspected. {{Fluvoxamine}} may raise levels; smokers clear it faster.',RIL),
 M(10,'Nabiximols','{{THC}} plus CBD spray for MS spasticity; not sold in the US. {{Stop}} for hallucinations, paranoia, delusions or psychosis. Watch mood and suicidal thoughts (causal link not ruled out). Contraindicated with a personal or family history of schizophrenia or other {{psychosis}}, severe personality disorder or other significant psychiatric disorder (other than depression due to the underlying illness), and in {{breastfeeding}}. No {{driving}} until effects are known, or if drowsy or affected. Men and women: contraception during use and {{3 months}} after; add a {{barrier}} to hormonal methods.',NAB)];

const mk=n=>'om-mk-'+String(n).padStart(2,'0');
const questions=[
 Q('om-q-01','pre','Structure','Which of these medicines has a tricyclic-like structure?','Cyclobenzaprine',[['Riluzole','It is thought to reduce glutamate signalling; the entry describes no tricyclic structure.'],['Lidocaine','It is an amide local anaesthetic.'],['Dextromethorphan','It is a cough suppressant that blocks NMDA receptors.']],'This is why tricyclic-type cautions apply to it.',CYC.concat(RIL,LID,DXM),{mk:mk(2)}),
 Q('om-q-02','pre','CYP2D6','In the capsule for pseudobulbar affect, which partner blocks CYP2D6 so dextromethorphan stays in the blood?','Quinidine',[['Bupropion','It is paired with dextromethorphan in Auvelity, a different product.'],['Paracetamol','It is found in some cold products and can cause delayed liver injury.'],['Pseudoephedrine','It is found in some cold products and raises blood pressure.']],'Quinidine raises dextromethorphan exposure about 20-fold.',BOTHD,{mk:mk(5)}),
 Q('om-q-03','pre','Approval','What is riluzole approved for?','ALS',[['OCD','Studied, but not proven.'],['PBA','That is dextromethorphan–quinidine.'],['MS spasticity','That is nabiximols, outside the US.']],'Amyotrophic lateral sclerosis in adults.',RIL.concat(DXQ,NAB),{mk:mk(9)}),
 Q('om-q-04','pre','Psychosis history','Which of these is contraindicated with a personal or family history of psychosis?','Nabiximols',[['Riluzole','Its contraindication is past severe hypersensitivity to it.'],['Lidocaine','Its listed contraindication is hypersensitivity to amide local anaesthetics.'],['Cyclobenzaprine','Its contraindications include MAOIs, several heart conditions and hyperthyroidism.']],'It contains THC and CBD, and is not sold in the US.',NAB.concat(RIL,LID,CYC),{mk:mk(10)}),
 Q('om-q-05','pre','Patch time','For how long at most is a lidocaine patch worn in any 24 hours?','12 hours',[['6 hours','6 to 8 hours is the gap between dextromethorphan 15 mg capsules, not a patch limit.'],['18 hours','This goes beyond the labelled limit.'],['24 hours','Continuous wear goes beyond the labelled limit.']],'Up to 3 patches, up to 12 hours in any 24 hours.',LID.concat(DXM),{mk:mk(8)}),

 Q('om-q-06','post','Evidence','Which of these is described as not proven for OCD or depression?','Riluzole',[['Lidocaine','Its off-label note concerns other localised neuropathic pain.'],['Nabiximols','Its off-label note concerns cannabis use disorder.'],['Dextromethorphan–quinidine','Its off-label note concerns agitation in Alzheimer dementia.']],'The OCD pilot was negative on its main outcome, and a small bipolar depression pilot was negative.',RIL.concat(LID,NAB,DXQ),{mk:mk(1)}),
 Q('om-q-07','post','MAOI gap','A patient has just stopped an MAOI. For how long is cyclobenzaprine still contraindicated?','14 days',[['4 weeks','That is the nabiximols review point.'],['7 days','That is how long dextromethorphan–quinidine is taken once a day at the start.'],['3 months','That is the contraception period after nabiximols.']],'MAOIs are contraindicated, and for 14 days after stopping one.',CYC.concat(NAB,DXQ),{mk:mk(2),kind:'case'}),
 Q('om-q-08','post','SSRIs','A man on fluoxetine buys a dextromethorphan syrup. What does the entry warn of?','Higher levels, serotonin risk',[['Lower levels, poor cough relief','Fluoxetine blocks CYP2D6, so levels go up, not down.'],['Low platelets, immune reaction','That is a warning for dextromethorphan–quinidine.'],['Fast clearance, no added risk','The pair raises levels and adds serotonin syndrome risk.']],'Fluoxetine inhibits CYP2D6 and, as an SSRI, adds serotonin syndrome risk.',BOTHD,{mk:mk(3),kind:'case'}),
 Q('om-q-09','post','Misuse','A young man has hallucinations, nystagmus, slurred speech and an unsteady gait. Misuse of which drug is listed with these signs?','Dextromethorphan',[['Cyclobenzaprine','Its misuse note lists euphoria or relaxation, with sedation and fast heart rate.'],['Lidocaine','High levels give CNS toxicity; its profile rates misuse as none.'],['Riluzole','Its entry lists no misuse signs.']],'Effects can resemble PCP or ketamine.',DXM.concat(CYC,LID,RIL),{mk:mk(4),kind:'case'}),
 Q('om-q-10','post','Desipramine','With dextromethorphan–quinidine, what daily maximum does the entry give for desipramine?','40 mg',[['10 mg','That is the quinidine in one capsule.'],['20 mg','That is the dextromethorphan in one capsule.'],['35 mg','That is the paroxetine limit.']],'Start much lower: levels rose about 8-fold in a study with a higher-dose combination.',DXQ,{mk:mk(5)}),
 Q('om-q-11','post','Contraindications','Which of these rules out dextromethorphan–quinidine?','Heart failure',[['Mild liver impairment','No dose change in mild impairment.'],['Mild kidney impairment','No dose change in mild impairment.'],['Age over 75 years','Few were studied: start low and watch for dizziness and falls.']],'Heart failure is a listed contraindication, with QT problems and complete AV block without a pacemaker or high risk of it.',DXQ,{mk:mk(6)}),
 Q('om-q-12','post','Products','Which form of dextromethorphan is approved for pseudobulbar affect?','With quinidine',[['With bupropion','Auvelity is a different combination with its own page and uses, including agitation in Alzheimer dementia.'],['Alone, as syrup','That is an over-the-counter cough product.'],['In a cold mixture','That is a cough and cold product, which may add other ingredients.']],'The capsule is Nuedexta; generics are sold in the US.',BOTHD,{mk:mk(7)}),
 Q('om-q-13','post','Numbing creams','What did the 2024 FDA warning say to avoid?','OTC lidocaine over 4%',[['Cutting a patch down','Patches may be cut to size.'],['Using three patches','Up to 3 patches is the labelled limit.'],['Patches in old age','If debilitated, a smaller area is advised; no ban is stated.']],'Also do not apply them heavily over large or broken skin, and do not wrap the area.',LID,{mk:mk(8)}),
 Q('om-q-14','post','Liver tests','How often are liver tests done in the first 3 months of riluzole?','Every month',[['Every week','Weekly testing is not the schedule given.'],['Only once','There is a test before starting, then more during treatment.'],['Only if ill','Testing is scheduled, whether or not there are symptoms.']],'Before, monthly for 3 months, then periodically.',RIL,{mk:mk(9)}),
 Q('om-q-15','post','Psychosis','A patient abroad on nabiximols (not sold in the US) develops paranoia and delusions. What does the entry say to do?','Stop the spray',[['Cut one spray','The entry says stop, not reduce.'],['Wait for review','The 4-week review judges spasticity; do not wait for it.'],['Add a sedative','Sedatives add sedation with this spray.']],'Stop for hallucinations, paranoia, delusions or transient psychosis. Call for senior help and follow the hospital protocol or poison centre advice.',NAB,{mk:mk(10),kind:'case'}),

 Q('om-q-16','retest','Older adults','What does the entry say about cyclobenzaprine for older adults?','Generally avoid it',[['Use the ER capsule','The ER capsule is not recommended for them.'],['Usual adult dosing','Levels are higher in older adults.'],['Start at 10 mg','Tablets start at 5 mg and go slowly.']],'Beers Criteria: generally avoid.',CYC,{mk:mk(2)}),
 Q('om-q-17','retest','Children','Under what age must the 12-hour dextromethorphan suspension not be used?','4 years',[['6 years','Ages 4 to under 6 have their own smaller dose.'],['12 years','That is the lower limit for the 15 mg capsules.'],['18 years','That is a sales ban in several US states, not the labelled use limit.']],'Age limits depend on the product.',DXM,{mk:mk(7)}),
 Q('om-q-18','retest','Urine screen','Which false-positive urine drug screen can dextromethorphan cause?','Phencyclidine',[['Tricyclic','That is cyclobenzaprine.'],['Cannabinoid','No false positive of this kind is listed for any of the six.'],['Benzodiazepine','No false positive of this kind is listed for any of the six.']],'Confirm the result.',DXM.concat(CYC),{mk:mk(4)}),
 Q('om-q-19','retest','Dosing','From day 8, how often is one dextromethorphan–quinidine capsule taken?','Every 12 hours',[['Once a day','That is days 1 to 7.'],['Every 6 to 8 hours','That is the 15 mg dextromethorphan cough capsule, at 30 mg.'],['Only when needed','It is a scheduled dose.']],'No more than 2 capsules in 24 hours.',BOTHD,{mk:mk(6)}),
 Q('om-q-20','retest','Toxicity','What is the main treatment named for severe local anaesthetic toxicity?','IV lipid emulsion',[['Antipsychotic','The dextromethorphan overdose note says to avoid antipsychotics.'],['Naloxone','Given in dextromethorphan overdose if breathing is depressed and opioids may be involved.'],['Dialysis','The dextromethorphan–quinidine overdose note says dialysis does not remove quinidine.']],'Also stop or remove lidocaine and support the airway. This is an emergency: call for senior help and follow the hospital protocol or poison centre advice.',LID.concat(BOTHD),{mk:mk(8)}),
 Q('om-q-21','retest','Lungs','A man on riluzole develops interstitial lung disease. What does the entry say?','Stop at once',[['Halve the dose','The entry says stop, not reduce.'],['Take with food','Riluzole is taken on an empty stomach; food does not treat this.'],['Test monthly','Monthly is the early liver test schedule.']],'New cough or breathlessness: look for it. Call for senior help and follow the hospital protocol or poison centre advice.',RIL,{mk:mk(9),kind:'case'}),
 Q('om-q-22','retest','Trial response','At the 4-week review of nabiximols (not sold in the US), how much must spasticity improve to continue?','At least 20%',[['At least 10%','Below the stated bar.'],['At least 50%','Above the stated bar.'],['At least 75%','Above the stated bar.']],'Rated by the patient on a 0 to 10 scale; otherwise stop.',NAB,{mk:mk(10)}),
 Q('om-q-23','retest','CYP2D6 and QT','Which of these is contraindicated with dextromethorphan–quinidine?','Thioridazine',[['Memantine','It raises quinidine levels by 20% to 30%; not listed as contraindicated.'],['Digoxin','Its levels may double; not listed as contraindicated.'],['Codeine','It may work less well; not listed as contraindicated.']],'It prolongs QT and is cleared by CYP2D6; pimozide is another.',DXQ,{mk:mk(5)})];

const AC=ids=>src(ids);
const receptors=[
 {target:'NMDA receptor (blocked) and sigma-1 receptor (stimulated)',effect:'Actions of a cough suppressant whose misuse can resemble PCP or ketamine',dim:null,note:'Dextromethorphan. Serotonin syndrome can also occur with MAOIs or other serotonergic drugs.',sources:AC(DXM)},
 {target:'Acetylcholine action (anticholinergic)',effect:'Dry mouth and constipation; caution with urinary retention and angle-closure glaucoma',dim:null,note:'Cyclobenzaprine.',sources:AC(CYC)},
 {target:'Sodium channels (blocked)',effect:'Nerves conduct less, giving local anaesthesia; at high levels, CNS toxicity and seizures',dim:null,note:'Lidocaine.',sources:AC(LID)},
 {target:'CYP2D6 enzyme (inhibited)',effect:'Dextromethorphan stays in the blood and other drugs cleared by this enzyme rise',dim:null,note:'Quinidine, in dextromethorphan–quinidine.',sources:AC(DXQ)},
 {target:'Glutamate signalling (thought to be reduced)',effect:'Used in ALS; the exact way it helps is not known',dim:null,note:'Riluzole.',sources:AC(RIL)}];

const monitoring=draft({tracks:[
 {id:'cyclo',label:'Cyclobenzaprine',title:'Cyclobenzaprine: before and during',steps:[
   {when:'Before starting',what:'**Heart history**; **ECG** if any rhythm or conduction concern. Contraindicated: recovery after a heart attack, arrhythmias, heart block or conduction disturbance, heart failure, **hyperthyroidism**, hypersensitivity'},
   {when:'Medicines',what:'**MAOIs** (contraindicated, and for 14 days after stopping); **serotonergic drugs**; alcohol and CNS depressants; anticholinergic drugs'},
   {when:'Liver',what:'ER capsule: not with any liver impairment. Tablets and Tonmya: not if moderate or severe; lower dose if mild (details on the drug page)'},
   {when:'Age',what:'Older adults: generally avoid (Beers Criteria)'},
   {when:'Pregnancy',what:'**Tonmya**: pregnancy test advised before starting; contraception during treatment and for 2 weeks after'},
   {when:'During',what:'**Serotonin syndrome** signs, sedation, falls, confusion, urinary retention, constipation; Tonmya: mouth and gums'},
   {when:'Review',what:'**Is it still needed?** Spasm: stop by 2 to 3 weeks. Daily maximum 30 mg (tablets, ER capsules), 5.6 mg (Tonmya)'},
   {when:'Overdose',what:'Drowsiness, fast heart rate, arrhythmias, seizures, low blood pressure. ECG and cardiac monitoring, protect the airway, sodium bicarbonate for a wide QRS, benzodiazepines for seizures. Call a poison centre before any physostigmine. An emergency: call for senior help and follow the hospital protocol or poison centre advice'}],from:CYC},
 {id:'dxm',label:'Cough medicine',title:'When a patient takes or asks about dextromethorphan',steps:[
   {when:'Ask',what:'**MAOIs** (do not use with one, or within 2 weeks of stopping), **antidepressants**, alcohol, benzodiazepines and opioids, other cold products (same ingredient twice)'},
   {when:'Age',what:'**Under 4: do not use**; 15 mg capsules not for under 12'},
   {when:'Cough',what:'Ask a doctor first if long-term or with much phlegm; see one if over 7 days, returns, or comes with fever, rash or persistent headache'},
   {when:'Unexplained psychosis',what:'**Ask about cough medicines**, in dissociation too'},
   {when:'Serotonin syndrome or overdose',what:'Supportive care; benzodiazepines for agitation or serotonin syndrome; cyproheptadine if needed; cooling and fluids; **avoid antipsychotics** (advice differs: see the study guide); naloxone if breathing is depressed and opioids may be involved; check paracetamol and give acetylcysteine if needed. An emergency: call for senior help and follow the hospital protocol or poison centre advice'}],from:DXM},
 {id:'dxq',label:'With quinidine',title:'Dextromethorphan–quinidine: before and during',head:['When','What to do'],steps:[
   {when:'Before the first dose',what:'**Rule out the heart contraindications**; check the full drug list (**14 days** between this drug and an MAOI, in either direction); correct **potassium and magnesium**'},
   {when:'QT risk',what:'**ECG** at baseline and 3 to 4 hours after the first dose, including with QT-prolonging drugs or moderate or strong CYP3A4 inhibitors; repeat if risks change'},
   {when:'During',what:'**Potassium and magnesium**; dizziness and falls; serotonin syndrome with SSRIs or tricyclics; worsening of myasthenia gravis'},
   {when:'Fainting or palpitations',what:'**Stop**; an emergency: call for senior help and follow the hospital protocol or poison centre advice'},
   {when:'Bruising, jaundice, fever',what:'Low platelets or another immune reaction: **stop and do not give again**. Check **platelets and liver tests**'},
   {when:'From time to time',what:'**Reassess the need**: pseudobulbar affect can improve on its own'}],from:DXQ},
 {id:'lido',label:'Lidocaine',title:'Lidocaine patch and toxicity signs',steps:[
   {when:'Each review',what:'**Skin**, number of patches and hours worn; no heat over the patch'},
   {when:'Used patches',what:'Still hold much drug: **fold away from children and pets**'},
   {when:'New confusion, agitation or drowsiness',what:'**Possible toxicity, an emergency**: stop or remove the lidocaine and check all sources, creams included; call for senior help and follow the hospital protocol or poison centre advice'},
   {when:'Blue or grey skin, breathlessness',what:'**Methaemoglobinaemia**, an emergency: call for senior help and follow the hospital protocol or poison centre advice'},
   {when:'Suspected toxicity',what:'Stop or remove lidocaine, support airway and oxygen, control seizures, ECG monitoring; **IV lipid emulsion** for severe toxicity. An emergency: call for senior help and follow the hospital protocol or poison centre advice'},
   {when:'IV use',what:'Monitored setting only: continuous ECG, blood pressure and mental state'}],from:LID},
 {id:'ril',label:'Riluzole',title:'Riluzole: blood tests and warning signs',steps:[
   {when:'Before starting',what:'**Liver tests**; do not use if transaminases are above 5 times the upper limit'},
   {when:'First 3 months and after',what:'Liver tests **monthly**, then periodically; **stop** for signs of liver dysfunction such as raised bilirubin'},
   {when:'Fever',what:'Check the **neutrophil count**'},
   {when:'New cough or breathlessness',what:'Look for **interstitial lung disease**; stop at once if it develops'},
   {when:'Abdominal pain, nausea or vomiting',what:'Check for **pancreatitis**; stop if suspected'}],from:RIL},
 {id:'nab',label:'Nabiximols',title:'Nabiximols (not sold in the US)',steps:[
   {when:'Before starting',what:'**Personal and family psychiatric history**; pregnancy and breastfeeding; substance use; serious heart disease (avoid); epilepsy (caution)'},
   {when:'Contraception',what:'Men and women: reliable contraception during use and for **3 months** after; add a barrier to hormonal methods'},
   {when:'During',what:'**Mood, psychotic symptoms and suicidality**; mouth lining; misuse'},
   {when:'Driving',what:'Not until effects are known, and not if drowsy or otherwise affected'},
   {when:'At 4 weeks',what:'Continue only if spasticity improves by **at least 20%**'},
   {when:'Psychosis, hallucinations or suicidal thoughts',what:'**Stop** for hallucinations, paranoia, delusions or psychosis. For these or suicidal thoughts: **urgent review**, call for senior help and follow the hospital protocol or poison centre advice'}],from:NAB}],
 questions:[
 Q('om-mon-1','part','Monitoring','By when should cyclobenzaprine for muscle spasm be stopped?','2 to 3 weeks',[['2 to 3 days'],['2 to 3 months'],['2 to 3 years']],'Short courses only.',CYC),
 Q('om-mon-2','part','Monitoring','Someone taking dextromethorphan should see a doctor if the cough lasts longer than what?','7 days',[['2 days'],['1 month'],['3 months']],'Also if it comes back, or with fever, rash or persistent headache.',DXM),
 Q('om-mon-3','part','Monitoring','With QT risk, when is the ECG repeated after the first dextromethorphan–quinidine dose?','At 3 to 4 hours',[['At 30 to 60 minutes'],['At 20 to 24 hours'],['At 6 to 7 days']],'Also an ECG at baseline.',DXQ),
 Q('om-mon-4','part','Monitoring','A man using a lidocaine product turns blue-grey and breathless. What is suspected?','Methaemoglobinaemia',[['Thrombocytopenia'],['Pancreatitis'],['Neutropenia']],'Call for senior help and follow the hospital protocol or poison centre advice.',LID,{kind:'case'}),
 Q('om-mon-5','part','Monitoring','A man on riluzole has a fever. Which test is needed?','Neutrophil count',[['Serum sodium'],['Thyroid tests'],['Lipid profile']],'Severe neutropenia was reported in the first 2 months.',RIL,{kind:'case'}),
 Q('om-mon-6','part','Monitoring','When may someone starting nabiximols (not sold in the US) drive?','If known and unaffected',[['Straight away'],['After one dose'],['Even if drowsy']],'And not if drowsy or otherwise affected.',NAB)]});

const interactions=draft({lead:'The pairs worth knowing by heart. Each drug page lists more. Nabiximols is not sold in the US.',pairs:[
 {a:'Cyclobenzaprine',b:'MAOIs',text:'**Contraindicated**, and for 14 days after stopping one.',dir:'no',from:CYC},
 {a:'Cyclobenzaprine',b:'SSRIs, SNRIs, tricyclics, tramadol, bupropion, pethidine or verapamil',text:'**Serotonin syndrome** risk. Tramadol may also raise seizure risk.',dir:'risk',from:CYC},
 {a:'Cyclobenzaprine',b:'alcohol, other CNS depressants or anticholinergic drugs',text:'**More sedation** with depressants; **added anticholinergic effects**.',dir:'risk',from:CYC},
 {a:'Dextromethorphan',b:'MAOIs, including selegiline, rasagiline and safinamide',text:'**Do not use**, or within 2 weeks of stopping one.',dir:'no',from:DXM},
 {a:'Dextromethorphan',b:'fluoxetine, paroxetine or bupropion',text:'Levels **rise** through CYP2D6. Fluoxetine and paroxetine also add serotonin syndrome risk; watch for it with other serotonergic drugs. Auvelity, a fixed product, uses the bupropion effect on purpose; levels still rise when bupropion is taken with a cough product.',dir:'up',from:DXM},
 {a:'Dextromethorphan',b:'alcohol, benzodiazepines or opioids',text:'**Added CNS depression**; deaths reported with CNS depressants.',dir:'risk',from:DXM},
 {a:'Dextromethorphan–quinidine',b:'MAOIs',text:'**Contraindicated**: leave 14 days in either direction.',dir:'no',from:DXQ},
 {a:'Dextromethorphan–quinidine',b:'thioridazine, pimozide and other QT-prolonging CYP2D6 drugs, or quinidine, quinine or mefloquine',text:'**Contraindicated**.',dir:'no',from:DXQ},
 {a:'Dextromethorphan–quinidine',b:'QT-prolonging drugs (many antipsychotics) or moderate or strong CYP3A4 inhibitors',text:'**ECG** before and 3 to 4 hours after the first dose. QT-prolonging drugs that are also cleared by CYP2D6 are contraindicated.',dir:'risk',from:DXQ},
 {a:'Dextromethorphan–quinidine',b:'desipramine or paroxetine',text:'Their levels **rise**. Desipramine about 8-fold (higher-dose combination): start much lower, at most 40 mg a day. Paroxetine about 1.7 to 2.3-fold: consider a lower start, at most 35 mg a day. With SSRIs and tricyclics watch for **serotonin syndrome**.',dir:'up',from:DXQ},
 {a:'Dextromethorphan–quinidine',b:'aripiprazole',text:'The aripiprazole label advises **half the usual dose** (not when it is an add-on for major depression).',dir:'up',from:DXQ},
 {a:'Lidocaine',b:'fluvoxamine (and other strong CYP1A2 inhibitors) or beta-blockers such as propranolol',text:'Lidocaine levels **rise**; this matters much more with IV use than with the patch.',dir:'up',from:LID},
 {a:'Lidocaine',b:'class I antiarrhythmics or other local anaesthetics',text:'**Toxicity adds up**.',dir:'risk',from:LID},
 {a:'Lidocaine',b:'nitrates, sulfonamides and other oxidising drugs',text:'More **methaemoglobinaemia**.',dir:'risk',from:LID},
 {a:'Riluzole',b:'other liver-toxic drugs',text:'**Added risk of liver injury**.',dir:'risk',from:RIL},
 {a:'Riluzole',b:'fluvoxamine, ciprofloxacin or oral contraceptives (CYP1A2 inhibitors)',text:'May **raise** riluzole levels and adverse effects.',dir:'up',from:RIL},
 {a:'Riluzole',b:'smoking and other CYP1A2 inducers',text:'May **reduce benefit**; smokers clear it about 20% faster.',dir:'down',from:RIL},
 {a:'Nabiximols',b:'alcohol, hypnotics or sedatives',text:'**More sedation**; avoid alcohol.',dir:'risk',from:NAB},
 {a:'Nabiximols',b:'ketoconazole or fluconazole (CYP3A4 or CYP2C9 inhibitors)',text:'THC levels **rise**; starting or stopping one may need re-titration.',dir:'up',from:NAB},
 {a:'Nabiximols',b:'carbamazepine and other strong inducers',text:'Levels **fall**: avoid if possible.',dir:'down',from:NAB}],
 questions:[
 Q('om-int-1','part','Interactions','A woman on aripiprazole for schizophrenia starts dextromethorphan–quinidine. What does the entry say the aripiprazole label advises?','Half the usual dose',[['Twice the usual dose'],['No change is needed'],['A quarter of the dose']],'The exception is aripiprazole added for major depression.',DXQ,{kind:'case'}),
 Q('om-int-2','part','Interactions','With dextromethorphan–quinidine, what is the daily paroxetine limit in the entry?','35 mg',[['20 mg'],['50 mg'],['60 mg']],'Consider a lower start.',DXQ),
 Q('om-int-3','part','Interactions','What does carbamazepine do to nabiximols (not sold in the US)?','Lowers its levels',[['Raises its levels'],['Leaves it unchanged'],['Doubles its effect']],'Avoid if possible.',NAB),
 Q('om-int-4','part','Interactions','A man on riluzole starts smoking again. What can follow?','Less benefit',[['More benefit'],['Higher levels'],['No change at all']],'Smokers clear it about 20% faster.',RIL,{kind:'case'}),
 Q('om-int-5','part','Interactions','What does propranolol do to lidocaine levels?','Raises them',[['Lowers them'],['Abolishes them'],['Leaves them as they are']],'Propranolol cut clearance by 41% to 47%.',LID),
 Q('om-int-6','part','Interactions','Cyclobenzaprine with tramadol: besides serotonin syndrome, what risk is named?','Seizures',[['Neutropenia'],['Pancreatitis'],['Lupus-like illness']],'Both risks are in the entry.',CYC)]});

const special=draft({cols:[
 {id:'kidney',label:'Kidney',shared:'No specific advice does not mean no risk or no need to adjust. Read the entry. Nabiximols is not sold in the US.',cats:[
  ['Lower dose may be needed',{nabiximols:'Not sold in the US. Moderate or severe: lower doses may be needed; review often'}],
  ['Caution in severe impairment',{'dextromethorphan-quinidine':'No change if mild or moderate; severe not studied, higher levels likely',lidocaine:'No patch change listed; IV: slower clearance in severe impairment, metabolites can cause CNS toxicity'}],
  ['No label dose adjustment',{cyclobenzaprine:'',dextromethorphan:''}],
  ['Not addressed in the entry',{riluzole:''}]]},
 {id:'liver',label:'Liver',shared:'No specific advice does not mean no risk or no need to adjust. Read the entry. Nabiximols is not sold in the US.',cats:[
  ['Not recommended or do not use at some level',{cyclobenzaprine:'ER capsule: not at any degree; tablets and Tonmya: not if moderate or severe; lower dose if mild',nabiximols:'Not sold in the US. Moderate or severe: not advised',riluzole:'Levels about 1.7 times higher in mild and 3 times in moderate impairment, severe not studied; do not use if transaminases are above 5 times the upper limit'}],
  ['Caution: higher levels or toxicity risk',{lidocaine:'Severe disease raises the risk of toxic levels','dextromethorphan-quinidine':'No change if mild or moderate; severe not studied, higher levels likely'}],
  ['No label dose adjustment',{dextromethorphan:''}]]},
 {id:'older',label:'Older adults',shared:'The rows group what each entry says about age. A drug in a lower row is not thereby safe. Nabiximols is not sold in the US.',cats:[
  ['Generally avoid',{cyclobenzaprine:'Beers Criteria; if used, lower doses, and not the ER capsule'}],
  ['Caution, low start or smaller area',{'dextromethorphan-quinidine':'Start low; watch for dizziness and falls',lidocaine:'If debilitated, smaller patch area',nabiximols:'Not sold in the US. May have more central nervous system effects'}],
  ['No separate dose or difference stated',{dextromethorphan:'Check for serotonergic and sedating drugs',riluzole:'No overall differences in trials'}]]},
 {id:'children',label:'Under 18',shared:'A labelled use at one age or for one purpose is not approval for another. Nabiximols is not sold in the US.',cats:[
  ['Labelled by age, product by product',{dextromethorphan:'Under 4: do not use; 15 mg capsules not under 12'}],
  ['Not recommended, or a form never to use',{nabiximols:'Not sold in the US. Not recommended under 18',lidocaine:'Patch use is labelled for adults; never use the solution for teething (deaths)'}],
  ['Not established',{cyclobenzaprine:'Tablets: under 15; Tonmya: children','dextromethorphan-quinidine':'',riluzole:''}]]},
 {id:'pregnancy',label:'Pregnancy',shared:'Read the full entry before drawing any conclusion. The rows group what each one says. Nabiximols is not sold in the US.',cats:[
  ['Only if benefit outweighs risk, or clearly needed',{nabiximols:'Not sold in the US. Only if benefit outweighs fetal risk; contraception for men and women',lidocaine:'No adequate human studies; only if clearly needed'}],
  ['Possible harm from animal data',{cyclobenzaprine:'Tonmya: possible neural tube defects, use contraception during treatment and 2 weeks after; older tablets: no harm in animals, no adequate human studies','dextromethorphan-quinidine':'Developmental harm in animals; no adequate human data',riluzole:'Possible fetal harm; no human studies'}],
  ['Ask a health professional first',{dextromethorphan:''}]]},
 {id:'lactation',label:'Breastfeeding',shared:'Read the full entry before drawing any conclusion. The rows group what each one says. Nabiximols is not sold in the US.',cats:[
  ['Contraindicated',{nabiximols:'Not sold in the US. Contraindicated.'}],
  ['In milk: use caution',{cyclobenzaprine:'Low amounts pass into milk (Tonmya label)',lidocaine:'Passes into breast milk'}],
  ['Ask a health professional first',{dextromethorphan:''}],
  ['In milk, or limited or no human milk data',{'dextromethorphan-quinidine':'Quinidine passes into milk; not known for dextromethorphan',riluzole:'No human data; found in rat milk'}]]}]});

special.cols.forEach(c=>{const seen={};c.cats=c.cats.map(([label,drugs])=>{Object.keys(drugs).forEach(id=>{if(!BY[id])err.push('special '+c.id+' unknown '+id);if(seen[id])err.push('special '+c.id+' twice '+id);seen[id]=1;});return{label,drugs};});ALL.forEach(id=>{if(!seen[id])err.push('special '+c.id+' missing '+id);});});

const LV={N:0,L:1,M:2,H:3},LN={N:'none or minimal',L:'low',M:'moderate',H:'high'},DL={sedation:'sedation',interact:'drug interactions'};
const K=(n,dim,most,right,wrong)=>{const id='om-case-'+String(n).padStart(2,'0'),pos=(n*3)%4,o=wrong.slice();o.splice(pos,0,right);const l=x=>LV[BY[x].profile[dim]];
  wrong.forEach(w=>{if((most?l(right)-l(w):l(w)-l(right))<2)err.push(id+' gap '+w);});
  return{id,pool:'part',topic:'Profiles: '+TP,kind:'case',stem:'Looking only at '+DL[dim]+' in the app\'s profiles, which of these four drugs is rated '+(most?'highest':'lowest')+'?',options:o.map(x=>({t:BY[x].name,drug:x})),answer:pos,
   why:'**'+BY[right].name+'** is rated '+LN[BY[right].profile[dim]]+' for '+DL[dim]+'.',whyNot:o.map(x=>x===right?'':'Rated '+LN[BY[x].profile[dim]]+'.'),cmp:dim,from:o};};
const plus=(q,t)=>{q.why+=' '+t;return q;};
// only two two-level gaps exist in these six profiles: see lesson-notes.md
const cases=draft({note:'A study question about drug profiles. It is not a treatment recommendation.',questions:[
 plus(K(1,'sedation',1,'cyclobenzaprine',['dextromethorphan','dextromethorphan-quinidine','lidocaine']),'Care with driving, and with alcohol and other depressants.'),
 plus(K(2,'interact',0,'lidocaine',['cyclobenzaprine','dextromethorphan','dextromethorphan-quinidine']),'Low is not none: fluvoxamine and propranolol raise its levels.')]});

const mnemonics=draft({items:[
 {id:'om-mn-1',kind:'app',title:'Before cyclobenzaprine',phrase:'Mind The Heart',letters:[['M','MAOIs: contraindicated, and for 14 days after stopping one'],['T','Tricyclic-like: serotonin syndrome, anticholinergic effects, sedation'],['H','Heart: contraindicated with arrhythmia, heart block or conduction disturbance, heart failure, and in recovery after a heart attack']],note:'Not the full list. Hyperthyroidism and hypersensitivity are also contraindications. In older adults, generally avoid it.',from:CYC},
 {id:'om-mn-2',kind:'app',title:'Dextromethorphan: what psychiatry asks',phrase:'Cough Syrup Matters',letters:[['C','Check for MAOIs: do not use with one, or within 2 weeks of stopping it'],['S','Serotonin syndrome with serotonergic drugs'],['M','Misuse can look like psychosis']],note:'Not the full list. CNS depressants and other ingredients in cold products also matter.',from:DXM},
 {id:'om-mn-3',kind:'app',title:'Before dextromethorphan–quinidine',phrase:'Heart, Drugs, Salts',letters:[['H','Heart: contraindicated with prolonged or congenital long QT, history suggesting torsades de pointes, heart failure, or complete AV block without a pacemaker or high risk of it'],['D','Drugs: contraindicated with MAOIs (14 days in either direction), quinidine, quinine, mefloquine, and QT-prolonging CYP2D6 drugs such as thioridazine and pimozide; other QT drugs and moderate or strong CYP3A4 inhibitors need an ECG'],['S','Salts: correct low potassium and magnesium']],note:'Not the full list. Past low platelets, hepatitis, bone marrow depression or lupus-like reaction to quinidine, quinine or mefloquine, and dextromethorphan hypersensitivity, are also contraindications.',from:DXQ},
 {id:'om-mn-4',kind:'app',title:'Lidocaine patch',phrase:'Patch Half Day',letters:[['P','Patches: up to 3, on intact skin, no heat over them'],['H','Half the day at most: 12 hours in any 24'],['D','Drowsy, confused or agitated: possible toxicity, an emergency: stop or remove the lidocaine, check all sources, call for senior help and follow the hospital protocol or poison centre advice']],note:'Not the full list: methaemoglobinaemia too. Toxicity can go on to seizures and breathing arrest.',from:LID},
 {id:'om-mn-5',kind:'app',title:'Riluzole: what to watch',phrase:'Liver, Lungs, Count, Pancreas',letters:[['L','Liver tests before, monthly for 3 months, then periodically; stop for signs of liver dysfunction'],['L','Lungs: new cough or breathlessness; stop at once if it is interstitial lung disease'],['C','Count of neutrophils if feverish'],['P','Pancreas: abdominal pain, nausea or vomiting; stop if pancreatitis is suspected']],note:'Not the full list. Anaphylaxis is also listed.',from:RIL},
 {id:'om-mn-6',kind:'app',title:'Nabiximols: three checks',phrase:'Minds, Babies, Driving',letters:[['M','Minds: not with a personal or family history of psychosis, or severe personality or other significant psychiatric disorder (other than depression due to the illness); stop for hallucinations, paranoia, delusions or psychosis'],['B','Babies: contraception for men and women during use and for 3 months after, adding a barrier to hormonal methods; not in breastfeeding; pregnancy only if benefit outweighs fetal risk'],['D','Driving: not until effects are known, or if drowsy or otherwise affected']],note:'Not the full list. Not sold in the US.',from:NAB}]});

mnemonics.items.forEach(m=>{const caps=m.phrase.split(' ').filter(w=>/^[A-Z]/.test(w)),init=caps.length===1?caps[0]:caps.map(w=>w[0]).join('');if(init!==m.letters.map(l=>l[0]).join(''))err.push('letters '+m.id);m.letters.forEach(l=>{if(l[1][0]!==l[0])err.push('letter '+m.id+' '+l);});});
// no phrase may repeat one already in the app
require(path.join(root,'data','mnemonics.js'));
{const used=[];Object.keys(L.classes).filter(k=>k!==ID).map(k=>L.classes[k]).concat(Object.values(L.effects)).forEach(c=>((c.mnemonics||{}).items||[]).forEach(m=>used.push(m.phrase)));((window.PD_MNEM||{}).items||[]).filter(m=>!String(m.id).startsWith('om-')).forEach(m=>used.push(m.phrase));
 const low=used.map(p=>String(p).toLowerCase());mnemonics.items.forEach(m=>{if(low.includes(m.phrase.toLowerCase()))err.push('phrase taken '+m.phrase);});}

const SER=CYC.concat(DXM,DXQ),HALL=DXM.concat(LID,NAB);
const lesson=draft({rxActs:true,boxed,mustKnow,
 tags:[{label:'MAOI: contraindicated or do not use',drugs:MAOI},{label:'Serotonin syndrome risk',drugs:SER},{label:'Can cause hallucinations (misuse, toxicity or side effect)',drugs:HALL},{label:'Scheduled liver tests',drugs:RIL},{label:'Not sold in the US',drugs:NAB},{label:'Rated high for drug interactions',drugs:MAOI}],
 familyRule:'These six are not one family: learn each by why psychiatry meets it. **Pain**: cyclobenzaprine (think tricyclic) and lidocaine (at high levels it can cause confusion, psychosis and seizures). **Neurology**: dextromethorphan–quinidine (heart and CYP2D6 checks), riluzole (blood tests; not proven in psychiatry) and nabiximols (cannabinoid; psychosis history rules it out; not sold in the US). **Cough**: dextromethorphan (MAOIs, serotonin, misuse).',
 receptors,questions,monitoring,interactions,special,cases,mnemonics});

// checks
const ids={};Object.keys(L.classes).filter(k=>k!==ID).map(k=>L.classes[k]).concat(Object.values(L.effects)).forEach(c=>{(c.questions||[]).concat(...['monitoring','interactions','cases'].map(k=>(c[k]||{}).questions||[])).forEach(q=>ids[q.id]=1);});
const qs=questions.concat(monitoring.questions,interactions.questions,cases.questions);
qs.forEach(q=>{if(ids[q.id])err.push('dup '+q.id);ids[q.id]=1;if(q.options.length!==4||new Set(q.options.map(o=>o.t)).size!==4)err.push('options '+q.id);if(q.mk&&!mustKnow.some(m=>m.id===q.mk))err.push('mk '+q.id);
 if(q.cmp&&q.pool!=='part'){const l=i=>LV[BY[i].profile[q.cmp]],r=l(q.options[q.answer].drug);q.options.forEach((o,i)=>{if(i!==q.answer&&Math.abs(l(o.drug)-r)<2)err.push('gap '+q.id+' '+o.t);});}});
// the right answer should seldom be the longest option (test questions)
const longest=questions.filter(q=>{const r=q.options[q.answer].t.length;return q.options.every((o,i)=>i===q.answer||o.t.length<r);});
if(longest.length>questions.length*0.3)err.push('right answer longest: '+longest.map(q=>q.id).join(' '));
const n=p=>questions.filter(q=>q.pool===p).length;if(n('pre')!==5||n('post')!==10||n('retest')!==8||mustKnow.length!==10)err.push('counts');
mustKnow.forEach(m=>{if(!questions.some(q=>q.pool==='post'&&q.mk===m.id))err.push('no post question for '+m.id);const h=(m.text.match(/\{\{/g)||[]).length;if(h<5||h>8)err.push('hidden words '+m.id+' '+h);});
mustKnow.concat(mnemonics.items,qs.filter(q=>!q.id.startsWith('om-'))).forEach(x=>{if(!x.id.startsWith('om-'))err.push('id '+x.id);});
JSON.stringify(lesson,(k,v)=>{if((k==='from'||k==='drugs')&&Array.isArray(v))v.forEach(i=>{if(!BY[i])err.push(k+' '+i);});if(k==='url'&&!/^https:/.test(v))err.push('url '+v);return v;});
if(/kaplan|sadock|stahl|—/i.test(JSON.stringify(lesson)))err.push('banned text');
// claims that depend on the entries
const same=(what,a,b)=>{if(a.slice().sort().join()!==b.slice().sort().join())err.push(what+': '+a.join());};
const grp=g=>ALL.filter(i=>BY[i].group===g),has=(i,f,re)=>re.test([].concat(BY[i][f]||[]).join(' ').replace(/\*/g,''));
const all=(ids,f,re,what)=>ids.forEach(i=>{if(!has(i,f,re))err.push(what+' '+i);});
const eff=(i,re)=>re.test(BY[i].effects.serious.concat(BY[i].effects.common).join(' ').replace(/\*/g,''));
const sp=(i,k,re)=>re.test(String(BY[i].special[k]||'').replace(/\*/g,''));
const note=(i,re)=>BY[i].interactions.some(t=>re.test(t.replace(/\*/g,'')));
const where=(f,re)=>ALL.filter(i=>has(i,f,re));
same('boxed',ALL.filter(i=>(BY[i].boxed||[]).length),[]);
same('boxed card none',boxed.none,ALL);same('boxed card rows',[].concat(...boxed.exceptions.map(e=>e.drugs)),ALL);
same('pain',grp('pain'),PAIN);same('neuro',grp('neuro'),NEU);same('cough',grp('cough'),COUGH);
if(ALL.length!==6)err.push('group counts');
same('not sold in the US',ALL.filter(i=>BY[i].nonus),NAB);
same('MAOI',where('interactions',/MAOIs/),MAOI);
same('serotonin',ALL.filter(i=>eff(i,/Serotonin syndrome/)),SER);
same('hallucinations',ALL.filter(i=>eff(i,/hallucinations/i)),HALL);
same('scheduled liver tests',where('monitoring',/monthly for 3 months/),RIL);
same('interaction high',ALL.filter(i=>BY[i].profile.interact==='H'),MAOI);
same('interaction low',ALL.filter(i=>BY[i].profile.interact==='L'),LID);
same('sedation high',ALL.filter(i=>BY[i].profile.sedation==='H'),CYC);
same('sedation low',ALL.filter(i=>BY[i].profile.sedation==='L'),DXM.concat(DXQ,LID,RIL));
same('fluvoxamine',where('interactions',/Fluvoxamine/i),LID.concat(RIL));
same('false positive screen',where('interactions',/false-positive/),CYC.concat(DXM));
same('heart failure',ALL.filter(i=>/heart failure/i.test(BY[i].interactions.join(' ')+' '+BY[i].pk.notes.filter(t=>/contraindicated/i.test(t)).join(' '))),CYC.concat(DXQ));
same('psychosis history',where('interactions',/history of schizophrenia or other psychosis/),NAB);
same('breastfeeding contraindicated',ALL.filter(i=>sp(i,'lactation',/Contraindicated/)),NAB);
const lac=re=>ALL.filter(i=>sp(i,'lactation',re));
same('breastfeeding use caution',lac(/Use caution/),PAIN);
same('breastfeeding ask first',lac(/ask a health professional first/),DXM);
same('breastfeeding quinidine or no human data',lac(/Quinidine passes|No human data/),DXQ.concat(RIL));
same('beers',ALL.filter(i=>sp(i,'elderly',/Beers/)),CYC);
same('driving',where('monitoring',/Driving/),NAB);
same('approved PBA',ALL.filter(i=>BY[i].indications.approved.some(t=>/Pseudobulbar/.test(t))),DXQ);
same('approved ALS',ALL.filter(i=>BY[i].indications.approved.some(t=>/ALS/.test(t))),RIL);
same('not proven OCD',ALL.filter(i=>BY[i].indications.other.some(t=>/OCD: not proven/.test(t.replace(/\*/g,'')))),RIL);
if(!note('cyclobenzaprine',/SSRIs, SNRIs, tricyclics, tramadol, bupropion, pethidine \(meperidine\), verapamil: serotonin/))err.push('cyclo serotonin list');
if(!note('dextromethorphan-quinidine',/no more than 40 mg/)||!note('dextromethorphan-quinidine',/no more than 35 mg/))err.push('dxq limits');
if(!BY.lidocaine.notes.some(t=>/more than 4% lidocaine/.test(t.text)))err.push('lidocaine warning');
const old=L.classes[ID];if(old&&!process.argv.includes('--force')&&[old].concat(Object.values(old)).some(x=>x&&x.status==='reviewed'))err.push('reviewed content; use --force');
if(err.length){console.error(err.join('\n'));process.exit(1);}
// --keep (with --force): a correction Isay has approved keeps the status and review date already in data/learn.js
if(old&&process.argv.includes('--keep'))[[lesson,old]].concat(['monitoring','interactions','special','cases','mnemonics'].map(k=>[lesson[k],old[k]||{}])).forEach(([n,o])=>{if(o.status){n.status=o.status;n.reviewed=o.reviewed;}});
L.classes[ID]=lesson;
const f=path.join(root,'data/learn.js'),head=fs.readFileSync(f,'utf8').split('window.PD_LEARN')[0];
fs.writeFileSync(f,head+'window.PD_LEARN = '+JSON.stringify(L,null,1)+';\n');console.log('ok',ALL.length,'drugs,',qs.length,'questions');
