// Learn pass 3 content: Stimulants and wake-promoting drugs, a whole-class lesson (methylphenidates, amphetamines, wake agents,
// nonstimulant ADHD drugs, anorectics).
// Run from PsychDrugs/:
//   node ../pd-dev/tools/learn/pass3_stimulants.js [--live]            first run; --live writes a NEW lesson as reviewed today (Manila time), else draft
//   node ../pd-dev/tools/learn/pass3_stimulants.js --force [--keep]    rewrite; --keep: keep the statuses and dates found, for corrections Isay approved
// Writes classes['stimulants'] into data/learn.js. Every line comes from the reviewed entries named in `from`
//. Refuses to overwrite a lesson or part marked reviewed unless --force.
const fs=require('fs'),path=require('path');global.window={};const root=process.cwd();
['drugs','learn','library','library-more'].forEach(f=>require(path.join(root,'data',f+'.js')));
const D=window.PD,L=window.PD_LEARN,LIB=window.PD_LIB,ID='stimulants',TP='Stimulants and wake-promoting drugs',BY={},err=[];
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
const MPH=['methylphenidate','dexmethylphenidate','serdexmethylphenidate'],AMP=['amphetamine','dextroamphetamine','lisdexamfetamine','methamphetamine'],STIM=MPH.concat(AMP);
const WAKE=['armodafinil','caffeine','modafinil','oveporexton','pitolisant','solriamfetol'],NON=['atomoxetine','centanafadine','clonidine-er','guanfacine-er','viloxazine'],ANO=['mazindol','phentermine'],A2=['clonidine-er','guanfacine-er'];
const ABOX=STIM.concat(['centanafadine']),SBOX=['atomoxetine','centanafadine','viloxazine'],BOX=STIM.concat(SBOX);
const MAOCI=STIM.concat(['atomoxetine','viloxazine','centanafadine','solriamfetol','phentermine','mazindol']);
const boxed={sharedLabel:'No shared box',shared:'There is **no box for the whole class**. 10 of the 20 drugs here have a US boxed warning, and not all of them say the same thing. **No box does not mean no serious risk**: phentermine, solriamfetol, modafinil and others with no box still have contraindications or serious warnings, and mazindol is not sold in the US; its Japanese label opens with a dependence warning.',
 exceptions:[{drugs:STIM,text:'**Abuse, misuse and addiction**: high potential for abuse and misuse. Misuse can cause **overdose and death**, with more risk at higher doses or if snorted or injected. Assess risk before prescribing and keep reassessing.'},
  {drugs:['centanafadine'],text:'Two warnings: **suicidal thoughts and behaviour** (more frequent than with placebo in children aged 6 to 12 in a 6-week study), and **abuse, misuse and addiction**, which can lead to overdose and death.'},
  {drugs:['atomoxetine'],text:'**Suicidal thoughts in children and adolescents**: monitor closely, especially at the start or with a dose change.'},
  {drugs:['viloxazine'],text:'**Suicidal thoughts and behaviours**: higher rates than with placebo in ADHD trials. Monitor closely.'}],
 none:ALL.filter(i=>!BOX.includes(i)),sources:src(BOX)};

const M=(n,title,text,drugs,more)=>({id:'st-mk-'+String(n).padStart(2,'0'),title,text,drugs,sources:src(drugs).concat(more||[])});
const mustKnow=[
 M(1,'The stimulant boxed warning','Methylphenidate and amphetamine drugs carry a box for {{abuse, misuse and addiction}}. Misuse can cause {{overdose and death}}. Risk is higher with higher doses and with {{snorting or injection}}. Assess risk {{before prescribing}}, teach safe {{storage and disposal}}, and keep {{reassessing}}. Centanafadine carries an abuse box too.',ABOX),
 M(2,'Heart and blood pressure','Before a stimulant, check cardiac history, family {{sudden death}} or ventricular arrhythmia, and examine. Average rises: about {{2 to 4 mm Hg}} and {{3 to 6 bpm}}; follow both. Deaths are reported with {{serious heart disease}}. Stimulant and centanafadine entries say {{avoid}} them with serious cardiac disease. Some methamphetamine labels contraindicate symptomatic heart disease, moderate to severe hypertension, glaucoma, hyperthyroidism, agitated states and past drug abuse; generic immediate-release amphetamine adds {{pheochromocytoma}}. Atomoxetine and viloxazine raise pulse or pressure; atomoxetine is contraindicated in severe cardiovascular disorders.',STIM.concat(['centanafadine','atomoxetine','viloxazine'])),
 M(3,'Mind, tics and growth','Stimulants can cause new or worse {{psychosis or mania}} and worsen {{tics}}; several stimulant entries and atomoxetine add {{aggression}}. Atomoxetine also lists psychosis and mania; centanafadine psychosis, mania, tics; viloxazine mania. Screen for {{bipolar disorder}} before atomoxetine or viloxazine. Methylphenidate from ages 7 to 10: about {{2 cm}} and 2.7 kg less over 3 years than with no medication. Follow growth. Under {{6}}, extended-release stimulants are not recommended; Ritalin tablets and methamphetamine are not established; centanafadine is not for under 6 or 20 kg.',STIM.concat(['atomoxetine','centanafadine','viloxazine'])),
 M(4,'MAOIs and serotonin syndrome','MAOIs are {{contraindicated}} with the methylphenidate and amphetamine drugs, atomoxetine, viloxazine, centanafadine, solriamfetol, phentermine and mazindol, and also within {{14 days}} of stopping one. Several entries name {{linezolid}} and IV methylene blue. Modafinil and armodafinil list {{caution}}. The amphetamines and centanafadine list {{serotonin syndrome}}, as does the former Canadian label for mazindol. With amphetamines, {{CYP2D6 inhibitors}} and serotonergic drugs call for a lower start and monitoring.',MAOCI),
 M(5,'Methylphenidate, amphetamine and the prodrugs','Urine {{alkalinisers}} raise amphetamine levels; acidifiers lower them. {{Breastfeeding}} is not recommended with the amphetamine entries, while the methylphenidate ones say to monitor the infant. {{Lisdexamfetamine}} is a prodrug of dextroamphetamine, converted mainly in {{red blood cells}}. Serdexmethylphenidate is converted to {{dexmethylphenidate}}, mainly in the lower gut, and its capsule also holds active drug. Methylphenidate products are {{not mg-for-mg}} interchangeable, and neither are Mydayis or the dextroamphetamine patch with other amphetamine products.',AMP.concat(MPH)),
 M(6,'The capsule nonstimulants','Atomoxetine has a box for {{suicidal thoughts}} in children and adolescents. After {{liver injury}}, stop it and do not restart. It is cleared mainly by {{CYP2D6}}: paroxetine and fluoxetine raise levels sharply. Viloxazine has a suicidality box and is contraindicated with sensitive or narrow-therapeutic-index {{CYP1A2}} substrates. Centanafadine has boxes for suicidality and {{abuse}}, is {{Schedule III}}, can raise {{clozapine}}, and is not taken with {{alcohol}} around the dose.',['atomoxetine','viloxazine','centanafadine']),
 M(7,'Clonidine ER and guanfacine ER','Alpha-2 agonists for ADHD at ages {{6 to 17}}, alone or added to stimulants. Watch for {{sleepiness}}, {{low blood pressure}} and slow heart rate. Sudden stopping can cause {{rebound hypertension}}. Taper clonidine by no more than {{0.1 mg}} and guanfacine by no more than {{1 mg}}, every 3 to 7 days. With a strong or moderate CYP3A4 inhibitor, give {{half}} the usual guanfacine dose.',A2),
 M(8,'Wake agents','Modafinil and armodafinil: stop at the first sign of {{rash}}; do not use in pregnancy (UK). Hormonal contraception may fail: other cover during treatment and until {{2 months}} after (UK; US label 1 month). With pitolisant use a non-hormonal method during treatment and for at least {{21 days}} after stopping; watch the {{QT interval}}. Solriamfetol raises {{blood pressure}} and heart rate. Oveporexton is contraindicated with strong {{CYP3A inhibitors}} and often causes {{insomnia}} and urinary frequency.',['modafinil','armodafinil','pitolisant','solriamfetol','oveporexton']),
 M(9,'Appetite suppressants','Phentermine is for {{short-term}} weight loss. When tolerance develops, {{stop}}; do not raise the dose. It is contraindicated in {{cardiovascular disease}}, pregnancy, breastfeeding, past drug abuse and more. Both anorectics list {{pulmonary hypertension}}. Mazindol is {{not sold in the US}}; in Japan it is limited to {{3 months}} and is contraindicated in {{psychiatric disorders}} and with past drug or alcohol misuse.',ANO),
 M(10,'Caffeine: always ask','Caffeine blocks {{adenosine}} receptors. For healthy adults the FDA and EFSA figure is up to {{400 mg}} a day from all sources; in pregnancy EFSA advises no more than {{200 mg}} a day. It raises {{clozapine}} levels. Cutting it sharply can raise {{lithium}} levels (case reports). {{Fluvoxamine}} lets it build up. Stopping can bring {{headache}}, fatigue and low mood.',['caffeine'],[sx('caffeine',/clozapine/),sx('caffeine',/lithium level/),sx('caffeine',/EFSA/)])];

const mk=n=>'st-mk-'+String(n).padStart(2,'0');
const questions=[
 Q('st-q-01','pre','Boxed warnings','The boxed warning on methylphenidate and amphetamine products is about which problem?','Abuse, misuse and addiction',[['Suicidal thoughts and behaviour','That is in the atomoxetine, viloxazine and centanafadine boxes.'],['Severe injury to the liver cells','Liver injury is a serious warning for atomoxetine.'],['Rebound rise in blood pressure','That follows sudden stopping of clonidine ER or guanfacine ER.']],'Misuse can cause overdose and death.',STIM,{mk:mk(1)}),
 Q('st-q-02','pre','Contraindications','Which of these is contraindicated with strong CYP3A inhibitors?','Oveporexton',[['Pitolisant','Its contraindications are severe liver impairment and hypersensitivity; it is cleared mainly by CYP2D6.'],['Guanfacine ER','With these the dose is halved.'],['Modafinil','Strong CYP3A inducers or inhibitors may change its levels.']],'Itraconazole raised oveporexton exposure 7.4-fold.',['oveporexton','pitolisant','guanfacine-er','modafinil'],{mk:mk(8)}),
 Q('st-q-03','pre','Boxed warnings','Which of these ADHD drugs has no boxed warning?','Guanfacine ER',[['Atomoxetine','Boxed for suicidality in children and adolescents.'],['Viloxazine ER','Boxed for suicidal thoughts and behaviours.'],['Lisdexamfetamine','Boxed for abuse, misuse and addiction.']],'It still needs pulse and blood pressure checks and a taper.',['guanfacine-er','atomoxetine','viloxazine','lisdexamfetamine'],{mk:mk(7)}),
 Q('st-q-04','pre','Contraception','A woman on a hormonal pill starts modafinil. After stopping it, how long do the UK regulator and the US label say contraception must continue?','UK 2 months, US 1 month',[['UK 1 month, US 2 months','This swaps the two figures.'],['Both say 21 days','21 days is the figure for pitolisant.'],['Neither asks for any cover','Induction of CYP3A4/5 may make the pill fail, and the drug may harm the fetus.']],'The combined pill, patch, ring, progestogen-only pill and implant are not reliable with it.',['modafinil','pitolisant'],{mk:mk(8),kind:'case'}),
 Q('st-q-05','pre','Monitoring','What is followed over time in a child on a stimulant?','Height and weight',[['Serum drug levels','Levels are followed for clozapine or lithium after a big change in caffeine intake.'],['Liver enzyme tests','Atomoxetine calls for these only if symptoms of injury appear.'],['QT and potassium','These are checks for pitolisant.']],'Long-term growth suppression is listed.',['methylphenidate','lisdexamfetamine','atomoxetine','pitolisant','caffeine'],{mk:mk(3)}),

 Q('st-q-06','post','Boxed warnings','What does the stimulant box say happens with snorting or injection?','Overdose and death risk rises',[['The drug effect wears off','The box speaks of higher risk, not loss of effect.'],['Liver injury becomes likely','Liver injury is an atomoxetine warning.'],['Only the patch is affected','The box covers the oral products too.']],'Risk also rises with higher doses.',STIM,{mk:mk(1)}),
 Q('st-q-07','post','Before starting','Which item do several stimulant entries ask about before the first dose?','Sudden death in the family',[['Rashes from past medicines','Rash is the stop sign for modafinil and armodafinil.'],['Urinary symptoms at present','These are screened before oveporexton.'],['Low potassium or magnesium','These are checked before pitolisant.']],'Family history of sudden death or ventricular arrhythmia, cardiac history and an exam.',['dexmethylphenidate','lisdexamfetamine','amphetamine'],{mk:mk(2)}),
 Q('st-q-08','post','Growth','Methylphenidate 7 days a week from ages 7 to 10: over 3 years, about how much less did children grow and gain than with no medication?','2 cm and 2.7 kg',[['0.2 cm and 0.3 kg','This is far smaller than the entry figure.'],['8 cm and 9.5 kg','This is far larger than the entry figure.'],['No difference at all','The entry reports growth suppression.']],'No rebound was seen. Monitor height and weight.',['methylphenidate'],{mk:mk(3)}),
 Q('st-q-09','post','MAOIs','A man stopped an MAOI 5 days ago. What do the stimulant entries say about starting one now?','It is contraindicated',[['Start at half the dose','A lower start is advised with serotonergic drugs on amphetamines, not with an MAOI.'],['No wait is needed now','The bar lasts for 14 days after the MAOI.'],['Start with BP checks','BP monitoring is the advice with antihypertensives.']],'They are contraindicated within 14 days of an MAOI.',STIM,{mk:mk(4),kind:'case'}),
 Q('st-q-10','post','Prodrugs','Which of these is a prodrug that becomes dextroamphetamine?','Lisdexamfetamine',[['Methamphetamine','An amphetamine-family stimulant, not listed as a prodrug.'],['Dextroamphetamine','This is the active drug itself.'],['Dexmethylphenidate','This is the d-isomer of methylphenidate.']],'It is converted mainly in red blood cells.',['lisdexamfetamine','methamphetamine','dextroamphetamine','dexmethylphenidate'],{mk:mk(5)}),
 Q('st-q-11','post','Liver','A woman on atomoxetine develops jaundice. What does the entry say?','Stop and do not restart',[['Halve the daily dose now','Half doses are for Child-Pugh B hepatic impairment.'],['Repeat tests in 4 weeks','4 weeks is the wait between dose steps for poor metabolisers.'],['Split it into two doses','Splitting is a dosing option, not a response to liver injury.']],'Jaundice or laboratory evidence of liver injury ends atomoxetine for good.',['atomoxetine'],{mk:mk(6),kind:'case'}),
 Q('st-q-12','post','Stopping','A girl is coming off clonidine ER. What does the entry say?','Taper it in small steps',[['Stop it all at one time','Atomoxetine needs no taper; clonidine ER does.'],['Skip it on alternate days','The advice is a weekly-scale step down, not skipped days.'],['Stop after one half dose','One half dose is too short a taper.']],'No more than 0.1 mg every 3 to 7 days, to avoid rebound hypertension.',['clonidine-er','atomoxetine'],{mk:mk(7),kind:'case'}),
 Q('st-q-13','post','Rash','A man on modafinil notices a new rash in week 3. What does the entry say?','Stop at the first sign',[['Halve the daily dose','Halving is for severe hepatic impairment.'],['Add an antihistamine','Antihistamines come up with pitolisant, where centrally acting H1 ones are avoided.'],['Wait until week 5','Serious rash mostly starts in weeks 1 to 5; waiting is not advised.']],'Serious rash including Stevens-Johnson syndrome is the concern.',['modafinil'],{mk:mk(8),kind:'case'}),
 Q('st-q-14','post','Tolerance','The appetite effect of phentermine has faded after some weeks. What does the entry say?','Stop it; do not raise it',[['Raise it to the next dose','The dose is not to be raised for tolerance.'],['Add fluoxetine to the drug','The label advises against SSRIs with it.'],['Change to two doses a day','Changing the schedule is not the advice for tolerance.']],'Tolerance develops within a few weeks.',['phentermine'],{mk:mk(9),kind:'case'}),
 Q('st-q-15','post','Caffeine','A man on clozapine suddenly stops heavy coffee drinking. What may happen to clozapine levels?','They may fall',[['They may rise','Caffeine raises clozapine levels, so removing it lowers them.'],['They stay put','In 7 patients, stopping caffeine lowered levels by 47%.'],['They double','Doubling is what centanafadine did to caffeine exposure.']],'Check clozapine levels after any big change in intake.',['caffeine','centanafadine'],{mk:mk(10),kind:'case'}),

 Q('st-q-16','retest','Misuse','Which of these four is rated lowest for misuse potential?','Viloxazine ER',[['Methylphenidate','Rated high.'],['Lisdexamfetamine','Rated high.'],['Centanafadine','Rated moderate.']],'Viloxazine is rated none or minimal for misuse potential.',['viloxazine','methylphenidate','lisdexamfetamine','centanafadine'],{mk:mk(6),cmp:'abuse'}),
 Q('st-q-17','retest','Heart rate','About what average heart rate rise do the methylphenidate and lisdexamfetamine entries give?','About 3 to 6 bpm',[['About 2 to 4 bpm','2 to 4 is the blood pressure rise in mm Hg.'],['About 15 to 30 bpm','Far above the average. A rise over 15 bpm was the day-1 threshold counted for oveporexton.'],['No change at all','A rise is listed.']],'Some people rise much more.',['methylphenidate','lisdexamfetamine','oveporexton'],{mk:mk(2)}),
 Q('st-q-18','retest','Serotonin','Which of these lists serotonin syndrome with CYP2D6 inhibitors?','Lisdexamfetamine',[['Dexmethylphenidate','Its list includes antihypertensives, anaesthetics and risperidone.'],['Clonidine ER','Its list is about sedation, conduction and blood pressure.'],['Modafinil','Its list is about CYP3A induction and CYP2C19.']],'The amphetamine entries advise a lower start and monitoring.',['lisdexamfetamine','dexmethylphenidate','clonidine-er','modafinil'],{mk:mk(4)}),
 Q('st-q-19','retest','CYP1A2','Which of these is contraindicated with sensitive CYP1A2 substrates?','Viloxazine ER',[['Atomoxetine','It is itself cleared by CYP2D6.'],['Centanafadine','A moderate CYP1A2 inhibitor: monitor and consider lower doses.'],['Guanfacine ER','Its dose changes are for CYP3A4 drugs.']],'Viloxazine is a strong CYP1A2 inhibitor.',['viloxazine','atomoxetine','centanafadine','guanfacine-er'],{mk:mk(6)}),
 Q('st-q-20','retest','Contraception','For which of these is 21 days the minimum time to keep non-hormonal contraception after stopping?','Pitolisant',[['Modafinil','Its figure is 2 months (UK; US label 1 month).'],['Solriamfetol','Its entry lists no contraception interaction.'],['Oveporexton','Its entry lists no contraception interaction.']],'Pitolisant is a weak CYP3A4 inducer.',['pitolisant','modafinil','solriamfetol','oveporexton'],{mk:mk(8)}),
 Q('st-q-21','retest','Anorectics','Which of these is contraindicated in psychiatric disorders generally?','Mazindol',[['Phentermine','Contraindicated in agitated states and past drug abuse.'],['Solriamfetol','Care is advised with psychosis or bipolar disorder.'],['Atomoxetine','Screen for bipolar disorder before starting.']],'The mazindol entry names depression, schizophrenia and anxiety among them.',['mazindol','phentermine','solriamfetol','atomoxetine'],{mk:mk(9)}),
 Q('st-q-22','retest','Stopping','What can sudden stopping of guanfacine ER cause?','Rebound hypertension',[['Serotonin syndrome','That is listed for drugs such as amphetamines and centanafadine.'],['Severe liver injury','That is an atomoxetine warning.'],['Long QT interval','That is the pitolisant caution.']],'It can include hypertensive encephalopathy, so taper.',['guanfacine-er'],{mk:mk(7)}),
 Q('st-q-23','retest','Pregnancy','What daily caffeine limit does EFSA advise in pregnancy?','200 mg a day',[['400 mg a day','That is the figure for healthy adults, from all sources.'],['100 mg a day','100 mg is a dose that may disturb sleep if taken near bedtime.'],['600 mg a day','This is above both advised figures.']],'Count all sources.',['caffeine'],{mk:mk(10)})];

const AC=ids=>src(ids);
const receptors=[
 {target:'Noradrenaline and dopamine reuptake (blocked)',effect:'Stimulant action for attention and wake',dim:null,note:'Methylphenidate; dexmethylphenidate and serdexmethylphenidate are methylphenidate-type. The amphetamines block reuptake and also increase the release of both. Solriamfetol probably blocks reuptake, but its mechanism is not fully known.',sources:AC(STIM.concat(['solriamfetol']))},
 {target:'Noradrenaline reuptake (selective blocker)',effect:'ADHD treatment that is not a CNS stimulant',dim:null,note:'Atomoxetine and viloxazine. Both have a suicidality box. Viloxazine is also a partial agonist at serotonin 5-HT2C receptors.',sources:AC(['atomoxetine','viloxazine'])},
 {target:'Noradrenaline, dopamine and serotonin reuptake (blocked)',effect:'Used for ADHD (centanafadine) or appetite suppression (mazindol); both warn of misuse or dependence',dim:null,note:'Centanafadine (for ADHD) and mazindol (appetite suppressant).',sources:AC(['centanafadine','mazindol'])},
 {target:'Alpha-2 adrenergic receptor (agonist)',effect:'Sleepiness, low blood pressure and slow heart rate',dim:null,note:'Clonidine ER, and guanfacine ER at the alpha-2A subtype.',sources:AC(A2)},
 {target:'Dopamine transporter (bound)',effect:'Wakefulness without being an amphetamine',dim:null,note:'Modafinil binds it, but the exact mechanism is unknown. Armodafinil is the R-enantiomer of modafinil.',sources:AC(['modafinil','armodafinil'])},
 {target:'Histamine H3 receptor (antagonist or inverse agonist)',effect:'A stronger histamine wake signal',dim:null,note:'Pitolisant. Centrally acting H1 antihistamines may block its effect.',sources:AC(['pitolisant'])},
 {target:'Orexin OX2 receptor (agonist)',effect:'Replaces a lost orexin wake signal',dim:null,note:'Oveporexton, for narcolepsy type 1.',sources:AC(['oveporexton'])},
 {target:'Adenosine receptors (blocked)',effect:'Alertness, with withdrawal after regular use',dim:null,note:'Caffeine, also a weak phosphodiesterase inhibitor.',sources:AC(['caffeine'])}];

const monitoring=draft({tracks:[
 {id:'stim',label:'Stimulants',title:'Methylphenidate and amphetamine drugs',steps:[
   {when:'Before starting',what:'**Misuse risk**; cardiac history, family history of sudden death or ventricular arrhythmia, exam; **tics** and Tourette syndrome; MAOI use in the last 14 days'},
   {when:'During treatment',what:'**Blood pressure and pulse**; new psychosis, mania or aggression; tics'},
   {when:'Throughout',what:'**Misuse and diversion**; safe storage and disposal'},
   {when:'Fingers and toes',what:'Colour change or ulcers (**vasculopathy**, including Raynaud)'},
   {when:'Eyes, if at risk',what:'**Eye pressure** and angle-closure glaucoma'},
   {when:'Patches',what:'**Skin** at the application site'},
   {when:'Any time',what:'**Priapism** (listed for methylphenidate, dexmethylphenidate and serdexmethylphenidate; atomoxetine lists it too). The amphetamine entries list **frequent or prolonged erections**: a prolonged or painful one needs immediate medical attention'},
   {when:'If a seizure happens',what:'**Seizures** are listed for amphetamine, dextroamphetamine, methamphetamine and the Daytrana patch; the methamphetamine entry says to stop the drug'}],from:STIM.concat(['atomoxetine'])},
 {id:'growth',label:'Growth',title:'Children: growth and appetite',steps:[
   {when:'During treatment',what:'**Height and weight** (centanafadine: BMI too)'},
   {when:'Growth lags',what:'Consider or make a **break** in treatment'},
   {when:'Under 6',what:'Extended-release stimulants are **not recommended**: higher exposure and weight loss'},
   {when:'Over 3 years (methylphenidate 7 days a week from ages 7 to 10)',what:'About **2 cm and 2.7 kg** less than with no medication; no rebound seen'}],from:STIM.concat(['atomoxetine','centanafadine'])},
 {id:'atx',label:'Atomoxetine',title:'Atomoxetine: mood, liver and heart',steps:[
   {when:'Before starting',what:'Screen for **bipolar disorder**; no MAOI in the last 14 days; narrow-angle glaucoma, pheochromocytoma and severe cardiac or vascular disorders are contraindications'},
   {when:'Early and at dose changes',what:'**Suicidal thoughts**, mood and behaviour, with daily observation by a caregiver for children and adolescents'},
   {when:'Baseline, after increases, then periodically',what:'**Blood pressure and heart rate**'},
   {when:'Symptoms of liver injury',what:'**Liver tests**; stop and do not restart after jaundice or laboratory evidence of injury'},
   {when:'Throughout',what:'Height and weight in children; urinary symptoms and priapism; new psychosis, mania or aggression'}],from:['atomoxetine']},
 {id:'newer',label:'Viloxazine, centanafadine',title:'Viloxazine and centanafadine',steps:[
   {when:'Before starting',what:'**Bipolar or mania risk**; no MAOI in the last 14 days; with viloxazine no sensitive or narrow-therapeutic-index CYP1A2 substrate; with centanafadine also misuse risk, heart disease, pheochromocytoma, pulse, blood pressure and family history of tics'},
   {when:'First months and dose changes',what:'**Suicidal thoughts**; with viloxazine insomnia, irritability and agitation may be early signs'},
   {when:'Before, after increases, then periodically',what:'**Pulse and blood pressure**; weight with viloxazine'},
   {when:'Viloxazine sleepiness',what:'No driving or hazardous tasks until effects are known'},
   {when:'Centanafadine',what:'Misuse, psychosis, tics, growth, fingers and toes; rash and allergy'}],from:['viloxazine','centanafadine']},
 {id:'a2',label:'Alpha-2 agonists',title:'Clonidine ER and guanfacine ER',steps:[
   {when:'Before starting',what:'**Heart rate and blood pressure**; conduction disease, syncope'},
   {when:'After each increase and periodically',what:'**Heart rate and blood pressure**'},
   {when:'Throughout',what:'**Sleepiness**; care with driving and machinery'},
   {when:'Adherence',what:'Avoid **abrupt stopping** and missed runs of doses'},
   {when:'Tapering and after',what:'**Blood pressure and pulse** (guanfacine)'}],from:A2},
 {id:'wake',label:'Wake agents',title:'Wake agents: what to watch',head:['Drug','What to follow'],steps:[
   {when:'Modafinil, armodafinil',what:'**Rash**; mood, psychosis, mania and suicidal thoughts; blood pressure; sleepiness and driving; **pregnancy test before starting** and contraception at each prescription; INR with warfarin; ciclosporin levels'},
   {when:'Solriamfetol',what:'**Blood pressure and heart rate** before and during; anxiety, sleep, irritability, psychosis or mania; kidney function; misuse'},
   {when:'Pitolisant',what:'**QT history**, potassium and magnesium; mood and suicidal thoughts; contraception'},
   {when:'Oveporexton',what:'**Insomnia**, urinary symptoms, muscle pain or dark urine, blood pressure and pulse, CYP3A drugs, misuse'},
   {when:'Caffeine',what:'**Daily intake** from all sources; clozapine or lithium levels after a big change'}],from:WAKE},
 {id:'ano',label:'Anorectics',title:'Phentermine and mazindol',steps:[
   {when:'Before starting',what:'**Cardiac history**, blood pressure and pulse, psychiatric and substance use history, pregnancy status'},
   {when:'New breathlessness, chest pain, fainting or leg swelling',what:'**Stop** and investigate (pulmonary hypertension, valve disease)'},
   {when:'Mazindol, first 3 months',what:'Blood pressure and pulse at least every **2 weeks** (former Canadian label)'},
   {when:'Mazindol at 1 month',what:'**Stop if there is no effect**'},
   {when:'Throughout',what:'Mood, sleep, **misuse**; glucose in diabetes; kidney function with phentermine'}],from:ANO},
 {id:'stop',label:'Stopping',title:'Stopping and breaks',head:['Drug','What the entry says'],steps:[
   {when:'Clonidine ER',what:'Taper by **no more than 0.1 mg** every 3 to 7 days'},
   {when:'Guanfacine ER',what:'Taper by **no more than 1 mg** every 3 to 7 days'},
   {when:'Atomoxetine',what:'**No taper** needed'},
   {when:'Methylphenidate',what:'No taper schedule is given, but stopping suddenly after long use can cause **withdrawal** (low mood, fatigue, sleep changes)'},
   {when:'Methamphetamine',what:'Interrupt now and then to see whether **symptoms return** (Desoxyn label)'},
   {when:'Caffeine',what:'Cut down **gradually**'},
   {when:'Phentermine',what:'Extreme fatigue and depression can follow **abrupt stopping** of prolonged high doses'}],from:A2.concat(['atomoxetine','methylphenidate','methamphetamine','caffeine','phentermine'])}],
 questions:[
 Q('st-mon-1','part','Monitoring','When does the atomoxetine entry call for liver tests?','Only if symptoms appear',[['Every month without fail'],['Before every dose step'],['Once a year for all']],'Liver tests are needed only if symptoms of liver injury appear.',['atomoxetine']),
 Q('st-mon-2','part','Monitoring','What is the largest taper step for guanfacine ER, every 3 to 7 days?','1 mg',[['0.1 mg'],['2 mg'],['4 mg']],'No more than 1 mg every 3 to 7 days; 0.1 mg is the clonidine step.',['guanfacine-er','clonidine-er']),
 Q('st-mon-3','part','Monitoring','Insomnia on oveporexton lasts more than 7 days and impairs daytime life. What does the entry say?','Lower the dose or stop',[['Add a sleeping tablet'],['Wait for three months'],['Raise the morning dose']],'The entry says to lower the dose or stop.',['oveporexton'],{kind:'case'}),
 Q('st-mon-4','part','Monitoring','What is reviewed before starting pitolisant?','QT history and electrolytes',[['Creatine kinase and lipids'],['Height, weight and BMI'],['Eye pressure and skin']],'QT history, potassium and magnesium.',['pitolisant']),
 Q('st-mon-5','part','Monitoring','A man on phentermine has new breathlessness. What does the entry say?','Stop and investigate',[['Lower the dose a little'],['Review in three months'],['Take it after meals']],'Primary pulmonary hypertension and valve disease are the concerns.',['phentermine'],{kind:'case'}),
 Q('st-mon-6','part','Monitoring','For mazindol, how often did the former Canadian label ask for blood pressure in the first 3 months?','At least every 2 weeks',[['At least every 6 weeks'],['Only at the 3 month visit'],['Only if headache starts']],'Before starting, then at least every 2 weeks for the first 3 months.',['mazindol'])]});

const interactions=draft({lead:'The pairs worth knowing by heart. Each drug page lists more.',pairs:[
 {a:'Methylphenidate or amphetamine drugs',b:'MAOIs',text:'**Contraindicated**, also within 14 days of one.',dir:'no',from:STIM},
 {a:'Atomoxetine, viloxazine or centanafadine',b:'MAOIs',text:'**Contraindicated**, with a 14-day gap.',dir:'no',from:['atomoxetine','viloxazine','centanafadine']},
 {a:'Solriamfetol, phentermine or mazindol',b:'MAOIs',text:'**Contraindicated**, also within 14 days (2 weeks) of stopping one.',dir:'no',from:['solriamfetol','phentermine','mazindol']},
 {a:'Amphetamine drugs',b:'serotonergic drugs or CYP2D6 inhibitors',text:'**Serotonin syndrome** risk: start lower and monitor.',dir:'risk',from:AMP},
 {a:'Amphetamine drugs',b:'urine alkalinisers such as sodium bicarbonate',text:'Levels **rise**: avoid. Acidifiers such as ascorbic acid lower them.',dir:'up',from:AMP},
 {a:'Methylphenidate drugs',b:'halogenated anaesthetics',text:'**Do not take** on the day of surgery.',dir:'no',from:MPH},
 {a:'Methylphenidate drugs',b:'risperidone',text:'Watch for **extrapyramidal symptoms**.',dir:'risk',from:MPH},
 {a:'Atomoxetine',b:'paroxetine or fluoxetine',text:'Exposure **rises** about 6.5-fold with paroxetine and 6 to 8-fold with fluoxetine in extensive metabolisers.',dir:'up',from:['atomoxetine']},
 {a:'Viloxazine',b:'sensitive or narrow-therapeutic-index CYP1A2 substrates',text:'**Contraindicated**. The patient guide flags alosetron, duloxetine, ramelteon, tasimelteon, tizanidine and theophylline.',dir:'no',from:['viloxazine']},
 {a:'Viloxazine',b:'moderately sensitive CYP1A2 substrates',text:'**Not recommended**; if used, a lower dose of the other drug may be needed.',dir:'no',from:['viloxazine']},
 {a:'Centanafadine',b:'clozapine, olanzapine or theophylline',text:'Their levels can **rise**: monitor and consider lowering their dose.',dir:'up',from:['centanafadine']},
 {a:'Centanafadine',b:'alcohol',text:'**None with the dose or for at least 2 hours after**: the drug can be released too fast.',dir:'no',from:['centanafadine']},
 {a:'Guanfacine ER',b:'CYP3A4 inhibitors or inducers',text:'Strong or moderate inhibitor: **half dose**. Strong or moderate inducer: consider up to double.',dir:'risk',from:['guanfacine-er']},
 {a:'Clonidine ER or guanfacine ER',b:'alcohol and other CNS depressants',text:'**Sedation adds up**. The clonidine entry says to avoid them.',dir:'risk',from:A2},
 {a:'Modafinil or armodafinil',b:'hormonal contraceptives',text:'The contraceptive **may fail**: pregnancy test first; other cover during treatment and until 2 months after (UK; US label 1 month).',dir:'down',from:['modafinil','armodafinil']},
 {a:'Pitolisant',b:'hormonal contraceptives',text:'The contraceptive **may fail**: non-hormonal method during treatment and at least 21 days after.',dir:'down',from:['pitolisant']},
 {a:'Pitolisant',b:'QT-prolonging drugs',text:'**Avoid**.',dir:'no',from:['pitolisant']},
 {a:'Oveporexton',b:'strong CYP3A inhibitors such as itraconazole',text:'**Contraindicated**. With a moderate inhibitor, reduce to 1 mg a day.',dir:'no',from:['oveporexton']},
 {a:'Oveporexton',b:'strong or moderate CYP3A inducers such as carbamazepine',text:'Exposure **falls**: avoid.',dir:'down',from:['oveporexton']},
 {a:'Caffeine',b:'fluvoxamine',text:'Caffeine **accumulates**: half-life rose from about 5 to 56 hours in healthy volunteers.',dir:'up',from:['caffeine']},
 {a:'Caffeine',b:'clozapine or lithium',text:'A change in intake changes their levels: caffeine **raises clozapine**; cutting it sharply can **raise lithium** (case reports).',dir:'risk',from:['caffeine']},
 {a:'Phentermine',b:'SSRIs',text:'The label **advises against** combining (safety not established).',dir:'no',from:['phentermine']},
 {a:'Mazindol',b:'antidepressants and other centrally acting psychiatric drugs',text:'The former Canadian label **barred** them, with a 14-day gap (5 weeks after fluoxetine).',dir:'no',from:['mazindol']},
 {a:'Clonidine ER',b:'digitalis, calcium channel blockers or beta-blockers',text:'**Avoid**: they slow sinus or AV node conduction.',dir:'no',from:['clonidine-er']}],
 questions:[
 Q('st-int-1','part','Interactions','A man on ciclosporin starts modafinil. What may happen to the ciclosporin level?','It may fall',[['It may rise'],['It stays the same'],['It doubles']],'Modafinil induces CYP3A4/5.',['modafinil'],{kind:'case'}),
 Q('st-int-2','part','Interactions','A girl on guanfacine ER needs a strong CYP3A4 inhibitor. What does the entry say?','Give half the usual dose',[['Give twice the usual dose'],['Keep the usual dose as is'],['Stop it with no taper']],'Half the usual dose, and return to it when the inhibitor stops.',['guanfacine-er'],{kind:'case'}),
 Q('st-int-3','part','Interactions','What does sodium bicarbonate do to amphetamine levels?','Raises them',[['Lowers them'],['No effect'],['Blocks them']],'Alkalinisers raise levels: avoid.',['dextroamphetamine','lisdexamfetamine']),
 Q('st-int-4','part','Interactions','A man on methylphenidate is booked for surgery with a halogenated anaesthetic. What does the entry say?','Omit it on the day',[['Double it that day'],['Take it as usual'],['Add a second dose']],'Avoid methylphenidate on the day of surgery.',['methylphenidate'],{kind:'case'}),
 Q('st-int-5','part','Interactions','What does fluoxetine do to atomoxetine exposure in extensive metabolisers?','Raises it 6 to 8-fold',[['Raises it 1.2-fold only'],['Lowers it 6 to 8-fold'],['Leaves it unchanged']],'Fluoxetine is a strong CYP2D6 inhibitor.',['atomoxetine']),
 Q('st-int-6','part','Interactions','Which of these pairs is contraindicated?','Oveporexton and itraconazole',[['Caffeine and fluvoxamine'],['Modafinil and warfarin'],['Clonidine ER and alcohol']],'Itraconazole is a strong CYP3A inhibitor.',['oveporexton','caffeine','modafinil','clonidine-er'])]});

const special=draft({cols:[
 {id:'kidney',label:'Kidney',shared:'No specific advice does not mean no risk or no need to adjust. Read the entry.',cats:[
  ['Contraindicated if severe',{mazindol:'Severe impairment'}],
  ['Lower dose, lower maximum or adjustment; some stages not recommended',{amphetamine:'XR and Mydayis: lower under GFR 30; not under 15. IR: exposure may last longer',caffeine:'Caffeine citrate: caution and adjust',  'clonidine-er':'Start dose set by degree of impairment',dextroamphetamine:'Patch: lower maximum under GFR 30; no guidance for oral forms','guanfacine-er':'Significant impairment: may need less',lisdexamfetamine:'Maximum 50 mg (GFR 15 to under 30), 30 mg (under 15)',phentermine:'Maximum 15 mg at eGFR 15 to 29; avoid below 15',pitolisant:'Lower maximum under eGFR 60; not under 15',solriamfetol:'Caps under eGFR 60; not under 15',viloxazine:'eGFR under 30: start 100 mg, maximum 200 mg'}],
  ['Avoid on dialysis; no change otherwise',{oveporexton:'eGFR below 15'}],
  ['No specific dose advice',{armodafinil:'An acid metabolite rose about 9-fold in severe failure',atomoxetine:'Not stated',centanafadine:'Severe: exposure slightly lower',dexmethylphenidate:'',methamphetamine:'',methylphenidate:'Not stated',modafinil:'Not stated',serdexmethylphenidate:'Not studied'}]]},
 {id:'liver',label:'Liver',shared:'No specific advice does not mean no risk or no need to adjust. Read the entry.',cats:[
  ['Contraindicated if severe',{mazindol:'Severe impairment',pitolisant:'Child-Pugh C; moderate: slower steps, lower maximum'}],
  ['Not recommended or avoided if severe',{centanafadine:'Moderate: similar or lower exposure',oveporexton:'Mild or moderate: no change'}],
  ['Lower dose or adjustment',{armodafinil:'Severe: reduce',atomoxetine:'Child-Pugh B: 50%; C: 25%',caffeine:'Caffeine citrate: caution and adjust','guanfacine-er':'Significant impairment: may need less',modafinil:'Severe: halve'}],
  ['No specific dose advice',{amphetamine:'Exposure may last longer','clonidine-er':'',dexmethylphenidate:'',dextroamphetamine:'',lisdexamfetamine:'',methamphetamine:'',methylphenidate:'Not stated',phentermine:'',serdexmethylphenidate:'Not studied',solriamfetol:'Very little is metabolised',viloxazine:''}]]},
 {id:'older',label:'Older adults',shared:'The rows group what each entry says about age. A drug in a lower row is not thereby recommended.',cats:[
  ['Lower dose or low start advised',{armodafinil:'Lower dose and monitor',lisdexamfetamine:'Start at the low end',modafinil:'Consider lower doses',phentermine:'Start low; check kidneys',pitolisant:'Start at the low end',solriamfetol:'Consider lower; monitor'}],
  ['More adverse effects or extra attention',{mazindol:'More adverse reactions',caffeine:'Attend to sleep and palpitations'}],
  ['Not studied, too few studied or not established',{amphetamine:'XR not studied',atomoxetine:'',centanafadine:'Not studied at 65 or older',dexmethylphenidate:'',dextroamphetamine:'Patch not studied over 65','guanfacine-er':'',methamphetamine:'',methylphenidate:'Concerta is not indicated over 65',oveporexton:'',serdexmethylphenidate:'',viloxazine:''}],
  ['No specific dose guidance',{'clonidine-er':''}]]},
 {id:'children',label:'Under 18',shared:'A labelled use at one age or for one purpose is not approval for another.',cats:[
  ['Contraindicated',{mazindol:'Children'}],
  ['Not recommended',{phentermine:'At 16 or younger'}],
  ['Labelled for ADHD from a set age; not below it',{amphetamine:'IR 3, XR 6, Mydayis 13',atomoxetine:'From 6; suicidality box',centanafadine:'From 6 and at least 20 kg; suicidality box','clonidine-er':'6 to 17',dexmethylphenidate:'From 6; XR not under 6',dextroamphetamine:'Tablets and liquid from 3; ER and patch from 6','guanfacine-er':'6 to 17',lisdexamfetamine:'From 6; binge eating adults only',methamphetamine:'From 6',methylphenidate:'Not under 6',serdexmethylphenidate:'From 6',viloxazine:'From 6; suicidality box'}],
  ['Labelled for another use from a set age',{caffeine:'OTC from 12; citrate for premature infants under specialist care',pitolisant:'Narcolepsy from 6'}],
  ['Not approved or not established',{armodafinil:'Serious rash seen with modafinil in children',modafinil:'Not approved; serious rash seen in children',oveporexton:'',solriamfetol:''}]]},
 {id:'pregnancy',label:'Pregnancy',shared:'Read the full entry before drawing any conclusion. The rows group what each one says.',cats:[
  ['Contraindicated',{mazindol:'Includes possible pregnancy',phentermine:'No benefit; may harm the fetus'}],
  ['Do not use (UK advice)',{armodafinil:'UK advice names modafinil; its registry covers both',modafinil:'Registry: major malformations about 15%; pregnancy test before starting'}],
  ['Only if benefit justifies the risk',{dextroamphetamine:'Premature delivery and low birth weight',viloxazine:'Stop when pregnancy is recognised unless benefit outweighs risk'}],
  ['Harm to the pregnancy or newborn is a stated concern',{amphetamine:'Premature delivery, low birth weight; withdrawal if the mother is dependent',lisdexamfetamine:'Premature delivery, low birth weight',methamphetamine:'Premature birth, low birth weight, neonatal withdrawal'}],
  ['Limit the daily amount',{caffeine:'EFSA: 200 mg a day'}],
  ['No drug-linked major birth defects shown; not the same as no risk',{methylphenidate:'Spina bifida in rabbits at a high dose',dexmethylphenidate:'Vasoconstriction may reduce placental flow','clonidine-er':'Fetal loss in animals','guanfacine-er':'Experience is limited'}],
  ['No or too few human data',{atomoxetine:'Animal developmental effects',centanafadine:'Skeletal changes in rats',oveporexton:'No harm seen in animals',pitolisant:'Animal toxicity above human exposure',serdexmethylphenidate:'Delayed bone formation in rats',solriamfetol:'Animal malformations at high doses'}]]}]});

special.cols.forEach(c=>{const seen={};c.cats=c.cats.map(([label,drugs])=>{Object.keys(drugs).forEach(id=>{if(!BY[id])err.push('special '+c.id+' unknown '+id);if(seen[id])err.push('special '+c.id+' twice '+id);seen[id]=1;});return{label,drugs};});ALL.forEach(id=>{if(!seen[id])err.push('special '+c.id+' missing '+id);});});

const LV={N:0,L:1,M:2,H:3},LN={N:'none or minimal',L:'low',M:'moderate',H:'high'},DL={abuse:'misuse potential',appetite:'appetite loss',insomnia:'insomnia',cardio:'heart rate and blood pressure rise',interact:'drug interactions'};
const K=(n,dim,most,right,wrong)=>{const id='st-case-'+String(n).padStart(2,'0'),pos=(n*3)%4,o=wrong.slice();o.splice(pos,0,right);const l=x=>LV[BY[x].profile[dim]];
  wrong.forEach(w=>{if((most?l(right)-l(w):l(w)-l(right))<2)err.push(id+' gap '+w);});
  return{id,pool:'part',topic:'Profiles: '+TP,kind:'case',stem:'Looking only at '+DL[dim]+' in the app\'s profiles, which of these four drugs is rated '+(most?'highest':'lowest')+'?',options:o.map(x=>({t:BY[x].name,drug:x})),answer:pos,
   why:'**'+BY[right].name+'** is rated '+LN[BY[right].profile[dim]]+' for '+DL[dim]+'.',whyNot:o.map(x=>x===right?'':'Rated '+LN[BY[x].profile[dim]]+'.'),cmp:dim,from:o};};
const plus=(q,t)=>{q.why+=' '+t;return q;};
const cases=draft({note:'A study question about drug profiles. It is not a treatment recommendation.',questions:[
 plus(K(1,'abuse',0,'atomoxetine',['methylphenidate','lisdexamfetamine','centanafadine']),'It has its own boxed warning, for suicidality in children and adolescents.'),
 plus(K(2,'abuse',1,'methamphetamine',['modafinil','atomoxetine','solriamfetol']),'It carries the abuse, misuse and addiction box.'),
 K(3,'appetite',0,'guanfacine-er',['atomoxetine','phentermine','lisdexamfetamine']),
 plus(K(4,'insomnia',1,'caffeine',['modafinil','solriamfetol','pitolisant']),'Even 100 mg near bedtime may disturb sleep.'),
 K(5,'insomnia',0,'modafinil',['dexmethylphenidate','amphetamine','lisdexamfetamine']),
 plus(K(6,'cardio',0,'pitolisant',['methylphenidate','phentermine','solriamfetol']),'Its own concern is the QT interval: avoid it in congenital long QT, arrhythmia or symptomatic bradycardia.'),
 plus(K(7,'cardio',1,'solriamfetol',['clonidine-er','guanfacine-er','pitolisant']),'The rise is dose related.'),
 plus(K(8,'interact',1,'viloxazine',['methylphenidate','serdexmethylphenidate','solriamfetol']),'It is a strong CYP1A2 inhibitor.'),
 plus(K(9,'interact',0,'methylphenidate',['atomoxetine','pitolisant','viloxazine']),'MAOIs are still contraindicated.')]});

const mnemonics=draft({items:[
 {id:'st-mn-1',kind:'app',title:'Before a stimulant: four checks',phrase:'Check Family, Pulse, Tics',letters:[['C','Cardiac history and physical exam'],['F','Family history of sudden death or ventricular arrhythmia'],['P','Pulse and blood pressure'],['T','Tics and Tourette syndrome']],note:'Not the full list: misuse risk and MAOI use matter too.',from:STIM},
 {id:'st-mn-2',kind:'app',title:'Atomoxetine: four dangers',phrase:'SLIM',letters:[['S','Suicidal thoughts in children and adolescents (boxed)'],['L','Liver injury: stop and do not restart'],['I','Inhibitors of CYP2D6 raise levels sharply'],['M','MAOIs are contraindicated']],note:'Not the full list. Also contraindicated in narrow-angle glaucoma, pheochromocytoma and severe heart or vascular disease. Screen for bipolar disorder first. Heart rate, blood pressure, psychosis and priapism are on the drug page.',from:['atomoxetine']},
 {id:'st-mn-3',kind:'app',title:'Clonidine ER and guanfacine ER',phrase:'Slow Down Slowly',letters:[['S','Sleepiness'],['D','Drop in blood pressure and pulse'],['S','Stop only by tapering']],note:'Not the full list. Sudden stopping can cause rebound hypertension.',from:A2},
 {id:'st-mn-4',kind:'app',title:'Modafinil and armodafinil',phrase:'Rash, Pill, Mind',letters:[['R','Rash: stop at the first sign'],['P','Pill and other hormonal contraception can fail'],['M','Mind: psychiatric symptoms']],note:'Not the full list. Do not use in pregnancy (UK). Contraception cover applies during treatment and until 2 months after stopping (UK; US label 1 month). Both entries name mania, hallucinations, aggression, depression and suicidal thoughts.',from:['modafinil','armodafinil']},
 {id:'st-mn-5',kind:'app',title:'Phentermine limits',phrase:'Short Term Only',letters:[['S','Short term: a few weeks'],['T','Tolerance: stop, do not raise the dose'],['O','Off limits in heart disease, pregnancy, breastfeeding, past drug abuse, and with or within 14 days of MAOIs']],note:'Not the full list. Glaucoma, hyperthyroidism, agitated states and other contraindications are on the drug page.',from:['phentermine']},
 {id:'st-mn-6',kind:'app',title:'Caffeine: three interactions to ask about',phrase:'Cups Leave Footprints',letters:[['C','Clozapine levels rise with caffeine'],['L','Lithium levels can rise when caffeine is cut sharply (case reports)'],['F','Fluvoxamine lets caffeine build up']],note:'Not the full list. Intake includes coffee, tea, cola, energy drinks and medicines.',from:['caffeine']}]});
mnemonics.items.forEach(m=>{const caps=m.phrase.split(' ').filter(w=>/^[A-Z]/.test(w)),init=caps.length===1?caps[0]:caps.map(w=>w[0]).join('');if(init!==m.letters.map(l=>l[0]).join(''))err.push('letters '+m.id);m.letters.forEach(l=>{if(l[1][0]!==l[0])err.push('letter '+m.id+' '+l);});});

const PRO=['lisdexamfetamine','serdexmethylphenidate'],CONTRA=['armodafinil','modafinil','pitolisant'],NOMIS=['atomoxetine','clonidine-er','guanfacine-er','pitolisant','viloxazine'];
const lesson=draft({rxActs:true,boxed,mustKnow,
 tags:[{label:'US box for abuse, misuse and addiction',drugs:ABOX},{label:'US box for suicidality',drugs:SBOX},{label:'Contraindicated with MAOIs',drugs:MAOCI},{label:'Prodrug',drugs:PRO},{label:'Can weaken hormonal contraception',drugs:CONTRA},{label:'Rated none or minimal for misuse',drugs:NOMIS},{label:'Not sold in the US',drugs:['mazindol']}],
 familyRule:'**Methylphenidate and amphetamine drugs** carry the abuse box and raise pulse and pressure, cut appetite and can disturb sleep, mood and tics. **Nonstimulants** are not all the same: atomoxetine, viloxazine and centanafadine have suicidality boxes, and centanafadine an abuse box too; clonidine ER and guanfacine ER sedate, lower pressure and must be tapered. **Wake agents** each have their own trap: rash and contraception, blood pressure, QT, or CYP3A. **Anorectics** are short-course drugs with heart, lung and misuse limits; mazindol is also contraindicated in psychiatric disorders.',
 receptors,questions,monitoring,interactions,special,cases,mnemonics});

// checks
const ids={};Object.keys(L.classes).filter(k=>k!==ID).map(k=>L.classes[k]).concat(Object.values(L.effects)).forEach(c=>{(c.questions||[]).concat(...['monitoring','interactions','cases'].map(k=>(c[k]||{}).questions||[])).forEach(q=>ids[q.id]=1);});
const qs=questions.concat(monitoring.questions,interactions.questions,cases.questions);
qs.forEach(q=>{if(ids[q.id])err.push('dup '+q.id);ids[q.id]=1;if(q.options.length!==4||new Set(q.options.map(o=>o.t)).size!==4)err.push('options '+q.id);if(q.mk&&!mustKnow.some(m=>m.id===q.mk))err.push('mk '+q.id);
 if(q.cmp&&q.pool!=='part'){const l=i=>LV[BY[i].profile[q.cmp]],r=l(q.options[q.answer].drug);q.options.forEach((o,i)=>{if(i!==q.answer&&Math.abs(l(o.drug)-r)<2)err.push('gap '+q.id+' '+o.t);});}});
const n=p=>questions.filter(q=>q.pool===p).length;if(n('pre')!==5||n('post')!==10||n('retest')!==8||mustKnow.length!==10)err.push('counts');
mustKnow.forEach(m=>{if(!questions.some(q=>q.pool==='post'&&q.mk===m.id))err.push('no post question for '+m.id);});
mustKnow.concat(mnemonics.items,qs.filter(q=>!q.id.startsWith('st-'))).forEach(x=>{if(!x.id.startsWith('st-'))err.push('id '+x.id);});
JSON.stringify(lesson,(k,v)=>{if((k==='from'||k==='drugs')&&Array.isArray(v))v.forEach(i=>{if(!BY[i])err.push(k+' '+i);});if(k==='url'&&!/^https:/.test(v))err.push('url '+v);return v;});
if(/kaplan|sadock|stahl|—/i.test(JSON.stringify(lesson)))err.push('banned text');
// claims that depend on the entries
const same=(what,a,b)=>{if(a.slice().sort().join()!==b.slice().sort().join())err.push(what+': '+a.join());};
same('boxed',ALL.filter(i=>(BY[i].boxed||[]).length),BOX);
const grp=g=>ALL.filter(i=>BY[i].group===g),has=(i,f,re)=>re.test([].concat(BY[i][f]||[]).join(' '));
same('mph',grp('mph'),MPH);same('amph',grp('amph'),AMP);same('wake',grp('wake'),WAKE);same('nonstim',grp('nonstim'),NON);same('anorectic',grp('anorectic'),ANO);
if(ALL.length!==20||MPH.length!==3||AMP.length!==4||WAKE.length!==6||NON.length!==5||ANO.length!==2||BOX.length!==10||boxed.none.length!==10)err.push('group counts');
same('abuse box',ALL.filter(i=>has(i,'boxed',/abuse, misuse and addiction/i)),ABOX);
same('suicide box',ALL.filter(i=>has(i,'boxed',/suicid/i)),SBOX);
same('MAOI contraindicated',ALL.filter(i=>BY[i].interactions.some(t=>/MAOI/.test(t)&&/contraindicated/i.test(t))),MAOCI);
same('MAOI caution',ALL.filter(i=>has(i,'interactions',/MAOIs: (use )?caution/)),['modafinil','armodafinil']);
same('serotonin syndrome effect',ALL.filter(i=>has(i,'interactions',/serotonin syndrome/i)||/serotonin syndrome/i.test(BY[i].effects.serious.join(' '))),AMP.concat(['centanafadine','mazindol']));
same('breastfeeding not recommended',ALL.filter(i=>/breastfeeding( is)? not recommended/i.test(BY[i].special.lactation.replace(/\*/g,''))),AMP);
same('no misuse',ALL.filter(i=>BY[i].profile.abuse==='N'),NOMIS);
same('high abuse',ALL.filter(i=>BY[i].profile.abuse==='H'),STIM);
same('contraception',ALL.filter(i=>has(i,'interactions',/contraceptives/i)),CONTRA);
same('prodrug',ALL.filter(i=>/prodrug/i.test(BY[i].summary)),PRO);
same('not in the US',ALL.filter(i=>BY[i].nonus),['mazindol']);
same('rash stop',ALL.filter(i=>/stop at the first (sign of )?rash/i.test(BY[i].summary.replace(/\*/g,''))),['modafinil','armodafinil']);
const serious=(i,re)=>BY[i].effects.serious.some(t=>!/^\**Overdose/.test(t)&&re.test(t)),appr=i=>BY[i].indications.approved.join(' ');
same('priapism',ALL.filter(i=>serious(i,/priapism/i)),MPH.concat(['atomoxetine']));
same('stimulant seizures',STIM.filter(i=>serious(i,/seizure/i)),['amphetamine','dextroamphetamine','methamphetamine','methylphenidate']);
same('avoid in heart disease',ALL.filter(i=>has(i,'interactions',/Avoid with (structural|serious cardiac)/)||serious(i,/avoid with structural heart/i)),ABOX);
same('amphetamine erections',ALL.filter(i=>serious(i,/prolonged erections/i)),AMP);
same('stimulant aggression',STIM.filter(i=>serious(i,/aggression/i)),['methylphenidate'].concat(AMP));
same('amphetamine transporter action',ALL.filter(i=>/reuptake and increases? their release/i.test(BY[i].mechanism)),AMP);
same('pregnancy do not use',ALL.filter(i=>/^\**Do not use/.test(BY[i].special.pregnancy)),['modafinil','armodafinil']);
same('pregnancy column do not use',Object.keys(special.cols.find(c=>c.id==='pregnancy').cats.find(c=>/^Do not use/.test(c.label)).drugs),['modafinil','armodafinil']);
same('modafinil 2 months',ALL.filter(i=>has(i,'interactions',/until \*\*2 months\*\*/)),['modafinil','armodafinil']);
if(!/7 to 10[\s\S]*2 cm[\s\S]*2\.7 kg[\s\S]*no medication/.test(BY.methylphenidate.special.pediatric.replace(/\*/g,'')))err.push('growth figure');
same('nonstimulant pulse or pressure',SBOX.filter(i=>i!=='centanafadine'&&serious(i,/blood pressure/i)),['atomoxetine','viloxazine']);
same('nonstimulant mania',SBOX.filter(i=>serious(i,/mani[ac]/i)),SBOX);
same('not established under 6 in the indication',STIM.filter(i=>/not established under 6/i.test(appr(i))),['methylphenidate','methamphetamine']);
same('anorectic pulmonary hypertension',ANO.filter(i=>serious(i,/pulmonary hypertension/i)),ANO);
A2.forEach(i=>{if(!/6 to 17/.test(BY[i].indications.approved.join(' '))||!/taper/i.test(BY[i].dose.notes.join(' ')))err.push('alpha-2 '+i);});
const old=L.classes[ID];if(old&&!process.argv.includes('--force')&&[old].concat(Object.values(old)).some(x=>x&&x.status==='reviewed'))err.push('reviewed content; use --force');
if(err.length){console.error(err.join('\n'));process.exit(1);}
// --keep (with --force): a correction Isay has approved keeps the status and review date already in data/learn.js
if(old&&process.argv.includes('--keep'))[[lesson,old]].concat(['monitoring','interactions','special','cases','mnemonics'].map(k=>[lesson[k],old[k]||{}])).forEach(([n,o])=>{if(o.status){n.status=o.status;n.reviewed=o.reviewed;}});
L.classes[ID]=lesson;
const f=path.join(root,'data/learn.js'),head=fs.readFileSync(f,'utf8').split('window.PD_LEARN')[0];
fs.writeFileSync(f,head+'window.PD_LEARN = '+JSON.stringify(L,null,1)+';\n');console.log('ok',ALL.length,'drugs,',qs.length,'questions');
