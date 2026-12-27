// Learn pass 3 content: Drugs for substance use disorders, a whole-class lesson (opioid agonists, opioid antagonists,
// alcohol medicines and thiamine, alpha-2 agonists, smoking cessation). Substances of use (class substances) are not in it.
// Run from PsychDrugs/:
//   node ../pd-dev/tools/learn/pass3_substance.js [--live]            first run; --live writes a NEW lesson as reviewed today (Manila time), else draft
//   node ../pd-dev/tools/learn/pass3_substance.js --force [--keep]    rewrite; --keep: keep the statuses and dates found, for corrections Isay approved
// Writes classes['substance'] into data/learn.js. Every line comes from the reviewed entries named in `from`
//. Refuses to overwrite a lesson or part marked reviewed unless --force.
const fs=require('fs'),path=require('path');global.window={};const root=process.cwd();
['drugs','learn','library','library-more'].forEach(f=>require(path.join(root,'data',f+'.js')));
const D=window.PD,L=window.PD_LEARN,LIB=window.PD_LIB,ID='substance',TP='Drugs for substance use disorders',BY={},err=[];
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
const AGO=['methadone','buprenorphine','buprenorphine-naloxone','buprenorphine-er','morphine','fentanyl','tramadol'],ANT=['naloxone','nalmefene','naltrexone','naltrexone-er'];
const ALC=['acamprosate','disulfiram','thiamine'],A2=['clonidine','lofexidine','guanfacine'],SMO=['nicotine','varenicline'];
const BUP=['buprenorphine','buprenorphine-naloxone','buprenorphine-er'],FULL=['methadone','morphine','fentanyl','tramadol'],NTX=['naltrexone','naltrexone-er'],REV=['naloxone','nalmefene'];
const INJ=['buprenorphine','buprenorphine-er'],BOX=['methadone','buprenorphine','buprenorphine-er','morphine','fentanyl','tramadol','disulfiram'];
const boxed={sharedLabel:'No shared box',shared:'There is **no box for the whole class**. 7 of the 19 entries here have a US boxed warning. The four mu-agonist opioids overlap (**addiction, abuse and misuse**, **life-threatening respiratory depression**, **benzodiazepines and other depressants**) but their boxes are not the same, the buprenorphine injections have a different one, and disulfiram has its own. **No box does not mean no serious risk**: sublingual buprenorphine can depress breathing, naltrexone leaves a risk of fatal overdose when the block fades, and lofexidine can prolong the QT interval.',
 exceptions:[{drugs:['methadone'],text:'Addiction, abuse and misuse; life-threatening respiratory depression; accidental ingestion; benzodiazepines and other depressants; neonatal opioid withdrawal syndrome; **life-threatening QT prolongation**; CYP450 interactions; and the conditions for giving it for opioid addiction (opioid treatment programme).'},
  {drugs:['morphine'],text:'Addiction, respiratory depression, depressants, accidental ingestion, neonatal withdrawal. Also: **swallow extended-release tablets whole**, **mg and mL mix-ups** with oral solution, and delayed respiratory depression after epidural or intrathecal use.'},
  {drugs:['fentanyl'],text:'Addiction, respiratory depression, depressants and **CYP3A4** (adding an inhibitor or stopping an inducer can cause fatal overdose). Patch: **accidental exposure can kill**, **external heat** raises absorption, neonatal withdrawal.'},
  {drugs:['tramadol'],text:'Addiction, respiratory depression, depressants, accidental ingestion, neonatal withdrawal, CYP450 interactions. **Children**: ultra-rapid metabolism can be fatal; contraindicated under 12, and under 18 after tonsil or adenoid surgery.'},
  {drugs:INJ,text:'**The injections only** (Sublocade, Brixadi): **serious harm or death if injected into a vein**; available only through a REMS. The sublingual tablets and film have no box.'},
  {drugs:['disulfiram'],text:'**Never give it to a patient who is intoxicated, or without the patient\'s full knowledge.** The physician should instruct relatives.'}],
 none:ALL.filter(i=>!BOX.includes(i)),sources:src(BOX)};

const M=(n,title,text,drugs,more)=>({id:'su-mk-'+String(n).padStart(2,'0'),title,text,drugs,sources:src(drugs).concat(more||[])});
const mustKnow=[
 M(1,'Three actions at the mu receptor','**Mu agonists** switch the receptor on: methadone (a full agonist) treats {{opioid use disorder}} and severe pain; morphine (also full), fentanyl and tramadol are labelled for {{pain}}. Fentanyl is not a treatment for opioid use disorder, and in the US nor is morphine. **Buprenorphine** is a {{partial agonist}} for opioid use disorder. **Antagonists** block it: naloxone and nalmefene {{reverse overdose}}, and naltrexone helps {{prevent relapse}} after detoxification and treats alcohol dependence.',['methadone','morphine','fentanyl','tramadol','buprenorphine','naloxone','nalmefene','naltrexone']),
 M(2,'Methadone','In the US, treatment of opioid addiction is dispensed only by certified {{opioid treatment programmes}}, by mouth (some exceptions). First dose a single 20 to 30 mg, supervised, not above {{30 mg}}; label: day 1 should not ordinarily exceed {{40 mg}} (2024 federal cap 50 mg unless a reason is documented; use less when tolerance is likely low; guideline figures are in the study guide). **Start low, titrate slowly**: respiratory depression can be fatal. Half-life {{8 to 59 hours}}. {{QT prolongation}}, mostly, not only, above 200 mg a day. {{CYP inhibitors}}, or stopping an inducer, raise levels. {{Benzodiazepines}} and other depressants can kill.',['methadone']),
 M(3,'Buprenorphine: the first dose','Wait for objective {{moderate withdrawal}} (combination labels: at least {{6 hours}} after a short-acting opioid; that figure is not for methadone or other {{long-acting}} opioids, where buprenorphine alone is used on days 1 and 2, generally at least 24 hours after the last dose; hours alone do not make it safe). Given too early it can cause {{precipitated withdrawal}}. It has a {{ceiling}} on its effects, but breathing can still fail, especially with {{benzodiazepines or alcohol}}; people not used to opioids have died, and accidental ingestion by a {{child}} can be fatal.',['buprenorphine','buprenorphine-naloxone']),
 M(4,'Naloxone in the combination, and the injections','Naloxone is poorly absorbed {{under the tongue}} and is there to deter {{injection}}. Sublocade and Brixadi are subcutaneous depots, given by a {{healthcare provider}} under a {{REMS}} and never dispensed to the patient. The box: {{intravenous}} injection can cause serious harm or death. Both need a {{transmucosal}} buprenorphine dose first, or existing buprenorphine treatment.',['buprenorphine','buprenorphine-naloxone','buprenorphine-er']),
 M(5,'Naltrexone','The patient must be {{opioid-free}} first: at least {{7 to 10 days}} after short-acting opioids, and up to {{2 weeks}} after buprenorphine or methadone. Tolerance falls, so a lapse after stopping or a {{missed injection}} can be fatal. Do not use it in acute hepatitis or liver failure, and stop if {{acute hepatitis}} appears. Tablets are daily; the injection is every {{4 weeks}}.',NTX),
 M(6,'Naloxone and nalmefene','Both can cause {{precipitated withdrawal}}. Support airway and breathing, {{call emergency services}} or senior help, and follow the hospital protocol or poison centre. Naloxone can {{wear off}} before the opioid does, so {{repeat}} it if drowsiness or slow breathing returns and keep the person {{under observation}}. Nalmefene is {{longer-acting}}, but breathing can still fail again. With {{buprenorphine}}, reversal may be incomplete.',REV),
 M(7,'Opioid painkillers','Morphine, fentanyl and tramadol are boxed for addiction and {{respiratory depression}}, made worse by {{benzodiazepines}} and other depressants. Fentanyl patches are only for {{opioid-tolerant}} patients, never near external {{heat}}, and a used or unused patch stuck to or mouthed by a child can kill. All three can cause {{serotonin syndrome}} with serotonergic drugs. Tramadol adds {{seizures}}, even at recommended doses, and its effect and toxicity depend on {{CYP2D6}}; it is contraindicated under 12.',['morphine','fentanyl','tramadol']),
 M(8,'Alcohol: acamprosate, disulfiram, thiamine','Acamprosate needs a lower dose at CrCl 30 to 50 and is contraindicated at {{30}} or below. Disulfiram: never if intoxicated or without {{full knowledge}}; wait at least {{12 hours}} (US label) after alcohol. Its reaction with alcohol can be fatal, up to 14 days after the last dose; it can cause {{liver failure}}. Thiamine: anyone at risk who gets {{glucose}} needs it (ASAM 2020: either order or together; EFNS: before); {{never hold back glucose}} in hypoglycaemia. Suspected Wernicke: {{parenteral}} first, then oral; for this or hypoglycaemia, call for senior help and follow the hospital protocol.',['acamprosate','disulfiram','thiamine']),
 M(9,'Alpha-2 agonists in opioid withdrawal','{{Lofexidine}} is the one labelled for it; clonidine and guanfacine are {{off-label}}, with weak evidence for guanfacine. Watch for {{low blood pressure}} and {{slow pulse}}. Do not stop suddenly: {{rebound}} hypertension can follow. Lofexidine also prolongs the {{QT interval}}, and it does not treat opioid use disorder. Tolerance falls during withdrawal, so going back to opioids can cause fatal overdose.',A2),
 M(10,'Stopping smoking','A patch plus a {{fast-acting}} form beats one form. Varenicline can start {{a week before}} the quit date (or the quit day can fall between days 8 and 35); {{nausea}} is its main side effect. Its neuropsychiatric box was removed in 2016, but {{mood and behaviour}} still need watching. Lower the dose in severe {{kidney}} impairment. Stopping smoking raises {{clozapine}} and olanzapine levels, because {{tobacco smoke}}, not nicotine, lowers them.',SMO)];

const mk=n=>'su-mk-'+String(n).padStart(2,'0');
const questions=[
 Q('su-q-01','pre','Mechanism','Which of these is a partial agonist at the mu opioid receptor?','Buprenorphine',[['Methadone','A full mu agonist.'],['Naltrexone','An opioid antagonist.'],['Morphine','A full agonist, mainly at the mu receptor.']],'It relieves withdrawal and craving with a ceiling on its effects, but can still depress breathing.',['buprenorphine','methadone','naltrexone','morphine'],{mk:mk(1)}),
 Q('su-q-02','pre','Before starting','Which of these needs the patient to be opioid-free before the first dose?','Naltrexone',[['Methadone','A full agonist used for opioid addiction maintenance and detoxification.'],['Acamprosate','It needs abstinence from alcohol; its entry asks for no opioid-free period.'],['Lofexidine','It eases withdrawal while opioids are stopped abruptly.']],'Otherwise withdrawal can be precipitated.',['naltrexone','methadone','acamprosate','lofexidine'],{mk:mk(5)}),
 Q('su-q-03','pre','Boxed warnings','The box on the buprenorphine injections is about which danger?','Injection into a vein',[['QT prolongation','That is in the methadone tablet box.'],['Heat on the skin','That is in the fentanyl patch box.'],['Use while drunk','That is the disulfiram box.']],'Both injections can block vessels if given IV.',['buprenorphine-er','methadone','fentanyl','disulfiram'],{mk:mk(4)}),
 Q('su-q-04','pre','Kidney','Which alcohol medicine is contraindicated at a creatinine clearance of 30 or below?','Acamprosate',[['Disulfiram','Its entry advises caution in nephritis, with no numbers.'],['Naltrexone','Its tablets carry a caution in kidney impairment.'],['Thiamine','The UK injection entry gives no dose change.']],'It is cleared by the kidneys unchanged.',['acamprosate','disulfiram','naltrexone','thiamine'],{mk:mk(8)}),
 Q('su-q-05','pre','Smoking','What lowers clozapine levels in someone who smokes?','Tobacco smoke',[['The nicotine','Nicotine replacement does not keep levels down.'],['Stopping smoking','That raises the levels.'],['Varenicline','It helps people stop smoking; no entry here says it lowers clozapine.']],'Smoke induces CYP1A2, so levels rise after quitting.',['nicotine','varenicline'],{mk:mk(10)}),

 Q('su-q-06','post','Mechanism','Which drug blocks opioid receptors and is used for alcohol dependence and opioid relapse prevention?','Naltrexone',[['Methadone','A full agonist: it switches the receptor on.'],['Buprenorphine','A partial agonist, not a blocker alone.'],['Acamprosate','A glutamate and GABA modulator for alcohol abstinence.']],'It gives no opioid effect of its own.',['naltrexone','methadone','buprenorphine','acamprosate'],{mk:mk(1)}),
 Q('su-q-07','post','Methadone','What does the methadone label say the first day should not ordinarily exceed?','40 mg',[['20 mg','20 to 30 mg is the single first dose.'],['80 mg','80 to 120 mg a day is where maintenance stability is most often reached.'],['200 mg','QT cases were mostly above 200 mg a day.']],'The 2024 federal rule caps day 1 at 50 mg, with more only with a documented reason.',['methadone'],{mk:mk(2)}),
 Q('su-q-08','post','First dose','A man used a short-acting opioid 2 hours ago and asks to start buprenorphine-naloxone. What does the entry say?','Wait for moderate withdrawal',[['Give a half dose now','Even a smaller early dose does not meet the wait.'],['Give naloxone first','The entry asks for waiting, not an antagonist.'],['Start the full dose right away','Given too early it can precipitate withdrawal.']],'Objective moderate withdrawal, at least 6 hours after the last use.',['buprenorphine-naloxone'],{mk:mk(3),kind:'case'}),
 Q('su-q-09','post','Injections','Who gives the extended-release buprenorphine injections?','A healthcare provider',[['The patient, at home','They are never dispensed to the patient.'],['A relative who is trained','The entry names a healthcare provider.'],['The patient, while watched','Self-injection is not how they are given.']],'They are dispensed under a REMS.',['buprenorphine-er'],{mk:mk(4)}),
 Q('su-q-10','post','Missed dose','A woman misses her monthly naltrexone injection and uses her old heroin dose. What risk does the entry stress?','Fatal overdose',[['Liver failure','Hepatitis is a naltrexone warning, but not the risk of a lapse.'],['A strong high only','The risk is not limited to a stronger effect.'],['Rebound pressure','Rebound hypertension follows stopping alpha-2 agonists.']],'Tolerance is low after a missed dose.',['naltrexone-er'],{mk:mk(5),kind:'case'}),
 Q('su-q-11','post','Overdose','A man wakes after naloxone for a methadone overdose. What does the entry say?','Keep watching him',[['He can now go home','Long-acting opioids outlast naloxone.'],['Give naltrexone now','Naltrexone is not an overdose rescue drug.'],['Start disulfiram','Disulfiram is for alcohol dependence.']],'Breathing depression can return; repeat naloxone as needed, call for senior help and follow the hospital protocol or poison centre.',['naloxone','methadone'],{mk:mk(6),kind:'case'}),
 Q('su-q-12','post','Patch','What can raise the amount of fentanyl absorbed from a patch?','External heat',[['A CYP3A4 inducer','Inducers lower fentanyl levels.'],['A full stomach','A patch does not go through the stomach.'],['Stopping smoking','That raises clozapine and olanzapine levels.']],'No heating pads, saunas, hot baths or sunbathing.',['fentanyl','nicotine'],{mk:mk(7)}),
 Q('su-q-13','post','Disulfiram','A man arrives intoxicated and his family asks to start disulfiram. What does the label say?','Do not give it',[['Start at half dose','The box bars it at any dose while intoxicated.'],['Give it at bedtime','Bedtime is a timing choice after the alcohol-free wait.'],['Wait for withdrawal','That is the rule before buprenorphine, not the disulfiram rule.']],'It also needs at least 12 hours without alcohol.',['disulfiram','buprenorphine'],{mk:mk(8),kind:'case'}),
 Q('su-q-14','post','Withdrawal','Which drug is labelled to ease opioid withdrawal and allow abrupt stopping?','Lofexidine',[['Clonidine','Its opioid withdrawal use is off-label.'],['Guanfacine','Off-label for withdrawal, on weak evidence.'],['Varenicline','It is for stopping smoking.']],'It is used for up to 14 days; watch blood pressure, pulse and QT.',['lofexidine','clonidine','guanfacine','varenicline'],{mk:mk(9)}),
 Q('su-q-15','post','Clozapine','A man on clozapine stops smoking and uses a nicotine patch. What happens to clozapine levels?','They rise',[['They fall','Smoking lowers levels, so stopping raises them.'],['They stay the same','The patch does not keep levels down.'],['Only olanzapine rises','Clozapine rises too.']],'Watch levels and side effects in the first week.',['nicotine'],{mk:mk(10),kind:'case'}),

 Q('su-q-16','retest','Breathing','In the app\'s profiles, which of these four is rated lowest for breathing depression?','Naltrexone',[['Methadone','Rated high.'],['Buprenorphine','Rated moderate.'],['Tramadol','Rated moderate.']],'Low rating is not safety: after the block fades, opioid overdose can be fatal.',['naltrexone','methadone','buprenorphine','tramadol'],{mk:mk(5),cmp:'resp'}),
 Q('su-q-17','retest','CYP2D6','Which painkiller is changed by CYP2D6 into a much stronger mu binder?','Tramadol',[['Morphine','Mainly glucuronidated, not CYP dependent.'],['Fentanyl','Metabolised mainly by CYP3A4.'],['Methadone','Several CYPs break it down; no stronger binder is named.']],'The product is M1.',['tramadol','morphine','fentanyl','methadone'],{mk:mk(7)}),
 Q('su-q-18','retest','QT','Which of these carries a boxed warning for QT prolongation?','Methadone',[['Morphine','Its box does not name QT.'],['Lofexidine','It prolongs QT but has no box.'],['Fentanyl','Its box does not name QT.']],'Cases were mostly above 200 mg a day.',['methadone','morphine','lofexidine','fentanyl'],{mk:mk(2)}),
 Q('su-q-19','retest','Thiamine','An at-risk drinker is hypoglycaemic and thiamine is not yet at hand. What does the entry say?','Do not delay the glucose',[['Wait for the thiamine','Glucose is never held back in hypoglycaemia.'],['Give oral thiamine, then wait','Oral thiamine is not a reason to delay glucose.'],['Withhold glucose today','This would leave hypoglycaemia untreated.']],'Give thiamine as well; ASAM 2020 allows either order or together. Call for senior help and follow the hospital protocol.',['thiamine'],{mk:mk(8),kind:'case'}),
 Q('su-q-20','retest','Stopping','What can sudden stopping of clonidine cause?','Rebound hypertension',[['Precipitated withdrawal','That follows antagonists or early buprenorphine.'],['Serotonin syndrome','That is listed for serotonergic opioids and drugs.'],['QT prolongation','That is listed for methadone and lofexidine, not for stopping clonidine.']],'Taper over 2 to 4 days.',['clonidine','methadone','lofexidine'],{mk:mk(9)}),
 Q('su-q-21','retest','Varenicline','Which is the main side effect of varenicline?','Nausea',[['Bradycardia','That is listed for alpha-2 agonists.'],['Constipation','Listed, but less often than the main one.'],['Liver failure','That is a disulfiram warning.']],'30% on 1 mg twice a day against 10% on placebo.',['varenicline','disulfiram','clonidine'],{mk:mk(10)}),
 Q('su-q-22','retest','Reversal','Reversal with naloxone may be incomplete for which opioid?','Buprenorphine',[['Morphine','Naloxone reverses it, though it may wear off first.'],['Methadone','The concern is that methadone outlasts naloxone.'],['Fentanyl','Repeat doses may be needed; the entry names partial agonists for incomplete reversal.']],'Larger or repeated doses and ventilatory support may be needed: call for senior help and follow the hospital protocol or poison centre.',['buprenorphine','naloxone','morphine','methadone','fentanyl'],{mk:mk(6)}),
 Q('su-q-23','retest','Morphine','What does the morphine entry say about treating opioid use disorder?','Not so used in the US',[['It is first-line','The entry says it is not a treatment for this in the US.'],['It is boxed for it','The box does not concern this use.'],['Only in certified programmes','That is the US rule for methadone for opioid addiction.']],'In the US it is not a treatment for this. A 2024 Canadian guideline offers slow-release oral morphine second-line; low-certainty data suggest higher mortality.',['morphine','methadone'],{mk:mk(1)})];

const AC=ids=>src(ids);
const receptors=[
 {target:'Mu opioid receptor (agonist)',effect:'Pain relief and, with methadone, treatment of opioid dependence; breathing depression and dependence',dim:null,note:'Methadone and morphine (full agonists), fentanyl, and tramadol (whose M1 product binds much more strongly).',sources:AC(FULL)},
 {target:'Mu opioid receptor (partial agonist)',effect:'Less withdrawal and craving, with a ceiling on effects; breathing can still fail, especially with other depressants or in people not used to opioids',dim:null,note:'Buprenorphine, alone, with naloxone or as a depot. It can precipitate withdrawal if started too early.',sources:AC(BUP)},
 {target:'Opioid receptors (antagonist)',effect:'Opioid effects are blocked or reversed; withdrawal can be precipitated',dim:null,note:'Naloxone and nalmefene (overdose), naltrexone tablets and injection (relapse prevention and alcohol dependence); nalmefene 18 mg tablets (EU and UK, to reduce drinking).',sources:AC(ANT)},
 {target:'Noradrenaline and serotonin reuptake (weakly inhibited)',effect:'Serotonin syndrome risk with other serotonergic drugs',dim:null,note:'Tramadol, which is also a mu agonist.',sources:AC(['tramadol'])},
 {target:'Alpha-2 adrenergic receptor (agonist)',effect:'Calmer autonomic signs of withdrawal, with low blood pressure and slow pulse',dim:null,note:'Clonidine, lofexidine and guanfacine (alpha-2A). They are not opioids.',sources:AC(A2)},
 {target:'Nicotinic acetylcholine receptor (agonist)',effect:'Eases nicotine withdrawal and craving; raises dopamine in the reward pathway',dim:null,note:'Nicotine replacement (including at alpha-4 beta-2 receptors).',sources:AC(['nicotine'])},
 {target:'Nicotinic acetylcholine receptor (partial agonist)',effect:'Aid to stopping smoking; nausea and abnormal dreams',dim:null,note:'Varenicline.',sources:AC(['varenicline'])},
 {target:'Acetaldehyde dehydrogenase (blocked)',effect:'A severe, unpleasant reaction if alcohol is drunk',dim:null,note:'Disulfiram.',sources:AC(['disulfiram'])},
 {target:'No receptor target: cofactor for carbohydrate metabolism',effect:'Replaces thiamine and corrects the deficiency behind Wernicke disease and beriberi',dim:null,note:'Thiamine.',sources:AC(['thiamine'])},
 {target:'Glutamate and GABA signalling (modulated)',effect:'Helps keep abstinence after drinking has stopped',dim:null,note:'Acamprosate. The mechanism is not fully understood.',sources:AC(['acamprosate'])}];

const monitoring=draft({tracks:[
 {id:'mtd',label:'Methadone',title:'Methadone: start, then maintain',steps:[
   {when:'Before starting',what:'**Current opioid use and tolerance**; give only with withdrawal symptoms and no sedation or intoxication; **benzodiazepines and other CNS depressants**; QT risk factors (low potassium or magnesium, cardiac hypertrophy, diuretics, conduction abnormalities, other **QT drugs**); **breathing**, severe asthma, bowel obstruction; other medicines for CYP and serotonin interactions'},
   {when:'Day 1',what:'**Supervised** single first dose of 20 to 30 mg, not above **30 mg**; look again at 2 to 4 hours; label: the day should not ordinarily exceed **40 mg**; **use less if tolerance is likely low** (it may be lost after more than 5 days without opioids)'},
   {when:'Start and titration',what:'Close watch for **sedation and breathing**, which is depressed later and for longer than pain is relieved; steady state takes 3 to 5 days'},
   {when:'ECG',what:'The entry states **no schedule**; watch closely if there are QT risk factors; guidelines differ: see the study guide'},
   {when:'Every change of medicines',what:'Check **CYP and QT** interactions, including stopping an inducer'},
   {when:'Safety at home',what:'**Safe storage**; tell patient and carers about naloxone or nalmefene and strongly consider prescribing it; naloxone wears off sooner than methadone, so the person still needs emergency care and watching'}],from:['methadone']},
 {id:'bup',label:'Sublingual buprenorphine',title:'Buprenorphine: start and maintenance',steps:[
   {when:'Before the first dose',what:'**Objective moderate withdrawal**; time and type of the last opioid; on methadone or other long-acting opioids, buprenorphine alone for induction, generally not less than 24 hours after the last dose (hours alone do not make it safe)'},
   {when:'Before and periodically',what:'**Liver tests**'},
   {when:'Throughout',what:'**Sedation and breathing**, benzodiazepines and alcohol; QTc risk factors'},
   {when:'Visits',what:'Weekly in the first month (monthly may do once stable); **urine drug testing**'},
   {when:'Mouth',what:'**Dental check-ups**; after the dose dissolves, rinse, swallow and wait at least 1 hour before brushing'},
   {when:'Liver impairment',what:'Severe: **avoid the combination**; moderate: not for induction'},
   {when:'Overdose rescue',what:'Offer **naloxone**'}],from:['buprenorphine','buprenorphine-naloxone']},
 {id:'inj',label:'Injections',title:'Buprenorphine and naltrexone injections',head:['When or what','What to do'],steps:[
   {when:'Buprenorphine: before',what:'Transmucosal dose first (or existing treatment); if new to buprenorphine, give it only in **objective withdrawal**; **liver tests**; QT risk factors; Brixadi: latex allergy'},
   {when:'Buprenorphine: after',what:'Watch **breathing**, **withdrawal and sedation**; liver tests at baseline, then monthly on Sublocade and periodically on Brixadi; injection site for infection or tampering'},
   {when:'Buprenorphine: never',what:'**Never IV**; a healthcare provider gives it under the REMS'},
   {when:'Buprenorphine: after stopping',what:'Watch for **withdrawal for several months**'},
   {when:'Naltrexone: before each start or restart',what:'Confirm **opioid-free** (history, urine screen, naloxone challenge if needed)'},
   {when:'Naltrexone: follow-up',what:'**Injection site** (severe reactions may need surgery); liver tests and hepatitis signs; **mood and suicidal thoughts**'},
   {when:'Naltrexone: every injection',what:'Teach **overdose risk** and how to get naloxone or nalmefene'}],from:['buprenorphine','buprenorphine-er','naltrexone-er']},
 {id:'ntx',label:'Naltrexone tablets',title:'Naltrexone tablets',steps:[
   {when:'Before the first dose',what:'**Opioid-free** at least 7 to 10 days (up to 2 weeks after buprenorphine or methadone); urine screen or naloxone challenge if in doubt'},
   {when:'Liver',what:'**Not in acute hepatitis or liver failure**. Stop and investigate for **dark urine, jaundice, abdominal pain**; single doses above 50 mg carry more liver risk'},
   {when:'At every visit',what:'**Mood and suicidal thoughts**'},
   {when:'Pain or surgery',what:'**Opioid painkillers may not work** and are contraindicated with it; trying to override the block is dangerous. Use regional or non-opioid pain relief.'},
   {when:'After stopping or missed doses',what:'**Overdose risk**: counsel on it and on reversal drugs'}],from:['naltrexone','naltrexone-er']},
 {id:'dis',label:'Disulfiram',title:'Disulfiram: consent, liver and hidden alcohol',steps:[
   {when:'Before starting',what:'**Full knowledge**, not intoxicated, at least **12 hours** without alcohol (US label); severe heart muscle disease, coronary occlusion and psychoses are contraindications'},
   {when:'Liver',what:'**Liver tests** at baseline and follow-up (label suggests 10 to 14 days); blood count and chemistry'},
   {when:'During treatment',what:'Watch for **psychosis, neuritis** and signs of hepatitis'},
   {when:'Daily life',what:'Identification card; avoid **hidden alcohol** (sauces, vinegars, cough mixtures, tonics, aftershave lotions, back rubs)'},
   {when:'After the last dose',what:'Reactions can still happen for up to **14 days**'}],from:['disulfiram']},
 {id:'aca',label:'Acamprosate, thiamine',title:'Acamprosate and thiamine',head:['Drug and when','What to follow'],steps:[
   {when:'Acamprosate: before and during',what:'**Kidney function**, especially in older patients; abstinent at the start'},
   {when:'Acamprosate: throughout',what:'**Mood and suicidal thoughts**; tell family and carers'},
   {when:'Thiamine: at risk and getting glucose',what:'**Give thiamine** (EFNS: before carbohydrate; ASAM 2020: either order or together). **Never hold back glucose** in hypoglycaemia'},
   {when:'Thiamine: by injection',what:'**Anaphylaxis** is rare but can be fatal: have resuscitation facilities and watch for sneezing, wheeze or collapse. Do not withhold it over this fear when Wernicke is possible. If anaphylaxis happens, call for senior help and follow the hospital protocol'},
   {when:'Thiamine: Pabrinex',what:'IV product **IV only**, IM product **IM only**'}],from:['acamprosate','thiamine']},
 {id:'a2',label:'Alpha-2 agonists',title:'Alpha-2 agonists in opioid withdrawal',steps:[
   {when:'Before starting (lofexidine)',what:'**Avoid** with congenital long QT, severe coronary insufficiency, recent MI, cerebrovascular disease, chronic renal failure or marked bradycardia; **ECG** with heart failure, bradyarrhythmia, liver or kidney impairment, methadone or other QT drugs; correct electrolytes first'},
   {when:'Clonidine patch',what:'**Remove the patch** before MRI, cardioversion or defibrillation'},
   {when:'Before doses and with changes',what:'**Blood pressure and pulse**; dizziness, fainting'},
   {when:'Throughout',what:'**Sleepiness**; rise slowly; care with driving; keep hydrated'},
   {when:'Stopping',what:'**Taper** (clonidine and lofexidine over 2 to 4 days); guanfacine rebound can come 2 to 4 days later'},
   {when:'At discharge',what:'**Overdose education**: tolerance has fallen, and restarting opioids can be fatal'}],from:A2},
 {id:'smo',label:'Stopping smoking',title:'Smoking cessation',steps:[
   {when:'Nicotine: before',what:'Heart disease, recent heart attack, arrhythmia, angina, high blood pressure, ulcer, diabetes, seizures, overactive thyroid, pheochromocytoma: **get medical advice**'},
   {when:'Nicotine: during',what:'Cigarettes used, craving and technique; add a **fast-acting form** if craving persists'},
   {when:'Varenicline: during and on stopping',what:'**Mood, behaviour and suicidal thoughts**: stop and call at once; rash or face swelling: stop'},
   {when:'Varenicline: kidneys',what:'Renal function in older patients and kidney disease; lower dose if severe'},
   {when:'On clozapine',what:'**Levels and side effects** in the first week after quitting, and again if smoking restarts'},
   {when:'Other medicines',what:'Olanzapine, theophylline, warfarin (INR), insulin, propranolol and methadone may need checking; benzodiazepines may sedate more'}],from:SMO},
 {id:'od',label:'Overdose reversal',title:'Opioid overdose: recognise, reverse, keep watching',head:['Step','What to do'],steps:[
   {when:'Signs',what:'**Slow or stopped breathing**, unresponsiveness or coma, pinpoint pupils (may widen with low oxygen)'},
   {when:'First actions',what:'No pulse or no normal breathing: start CPR and call the resuscitation team. Otherwise **airway and breathing**; **naloxone** (or nalmefene), which must not delay CPR or ventilation; call for senior help and follow the hospital protocol or poison centre'},
   {when:'No response or drowsiness returns',what:'**Repeat** the antagonist; with no response after repeated doses, question the diagnosis; call for senior help and follow the hospital protocol or poison centre'},
   {when:'Afterwards',what:'**Stay and observe**: the opioid can outlast the antagonist; after a fentanyl patch overdose monitor at least 72 to 96 hours'},
   {when:'Patches',what:'**Remove all patches**'},
   {when:'Waking up',what:'**Withdrawal** can be precipitated in dependent people; check blood pressure and heart rhythm; in newborns of dependent mothers it can be life-threatening'},
   {when:'Tramadol or buprenorphine',what:'Tramadol: the overdose can cause **seizures**, and naloxone may raise that risk: call senior help early and follow the hospital protocol or poison centre. Buprenorphine: reversal may be **incomplete** and breathing support may be needed: call for senior help and follow the hospital protocol or poison centre'}],from:REV.concat(['fentanyl','morphine','tramadol'])}],
 questions:[
 Q('su-mon-1','part','Monitoring','What does the methadone entry say about an ECG schedule?','None is stated',[['Every week'],['Before each dose'],['Once a year only']],'It asks for close monitoring during start and titration, especially with QT risk factors.',['methadone']),
 Q('su-mon-2','part','Monitoring','Which test does the entry ask for before buprenorphine and again periodically?','Liver function tests',[['Serum drug levels'],['Serum lipid tests'],['Thyroid function']],'Sublocade: baseline and monthly.',['buprenorphine']),
 Q('su-mon-3','part','Monitoring','A woman is due her next naltrexone injection after missing one. What is checked first?','That she is opioid-free',[['That her ECG is normal'],['That her sodium is normal'],['That she has had glucose']],'Opioid-free status is confirmed before every start or restart.',['naltrexone-er'],{kind:'case'}),
 Q('su-mon-4','part','Monitoring','Which function is checked before and during acamprosate?','Kidney function',[['Liver function'],['Thyroid function'],['Lung function']],'It is cleared by the kidneys.',['acamprosate']),
 Q('su-mon-5','part','Monitoring','A man on lofexidine feels faint. What is checked before the next dose?','Blood pressure and pulse',[['Liver and kidney tests'],['Urine pH and volume'],['Weight and height']],'Reduce, delay or skip the next dose and call the prescriber.',['lofexidine'],{kind:'case'}),
 Q('su-mon-6','part','Monitoring','A man on varenicline becomes agitated and low. What does the entry say?','Stop and call at once',[['Add a nicotine patch'],['Finish the 12 weeks'],['Take it with a meal']],'Neuropsychiatric events need the drug stopped and the prescriber called.',['varenicline'],{kind:'case'})]});

const interactions=draft({lead:'The pairs worth knowing by heart. Each drug page lists more.',pairs:[
 {a:'Opioid agonists, including buprenorphine',b:'benzodiazepines, alcohol and other CNS depressants',text:'**Sedation, respiratory depression, coma and death**.',dir:'risk',from:AGO},
 {a:'Morphine or tramadol',b:'MAOIs',text:'**Contraindicated**, also within 14 days of one.',dir:'no',from:['morphine','tramadol']},
 {a:'Buprenorphine products or fentanyl',b:'MAOIs',text:'**Not recommended**, also within 14 days of stopping one.',dir:'no',from:BUP.concat(['fentanyl'])},
 {a:'Methadone, morphine, fentanyl, tramadol or buprenorphine products',b:'SSRIs, SNRIs, tricyclics and other serotonergic drugs',text:'**Serotonin syndrome** (methadone: avoid MAOIs within 14 days). With tramadol, SSRIs and tricyclics also add **seizure** risk.',dir:'risk',from:FULL.concat(BUP)},
 {a:'Methadone',b:'inhibitors of CYP3A4, 2B6, 2C19, 2C9 or 2D6',text:'Levels **rise**; watch breathing and sedation, as overdose can be fatal.',dir:'up',from:['methadone']},
 {a:'Methadone',b:'rifampicin, carbamazepine, phenytoin, phenobarbital or St John\'s wort (inducers)',text:'Levels **fall** (withdrawal). **Stopping** one raises them and can cause **fatal breathing depression**.',dir:'risk',from:['methadone']},
 {a:'Methadone',b:'antivirals such as efavirenz, nevirapine or ritonavir-boosted protease inhibitors',text:'Levels **can fall**: watch for withdrawal. Do not assume a protease inhibitor raises them.',dir:'down',from:['methadone']},
 {a:'Buprenorphine products',b:'CYP3A4 inhibitors or inducers',text:'Inhibitors **raise** levels; inducers such as rifampicin or carbamazepine **lower** them. Monitor and adjust.',dir:'risk',from:BUP},
 {a:'Fentanyl',b:'CYP3A4 inhibitors, including grapefruit juice',text:'Levels **rise**, which can be fatal. Inducers lower them, and **stopping an inducer raises** them.',dir:'up',from:['fentanyl']},
 {a:'Tramadol',b:'fluoxetine, paroxetine or bupropion (CYP2D6 inhibitors)',text:'More tramadol and **less M1**; stopping the inhibitor can cause opioid toxicity.',dir:'risk',from:['tramadol']},
 {a:'Tramadol',b:'carbamazepine',text:'**Not recommended**: inducers lower levels.',dir:'no',from:['tramadol']},
 {a:'Methadone, morphine, fentanyl or tramadol',b:'buprenorphine or other partial or mixed opioids',text:'**Avoid**. Risk of less pain relief or **precipitated withdrawal**.',dir:'no',from:FULL},
 {a:'Naloxone or nalmefene',b:'buprenorphine',text:'Reversal **may be incomplete**; larger or repeated doses and breathing support may be needed. Call for senior help and follow the hospital protocol or poison centre.',dir:'risk',from:REV},
 {a:'Naltrexone',b:'opioid medicines, including some cough and diarrhoea remedies',text:'**Contraindicated** with opioid painkillers; they are blocked, and trying to override the block is dangerous.',dir:'no',from:NTX},
 {a:'Nalmefene tablet (Selincro)',b:'opioids, including methadone and buprenorphine',text:'**Contraindicated**. Stop it 1 week before planned opioid use.',dir:'no',from:['nalmefene']},
 {a:'Methadone',b:'other QT-prolonging drugs, including lofexidine',text:'**QT effects add up**: caution and ECG.',dir:'risk',from:['methadone','lofexidine']},
 {a:'Lofexidine',b:'oral naltrexone',text:'Naltrexone may **work less well** if taken within 2 hours of lofexidine.',dir:'down',from:['lofexidine']},
 {a:'Lofexidine',b:'paroxetine and other CYP2D6 inhibitors',text:'Lofexidine exposure **rises** (about 28% with paroxetine).',dir:'up',from:['lofexidine']},
 {a:'Clonidine',b:'beta-blockers, digoxin, diltiazem or verapamil',text:'**Bradycardia and AV block**: monitor heart rate.',dir:'risk',from:['clonidine']},
 {a:'Clonidine, lofexidine or guanfacine',b:'alcohol and other sedatives',text:'**Sedation adds up**.',dir:'risk',from:A2},
 {a:'Disulfiram',b:'alcohol (also hidden in sauces, cough mixtures, tonics or lotions), current or recent metronidazole, or paraldehyde',text:'**Contraindicated**.',dir:'no',from:['disulfiram']},
 {a:'Disulfiram',b:'phenytoin or warfarin',text:'Phenytoin levels or clotting time **may rise**: check and adjust.',dir:'up',from:['disulfiram']},
 {a:'Disulfiram',b:'isoniazid',text:'Watch for unsteady gait or mental change; **stop disulfiram** if they occur.',dir:'risk',from:['disulfiram']},
 {a:'Stopping smoking, with or without nicotine replacement',b:'clozapine or olanzapine',text:'Levels **rise** (clozapine a mean of 72%).',dir:'up',from:['nicotine']},
 {a:'Morphine',b:'P-gp inhibitors such as quinidine or verapamil',text:'Exposure can **about double**.',dir:'up',from:['morphine']},
 {a:'Varenicline',b:'alcohol',text:'**Stronger intoxication**, sometimes with aggression and memory loss: drink less until the effect is known.',dir:'risk',from:['varenicline']},
 {a:'Varenicline',b:'nicotine patch',text:'**More side effects** (36% stopped against 6% with patch plus placebo).',dir:'risk',from:['varenicline']}],
 questions:[
 Q('su-int-1','part','Interactions','A man on methadone stops carbamazepine. What may happen to his methadone level?','It may rise',[['It may fall'],['It stays the same'],['It halves']],'Stopping an inducer can raise levels.',['methadone'],{kind:'case'}),
 Q('su-int-2','part','Interactions','Which pair is contraindicated?','Disulfiram and metronidazole',[['Fentanyl and grapefruit juice'],['Varenicline and nicotine patch'],['Acamprosate and naltrexone']],'The disulfiram label bars it.',['disulfiram','fentanyl','varenicline','acamprosate']),
 Q('su-int-3','part','Interactions','A woman takes naltrexone and needs pain relief. What will opioid painkillers do?','Be blocked',[['Work as usual'],['Work doubly'],['Clear faster']],'Use regional or non-opioid analgesia; opioids only with anaesthesia-level monitoring.',['naltrexone-er'],{kind:'case'}),
 Q('su-int-4','part','Interactions','What can fluoxetine do to tramadol?','Cut its M1 product',[['Raise its M1 product'],['Block its serotonin'],['Remove all its risk']],'Serotonin syndrome and seizure risk also rise with SSRIs.',['tramadol']),
 Q('su-int-5','part','Interactions','A man on methadone is offered buprenorphine as an extra. What does the methadone entry warn of?','Precipitated withdrawal',[['Rebound hypertension'],['Disulfiram reaction'],['Wernicke disease']],'Partial and mixed opioids are to be avoided.',['methadone'],{kind:'case'}),
 Q('su-int-6','part','Interactions','Which drug may make oral naltrexone work less well if taken within 2 hours of it?','Lofexidine',[['Clonidine'],['Guanfacine'],['Varenicline']],'The lofexidine entry names this.',['lofexidine','clonidine','guanfacine','varenicline'])]});

const special=draft({cols:[
 {id:'kidney',label:'Kidney',shared:'No specific advice does not mean no risk or no need to adjust. Read the entry.',cats:[
  ['Contraindicated if severe',{acamprosate:'CrCl 30 or below; lower dose at 30 to 50',nalmefene:'Selincro tablet: eGFR under 30; overdose: no change for one episode'}],
  ['Lower dose, slower start or adjustment',{clonidine:'Consider a lower start',fentanyl:'Patch: half if mild or moderate; avoid if severe',guanfacine:'Low end of the range',lofexidine:'Lower at eGFR under 90; watch QT',methadone:'Start lower, titrate slowly',morphine:'Active metabolite builds up',tramadol:'CrCl under 30: longer gap, lower maximum',varenicline:'Lower maximum if severe or on dialysis'}],
  ['Caution; no dose given',{disulfiram:'Nephritis',naloxone:'Not established',naltrexone:'Tablets: caution','naltrexone-er':'Moderate or severe: not studied',thiamine:'Aluminium can build up with long injection use'}],
  ['Little or no study; no dose change given',{buprenorphine:'Small IV study on dialysis: no difference','buprenorphine-naloxone':'Naloxone effect unknown on dialysis','buprenorphine-er':'Not studied'}],
  ['No specific dose advice',{nicotine:''}]]},
 {id:'liver',label:'Liver',shared:'No specific advice does not mean no risk or no need to adjust. Read the entry.',cats:[
  ['Contraindicated if severe',{nalmefene:'Selincro tablet; overdose: no change for one episode'}],
  ['Avoided or not recommended for some products or stages',{buprenorphine:'Moderate: not for induction; severe: avoid combination; injections: not for moderate or severe','buprenorphine-naloxone':'Avoid if severe; moderate: not for induction','buprenorphine-er':'Not recommended if moderate or severe',fentanyl:'Patch: half if mild or moderate; avoid if severe',naltrexone:'Not in acute hepatitis or liver failure; avoid in decompensated cirrhosis; tablet exposure rises 5 to 10-fold in cirrhosis','naltrexone-er':'Not in acute hepatitis or liver failure; avoid in decompensated cirrhosis; unchanged levels in Child-Pugh A or B are not proof of safety'}],
  ['Lower dose, slower start or adjustment',{lofexidine:'Lower by Child-Pugh score; watch QT',methadone:'Start lower, titrate slowly',morphine:'Start lower',tramadol:'Severe: lower and less often'}],
  ['Caution',{disulfiram:'Can cause liver failure',guanfacine:'Chronic liver failure',naloxone:'Not established'}],
  ['No dose change stated (severe may be unstudied)',{acamprosate:'Child-Pugh A or B',thiamine:'Not formally studied',varenicline:''}],
  ['No specific dose advice',{clonidine:'',nicotine:''}]]},
 {id:'older',label:'Older adults',shared:'The rows group what each entry says about age. A drug in a lower row is not thereby recommended.',cats:[
  ['Lower dose or low start advised',{clonidine:'Consider a lower start',disulfiram:'Low end of the range',fentanyl:'Start low; breathing',guanfacine:'Start low; longer half-life',lofexidine:'Not studied over 65; consider reduced doses',methadone:'Start low, go slowly',morphine:'Low end; breathing and kidneys',tramadol:'Start low; lower maximum over 75'}],
  ['Caution and monitoring',{buprenorphine:'Few studied','buprenorphine-naloxone':'Sedation and breathing','buprenorphine-er':'Few studied',nalmefene:'Little studied'}],
  ['Too few studied to say',{acamprosate:'Check kidney function',naltrexone:'','naltrexone-er':'Kidney function may need checking'}],
  ['No dose change stated',{naloxone:'',nicotine:'Check for heart disease',thiamine:'',varenicline:'Watch kidney function'}]]},
 {id:'children',label:'Under 18',shared:'A labelled use at one age or for one purpose is not approval for another.',cats:[
  ['Contraindicated at some ages',{tramadol:'Under 12; under 18 after tonsil or adenoid surgery; avoid at 12 to 18 with breathing risk; not for ultra-rapid metabolisers'}],
  ['Not recommended',{varenicline:'Efficacy not shown at 16 and under'}],
  ['Only on medical advice',{nicotine:''}],
  ['Labelled use in children for some forms or ages',{naloxone:'From birth; in newborns of dependent mothers withdrawal can be life-threatening',nalmefene:'Spray and auto-injector from 12; injection not established; tablet not under 18',morphine:'Some oral forms, for acute pain; IV not established; a swallowed extended-release dose can kill a child',thiamine:'Age limits differ by product'}],
  ['Not established below a set age',{fentanyl:'Under 2; a patch can kill a child',guanfacine:'Under 12'}],
  ['Not established',{methadone:'Under 18',buprenorphine:'Sublingual labels; ASAM 2020 mentions age 16: check the current label and get specialist advice','buprenorphine-naloxone':'A child swallowing it can die','buprenorphine-er':'',naltrexone:'','naltrexone-er':'',acamprosate:'',disulfiram:'',lofexidine:'',clonidine:'Small amounts can poison a child'}]]},
 {id:'pregnancy',label:'Pregnancy',shared:'Read the full entry before drawing any conclusion. The rows group what each one says.',cats:[
  ['Neonatal opioid withdrawal expected or to be watched for; dose may need changing',{methadone:'Higher or divided doses may be needed; newborn withdrawal expected and treatable',buprenorphine:'Dose may rise; newborn withdrawal expected and treatable','buprenorphine-naloxone':'Dose may rise; watch the newborn'}],
  ['Only if benefit justifies or outweighs the risk',{acamprosate:'Harm in animals',disulfiram:'Safe use not established','buprenorphine-er':'Brixadi label; neonatal withdrawal expected, treatable',thiamine:'UK 125 mg/mL injection; US label also lists neuritis of pregnancy with severe vomiting'}],
  ['Harm to the fetus or newborn is a stated concern',{morphine:'May harm the fetus; neonatal withdrawal',fentanyl:'Neonatal withdrawal with prolonged use; patch not around labour',tramadol:'Neonatal withdrawal; harm in animals'}],
  ['Overdose rescue: see the fetal effects',{naloxone:'May cause fetal withdrawal; assess the fetus',nalmefene:'Do not withhold overdose treatment (spray, auto-injector); injection: only if clearly needed; tablet not recommended'}],
  ['Only if clearly needed',{clonidine:'',guanfacine:''}],
  ['Medical advice first',{nicotine:'Spray label presumes fetal harm; US guidance: counselling without medicine first'}],
  ['No or too few human data; safety not established',{lofexidine:'Pregnancy loss in animals',naltrexone:'Early fetal loss in animals','naltrexone-er':'',varenicline:'Risk neither shown nor excluded'}]]}]});

special.cols.forEach(c=>{const seen={};c.cats=c.cats.map(([label,drugs])=>{Object.keys(drugs).forEach(id=>{if(!BY[id])err.push('special '+c.id+' unknown '+id);if(seen[id])err.push('special '+c.id+' twice '+id);seen[id]=1;});return{label,drugs};});ALL.forEach(id=>{if(!seen[id])err.push('special '+c.id+' missing '+id);});});

const LV={N:0,L:1,M:2,H:3},LN={N:'none or minimal',L:'low',M:'moderate',H:'high'},DL={abuse:'misuse potential',resp:'breathing depression',sedation:'sedation',liver:'liver risk',interact:'drug interactions'};
const K=(n,dim,most,right,wrong)=>{const id='su-case-'+String(n).padStart(2,'0'),pos=(n*3)%4,o=wrong.slice();o.splice(pos,0,right);const l=x=>LV[BY[x].profile[dim]];
  wrong.forEach(w=>{if((most?l(right)-l(w):l(w)-l(right))<2)err.push(id+' gap '+w);});
  return{id,pool:'part',topic:'Profiles: '+TP,kind:'case',stem:'Looking only at '+DL[dim]+' in the app\'s profiles, which of these four drugs is rated '+(most?'highest':'lowest')+'?',options:o.map(x=>({t:BY[x].name,drug:x})),answer:pos,
   why:'**'+BY[right].name+'** is rated '+LN[BY[right].profile[dim]]+' for '+DL[dim]+'.',whyNot:o.map(x=>x===right?'':'Rated '+LN[BY[x].profile[dim]]+'.'),cmp:dim,from:o};};
const plus=(q,t)=>{q.why+=' '+t;return q;};
const cases=draft({note:'A study question about drug profiles. It is not a treatment recommendation.',questions:[
 plus(K(1,'abuse',0,'naltrexone',['methadone','morphine','buprenorphine']),'Its own danger is opioid overdose once the block fades.'),
 plus(K(2,'abuse',1,'methadone',['buprenorphine-er','clonidine','varenicline']),'It carries the addiction, abuse and misuse box.'),
 plus(K(3,'resp',1,'fentanyl',['naltrexone','acamprosate','lofexidine']),'A patch is for opioid-tolerant patients only.'),
 plus(K(4,'sedation',1,'clonidine',['disulfiram','varenicline','naltrexone']),'Falls and driving are the worries.'),
 plus(K(5,'sedation',0,'acamprosate',['buprenorphine-naloxone','guanfacine','tramadol']),'Watch mood and suicidal thoughts with it all the same.'),
 plus(K(6,'liver',1,'disulfiram',['acamprosate','methadone','lofexidine']),'Liver failure can occur even after months.'),
 plus(K(7,'liver',0,'acamprosate',['buprenorphine','naltrexone','disulfiram']),'Its main limit is the kidney.'),
 plus(K(8,'interact',0,'acamprosate',['methadone','disulfiram','morphine']),'It is not metabolised.'),
 plus(K(9,'interact',1,'methadone',['naloxone','thiamine','varenicline']),'Several CYP enzymes and QT drugs matter.')]});

const mnemonics=draft({items:[
 {id:'su-mn-1',kind:'app',title:'Methadone: three things to respect',phrase:'Slow, Quiet, Mindful',letters:[['S','Start low and titrate slowly: long, variable half-life'],['Q','QT prolongation and torsades'],['M','Mixing with benzodiazepines, other depressants or interacting drugs can kill']],note:'Not the full list. Breathing depression, addiction, accidental ingestion and neonatal opioid withdrawal are also boxed.',from:['methadone']},
 {id:'su-mn-2',kind:'app',title:'Before the first sublingual buprenorphine',phrase:'Wait For Signs',letters:[['W','Withdrawal must be objective and moderate'],['F','Formulation: after methadone or another long-acting opioid, buprenorphine without naloxone for induction'],['S','Supervised start, in steps']],note:'Not the full list. Combination labels: at least 6 hours after a short-acting opioid. Buprenorphine-alone label: at least 4 hours after short-acting and 24 after long-acting. Objective withdrawal is needed either way; too early a dose can precipitate withdrawal.',from:['buprenorphine','buprenorphine-naloxone']},
 {id:'su-mn-3',kind:'app',title:'Naltrexone: three rules',phrase:'Free, Blocked, Warned',letters:[['F','Free of opioids before the first dose (at least 7 to 10 days after short-acting opioids, up to 2 weeks after buprenorphine or methadone)'],['B','Blocked painkillers: opioids are contraindicated'],['W','Warned that a lapse after stopping or a missed dose can be fatal']],note:'Not the full list. Liver, mood and injection-site checks also matter.',from:NTX},
 {id:'su-mn-4',kind:'app',title:'Disulfiram: before and during',phrase:'Know, Dry, Liver',letters:[['K','Knowledge: never without the patient\'s full knowledge, and never to an intoxicated patient'],['D','Dry for at least 12 hours (US label) before the first dose'],['L','Liver tests: liver failure can occur']],note:'Not the full list. Severe heart muscle disease, coronary occlusion, psychoses, metronidazole and paraldehyde are contraindications; hidden alcohol counts.',from:['disulfiram']},
 {id:'su-mn-5',kind:'app',title:'Opioid overdose: after the first antagonist',phrase:'Call, Repeat, Watch',letters:[['C','Call emergency services or senior help'],['R','Repeat if there is no response, or if drowsiness or slow breathing returns'],['W','Watch until the opioid has worn off']],note:'Not the full list. Airway and breathing come first; call for senior help and follow the hospital protocol or poison centre.',from:REV.concat(['morphine'])},
 {id:'su-mn-6',kind:'app',title:'Quitting smoking and clozapine',phrase:'Smoke Leaves, Levels Climb',letters:[['S','Smoke, not nicotine, induces CYP1A2'],['L','Leaving tobacco raises clozapine and olanzapine levels, even on replacement'],['L','Look at clozapine levels and side effects in the first week'],['C','Check again if smoking restarts']],note:'Not the full list. Other medicines, such as theophylline, can be affected too.',from:['nicotine']}]});
mnemonics.items.forEach(m=>{const caps=m.phrase.split(' ').filter(w=>/^[A-Z]/.test(w)),init=caps.length===1?caps[0]:caps.map(w=>w[0]).join('');if(init!==m.letters.map(l=>l[0]).join(''))err.push('letters '+m.id);m.letters.forEach(l=>{if(l[1][0]!==l[0])err.push('letter '+m.id+' '+l);});});
// no phrase may repeat one already in the app
require(path.join(root,'data','mnemonics.js'));
{const used=[];Object.keys(L.classes).filter(k=>k!==ID).map(k=>L.classes[k]).concat(Object.values(L.effects)).forEach(c=>((c.mnemonics||{}).items||[]).forEach(m=>used.push(m.phrase)));((window.PD_MNEM||{}).items||[]).filter(m=>!String(m.id).startsWith('su-')).forEach(m=>used.push(m.phrase));
 const low=used.map(p=>String(p).toLowerCase());mnemonics.items.forEach(m=>{if(low.includes(m.phrase.toLowerCase()))err.push('phrase taken '+m.phrase);});}

const lesson=draft({rxActs:true,boxed,mustKnow,
 tags:[{label:'US boxed warning (buprenorphine: injections only)',drugs:BOX},{label:'Mu-opioid agonist (not partial)',drugs:FULL},{label:'Partial mu-opioid agonist',drugs:BUP},{label:'Opioid antagonist',drugs:ANT},{label:'Labelled for alcohol dependence (nalmefene tablet: EU and UK)',drugs:['acamprosate','disulfiram','naltrexone','naltrexone-er','nalmefene']},{label:'Alpha-2 agonist, not an opioid',drugs:A2},{label:'Rated none or minimal for misuse',drugs:['acamprosate','disulfiram','naltrexone-er','guanfacine','lofexidine','nalmefene','naloxone','naltrexone','thiamine','varenicline']}],
 familyRule:'**Mu agonists** (methadone, morphine, fentanyl, tramadol) treat pain (methadone also opioid dependence) and can stop breathing. **Buprenorphine** is a partial agonist: a ceiling, but not safety with sedatives, and it can precipitate withdrawal. **Antagonists** reverse or block opioids: naloxone and nalmefene rescue, naltrexone needs an opioid-free patient and leaves lower tolerance. **Alcohol medicines** differ completely: acamprosate (kidney), disulfiram (consent and liver), thiamine (for deficiency, including Wernicke); naltrexone and nalmefene also have alcohol uses. **Alpha-2 agonists** ease withdrawal but lower pressure and pulse. **Stopping smoking** changes other drug levels.',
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
mustKnow.concat(mnemonics.items,qs.filter(q=>!q.id.startsWith('su-'))).forEach(x=>{if(!x.id.startsWith('su-'))err.push('id '+x.id);});
JSON.stringify(lesson,(k,v)=>{if((k==='from'||k==='drugs')&&Array.isArray(v))v.forEach(i=>{if(!BY[i])err.push(k+' '+i);});if(k==='url'&&!/^https:/.test(v))err.push('url '+v);return v;});
if(/kaplan|sadock|stahl|—/i.test(JSON.stringify(lesson)))err.push('banned text');
// claims that depend on the entries
const same=(what,a,b)=>{if(a.slice().sort().join()!==b.slice().sort().join())err.push(what+': '+a.join());};
same('boxed',ALL.filter(i=>(BY[i].boxed||[]).length),BOX);
const grp=g=>ALL.filter(i=>BY[i].group===g),has=(i,f,re)=>re.test([].concat(BY[i][f]||[]).join(' '));
const all=(ids,f,re,what)=>ids.forEach(i=>{if(!has(i,f,re))err.push(what+' '+i);});
same('agonist',grp('agonist'),AGO);same('antagonist',grp('antagonist'),ANT);same('alcohol',grp('alcohol'),ALC);same('a2',grp('a2'),A2);same('smoking',grp('smoking'),SMO);
if(ALL.length!==19||AGO.length!==7||ANT.length!==4||ALC.length!==3||A2.length!==3||SMO.length!==2||BOX.length!==7||boxed.none.length!==12)err.push('group counts');
all(['methadone','morphine','fentanyl','tramadol'],'boxed',/respiratory depression/i,'shared box resp');
all(['methadone','morphine','fentanyl','tramadol'],'boxed',/benzodiazepine/i,'shared box benzo');
all(['methadone','morphine','fentanyl','tramadol'],'boxed',/addiction/i,'shared box addiction');
all(INJ,'boxed',/intravenous/i,'injection box');
same('QT box',ALL.filter(i=>has(i,'boxed',/QT prolongation/)),['methadone']);
same('not partial agonist',AGO.filter(i=>!/partial/i.test(BY[i].mechanism)),FULL);
same('partial mu',ALL.filter(i=>/partial mu-opioid agonist/i.test(BY[i].mechanism.replace(/\*/g,''))),BUP);
same('opioid antagonist',ALL.filter(i=>/opioid[- ](receptor[- ])?antagonist/i.test(BY[i].mechanism.replace(/\*/g,'').split('.')[0])),ANT);
same('alcohol label',ALL.filter(i=>BY[i].ind.includes('aud')),['acamprosate','disulfiram','thiamine','naltrexone','naltrexone-er','nalmefene']);
same('no misuse',ALL.filter(i=>BY[i].profile.abuse==='N'),lesson.tags[6].drugs);
same('MAOI contraindicated',ALL.filter(i=>BY[i].interactions.some(t=>/MAOI/.test(t)&&/contraindicated/i.test(t)&&!/No MAOI contraindication/.test(t))),['morphine','tramadol']);
same('MAOI not recommended',ALL.filter(i=>has(i,'interactions',/MAOIs:?\*?\*? not recommended/)),BUP.concat(['fentanyl']));
same('serotonin pair',AGO.filter(i=>has(i,'interactions',/[Ss]erotonergic|SSRIs/)),FULL.concat(BUP));
['morphine','fentanyl','tramadol'].forEach(i=>{if(!/serotonin syndrome/i.test(BY[i].effects.serious.join(' ')))err.push('serotonin effect '+i);});
all(FULL,'interactions',/[Bb]uprenorphine/,'avoid buprenorphine');
all(AGO,'interactions',/[Bb]enzodiazepines/,'benzo pair');
all(REV,'interactions',/[Bb]uprenorphine/,'reversal incomplete');
all(A2,'interactions',/sedatives|depressants/i,'a2 sedation');
same('lofexidine labelled for withdrawal',A2.filter(i=>/opioid withdrawal/i.test(BY[i].indications.approved.join(' '))),['lofexidine']);
all(['nicotine'],'interactions',/72%/,'clozapine rise');
const old=L.classes[ID];if(old&&!process.argv.includes('--force')&&[old].concat(Object.values(old)).some(x=>x&&x.status==='reviewed'))err.push('reviewed content; use --force');
if(err.length){console.error(err.join('\n'));process.exit(1);}
// --keep (with --force): a correction Isay has approved keeps the status and review date already in data/learn.js
if(old&&process.argv.includes('--keep'))[[lesson,old]].concat(['monitoring','interactions','special','cases','mnemonics'].map(k=>[lesson[k],old[k]||{}])).forEach(([n,o])=>{if(o.status){n.status=o.status;n.reviewed=o.reviewed;}});
L.classes[ID]=lesson;
const f=path.join(root,'data/learn.js'),head=fs.readFileSync(f,'utf8').split('window.PD_LEARN')[0];
fs.writeFileSync(f,head+'window.PD_LEARN = '+JSON.stringify(L,null,1)+';\n');console.log('ok',ALL.length,'drugs,',qs.length,'questions');
