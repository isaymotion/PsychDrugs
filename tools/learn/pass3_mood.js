// Learn pass 3 content: Mood stabilizers, a whole-class lesson (lithium, anticonvulsants, calcium channel blockers).
// Run from PsychDrugs/:
//   node ../pd-dev/tools/learn/pass3_mood.js [--live]            first run; --live writes a NEW lesson as reviewed today (Manila time), else draft
//   node ../pd-dev/tools/learn/pass3_mood.js --force [--keep]    rewrite; --keep: keep the statuses and dates found, for corrections Isay approved
// Writes classes['mood-stabilizers'] into data/learn.js. Every line comes from the reviewed entries named in `from`
// (some receptor rows also cite a reviewed Library source). Refuses to overwrite a lesson or part marked reviewed unless --force.
const fs=require('fs'),path=require('path');global.window={};const root=process.cwd();
['drugs','learn','library','library-more'].forEach(f=>require(path.join(root,'data',f+'.js')));
const D=window.PD,L=window.PD_LEARN,LIB=window.PD_LIB,ID='mood-stabilizers',TP='Mood stabilizers',BY={},err=[];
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
const VPA='Valproate (divalproex)';

const BOX=['carbamazepine','lamotrigine','lithium','nimodipine','phenytoin','valproate'];
const boxed={sharedLabel:'No shared box',shared:'**Suicidal thoughts and behaviour** are listed for every anticonvulsant here, as a serious risk and not as a boxed warning. There is **no single class-wide box**: six drugs have their own.',
 exceptions:[{drugs:['lithium'],text:'**Toxicity** is closely related to the serum level and can occur close to the therapeutic level.'},
  {drugs:['valproate'],text:'**Liver failure**, **fetal harm** and **pancreatitis**.'},
  {drugs:['carbamazepine'],text:'**Serious skin reactions** linked to HLA-B*1502, and **aplastic anaemia and agranulocytosis**.'},
  {drugs:['lamotrigine'],text:'**Serious skin rashes**, including Stevens-Johnson syndrome.'},
  {drugs:['phenytoin'],text:'**Injection only**: cardiovascular risk with rapid IV infusion.'},
  {drugs:['nimodipine'],text:'**Capsules**: never give the contents IV or by any other parenteral route. The oral solution label has no box.'}],
 none:ALL.filter(i=>!BOX.includes(i)),sources:src(BOX)};

const M=(n,title,text,drugs,more)=>({id:'ms-mk-'+String(n).padStart(2,'0'),title,text,drugs,sources:src(drugs).concat(more||[])});
const mustKnow=[
 M(1,'Lithium levels','Sample the level {{12 hours}} after the last dose. Take the first one {{3 days}} after starting (US label; NHS guidance says 1 week). Current labels aim for {{0.8 to 1.2 mEq/L}} in the acute phase and {{0.8 to 1.0 mEq/L}} in maintenance. NICE gives a lower target of {{0.6 to 0.8 mmol/L}}. Local practice decides which to follow.',['lithium'],[sx('lithium',/NICE/)]),
 M(2,'Lithium toxicity','The margin is narrow: toxicity can occur {{close to the therapeutic level}}, with levels from {{1.5 mEq/L}}. Above 3 mEq/L it may progress to {{seizures, coma and irreversible brain damage}}. Early signs are {{diarrhoea, vomiting, drowsiness, muscle weakness and poor coordination}}, and a {{coarse tremor}} points to toxicity. It can occur at a {{normal level}}, so take symptoms seriously: stop lithium, check a level and treat it as urgent. There is no antidote; {{haemodialysis}} is preferred for severe toxicity.',['lithium'],[sx('lithium',/Specialist Pharmacy/)]),
 M(3,'What moves a lithium level','These raise it: {{diuretics}}, {{NSAIDs}}, {{ACE inhibitors and ARBs}}, and nitroimidazoles such as metronidazole. These lower it: {{acetazolamide}}, xanthines, urea and sodium bicarbonate. Re-check the level when an interacting drug changes or during illness.',['lithium']),
 M(4,'Kidney, thyroid and calcium','Lithium can cause {{nephrogenic diabetes insipidus}} and chronic kidney disease, thyroid abnormalities, and {{hypercalcaemia}} with hyperparathyroidism. The label asks for thyroid tests before starting, at {{3 months}}, then every 6 to 12 months, plus calcium, kidney function and sodium. Avoid it if CrCl is under {{30 mL/min}}.',['lithium']),
 M(5,'Valproate: three boxes and pregnancy','Boxed for {{liver failure}}, {{fetal harm}} and {{pancreatitis}}. Malformations are about {{4 times}} as frequent as with other antiseizure monotherapies, and IQ is lower. For migraine it is {{contraindicated}} in pregnancy, and in women who could become pregnant and are not using effective contraception. For other uses in such women, only if {{other drugs have failed}}, with effective contraception. Also contraindicated in {{liver disease}}, known POLG mitochondrial disorders (or suspected ones under age 2) and {{urea cycle disorders}}.',['valproate']),
 M(6,'Lamotrigine: go slowly','Its US label is for {{maintenance}} in adults with bipolar I, not for acute mood episodes. One guideline (CANMAT/ISBD 2018) also lists it first-line for bipolar I depression. The boxed rash risk rises with {{valproate}}, too high a starting dose and too fast a titration. Valproate raises lamotrigine about {{2-fold}}, so in adults with bipolar I, weeks 1 to 2 are {{25 mg every other day}} with it. {{Stop at the first sign of rash}} unless clearly not drug-related. After more than {{5 half-lives}} off the drug, titrate again from the start.',['lamotrigine','valproate']),
 M(7,'Carbamazepine','Boxed for {{serious skin reactions}} (SJS and TEN): test {{HLA-B*1502}} before starting in at-risk ancestry (the label names parts of the {{Philippines}}), and do not use it if positive unless the benefit clearly outweighs the risk. Also boxed for {{aplastic anaemia and agranulocytosis}}, so get a blood count first. Only the Equetro capsule is labelled for bipolar mania. It induces its own metabolism over {{3 to 5 weeks}} and makes {{hormonal contraceptives}} and DOACs less effective.',['carbamazepine']),
 M(8,'Carbamazepine relatives: watch the sodium','{{Hyponatraemia}} is the signature problem of {{oxcarbazepine}}, mostly in the first 3 months. {{Carbamazepine}} and {{eslicarbazepine}} cause it too. All three can also weaken {{hormonal contraception}}. Oxcarbazepine has no bipolar label and its evidence in mania is {{inadequate}}. It has {{25 to 30%}} cross-hypersensitivity with carbamazepine, and it is not combined with eslicarbazepine.',['oxcarbazepine','carbamazepine','eslicarbazepine']),
 M(9,'The other anticonvulsants','None of the nine has a {{US-labelled psychiatric use}}. Mood evidence is {{negative or very limited}} for eslicarbazepine, zonisamide and levetiracetam. Know the risks: topiramate {{cognitive slowing}}, kidney stones and fetal harm; gabapentinoids {{breathing depression}} and misuse; levetiracetam {{behaviour and mood}} reactions; tiagabine {{seizures in people without epilepsy}}; cannabidiol {{liver injury}}; phenytoin {{saturable metabolism}}, so a small dose rise can raise the level out of proportion.',['eslicarbazepine','zonisamide','levetiracetam','topiramate','gabapentin','pregabalin','tiagabine','cannabidiol','phenytoin']),
 M(10,'Calcium channel blockers','They are {{not proven mood stabilisers}}. For {{verapamil}}, controlled trials do not show that it works in mania. {{Nimodipine}} and isradipine have very thin evidence, and amlodipine has no adequate evidence. Verapamil with {{lithium}} can cause neurotoxicity, and it can raise {{carbamazepine}} levels. Never give nimodipine capsule contents {{IV}}.',['verapamil','nimodipine','isradipine','amlodipine'],[sx('verapamil',/Janicak/)])];

const mk=n=>'ms-mk-'+String(n).padStart(2,'0');
const questions=[
 Q('ms-q-01','pre','Lithium levels','When is a routine serum lithium level sampled?','12 hours after the last dose',[['1 hour after the last dose','This is near the peak. Levels are read at 12 hours.'],['4 hours after the last dose','Too early: the targets assume 12 hours.'],['At any time of day','The timing matters, because the targets assume 12 hours.']],'The label targets assume a sample taken 12 hours after the last dose.',['lithium'],{mk:mk(1)}),
 Q('ms-q-02','pre','Interactions','Which of these raises lamotrigine levels about 2-fold?',VPA,[['Carbamazepine','It lowers lamotrigine by about 40%.'],['Phenytoin','It lowers lamotrigine by about 40%.'],['Phenobarbital','It lowers lamotrigine by about 40%.']],'This is why the titration table has a separate valproate column.',['lamotrigine','valproate','carbamazepine','phenytoin'],{mk:mk(6)}),
 Q('ms-q-03','pre','Pregnancy','Which of these four is rated highest for teratogenicity?',VPA,[['Lamotrigine','Rated low.'],['Oxcarbazepine','Rated low.'],['Levetiracetam','Rated low.']],'Valproate is boxed for fetal harm.',['valproate','lamotrigine','oxcarbazepine','levetiracetam'],{mk:mk(5),cmp:'teratogen'}),
 Q('ms-q-04','pre','Lithium interactions','A man on a steady dose of lithium starts taking a regular NSAID. What is expected?','His lithium level rises',[['His lithium level falls','NSAIDs raise the level.'],['His lithium level is unchanged','NSAIDs are a named interaction.'],['His lithium level falls, then rises','NSAIDs raise the level.']],'NSAIDs, diuretics, ACE inhibitors and ARBs raise lithium levels.',['lithium'],{mk:mk(3),kind:'case'}),
 Q('ms-q-05','pre','Genetic testing','Which genetic test comes before carbamazepine in people of at-risk ancestry?','HLA-B*1502',[['CYP2D6 genotype','This concerns drug metabolism, not the skin reaction risk here.'],['POLG mutation testing','POLG disease matters for valproate.'],['HLA-B27 typing','Not a test named for this drug.']],'HLA-B*1502 is linked to Stevens-Johnson syndrome and toxic epidermal necrolysis.',['carbamazepine','valproate'],{mk:mk(7)}),

 Q('ms-q-06','post','Lithium levels','What maintenance range do the current lithium labels give?','0.8 to 1.0 mEq/L',[['0.2 to 0.4 mEq/L','Below both the label and the NICE targets.'],['1.5 to 2.0 mEq/L','Toxicity begins at 1.5 mEq/L.'],['2.0 to 2.5 mEq/L','This is in the toxic range.']],'Current labels give 0.8 to 1.0 mEq/L for maintenance. NICE gives a lower target of 0.6 to 0.8 mmol/L. Local practice decides.',['lithium'],{mk:mk(1)}),
 Q('ms-q-07','post','Lithium toxicity','A woman on lithium has new vomiting and unsteadiness, but her level is within the usual range. What is the best reading?','Toxicity is still possible, so assess her now',[['Toxicity is excluded by a level in range','Toxicity can occur at a normal level.'],['Recheck only at the next routine visit','Symptoms need attention now.'],['The dose can be raised, as the level allows','A dose rise could worsen toxicity.']],'Toxicity can occur at a normal level. Do not rely on levels alone.',['lithium'],{mk:mk(2),kind:'case'}),
 Q('ms-q-08','post','Lithium interactions','Which of these lowers lithium levels?','Acetazolamide',[['A thiazide diuretic','Thiazides and most other diuretics raise lithium levels.'],['An ACE inhibitor','It raises lithium levels.'],['Metronidazole','It raises lithium levels.']],'Acetazolamide, urea, xanthines and sodium bicarbonate lower levels.',['lithium'],{mk:mk(3)}),
 Q('ms-q-09','post','Lithium monitoring','A man on lithium passes large amounts of urine and is always thirsty. Which lithium problem must be considered?','Nephrogenic diabetes insipidus',[['Acute angle-closure glaucoma','This is a topiramate and zonisamide warning.'],['Aplastic anaemia','This is boxed for carbamazepine.'],['Acute pancreatitis','This is boxed for valproate.']],'Lithium can cause nephrogenic diabetes insipidus, which shows as passing a lot of urine and thirst. Kidney function and sodium are followed.',['lithium'],{mk:mk(4),kind:'case'}),
 Q('ms-q-10','post','Pregnancy','For a woman who could become pregnant, when is valproate used for bipolar mania?','Only if other drugs failed, with effective contraception',[['As first choice, as long as she takes folic acid every day','Folic acid may reduce risk but does not remove it.'],['Whenever the trough level is kept within the target range','A level in range does not remove fetal risk.'],['Freely, as long as a pregnancy test is negative at the start','Contraception and failure of other drugs are both required.']],'Valproate is boxed for neural tube defects, other malformations and lower IQ.',['valproate'],{mk:mk(5),kind:'case'}),
 Q('ms-q-11','post','Lamotrigine titration','A woman with bipolar I disorder takes valproate. What is her lamotrigine dose in weeks 1 to 2?','25 mg every other day',[['25 mg every day','This is for neither valproate nor inducers.'],['50 mg every day','This is for inducers without valproate.'],['50 mg every other day','No group in the table starts with this.']],'Valproate raises lamotrigine slightly more than 2-fold.',['lamotrigine'],{mk:mk(6),kind:'case'}),
 Q('ms-q-12','post','Enzyme induction','A woman on an oestrogen-containing contraceptive starts carbamazepine. What is the main concern?','The contraceptive may fail',[['The contraceptive level rises','Carbamazepine is an inducer, so it lowers it.'],['Carbamazepine stops working','The named problem is the contraceptive.'],['Nothing changes for either one','This is a named interaction.']],'Carbamazepine lowers many drugs, hormonal contraceptives among them.',['carbamazepine'],{mk:mk(7),kind:'case'}),
 Q('ms-q-13','post','Sodium','An older man on oxcarbazepine becomes confused. Which blood test matters most here?','Serum sodium',[['Serum calcium','Calcium is followed with lithium.'],['Liver enzymes','Liver injury is not the signature problem of oxcarbazepine.'],['Serum bicarbonate','This is followed with topiramate and zonisamide.']],'Hyponatraemia is the signature problem of oxcarbazepine, and older people need it watched.',['oxcarbazepine'],{mk:mk(8),kind:'case'}),
 Q('ms-q-14','post','Special features','Which of these carries a warning for new seizures in people without epilepsy while they are taking it?','Tiagabine',[['Gabapentin','With gabapentin, seizures are a risk of stopping abruptly.'],['Zonisamide','With zonisamide, seizures are a risk if it is stopped suddenly.'],['Levetiracetam','It can worsen existing seizures.']],'It has happened at doses as low as 4 mg a day, often with drugs that lower the seizure threshold.',['tiagabine','gabapentin','zonisamide','levetiracetam'],{mk:mk(9)}),
 Q('ms-q-15','post','Evidence','What do controlled trials say about verapamil for acute mania?','Not shown to work',[['As good as lithium','Pooled trials did not even beat placebo.'],['Better than valproate','No advantage has been shown; pooled trials did not beat placebo.'],['Proven for maintenance','There are no controlled maintenance data.']],'Pooled small trials were no better than placebo.',['verapamil'],{mk:mk(10)}),

 Q('ms-q-16','retest','Lithium toxicity','Which treatment is preferred for severe lithium toxicity?','Haemodialysis',[['A specific antidote','There is no antidote.'],['Activated charcoal alone','Haemodialysis is the preferred option for severe toxicity.'],['Waiting for the next level','Severe toxicity needs urgent care.']],'There is no antidote. Haemodialysis is preferred for severe toxicity. Call for senior help and follow your hospital protocol.',['lithium'],{mk:mk(2)}),
 Q('ms-q-17','retest','Lithium dosing','At what level of kidney function does the US label say to avoid lithium?','CrCl under 30 mL/min',[['CrCl under 90 mL/min','From 30 to 89 the label says start lower and go slowly.'],['CrCl under 70 mL/min','This is the halving point for topiramate.'],['CrCl under 50 mL/min','This is the halving point for eslicarbazepine.']],'Lithium is cleared by the kidneys.',['lithium','topiramate','eslicarbazepine'],{mk:mk(4)}),
 Q('ms-q-18','retest','Cognition','Which of these four is rated highest for cognitive effects?','Topiramate',[['Lamotrigine','Rated low.'],['Lithium','Rated low.'],['Levetiracetam','Rated low.']],'Topiramate is linked to cognitive slowing.',['topiramate','lamotrigine','lithium','levetiracetam'],{mk:mk(9),cmp:'cognitive'}),
 Q('ms-q-19','retest','Lamotrigine','A man stopped lamotrigine several weeks ago, more than 5 half-lives. How is it restarted?','Titrate again from the start',[['Resume the old full dose','Rash risk rises when the escalation is skipped.'],['Resume at half the old dose','The rule is to start the titration again.'],['Double the old dose once','This would be dangerous.']],'A rash-related stop is different: do not restart unless the benefit clearly outweighs the risk.',['lamotrigine'],{mk:mk(6),kind:'case'}),
 Q('ms-q-20','retest','Valproate','A woman on valproate has abdominal pain, nausea and vomiting. Which boxed risk must be considered?','Pancreatitis',[['Agranulocytosis','Boxed for carbamazepine, not valproate.'],['Skin necrolysis','Boxed for carbamazepine and lamotrigine.'],['Kidney stones','A topiramate and zonisamide risk, not a box.']],'Pancreatitis on valproate can be fatal and haemorrhagic.',['valproate'],{mk:mk(5),kind:'case'}),
 Q('ms-q-21','retest','Gabapentinoids','A man on pregabalin is also given an opioid. What is the most serious concern?','Respiratory depression',[['Hypertensive crisis','Not a listed effect of this pair.'],['Lithium toxicity','Nothing says he takes lithium.'],['Low blood sodium','The named concern is breathing.']],'The risk also applies with other sedatives and lung disease.',['pregabalin','gabapentin'],{mk:mk(9),kind:'case'}),
 Q('ms-q-22','retest','Carbamazepine','Why can carbamazepine levels fall in the first weeks on an unchanged dose?','It induces its own metabolism',[['It is cleared only by the kidneys','It is metabolised by CYP3A4.'],['It stops being absorbed in the gut','This is not described.'],['It binds more tightly to protein','This is not the reason given.']],'Autoinduction is complete in 3 to 5 weeks.',['carbamazepine'],{mk:mk(7)}),
 Q('ms-q-23','retest','Safety','What is the boxed warning on nimodipine capsules?','Never give the contents IV',[['Never take them near a meal','They are taken away from meals, but that is not the box.'],['Screen for HLA-B*1502 first','That is the carbamazepine advice.'],['Check lithium levels weekly','Not a nimodipine warning.']],'Deaths have followed parenteral use. The capsules are for the mouth or gut only.',['nimodipine'],{mk:mk(10)})];

const AC=ids=>src(ids);
const receptors=[
 {target:'Voltage-gated sodium channels',effect:'Steadier neuronal membranes and less glutamate release',dim:null,note:'Described for carbamazepine, lamotrigine, phenytoin, eslicarbazepine and, with T-type calcium channels, zonisamide. How this relates to mood is not established.',sources:AC(['carbamazepine','lamotrigine','phenytoin','eslicarbazepine','zonisamide'])},
 {target:'Alpha-2-delta calcium channel subunit',effect:'Relief of nerve pain after shingles',dim:null,note:'Gabapentin and pregabalin bind this subunit. They do not block a transmitter receptor.',sources:AC(['gabapentin','pregabalin'])},
 {target:'L-type calcium channels',effect:'Lower blood pressure',dim:null,note:'Nimodipine and isradipine block the L-type channel. Verapamil and amlodipine are calcium channel blockers too. Verapamil also slows the heart.',sources:AC(['verapamil','amlodipine','nimodipine','isradipine']).concat([lib('ccav')])},
 {target:'GABA transporter 1 (GAT-1)',effect:'More GABA stays in the synapse',dim:null,note:'Tiagabine.',sources:AC(['tiagabine']).concat([lib('gaba')])},
 {target:'Carbonic anhydrase',effect:'Metabolic acidosis and kidney stones',dim:null,note:'Topiramate and zonisamide. Combining them adds to the risk.',sources:AC(['topiramate','zonisamide'])}];

const monitoring=draft({tracks:[
 {id:'lithium',label:'Lithium',title:'Lithium: levels and organs',steps:[
   {when:'Before starting',what:'**Kidney function**, **thyroid**, **calcium**, pregnancy; ECG if cardiovascular risk (NHS SPS also lists BMI, blood count and electrolytes)'},
   {when:'After starting or a dose change',what:'**Level**, 12 hours after the last dose. Label: 3 days after starting, then until stable. NHS SPS: 1 week after, then weekly until stable'},
   {when:'First year once stable',what:'NHS SPS: level every **3 months**'},
   {when:'Later',what:'NHS SPS: level, kidney function, calcium, thyroid, electrolytes and weight every **3 to 6 months**'},
   {when:'Thyroid (label)',what:'Before starting, at **3 months**, then every 6 to 12 months'},
   {when:'Interacting drug, illness or change in activity',what:'**Re-check the level**'}],
  note:'NHS SPS asks for checks at least every 3 months in some groups, such as age 65 or over, interacting drugs, or a last level of 0.8 mmol/L or above. Avoid lithium if Brugada syndrome is present or suspected. Toxicity can occur at a normal level.',from:['lithium']},
 {id:'valproate',label:'Valproate',title:'Valproate: liver, blood and pancreas',steps:[
   {when:'Before starting',what:'**Liver tests**, blood count with **platelets**, coagulation tests, pregnancy status and contraception'},
   {when:'First 6 months',what:'**Liver tests frequently**'},
   {when:'Periodically',what:'Blood count, coagulation and liver tests'},
   {when:'Lethargy, vomiting or mental change',what:'**Ammonia**'},
   {when:'Abdominal pain, nausea or vomiting',what:'Think of **pancreatitis**'},
   {when:'Levels, as needed',what:'Mania trough 50 to 125 mcg/mL (delayed release). The risk of low platelets rises significantly at troughs of 110 mcg/mL or more in women, 135 or more in men'}],from:['valproate']},
 {id:'cbz',label:'Carbamazepine and relatives',title:'Carbamazepine, oxcarbazepine and eslicarbazepine',steps:[
   {when:'Before carbamazepine',what:'**HLA-B*1502** in at-risk ancestry; blood count with platelets; liver tests, urinalysis, BUN, **sodium**, cholesterol, thyroid, eye examination'},
   {when:'During carbamazepine',what:'Blood count and the same tests periodically; watch for rash, fever, bruising, sore throat'},
   {when:'Oxcarbazepine',what:'**Serum sodium** in maintenance, especially in older adults, with symptoms or other sodium-lowering drugs. Consider HLA-B*1502 testing in at-risk ancestry'},
   {when:'Eslicarbazepine',what:'**Sodium** with symptoms or more seizures; kidney function (sets the dose); liver tests if symptoms'},
   {when:'Any of the three',what:'Review **contraception**'}],
  note:'The Tegretol label gives a usual carbamazepine range of 4 to 12 mcg/mL. The dose predicts the level poorly.',from:['carbamazepine','oxcarbazepine','eslicarbazepine']},
 {id:'lamotrigine',label:'Lamotrigine',title:'Lamotrigine: rash watch',steps:[
   {when:'Every titration step',what:'**Check for rash**. Report rash, fever or mouth sores at once'},
   {when:'First sign of rash',what:'**Stop**, unless clearly not drug-related'},
   {when:'Oestrogen contraceptive started or stopped, or pregnancy',what:'**Reassess the dose**'},
   {when:'During treatment',what:'Mood and suicidal thoughts; heart rhythm in heart disease; fever with rash and organ signs (haemophagocytic lymphohistiocytosis)'}],
  note:'No routine laboratory tests or levels are required.',from:['lamotrigine']},
 {id:'pregnancy',label:'Pregnancy potential',title:'Pregnancy and contraception',steps:[
   {when:'Before starting',what:'**Pregnancy status and contraception**, above all with valproate'},
   {when:'Carbamazepine, oxcarbazepine, eslicarbazepine, phenytoin, topiramate',what:'Hormonal contraception may be **weakened** (topiramate: more likely above 200 mg a day)'},
   {when:'Lamotrigine and oxcarbazepine in pregnancy',what:'Levels may **fall**; monitor, also after birth'},
   {when:'Levetiracetam in pregnancy',what:'Levels can fall, especially in the third trimester'},
   {when:'Lithium in pregnancy',what:'Monitor levels. Consider **fetal echocardiography** at 16 to 20 weeks after first-trimester exposure. Decrease or stop 2 to 3 days before delivery. Breastfeeding is not recommended'}],
  note:'These are study points. Pregnancy decisions need the full entry and specialist advice.',from:['valproate','carbamazepine','oxcarbazepine','eslicarbazepine','phenytoin','topiramate','lamotrigine','levetiracetam','lithium']},
 {id:'others',label:'Other drugs',title:'Other anticonvulsants and verapamil',head:['Drug','What to follow'],steps:[
   {when:'Topiramate and zonisamide',what:'**Serum bicarbonate** at baseline and periodically; sudden blurred vision or eye pain is urgent'},
   {when:'Cannabidiol',what:'**ALT, AST, bilirubin** before starting, at 1, 3 and 6 months, then periodically'},
   {when:'Gabapentin and pregabalin',what:'Kidney function for dosing; **sedation and breathing**; signs of misuse'},
   {when:'Levetiracetam',what:'**Irritability, aggression, psychosis** and suicidal thoughts; ask family'},
   {when:'Phenytoin',what:'**Levels** (total 10 to 20 mcg/mL); unbound level if albumin is low. Toxicity guide: nystagmus near 20, ataxia near 30, slurred speech and lethargy above 40 mcg/mL'},
   {when:'Verapamil',what:'Blood pressure, heart rate and **ECG (PR interval)**; signs of heart failure'}],from:['topiramate','zonisamide','cannabidiol','gabapentin','pregabalin','levetiracetam','phenytoin','verapamil']}],
 questions:[
 Q('ms-mon-1','part','Monitoring','How often does the lithium label ask for thyroid tests after the 3-month check?','Every 6 to 12 months',[['Every 2 weeks'],['Every 5 years'],['Only with symptoms']],'Thyroid tests are done before starting, at 3 months, then every 6 to 12 months.',['lithium']),
 Q('ms-mon-2','part','Monitoring','In which period are frequent liver tests most important on valproate?','The first 6 months',[['The second year'],['After 5 years'],['Only after stopping']],'Liver failure is mostly in the first 6 months.',['valproate']),
 Q('ms-mon-3','part','Monitoring','A woman on valproate becomes lethargic and starts vomiting. Which test should be checked?','Ammonia',[['Serum calcium'],['HLA-B*1502'],['Bicarbonate']],'Hyperammonaemia can occur. Liver and pancreas problems also need thought.',['valproate'],{kind:'case'}),
 Q('ms-mon-4','part','Monitoring','Which blood test is done before starting carbamazepine because of its boxed warning?','A complete blood count',[['A serum calcium level'],['A serum prolactin level'],['A fasting insulin level']],'Carbamazepine is boxed for aplastic anaemia and agranulocytosis.',['carbamazepine']),
 Q('ms-mon-5','part','Monitoring','What routine laboratory tests does lamotrigine require?','None',[['Weekly blood counts'],['Monthly drug levels'],['Yearly thyroid tests']],'Watch the skin instead, at every titration step.',['lamotrigine']),
 Q('ms-mon-6','part','Monitoring','Which test is followed with both topiramate and zonisamide?','Serum bicarbonate',[['Serum lithium'],['Serum prolactin'],['Serum ferritin']],'Both inhibit carbonic anhydrase and can cause metabolic acidosis.',['topiramate','zonisamide'])]});

const interactions=draft({lead:'The pairs worth knowing by heart. Every drug page has the full list.',pairs:[
 {a:'Lithium',b:'NSAIDs, diuretics, ACE inhibitors, ARBs or metronidazole',text:'Lithium levels **rise**, which can cause toxicity. Re-check the level.',dir:'up',from:['lithium']},
 {a:'Lithium',b:'acetazolamide, xanthines, urea or sodium bicarbonate',text:'Lithium levels **fall**. SGLT2 inhibitors may lower them too.',dir:'down',from:['lithium']},
 {a:'Lithium',b:'antipsychotics or serotonergic drugs',text:'**Neurotoxicity** and neuroleptic malignant syndrome with antipsychotics; **serotonin syndrome** with serotonergic drugs.',dir:'risk',from:['lithium']},
 {a:'Lithium',b:'verapamil or carbamazepine',text:'**Neurotoxicity**. With verapamil the level may rise, fall or stay the same, so a level alone does not reassure.',dir:'risk',from:['lithium','verapamil','carbamazepine']},
 {a:'Lamotrigine',b:'valproate',text:'Lamotrigine rises slightly more than **2-fold**, and rash risk rises. Use the valproate column of the titration table.',dir:'up',from:['lamotrigine','valproate']},
 {a:'Lamotrigine',b:'oestrogen-containing contraceptives',text:'Lamotrigine falls by about **50%**. It may roughly double in the pill-free week.',dir:'down',from:['lamotrigine']},
 {a:'Lamotrigine',b:'carbamazepine, phenytoin, phenobarbital or primidone',text:'Lamotrigine falls by about **40%**. The titration table has its own inducer column.',dir:'down',from:['lamotrigine']},
 {a:'Carbamazepine, oxcarbazepine or eslicarbazepine',b:'hormonal contraceptives',text:'All three **weaken** hormonal contraceptives, carbamazepine included, so do not rely on them alone. The oxcarbazepine and eslicarbazepine labels advise non-hormonal contraception.',dir:'down',from:['carbamazepine','oxcarbazepine','eslicarbazepine']},
 {a:'Carbamazepine',b:'aripiprazole or clozapine',text:'Carbamazepine lowers them. **Double the aripiprazole dose** when carbamazepine is added (label advice). Clozapine levels may fall.',dir:'down',from:['carbamazepine']},
 {a:'Carbamazepine',b:'macrolides, azoles, verapamil, diltiazem or grapefruit juice',text:'CYP3A4 inhibitors **raise** carbamazepine.',dir:'up',from:['carbamazepine','verapamil']},
 {a:'Carbamazepine',b:'an MAOI',text:'**Contraindicated**, also within 14 days of an MAOI.',dir:'no',from:['carbamazepine']},
 {a:'Valproate',b:'carbapenem antibiotics',text:'Valproate falls to **subtherapeutic** levels.',dir:'down',from:['valproate']},
 {a:'Valproate',b:'topiramate',text:'**Hyperammonaemia** and encephalopathy.',dir:'risk',from:['valproate','topiramate']},
 {a:'Gabapentin or pregabalin',b:'opioids and other sedatives',text:'**Respiratory depression**, which can be fatal.',dir:'risk',from:['gabapentin','pregabalin']},
 {a:'Verapamil',b:'beta-blockers',text:'Added **slow pulse, heart block** and weaker contraction.',dir:'risk',from:['verapamil']},
 {a:'Cannabidiol',b:'valproate or clobazam',text:'More **liver enzyme rises** with valproate. The active metabolite of clobazam rises about **3-fold**.',dir:'risk',from:['cannabidiol']}],
 questions:[
 Q('ms-int-1','part','Interactions','A man on lithium is started on a diuretic. What happens to the lithium level?','It rises',[['It falls'],['It does not change'],['It becomes unmeasurable']],'Diuretics are listed as raising lithium levels.',['lithium'],{kind:'case'}),
 Q('ms-int-2','part','Interactions','What does a carbapenem antibiotic do to valproate levels?','Drops them sharply',[['Raises them sharply'],['Leaves them unchanged'],['Doubles the free level']],'Levels can fall below the therapeutic range.',['valproate']),
 Q('ms-int-3','part','Interactions','A woman on lamotrigine stops her oestrogen-containing pill. What can happen to the lamotrigine level?','It rises',[['It falls'],['It stays the same'],['It drops to zero']],'The pill lowers lamotrigine by about half, so stopping it lets the level rise. The maintenance dose may need to fall.',['lamotrigine'],{kind:'case'}),
 Q('ms-int-4','part','Interactions','Carbamazepine is added to an antipsychotic. For which one does the label advice say to double the dose?','Aripiprazole',[['Haloperidol'],['Clozapine'],['Quetiapine']],'Carbamazepine is a strong inducer. No clozapine figure is given.',['carbamazepine']),
 Q('ms-int-5','part','Interactions','Which pair adds a risk of high ammonia?','Valproate and topiramate',[['Lithium and ibuprofen'],['Lamotrigine and the pill'],['Gabapentin and antacids']],'The pair can cause hyperammonaemia and encephalopathy.',['valproate','topiramate']),
 Q('ms-int-6','part','Interactions','A man on carbamazepine is given clarithromycin, a macrolide. What is the risk?','Carbamazepine toxicity',[['Loss of seizure control'],['Lithium-like tremor only'],['No interaction at all']],'Macrolides inhibit CYP3A4 and raise carbamazepine.',['carbamazepine'],{kind:'case'})]});

const special=draft({cols:[
 {id:'kidney',label:'Kidney',cats:[
  ['Avoid when function is low',{lithium:'Avoid if CrCl is under 30. From 30 to 89, start lower',zonisamide:'Avoid if eGFR is below 50'}],
  ['Dose by kidney function',{oxcarbazepine:'CrCl under 30: half the starting dose',eslicarbazepine:'CrCl under 50: halve all doses',gabapentin:'Dose by CrCl',pregabalin:'Dose by CrCl',levetiracetam:'Dose by CrCl',topiramate:'Halve if CrCl is under 70'}],
  ['Caution, no dose figure',{lamotrigine:'Caution in severe impairment; lower maintenance doses may work',phenytoin:'Monitor unbound levels',verapamil:'Use with caution and monitor',isradipine:'Exposure higher in mild to moderate impairment'}],
  ['No dose change',{tiagabine:'Similar levels, even on haemodialysis',amlodipine:'Usual dose'}],
  ['No dosing guidance',{valproate:'No dose figures stated',carbamazepine:'Monitor urinalysis and BUN',cannabidiol:'No adjustment established',nimodipine:''}]]},
 {id:'liver',label:'Liver',cats:[
  ['Contraindicated',{valproate:'Hepatic disease or significant dysfunction'}],
  ['Lower dose given or suggested',{lamotrigine:'Moderate to severe: about 25% lower; about 50% with severe ascites',cannabidiol:'Moderate and severe',nimodipine:'Cirrhosis: halve the dose',verapamil:'Severe: about 30% of the usual dose',amlodipine:'Start 2.5 mg',carbamazepine:'Equetro: consider lower. Stop if dysfunction develops',tiagabine:'Moderate: lower doses or longer intervals may be needed'}],
  ['Not recommended if severe',{eslicarbazepine:'No change if mild or moderate'}],
  ['Caution, no dose figure',{phenytoin:'Toxicity may appear early; monitor unbound levels. Never restart after phenytoin liver injury',topiramate:'Clearance falls in moderate to severe impairment',zonisamide:'Not studied',isradipine:'Exposure about 52% higher; start 2.5 mg twice daily, the usual start'}],
  ['No change needed or expected',{lithium:'Not metabolised',gabapentin:'Not metabolised',levetiracetam:'Does not depend on liver CYP',oxcarbazepine:'Mild to moderate. XR not recommended if severe'}],
  ['No dosing guidance',{pregabalin:'Excreted unchanged'}]]},
 {id:'older',label:'Older adults',shared:'The rows show what each entry says about older adults.',cats:[
  ['Start lower or go carefully',{lithium:'Low end of the range',valproate:'Lower start; watch somnolence',lamotrigine:'Low end of the range',oxcarbazepine:'Consider 300 or 450 mg a day; monitor sodium',zonisamide:'Low end of the range',cannabidiol:'Low end of the range',phenytoin:'Lower or less frequent doses may be needed',amlodipine:'Start 2.5 mg',nimodipine:'Levels about 2-fold higher',verapamil:'Start low'}],
  ['Dose by kidney function',{eslicarbazepine:'',gabapentin:'More caution',pregabalin:'More dizziness and balance problems in fibromyalgia trials',levetiracetam:''}],
  ['No lower start given',{isradipine:'Exposure about 40% higher; 2.5 mg twice daily'}],
  ['No dosing guidance',{carbamazepine:'Greater risk of hyponatraemia, confusion and agitation',topiramate:'Few studied; clearance lower',tiagabine:'Very few studied'}]]},
 {id:'children',label:'Under 18',shared:'A labelled use in children for seizures is not approval for a psychiatric use.',cats:[
  ['Labelled for bipolar disorder',{lithium:'Age 7 and over; not established under 7'}],
  ['Labelled for another use only',{valproate:'Epilepsy. Higher liver risk under 2',carbamazepine:'Epilepsy. Bipolar use not established',lamotrigine:'Epilepsy from 2. Rash more common',oxcarbazepine:'Seizures: monotherapy from 4, adjunct from 2',eslicarbazepine:'Seizures from 4',gabapentin:'Seizures from 3',pregabalin:'Seizures from 1 month',levetiracetam:'Seizures from 1 month. More behaviour effects',topiramate:'Seizures from 2; migraine from 12',tiagabine:'Seizures from 12',zonisamide:'Oral suspension from 16; not established under 16',cannabidiol:'Named epilepsy syndromes from 1',phenytoin:'Weight-based seizure dosing',amlodipine:'Hypertension from 6'}],
  ['Not established',{isradipine:'',nimodipine:'',verapamil:'Oral use. IV has caused severe effects in infants'}]]},
 {id:'pregnancy',label:'Pregnancy',shared:'Read the full entry before drawing any conclusion. The rows group what each one says.',cats:[
  ['Fetal harm reported in people',{valproate:'Neural tube defects and lower IQ; boxed',carbamazepine:'Spina bifida and other malformations',phenytoin:'Clefts, heart defects, hydantoin syndrome',topiramate:'Oral clefts and small babies',lithium:'Cardiac risk probably small; fetal echocardiography to consider'}],
  ['Only if benefit outweighs risk, or clearly needed',{isradipine:'No adequate human studies',tiagabine:'Harm in animals',verapamil:'Crosses the placenta',pregabalin:'UK: avoid unless clearly needed. Possible small rise in defects'}],
  ['Human registry or cohort data',{lamotrigine:'Major malformations 2.2% in one registry. Levels may fall',oxcarbazepine:'No increase in major malformations',levetiracetam:'No link with major defects. Levels can fall',gabapentin:'No clear rise in major malformations'}],
  ['No or too few human data',{eslicarbazepine:'Harm in animals',zonisamide:'Harm in animals; contraception advised',cannabidiol:'Harm in animals',amlodipine:'Limited data',nimodipine:'Harm in animals'}]]}]});
special.cols.forEach(c=>{const seen={};c.cats=c.cats.map(([label,drugs])=>{Object.keys(drugs).forEach(id=>{if(!BY[id])err.push('special '+c.id+' unknown '+id);if(seen[id])err.push('special '+c.id+' twice '+id);seen[id]=1;});return{label,drugs};});ALL.forEach(id=>{if(!seen[id])err.push('special '+c.id+' missing '+id);});});

const LV={N:0,L:1,M:2,H:3},LN={N:'none or minimal',L:'low',M:'moderate',H:'high'},DL={weight:'weight gain',sedation:'sedation',cognitive:'cognitive effects',rash:'serious rash',blood:'blood dyscrasias',liver:'liver toxicity',renal:'renal or electrolyte effects',teratogen:'teratogenicity',interact:'drug interactions'};
const K=(n,dim,most,stem,right,wrong)=>{const id='ms-case-'+String(n).padStart(2,'0'),pos=(n*3)%4,o=wrong.slice();o.splice(pos,0,right);const l=x=>LV[BY[x].profile[dim]];
  wrong.forEach(w=>{if((most?l(right)-l(w):l(w)-l(right))<2)err.push(id+' gap '+w);});
  return{id,pool:'part',topic:'Profiles: '+TP,kind:'case',stem:stem+' Looking only at '+DL[dim]+', which of these four is rated '+(most?'highest':'lowest')+'?',options:o.map(x=>({t:BY[x].name,drug:x})),answer:pos,
   why:'**'+BY[right].name+'** is rated '+LN[BY[right].profile[dim]]+' for '+DL[dim]+'.',whyNot:o.map(x=>x===right?'':'Rated '+LN[BY[x].profile[dim]]+'.'),cmp:dim,from:o};};
const plus=(q,t)=>{q.why+=' '+t;return q;};
const cases=draft({note:'A study question about drug profiles. It is not a treatment recommendation.',questions:[
 plus(K(1,'weight',0,'A 29-year-old man is worried about gaining weight.','lamotrigine',['lithium','pregabalin','valproate']),'Its labelled bipolar use is maintenance, not acute episodes.'),
 plus(K(2,'rash',0,'A 35-year-old man once had a severe drug rash.','valproate',['carbamazepine','lamotrigine','phenytoin']),'It has its own boxed warnings, and serious skin reactions are still listed.'),
 K(3,'renal',1,'A 58-year-old man already has reduced kidney function.','lithium',['valproate','lamotrigine','gabapentin']),
 K(4,'liver',1,'A team is reviewing four drugs for a woman with abnormal liver tests.','valproate',['lithium','gabapentin','lamotrigine']),
 plus(K(5,'interact',0,'A 66-year-old man takes many other medicines.','levetiracetam',['lithium','carbamazepine','valproate']),'Its mood evidence is very limited, and behaviour reactions need watching.'),
 plus(K(6,'teratogen',0,'A team is comparing pregnancy risk for a 27-year-old woman.','lamotrigine',['valproate','carbamazepine','topiramate']),'Low is not the same as none.'),
 K(7,'blood',1,'A 44-year-old woman has had a low white cell count before.','carbamazepine',['lithium','lamotrigine','topiramate']),
 plus(K(8,'sedation',1,'A team is comparing how sleepy four drugs tend to make people.','cannabidiol',['lithium','lamotrigine','verapamil']),'Sedation is much more marked when it is combined with clobazam.')]});

const mnemonics=draft({items:[
 {id:'ms-mn-1',kind:'app',title:'Common drugs that raise lithium',phrase:'NADA',letters:[['N','NSAIDs'],['A','ACE inhibitors'],['D','Diuretics'],['A','ARBs']],note:'Nitroimidazoles such as metronidazole raise it too.',from:['lithium']},
 {id:'ms-mn-2',kind:'app',title:'Lithium: three organ checks besides the level',phrase:'Keep Testing Carefully',letters:[['K','Kidney function'],['T','Thyroid'],['C','Calcium']],from:['lithium']},
 {id:'ms-mn-3',kind:'app',title:'The three valproate boxes',phrase:'Look For Pancreas',letters:[['L','Liver failure'],['F','Fetal harm'],['P','Pancreatitis']],from:['valproate']},
 {id:'ms-mn-4',kind:'app',title:'Carbamazepine family: watch the sodium',phrase:'Check Our Electrolytes',letters:[['C','Carbamazepine'],['O','Oxcarbazepine'],['E','Eslicarbazepine']],from:['carbamazepine','oxcarbazepine','eslicarbazepine']},
 {id:'ms-mn-5',kind:'app',title:'What raises the lamotrigine rash risk',phrase:'Very Fast Start',letters:[['V','Valproate taken with it'],['F','Fast titration, beyond the recommended steps'],['S','Starting dose higher than recommended']],note:'A serious rash can still occur without any of these.',from:['lamotrigine']},
 {id:'ms-mn-6',kind:'app',title:'The three rated high for serious rash',phrase:'Check Little Pimples',letters:[['C','Carbamazepine'],['L','Lamotrigine'],['P','Phenytoin']],from:['carbamazepine','lamotrigine','phenytoin']}]});
mnemonics.items.forEach(m=>{const caps=m.phrase.split(' ').filter(w=>/^[A-Z]/.test(w)),init=caps.length===1?caps[0]:caps.map(w=>w[0]).join('');if(init!==m.letters.map(l=>l[0]).join(''))err.push('letters '+m.id);m.letters.forEach(l=>{if(l[1][0]!==l[0])err.push('letter '+m.id+' '+l);});});

const lesson=draft({rxActs:true,boxed,mustKnow,
 tags:[{label:'Relatives of carbamazepine',drugs:['oxcarbazepine','eslicarbazepine']},{label:'Can weaken hormonal contraceptives',drugs:['carbamazepine','oxcarbazepine','eslicarbazepine','phenytoin','topiramate']},{label:'Gabapentinoids',drugs:['gabapentin','pregabalin']},{label:'Carbonic anhydrase inhibitors',drugs:['topiramate','zonisamide']},{label:'US label for bipolar mania',drugs:['lithium','valproate','carbamazepine']},{label:'US label for bipolar maintenance',drugs:['lithium','lamotrigine']},{label:'Cardiovascular drugs',drugs:['verapamil','amlodipine','isradipine','nimodipine']}],
 familyRule:'**Lithium** is not metabolised and leaves through the kidneys, so kidneys, fluids and interacting drugs decide its level. The **anticonvulsants** differ a lot: check rash, blood, liver, sodium, interactions and pregnancy drug by drug. The **calcium channel blockers** are cardiovascular drugs without proven mood effects. Four drugs have a US bipolar label: lithium (mania and maintenance, from age 7), valproate (mania, shown in 3-week trials), carbamazepine as the Equetro capsule (manic or mixed episodes in adults) and lamotrigine (maintenance in adults).',
 receptors,questions,monitoring,interactions,special,cases,mnemonics});

// checks
const ids={};Object.keys(L.classes).filter(k=>k!==ID).map(k=>L.classes[k]).concat(Object.values(L.effects)).forEach(c=>{(c.questions||[]).concat(...['monitoring','interactions','cases'].map(k=>(c[k]||{}).questions||[])).forEach(q=>ids[q.id]=1);});
const qs=questions.concat(monitoring.questions,interactions.questions,cases.questions);
qs.forEach(q=>{if(ids[q.id])err.push('dup '+q.id);ids[q.id]=1;if(q.options.length!==4||new Set(q.options.map(o=>o.t)).size!==4)err.push('options '+q.id);if(q.mk&&!mustKnow.some(m=>m.id===q.mk))err.push('mk '+q.id);
 if(q.cmp&&q.pool!=='part'){const l=i=>LV[BY[i].profile[q.cmp]],r=l(q.options[q.answer].drug);q.options.forEach((o,i)=>{if(i!==q.answer&&Math.abs(l(o.drug)-r)<2)err.push('gap '+q.id+' '+o.t);});}});
const n=p=>questions.filter(q=>q.pool===p).length;if(n('pre')!==5||n('post')!==10||n('retest')!==8||mustKnow.length!==10)err.push('counts');
mustKnow.forEach(m=>{if(!questions.some(q=>q.pool==='post'&&q.mk===m.id))err.push('no post question for '+m.id);});
mustKnow.concat(mnemonics.items,qs.filter(q=>!q.id.startsWith('ms-'))).forEach(x=>{if(!x.id.startsWith('ms-'))err.push('id '+x.id);});
JSON.stringify(lesson,(k,v)=>{if((k==='from'||k==='drugs')&&Array.isArray(v))v.forEach(i=>{if(!BY[i])err.push(k+' '+i);});if(k==='url'&&!/^https:/.test(v))err.push('url '+v);return v;});
if(/kaplan|sadock|stahl|—/i.test(JSON.stringify(lesson)))err.push('banned text');
// claims that depend on the entries
const same=(what,a,b)=>{if(a.slice().sort().join()!==b.slice().sort().join())err.push(what+': '+a.join());};
same('boxed',ALL.filter(i=>(BY[i].boxed||[]).length),BOX);
const hi=d=>ALL.filter(i=>BY[i].profile[d]==='H');
same('high rash',hi('rash'),['carbamazepine','lamotrigine','phenytoin']);
same('high cognitive',hi('cognitive'),['topiramate']);
same('high renal',hi('renal'),['lithium']);
const anti=ALL.filter(i=>['acms','otherac'].includes(BY[i].group));
if(anti.length!==13||BY.lithium.group!=='lithium'||ALL.filter(i=>BY[i].group==='otherac').length!==9)err.push('group counts');
anti.forEach(i=>{if(!/suicid/i.test(JSON.stringify(BY[i].effects)))err.push('no suicidality text '+i);});
const old=L.classes[ID];if(old&&!process.argv.includes('--force')&&[old].concat(Object.values(old)).some(x=>x&&x.status==='reviewed'))err.push('reviewed content; use --force');
if(err.length){console.error(err.join('\n'));process.exit(1);}
// --keep (with --force): a correction Isay has approved keeps the status and review date already in data/learn.js
if(old&&process.argv.includes('--keep'))[[lesson,old]].concat(['monitoring','interactions','special','cases','mnemonics'].map(k=>[lesson[k],old[k]||{}])).forEach(([n,o])=>{if(o.status){n.status=o.status;n.reviewed=o.reviewed;}});
L.classes[ID]=lesson;
const f=path.join(root,'data/learn.js'),head=fs.readFileSync(f,'utf8').split('window.PD_LEARN')[0];
fs.writeFileSync(f,head+'window.PD_LEARN = '+JSON.stringify(L,null,1)+';\n');console.log('ok',ALL.length,'drugs,',qs.length,'questions');
