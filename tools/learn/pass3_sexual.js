// Learn pass 3 content: Drugs for sexual disorders, a whole-class lesson (PDE-5 inhibitors, the two drugs for low
// sexual desire, phenylephrine for priapism and yohimbine).
// Run from PsychDrugs/:
//   node ../pd-dev/tools/learn/pass3_sexual.js [--live]            first run; --live writes a NEW lesson as reviewed today (Manila time), else draft
//   node ../pd-dev/tools/learn/pass3_sexual.js --force [--keep]    rewrite; --keep: keep the statuses and dates found, for corrections Isay approved
// Writes classes['sexual'] into data/learn.js. Every line comes from the reviewed entries named in `from`
//. Refuses to overwrite a lesson or part marked reviewed unless --force.
const fs=require('fs'),path=require('path');global.window={};const root=process.cwd();
['drugs','learn','library','library-more'].forEach(f=>require(path.join(root,'data',f+'.js')));
const D=window.PD,L=window.PD_LEARN,LIB=window.PD_LIB,ID='sexual',TP='Drugs for sexual disorders',BY={},err=[];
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

const PDE=['avanafil','sildenafil','tadalafil','vardenafil'],OTH=['phenylephrine','yohimbine'],DES=['bremelanotide','flibanserin'];
const FLI=['flibanserin'],BOX=FLI,PAH=['sildenafil','tadalafil'],NOSAFE=['sildenafil','vardenafil'];
const boxed={sharedLabel:'No shared box',shared:'There is **no box for the whole class**. 1 of the 8 drugs here has a US boxed warning: flibanserin. A combination product is separate: **Opsynvi** (macitentan with tadalafil, for pulmonary arterial hypertension) carries a boxed warning for **embryo-fetal toxicity** (animal data) and is contraindicated in pregnancy; tadalafil\'s page lists it for Opsynvi only. **No box does not mean no serious risk**: PDE-5 inhibitors are contraindicated with nitrates, phenylephrine injection can cause hypertensive crisis, bremelanotide raises blood pressure, and yohimbine can provoke panic.',
 exceptions:[{drugs:FLI,text:'**Low blood pressure and fainting.** **Alcohol:** wait at least 2 hours after 1 to 2 standard drinks before the bedtime dose, skip the dose after 3 or more, and take no alcohol after the dose until the next day. **Contraindicated with moderate or strong CYP3A4 inhibitors** and **in hepatic impairment**. FDA ended the REMS in January 2025; **the boxed warning and Medication Guide remain**. Fainting: call for senior help and follow the hospital protocol.'},
  {drugs:['tadalafil'],text:'**Applies to the Opsynvi combination (macitentan with tadalafil) only**, not to tadalafil on its own: **embryo-fetal toxicity** (animal data). **Contraindicated in pregnancy.** If pregnancy is possible: exclude it before starting; effective contraception before, during and for 1 month after. Pregnancy suspected: contact the doctor at once; stop as soon as it is confirmed.'}],
 none:ALL.filter(i=>!BOX.includes(i)&&i!=='tadalafil'),sources:src(BOX).concat([sx('flibanserin',/REMS removal/),sx('tadalafil',/Opsynvi approval/)])};

const M=(n,title,text,drugs,more)=>({id:'sx-mk-'+String(n).padStart(2,'0'),title,text,drugs,sources:src(drugs).concat(more||[])});
const mustKnow=[
 M(1,'What PDE-5 inhibitors do','They slow {{cGMP}} breakdown, which strengthens {{nitric oxide}}-driven {{smooth muscle}} relaxation. For erections the drug needs {{sexual stimulation}} to work; it does not raise sexual desire. All four are labelled for {{erectile dysfunction}} in men. Sildenafil and tadalafil also have products for {{pulmonary arterial hypertension}}, and tadalafil (Cialis) for {{benign prostatic hyperplasia}}.',PDE),
 M(2,'Nitrates and riociguat: never together','All four are contraindicated with {{nitrates}}, with {{nicorandil}} (EAU) and with {{riociguat}}; the sildenafil and vardenafil pages add nitric oxide donors in any form. Ask before every prescription, including recreational {{nitrites}}. Princeton IV: no nitrate within {{24 hours}} of sildenafil, vardenafil or avanafil, or within {{48 hours}} of tadalafil. US labels: {{no safe interval}} established for sildenafil and vardenafil; at least 48 hours for tadalafil and 12 hours for avanafil. **24 hours is not a safe mark:** any nitrate is for the emergency team only, under close monitoring. Chest pain after one of these drugs is an emergency: call emergency help, say which drug and when, call for senior help and follow the hospital protocol.',PDE),
 M(3,'Telling the four apart','Avanafil: as early as about {{15 minutes}} before sex (50 mg: about 30 minutes). Sildenafil (Viagra): about {{1 hour}} (30 minutes to 4 hours). Vardenafil: about {{60 minutes}}; its {{dissolving tablet}} is not interchangeable with the 10 mg film-coated one. Tadalafil: effect up to {{36 hours}}, and it can be taken {{daily}}. A {{high-fat}} meal delays avanafil and sildenafil.',PDE),
 M(4,'Alpha-blockers, CYP3A4 and QT','Alpha-blockers add to the {{blood pressure}} fall: be {{stable}} on the blocker first (daily tadalafil for BPH: not recommended together). Strong CYP3A4 inhibitors: {{do not use}} avanafil; tadalafil as needed at most {{10 mg in 72 hours}}; vardenafil has caps down to 2.5 mg in {{72 hours}}; with ritonavir, Viagra at most {{25 mg in 48 hours}} (Revatio: not recommended with strong inhibitors). Vardenafil prolongs the {{QT interval}}.',PDE),
 M(5,'Heart check before prescribing','Check fitness for {{sexual activity}}. Depending on the drug, use is not recommended, or needs caution, with a recent {{heart attack}} or {{stroke}}, {{unstable angina}}, heart failure, serious arrhythmia, or blood pressure that is too {{low}} or too high. Cut-offs and time windows {{differ}} between the four: read the drug page.',PDE),
 M(6,'Warning signs on a PDE-5 inhibitor','An erection lasting over {{4 hours}} ({{priapism}}) needs urgent care. Sudden loss of {{vision}} (possible {{NAION}}): seek immediate medical attention. Sudden decrease or loss of {{hearing}}: seek prompt medical attention. Erectile or BPH use: stop the drug. Sildenafil or tadalafil for {{pulmonary}} arterial hypertension: get urgent advice before stopping. Call for senior help and follow the hospital protocol; for a lasting erection, call urology too. All four pages list caution with {{sickle cell}} disease, myeloma, leukaemia, penile deformity or past NAION; the sildenafil page also adds a bleeding disorder or active peptic ulcer (safety unknown).',PDE),
 M(7,'Priapism is an emergency','Over {{4 hours}}: call {{urology}}. The psychiatric link is {{trazodone}} and {{antipsychotics}}. Confirm it is {{ischaemic}} (aspirated blood gas). Urology or the emergency team aspirate blood and give {{intracavernosal}} phenylephrine (off-label) while watching {{blood pressure}} and heart rate. Call for senior help and follow the hospital protocol. **Check first**: the European (EAU) guideline lists past stroke or cerebrovascular disease and malignant, poorly controlled or significant hypertension as contraindications, and advises against it with MAOIs. For past stroke, the US (AUA/SMSNA) guideline instead advises close monitoring. Afterwards, review the causative drug.',['phenylephrine']),
 M(8,'Sexual side effects of psychiatric drugs','None of these is a {{labelled}} use. **Sildenafil** has trial support for antidepressant-related sexual dysfunction in {{men}} with depression in remission; in {{women}} the entry reports one positive 8-week trial, so do not treat that as settled. **Tadalafil**: evidence for erectile dysfunction is {{thin}} with antidepressants and rests on one {{small}} trial with antipsychotics. **Yohimbine** added to fluoxetine in women was {{no better than placebo}} in one trial, and Drugs.com lists it with SSRIs and SNRIs as usually not recommended. For what to check and try first, see the study guide.',['sildenafil','tadalafil','yohimbine'],[sx('sildenafil',/Nurnberg et al\., sildenafil/),sx('sildenafil',/JAMA 2008/),sx('tadalafil',/Cochrane/),sx('tadalafil',/antipsychotics/),sx('yohimbine',/Meston 2004/)]),
 M(9,'Low sexual desire in women','**Flibanserin** ({{daily}}, bedtime): for acquired, generalised hypoactive sexual desire disorder in women under {{65}} (US label since December 2025), not explained by a medical or psychiatric condition, relationship problems or a medicine or drug. Alcohol: wait 2 hours after 1 to 2 standard drinks, skip the dose after 3 or more, none after the dose until the next day. Sleepiness. Fainting is an emergency: call for senior help and follow the hospital protocol. Contraindicated: moderate or strong CYP3A4 inhibitors and {{liver impairment}}. **Bremelanotide** ({{as-needed}} injection): same disorder, {{premenopausal}} women only. Contraindicated: uncontrolled {{hypertension}} or cardiovascular disease. Brief blood pressure rise, {{nausea}}, darkened skin; avoid with oral {{naltrexone}}. Neither is for men or performance. No improvement at 8 weeks: stop.',DES),
 M(10,'Yohimbine','An {{alpha-2}} blocker with {{no FDA-approved}} use and weak evidence in erectile dysfunction. It raises blood pressure and heart rate and can provoke {{anxiety}} and {{panic}}; {{mania}} is reported. Do not combine with {{MAOIs}}. Contraindicated in kidney disease. Supplement content is {{unreliable}}.',['yohimbine'],[sx('yohimbine',/Cohen 2016/)])];

const mk=n=>'sx-mk-'+String(n).padStart(2,'0');
const questions=[
 Q('sx-q-01','pre','Nitrates','Which of these is contraindicated with every PDE-5 inhibitor?','Organic nitrates',[['Alpha-blockers','Used with care: be stable on the blocker first.'],['CYP3A4 inhibitors','Dose caps or avoidance, depending on drug and strength.'],['Antihypertensives','They add to the blood pressure fall; not a contraindication here.']],'Nitrates in any form are contraindicated.',PDE,{mk:mk(2)}),
 Q('sx-q-02','pre','Low desire','Which of these is a self-injection used as needed for low sexual desire?','Bremelanotide',[['Flibanserin','A tablet taken every day at bedtime.'],['Sildenafil','Its labelled uses are erectile dysfunction and pulmonary arterial hypertension.'],['Yohimbine','It has no FDA-approved use.']],'A subcutaneous autoinjector, labelled for acquired, generalised hypoactive sexual desire disorder in premenopausal women.',['bremelanotide','flibanserin','sildenafil','yohimbine'],{mk:mk(9)}),
 Q('sx-q-03','pre','Approval','Which of these has no FDA-approved use at all?','Yohimbine',[['Phenylephrine','Approved IV for low blood pressure; the penile injection is off-label.'],['Flibanserin','Approved for low sexual desire in women under 65.'],['Vardenafil','Approved for erectile dysfunction in men.']],'Yohimbine has no FDA-approved indication; it is now met mostly as a supplement.',['yohimbine','phenylephrine','flibanserin','vardenafil'],{mk:mk(10)}),
 Q('sx-q-04','pre','Priapism','Beyond what length does an erection need urgent care?','4 hours',[['1 hour','Injections for priapism may be repeated for up to 1 hour.'],['12 hours','That is the US label nitrate figure for avanafil, not an erection limit.'],['36 hours','Beyond this, earlier surgery is considered.']],'Over 4 hours is priapism: urgent care. Call for senior help and follow the hospital protocol.',['phenylephrine','avanafil'],{mk:mk(6)}),
 Q('sx-q-05','pre','Mechanism','How does a PDE-5 inhibitor act?','Slows cGMP breakdown',[['Raises noradrenaline release','That is yohimbine.'],['Constricts penile vessels','That is phenylephrine.'],['Activates melanocortin receptors','That is bremelanotide.']],'This strengthens nitric oxide-driven smooth muscle relaxation.',['sildenafil','yohimbine','phenylephrine','bremelanotide'],{mk:mk(1)}),

 Q('sx-q-06','post','Other uses','Which PDE-5 inhibitor is also labelled for benign prostatic hyperplasia?','Tadalafil',[['Sildenafil','Its other labelled use is pulmonary arterial hypertension.'],['Avanafil','Labelled for erectile dysfunction only.'],['Vardenafil','Labelled for erectile dysfunction only.']],'Cialis is labelled for BPH (5 mg daily).',PDE,{mk:mk(1)}),
 Q('sx-q-07','post','Nitrate wait','A man who took tadalafil has a life-threatening problem needing a nitrate. What wait does the entry give?','At least 48 hours',[['At least 12 hours','That is the US label figure for avanafil; Princeton IV gives 24 hours for it.'],['At least 4 hours','4 hours is the priapism threshold.'],['None is established','That is the US label wording for sildenafil and vardenafil.']],'The US label and Princeton IV both give at least 48 hours. Even then a nitrate is only for a life-threatening emergency, by the emergency team with close monitoring. Call for senior help and follow the hospital protocol.',PDE,{mk:mk(2),kind:'case'}),
 Q('sx-q-08','post','Onset','Which can be taken as early as about 15 minutes before sex?','Avanafil',[['Sildenafil','Viagra is taken about 1 hour before.'],['Vardenafil','It is taken about 60 minutes before.'],['Tadalafil','Its as-needed line says before sex; its median peak is 2 hours.']],'At the 100 mg starting dose; at 50 mg it is about 30 minutes.',PDE,{mk:mk(3)}),
 Q('sx-q-09','post','QT','A man has congenital long QT. For which drug does the entry say to avoid it for this reason?','Vardenafil',[['Avanafil','Its entry gives no QT warning, which does not by itself show it is safe for the heart.'],['Sildenafil','Its entry gives no QT warning, which does not by itself show it is safe for the heart.'],['Tadalafil','Its entry gives no QT warning, which does not by itself show it is safe for the heart.']],'Avoid it too with class IA or class III antiarrhythmics.',PDE,{mk:mk(4),kind:'case'}),
 Q('sx-q-10','post','Heart attack','After a heart attack, for how long is tadalafil not recommended?','Within 90 days',[['Within 2 weeks','The tadalafil window is longer.'],['Within 6 months','That is its stroke window, and the heart attack window for the other three.'],['Within 2 years','No entry gives this window.']],'Tadalafil: 90 days. The other three entries use 6 months.',PDE,{mk:mk(5)}),
 Q('sx-q-11','post','Vision','A man taking sildenafil for erections suddenly loses vision. What does the entry say to do?','Stop and seek care',[['Halve the next dose','A lower dose is not the advice for this.'],['Wait for four hours','4 hours applies to a lasting erection.'],['Stop only if painful','For erectile use the entry says to stop the drug and seek immediate attention, painful or not.']],'This may be NAION: seek immediate medical attention. With sildenafil for pulmonary arterial hypertension, get urgent advice before stopping. Call for senior help and follow the hospital protocol.',['sildenafil'],{mk:mk(6),kind:'case'}),
 Q('sx-q-12','post','Priapism','A man on trazodone has had a painful erection for 5 hours. What is needed?','Urology care now',[['Review next week','Over 4 hours is an emergency now.'],['Wait to 36 hours','Past 36 hours, earlier surgery is considered; do not wait for it.'],['Oral decongestant','Oral products do not treat priapism.']],'Call urology and senior help and follow the hospital protocol.',['phenylephrine'],{mk:mk(7),kind:'case'}),
 Q('sx-q-13','post','Antidepressants','How does the sildenafil entry class its use for antidepressant-related sexual dysfunction?','Off-label, with trials',[['Labelled, for men only','The labelled uses are erectile dysfunction and pulmonary arterial hypertension.'],['Labelled, for all','The label does not include this use.'],['Contraindicated use','It is described as off-label, not contraindicated.']],'Trials in men and in women, with depression in remission, favoured it over placebo.',['sildenafil'],{mk:mk(8)}),
 Q('sx-q-14','post','CYP3A4','A woman on flibanserin is prescribed fluconazole. What is the rule for this pair?','Contraindicated',[['Halve the dose','No dose reduction makes the pair acceptable.'],['2 hours apart','2 hours is part of the alcohol rule.'],['Take them with food','Food increases flibanserin absorption.']],'Fluconazole raised exposure 7-fold.',['flibanserin'],{mk:mk(9),kind:'case'}),
 Q('sx-q-15','post','Panic','A man with panic disorder takes yohimbine. What did a challenge study show it can do?','Provoke panic',[['Lower pressure','It raises blood pressure.'],['Relieve anxiety','It can cause anxiety.'],['Cause deep sleep','Irritability and tremor are listed, not deep sleep.']],'Attacks were provoked in 37 of 68 people with panic disorder or agoraphobia.',['yohimbine'],{mk:mk(10),kind:'case'}),

 Q('sx-q-16','retest','Contraindications','Besides nitrates, which drug is contraindicated with PDE-5 inhibitors?','Riociguat',[['Bosentan','A CYP3A inducer that lowers sildenafil levels.'],['Finasteride','Used with tadalafil to start BPH treatment.'],['Amlodipine','Adds to the blood pressure fall.']],'It is a guanylate cyclase stimulator.',PDE,{mk:mk(2)}),
 Q('sx-q-17','retest','Formulations','Which drug has a dissolving tablet that is not interchangeable with its 10 mg film-coated tablet?','Vardenafil',[['Sildenafil','The entry describes no dissolving tablet.'],['Tadalafil','The entry describes no dissolving tablet.'],['Avanafil','The entry describes no dissolving tablet.']],'The dissolving tablet gives higher exposure.',PDE,{mk:mk(3)}),
 Q('sx-q-18','retest','Alpha-blockers','A man takes an alpha-blocker and asks about avanafil. What comes first?','Stable blocker first',[['Stop all alpha-blockers','Stopping the blocker is advised for daily tadalafil in BPH.'],['Start at 200 mg','The start in this case is 50 mg.'],['Add a nitrate','Nitrates are contraindicated.']],'Then start at 50 mg.',['avanafil','tadalafil'],{mk:mk(4),kind:'case'}),
 Q('sx-q-19','retest','Blood pressure','What does bremelanotide do to blood pressure after a dose?','A brief rise',[['A deep fall','Severe low blood pressure is the flibanserin concern.'],['No change','A rise of up to about 6/3 mmHg is listed.'],['A lasting rise','It is usually gone within 12 hours.']],'It is contraindicated in uncontrolled hypertension or known cardiovascular disease.',['bremelanotide','flibanserin'],{mk:mk(9)}),
 Q('sx-q-20','retest','Alcohol','A woman on flibanserin has had 3 standard drinks this evening. What about tonight\'s dose?','Skip that dose',[['Take it in 2 hours','The 2-hour wait is for 1 to 2 drinks.'],['Take half of it','No half dose is described.'],['Take it on waking','The dose is for bedtime only.']],'3 or more drinks means no dose that night.',['flibanserin'],{mk:mk(9),kind:'case'}),
 Q('sx-q-21','retest','Skin','What becomes common if bremelanotide is used every day?','Dark skin patches',[['Loss of hearing','That is a PDE-5 inhibitor warning.'],['Loss of vision','That is a PDE-5 inhibitor warning.'],['Longer QT interval','That is the vardenafil concern.']],'38% after 8 days of daily dosing; it may not reverse.',['bremelanotide','vardenafil','sildenafil'],{mk:mk(9)}),
 Q('sx-q-22','retest','Supplements','What did a study of 49 US yohimbine supplements find?','Labels often wrong',[['Contents matched','Only 11 stated an amount, which was often wrong.'],['None had any drug','A serving held from none to 12.1 mg.'],['All held 5.4 mg each','5.4 mg is a studied dose, not what supplements held.']],'Ask about supplements for sex, bodybuilding or weight loss.',['yohimbine'],{mk:mk(10)}),
 Q('sx-q-23','retest','Past stroke','What is said about penile phenylephrine after a past stroke?','Guidelines differ',[['Always safe','Intracranial bleeding has been reported.'],['Never discussed','Both AUA/SMSNA and EAU address it.'],['It is the first choice','It is first-line for priapism in general, but after a stroke EAU says do not give.']],'AUA/SMSNA advises close monitoring; the European (EAU) guideline says do not give.',['phenylephrine'],{mk:mk(7)})];

const AC=ids=>src(ids);
const receptors=[
 {target:'PDE5 enzyme (inhibited)',effect:'Slower cGMP breakdown and stronger smooth muscle relaxation; headache, flushing, low blood pressure',dim:null,note:'Avanafil, sildenafil, tadalafil and vardenafil.',sources:AC(PDE)},
 {target:'Alpha-1 adrenergic receptor (agonist)',effect:'Constricts penile smooth muscle and vessels so an erection can drain; blood pressure can rise',dim:null,note:'Phenylephrine.',sources:AC(['phenylephrine'])},
 {target:'Alpha-2 adrenergic receptor (antagonist)',effect:'More noradrenaline release; raised blood pressure, anxiety, panic',dim:null,note:'Yohimbine.',sources:AC(['yohimbine'])},
 {target:'Melanocortin receptors (agonist)',effect:'Used for low sexual desire; nausea, flushing, raised blood pressure, darkened skin',dim:null,note:'Bremelanotide.',sources:AC(['bremelanotide'])},
 {target:'5-HT1A receptor (agonist)',effect:'One of flibanserin\'s actions; how it improves desire is not known',dim:null,note:'Flibanserin.',sources:AC(FLI)},
 {target:'5-HT2A receptor (antagonist)',effect:'One of flibanserin\'s actions; how it improves desire is not known',dim:null,note:'Flibanserin.',sources:AC(FLI)}];

const monitoring=draft({tracks:[
 {id:'pdebefore',label:'Before a PDE-5 inhibitor',title:'Before prescribing a PDE-5 inhibitor',steps:[
   {when:'Every prescription',what:'**Nitrates**, including recreational nitrites, **nicorandil** (EAU) and **riociguat** (contraindicated)'},
   {when:'Heart',what:'**Fitness for sexual activity**; recent heart attack or stroke, angina, heart failure, arrhythmia, blood pressure'},
   {when:'Medicines',what:'**Alpha-blockers**, antihypertensives, **CYP3A4 inhibitors**'},
   {when:'Organs',what:'**Kidney and liver** function: limits differ by drug'},
   {when:'Eyes, penis, blood',what:'All four: caution with penile deformity, sickle cell disease, myeloma and leukaemia. Past **NAION**: caution (sildenafil: only if benefit outweighs risk). **Retinitis pigmentosa**: avanafil, tadalafil and vardenafil not recommended; sildenafil has no controlled data, use caution'},
   {when:'Sildenafil',what:'**Bleeding disorder or active peptic ulcer**: safety unknown; weigh the risk and ask about bleeding'},
   {when:'Vardenafil',what:'**QT history** and QT-prolonging drugs, including antipsychotics'},
   {when:'Tadalafil for BPH',what:'Consider **prostate cancer** and other causes first'}],from:PDE},
 {id:'pdeon',label:'PDE-5: warning signs',title:'During PDE-5 treatment: warning signs',head:['What happens','What to do'],steps:[
   {when:'Erection over 4 hours',what:'**Emergency**: urgent urology care; call for senior help and follow the hospital protocol'},
   {when:'Sudden loss of vision',what:'**Seek immediate medical attention** (possible NAION). Erectile or BPH use: stop the drug. Sildenafil or tadalafil for pulmonary arterial hypertension: get urgent advice before stopping. Call for senior help and follow the hospital protocol'},
   {when:'Sudden decrease or loss of hearing',what:'**Seek prompt medical attention** (may come with tinnitus and dizziness). Erectile or BPH use: stop the drug. Sildenafil or tadalafil for pulmonary arterial hypertension: get urgent advice before stopping. Call for senior help and follow the hospital protocol'},
   {when:'Chest pain',what:'**Emergency**: call emergency help and say which drug and when it was taken; **nitrates are contraindicated**. Call for senior help and follow the hospital protocol'},
   {when:'Fainting or very low blood pressure',what:'**Urgent review**; call for senior help and follow the hospital protocol'}],from:PDE},
 {id:'flib',label:'Flibanserin',title:'Flibanserin',steps:[
   {when:'Before starting',what:'**Alcohol use**; **liver impairment** (contraindicated); full medicine list: **moderate or strong CYP3A4 inhibitors** are contraindicated (check antifungals, antibiotics, supplements, grapefruit juice)'},
   {when:'Each visit',what:'**Alcohol use**'},
   {when:'During treatment',what:'**Sleepiness**, dizziness, **fainting**; no driving for at least 6 hours after a dose and until the effect is known'},
   {when:'At 8 weeks',what:'**Stop** if symptoms have not improved'},
   {when:'Collapse or fainting',what:'**Emergency**: call for senior help and follow the hospital protocol'}],from:FLI},
 {id:'brem',label:'Bremelanotide',title:'Bremelanotide',steps:[
   {when:'Before starting',what:'**Blood pressure and cardiovascular risk**: contraindicated with uncontrolled hypertension or known cardiovascular disease; not recommended if risk is high'},
   {when:'Medicines',what:'Oral **naltrexone**; oral drugs that need a threshold level, such as antibiotics'},
   {when:'Periodically',what:'**Blood pressure**'},
   {when:'Skin',what:'New **dark patches** on skin, gums or face: consider stopping'},
   {when:'Pregnancy',what:'**Effective contraception**; stop if pregnancy is suspected'},
   {when:'Nausea',what:'Worst with the first dose (21% with that dose), then about 3% with each later dose'},
   {when:'At 8 weeks',what:'**Stop** if no improvement'}],from:['bremelanotide']},
 {id:'yoh',label:'Yohimbine',title:'Yohimbine, often a supplement',steps:[
   {when:'Ask',what:'**Supplements** for sex, bodybuilding or weight loss'},
   {when:'History',what:'**Panic disorder, bipolar disorder**, hypertension, heart disease; **kidney disease** (contraindicated)'},
   {when:'Medicines',what:'**MAOIs** (do not combine); SSRIs, SNRIs (usually not recommended); tricyclics, SNRIs, atomoxetine (excess rise in blood pressure); clonidine, guanfacine, guanabenz (opposed); paroxetine (raises yohimbine levels)'},
   {when:'Follow',what:'**Blood pressure and heart rate**; anxiety, panic, mood switching, sleep. Very high blood pressure: call for senior help and follow the hospital protocol'},
   {when:'Overdose',what:'Fast heart rate, high blood pressure, fever, tremor, seizures, psychosis; collapse and death reported. **No antidote**: supportive care. Call for senior help, follow the hospital protocol and contact the poison centre'}],from:['yohimbine']},
 {id:'priap',label:'Priapism pathway',title:'Acute ischaemic priapism',head:['Step','What happens'],steps:[
   {when:'Over 4 hours',what:'**Emergency: call urology** and senior help'},
   {when:'Confirm',what:'**Ischaemic** priapism, by aspirated blood gas'},
   {when:'Check first',what:'**Past stroke** or cerebrovascular disease, and **malignant, poorly controlled or significant hypertension**: the European (EAU) guideline lists these as contraindications (for past stroke, AUA/SMSNA advises close monitoring). **MAOI** use: EAU advises against.'},
   {when:'Treat',what:'In the guideline pathway, urology or the emergency team: **aspiration** and **intracavernosal phenylephrine** (off-label); follow the hospital protocol'},
   {when:'During',what:'**Blood pressure and heart rate**; heart disease also needs closer watch. Very high blood pressure: call for senior help and follow the hospital protocol'},
   {when:'Not settling',what:'If injections plus aspiration fail over 1 hour or more: **surgical shunt** (earlier surgery considered if the priapism has lasted over 36 hours)'},
   {when:'Afterwards',what:'Urology follow-up; review **antipsychotics** and **trazodone**: restarting the causative drug can bring it back'}],from:['phenylephrine']}],
 questions:[
 Q('sx-mon-1','part','Monitoring','What should be considered before treating BPH symptoms with tadalafil?','Prostate cancer',[['Thyroid disease'],['Bladder stones'],['Liver cirrhosis']],'Consider prostate cancer and other causes first.',['tadalafil']),
 Q('sx-mon-2','part','Monitoring','With which eye condition is avanafil not recommended?','Retinitis pigmentosa',[['Allergic conjunctivitis'],['Short-sightedness'],['Dry eye disease']],'Past NAION also calls for caution.',['avanafil']),
 Q('sx-mon-3','part','Monitoring','When is the benefit of flibanserin judged, with stopping if none?','At 8 weeks',[['At 1 week'],['At 6 months'],['At 1 year']],'Stop after 8 weeks without improvement.',FLI),
 Q('sx-mon-4','part','Monitoring','A woman on bremelanotide notices new dark patches on her face. What does the entry advise?','Consider stopping',[['Use it daily instead'],['Double the dose'],['Ignore it, as it fades']],'The darkening may not reverse.',['bremelanotide'],{kind:'case'}),
 Q('sx-mon-5','part','Monitoring','A man has new anxiety and raised blood pressure. Which question could uncover yohimbine?','Any sex supplements?',[['Any recent travel?'],['Any new glasses?'],['Any change of job?']],'Yohimbine is met mostly as a supplement.',['yohimbine'],{kind:'case'}),
 Q('sx-mon-6','part','Monitoring','What is watched during penile phenylephrine injections?','Pressure and pulse',[['Blood sugar and ketones'],['Serum sodium level'],['Urine output only']],'Hypertensive crisis and arrhythmia are the dangers.',['phenylephrine'])]});

const interactions=draft({lead:'The pairs worth knowing by heart. Each drug page lists more.',pairs:[
 {a:'Any PDE-5 inhibitor',b:'nitrates in any form',text:'**Contraindicated**, nicorandil included (EAU). Princeton IV: no nitrate within **24 hours** of sildenafil, vardenafil or avanafil, or within **48 hours** of tadalafil. US labels: **no safe interval established** for sildenafil and vardenafil; at least 48 hours for tadalafil, 12 for avanafil. **24 hours is not a safe mark:** any nitrate is for the emergency team only, under close monitoring.',dir:'no',from:PDE},
 {a:'Any PDE-5 inhibitor',b:'riociguat and other guanylate cyclase stimulators',text:'**Contraindicated**.',dir:'no',from:PDE},
 {a:'Any PDE-5 inhibitor',b:'alpha-blockers',text:'**Blood pressure falls** add up. Be stable on the blocker first; daily tadalafil for BPH: not recommended together.',dir:'risk',from:PDE},
 {a:'Any PDE-5 inhibitor',b:'another PDE-5 inhibitor (avanafil, vardenafil: or any other erection treatment)',text:'**Do not combine**: not recommended (avanafil: also not studied).',dir:'no',from:PDE},
 {a:'Avanafil',b:'strong CYP3A4 inhibitors, including nefazodone',text:'**Do not use**. Moderate inhibitors: at most 50 mg in 24 hours.',dir:'no',from:['avanafil']},
 {a:'Sildenafil',b:'ritonavir',text:'Exposure **rises 11-fold**. Viagra: at most 25 mg in 48 hours. Revatio: strong CYP3A inhibitors are **not recommended**.',dir:'up',from:['sildenafil']},
 {a:'Tadalafil',b:'strong CYP3A4 inhibitors',text:'Levels **rise**: as needed at most 10 mg in 72 hours, daily at most 2.5 mg. Adcirca: avoid potent ones.',dir:'up',from:['tadalafil']},
 {a:'Vardenafil',b:'CYP3A4 inhibitors',text:'Levels **rise**: follow the dose caps. No dissolving tablet with moderate or potent ones.',dir:'up',from:['vardenafil']},
 {a:'Vardenafil',b:'class IA or class III antiarrhythmics',text:'**Avoid**: QT prolongation.',dir:'no',from:['vardenafil']},
 {a:'Flibanserin',b:'alcohol',text:'**Severe low blood pressure and fainting**. Wait 2 hours after 1 to 2 standard drinks before the dose; skip it after 3 or more; no alcohol after the dose until the next day.',dir:'risk',from:FLI},
 {a:'Flibanserin',b:'moderate or strong CYP3A4 inhibitors, such as fluconazole, erythromycin or nefazodone',text:'**Contraindicated**. Stop flibanserin 2 days before; restart 2 weeks after the last inhibitor dose.',dir:'no',from:FLI},
 {a:'Flibanserin',b:'opioids, benzodiazepines, hypnotics, diphenhydramine',text:'**More sedation**.',dir:'risk',from:FLI},
 {a:'Flibanserin',b:'carbamazepine, phenytoin, rifampin or St John\'s wort',text:'**Not recommended** (CYP3A4 inducers).',dir:'down',from:FLI},
 {a:'Flibanserin',b:'weak CYP3A4 inhibitors: oral contraceptives, fluoxetine, cimetidine, ginkgo',text:'**Several together can add up**.',dir:'up',from:FLI},
 {a:'Flibanserin',b:'digoxin',text:'Digoxin level (AUC) **doubles**: monitor for toxicity.',dir:'up',from:FLI},
 {a:'Bremelanotide',b:'oral naltrexone for alcohol or opioid use disorder',text:'**Avoid**: naltrexone exposure may fall markedly, risking treatment failure.',dir:'down',from:['bremelanotide']},
 {a:'Bremelanotide',b:'oral drugs that need a threshold level, such as antibiotics',text:'**Avoid**: it slows gastric emptying, so absorption may be slower and less complete.',dir:'down',from:['bremelanotide']},
 {a:'Phenylephrine (penile)',b:'MAOIs, tricyclics or atomoxetine',text:'**Stronger pressor effect**. Guidelines differ on MAOIs.',dir:'up',from:['phenylephrine']},
 {a:'Yohimbine',b:'MAOIs, including methylene blue',text:'**Do not combine**: hypertensive crisis.',dir:'no',from:['yohimbine']},
 {a:'Yohimbine',b:'SSRIs, SNRIs, tricyclics or atomoxetine',text:'SSRIs and SNRIs: **usually not recommended** (Drugs.com). Tricyclics, SNRIs and atomoxetine: **excess rise in blood pressure**.',dir:'risk',from:['yohimbine']},
 {a:'Yohimbine',b:'clonidine, guanfacine or guanabenz',text:'Yohimbine **opposes** them.',dir:'down',from:['yohimbine']},
 {a:'Yohimbine',b:'paroxetine (a CYP2D6 inhibitor)',text:'Yohimbine exposure **rises**. SSRIs with yohimbine are also usually not recommended (Drugs.com).',dir:'up',from:['yohimbine']}],
 questions:[
 Q('sx-int-1','part','Interactions','A man on avanafil starts diltiazem. What is the limit?','50 mg in 24 hours',[['200 mg in 24 hours'],['100 mg in 24 hours'],['No limit is needed']],'Diltiazem is a moderate CYP3A4 inhibitor.',['avanafil'],{kind:'case'}),
 Q('sx-int-2','part','Interactions','What does flibanserin do to digoxin exposure?','Doubles it',[['Halves it'],['Abolishes it'],['Leaves it as is']],'Monitor for digoxin toxicity.',FLI),
 Q('sx-int-3','part','Interactions','A man on ritonavir is given vardenafil. What is the cap?','2.5 mg in 72 hours',[['2.5 mg in 24 hours'],['5 mg in 24 hours'],['20 mg in 24 hours']],'Ritonavir raised exposure 49-fold.',['vardenafil'],{kind:'case'}),
 Q('sx-int-4','part','Interactions','A man on clonidine takes yohimbine. What is expected?','Clonidine is opposed',[['Clonidine is doubled'],['Nothing changes'],['Yohimbine is blocked fully']],'The entry says yohimbine opposes clonidine, guanfacine and guanabenz.',['yohimbine'],{kind:'case'}),
 Q('sx-int-5','part','Interactions','Which drug\'s exposure may fall markedly with bremelanotide?','Oral naltrexone',[['Oral sertraline'],['Oral lithium'],['Oral lorazepam']],'Avoid the pair in alcohol or opioid use disorder.',['bremelanotide'],{kind:'fact'}),
 Q('sx-int-6','part','Interactions','What does chlorpromazine do to the effect of phenylephrine?','Weakens it',[['Strengthens it'],['Prolongs it'],['Does nothing']],'Alpha-blockers, including phenothiazines, weaken it.',['phenylephrine'])]});

const special=draft({cols:[
 {id:'kidney',label:'Kidney',shared:'No specific advice does not mean no risk or no need to adjust. Read the entry.',cats:[
  ['Contraindicated or do not use in severe disease, dialysis or kidney disease',{avanafil:'Severe disease or dialysis: do not use',vardenafil:'Not for dialysis; no adjustment at CrCl 30 to 80',yohimbine:'Contraindicated in kidney disease'}],
  ['Lower dose, or a product or use not recommended',{sildenafil:'Viagra: CrCl under 30, start 25 mg; Revatio: no adjustment',tadalafil:'Under 30 or dialysis: Adcirca avoid, daily Cialis not recommended, as needed at most 5 mg in 72 hours; otherwise reduce by CrCl'}],
  ['Caution or a lower dose to consider',{bremelanotide:'eGFR below 30: caution',phenylephrine:'IV label: dialysis patients respond more; consider lower doses'}],
  ['No important effect stated',{flibanserin:'Little effect on levels'}]]},
 {id:'liver',label:'Liver',shared:'No specific advice does not mean no risk or no need to adjust. Read the entry.',cats:[
  ['Contraindicated, not recommended or do not use at some level',{flibanserin:'Contraindicated in any impairment',avanafil:'Severe: do not use',vardenafil:'Child-Pugh C: do not use; B: start 5 mg, at most 10 mg, no dissolving tablet',tadalafil:'Severe: not recommended or avoid; A or B: limits'}],
  ['Lower starting dose',{sildenafil:'Viagra: start 25 mg; Revatio: severe not studied'}],
  ['Caution or a changed response',{bremelanotide:'Child-Pugh C: caution, not studied',phenylephrine:'IV label: weaker response in cirrhosis',yohimbine:'No dosing data; slower removal may increase effects'}]]},
 {id:'older',label:'Older adults',shared:'The rows group what each entry says about age. A drug in a lower row is not thereby recommended.',cats:[
  ['Advised against or not indicated',{yohimbine:'Manufacturer advises against use',flibanserin:'Not indicated at 65 and older'}],
  ['Lower dose or low start to consider',{sildenafil:'Over 65: consider 25 mg (Viagra)',vardenafil:'65 and older: consider 5 mg',phenylephrine:'IV label: start at the low end'}],
  ['Too few data: not established',{bremelanotide:''}],
  ['No dose change for age stated',{avanafil:'No overall differences in trials',tadalafil:'No change for age alone'}]]},
 {id:'children',label:'Under 18',shared:'A labelled use at one age or for one purpose is not approval for another.',cats:[
  ['A labelled use from some age, for one product only',{sildenafil:'Revatio from age 1 (deaths rose with dose in long-term data); Viagra not indicated'}],
  ['Not indicated',{vardenafil:'',flibanserin:''}],
  ['Not established',{avanafil:'',tadalafil:'',bremelanotide:'',phenylephrine:'IV use; priapism: European guideline advises lower doses',yohimbine:''}]]},
 {id:'pregnancy',label:'Pregnancy',shared:'Read the full entry before drawing any conclusion. The rows group what each one says.',cats:[
  ['Avoid or stop',{yohimbine:'May be unsafe by mouth',bremelanotide:'Effective contraception; stop if pregnancy is suspected'}],
  ['Not for use in women',{avanafil:'No human data',vardenafil:'No human data'}],
  ['Limited data; no drug-linked risk shown',{sildenafil:'Data from Revatio; Viagra is not for women',tadalafil:'PAH data; Cialis is not for women; but Opsynvi (with macitentan) is contraindicated (fetal harm in animal data)',phenylephrine:'IV, caesarean data; none for first or second trimester'}],
  ['No or too few human data',{flibanserin:'Animal fetal harm only at doses toxic to the mother'}]]},
 {id:'lactation',label:'Breastfeeding',shared:'Read the full entry before drawing any conclusion. The rows group what each one says.',cats:[
  ['Not recommended or avoid',{flibanserin:'Not recommended',yohimbine:'May be unsafe by mouth'}],
  ['Not for use in women',{avanafil:'No human data',vardenafil:'No human data'}],
  ['In milk, or limited or no human milk data',{sildenafil:'Drug and active metabolite reach milk; limited data',tadalafil:'No human milk data; present in rat milk. Weigh need against breastfeeding'}],
  ['Only clinically insignificant amounts reach milk',{bremelanotide:'Effects on the infant are not expected'}],
  ['Not addressed in the label',{phenylephrine:''}]]}]});

special.cols.forEach(c=>{const seen={};c.cats=c.cats.map(([label,drugs])=>{Object.keys(drugs).forEach(id=>{if(!BY[id])err.push('special '+c.id+' unknown '+id);if(seen[id])err.push('special '+c.id+' twice '+id);seen[id]=1;});return{label,drugs};});ALL.forEach(id=>{if(!seen[id])err.push('special '+c.id+' missing '+id);});});

const LV={N:0,L:1,M:2,H:3},LN={N:'none or minimal',L:'low',M:'moderate',H:'high'},DL={cardiac:'heart and blood pressure effects',interact:'drug interactions',ae:'side effects',burden:'monitoring burden'};
const K=(n,dim,most,right,wrong)=>{const id='sx-case-'+String(n).padStart(2,'0'),pos=(n*3)%4,o=wrong.slice();o.splice(pos,0,right);const l=x=>LV[BY[x].profile[dim]];
  wrong.forEach(w=>{if((most?l(right)-l(w):l(w)-l(right))<2)err.push(id+' gap '+w);});
  return{id,pool:'part',topic:'Profiles: '+TP,kind:'case',stem:'Looking only at '+DL[dim]+' in the app\'s profiles, which of these four drugs is rated '+(most?'highest':'lowest')+'?',options:o.map(x=>({t:BY[x].name,drug:x})),answer:pos,
   why:'**'+BY[right].name+'** is rated '+LN[BY[right].profile[dim]]+' for '+DL[dim]+'.',whyNot:o.map(x=>x===right?'':'Rated '+LN[BY[x].profile[dim]]+'.'),cmp:dim,from:o};};
const plus=(q,t)=>{q.why+=' '+t;return q;};
// only one two-level gap exists in these eight profiles that does not repeat itself: see lesson-notes.md
const cases=draft({note:'A study question about drug profiles. It is not a treatment recommendation.',questions:[
 plus(K(1,'burden',1,'phenylephrine',['avanafil','sildenafil','vardenafil']),'Blood pressure and heart rate are watched during the injections.')]});

const mnemonics=draft({items:[
 {id:'sx-mn-1',kind:'app',title:'Before a PDE-5 inhibitor: three checks',phrase:'Heart, Eyes, Pills',letters:[['H','Heart fit for sexual activity, and blood pressure'],['E','Eyes: vision, past NAION and retinitis pigmentosa; ask with all four'],['P','Pills and sprays: nitrates (and recreational nitrites), nicorandil, riociguat, alpha-blockers, CYP3A4 inhibitors']],note:'Not the full list. Kidney and liver function also matter. All four pages also list penile deformity and blood disorders.',from:PDE},
 {id:'sx-mn-2',kind:'app',title:'PDE-5 inhibitor: emergency warning signs',phrase:'See, Hear, Clock',letters:[['S','Sight suddenly lost: immediate medical attention; erectile use: stop the drug'],['H','Hearing suddenly lost: prompt medical attention; erectile use: stop the drug'],['C','Clock past 4 hours of erection: urgent care, call urology']],note:'Not the full list. Pulmonary hypertension use of sildenafil or tadalafil: get urgent advice before stopping. Chest pain or fainting is also an emergency. For any of these, call for senior help and follow the hospital protocol.',from:PDE},
 {id:'sx-mn-3',kind:'app',title:'Nitrate after a PDE-5 inhibitor: US label minimum waits, emergency only',phrase:'Short, Long, Unknown',letters:[['S','Short wait: avanafil (not sildenafil), at least 12 hours by the US label; Princeton IV says 24'],['L','Long wait: tadalafil, at least 48 hours'],['U','Unknown: sildenafil and vardenafil, no safe interval established']],note:'Nitrates are contraindicated with all four. The waits are US label figures, only for a life-threatening emergency; the 2024 Princeton IV consensus says 24 hours for avanafil, sildenafil and vardenafil and 48 for tadalafil. No interval makes a nitrate safe: senior and cardiology decide, and it is given only under close medical supervision.',from:PDE},
 {id:'sx-mn-4',kind:'app',title:'Flibanserin: the three boxed items',phrase:'Drink, Inhibitor, Liver',letters:[['D','Drink rules: wait at least 2 hours after 1 to 2 standard drinks before the bedtime dose; skip the dose after 3 or more; none after the dose until the next day'],['I','Inhibitor of CYP3A4, moderate or strong: contraindicated'],['L','Liver impairment: contraindicated']],note:'The US box is about low blood pressure and fainting. Sleepiness and other sedating drugs also matter.',from:FLI},
 {id:'sx-mn-5',kind:'app',title:'Bremelanotide: three effects',phrase:'Queasy, Pressed, Patchy',letters:[['Q','Queasy: nausea is very common'],['P','Pressed: a brief rise in blood pressure'],['P','Patchy: darkened skin that may not reverse']],note:'Not the full list. Not with uncontrolled hypertension or cardiovascular disease; avoid with oral naltrexone for alcohol or opioid use disorder.',from:['bremelanotide']},
 {id:'sx-mn-6',kind:'app',title:'Yohimbine: what to think of',phrase:'Jumpy Pulse, Mystery Pills',letters:[['J','Jumpy: anxiety, panic and irritability'],['P','Pulse and blood pressure go up'],['M','Mystery content in supplements'],['P','Pills to keep apart: MAOIs, including methylene blue (hypertensive crisis)']],note:'Not the full list. SSRIs and SNRIs (usually not recommended), tricyclics, mania, seizures and kidney disease also matter.',from:['yohimbine']}]});

mnemonics.items.forEach(m=>{const caps=m.phrase.split(' ').filter(w=>/^[A-Z]/.test(w)),init=caps.length===1?caps[0]:caps.map(w=>w[0]).join('');if(init!==m.letters.map(l=>l[0]).join(''))err.push('letters '+m.id);m.letters.forEach(l=>{if(l[1][0]!==l[0])err.push('letter '+m.id+' '+l);});});
// no phrase may repeat one already in the app
require(path.join(root,'data','mnemonics.js'));
{const used=[];Object.keys(L.classes).filter(k=>k!==ID).map(k=>L.classes[k]).concat(Object.values(L.effects)).forEach(c=>((c.mnemonics||{}).items||[]).forEach(m=>used.push(m.phrase)));((window.PD_MNEM||{}).items||[]).filter(m=>!String(m.id).startsWith('sx-')).forEach(m=>used.push(m.phrase));
 const low=used.map(p=>String(p).toLowerCase());mnemonics.items.forEach(m=>{if(low.includes(m.phrase.toLowerCase()))err.push('phrase taken '+m.phrase);});}


const HIGH=['avanafil','flibanserin','sildenafil','tadalafil','vardenafil','yohimbine'];
const lesson=draft({rxActs:true,boxed,mustKnow,
 tags:[{label:'US boxed warning',drugs:BOX},{label:'Contraindicated with nitrates',drugs:PDE},{label:'Labelled for low sexual desire in women',drugs:DES},{label:'Also has a product for pulmonary arterial hypertension',drugs:PAH},{label:'Also labelled for prostate symptoms (BPH)',drugs:['tadalafil']},{label:'Stop after 8 weeks without benefit',drugs:DES},{label:'Rated high for drug interactions',drugs:HIGH}],
 familyRule:'**PDE-5 inhibitors** (the "-afil" drugs) are the erection drugs (some also treat lung or prostate conditions): never with nitrates, check the heart, and get urgent medical care for sudden loss of sight or hearing (erectile use: stop the drug). **Desire drugs** are different: flibanserin is daily with strict alcohol and CYP3A4 rules; bremelanotide is an as-needed injection that raises blood pressure briefly. **Phenylephrine** is here for priapism, an emergency. **Yohimbine** has no approved use and can raise blood pressure and provoke panic.',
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
mustKnow.concat(mnemonics.items,qs.filter(q=>!q.id.startsWith('sx-'))).forEach(x=>{if(!x.id.startsWith('sx-'))err.push('id '+x.id);});
JSON.stringify(lesson,(k,v)=>{if((k==='from'||k==='drugs')&&Array.isArray(v))v.forEach(i=>{if(!BY[i])err.push(k+' '+i);});if(k==='url'&&!/^https:/.test(v))err.push('url '+v);return v;});
if(/kaplan|sadock|stahl|—/i.test(JSON.stringify(lesson)))err.push('banned text');
// claims that depend on the entries
const same=(what,a,b)=>{if(a.slice().sort().join()!==b.slice().sort().join())err.push(what+': '+a.join());};
const grp=g=>ALL.filter(i=>BY[i].group===g),has=(i,f,re)=>re.test([].concat(BY[i][f]||[]).join(' ').replace(/\*/g,''));
const all=(ids,f,re,what)=>ids.forEach(i=>{if(!has(i,f,re))err.push(what+' '+i);});
const eff=(i,re)=>re.test(BY[i].effects.serious.concat(BY[i].effects.common).join(' ').replace(/\*/g,''));
const sp=(i,k,re)=>re.test(String(BY[i].special[k]||'').replace(/\*/g,''));
same('boxed',ALL.filter(i=>(BY[i].boxed||[]).length),BOX.concat('tadalafil'));
if(BY.tadalafil.boxed.length!==1||!/^Opsynvi \(macitentan \+ tadalafil\) only:/.test(BY.tadalafil.boxed[0]))err.push('tadalafil box is not Opsynvi only');
if(!BY.tadalafil.notes.some(n=>/Opsynvi/.test(n.title)&&/boxed warning for fetal harm/.test(n.text)))err.push('opsynvi box');
same('pde5',grp('pde5'),PDE);same('other',grp('other'),OTH);same('desire',grp('desire'),DES);
if(ALL.length!==8||boxed.none.length!==6)err.push('group counts');
[/2 hours after 1 to 2 standard drinks/,/skip the dose after 3 or more/,/no alcohol after the dose/i,/moderate or strong CYP3A4/,/hepatic impairment/].forEach(re=>all(FLI,'boxed',re,'box '+re));
if(!BY.flibanserin.notes.some(n=>/ended the REMS/.test(n.text)&&/boxed warning and Medication Guide remain/i.test(n.text)))err.push('rems');
same('nitrates contraindicated',ALL.filter(i=>has(i,'interactions',/Contraindicated: nitrates/)),PDE);
same('riociguat',ALL.filter(i=>has(i,'interactions',/riociguat/i)),PDE);
same('recreational nitrites',ALL.filter(i=>has(i,'monitoring',/recreational nitrites/i)),PDE);
same('no safe interval',ALL.filter(i=>has(i,'interactions',/No safe interval/i)),NOSAFE);
all(['avanafil'],'interactions',/No nitrate within 24 hours.*US label says at least 12/,'avanafil wait');
all(NOSAFE,'interactions',/no nitrate within 24 hours of a dose.*24 hours is not a safe mark/,'24 hour wording');
all(PDE,'interactions',/nicorandil/,'nicorandil');
PDE.forEach(i=>{if(!/sexual stimulation.*does not raise sexual desire/i.test(BY[i].dose.notes.join(' ').replace(/\*/g,'')))err.push('stimulation '+i);});
PAH.forEach(i=>{if(BY[i].effects.serious.filter(t=>/PAH \(.*urgent advice.*before stopping/.test(t)).length!==2)err.push('PAH stop advice '+i);});
all(['sildenafil'],'monitoring',/Bleeding disorder or active peptic ulcer/,'bleeding');
same('cardiac high',ALL.filter(i=>BY[i].profile.cardiac==='H'),['phenylephrine','vardenafil','yohimbine']);all(['tadalafil'],'interactions',/at least 48 hours/,'tadalafil wait');
same('ED labelled',ALL.filter(i=>BY[i].indications.approved.some(t=>/erectile dysfunction/i.test(t))),PDE);
same('PAH',ALL.filter(i=>BY[i].indications.approved.some(t=>/pulmonary arterial hypertension/i.test(t))),PAH);
same('BPH',ALL.filter(i=>BY[i].indications.approved.some(t=>/BPH|prostatic/.test(t))),['tadalafil']);
same('daily ED',ALL.filter(i=>/ED daily/.test(BY[i].dose.start)),['tadalafil']);
same('priapism warning',ALL.filter(i=>eff(i,/Priapism: urgent care if an erection lasts over 4 hours/)),PDE);
same('vision',ALL.filter(i=>eff(i,/Sudden vision loss/)),PDE);same('hearing',ALL.filter(i=>eff(i,/Sudden decrease or loss of hearing/)),PDE);
same('sickle',ALL.filter(i=>has(i,'monitoring',/sickle cell/)),PDE);
same('retinitis',ALL.filter(i=>has(i,'monitoring',/retinitis pigmentosa/i)),PDE);
same('retinitis not recommended',ALL.filter(i=>has(i,'monitoring',/Not recommended in retinitis pigmentosa/)),['avanafil','tadalafil','vardenafil']);
same('alpha-blocker caution',ALL.filter(i=>has(i,'interactions',/Alpha-blockers.*(additive|fall)/)),PDE);
same('cardiac fitness',ALL.filter(i=>has(i,'monitoring',/Cardiac fitness for sexual activity/)),PDE);
same('QT',ALL.filter(i=>eff(i,/QT prolongation/)),['vardenafil']);
same('dissolving tablet',ALL.filter(i=>/ODT is not interchangeable/.test(BY[i].dose.notes.join(' ').replace(/\*/g,''))),['vardenafil']);
all(['tadalafil'],'interactions',/heart attack within 90 days, stroke within 6 months/,'tadalafil window');
['avanafil','sildenafil','vardenafil'].forEach(i=>all([i],'interactions',/heart attack.*6 months|6 months of heart attack/,'6 month window'));
same('off-label antidepressant PDE5',PDE.filter(i=>BY[i].ind.includes('ssri')),['sildenafil','tadalafil']);
same('HSDD',ALL.filter(i=>BY[i].ind.includes('hsdd')),DES);
same('priapism drug',ALL.filter(i=>BY[i].ind.includes('priapism')),['phenylephrine']);
same('no FDA use',ALL.filter(i=>BY[i].indications.approved.some(t=>/^None/.test(t))),['yohimbine']);
same('naltrexone',ALL.filter(i=>has(i,'interactions',/naltrexone/i)),['bremelanotide']);
same('8 weeks',ALL.filter(i=>/Stop after 8 weeks/.test(BY[i].dose.notes.join(' ').replace(/\*/g,''))),DES);
same('MAOI',ALL.filter(i=>has(i,'interactions',/MAOIs/)),OTH);
same('kidney contraindicated',ALL.filter(i=>sp(i,'renal',/Contraindicated/)),['yohimbine']);
same('interaction high',ALL.filter(i=>BY[i].profile.interact==='H'),HIGH);
all(FLI,'interactions',/CYP3A4 inducers.*not recommended/,'inducers');all(FLI,'interactions',/Weak CYP3A4 inhibitors.*fluoxetine/,'weak inhibitors');
all(['bremelanotide'],'interactions',/uncontrolled hypertension or known cardiovascular disease/,'brem contraindication');
all(['phenylephrine'],'interactions',/past stroke or other cerebrovascular disease, and malignant, poorly controlled or significant hypertension/,'EAU contraindications');
same('penile, blood cautions',ALL.filter(i=>has(i,'monitoring',/penile deformity/)&&has(i,'monitoring',/NAION/)),PDE);
same('other erection treatments',ALL.filter(i=>has(i,'interactions',/erection treatments/i)),['avanafil','vardenafil']);
const lac=re=>ALL.filter(i=>sp(i,'lactation',re));
same('breastfeeding avoid',lac(/Not recommended|avoid/),['flibanserin','yohimbine']);
same('breastfeeding not for women',lac(/Not for use in women/),['avanafil','vardenafil']);
same('breastfeeding milk data',lac(/reach breast milk|No human milk data/),PAH);
same('breastfeeding insignificant',lac(/clinically insignificant/),['bremelanotide']);
same('breastfeeding not addressed',lac(/Not addressed/),['phenylephrine']);
same('kidney do not use',ALL.filter(i=>sp(i,'renal',/do not use|Not for dialysis|Contraindicated/)),['avanafil','vardenafil','yohimbine']);
same('threshold level oral drugs',ALL.filter(i=>has(i,'interactions',/threshold level/)),['bremelanotide']);
same('nitric oxide donors',ALL.filter(i=>has(i,'interactions',/nitric oxide donors/)),NOSAFE);
same('paroxetine',ALL.filter(i=>has(i,'interactions',/paroxetine raised exposure/)),['yohimbine']);
if(!BY.flibanserin.notes.some(n=>/^December 2025/.test(n.text)))err.push('label date');
same('burden high',ALL.filter(i=>BY[i].profile.burden==='H'),['phenylephrine']);

const old=L.classes[ID];if(old&&!process.argv.includes('--force')&&[old].concat(Object.values(old)).some(x=>x&&x.status==='reviewed'))err.push('reviewed content; use --force');
if(err.length){console.error(err.join('\n'));process.exit(1);}
// --keep (with --force): a correction Isay has approved keeps the status and review date already in data/learn.js
if(old&&process.argv.includes('--keep'))[[lesson,old]].concat(['monitoring','interactions','special','cases','mnemonics'].map(k=>[lesson[k],old[k]||{}])).forEach(([n,o])=>{if(o.status){n.status=o.status;n.reviewed=o.reviewed;}});
L.classes[ID]=lesson;
const f=path.join(root,'data/learn.js'),head=fs.readFileSync(f,'utf8').split('window.PD_LEARN')[0];
fs.writeFileSync(f,head+'window.PD_LEARN = '+JSON.stringify(L,null,1)+';\n');console.log('ok',ALL.length,'drugs,',qs.length,'questions');
