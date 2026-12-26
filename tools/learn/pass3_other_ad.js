// Learn pass 3 content: the other antidepressants (atypical, rapid-acting, newer and augmenting), one lesson inside the antidepressants class.
// Run from PsychDrugs/: node ../pd-dev/tools/learn/pass3_other_ad.js [--live] [--force [--keep]]
//   --live: a lesson not yet in data/learn.js is written as reviewed, dated today (Manila)   (--keep: keep the statuses and dates found, for corrections Isay approved)
// Writes classes['other-ad'] into data/learn.js (draft unless --live). Every line comes from the reviewed entries named in `from`
// (receptor rows: the entries, with the reviewed Library sources). Refuses to overwrite a lesson or part marked reviewed unless --force.
const fs=require('fs'),path=require('path');global.window={};const root=process.cwd();
['drugs','learn','library','library-more'].forEach(f=>require(path.join(root,'data',f+'.js')));
const D=window.PD,L=window.PD_LEARN,LIB=window.PD_LIB,ID='other-ad',GROUPS=['atypical','rapid','newad','augment'],TP='Other antidepressants',BY={},err=[];
D.drugs.forEach(d=>{if(d.cls==='antidepressants'&&GROUPS.includes(d.group)&&d.status==='reviewed'&&!d.historical&&!d.kind)BY[d.id]=d;});
const ALL=Object.keys(BY),DXB='dextromethorphan-bupropion';
const src=ids=>ids.map(i=>{if(!BY[i]){err.push('source '+i);return null;}const s=BY[i].sources[0];return{label:s.label,url:s.url};}).filter(Boolean);
const lib=k=>{const s=LIB.src[k]||window.PD_LIB2.src[k];if(!s){err.push('lib '+k);return{};}return{label:s[0],url:s[1]};};
const draft=o=>Object.assign({status:'draft',reviewed:null},o);
// w: [[wrong option, why not]...]; the right answer moves by a fixed rotation; options that are drug names get their id
const nameId={};ALL.forEach(i=>nameId[BY[i].name]=i);
const opt=t=>nameId[t]?{t,drug:nameId[t]}:{t};
function Q(id,pool,topic,stem,right,w,why,from,x){
  const n=(+id.match(/\d+$/)[0])%4,o=w.map(a=>opt(a[0])),wn=w.map(a=>a[1]||'');o.splice(n,0,opt(right));wn.splice(n,0,'');
  if(w.length!==3)err.push(id+' options');
  return Object.assign({id,pool,topic:topic+': '+TP,kind:'fact',stem,options:o,answer:n,why,whyNot:wn,from},x||{});
}

const SUI=['bupropion','mirtazapine','trazodone','nefazodone',DXB,'gepirone','esketamine'],NOBOX=['ketamine','mianserin','reboxetine','tianeptine'];

const boxed={shared:'**No single box covers this group.** The commonest one, **suicidal thoughts and behaviour in young people**, is on 7 of the 14: bupropion, mirtazapine, trazodone, nefazodone, dextromethorphan\u2013bupropion, gepirone and esketamine. Some without that box still list suicidal thoughts and behaviour on their pages, so watch mood with all antidepressant use.',
 exceptions:[{drugs:['nefazodone'],text:'Also boxed for **life-threatening liver failure**.'},
  {drugs:['esketamine'],text:'Also boxed for **sedation, dissociation and respiratory depression** after each dose, and for **abuse and misuse**. Given only through a **restricted programme (REMS)**.'},
  {drugs:['zuranolone'],text:'Boxed for **impaired driving**: no driving or hazardous tasks for at least 12 hours after each dose.'},
  {drugs:['liothyronine','levothyroxine'],text:'Boxed: **not for obesity or weight loss**. Larger doses can cause serious or life-threatening toxicity.'}],
 none:NOBOX,sources:src(ALL)};

const M=(n,title,text,drugs)=>({id:'oa-mk-'+String(n).padStart(2,'0'),title,text,drugs,sources:src(drugs)});
const mustKnow=[
 M(1,'Who carries which box','Seven carry the {{suicidality}} box. Others are different: nefazodone adds {{liver failure}}, zuranolone is boxed for {{impaired driving}}, and the thyroid hormones are boxed against use for {{weight loss}}. Ketamine, mianserin, reboxetine and tianeptine have {{no boxed warning}}.',ALL.slice()),
 M(2,'Bupropion and seizures','Seizure risk with bupropion is related to {{dose}}. US ceilings: SR {{400 mg}} a day, no more than 200 mg in one dose. XL {{300 mg}} once daily. It is contraindicated with a seizure disorder, or current or past {{bulimia or anorexia}}. Also with abrupt stopping of alcohol, {{benzodiazepines}}, barbiturates or antiepileptics, and within {{14 days}} of an MAOI. The combination with dextromethorphan carries these contraindications too.',['bupropion',DXB]),
 M(3,'Bupropion blocks CYP2D6','Bupropion strongly inhibits {{CYP2D6}}: desipramine exposure rises about {{5 times}}. In the combination tablet this raises {{dextromethorphan}} levels. With a strong CYP2D6 inhibitor or in a poor metaboliser, the combination is taken only {{once a day}}.',['bupropion',DXB]),
 M(4,'Mirtazapine and mianserin','Both are rated high for sedation. Mirtazapine also increases {{appetite and weight}} and has little sexual dysfunction. Rare {{agranulocytosis}} occurs with it. Mianserin, not sold in the US, can suppress the {{bone marrow}}: the UK asks for a blood count every {{4 weeks}} for the first 3 months.',['mirtazapine','mianserin']),
 M(5,'Trazodone','Trazodone causes {{priapism}}: a man with an erection over {{4 hours}} should stop it and seek care. It is rated high for {{sedation}} and for blood pressure drops on standing, and can prolong {{QT}}. Its US label covers major depression only. A US sleep guideline gives a weak recommendation {{against}} it for insomnia.',['trazodone']),
 M(6,'Nefazodone','The liver box: about 1 death or transplant per {{250,000 to 300,000}} patient-years. Do not start with active liver disease or raised baseline transaminases. Stop if AST or ALT reaches {{3 times}} the upper limit, and do not restart. It inhibits {{CYP3A4}}, so simvastatin levels rise about {{20 times}}.',['nefazodone']),
 M(7,'Reboxetine and tianeptine','{{Reboxetine}} is a selective noradrenaline reuptake inhibitor whose efficacy is disputed. {{Tianeptine}} also acts on {{mu-opioid}} receptors, so high doses cause opioid-like dependence. The French maximum is {{37.5 mg}} a day, lower in some patients. The FDA warns against any tianeptine product sold in shops or online.',['reboxetine','tianeptine']),
 M(8,'Ketamine and esketamine','Ketamine is approved for {{anaesthesia}} only, so its use in depression is {{off-label}}. Esketamine nasal spray is approved in adults for treatment-resistant depression and, with an oral antidepressant, for depression with acute suicidal thoughts. After each esketamine dose, watch for at least {{2 hours}}, and no driving until the {{next day}} after restful sleep. Esketamine is {{contraindicated}} with aneurysmal vascular disease, arteriovenous malformation or past intracerebral haemorrhage. Ketamine is contraindicated if a significant rise in blood pressure would be a serious hazard.',['ketamine','esketamine']),
 M(9,'Gepirone and zuranolone','Gepirone needs an {{ECG}}: do not start if QTc is above {{450 msec}}. Zuranolone is a {{14-day}} course for {{postpartum}} depression, taken in the evening with fatty food. No driving for at least {{12 hours}} after each dose.',['gepirone','zuranolone']),
 M(10,'Thyroid hormones as add-ons','For augmenting an antidepressant, CANMAT keeps {{liothyronine (T3)}} second-line, off-label. Levothyroxine is not a standard augmenter in major depression: its main psychiatric use is treating {{hypothyroidism}}, including that caused by {{lithium}}. Both are contraindicated with uncorrected {{adrenal insufficiency}}.',['liothyronine','levothyroxine'])];

const mk=n=>'oa-mk-'+String(n).padStart(2,'0');
const questions=[
 Q('oa-q-01','pre','Boxed warnings','Which of these is boxed for life-threatening liver failure?','Nefazodone',[['Mirtazapine','Boxed for suicidality only.'],['Trazodone','Boxed for suicidality only.'],['Reboxetine','No boxed warning.']],'Nefazodone is boxed for liver failure and for suicidality.',['nefazodone','mirtazapine','trazodone','reboxetine'],{mk:mk(1)}),
 Q('oa-q-02','pre','Contraindications','Which history rules out bupropion?','Past bulimia',[['Past migraine','Not a listed contraindication.'],['Past asthma','Not a listed contraindication.'],['Past shingles','Not a listed contraindication.']],'Current or past bulimia or anorexia nervosa is a contraindication.',['bupropion'],{mk:mk(2)}),
 Q('oa-q-03','pre','CYP interactions','Which of these four is rated highest for CYP interactions?','Bupropion',[['Tianeptine','Rated low.'],['Esketamine','Rated low.'],['Mianserin','Rated low.']],'Bupropion and its main metabolite strongly inhibit CYP2D6.',['bupropion','tianeptine','esketamine','mianserin'],{mk:mk(3),cmp:'interact'}),
 Q('oa-q-04','pre','Priapism','A man on trazodone has had an erection for 5 hours. What should he do?','Stop it and seek care',[['Take the next dose early','This adds more of the cause.'],['Wait until the next visit','Over 4 hours needs care now.'],['Halve the dose and wait','Waiting is not safe.']],'An erection over 4 hours means stopping the drug and seeking care.',['trazodone'],{mk:mk(5),kind:'case'}),
 Q('oa-q-05','pre','Esketamine','Which of these is given only through a restricted safety programme?','Esketamine',[['Zuranolone','Boxed for driving, with no programme listed.'],['Gepirone ER','Needs ECG checks, with no programme listed.'],['Mirtazapine','No programme listed.']],'Spravato is available only through its REMS programme.',['esketamine','zuranolone','gepirone','mirtazapine'],{mk:mk(8)}),

 Q('oa-q-06','post','Boxed warnings','Zuranolone carries a boxed warning. What is it about?','Impaired driving',[['Liver failure','This is in the nefazodone box.'],['Weight loss misuse','This is in the thyroid hormone box.'],['Respiratory depression','This is in the esketamine box.']],'No driving or hazardous tasks for at least 12 hours after each dose.',['zuranolone','nefazodone','liothyronine','esketamine'],{mk:mk(1)}),
 Q('oa-q-07','post','Seizures','A woman drinks heavily and has just stopped suddenly. Which drug is contraindicated for her now?','Bupropion',[['Mirtazapine','Its entry lists no such contraindication.'],['Trazodone','Its entry lists no such contraindication.'],['Gepirone ER','Its entry lists no such contraindication.']],'Abrupt stopping of alcohol, benzodiazepines, barbiturates or antiepileptics rules bupropion out.',['bupropion','mirtazapine','trazodone','gepirone'],{mk:mk(2),kind:'case'}),
 Q('oa-q-08','post','CYP interactions','Bupropion is added for a man on desipramine. What happens to the desipramine exposure?','It rises about 5-fold',[['It falls about 5-fold','Bupropion blocks the enzyme, so levels rise.'],['It stays the same','Bupropion is a strong inhibitor.'],['It rises about 5 per cent','Far too small.']],'Bupropion and its main metabolite strongly inhibit CYP2D6.',['bupropion'],{mk:mk(3),kind:'case'}),
 Q('oa-q-09','post','Blood counts','Which drug has a UK schedule of blood counts every 4 weeks for the first 3 months?','Mianserin',[['Mirtazapine','A white cell count is checked when there are signs of infection.'],['Trazodone','No blood count schedule is listed.'],['Bupropion','No blood count schedule is listed.']],'Mianserin can suppress the bone marrow.',['mianserin','mirtazapine','trazodone','bupropion'],{mk:mk(4)}),
 Q('oa-q-10','post','Orthostasis','A woman faints on standing. Which of these antidepressants is rated high for this effect?','Trazodone',[['Mirtazapine','Rated low.'],['Nefazodone','Rated low.'],['Bupropion','Rated none or minimal.']],'Trazodone blocks alpha-1 receptors.',['trazodone','mirtazapine','nefazodone','bupropion'],{mk:mk(5),kind:'case',cmp:'ortho'}),
 Q('oa-q-11','post','Liver','On nefazodone, at what AST or ALT level is the drug stopped?','3 times the upper limit',[['Any rise above normal','The stopping line is 3 times.'],['10 times the upper limit','Far too late.'],['20 times the upper limit','Far too late.']],'It is not restarted after that.',['nefazodone'],{mk:mk(6)}),
 Q('oa-q-12','post','Tianeptine','A man has opioid-like withdrawal after using a shop-bought "mood" product. Which drug should be asked about?','Tianeptine',[['Reboxetine','It blocks noradrenaline reuptake, with no opioid action listed.'],['Mianserin','No opioid action is listed.'],['Gepirone ER','It acts on a serotonin receptor.']],'Tianeptine is a mu-opioid agonist. The FDA warns against shop and online products.',['tianeptine','reboxetine','mianserin','gepirone'],{mk:mk(7),kind:'case'}),
 Q('oa-q-13','post','Ketamine','Which statement about ketamine for depression is correct?','It is an off-label use',[['It is FDA approved','Ketamine is approved for anaesthesia only.'],['It uses induction doses','Anaesthetic doses must never be used for depression.'],['It is a nasal spray REMS','This describes esketamine.']],'The usual off-label dose is 0.5 mg/kg IV over 40 minutes.',['ketamine','esketamine'],{mk:mk(8)}),
 Q('oa-q-14','post','QT','A man has a QTc of 470 msec before treatment. Which drug must not be started?','Gepirone ER',[['Bupropion','Its entry asks for no ECG.'],['Zuranolone','No QT limit is listed.'],['Liothyronine (T3)','No QTc start limit is listed.']],'Gepirone is not started if QTc is above 450 msec.',['gepirone','bupropion','zuranolone','liothyronine'],{mk:mk(9),kind:'case'}),
 Q('oa-q-15','post','Augmentation','Which thyroid hormone does CANMAT keep second-line for augmenting an antidepressant?','Liothyronine (T3)',[['Levothyroxine (T4)','CANMAT names T3, not T4.'],['Both equally','Only T3 is named.'],['Neither one','T3 is second-line.']],'This use is off-label, and the trials are old and small.',['liothyronine','levothyroxine'],{mk:mk(10)}),

 Q('oa-q-16','retest','Boxed warnings','Which of these has no boxed warning listed?','Ketamine',[['Esketamine','Boxed for sedation, misuse and suicidality.'],['Zuranolone','Boxed for impaired driving.'],['Nefazodone','Boxed for liver failure and suicidality.']],'Ketamine has no boxed warning, though it has serious risks.',['ketamine','esketamine','zuranolone','nefazodone'],{mk:mk(1)}),
 Q('oa-q-17','retest','Seizures','What is the labelled single-dose ceiling for bupropion SR?','200 mg',[['100 mg','Below the ceiling.'],['300 mg','Above the ceiling.'],['450 mg','Above the ceiling.']],'SR goes up to 400 mg a day, never more than 200 mg in one dose, because seizure risk rises with dose.',['bupropion'],{mk:mk(2)}),
 Q('oa-q-18','retest','CYP interactions','A woman takes a strong CYP2D6 inhibitor. How is dextromethorphan\u2013bupropion dosed?','Once a day only',[['Twice a day as usual','The inhibitor raises dextromethorphan further.'],['Three times a day','Never more than 2 doses a day.'],['Every other week','No such schedule is listed.']],'The same applies to CYP2D6 poor metabolisers.',[DXB],{mk:mk(3),kind:'case'}),
 Q('oa-q-19','retest','Weight','Which profile fits mirtazapine best?','Sleepy, hungrier, few sexual effects',[['Alert, weight loss, seizure risk','This fits bupropion.'],['Alert, urine retention, not in US','This fits reboxetine.'],['Liver boxed, CYP3A4 interactions','This fits nefazodone.']],'H1 blockade explains the sedation and appetite gain.',['mirtazapine','bupropion','reboxetine','nefazodone'],{mk:mk(4)}),
 Q('oa-q-20','retest','Tianeptine','What is the French daily maximum for tianeptine?','37.5 mg',[['12.5 mg','This is one dose, taken 3 times a day.'],['75 mg','Twice the ceiling.'],['150 mg','Far above the ceiling.']],'The French information says never to exceed it.',['tianeptine'],{mk:mk(7)}),
 Q('oa-q-21','retest','Esketamine','When may a patient drive again after an esketamine session?','Next day, after restful sleep',[['As soon as the BP has fallen','Clinical stability with falling pressure allows discharge, not driving.'],['After the 2-hour observation','A driver must take them home.'],['After 12 hours, without sleep','Sleep is required; 12 hours is the zuranolone rule, not this one.']],'The patient needs a driver home.',['esketamine','zuranolone'],{mk:mk(8),kind:'case'}),
 Q('oa-q-22','retest','Zuranolone','A mother with postpartum depression starts zuranolone. How long is one course?','14 days',[['4 weeks','This is the first phase of esketamine for suicidal thoughts.'],['6 months','Longer use is not established.'],['1 year','Longer use is not established.']],'50 mg each evening with fat-containing food.',['zuranolone','esketamine'],{mk:mk(9),kind:'case'}),
 Q('oa-q-23','retest','Thyroid','A woman on lithium has become hypothyroid. Which drug is usually added?','Levothyroxine',[['Mirtazapine','It is not a thyroid hormone.'],['Nefazodone','It is not a thyroid hormone.'],['Reboxetine','It is not a thyroid hormone.']],'Levothyroxine is usually added, and lithium continued if it is working.',['levothyroxine','mirtazapine','nefazodone','reboxetine'],{mk:mk(10),kind:'case'})];

const receptors=[
 {target:'Histamine H1 receptors',effect:'Sleepiness and more appetite',dim:'sedation',note:'Mirtazapine, trazodone and mianserin block it. Other drugs here are sedating by other routes.',sources:[lib('apt')].concat(src(['mirtazapine','trazodone','mianserin']))},
 {target:'Alpha-1 receptors',effect:'Blood pressure drop on standing and priapism',dim:'ortho',note:'Trazodone most. Nefazodone can lower standing blood pressure and rarely causes priapism.',sources:[lib('traz'),lib('adt')].concat(src(['trazodone','nefazodone']))},
 {target:'Alpha-2 receptors',effect:'More noradrenaline and serotonin released',dim:null,note:'Mirtazapine. Mianserin also blocks presynaptic alpha-adrenoceptors and raises noradrenaline turnover.',sources:[lib('amine')].concat(src(['mirtazapine','mianserin']))},
 {target:'NMDA glutamate receptor',effect:'Rapid antidepressant action with dissociation',dim:null,note:'Ketamine and esketamine. Dextromethorphan also blocks it, but how the combination tablet works is unclear.',sources:[lib('glu')].concat(src(['ketamine','esketamine',DXB]))},
 {target:'Norepinephrine transporter (NET)',effect:'Changes in pulse and blood pressure',dim:null,note:'Reboxetine is selective for it. Bupropion blocks it weakly in the combination tablet.',sources:[lib('adt')].concat(src(['reboxetine',DXB]))},
 {target:'CYP2D6',effect:'Higher levels of desipramine and dextromethorphan',dim:null,note:'Bupropion blocks this enzyme strongly.',sources:src(['bupropion',DXB])},
 {target:'CYP3A4',effect:'Higher levels of simvastatin and triazolam',dim:null,note:'Nefazodone blocks this enzyme.',sources:src(['nefazodone'])}];

const monitoring=draft({tracks:[
 {id:'mood',label:'Mood',title:'Mood and suicide risk',steps:[
   {when:'Before starting',what:'Screen for **bipolar disorder**. Ask what was stopped and when, above all an **MAOI**'},
   {when:'First weeks',what:'**Suicidal thoughts and behaviour**, agitation, switch to mania'},
   {when:'After each dose change',what:'Suicidal thoughts again'},
   {when:'When stopping',what:'Taper mirtazapine and trazodone where possible, and tianeptine over 7 to 14 days'}],from:['bupropion','mirtazapine','trazodone','nefazodone',DXB,'gepirone','reboxetine','tianeptine']},
 {id:'seizure',label:'Bupropion',title:'Bupropion and the combination tablet',steps:[
   {when:'Before starting',what:'**Seizure risk**, eating disorder, abrupt stopping of alcohol, benzodiazepines, barbiturates or antiepileptics, MAOI use, other bupropion products'},
   {when:'Before and during',what:'**Blood pressure**'},
   {when:'Combination tablet',what:'Sodium in older people or with symptoms, falls, signs of misuse, digoxin level if on digoxin'},
   {when:'After a seizure',what:'Stop bupropion and **never restart**'}],from:['bupropion',DXB]},
 {id:'session',label:'Ketamine and esketamine',title:'Around each ketamine or esketamine dose',steps:[
   {when:'Before',what:'**Blood pressure**. For ketamine: written consent, and screen for psychosis and substance use'},
   {when:'Esketamine',what:'Blood pressure again at about 40 minutes. Observe at least **2 hours** with pulse oximetry'},
   {when:'Ketamine infusion',what:'Blood pressure, heart rate, oxygen and consciousness before, during and for at least **1 hour** after'},
   {when:'Repeated dosing',what:'**Bladder symptoms** and misuse. For ketamine also **liver tests** with ALP and GGT'}],
  note:'CANMAT advises not to start ketamine above 140/90 and to pause above 160/100. US FDA, 10 October 2023: compounded ketamine, oral products included, is unapproved, with no established safe psychiatric dose, and at-home use adds risk.',from:['ketamine','esketamine']},
 {id:'heart',label:'Heart',title:'Pulse, pressure and ECG',steps:[
   {when:'Gepirone',what:'**ECG** before starting, during titration and periodically. Correct electrolytes first'},
   {when:'Mianserin',what:'ECG with heart disease or other QT-prolonging drugs'},
   {when:'Trazodone',what:'Cardiac and QT risk, lying and standing blood pressure, and falls'},
   {when:'Nefazodone',what:'Standing blood pressure'},
   {when:'Reboxetine',what:'Pulse and blood pressure'}],from:['gepirone','mianserin','trazodone','nefazodone','reboxetine']},
 {id:'blood',label:'Blood tests',title:'Blood count, liver, sodium',steps:[
   {when:'Mianserin',what:'**Blood count every 4 weeks** for 3 months (UK). Stop and check at once for fever, sore throat, mouth ulcers or other infection'},
   {when:'Mirtazapine',what:'White cell count if there are signs of infection. Stop if fever or sore throat comes with a low count'},
   {when:'Nefazodone',what:'**Transaminases** before starting. Teach the signs of liver injury'},
   {when:'Sodium',what:'With symptoms on **mirtazapine**, or on tianeptine in older people. On **trazodone**, check in older, diuretic-treated or volume-depleted patients'},
   {when:'Reboxetine',what:'Potassium in older age, long-term use or with potassium-losing diuretics'}],
  note:'The mirtazapine label sets no routine ECG, liver or lipid schedule.',from:['mianserin','mirtazapine','nefazodone','tianeptine','trazodone','reboxetine']},
 {id:'thyroid',label:'Thyroid',title:'Thyroid hormones',steps:[
   {when:'Before starting',what:'**TSH** and thyroid levels. Rule out uncorrected **adrenal insufficiency**'},
   {when:'During treatment',what:'Pulse, rhythm and heart symptoms, above all in older or cardiac patients'},
   {when:'Levothyroxine dose change',what:'TSH 6 to 8 weeks later'},
   {when:'Long term',what:'Bone health. Glucose in diabetes'}],from:['liothyronine','levothyroxine']},
 {id:'safety',label:'Safety',title:'Driving, misuse and pregnancy',steps:[
   {when:'Zuranolone',what:'**No driving** until at least 12 hours after each dose. Pregnancy status and contraception'},
   {when:'Esketamine',what:'No driving until the next day after restful sleep'},
   {when:'Tianeptine',what:'**Misuse**: early refills, rising dose, several prescribers'},
   {when:'Before surgery',what:'Planned surgery: stop nefazodone as long beforehand as is feasible. Tianeptine: 24 to 48 hours before general anaesthesia'}],from:['zuranolone','esketamine','tianeptine','nefazodone']}],
 questions:[
 Q('oa-mon-01','part','Monitoring','How long is a patient observed after an esketamine dose, at the least?','2 hours',[['15 minutes'],['30 minutes'],['1 hour']],'Observation is with pulse oximetry, and discharge waits until stable.',['esketamine']),
 Q('oa-mon-02','part','Monitoring','Which test is checked before and during repeated ketamine dosing?','Liver tests',[['Lipid profile'],['Serum calcium'],['Uric acid']],'Repeated use can injure the liver and bile ducts.',['ketamine']),
 Q('oa-mon-03','part','Monitoring','A woman on mianserin has a fever and mouth ulcers. What is done at once?','Stop and check a blood count',[['Raise the dose and recheck'],['Wait for the next 4-week test'],['Order a lipid profile']],'Mianserin can suppress the bone marrow.',['mianserin'],{kind:'case'}),
 Q('oa-mon-04','part','Monitoring','Which drug needs an ECG before starting and during titration?','Gepirone ER',[['Bupropion'],['Zuranolone'],['Mirtazapine']],'Gepirone can prolong QT.',['gepirone','bupropion','zuranolone','mirtazapine']),
 Q('oa-mon-05','part','Monitoring','Which check is advised before and during bupropion treatment?','Blood pressure',[['Plasma drug level'],['Routine ECG'],['White cell count']],'It can raise blood pressure. No levels or routine ECG are required.',['bupropion']),
 Q('oa-mon-06','part','Monitoring','A man taking tianeptine keeps asking for early refills. What does this suggest?','Possible misuse',[['Low sodium'],['Thyroid excess'],['Serotonin syndrome']],'Early refills and a rising dose are warning signs.',['tianeptine'],{kind:'case'}),
 Q('oa-mon-07','part','Monitoring','An older woman on liothyronine has a new irregular pulse. What is the main concern?','Atrial fibrillation',[['Low blood count'],['Liver failure'],['Low blood sugar']],'It is the commonest arrhythmia with overtreatment.',['liothyronine'],{kind:'case'}),
 Q('oa-mon-08','part','Monitoring','Which drug needs contraception during treatment and for 1 week after?','Zuranolone',[['Reboxetine'],['Trazodone'],['Nefazodone']],'It may cause fetal harm.',['zuranolone'])]});

const interactions=draft({lead:'The pairs worth knowing by heart. Every drug page has the full list.',pairs:[
 {a:'Bupropion or dextromethorphan\u2013bupropion',b:'an MAOI',text:'**Contraindicated.** Leave at least 14 days in either direction. Do not start with linezolid or IV methylene blue.',dir:'no',from:['bupropion',DXB]},
 {a:'Mirtazapine, trazodone or gepirone',b:'an MAOI',text:'**Contraindicated**, linezolid and IV methylene blue included, with a 14-day gap.',dir:'no',from:['mirtazapine','trazodone','gepirone']},
 {a:'Nefazodone',b:'an MAOI',text:'Wait **14 days** after an MAOI, and at least **7 days** after nefazodone before an MAOI.',dir:'no',from:['nefazodone']},
 {a:'Reboxetine, mianserin or tianeptine',b:'an MAOI',text:'**Do not combine.** After an MAOI wait 2 weeks before any of the three. Before an MAOI: mianserin 1 to 2 weeks (moclobemide 1 week), tianeptine 24 hours (France). Our entry gives no figure for the gap before an MAOI after reboxetine. That does not mean none is needed: check before starting the MAOI.',dir:'no',from:['reboxetine','mianserin','tianeptine']},
 {a:'Bupropion',b:'CYP2D6 substrates such as desipramine or metoprolol',text:'Their levels rise, desipramine about 5-fold. Lower doses may be needed.',dir:'up',from:['bupropion']},
 {a:'Nefazodone',b:'triazolam, alprazolam or simvastatin',text:'CYP3A4 block. **Triazolam**: avoid in most patients, including older people; if used, cut the starting dose by 75%. **Alprazolam**: cut the starting dose by 50%. Simvastatin rises about 20-fold.',dir:'up',from:['nefazodone']},
 {a:'Nefazodone',b:'carbamazepine or pimozide',text:'**Contraindicated.**',dir:'no',from:['nefazodone']},
 {a:'Gepirone',b:'strong CYP3A4 inhibitors',text:'**Contraindicated**: exposure about 5-fold. With a moderate inhibitor, halve the dose.',dir:'no',from:['gepirone']},
 {a:'Gepirone or zuranolone',b:'CYP3A4 inducers',text:'**Gepirone**: avoid strong inducers, which cut exposure sharply. **Zuranolone**: avoid CYP3A4 inducers.',dir:'down',from:['gepirone','zuranolone']},
 {a:'Trazodone or mirtazapine',b:'carbamazepine',text:'Levels fall (trazodone by 76%, mirtazapine by about 60%). A higher dose may be needed.',dir:'down',from:['trazodone','mirtazapine']},
 {a:'Zuranolone',b:'alcohol, benzodiazepines, opioids or tricyclics',text:'Additive CNS depression. Consider a lower dose if unavoidable.',dir:'risk',from:['zuranolone']},
 {a:'Zuranolone',b:'strong CYP3A4 inhibitors',text:'Use **30 mg**. Moderate inhibitors: no change.',dir:'up',from:['zuranolone']},
 {a:'Esketamine',b:'benzodiazepines, opioids or alcohol',text:'Additive sedation.',dir:'risk',from:['esketamine']},
 {a:'Esketamine',b:'MAOIs or psychostimulants',text:'Blood pressure may rise.',dir:'risk',from:['esketamine']},
 {a:'Bupropion or dextromethorphan\u2013bupropion',b:'other drugs that lower the seizure threshold',text:'More seizure risk: use caution.',dir:'risk',from:['bupropion',DXB]},
 {a:'Ketamine',b:'benzodiazepines, opioids or alcohol',text:'**Deep sedation**, respiratory depression, coma and death are possible.',dir:'risk',from:['ketamine']},
 {a:'Ketamine',b:'thyroid hormones',text:'Marked rise in blood pressure and heart rate can occur.',dir:'risk',from:['liothyronine','levothyroxine']},
 {a:'Liothyronine or levothyroxine',b:'tricyclics',text:'Effects of both may rise, with a risk of arrhythmia.',dir:'up',from:['liothyronine','levothyroxine']},
 {a:'Mirtazapine, trazodone, gepirone or dextromethorphan\u2013bupropion',b:'other serotonergic drugs',text:'Risk of serotonin syndrome: use care and monitor.',dir:'risk',from:['mirtazapine','trazodone','gepirone',DXB]},
 {a:'Reboxetine',b:'azole antifungals, macrolides or fluvoxamine',text:'**Do not combine**: reboxetine levels rise.',dir:'no',from:['reboxetine']},
 {a:'Levothyroxine',b:'iron, calcium or antacids',text:'Absorption falls. Keep at least 4 hours apart.',dir:'down',from:['levothyroxine']}],
 questions:[
 Q('oa-ix-01','part','Interactions','A man on nefazodone is prescribed simvastatin. What is the risk?','Muscle injury',[['Low blood sugar'],['Low sodium'],['Urine retention']],'Nefazodone blocks CYP3A4, and simvastatin rises about 20-fold.',['nefazodone'],{kind:'case'}),
 Q('oa-ix-02','part','Interactions','Which drug is contraindicated with a strong CYP3A4 inhibitor?','Gepirone ER',[['Zuranolone'],['Trazodone'],['Mirtazapine']],'With the other three the advice is a lower dose or care, not a ban.',['gepirone','zuranolone','trazodone','mirtazapine']),
 Q('oa-ix-03','part','Interactions','What does carbamazepine do to trazodone levels?','Lowers them',[['Raises them'],['Leaves them unchanged'],['Doubles them']],'Levels fell by 76%.',['trazodone']),
 Q('oa-ix-04','part','Interactions','Which of these is taken at least 4 hours apart from iron?','Levothyroxine',[['Reboxetine'],['Zuranolone'],['Trazodone']],'Iron, calcium and antacids reduce its absorption.',['levothyroxine']),
 Q('oa-ix-05','part','Interactions','A woman on reboxetine needs erythromycin. What is the concern?','Reboxetine levels rise',[['Reboxetine stops working'],['Erythromycin stops working'],['Thyroid levels fall']],'Reboxetine is cleared by CYP3A4, so macrolides are not combined with it.',['reboxetine'],{kind:'case'}),
 Q('oa-ix-06','part','Interactions','Which drug\u2019s starting dose is halved when given with nefazodone?','Alprazolam',[['Digoxin'],['Lovastatin'],['Ciclosporin']],'Nefazodone raises alprazolam levels.',['nefazodone']),
 Q('oa-ix-07','part','Interactions','A man on zuranolone drinks alcohol in the evening. What is the main risk?','More CNS depression',[['Higher blood pressure'],['Serotonin syndrome'],['Seizure from withdrawal']],'Sedatives add to its drowsiness.',['zuranolone'],{kind:'case'}),
 Q('oa-ix-08','part','Interactions','Which wrong urine drug screen result can bupropion cause?','False-positive amphetamine',[['False-positive opioid'],['False-positive cannabis'],['False-negative cocaine']],'Both bupropion products can cause it.',['bupropion',DXB])]});

const special=draft({cols:[
 {id:'kidney',label:'Kidney',cats:[
  ['Lower dose',{bupropion:'Consider a lower or less frequent dose if GFR is under 90',[DXB]:'Moderate: once a day. Severe: not recommended',gepirone:'CrCl below 50: max 36.3 mg',mirtazapine:'May be needed in moderate to severe disease; no cut-offs given',reboxetine:'Start 2 mg twice a day',tianeptine:'CrCl below 19: max 25 mg a day',zuranolone:'eGFR under 60: 30 mg'}],
  ['Caution, no dose figure',{trazodone:'Not studied',mianserin:'Normal precautions and monitoring'}],
  ['No change in levels',{nefazodone:'Creatinine clearance 7 to 60'}],
  ['No guidance given',{esketamine:'No data in dialysis',ketamine:'',levothyroxine:'',liothyronine:'Cleared mainly by the kidneys'}]]},
 {id:'liver',label:'Liver',cats:[
  ['Contraindicated or not to be started',{gepirone:'Severe disease. Moderate: max 36.3 mg',mianserin:'Severe disease. Caution in milder disease',nefazodone:'Active liver disease or raised transaminases'}],
  ['Not recommended in severe impairment',{[DXB]:'No change if mild or moderate',esketamine:'Moderate impairment raises exposure'}],
  ['Lower dose',{bupropion:'Moderate to severe: sharply reduced. UK Zyban: contraindicated in severe cirrhosis',reboxetine:'Start 2 mg twice a day',tianeptine:'Child-Pugh C: max 25 mg a day',zuranolone:'Severe: 30 mg'}],
  ['Caution, no dose figure',{trazodone:'Not studied'}],
  ['No dosing guidance',{ketamine:'Repeated use can injure the liver and bile ducts',levothyroxine:'',liothyronine:'',mirtazapine:'In a single-dose study, clearance was about 30% lower'}]]},
 {id:'older',label:'Older adults',shared:'The rows are about dose. Watch also for **low sodium** and falls where an entry says so.',cats:[
  ['Lower dose given in the entry',{bupropion:'UK Zyban for smoking only: 150 mg a day. In trials of other forms, no overall difference',esketamine:'UK label: start 28 mg from 65',gepirone:'Start 18.2 mg, max 36.3 mg',liothyronine:'Start 5 mcg',mianserin:'Start at no more than 30 mg a day. UK: over 65, use only if other antidepressants have not worked, or with glaucoma or an enlarged prostate',nefazodone:'Start 50 mg twice a day'}],
  ['Lower dose, no figure',{ketamine:'Low end of the range',levothyroxine:'Start low: atrial fibrillation and angina risk',mirtazapine:'Start low. Low sodium and oversedation'}],
  ['Not recommended',{reboxetine:'Exposure is much higher'}],
  ['No change for age alone',{tianeptine:'France: frail and under 55 kg, max 25 mg a day. Singapore: max 25 mg a day over 70'}],
  ['Caution, or little data',{[DXB]:'No overall difference. Watch sodium',trazodone:'Limited experience. Low sodium',zuranolone:'No experience'}]]},
 {id:'children',label:'Under 18',shared:'Except for zuranolone (US: postpartum depression from age 15, since November 2026), none of these has an established antidepressant use under 18. Seven carry the boxed warning on suicidal thoughts in young people.',sources:[{label:'FDA approval letter, 13 November 2026: zuranolone from age 15',url:'https://www.accessdata.fda.gov/drugsatfda_docs/appletter/2026/217369Orig1s004ltr.pdf'}],cats:[
  ['Approved from age 15 (US)',{zuranolone:'Postpartum depression only, since November 2026'}],
  ['Labelled for thyroid disease, not for mood',{levothyroxine:'Weight-based doses by age',liothyronine:'Dose by age and weight'}],
  ['Contraindicated or should not be used',{mianserin:'Under 18',reboxetine:'Under 18',tianeptine:'Contraindicated under 15; not recommended 15 to 17'}],
  ['Not approved or not established',{bupropion:'',[DXB]:'',esketamine:'',gepirone:'Trials at 7 to 17 did not show efficacy',ketamine:'Not established under 16',mirtazapine:'',nefazodone:'',trazodone:''}]]},
 {id:'pregnancy',label:'Pregnancy',shared:'The rows show pregnancy only. Breastfeeding: contraindicated with mianserin (UK); not with dextromethorphan\u2013bupropion or for 5 days after; not recommended with esketamine; discouraged with tianeptine; ketamine\u2019s label limits it to anaesthesia.',cats:[
  ['Not recommended, or may harm the fetus',{[DXB]:'Stop if pregnancy occurs',esketamine:'May cause fetal harm',zuranolone:'Contraception during and for 1 week after'}],
  ['Avoid, or only if benefit outweighs risk',{gepirone:'Third trimester: possible newborn lung pressure problem',ketamine:'CANMAT: relative contraindication for depression',mianserin:'Avoid without compelling reasons',nefazodone:'No adequate studies',reboxetine:'Limited data',tianeptine:'Avoid: limited human data'}],
  ['Human data, no clear overall signal',{bupropion:'Heart defect findings are inconsistent',trazodone:'No link to major defects, though data have limits'}],
  ['Mainly animal data',{mirtazapine:'No malformations in animals; pregnancy loss in rats at high doses'}],
  ['Treatment continues, needs may rise',{levothyroxine:'Check TSH and free T4 at confirmation and each trimester',liothyronine:'Check TSH each trimester'}]]}]});
special.cols.forEach(c=>{const seen={};c.cats=c.cats.map(([label,drugs])=>{Object.keys(drugs).forEach(id=>{if(!BY[id])err.push('special '+c.id+' unknown '+id);if(seen[id])err.push('special '+c.id+' twice '+id);seen[id]=1;});return{label,drugs};});ALL.forEach(id=>{if(!seen[id])err.push('special '+c.id+' missing '+id);});});

const LV={N:0,L:1,M:2,H:3},LN={N:'none or minimal',L:'low',M:'moderate',H:'high'},DL={qtc:'QTc and heart conduction',ach:'anticholinergic effects',sexual:'sexual side effects',sedation:'sedation',weight:'weight gain',ortho:'blood pressure drops on standing',interact:'CYP interactions'};
const K=(n,dim,most,stem,right,wrong)=>{const id='oa-case-'+String(n).padStart(2,'0'),pos=(n*3)%4,o=wrong.slice();o.splice(pos,0,right);const l=x=>LV[BY[x].profile[dim]];
  wrong.forEach(w=>{if((most?l(right)-l(w):l(w)-l(right))<2)err.push(id+' gap '+w);});
  return{id,pool:'part',topic:'Profiles: '+TP,kind:'case',stem:stem+' Looking only at '+DL[dim]+', which of these four is rated '+(most?'highest':'lowest')+'?',options:o.map(x=>({t:BY[x].name,drug:x})),answer:pos,
   why:'**'+BY[right].name+'** is rated '+LN[BY[right].profile[dim]]+' for '+DL[dim]+'.',whyNot:o.map(x=>x===right?'':'Rated '+LN[BY[x].profile[dim]]+'.'),cmp:dim,from:o};};
const plus=(q,t)=>{q.why+=' '+t;return q;};
const cases=draft({note:'A study question about drug profiles. It is not a treatment recommendation.',questions:[
 plus(K(1,'sedation',0,'A 45-year-old crane operator cannot afford to be drowsy at work.','bupropion',['mirtazapine','trazodone','mianserin']),'Its seizure risk and contraindications still need checking.'),
 K(2,'weight',1,'A 29-year-old woman asks which option is most likely to add weight.','mirtazapine',['bupropion','nefazodone','reboxetine']),
 K(3,'sexual',1,'A 36-year-old man asks which option is most likely to affect his sex life.','reboxetine',['bupropion','gepirone','tianeptine']),
 K(4,'ach',1,'A 70-year-old man has an enlarged prostate.','reboxetine',['gepirone','esketamine','zuranolone']),
 K(5,'ortho',1,'A 74-year-old woman has fallen twice after getting up from a chair.','trazodone',['bupropion','tianeptine','zuranolone']),
 plus(K(6,'qtc',0,'A 50-year-old woman has a borderline QTc on her last ECG.','bupropion',['gepirone','trazodone','mianserin']),'A low rating does not remove the need to check her other medicines.'),
 plus(K(7,'interact',0,'A 66-year-old man takes many medicines.','tianeptine',['bupropion',DXB,'nefazodone']),'It is not cleared by CYP450, but it has opioid action and must not be combined with irreversible MAOIs.'),
 K(8,'interact',1,'A team is checking which drug is most likely to clash with other medicines through liver enzymes.','nefazodone',['ketamine','tianeptine','liothyronine'])]});

const mnemonics=draft({items:[
 {id:'oa-mn-1',kind:'app',title:'Boxes beyond the usual suicidality one',phrase:'Never Eat Zebra Tails',letters:[['N','Nefazodone: liver failure'],['E','Esketamine: sedation, dissociation, breathing, misuse, restricted programme'],['Z','Zuranolone: driving'],['T','Thyroid hormones: not for weight loss']],from:['nefazodone','esketamine','zuranolone','liothyronine','levothyroxine']},
 {id:'oa-mn-2',kind:'app',title:'Who must not take bupropion',phrase:'Some Eels Wriggle Madly',letters:[['S','Seizure disorder'],['E','Eating disorder: bulimia or anorexia, now or past'],['W','Withdrawal: abrupt stop of alcohol, benzodiazepines, barbiturates or antiepileptics'],['M','MAOI within 14 days']],note:'Also no second bupropion product.',from:['bupropion',DXB]},
 {id:'oa-mn-3',kind:'app',title:'Trazodone: four things to watch',phrase:'Sleepy Puppies Often Quiver',letters:[['S','Sleepiness'],['P','Priapism'],['O','Orthostatic drop in blood pressure'],['Q','QT prolongation']],from:['trazodone']},
 {id:'oa-mn-4',kind:'app',title:'The six rated high for sedation',phrase:'Koalas Enjoy Zoning Till Midday Mostly',letters:[['K','Ketamine'],['E','Esketamine'],['Z','Zuranolone'],['T','Trazodone'],['M','Mirtazapine'],['M','Mianserin']],from:['ketamine','esketamine','zuranolone','trazodone','mirtazapine','mianserin']},
 {id:'oa-mn-5',kind:'app',title:'An esketamine session',phrase:'BOND',letters:[['B','Blood pressure before, and at about 40 minutes'],['O','Observe at least 2 hours'],['N','No driving until the next day after sleep'],['D','Designated certified setting (REMS)']],from:['esketamine']}]});
mnemonics.items.forEach(m=>{const caps=m.phrase.split(' ').filter(w=>/^[A-Z]/.test(w)),init=caps.length===1?caps[0]:caps.map(w=>w[0]).join('');if(init!==m.letters.map(l=>l[0]).join(''))err.push('letters '+m.id);m.letters.forEach(l=>{if(l[1][0]!==l[0])err.push('letter '+m.id+' '+l);});});

// checks of the facts that are read off the entries
const high=ALL.filter(i=>BY[i].profile.sedation==='H').sort().join();if(high!==mnemonics.items[3].from.slice().sort().join())err.push('high sedation: '+high);
const sui=ALL.filter(i=>(BY[i].boxed||[]).some(b=>/suicid/i.test(b))).sort().join(),nobox=ALL.filter(i=>!(BY[i].boxed||[]).length).sort().join();
if(sui!==SUI.slice().sort().join())err.push('suicidality box: '+sui);if(nobox!==NOBOX.slice().sort().join())err.push('no box: '+nobox);
ALL.forEach(i=>{if((BY[i].boxed||[]).length&&!SUI.includes(i)&&!boxed.exceptions.some(x=>x.drugs.includes(i)))err.push('box not covered '+i);});
if(ALL.length!==14)err.push('drugs '+ALL.length);

const lesson=draft({cls:'antidepressants',groups:GROUPS,label:TP,drillAlso:['ssri','snri','tca','maoi'],boxed,mustKnow,
 tags:[{label:'Contains bupropion',drugs:['bupropion',DXB]},{label:'Also used to stop smoking',drugs:['bupropion']},{label:'Not sold or approved in the US',drugs:['mianserin','reboxetine','tianeptine']},{label:'Depression use is off-label',drugs:['ketamine']},{label:'Restricted programme (REMS)',drugs:['esketamine']},{label:'For postpartum depression',drugs:['zuranolone']},{label:'Augmentation is off-label',drugs:['liothyronine']}],
 familyRule:'These drugs share **no single mechanism** and no single warning. Learn each by what sets it apart: its boxed warning, if any, its main danger and its interactions.',
 receptors,questions,monitoring,interactions,special,cases,mnemonics});

// checks
const ids={};Object.keys(L.classes).filter(k=>k!==ID).map(k=>L.classes[k]).concat(Object.values(L.effects)).forEach(c=>{(c.questions||[]).concat(...['monitoring','interactions','cases'].map(k=>(c[k]||{}).questions||[])).forEach(q=>ids[q.id]=1);});
const qs=questions.concat(monitoring.questions,interactions.questions,cases.questions);
qs.forEach(q=>{if(ids[q.id])err.push('dup '+q.id);ids[q.id]=1;if(q.options.length!==4||new Set(q.options.map(o=>o.t)).size!==4)err.push('options '+q.id);if(q.mk&&!mustKnow.some(m=>m.id===q.mk))err.push('mk '+q.id);
 if(q.cmp&&q.pool!=='part'){const l=i=>LV[BY[i].profile[q.cmp]],r=l(q.options[q.answer].drug);q.options.forEach((o,i)=>{if(i!==q.answer&&Math.abs(l(o.drug)-r)<2)err.push('gap '+q.id+' '+o.t);});}});
const longest=qs.filter(q=>q.options.every((o,i)=>i===q.answer||o.t.length<q.options[q.answer].t.length));
if(longest.length>0.3*qs.length)err.push('correct option longest in '+longest.length+' of '+qs.length);
const n=p=>questions.filter(q=>q.pool===p).length;if(n('pre')!==5||n('post')!==10||n('retest')!==8||mustKnow.length!==10)err.push('counts');
mustKnow.forEach(m=>{if(!questions.some(q=>q.pool==='post'&&q.mk===m.id))err.push('no post question for '+m.id);});
JSON.stringify(lesson,(k,v)=>{if((k==='from'||k==='drugs'||k==='none')&&Array.isArray(v))v.forEach(i=>{if(!BY[i])err.push(k+' '+i);});if(k==='url'&&!/^https:/.test(v))err.push('url '+v);return v;});
if(/kaplan|sadock|stahl|—/i.test(JSON.stringify(lesson)))err.push('banned text');
const old=L.classes[ID];if(old&&!process.argv.includes('--force')&&[old].concat(Object.values(old)).some(x=>x&&x.status==='reviewed'))err.push('reviewed content; use --force');
if(err.length){console.error(err.join('\n'));process.exit(1);}
const PARTS=['monitoring','interactions','special','cases','mnemonics'];
// --live: a new lesson goes out reviewed, dated today in Manila
if(!old&&process.argv.includes('--live')){const day=new Date(Date.now()+8*3600e3).toISOString().slice(0,10);[lesson].concat(PARTS.map(k=>lesson[k])).forEach(x=>{x.status='reviewed';x.reviewed=day;});}
// --keep (with --force): a correction Isay has approved keeps the status and review date already in data/learn.js
if(old&&process.argv.includes('--keep'))[[lesson,old]].concat(PARTS.map(k=>[lesson[k],old[k]||{}])).forEach(([n,o])=>{if(o.status){n.status=o.status;n.reviewed=o.reviewed;}});
L.classes[ID]=lesson;
const f=path.join(root,'data/learn.js'),head=fs.readFileSync(f,'utf8').split('window.PD_LEARN')[0];
fs.writeFileSync(f,head+'window.PD_LEARN = '+JSON.stringify(L,null,1)+';\n');console.log('ok',ALL.length,'drugs,',qs.length,'questions, status',lesson.status,'correct-longest',longest.length);
