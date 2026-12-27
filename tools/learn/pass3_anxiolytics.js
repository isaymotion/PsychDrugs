// Learn pass 3 content: Anxiolytics and sedatives, a whole-class lesson (benzodiazepines, flumazenil, buspirone, beta-blockers,
// barbiturates, meprobamate, dexmedetomidine).
// Run from PsychDrugs/:
//   node ../pd-dev/tools/learn/pass3_anxiolytics.js [--live]            first run; --live writes a NEW lesson as reviewed today (Manila time), else draft
//   node ../pd-dev/tools/learn/pass3_anxiolytics.js --force [--keep]    rewrite; --keep: keep the statuses and dates found, for corrections Isay approved
// Writes classes['anxiolytics'] into data/learn.js. Every line comes from the reviewed entries named in `from`
// (some receptor rows also cite a reviewed Library source). Refuses to overwrite a lesson or part marked reviewed unless --force.
const fs=require('fs'),path=require('path');global.window={};const root=process.cwd();
['drugs','learn','library','library-more'].forEach(f=>require(path.join(root,'data',f+'.js')));
const D=window.PD,L=window.PD_LEARN,LIB=window.PD_LIB,ID='anxiolytics',TP='Anxiolytics and sedatives',BY={},err=[];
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
const BZ3=['alprazolam','chlordiazepoxide','clonazepam','clorazepate','diazepam','lorazepam','oxazepam','estazolam','flurazepam','quazepam','temazepam','triazolam'];
const BOX=BZ3.concat(['midazolam','flumazenil','atenolol','nadolol','methohexital','phenobarbital']);
const boxed={sharedLabel:'The benzodiazepine box',shared:'12 of the 13 benzodiazepines here carry the same three boxed warnings: with **opioids**, profound sedation, respiratory depression, coma and death; **abuse, misuse and addiction**; and **dependence and withdrawal reactions**. There is **no box for the whole class**.',
 exceptions:[{drugs:['midazolam'],text:'Its own box: **continuous breathing and heart monitoring** with resuscitation ready; **opioids** and other depressants; **respiratory events** including death; no rapid IV injection in **neonates**.'},
  {drugs:['flumazenil'],text:'**Seizures**, most often after long-term benzodiazepine sedation or in overdose with serious cyclic antidepressant toxicity.'},
  {drugs:['atenolol','nadolol'],text:'**Do not stop abruptly**. The box is not on every current label. Propranolol, metoprolol and pindolol have no box, but must not be stopped abruptly either.'},
  {drugs:['methohexital'],text:'Only with **continuous breathing and heart monitoring**, airway equipment and trained staff.'},
  {drugs:['phenobarbital'],text:'**Sezaby** (the IV product): opioids, dependence and withdrawal, abuse. The unapproved tablet labelling has no box, but the dependence risk still applies.'}],
 none:ALL.filter(i=>!BOX.includes(i)),sources:src(BOX)};

const M=(n,title,text,drugs,more)=>({id:'ax-mk-'+String(n).padStart(2,'0'),title,text,drugs,sources:src(drugs).concat(more||[])});
const mustKnow=[
 M(1,'The benzodiazepine boxed warning','Three parts: use with {{opioids}} (profound sedation, respiratory depression, coma and death), {{abuse, misuse and addiction}}, and {{dependence and withdrawal reactions}}. {{Midazolam}} has its own box: give it only where there is continuous {{breathing and heart monitoring}}, with resuscitation staff and equipment.',BZ3.concat(['midazolam'])),
 M(2,'Stopping a benzodiazepine','Stopping suddenly or cutting fast can cause {{life-threatening}} withdrawal, including {{seizures}}. {{Taper gradually}}. If withdrawal appears, {{pause or go back}} to the last dose, then go more slowly. Protracted symptoms can last weeks to {{over 12 months}}. For alprazolam, reduce by no more than {{0.5 mg every 3 days}}; some patients need slower.',['alprazolam','clorazepate','oxazepam','temazepam','triazolam','chlordiazepoxide','lorazepam']),
 M(3,'How long they last, and how they leave','Long examples: {{diazepam}} (terminal half-life up to 48 hours, its active metabolite up to 100), {{clorazepate}} (nordiazepam about 40 to 50 hours) and {{flurazepam}} (active metabolite 47 to 100 hours); quazepam, clonazepam and chlordiazepoxide are long-acting too. Short examples: {{midazolam}} (1.8 to 6.4 hours) and {{triazolam}} (1.5 to 5.5 hours). {{Lorazepam}}, {{oxazepam}} and {{temazepam}} leave by {{conjugation}}, as inactive products. In older adults the labels start lower.',['diazepam','clorazepate','flurazepam','midazolam','triazolam','lorazepam','oxazepam','temazepam']),
 M(4,'Interactions that change the level','Alprazolam and triazolam are {{contraindicated}} with strong CYP3A inhibitors such as ketoconazole and itraconazole, and estazolam with those two. CYP3A4 inhibitors such as erythromycin and diltiazem {{prolong}} midazolam sedation. {{Valproate}} and {{probenecid}} raise lorazepam levels: the lorazepam dose is cut by about {{50%}}.',['alprazolam','triazolam','estazolam','midazolam','lorazepam']),
 M(5,'Where benzodiazepines are used','Alcohol withdrawal is a labelled use of {{chlordiazepoxide}}, {{diazepam}}, {{clorazepate}} and {{oxazepam}}. A 2020 ASAM guideline favours {{long-acting}} drugs (diazepam, chlordiazepoxide) and {{symptom-triggered}} dosing in inpatients; diazepam is contraindicated in {{severe hepatic insufficiency}}. In catatonia, an off-label use, benzodiazepines are generally {{first-line}}. A lorazepam challenge is positive with about a {{50%}} fall in signs. Lorazepam (adults) and diazepam {{injections}} are labelled for status epilepticus.',['chlordiazepoxide','diazepam','clorazepate','oxazepam','lorazepam'],[sx('lorazepam',/BAP/),sx('diazepam',/ASAM/)]),
 M(6,'Flumazenil','A competitive antagonist at the {{benzodiazepine site}}, given IV. It is boxed for {{seizures}}, most often after long-term benzodiazepine sedation or in overdose with serious {{cyclic antidepressant}} toxicity. It is short-acting, so {{sedation can return}}: watch for up to {{120 minutes}}, and overdose patients {{until stable}}. It does not reliably reverse {{hypoventilation}}, so support airway and breathing. It is contraindicated when a benzodiazepine is controlling a {{life-threatening condition}} such as status epilepticus or raised intracranial pressure.',['flumazenil']),
 M(7,'Buspirone','A {{5-HT1A partial agonist}} with no benzodiazepine or GABA action. It is not habit-forming and works {{slowly}}, over weeks. It does {{not}} block benzodiazepine withdrawal, so taper an earlier sedative. It starts at {{7.5 mg twice a day}}, up to 60 mg a day. {{MAOIs}} are contraindicated, and strong {{CYP3A4}} inhibitors raise its level sharply.',['buspirone']),
 M(8,'Beta-blockers','None here has a US-labelled psychiatric use. Propranolol is used off-label for {{akathisia}} (20 to 120 mg a day) and performance anxiety (about 40 mg 1 hour before, though evidence is {{insufficient}} for routine use). Atenolol was {{negative}} in social anxiety disorder. Never stop one {{abruptly}}. In overdose {{propranolol}} is singled out: seizures and a wide QRS. Propranolol, nadolol and pindolol are contraindicated in {{asthma}}; atenolol is generally avoided in it too. All five can hide signs of {{hypoglycaemia}} and thyrotoxicosis.',['propranolol','atenolol','metoprolol','nadolol','pindolol']),
 M(9,'Barbiturates and meprobamate','Phenobarbital, pentobarbital, methohexital and meprobamate are rated {{high}} for overdose danger. The three barbiturates are contraindicated in {{porphyria}}, and meprobamate in acute intermittent porphyria. Phenobarbital and pentobarbital are {{enzyme inducers}} that weaken warfarin and {{hormonal contraceptives}} (oestrogens and progestins). Phenobarbital lasts: half-life {{53 to 118 hours}} in adults. Abrupt withdrawal of phenobarbital, pentobarbital or meprobamate can cause {{seizures}}.',['phenobarbital','pentobarbital','methohexital','meprobamate']),
 M(10,'Dexmedetomidine','An {{alpha-2 agonist}} that sedates without GABA-A action. The {{Igalmi}} film treats acute agitation in adults with schizophrenia, schizoaffective or bipolar disorder. Risks are sleepiness, {{low blood pressure}}, {{slow heart rate}} and {{QT}} prolongation. Check blood pressure and pulse, {{standing}} readings too, before each repeat dose. At home: never more than one dose in {{12 hours}}; home use is not recommended at 65 or over or with hepatic impairment.',['dexmedetomidine'])];

const mk=n=>'ax-mk-'+String(n).padStart(2,'0');
const questions=[
 Q('ax-q-01','pre','Boxed warnings','The benzodiazepine boxed warning names which combination as a cause of coma and death?','With opioids',[['With antacids','Antacids lower the diazepam peak; they are not in the box.'],['With cimetidine','It can raise some benzodiazepine levels; it is not in the box.'],['With valproate','It raises lorazepam levels; it is not in the box.']],'Opioids with a benzodiazepine can cause profound sedation, respiratory depression, coma and death.',['alprazolam','diazepam','lorazepam','estazolam'],{mk:mk(1)}),
 Q('ax-q-02','pre','Metabolism','Which of these is cleared by conjugation, leaving no active metabolites?','Temazepam',[['Diazepam','It has the active desmethyldiazepam.'],['Flurazepam','Its active metabolite carries the long effect.'],['Quazepam','It has long-lived active metabolites.']],'Temazepam is cleared by conjugation.',['temazepam','diazepam','flurazepam','quazepam'],{mk:mk(3)}),
 Q('ax-q-03','pre','Dependence','Which of these four is rated lowest for dependence?','Buspirone',[['Alprazolam','Rated high.'],['Lorazepam','Rated high.'],['Oxazepam','Rated high.']],'Buspirone is not habit-forming.',['buspirone','alprazolam','lorazepam','oxazepam'],{mk:mk(7),cmp:'dependence'}),
 Q('ax-q-04','pre','Stopping','A woman has taken alprazolam daily for a long time and wants to stop today. What does the label ask for?','A gradual dose taper',[['An immediate stop','Abrupt stopping can cause life-threatening withdrawal.'],['A swap to buspirone','Buspirone does not block benzodiazepine withdrawal.'],['A flumazenil injection','Flumazenil can trigger acute withdrawal.']],'Stopping suddenly or cutting fast can cause life-threatening withdrawal.',['alprazolam','buspirone','flumazenil'],{mk:mk(2),kind:'case'}),
 Q('ax-q-05','pre','Reversal','Which drug is used to reverse benzodiazepine sedation?','Flumazenil',[['Buspirone','An anxiolytic with no benzodiazepine action.'],['Dexmedetomidine','An alpha-2 sedative; it adds sedation.'],['Phenobarbital','A barbiturate; it adds sedation.']],'Flumazenil is a competitive antagonist at the benzodiazepine site.',['flumazenil','buspirone','dexmedetomidine','phenobarbital'],{mk:mk(6)}),

 Q('ax-q-06','post','Boxed warnings','Which benzodiazepine has a boxed warning that asks for continuous breathing and heart monitoring?','Midazolam',[['Lorazepam','It carries the three-part box.'],['Diazepam','It carries the three-part box.'],['Clonazepam','It carries the three-part box.']],'Midazolam has its own boxed warnings, led by monitoring and resuscitation.',['midazolam','lorazepam','diazepam','clonazepam'],{mk:mk(1)}),
 Q('ax-q-07','post','Stopping','A man reducing clonazepam for panic disorder develops withdrawal. What is the next step on the label?','Pause or go back a dose',[['Stop the drug at once','Abrupt stopping can be life-threatening.'],['Speed up the reduction','Faster cuts raise the risk.'],['Give IV flumazenil','Flumazenil can trigger acute withdrawal.']],'Pause or return to the prior dose, then slow down. Call for senior help and follow your hospital protocol.',['clonazepam','flumazenil'],{mk:mk(2),kind:'case'}),
 Q('ax-q-08','post','Half-life','Which hypnotic has an active metabolite with a half-life of 47 to 100 hours?','Flurazepam',[['Triazolam','Half-life 1.5 to 5.5 hours.'],['Temazepam','No active metabolites.'],['Estazolam','Half-life 10 to 24 hours; its metabolites are weak.']],'Desalkylflurazepam carries the long effect, so the drug accumulates and impairs the next day.',['flurazepam','triazolam','temazepam','estazolam'],{mk:mk(3)}),
 Q('ax-q-09','post','CYP3A','A woman who takes triazolam needs itraconazole. What does the triazolam label say about the pair?','It is contraindicated',[['Halve the triazolam','Halving is the alprazolam advice with ritonavir.'],['Take them hours apart','Spacing the doses is not offered.'],['No change is needed','Itraconazole is a strong CYP3A inhibitor.']],'Strong CYP3A inhibitors are contraindicated with triazolam.',['triazolam','alprazolam'],{mk:mk(4),kind:'case'}),
 Q('ax-q-10','post','Catatonia','A man with catatonia has an IV lorazepam challenge. What counts as a positive response?','About a 50% fall in signs',[['About a 10% fall in signs','Too small: the figure is about 50%.'],['Deep sleep within minutes','Sleep is not the measure.'],['A rise in blood pressure','Blood pressure is not the measure.']],'A positive response is about a 50% fall in catatonic signs. After IV dosing, reassess at about 5 minutes.',['lorazepam'],{mk:mk(5),kind:'case'}),
 Q('ax-q-11','post','Flumazenil','A man dependent on benzodiazepines is being considered for IV flumazenil. Which boxed risk matters most?','Seizures',[['Liver failure','Not a flumazenil warning.'],['Agranulocytosis','Listed with meprobamate and chlordiazepoxide, not here.'],['Serotonin syndrome','A buspirone warning.']],'Seizures are most likely after long-term benzodiazepine sedation or with serious cyclic antidepressant toxicity.',['flumazenil','meprobamate','chlordiazepoxide','buspirone'],{mk:mk(6),kind:'case'}),
 Q('ax-q-12','post','Buspirone','A man swaps lorazepam for buspirone on one day and goes into withdrawal. What explains this?','Buspirone does not block it',[['Buspirone blocks GABA-A sites','It has no benzodiazepine or GABA action.'],['Buspirone removes lorazepam','No such effect is listed.'],['Buspirone causes dependence','It is not habit-forming.']],'Buspirone does not block benzodiazepine withdrawal. Any earlier sedative is tapered gradually.',['buspirone','lorazepam'],{mk:mk(7),kind:'case'}),
 Q('ax-q-13','post','Beta-blockers','Which condition makes propranolol contraindicated?','Bronchial asthma',[['Type 2 diabetes','It can mask low glucose, but is not listed as a contraindication.'],['Renal failure','Levels are higher, but it is not a listed contraindication.'],['Liver cirrhosis','Levels are higher, but it is not a listed contraindication.']],'Propranolol blocks beta-2 receptors too.',['propranolol'],{mk:mk(8)}),
 Q('ax-q-14','post','Porphyria','Which of these is contraindicated in porphyria?','Pentobarbital',[['Oxazepam','Porphyria is not listed.'],['Buspirone','Porphyria is not listed.'],['Propranolol','Porphyria is not listed.']],'Barbiturates are contraindicated in manifest or latent porphyria.',['pentobarbital','oxazepam','buspirone','propranolol'],{mk:mk(9)}),
 Q('ax-q-15','post','Dexmedetomidine','A woman with agitation may need a repeat dose of dexmedetomidine film. What is checked first?','Pulse and standing blood pressure',[['Drug level and kidney function tests','Kidney function does not change its levels much, and this is not the repeat-dose check.'],['Liver enzymes and serum bilirubin','Liver disease matters for dose, but this is not the repeat-dose check.'],['White cell count and platelet count','Not a check for this drug.']],'Hypotension and slow heart rate are the main dangers.',['dexmedetomidine'],{mk:mk(10),kind:'case'}),

 Q('ax-q-16','retest','Flumazenil','Which of these drugs has a boxed warning about seizures?','Flumazenil',[['Diazepam','Its box is the three-part benzodiazepine one.'],['Buspirone','No boxed warning.'],['Propranolol','No boxed warning.']],'Flumazenil is boxed for seizures.',['flumazenil','diazepam','buspirone','propranolol'],{mk:mk(6)}),
 Q('ax-q-17','retest','Mechanism','How does dexmedetomidine sedate?','Alpha-2 agonist action',[['Benzodiazepine action','It works without the benzodiazepine GABA-A action.'],['Barbiturate action','That is phenobarbital and its group.'],['5-HT1A agonist action','That is buspirone, which is not sedating.']],'It is a selective alpha-2 adrenergic agonist.',['dexmedetomidine','buspirone','phenobarbital'],{mk:mk(10)}),
 Q('ax-q-18','retest','Interactions','Which of these four is rated highest for drug interactions?','Alprazolam',[['Oxazepam','Rated low.'],['Temazepam','Rated low.'],['Quazepam','Rated low.']],'Strong CYP3A inhibitors are contraindicated with alprazolam.',['alprazolam','oxazepam','temazepam','quazepam'],{mk:mk(4),cmp:'interact'}),
 Q('ax-q-19','retest','Alcohol withdrawal','For inpatient alcohol withdrawal, what does the 2020 ASAM guideline favour?','Long-acting, symptom-triggered',[['Short-acting, fixed schedule','The guideline favours long-acting agents and symptom-triggered dosing.'],['Buspirone, raised over weeks','Buspirone works slowly and has no such use here.'],['Flumazenil, repeated hourly','Flumazenil reverses benzodiazepines and can cause withdrawal.']],'Diazepam and chlordiazepoxide are the long-acting examples.',['diazepam','chlordiazepoxide','buspirone','flumazenil'],{mk:mk(5)}),
 Q('ax-q-20','retest','Flumazenil','A woman wakes after flumazenil for an overdose of a long-acting benzodiazepine. What risk remains?','Sedation can return',[['Dependence on flumazenil','It is rated none for dependence.'],['Delayed liver failure','Not a listed effect.'],['Rebound hypertension','Not a listed effect.']],'Flumazenil is short-acting and a long-acting benzodiazepine can outlast it.',['flumazenil'],{mk:mk(6),kind:'case'}),
 Q('ax-q-21','retest','Buspirone','Which of these is contraindicated with buspirone?','An MAOI',[['An SSRI','There is a serotonin syndrome risk, but it is not listed as contraindicated.'],['A triptan','There is a serotonin syndrome risk, but it is not listed as contraindicated.'],['Rifampin','It lowers buspirone levels; it is not a contraindication.']],'MAOIs are contraindicated, also within 14 days of stopping.',['buspirone'],{mk:mk(7)}),
 Q('ax-q-22','retest','Beta-blockers','A man wants to come off metoprolol. How should it be stopped?','Taper over 1 to 2 weeks',[['Stop it on the same day','Angina or myocardial infarction can follow.'],['Swap to the other salt form','That changes the release form; it is not a way to stop.'],['Double it, then stop it','No such method is given.']],'Never stop abruptly. Restart if angina returns.',['metoprolol'],{mk:mk(8),kind:'case'}),
 Q('ax-q-23','retest','Enzyme induction','What can phenobarbital do to an oestrogen contraceptive?','Make it work less well',[['Raise its blood level','An inducer lowers it.'],['Leave it unchanged','This is a named interaction.'],['Make it last longer','An inducer speeds its breakdown.']],'Phenobarbital induces liver enzymes, so another method is considered.',['phenobarbital'],{mk:mk(9)})];

const AC=ids=>src(ids);
const receptors=[
 {target:'GABA-A receptor: benzodiazepine site',effect:'Sedation that flumazenil can reverse',dim:null,note:'Benzodiazepines enhance GABA-A activity. Flumazenil is a competitive antagonist at this site.',sources:AC(['diazepam','lorazepam','temazepam','flumazenil'])},
 {target:'GABA-A receptor: barbiturate action',effect:'Sedation, anaesthesia and seizure control',dim:null,note:'Methohexital and pentobarbital act at the GABA-A receptor chloride channel. Phenobarbital enhances GABA-A inhibition. Methohexital is used off-label to induce anaesthesia for ECT.',sources:AC(['methohexital','pentobarbital','phenobarbital'])},
 {target:'Serotonin 5-HT1A receptor (partial agonist)',effect:'Anxiety relief that takes weeks and is not habit-forming',dim:null,note:'Buspirone. It also has moderate affinity for dopamine D2 receptors.',sources:AC(['buspirone'])},
 {target:'Beta-1 adrenergic receptor',effect:'Slowing of the heart and lowering of blood pressure',dim:null,note:'Atenolol and metoprolol are beta-1 selective. Metoprolol loses selectivity as levels rise. Both can cause rebound angina if stopped suddenly.',sources:AC(['atenolol','metoprolol'])},
 {target:'Beta-1 and beta-2 receptors (nonselective)',effect:'A contraindication in asthma',dim:null,note:'Propranolol, nadolol and pindolol. Pindolol also has partial agonist activity.',sources:AC(['propranolol','nadolol','pindolol'])},
 {target:'Alpha-2 adrenergic receptor (agonist)',effect:'Calming of acute agitation without GABA-A action',dim:null,note:'Dexmedetomidine. It also lowers blood pressure and heart rate.',sources:AC(['dexmedetomidine'])}];

const monitoring=draft({tracks:[
 {id:'bzd',label:'Benzodiazepines',title:'Benzodiazepines: before and during treatment',steps:[
   {when:'Before starting',what:'**Abuse and dependence risk**; quazepam: screen for **sleep apnoea** and lung disease'},
   {when:'During treatment',what:'**Sedation and breathing**, above all with opioids, alcohol or other sedatives; misuse; **falls** in older adults'},
   {when:'Mood',what:'**Suicidal thoughts** and worsening depression'},
   {when:'Long-term use',what:'Some entries list **blood counts and liver tests** periodically (chlordiazepoxide, clonazepam, clorazepate, diazepam, lorazepam, oxazepam)'},
   {when:'Review',what:'Is it still needed? Alprazolam needs **no routine laboratory tests**'}],
  from:['alprazolam','chlordiazepoxide','clonazepam','clorazepate','diazepam','lorazepam','oxazepam','quazepam','temazepam']},
 {id:'hypnotic',label:'Hypnotics',title:'Benzodiazepine hypnotics: sleep and the next day',steps:[
   {when:'7 to 10 days',what:'If insomnia has not cleared, look for a **psychiatric or medical cause** (estazolam, quazepam, temazepam)'},
   {when:'Triazolam beyond 3 weeks',what:'**Reassess**'},
   {when:'Sleep-driving or other complex sleep behaviour',what:'**Stop** (flurazepam, quazepam); strongly consider stopping (estazolam, temazepam, triazolam)'},
   {when:'Next day',what:'**Alertness**, driving and falls'}],from:['estazolam','flurazepam','quazepam','temazepam','triazolam']},
 {id:'stop',label:'Stopping',title:'Tapering and withdrawal',steps:[
   {when:'Any benzodiazepine',what:'**Taper**; watch for withdrawal; pause or go back a dose if it appears'},
   {when:'Alprazolam',what:'**Reduce by** no more than 0.5 mg every 3 days; some patients need slower'},
   {when:'Clonazepam in panic',what:'**Reduce by** 0.125 mg twice a day every 3 days'},
   {when:'Meprobamate after heavy use',what:'Taper over **1 to 2 weeks**'},
   {when:'Barbiturate withdrawal (label wording; phenobarbital can be later)',what:'After the last dose, minor signs may start from **8 to 12 hours** and convulsions or delirium within **16 hours**'}],
  note:'Withdrawal can be life-threatening. Call for senior help and follow your hospital protocol.',from:['alprazolam','clonazepam','diazepam','meprobamate','phenobarbital']},
 {id:'breathing',label:'Injections',title:'Injected sedatives: breathing and circulation',steps:[
   {when:'Midazolam',what:'**Continuous breathing and heart monitoring**, airway support and resuscitation ready, until fully recovered'},
   {when:'Methohexital',what:'**Pulse oximetry and cardiac monitoring**, blood pressure and breathing until recovered'},
   {when:'Pentobarbital IV',what:'Breathing, blood pressure and sedation; no faster than **50 mg a minute**'},
   {when:'Diazepam IV',what:'No faster than **5 mg/min**; resuscitation equipment available'},
   {when:'Lorazepam',what:'IV no faster than **2 mg/min**; respiration; airway control in status epilepticus'},
   {when:'After flumazenil',what:'**Resedation** and breathing for up to **120 minutes**; overdose patients until stable'}],from:['midazolam','methohexital','pentobarbital','diazepam','lorazepam','flumazenil']},
 {id:'beta',label:'Beta-blockers',title:'Beta-blockers: pulse and pressure',steps:[
   {when:'Before starting',what:'Contraindicated with a **slow pulse, heart block** beyond first degree, **cardiogenic shock** or overt heart failure'},
   {when:'Before and during',what:'**Heart rate and blood pressure**'},
   {when:'During treatment',what:'Signs of **heart failure** and **wheeze**; glucose in diabetes'},
   {when:'Atenolol and nadolol',what:'**Kidney function** (sets the dose or interval)'},
   {when:'Atenolol, metoprolol',what:'**Mood**'},
   {when:'Pindolol added to an antidepressant',what:'Mood and **suicide risk**'},
   {when:'Stopping',what:'**Taper**; restart if angina returns'}],from:['atenolol','metoprolol','nadolol','pindolol','propranolol']},
 {id:'dex',label:'Dexmedetomidine',title:'Dexmedetomidine: before each dose and after',steps:[
   {when:'Before dosing',what:'**Pulse, blood pressure including standing**, fall and fainting risk'},
   {when:'Before a repeat dose',what:'Skip the dose if systolic below 90, diastolic below 60, pulse below 60, or standing drops of 20 systolic or 10 diastolic or more'},
   {when:'Before walking',what:'**Alert** and free of dizziness'},
   {when:'For at least 8 hours',what:'Sleepiness: **no driving** or machinery'},
   {when:'Precedex infusion',what:'Continuous **ECG, blood pressure and breathing**'}],
  note:'Avoid Igalmi with low blood pressure, advanced heart block, severe ventricular dysfunction, previous fainting, known QT prolongation, arrhythmia, symptomatic slow heart rate, or low potassium or magnesium.',from:['dexmedetomidine']},
 {id:'other',label:'Other sedatives',title:'Buspirone, phenobarbital and meprobamate',head:['Drug','What to follow'],steps:[
   {when:'Buspirone',what:'No routine monitoring; **reassess after 3 to 4 weeks**; serotonin syndrome with SSRIs, SNRIs or triptans'},
   {when:'Phenobarbital',what:'**Levels** (sedated therapeutic range 5 to 40 mcg/mL), breathing, sedation, mood and suicide risk; blood, kidney and liver tests in long use'},
   {when:'Meprobamate',what:'**Suicide risk**, quantity dispensed and dose escalation'}],from:['buspirone','phenobarbital','meprobamate']}],
 questions:[
 Q('ax-mon-1','part','Monitoring','Which tests are listed as periodic with prolonged chlordiazepoxide use?','Blood counts and liver tests',[['Lithium levels and sodium'],['Thyroid tests and calcium'],['Fasting glucose and lipids']],'The entry lists blood counts and liver tests.',['chlordiazepoxide']),
 Q('ax-mon-2','part','Monitoring','After flumazenil, for how long is resedation watched for?','Up to 120 minutes',[['Up to 10 minutes'],['Up to 7 days'],['No watch is needed']],'Resedation and breathing depression are watched for up to 120 minutes, and overdose patients until stable.',['flumazenil']),
 Q('ax-mon-3','part','Monitoring','A man uses dexmedetomidine film at home for agitation. How often may he take a dose?','Once in 12 hours at most',[['Every 2 hours if needed'],['Three times in one hour'],['Once a week at most']],'At home: never more than one dose in 12 hours.',['dexmedetomidine'],{kind:'case'}),
 Q('ax-mon-4','part','Monitoring','Before quazepam is prescribed, which problem is screened for?','Sleep apnoea',[['Porphyria'],['Thyroid disease'],['Gout']],'Quazepam is contraindicated in known or suspected sleep apnoea and pulmonary insufficiency.',['quazepam']),
 Q('ax-mon-5','part','Monitoring','A woman is on atenolol. Which result decides her maximum dose?','Kidney function',[['Liver enzymes'],['Serum calcium'],['White cell count']],'Atenolol is cleared by the kidneys, with caps below a creatinine clearance of 35.',['atenolol'],{kind:'case'}),
 Q('ax-mon-6','part','Monitoring','What sedated therapeutic range is listed for phenobarbital levels?','5 to 40 mcg/mL',[['50 to 80 mcg/mL'],['100 to 200 mcg/mL'],['300 to 400 mcg/mL']],'5 to 40 mcg/mL is the sedated therapeutic range; 100 to 200 mcg/mL is the usual lethal level.',['phenobarbital'])]});

const interactions=draft({lead:'The pairs worth knowing by heart. Every drug page has the full list.',pairs:[
 {a:'Benzodiazepines',b:'opioids',text:'**Profound sedation, respiratory depression, coma and death**. Boxed.',dir:'risk',from:BZ3.concat(['midazolam'])},
 {a:'Benzodiazepines',b:'alcohol and other CNS depressants',text:'**Sedation adds up**, with a risk to breathing.',dir:'risk',from:['alprazolam','diazepam','triazolam','temazepam']},
 {a:'Alprazolam, triazolam or estazolam',b:'ketoconazole or itraconazole',text:'**Contraindicated**. Clarithromycin is also contraindicated with alprazolam and avoided with triazolam. With ritonavir the alprazolam dose is halved (back to target after 10 to 14 days), while triazolam is contraindicated.',dir:'no',from:['alprazolam','triazolam','estazolam']},
 {a:'Midazolam',b:'erythromycin, diltiazem, verapamil or other CYP3A4 inhibitors',text:'Sedation is **prolonged**.',dir:'up',from:['midazolam']},
 {a:'Lorazepam',b:'valproate or probenecid',text:'Lorazepam levels **rise**. The lorazepam dose is cut by about 50%.',dir:'up',from:['lorazepam']},
 {a:'Lorazepam',b:'clozapine or haloperidol',text:'Clozapine: marked sedation, low blood pressure, delirium and **respiratory arrest** reported. Haloperidol (injection label): apnoea, coma, arrhythmia and death reported, although an ACEP 2024 policy lists the pair as an option for agitation.',dir:'risk',from:['lorazepam']},
 {a:'Clonazepam',b:'phenytoin, carbamazepine, lamotrigine or phenobarbital',text:'Clonazepam levels **fall** by about 38%.',dir:'down',from:['clonazepam']},
 {a:'Diazepam',b:'cimetidine, ketoconazole, fluvoxamine, fluoxetine or omeprazole',text:'Sedation may be **stronger or longer**.',dir:'up',from:['diazepam']},
 {a:'Flumazenil',b:'serious cyclic antidepressant overdose',text:'**Contraindicated** when there are signs of it. In mixed overdose, the other drug\'s toxicity can emerge after reversal.',dir:'no',from:['flumazenil']},
 {a:'Buspirone',b:'an MAOI',text:'**Contraindicated**, also within 14 days of stopping the MAOI.',dir:'no',from:['buspirone']},
 {a:'Buspirone',b:'itraconazole, nefazodone, erythromycin, diltiazem or grapefruit juice',text:'Levels **rise sharply**. With itraconazole the label uses 2.5 mg daily.',dir:'up',from:['buspirone']},
 {a:'Buspirone',b:'rifampin',text:'Levels **fall** by about 90%.',dir:'down',from:['buspirone']},
 {a:'Atenolol, metoprolol or propranolol',b:'verapamil or diltiazem',text:'**Slow pulse and heart block**.',dir:'risk',from:['atenolol','metoprolol','propranolol']},
 {a:'Atenolol, metoprolol or propranolol',b:'clonidine',text:'The atenolol and metoprolol labels withdraw the beta-blocker **several days before** clonidine is tapered. With propranolol, rebound hypertension can follow clonidine withdrawal.',dir:'risk',from:['atenolol','metoprolol','propranolol']},
 {a:'Metoprolol or propranolol',b:'fluoxetine or paroxetine',text:'CYP2D6 inhibition **raises** the beta-blocker level. Metoprolol can double.',dir:'up',from:['metoprolol','propranolol']},
 {a:'Pindolol',b:'thioridazine',text:'**Do not combine**: both levels rise.',dir:'no',from:['pindolol']},
 {a:'Phenobarbital or pentobarbital',b:'warfarin, corticosteroids or hormonal contraceptives',text:'Enzyme induction makes them **work less well**. Oestrogens and progestins are both affected, so a progestin-only method is not a safe swap.',dir:'down',from:['phenobarbital','pentobarbital']},
 {a:'Phenobarbital',b:'valproate',text:'Phenobarbital levels **rise**.',dir:'up',from:['phenobarbital']},
 {a:'Dexmedetomidine film',b:'other QT-prolonging drugs',text:'**Avoid** the combination. Sedatives and opioids also add sedation.',dir:'no',from:['dexmedetomidine']}],
 questions:[
 Q('ax-int-1','part','Interactions','A man on alprazolam is started on ritonavir. What happens to the alprazolam dose?','Halve the dose',[['Double the dose'],['Keep the dose'],['Space the doses']],'Ritonavir: halve the alprazolam dose, and return to target after 10 to 14 days.',['alprazolam'],{kind:'case'}),
 Q('ax-int-2','part','Interactions','Which of these raises lorazepam levels?','Probenecid',[['Carbamazepine'],['Phenytoin'],['Rifampin']],'Valproate and probenecid raise lorazepam levels.',['lorazepam']),
 Q('ax-int-3','part','Interactions','What does rifampin do to buspirone levels?','Lowers them greatly',[['Raises them greatly'],['Leaves them as before'],['Doubles the half-life']],'Rifampin lowers buspirone levels by about 90%.',['buspirone']),
 Q('ax-int-4','part','Interactions','Which pair risks a slow pulse and heart block?','Atenolol and verapamil',[['Buspirone and rifampin'],['Lorazepam and probenecid'],['Oxazepam and alcohol']],'Calcium channel blockers such as verapamil add to beta-blockade.',['atenolol']),
 Q('ax-int-5','part','Interactions','A woman on clonazepam starts carbamazepine. What happens to the clonazepam level?','It falls',[['It rises'],['It stays the same'],['It doubles']],'Enzyme inducers lower clonazepam levels by about 38%.',['clonazepam'],{kind:'case'}),
 Q('ax-int-6','part','Interactions','A man on propranolol is started on fluoxetine. What happens to the propranolol level?','It rises',[['It falls'],['It stays the same'],['It drops to zero']],'Fluoxetine inhibits CYP2D6.',['propranolol'],{kind:'case'})]});

const special=draft({cols:[
 {id:'kidney',label:'Kidney',cats:[
  ['Not recommended if severe',{buspirone:'CrCl 10 to 70: exposure about 4-fold higher',lorazepam:'Injection: caution with repeat doses; not recommended in renal failure'}],
  ['Lower dose or longer interval',{atenolol:'Cap the dose below CrCl 35',nadolol:'Lengthen the interval',midazolam:'Acute renal failure: smaller doses',pentobarbital:'Reduce the dose',phenobarbital:'Reduce the dose'}],
  ['Caution or higher levels, no dose figure',{clonazepam:'Metabolites leave by the kidneys',diazepam:'Metabolites leave by the kidneys',estazolam:'Label asks for caution',meprobamate:'Can accumulate',methohexital:'Use with caution',pindolol:'Use with caution',propranolol:'Chronic renal failure: levels 2 to 3 times higher'}],
  ['No dose change',{metoprolol:'',dexmedetomidine:'No significant change in levels',flumazenil:'Levels not significantly changed'}],
  ['No specific dose given',{alprazolam:'',chlordiazepoxide:'Usual precautions',clorazepate:'',oxazepam:'',flurazepam:'Watch for excess sedation',quazepam:'',temazepam:'Usual precautions',triazolam:''}]]},
 {id:'liver',label:'Liver',cats:[
  ['Contraindicated',{clonazepam:'Significant liver disease',diazepam:'Severe insufficiency',phenobarbital:'Marked impairment; otherwise reduce'}],
  ['Not recommended if severe',{buspirone:'Exposure about 13-fold higher'}],
  ['Lower dose advised',{alprazolam:'Lower the dose',lorazepam:'Severe: lower doses may be enough. Injection not recommended in liver failure',dexmedetomidine:'Igalmi doses are lowered; no home use',pentobarbital:'Lower start; not with early hepatic coma',metoprolol:'Start low, raise slowly',flumazenil:'Same first dose; smaller or less frequent repeats'}],
  ['Caution or higher levels, no dose figure',{midazolam:'Cirrhosis: half-life up 2.5 times',estazolam:'Label asks for caution',chlordiazepoxide:'Cirrhosis: clearance about 3-fold lower; metabolites accumulate',meprobamate:'Can accumulate',methohexital:'Severe: consider another agent',pindolol:'Use with caution',propranolol:'Cirrhosis: levels about 2.5 times higher'}],
  ['Little or no liver metabolism',{atenolol:'',nadolol:'Not metabolised'}],
  ['No specific dose given',{clorazepate:'Check liver tests in long use',oxazepam:'No active metabolite',flurazepam:'Watch for excess sedation',quazepam:'',temazepam:'Usual precautions',triazolam:''}]]},
 {id:'older',label:'Older adults',shared:'The first row is the 2023 Beers Criteria. For benzodiazepines the criteria list exceptions: seizures, REM sleep behaviour disorder, benzodiazepine or alcohol withdrawal, severe generalised anxiety, anaesthesia for procedures. The notes give the label start if one is used. A drug in a lower row is not thereby recommended: sedatives add to falls, confusion and breathing risk.',cats:[
  ['Beers Criteria 2023: avoid',{meprobamate:'Dependence and marked sedation',alprazolam:'If used: start low',chlordiazepoxide:'If used: 10 mg a day or less at first',clonazepam:'If used: start low',clorazepate:'If used: 7.5 to 15 mg a day',diazepam:'If used: 2 to 2.5 mg; accumulates',lorazepam:'If used: start 1 to 2 mg a day',midazolam:'If used: lower doses; more breathing depression',oxazepam:'If used: 10 mg three times a day',estazolam:'If used: 0.5 mg if small or debilitated',temazepam:'If used: start 7.5 mg',triazolam:'If used: start 0.125 mg, maximum 0.25 mg',phenobarbital:'No exceptions listed; may excite or confuse'}],
  ['Off the main Beers list, still potentially inappropriate',{flurazepam:'15 mg only',quazepam:'Start low; more sensitive',pentobarbital:'Lower dose'}],
  ['Start lower or go carefully',{atenolol:'Start low',metoprolol:'Start low',propranolol:'Low end of the range',methohexital:'Low end of the range',dexmedetomidine:'Lower Igalmi doses'}],
  ['Dose by kidney function',{nadolol:'Adjust the interval'}],
  ['No lower dose given',{flumazenil:'Usual doses',buspirone:'Similar safety at 65 and over',pindolol:'Longer half-life'}]]},
 {id:'children',label:'Under 18',shared:'A use or dose in children for one purpose is not approval for a psychiatric use.',cats:[
  ['Labelled use or dose for some ages',{chlordiazepoxide:'From 6; not under 6',clonazepam:'Seizures. Panic not established',clorazepate:'Seizures from 9',diazepam:'Tablets from 6 months',midazolam:'Weight-based sedation dosing',meprobamate:'From 6',methohexital:'Over 1 month, rectal or IM',dexmedetomidine:'Precedex for procedures from 1 month. Igalmi not established',flumazenil:'Sedation reversal from 1',metoprolol:'Succinate for hypertension from 6',pentobarbital:'IM dose by weight',phenobarbital:'Seizure dosing; may excite; linked to cognitive deficits'}],
  ['Not established or too little data',{alprazolam:'',estazolam:'',flurazepam:'',quazepam:'',temazepam:'',triazolam:'',atenolol:'',nadolol:'',pindolol:'',propranolol:'',oxazepam:'Under 6; no dose for 6 to 12',lorazepam:'Tablets under 12; injection sedation under 18'}],
  ['No benefit in trials',{buspirone:'Ages 6 to 17'}]]},
 {id:'pregnancy',label:'Pregnancy',shared:'Read the full entry before drawing any conclusion. The rows group what each one says.',cats:[
  ['Harm to the fetus, or avoid in a stated period',{atenolol:'Can harm the fetus; small babies',pentobarbital:'Can harm the fetus',phenobarbital:'Can harm the fetus; neonatal withdrawal',meprobamate:'Almost always avoid in the first trimester',chlordiazepoxide:'Avoid in the first trimester; late use: newborn sedation and withdrawal',lorazepam:'Avoid in the first trimester; late use: newborn withdrawal and breathing depression'}],
  ['Only if benefit outweighs risk, or clearly needed',{flumazenil:'Not recommended in labour and delivery',buspirone:'Only if clearly needed',nadolol:'Newborn slow pulse and low glucose',pindolol:'No adequate human studies',propranolol:'Growth restriction and newborn effects reported'}],
  ['Effects on the newborn are the stated concern',{alprazolam:'Sedation and withdrawal',clonazepam:'Sedation and withdrawal',clorazepate:'Sedation and withdrawal',diazepam:'Sedation and withdrawal; animal malformations',midazolam:'Sedation and withdrawal',oxazepam:'Sedation and withdrawal',estazolam:'Sedation and withdrawal',flurazepam:'Sedation and withdrawal',quazepam:'Sedation and withdrawal',temazepam:'Sedation and withdrawal',triazolam:'Sedation and withdrawal',metoprolol:'Slow pulse, low pressure and glucose'}],
  ['No or too few human data',{methohexital:'No harm in animals',dexmedetomidine:'No specific data for Igalmi'}]]}]});
special.cols.forEach(c=>{const seen={};c.cats=c.cats.map(([label,drugs])=>{Object.keys(drugs).forEach(id=>{if(!BY[id])err.push('special '+c.id+' unknown '+id);if(seen[id])err.push('special '+c.id+' twice '+id);seen[id]=1;});return{label,drugs};});ALL.forEach(id=>{if(!seen[id])err.push('special '+c.id+' missing '+id);});});

const LV={N:0,L:1,M:2,H:3},LN={N:'none or minimal',L:'low',M:'moderate',H:'high'},DL={sedation:'sedation',dependence:'dependence',overdose:'overdose danger',cognitive:'cognitive or memory effects',onset:'speed of onset',interact:'drug interactions'};
const K=(n,dim,most,stem,right,wrong)=>{const id='ax-case-'+String(n).padStart(2,'0'),pos=(n*3)%4,o=wrong.slice();o.splice(pos,0,right);const l=x=>LV[BY[x].profile[dim]];
  wrong.forEach(w=>{if((most?l(right)-l(w):l(w)-l(right))<2)err.push(id+' gap '+w);});
  return{id,pool:'part',topic:'Profiles: '+TP,kind:'case',stem:stem+' Looking only at '+DL[dim]+', which of these four is rated '+(most?'highest':'lowest')+'?',options:o.map(x=>({t:BY[x].name,drug:x})),answer:pos,
   why:'**'+BY[right].name+'** is rated '+LN[BY[right].profile[dim]]+' for '+DL[dim]+'.',whyNot:o.map(x=>x===right?'':'Rated '+LN[BY[x].profile[dim]]+'.'),cmp:dim,from:o};};
const plus=(q,t)=>{q.why+=' '+t;return q;};
const cases=draft({note:'A study question about drug profiles. It is not a treatment recommendation.',questions:[
 plus(K(1,'sedation',0,'A 34-year-old man drives for work and wants to stay alert.','buspirone',['alprazolam','lorazepam','temazepam']),'Its effect takes weeks.'),
 plus(K(2,'dependence',0,'A 41-year-old man has had an alcohol use disorder.','buspirone',['diazepam','clonazepam','phenobarbital']),'It does not treat sedative withdrawal.'),
 plus(K(3,'overdose',1,'A team is reviewing safety for a woman with suicidal thoughts.','phenobarbital',['oxazepam','temazepam','buspirone']),'A lower rating does not mean safe.'),
 K(4,'cognitive',1,'A team is comparing four drugs for a 72-year-old woman with memory complaints.','flurazepam',['buspirone','propranolol','metoprolol']),
 plus(K(5,'interact',0,'A 66-year-old man takes many other medicines.','oxazepam',['alprazolam','triazolam','buspirone']),'Opioids and alcohol still add to its effect.'),
 plus(K(6,'onset',1,'A team is comparing how quickly four drugs begin to act.','diazepam',['oxazepam','buspirone','phenobarbital']),'Fast onset is one profile point, not a reason to choose a drug.'),
 K(7,'interact',1,'A 50-year-old woman is on several other medicines.','buspirone',['oxazepam','temazepam','atenolol']),
 plus(K(8,'overdose',0,'A team is comparing four drugs before prescribing.','buspirone',['phenobarbital','meprobamate','pentobarbital']),'Low is not the same as safe in every case.')]});

const mnemonics=draft({items:[
 {id:'ax-mn-1',kind:'app',title:'The three parts of the benzodiazepine box',phrase:'Open A Door',letters:[['O','Opioids taken with it'],['A','Abuse, misuse and addiction'],['D','Dependence and withdrawal reactions']],note:'Midazolam has its own boxed wording.',from:BZ3.concat(['midazolam'])},
 {id:'ax-mn-2',kind:'app',title:'Three never given with ketoconazole or itraconazole',phrase:'Always Think Enzymes',letters:[['A','Alprazolam'],['T','Triazolam'],['E','Estazolam']],note:'Not a list of safe ones: the effects of midazolam and diazepam can also rise with these drugs.',from:['alprazolam','triazolam','estazolam']},
 {id:'ax-mn-3',kind:'app',title:'Benzodiazepines labelled for alcohol withdrawal',phrase:'Calm Days Coming On',letters:[['C','Chlordiazepoxide'],['D','Diazepam'],['C','Clorazepate'],['O','Oxazepam']],note:'US labelling only. A benzodiazepine missing here is not ruled out for alcohol withdrawal.',from:['chlordiazepoxide','diazepam','clorazepate','oxazepam']},
 {id:'ax-mn-4',kind:'app',title:'Nonselective beta-blockers: not in asthma',phrase:'No Puffing, Please',letters:[['N','Nadolol'],['P','Propranolol'],['P','Pindolol']],note:'Selective is not the same as safe: atenolol is generally avoided in asthma too, and metoprolol can cause bronchospasm.',from:['nadolol','propranolol','pindolol']},
 {id:'ax-mn-5',kind:'app',title:'Dexmedetomidine: what to watch for',phrase:'Sleepy, Low, Slow, Quiet',letters:[['S','Sleepiness'],['L','Low blood pressure'],['S','Slow heart rate'],['Q','QT prolongation']],note:'Not the full list. Standing blood pressure and fainting risk also matter.',from:['dexmedetomidine']},
 {id:'ax-mn-6',kind:'app',title:'Flumazenil: what can still go wrong',phrase:'Stay Right Alongside',letters:[['S','Seizures'],['R','Resedation'],['A','Airway and breathing still need support']],from:['flumazenil']}]});
mnemonics.items.forEach(m=>{const caps=m.phrase.split(' ').filter(w=>/^[A-Z]/.test(w)),init=caps.length===1?caps[0]:caps.map(w=>w[0]).join('');if(init!==m.letters.map(l=>l[0]).join(''))err.push('letters '+m.id);m.letters.forEach(l=>{if(l[1][0]!==l[0])err.push('letter '+m.id+' '+l);});});

const lesson=draft({rxActs:true,boxed,mustKnow,
 tags:[{label:'Cleared by conjugation',drugs:['lorazepam','oxazepam','temazepam']},{label:'Never with ketoconazole or itraconazole',drugs:['alprazolam','triazolam','estazolam']},{label:'US label for alcohol withdrawal',drugs:['chlordiazepoxide','diazepam','clorazepate','oxazepam']},{label:'Beta-1 selective',drugs:['atenolol','metoprolol']},{label:'Nonselective',drugs:['propranolol','nadolol','pindolol']},{label:'Liver enzyme inducers',drugs:['phenobarbital','pentobarbital']}],
 familyRule:'**Benzodiazepines** enhance GABA-A activity and share the problems of sedation, dependence and withdrawal; they differ mainly in **speed, length of action and metabolism**. **Flumazenil** reverses their sedation, not reliably their breathing depression. **Buspirone** is slow and not habit-forming. **Beta-blockers** slow the heart, and their psychiatric uses are off-label. **Barbiturates** and **meprobamate** are older sedatives, and **dexmedetomidine** is an alpha-2 sedative.',
 receptors,questions,monitoring,interactions,special,cases,mnemonics});

// checks
const ids={};Object.keys(L.classes).filter(k=>k!==ID).map(k=>L.classes[k]).concat(Object.values(L.effects)).forEach(c=>{(c.questions||[]).concat(...['monitoring','interactions','cases'].map(k=>(c[k]||{}).questions||[])).forEach(q=>ids[q.id]=1);});
const qs=questions.concat(monitoring.questions,interactions.questions,cases.questions);
qs.forEach(q=>{if(ids[q.id])err.push('dup '+q.id);ids[q.id]=1;if(q.options.length!==4||new Set(q.options.map(o=>o.t)).size!==4)err.push('options '+q.id);if(q.mk&&!mustKnow.some(m=>m.id===q.mk))err.push('mk '+q.id);
 if(q.cmp&&q.pool!=='part'){const l=i=>LV[BY[i].profile[q.cmp]],r=l(q.options[q.answer].drug);q.options.forEach((o,i)=>{if(i!==q.answer&&Math.abs(l(o.drug)-r)<2)err.push('gap '+q.id+' '+o.t);});}});
const n=p=>questions.filter(q=>q.pool===p).length;if(n('pre')!==5||n('post')!==10||n('retest')!==8||mustKnow.length!==10)err.push('counts');
mustKnow.forEach(m=>{if(!questions.some(q=>q.pool==='post'&&q.mk===m.id))err.push('no post question for '+m.id);});
mustKnow.concat(mnemonics.items,qs.filter(q=>!q.id.startsWith('ax-'))).forEach(x=>{if(!x.id.startsWith('ax-'))err.push('id '+x.id);});
JSON.stringify(lesson,(k,v)=>{if((k==='from'||k==='drugs')&&Array.isArray(v))v.forEach(i=>{if(!BY[i])err.push(k+' '+i);});if(k==='url'&&!/^https:/.test(v))err.push('url '+v);return v;});
if(/kaplan|sadock|stahl|—/i.test(JSON.stringify(lesson)))err.push('banned text');
// claims that depend on the entries
const same=(what,a,b)=>{if(a.slice().sort().join()!==b.slice().sort().join())err.push(what+': '+a.join());};
same('boxed',ALL.filter(i=>(BY[i].boxed||[]).length),BOX);
const grp=g=>ALL.filter(i=>BY[i].group===g);
const BZ=grp('bzd').concat(grp('bzd-hyp'));
if(ALL.length!==25||BZ.length!==13||grp('beta').length!==5||grp('barb').length!==3)err.push('group counts');
// the three-part box on every benzodiazepine except midazolam
BZ.filter(i=>i!=='midazolam').forEach(i=>{const t=(BY[i].boxed||[]).join(' ');if(!/opioid/i.test(t)||!/abuse/i.test(t)||!/withdrawal/i.test(t))err.push('three-part box '+i);});
same('high overdose',ALL.filter(i=>BY[i].profile.overdose==='H'),['meprobamate','methohexital','midazolam','pentobarbital','phenobarbital','propranolol']);
const old=L.classes[ID];if(old&&!process.argv.includes('--force')&&[old].concat(Object.values(old)).some(x=>x&&x.status==='reviewed'))err.push('reviewed content; use --force');
if(err.length){console.error(err.join('\n'));process.exit(1);}
// --keep (with --force): a correction Isay has approved keeps the status and review date already in data/learn.js
if(old&&process.argv.includes('--keep'))[[lesson,old]].concat(['monitoring','interactions','special','cases','mnemonics'].map(k=>[lesson[k],old[k]||{}])).forEach(([n,o])=>{if(o.status){n.status=o.status;n.reviewed=o.reviewed;}});
L.classes[ID]=lesson;
const f=path.join(root,'data/learn.js'),head=fs.readFileSync(f,'utf8').split('window.PD_LEARN')[0];
fs.writeFileSync(f,head+'window.PD_LEARN = '+JSON.stringify(L,null,1)+';\n');console.log('ok',ALL.length,'drugs,',qs.length,'questions');
