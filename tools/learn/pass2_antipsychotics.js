// Learn pass 2 content for antipsychotics. Run from PsychDrugs/: node ../pd-dev/tools/learn/pass2_antipsychotics.js
// Writes five parts into data/learn.js (monitoring, interactions, special, cases, mnemonics), each with its own status.
// Every fact comes from the reviewed entries named in `from`; the page links those entries and their sources.
// Refuses to overwrite a part Isay has marked reviewed unless --force is given.
const fs=require('fs'),path=require('path');global.window={};
const root=process.cwd();require(path.join(root,'data/drugs.js'));require(path.join(root,'data/learn.js'));
const D=window.PD,L=window.PD_LEARN,C=L.classes.antipsychotics,BY={};
D.drugs.forEach(d=>{if(d.cls==='antipsychotics'&&d.status==='reviewed'&&!d.historical)BY[d.id]=d;});
const err=[],draft=o=>Object.assign({status:'draft',reviewed:null},o);
const Q=(id,pool,topic,stem,right,wrong,why,from,kind)=>{ // right answer is placed by a fixed rotation so it is not always first
  const n=(+id.match(/\d+$/)[0])%4,o=wrong.map(t=>({t}));o.splice(n,0,{t:right});
  return {id,pool,topic,kind:kind||'fact',stem,options:o,answer:n,why,whyNot:[],from};};

/* 1. Monitoring timeline */
const monitoring=draft({tracks:[
 {id:'metabolic',label:'Metabolic',title:'Weight and metabolic checks',steps:[
   {when:'Before starting',what:'Weight and BMI, fasting glucose or HbA1c, lipids'},
   {when:'Months 1 to 3',what:'Olanzapine: weight every month. Others: weigh often'},
   {when:'At 12 weeks',what:'Glucose or HbA1c, and lipids'},
   {when:'After that',what:'Glucose and lipids every year, sooner if weight is rising. Olanzapine: weight every 3 months'}],
  note:'The 12-week and yearly checks are the schedule in the olanzapine, quetiapine, risperidone, paliperidone and aripiprazole entries. Others say baseline, then periodically.',
  from:['olanzapine','quetiapine','risperidone','paliperidone','aripiprazole']},
 {id:'clozapine',label:'Clozapine',title:'Clozapine: ANC and more',steps:[
   {when:'Before starting',what:'**ANC** at least 1,500/µL, or 1,000/µL in benign ethnic neutropenia (BEN). Baseline ECG and electrolytes. Bowel habit'},
   {when:'First 6 months',what:'ANC **every week**'},
   {when:'First 2 months',what:'Myocarditis watch: chest pain, fast pulse, fever, breathlessness, flu-like illness'},
   {when:'Months 7 to 12',what:'ANC **every 2 weeks**'},
   {when:'After 12 months',what:'ANC **every month**'},
   {when:'Every visit',what:'Ask about constipation and smoking'}],
  note:'Fever of 38.5 °C or more: hold clozapine and check the ANC. ANC below 500: stop. After a break of 30 days or more, go back to weekly.',from:['clozapine']},
 {id:'heart',label:'Heart',title:'ECG and electrolytes',steps:[
   {when:'Thioridazine',what:'ECG and potassium at baseline, then periodically, especially when the dose changes. **Do not start if QTc is over 450 ms; stop if over 500 ms**'},
   {when:'Pimozide',what:'ECG at baseline, during titration and periodically. Potassium and magnesium'},
   {when:'Droperidol',what:'12-lead ECG before each dose and for 2 to 3 hours afterwards'},
   {when:'Ziprasidone',what:'Baseline potassium and magnesium in anyone at risk, corrected before starting. Stop if QTc stays over 500 ms'},
   {when:'Iloperidone',what:'Potassium and magnesium if at risk. ECG for palpitations, dizziness or fainting. Stop if QTc stays over 500 ms'},
   {when:'Haloperidol',what:'ECG with IV use, high doses, heart disease or other QT-prolonging drugs'}],
  note:'This track goes by drug, not by date.',from:['thioridazine','pimozide','droperidol','ziprasidone','iloperidone','haloperidol']},
 {id:'movement',label:'Movement',title:'EPS, akathisia and tardive dyskinesia',steps:[
   {when:'Early, and after each dose rise',what:'Ask about akathisia. For cariprazine keep watching for several weeks after every change'},
   {when:'Every visit',what:'Look for EPS, above all with haloperidol and fluphenazine'},
   {when:'Long-term treatment',what:'AIMS for tardive dyskinesia'}],
  from:['aripiprazole','cariprazine','haloperidol','fluphenazine']},
 {id:'prolactin',label:'Prolactin',title:'Prolactin',steps:[
   {when:'During treatment',what:'Ask about symptoms of raised prolactin, such as missed periods, galactorrhoea and sexual problems'},
   {when:'If there are symptoms',what:'Check a prolactin level'},
   {when:'If very high or symptomatic on amisulpride',what:'Consider pituitary imaging'}],
  from:['risperidone','paliperidone','amisulpride']},
 {id:'blood',label:'Blood count',title:'Blood count on the other drugs',steps:[
   {when:'First months',what:'Check often if the white count was low before, or a drug has caused leukopenia before'},
   {when:'With fever or sore throat',what:'Chlorpromazine: check a blood count'},
   {when:'Stop point',what:'Many labels say stop if the ANC falls below **1,000/mm³**'}],
  note:'Clozapine has its own schedule. See the Clozapine tab.',from:['haloperidol','risperidone','fluphenazine','chlorpromazine']}],
 questions:[
  Q('ap-mon-01','part','Monitoring: antipsychotics','A patient has taken clozapine without a break for 3 months and the counts are normal. How often is the ANC due?','Every week',['Every 2 weeks','Every month','Every 3 months'],'ANC is weekly for the first 6 months.',['clozapine'],'case'),
  Q('ap-mon-02','part','Monitoring: antipsychotics','A patient is in month 9 of clozapine with normal counts. How often is the ANC due?','Every 2 weeks',['Every week','Every month','Only with a fever'],'ANC is every 2 weeks for months 7 to 12, then monthly.',['clozapine'],'case'),
  Q('ap-mon-03','part','Monitoring: antipsychotics','Clozapine was stopped for 5 weeks and is being restarted. What happens to the ANC schedule?','It goes back to weekly',['It carries on where it stopped','It becomes monthly','It is no longer needed'],'After a break of 30 days or more, the weekly schedule starts again.',['clozapine'],'case'),
  Q('ap-mon-04','part','Monitoring: antipsychotics','A patient on clozapine has a temperature of 38.7 °C. What does the entry say to do?','Hold clozapine and check the ANC',['Carry on and give paracetamol only','Halve the dose and wait for the next weekly ANC','Check a prolactin level'],'For a fever of 38.5 °C or more, clozapine is held and the ANC checked.',['clozapine'],'case'),
  Q('ap-mon-05','part','Monitoring: antipsychotics','Olanzapine was started today, with baseline glucose and lipids taken. When are they next due if weight is stable?','At 12 weeks',['At 1 week','At 6 months','At 2 years'],'Glucose or HbA1c and lipids are checked at baseline, 12 weeks, then yearly, and sooner if weight is rising.',['olanzapine'],'case'),
  Q('ap-mon-06','part','Monitoring: antipsychotics','Thioridazine should not be started if the QTc is above which value?','450 ms',['400 ms','480 ms','500 ms'],'Do not start above 450 ms. Stop if it goes above 500 ms.',['thioridazine']),
  Q('ap-mon-07','part','Monitoring: antipsychotics','Which antipsychotic needs a 12-lead ECG before each dose and for 2 to 3 hours afterwards?','Droperidol',['Aripiprazole','Quetiapine','Lurasidone'],'Droperidol is given with an ECG before each dose and for 2 to 3 hours after it.',['droperidol']),
  Q('ap-mon-08','part','Monitoring: antipsychotics','How often is weight checked in the first 3 months of olanzapine?','Every month',['Every day','Only at 12 weeks','Every year'],'Weight and BMI are checked monthly for 3 months, then every 3 months.',['olanzapine'])]});

/* 2. Interactions that matter */
const interactions=draft({lead:'The pairs worth knowing by heart. Every drug page has the full list.',pairs:[
 {a:'Clozapine',b:'stopping smoking',text:'Levels rise a lot. Reduce the dose and check a level.',dir:'up',from:['clozapine']},
 {a:'Clozapine',b:'fluvoxamine or ciprofloxacin',text:'Fluvoxamine can triple levels. Give **one third** of the clozapine dose.',dir:'up',from:['clozapine']},
 {a:'Clozapine',b:'carbamazepine',text:'Not recommended: it lowers levels and adds bone-marrow risk.',dir:'down',from:['clozapine']},
 {a:'Clozapine',b:'injected benzodiazepine',text:'Collapse and respiratory arrest reported during titration.',dir:'risk',from:['clozapine']},
 {a:'Olanzapine',b:'stopping smoking',text:'Smoking speeds clearance by about 40%, so levels rise on a smoke-free ward.',dir:'up',from:['olanzapine']},
 {a:'Olanzapine IM',b:'injected benzodiazepine',text:'Excess sedation and cardiorespiratory depression.',dir:'risk',from:['olanzapine']},
 {a:'Quetiapine',b:'strong CYP3A4 inhibitor',text:'Ketoconazole raises exposure about sixfold. Cut to **one sixth** of the dose, and restore it when the inhibitor stops.',dir:'up',from:['quetiapine']},
 {a:'Lurasidone',b:'strong CYP3A4 inhibitor or inducer',text:'**Contraindicated** both ways, for example clarithromycin or carbamazepine.',dir:'no',from:['lurasidone']},
 {a:'Haloperidol',b:'carbamazepine or phenytoin',text:'Inducers can cut levels by about two-thirds. Re-adjust when they start or stop.',dir:'down',from:['haloperidol']},
 {a:'Haloperidol or a phenothiazine',b:'epinephrine for low blood pressure',text:'**Do not use it**: pressure can fall further. Norepinephrine or phenylephrine is used instead.',dir:'no',from:['haloperidol','chlorpromazine','prochlorperazine']},
 {a:'Any QT-prolonging antipsychotic',b:'another QT-prolonging drug',text:'The risk adds up. Ziprasidone, pimozide and thioridazine are contraindicated with other QT-prolonging drugs.',dir:'risk',from:['ziprasidone','pimozide','thioridazine']}],
 questions:[
  Q('ap-ix-01','part','Interactions: antipsychotics','A patient stable on clozapine stops smoking on admission. What happens to the clozapine level?','It rises',['It falls','It does not change','It falls, then the drug stops working'],'Smoking induces CYP1A2. When it stops, clozapine is cleared more slowly and the level rises.',['clozapine'],'case'),
  Q('ap-ix-02','part','Interactions: antipsychotics','Ciprofloxacin is started in a patient on clozapine. What dose of clozapine does the entry give for this?','One third of the dose',['The same dose','Double the dose','One sixth of the dose'],'Ciprofloxacin is a strong CYP1A2 inhibitor. The advice is one third of the clozapine dose.',['clozapine'],'case'),
  Q('ap-ix-03','part','Interactions: antipsychotics','Which mood stabiliser is not recommended with clozapine, because it lowers levels and adds bone-marrow risk?','Carbamazepine',['Lithium','Lamotrigine','Valproate'],'Carbamazepine is a strong inducer and has its own bone-marrow risk.',['clozapine']),
  Q('ap-ix-04','part','Interactions: antipsychotics','A patient on chlorpromazine has severe low blood pressure. Which drug should not be used to treat it?','Epinephrine',['Norepinephrine','Phenylephrine','Intravenous fluids'],'With chlorpromazine on board, epinephrine can lower the pressure further. Norepinephrine or phenylephrine is used.',['chlorpromazine'],'case'),
  Q('ap-ix-05','part','Interactions: antipsychotics','Ketoconazole must be added to quetiapine. What does the entry say to do with the quetiapine dose?','Cut it to one sixth',['Leave it unchanged','Raise it fivefold','Cut it by a tenth'],'Ketoconazole raises quetiapine exposure about sixfold. The dose goes back up when the inhibitor stops.',['quetiapine'],'case'),
  Q('ap-ix-06','part','Interactions: antipsychotics','Which antipsychotic is contraindicated with both clarithromycin and carbamazepine?','Lurasidone',['Olanzapine','Haloperidol','Amisulpride'],'Lurasidone is contraindicated with strong CYP3A4 inhibitors and with strong inducers.',['lurasidone']),
  Q('ap-ix-07','part','Interactions: antipsychotics','Carbamazepine is added to haloperidol. What happens to the haloperidol level?','It falls',['It rises','It does not change','It doubles, then settles'],'Inducers such as carbamazepine can cut haloperidol levels by about two-thirds.',['haloperidol'],'case'),
  Q('ap-ix-08','part','Interactions: antipsychotics','Why is IM olanzapine with an injected benzodiazepine a concern?','Excess sedation and cardiorespiratory depression',['The benzodiazepine stops working','Severe neutropenia','Raised prolactin'],'The combination has caused excess sedation and cardiorespiratory depression.',['olanzapine'])]});

/* 3. Special groups: extra grid columns. Every current drug appears once in each column. */
const special=draft({cols:[
 {id:'kidney',label:'Kidney',cats:[
  ['Not recommended below a limit',{cariprazine:'CrCl below 30 mL/min','xanomeline-trospium':'eGFR below 60','olanzapine-samidorphan':'End-stage disease (eGFR below 15). No change before that'}],
  ['Lower dose',{amisulpride:'By creatinine clearance',brexpiprazole:'Lower maximum if CrCl is under 60',clozapine:'In significant impairment',lurasidone:'Lower maximum if CrCl is under 50',paliperidone:'By CrCl. Injections not recommended under 50',risperidone:'Start 0.5 mg twice a day in moderate to severe',zuclopenthixol:'Halve in renal failure'}],
  ['No dose change',{aripiprazole:'',asenapine:'Studied down to GFR 15',iloperidone:'No adjustment given',lumateperone:'',olanzapine:'',pimavanserin:'Caution in severe impairment',quetiapine:'',ziprasidone:'Oral only. IM: caution'}],
  ['Caution, or no dose advice',{chlorpromazine:'Caution',droperidol:'Caution',flupenthixol:'Caution, not studied',fluphenazine:'Caution. Check BUN',haloperidol:'No label advice',levomepromazine:'Can accumulate in severe failure',loxapine:'No label advice',molindone:'No label advice',perphenazine:'Caution. Stop if BUN becomes abnormal',pimozide:'Caution',prochlorperazine:'No label advice',thioridazine:'No label advice',thiothixene:'No label advice',trifluoperazine:'No label advice'}]]},
 {id:'liver',label:'Liver',cats:[
  ['Contraindicated',{asenapine:'Severe (Child-Pugh C)','xanomeline-trospium':'Moderate or severe. Not recommended in mild',fluphenazine:'Liver damage',perphenazine:'Liver damage',trifluoperazine:'Existing liver damage'}],
  ['Not recommended if severe',{cariprazine:'Child-Pugh 10 to 15',iloperidone:'Moderate: lower dose if needed'}],
  ['Lower dose or slower start',{brexpiprazole:'Lower maximum from Child-Pugh 7',clozapine:'In significant impairment',flupenthixol:'Low oral doses first',haloperidol:'Lower doses, not studied',lumateperone:'21 mg in moderate or severe',lurasidone:'Lower maximum in moderate and severe',quetiapine:'Start low, go slowly',risperidone:'Same cautious start as in the kidney',zuclopenthixol:'Half the usual dose'}],
  ['No set dose change',{amisulpride:'',aripiprazole:'Oral, any Child-Pugh class',olanzapine:'Caution. Check liver tests','olanzapine-samidorphan':'Moderate. Severe not studied',paliperidone:'Mild or moderate. Severe not studied',pimavanserin:'',ziprasidone:'Mild to moderate raises exposure a little'}],
  ['Caution, or no dose advice',{chlorpromazine:'Cholestatic jaundice can occur',droperidol:'Caution',levomepromazine:'Can accumulate in severe failure',loxapine:'No label advice',molindone:'No label advice',pimozide:'Caution',prochlorperazine:'Stop if liver tests are abnormal',thioridazine:'No dose advice. Jaundice reported',thiothixene:'No label advice'}]]},
 {id:'older',label:'Older adults',shared:'Most carry the boxed warning on higher mortality in dementia-related psychosis. This column is about dose.',cats:[
  ['Lower dose or slower start',{brexpiprazole:'Start low',cariprazine:'Low end',chlorpromazine:'Lower doses',droperidol:'Lower first dose. Over 65 raises QT risk',flupenthixol:'Quarter to half the usual start',fluphenazine:'1 to 2.5 mg a day',haloperidol:'0.5 to 2 mg, two or three times a day',molindone:'Start lower',olanzapine:'5 mg','olanzapine-samidorphan':'Consider less olanzapine',perphenazine:'Start lower',prochlorperazine:'Lower doses',quetiapine:'50 mg a day',risperidone:'0.5 mg twice a day',trifluoperazine:'Lower doses','xanomeline-trospium':'Lower maximum. Not studied over 65',ziprasidone:'Lower start. IM not studied over 65',zuclopenthixol:'Quarter to half the usual dose'}],
  ['Goes by kidney function',{amisulpride:'Limited data. Low blood pressure, sedation',paliperidone:'More falls and orthostasis'}],
  ['No change for age alone',{aripiprazole:'Oral. Injections: lower end',asenapine:'Exposure 30 to 40% higher',lurasidone:'',pimavanserin:''}],
  ['Few data, or no set dose',{clozapine:'More orthostasis and anticholinergic effects',iloperidone:'Too few studied',levomepromazine:'Over 50, ambulant: assess hypotension risk first',loxapine:'Inhaled: none over 65 studied',lumateperone:'Few studied',pimozide:'Tardive dyskinesia risk',thioridazine:'Lower tolerance',thiothixene:'Tardive dyskinesia risk'}]]},
 {id:'children',label:'Under 18',shared:'Ages are the youngest given in each entry. The use matters: see the drug page.',cats:[
  ['Has a labelled use',{aripiprazole:'From 6 (autism, Tourette), 10 (mania), 13 (schizophrenia)',asenapine:'From 10 (mania)',brexpiprazole:'From 13 (schizophrenia)',cariprazine:'From 10 (mania), 13 (schizophrenia)',chlorpromazine:'From 6 months (severe behaviour problems, nausea)',droperidol:'From 2 years',haloperidol:'Oral from 3',lurasidone:'From 10 (bipolar depression), 13 (schizophrenia)',olanzapine:'Oral from 13. From 10 with fluoxetine',paliperidone:'Oral from 12 (schizophrenia)',pimozide:'By weight. Few data under 12',prochlorperazine:'Not under 2 years or 20 lb',quetiapine:'From 10 (mania), 13 (schizophrenia)',risperidone:'Oral from 5 (autism), 10 (mania), 13 (schizophrenia)',thioridazine:'By weight, only after other drugs fail',trifluoperazine:'From 6, close supervision'}],
  ['Not under 12',{molindone:'',perphenazine:'',thiothixene:''}],
  ['Not established',{clozapine:'',fluphenazine:'Decanoate contraindicated under 12',iloperidone:'',levomepromazine:'Limited experience',loxapine:'',lumateperone:'','olanzapine-samidorphan':'',pimavanserin:'','xanomeline-trospium':'',ziprasidone:''}],
  ['Contraindicated or not recommended',{amisulpride:'Contraindicated before puberty',flupenthixol:'',zuclopenthixol:''}]]},
 {id:'pregnancy',label:'Pregnancy',shared:'Shared by nearly all: use in the third trimester can cause **EPS or withdrawal signs in the newborn**. The rows show what each entry adds.',cats:[
  ['Some human data',{clozapine:'No clear rise in major malformations. Gestational diabetes, constipation',paliperidone:'No overall rise in a large US cohort',quetiapine:'No clear link to major malformations',risperidone:'Small rise in one large cohort (relative risk about 1.26)'}],
  ['No or too few human data',{asenapine:'',brexpiprazole:'',cariprazine:'Animal data suggest possible harm',fluphenazine:'Safety not established',iloperidone:'',loxapine:'','olanzapine-samidorphan':'',pimavanserin:'','xanomeline-trospium':'Toxic in animals at high doses'}],
  ['Avoid, or only if benefit outweighs risk',{amisulpride:'',chlorpromazine:'Only if clearly needed',droperidol:'Not recommended in labour and delivery',flupenthixol:'',haloperidol:'Limited human data',levomepromazine:'',molindone:'No human studies',perphenazine:'',pimozide:'',prochlorperazine:'Only severe nausea and vomiting',thioridazine:'',thiothixene:'',trifluoperazine:'Only if essential',zuclopenthixol:''}],
  ['Other points',{aripiprazole:'Pregnancy registry',lumateperone:'Pregnancy registry',lurasidone:'Pregnancy registry',olanzapine:'Screen for gestational diabetes',ziprasidone:'Teratogenic in rabbits at 3 times the human dose'}]]}]});
special.cols.forEach(c=>{const seen={};c.cats=c.cats.map(([label,drugs])=>{Object.keys(drugs).forEach(id=>{if(!BY[id])err.push('special '+c.id+' unknown '+id);if(seen[id])err.push('special '+c.id+' twice '+id);seen[id]=1;});return{label,drugs};});Object.keys(BY).forEach(id=>{if(!seen[id])err.push('special '+c.id+' missing '+id);});});

/* 4. Which profile fits? Levels come from the entries; the right answer is at least two levels away from every other option. */
const LV={N:0,L:1,M:2,H:3},LN={N:'none or minimal',L:'low',M:'moderate',H:'high'};
const DL={weight:'weight and metabolic effects',sedation:'sedation',eps:'EPS',prolactin:'prolactin',qtc:'QTc',ach:'anticholinergic effects',ortho:'low blood pressure on standing'};
const K=(n,dim,most,stem,right,wrong)=>{const id='ap-case-'+String(n).padStart(2,'0'),pos=(n*3)%4,o=wrong.slice();o.splice(pos,0,right);
  const l=x=>LV[BY[x].profile[dim]];wrong.forEach(w=>{if((most?l(right)-l(w):l(w)-l(right))<2)err.push(id+' gap '+w);});
  return{id,pool:'part',topic:'Profiles: antipsychotics',kind:'case',stem:stem+' Looking only at '+DL[dim]+', which of these four is rated '+(most?'highest':'lowest')+'?',options:o.map(x=>({t:BY[x].name,drug:x})),answer:pos,
   why:'**'+BY[right].name+'** is rated '+LN[BY[right].profile[dim]]+' for '+DL[dim]+'.',whyNot:o.map(x=>x===right?'':'Rated '+LN[BY[x].profile[dim]]+'.'),cmp:dim,from:o};};
const cases=draft({note:'A study question about drug profiles. It is not a treatment recommendation.',questions:[
 K(1,'weight',0,'A 45-year-old man with schizophrenia has type 2 diabetes and a BMI of 33. His team is reviewing his options.','aripiprazole',['olanzapine','clozapine','chlorpromazine']),
 K(2,'prolactin',0,'A 28-year-old woman on risperidone has missed three periods and has breast discharge.','quetiapine',['paliperidone','haloperidol','amisulpride']),
 K(3,'eps',0,'A 22-year-old man had a painful neck spasm hours after his first dose of haloperidol.','olanzapine',['fluphenazine','trifluoperazine','thiothixene']),
 K(4,'eps',0,'A 70-year-old woman has Parkinson disease, and her family fears that any drug will make her stiffer.','quetiapine',['risperidone','haloperidol','flupenthixol']),
 K(5,'qtc',0,'The ECG of a 60-year-old woman shows a QTc at the upper limit of normal.','lurasidone',['ziprasidone','pimozide','thioridazine']),
 K(6,'ortho',0,'A 66-year-old man on two blood pressure drugs has fallen twice after getting out of bed.','haloperidol',['clozapine','chlorpromazine','iloperidone']),
 K(7,'ach',0,'A 63-year-old man has an enlarged prostate and trouble passing urine.','risperidone',['clozapine','chlorpromazine','thioridazine']),
 K(8,'sedation',0,'A 35-year-old jeepney driver starts work at 4 a.m. and worries about daytime sleepiness.','cariprazine',['olanzapine','clozapine','levomepromazine']),
 K(9,'ortho',1,'A 50-year-old woman fainted on standing, two days after her dose was raised.','iloperidone',['haloperidol','aripiprazole','amisulpride']),
 K(10,'eps',1,'A 19-year-old man has a stiff neck and his eyes are fixed upwards, one day after starting treatment.','haloperidol',['olanzapine','quetiapine','clozapine']),
 K(11,'sedation',1,'A 40-year-old woman sleeps 14 hours a day since her antipsychotic was changed.','chlorpromazine',['aripiprazole','amisulpride','paliperidone']),
 K(12,'weight',1,'A 25-year-old man has gained 8 kg in the 3 months since he started treatment.','olanzapine',['lurasidone','ziprasidone','haloperidol'])]});

/* 5. Mnemonics: kind "app" = written for PsychDrugs, "published" = a classic with a named, linkable source. Never from a textbook. */
const mnemonics=draft({items:[
 {id:'ap-mn-1',kind:'app',title:'Clozapine: the five boxed warnings',phrase:'So Many Needles, One Drug',letters:[['S','Seizures'],['M','Myocarditis and cardiomyopathy'],['N','Neutropenia, severe'],['O','Orthostatic hypotension, bradycardia, syncope'],['D','Dementia-related psychosis: higher mortality']],from:['clozapine']},
 {id:'ap-mn-2',kind:'app',title:'The three partial agonists',phrase:'A, B, C',letters:[['A','Aripiprazole'],['B','Brexpiprazole'],['C','Cariprazine']],from:['aripiprazole','brexpiprazole','cariprazine']},
 {id:'ap-mn-3',kind:'app',title:'The four rated high for QTc',phrase:'The Pulse Drops to Zero',letters:[['T','Thioridazine'],['P','Pimozide'],['D','Droperidol'],['Z','Ziprasidone']],from:['thioridazine','pimozide','droperidol','ziprasidone']},
 {id:'ap-mn-4',kind:'app',title:'Four to remember for high prolactin',phrase:'HARP',letters:[['H','Haloperidol'],['A','Amisulpride'],['R','Risperidone'],['P','Paliperidone']],note:'Not the full list. Several other first-generation drugs are rated high too.',from:['haloperidol','amisulpride','risperidone','paliperidone']},
 {id:'ap-mn-5',kind:'app',title:'Levels rise when smoking stops',phrase:'Cigarettes Out',letters:[['C','Clozapine'],['O','Olanzapine']],from:['clozapine','olanzapine']},
 {id:'ap-mn-6',kind:'app',title:'Take with food',phrase:'Lunch, then Zzz',letters:[['L','Lurasidone: at least 350 calories'],['Z','Ziprasidone: food raises absorption up to two-fold']],from:['lurasidone','ziprasidone']},
 {id:'ap-mn-7',kind:'published',title:'Neuroleptic malignant syndrome',phrase:'FEVER',letters:[['F','Fever'],['E','Encephalopathy'],['V','Vital signs unstable'],['E','Enzymes raised (CPK)'],['R','Rigidity']],note:'Fever can come late. Do not wait for it if the rest fits.',sources:[{label:'Identify neuroleptic malignant syndrome with FEVER. Current Psychiatry, July 2005',url:'https://mdedge.com/psychiatry/article/60368/identify-neuroleptic-malignant-syndrome-fever'},{label:'UMEM Educational Pearls: Neuroleptic Malignant Syndrome (University of Maryland)',url:'https://umem.org/educational_pearls/932'}]}]});
const H4=Object.keys(BY).filter(i=>BY[i].profile.qtc==='H').sort().join();if(H4!=='droperidol,pimozide,thioridazine,ziprasidone')err.push('QTc four changed: '+H4);
['haloperidol','amisulpride','risperidone','paliperidone'].forEach(i=>{if(BY[i].profile.prolactin!=='H')err.push('HARP '+i);});
mnemonics.items.forEach(m=>{const caps=m.phrase.replace(/,/g,'').split(' ').filter(w=>/^[A-Z]/.test(w));const init=caps.length===1?caps[0]:caps.map(w=>w[0]).join('');if(init!==m.letters.map(l=>l[0]).join(''))err.push('letters '+m.id+' '+init);m.letters.forEach(l=>{if(l[1][0]!==l[0])err.push('letter '+m.id+' '+l);});});

const parts={monitoring,interactions,special,cases,mnemonics},ids={};
C.questions.concat(...Object.values(L.effects).map(e=>e.questions)).forEach(q=>ids[q.id]=1);
Object.values(parts).forEach(p=>{(p.questions||[]).forEach(q=>{if(ids[q.id])err.push('dup '+q.id);ids[q.id]=1;if(q.options.length!==4||new Set(q.options.map(o=>o.t)).size!==4)err.push('options '+q.id);});
 JSON.stringify(p,(k,v)=>{if(k==='from')v.forEach(i=>{if(!BY[i])err.push('from '+i);});return v;});});
if(/kaplan|sadock|stahl|—/i.test(JSON.stringify(parts)))err.push('banned text');
Object.keys(parts).forEach(k=>{if(C[k]&&C[k].status==='reviewed'&&!process.argv.includes('--force'))err.push(k+' is reviewed; use --force');});
if(err.length){console.error(err.join('\n'));process.exit(1);}
Object.assign(C,parts);
const f=path.join(root,'data/learn.js'),head=fs.readFileSync(f,'utf8').split('window.PD_LEARN')[0];
fs.writeFileSync(f,head+'window.PD_LEARN = '+JSON.stringify(L,null,1)+';\n');console.log('ok',Object.keys(parts).join(', '));
