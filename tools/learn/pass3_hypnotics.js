// Learn pass 3 content: Hypnotics and sleep drugs, a whole-class lesson (Z drugs, melatonin-receptor drugs, orexin antagonists,
// sodium oxybate, prazosin).
// Run from PsychDrugs/:
//   node ../pd-dev/tools/learn/pass3_hypnotics.js [--live]            first run; --live writes a NEW lesson as reviewed today (Manila time), else draft
//   node ../pd-dev/tools/learn/pass3_hypnotics.js --force [--keep]    rewrite; --keep: keep the statuses and dates found, for corrections Isay approved
// Writes classes['hypnotics'] into data/learn.js. Every line comes from the reviewed entries named in `from`
//. Refuses to overwrite a lesson or part marked reviewed unless --force.
const fs=require('fs'),path=require('path');global.window={};const root=process.cwd();
['drugs','learn','library','library-more'].forEach(f=>require(path.join(root,'data',f+'.js')));
const D=window.PD,L=window.PD_LEARN,LIB=window.PD_LIB,ID='hypnotics',TP='Hypnotics and sleep drugs',BY={},err=[];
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
const Z=['zolpidem','zaleplon','eszopiclone','zopiclone'],MEL=['ramelteon','melatonin','tasimelteon','agomelatine'],DORA=['suvorexant','lemborexant','daridorexant'];
const BOX=['eszopiclone','zaleplon','zolpidem','sodium-oxybate'];
const boxed={sharedLabel:'No shared box',shared:'There is **no box for the whole class**. 4 of the 13 drugs here have a US boxed warning: three Z drugs and sodium oxybate. A drug with no box can still be dangerous: zopiclone (no US label), the orexin antagonists and ramelteon also list complex sleep behaviours.',
 exceptions:[{drugs:['eszopiclone','zaleplon','zolpidem'],text:'**Complex sleep behaviours** (such as sleep-walking and sleep-driving while not fully awake) that can cause **serious injury or death**. **Stop at once** if one occurs.'},
  {drugs:['sodium-oxybate'],text:'**Central nervous system depression**, with clinically significant **respiratory depression** and obtundation. **Abuse and misuse**: it is GHB. Available only through a **REMS** restricted programme.'}],
 none:ALL.filter(i=>!BOX.includes(i)),sources:src(BOX)};

const M=(n,title,text,drugs,more)=>({id:'hy-mk-'+String(n).padStart(2,'0'),title,text,drugs,sources:src(drugs).concat(more||[])});
const mustKnow=[
 M(1,'Complex sleep behaviours','Sleep-walking, sleep-driving and other acts while {{not fully awake}} can cause serious injury or death. Zolpidem, zaleplon and eszopiclone carry a {{boxed warning}}: {{stop at once}}. A past episode on the drug is a {{contraindication}}, for zopiclone too; the FDA advises against all three boxed drugs after an episode on any. UK information for zopiclone says they can happen from the {{first dose}}. The {{orexin antagonists}} and ramelteon list them too; after an episode on an orexin antagonist, {{stop}} it.',Z.concat(DORA,['ramelteon'])),
 M(2,'Next-day impairment and lower doses','Z drugs need a full night: {{7 to 8 hours}} (middle-of-the-night zolpidem {{4 hours}}). {{Women}} get less zolpidem (IR 5 mg, CR 6.25 mg): levels run higher. Eszopiclone starts at {{1 mg}}; after 3 mg, warn against next-day driving: impairment can last {{11.5 hours}} without sleepiness. Next-day impairment is listed at 2 mg as well. UK zopiclone: no driving for {{12 hours}} after a dose, and not at all if still drowsy. No {{second dose}} the same night (bedtime zolpidem, zopiclone). {{Older}} or debilitated: lower Z drug doses.',Z),
 M(3,'How the Z drugs differ','Half-lives: {{zaleplon}} about 1 hour, zolpidem about 2.5 to 3, zopiclone about 5, {{eszopiclone}} about 6 (about 9 in the elderly). Zaleplon is labelled for trouble {{falling asleep}}. A {{sublingual}} zolpidem (1.75 and 3.5 mg) is for {{middle-of-the-night}} waking. Zopiclone is {{not sold in the US}}; eszopiclone is its active isomer.',Z),
 M(4,'Short courses and stopping','Insomnia still there after {{7 to 10 days}} calls for a search for another cause. Long-term zolpidem is {{not recommended}}. UK zopiclone: no longer than {{4 weeks}}, taper included. Rapid reduction or abrupt stopping can cause {{withdrawal}} effects with zolpidem, zaleplon and eszopiclone. Zopiclone also lists withdrawal and {{rebound insomnia}}. For long-term insomnia, {{CBT for insomnia}} comes first (NICE).',Z),
 M(5,'Orexin antagonists','Suvorexant, lemborexant and daridorexant block {{OX1 and OX2}} receptors, which reduces wake drive. All are {{contraindicated in narcolepsy}} and can cause {{sleep paralysis}}, hallucinations and {{cataplexy-like}} symptoms. All are cleared mainly by {{CYP3A}}. Strong CYP3A inhibitors are {{avoided or not recommended}}; with lemborexant, moderate ones are avoided too. All are {{schedule IV}} (a move to V was only proposed).',DORA),
 M(6,'Fluvoxamine and the melatonin-receptor drugs','Fluvoxamine blocks {{CYP1A2}}. It is {{contraindicated}} with {{ramelteon}} (exposure about 190-fold) and {{agomelatine}} (about 60-fold), and avoided with {{melatonin}} (about 17-fold) and {{tasimelteon}} (about 7-fold). Ramelteon treats trouble {{falling asleep}}; tasimelteon, {{non-24-hour}} sleep-wake disorder and Smith-Magenis sleep disturbance. Both act at {{MT1 and MT2}}. Ramelteon is rated {{none}} for dependence. Ramelteon is not taken with or right after a {{high-fat meal}}.',MEL),
 M(7,'Melatonin','In the US it is a {{dietary supplement}} with no approved product. In the UK, prolonged-release Circadin is for insomnia at age {{55 and over}}, short term, and Slenyto for some {{children}}. The AASM 2017 guideline gives a {{weak recommendation against}} it for adult insomnia. A 2023 study found {{22 of 25}} over-the-counter gummies mislabelled.',['melatonin'],[sx('melatonin',/AASM/),sx('melatonin',/NCCIH/)]),
 M(8,'Agomelatine and the liver','A UK and European antidepressant, {{not approved in the US}}. Check liver tests before starting, at about {{3, 6, 12 and 24 weeks}}, and after a dose increase. Do not start if ALT or AST is over {{3 times}} the upper limit of normal; {{stop}} if it rises above that or liver injury symptoms appear. Contraindicated in {{hepatic impairment}} and with potent CYP1A2 inhibitors; not for people aged {{75}} and over.',['agomelatine']),
 M(9,'Sodium oxybate (GHB)','For narcolepsy from age 7; Xywav also for {{idiopathic hypersomnia}} in adults. Boxed for {{breathing and CNS depression}} and {{abuse}}; supplied only through a {{REMS}} programme. {{Alcohol and sedative hypnotics}} are contraindicated, as is succinic semialdehyde dehydrogenase deficiency. Take it {{in bed}}; with twice-nightly products {{never take both doses together}}. At 9 g a night, Xyrem and Lumryz carry about {{1,640 mg}} of sodium; Xywav far less. {{Naloxone and flumazenil}} do not reverse an overdose: support airway and breathing.',['sodium-oxybate']),
 M(10,'Prazosin for nightmares','An {{alpha-1 blocker}} labelled only for {{hypertension}}; use for PTSD nightmares is {{off-label}}. VA/DoD 2023 gives a weak recommendation {{for}} nightmares but against it for PTSD overall. A 26-week VA trial found {{no significant difference}} from placebo. Watch for {{first-dose fainting}}: the nightmare start is {{1 mg at bedtime}}. An erection lasting over {{4 hours}} (priapism) needs urgent care.',['prazosin'],[sx('prazosin',/VA\/DoD/),sx('prazosin',/VA Research/)])];

const mk=n=>'hy-mk-'+String(n).padStart(2,'0'),OXY='Sodium oxybate (GHB)';
const questions=[
 Q('hy-q-01','pre','Boxed warnings','The boxed warning on eszopiclone, zaleplon and zolpidem is about which problem?','Complex sleep behaviours',[['Serious liver injury','Liver injury is the main concern with agomelatine.'],['Fainting on first dose','First-dose fainting is listed for prazosin.'],['Abuse of a GHB salt','That is part of the sodium oxybate box.']],'Sleep-walking, sleep-driving and other acts while not fully awake can cause serious injury or death.',['eszopiclone','zaleplon','zolpidem'],{mk:mk(1)}),
 Q('hy-q-02','pre','Contraindications','Which of these drugs is contraindicated in narcolepsy?','Lemborexant',[['Ramelteon','Its contraindications are fluvoxamine and past angioedema on it.'],['Eszopiclone','Its contraindications are a past complex sleep behaviour and hypersensitivity.'],['Prazosin','Its contraindication is sensitivity to quinazolines or ingredients.']],'The orexin antagonists are contraindicated in narcolepsy.',['lemborexant','ramelteon','eszopiclone','prazosin'],{mk:mk(5)}),
 Q('hy-q-03','pre','Dependence','Which of these four is rated lowest for dependence?','Ramelteon',[['Zolpidem','Rated moderate.'],['Zopiclone','Rated moderate.'],[OXY,'Rated high.']],'Ramelteon is rated none for dependence.',['ramelteon','zolpidem','zopiclone','sodium-oxybate'],{mk:mk(6),cmp:'dependence'}),
 Q('hy-q-04','pre','Interactions','A man who takes fluvoxamine has trouble falling asleep. Which of these is contraindicated with it?','Ramelteon',[['Zaleplon','No fluvoxamine interaction is listed for it.'],['Suvorexant','Its limits are for drugs that act on CYP3A.'],['Prazosin','Its listed interactions add to low blood pressure.']],'Fluvoxamine raises ramelteon exposure about 190-fold.',['ramelteon','zaleplon','suvorexant','prazosin'],{mk:mk(6),kind:'case'}),
 Q('hy-q-05','pre','Monitoring','Which of these drugs needs scheduled liver tests before and during treatment?','Agomelatine',[['Melatonin','No laboratory tests are required.'],['Ramelteon','Not recommended in severe liver disease; no test schedule.'],['Daridorexant','Liver disease changes the dose, with no test schedule.']],'Rare serious liver injury is the reason.',['agomelatine','melatonin','ramelteon','daridorexant'],{mk:mk(8)}),

 Q('hy-q-06','post','Boxed warnings','A woman on zolpidem has driven while not fully awake. What does the boxed warning say to do?','Stop the drug at once',[['Lower the zolpidem dose','The box says to stop, not to reduce.'],['Move to the CR tablet','The box applies to all four zolpidem products.'],['Add a dose on waking','A second dose the same night is not for use with IR, CR or Edluar.']],'Stop at once. Zolpidem is then contraindicated.',['zolpidem'],{mk:mk(1),kind:'case'}),
 Q('hy-q-07','post','Dosing','What starting dose of immediate-release zolpidem does the label give for women?','5 mg at bedtime',[['10 mg at bedtime','Men may start at 5 or 10 mg; women start at 5 mg.'],['1.75 mg at bedtime','That is the sublingual dose for women who wake in the night.'],['12.5 mg at bedtime','That is the higher CR dose for men.']],'Women clear zolpidem more slowly, so the dose is lower.',['zolpidem'],{mk:mk(2)}),
 Q('hy-q-08','post','Half-life','Which Z drug has a half-life of about 1 hour?','Zaleplon',[['Zolpidem','About 2.5 to 3 hours.'],['Zopiclone','About 5 hours.'],['Eszopiclone','About 6 hours.']],'Zaleplon is very short-acting.',['zaleplon','zolpidem','zopiclone','eszopiclone'],{mk:mk(3)}),
 Q('hy-q-09','post','Duration','A man in the UK is starting zopiclone. What is the longest course in the product information?','4 weeks, taper included',[['4 weeks, then a taper','The taper falls inside the 4 weeks.'],['3 months, then review','3 months is when a Slenyto melatonin response is assessed.'],['6 months at the least','At least 6 months is the agomelatine advice for depression.']],'The stop plan is agreed before starting. Canadian advice is usually shorter.',['zopiclone','melatonin','agomelatine'],{mk:mk(4),kind:'case'}),
 Q('hy-q-10','post','CYP3A','A woman on suvorexant needs a strong CYP3A inhibitor. What does the label say about the pair?','It is not recommended',[['Limit the dose to 5 mg','5 mg is for a moderate inhibitor.'],['No change is needed','Suvorexant is cleared mainly by CYP3A.'],['Raise the dose to 20 mg','20 mg is the usual maximum, and an inhibitor raises exposure.']],'With a strong CYP3A inhibitor suvorexant is not recommended.',['suvorexant'],{mk:mk(5),kind:'case'}),
 Q('hy-q-11','post','Fluvoxamine','Fluvoxamine raises the exposure to which of these the most?','Ramelteon',[['Agomelatine','About 60-fold, and still contraindicated.'],['Melatonin','About 17-fold.'],['Tasimelteon','About 7-fold.']],'Ramelteon exposure rises about 190-fold.',['ramelteon','agomelatine','melatonin','tasimelteon'],{mk:mk(6)}),
 Q('hy-q-12','post','Regulation','How is melatonin sold in the US?','As a dietary supplement',[['As a schedule IV drug','Z drugs such as zaleplon and the orexin antagonists are schedule IV.'],['As a licensed hypnotic','There is no US-approved melatonin drug.'],['As a REMS-only product','The restricted programme is for sodium oxybate.']],'US supplements are regulated less strictly than drugs.',['melatonin','zaleplon','sodium-oxybate'],{mk:mk(7)}),
 Q('hy-q-13','post','Liver tests','A man on agomelatine has an ALT four times the upper limit of normal. What is the next step?','Stop the drug at once',[['Wait for the week 24 test','The scheduled tests do not delay stopping.'],['Raise the dose to 50 mg','A dose increase is for poor response and needs strict liver monitoring.'],['Halve the nightly dose','The rule is to stop, not to reduce.']],'Stop if ALT or AST rises over 3 times the upper limit.',['agomelatine'],{mk:mk(8),kind:'case'}),
 Q('hy-q-14','post','Sodium oxybate','A woman on sodium oxybate asks about adding nightly zolpidem. What is the status of the pair?','It is contraindicated',[['It is fine at half dose','Halving is the Xyrem and Xywav start in cirrhosis.'],['It is fine hours apart','No spacing rule makes the pair acceptable.'],['It is fine with Xywav only','Xywav is the lower-sodium oxybate; the contraindication still applies.']],'Alcohol and sedative hypnotics are contraindicated with sodium oxybate.',['sodium-oxybate','zolpidem'],{mk:mk(9),kind:'case'}),
 Q('hy-q-15','post','Prazosin','A man is starting prazosin for PTSD nightmares. Which first-dose danger is he warned about?','Fainting',[['Slowed breathing','That is in the sodium oxybate box.'],['Liver injury','That is the agomelatine concern.'],['Sleep-driving','That is in the Z drug box; prazosin is rated none for it.']],'Syncope usually comes 30 to 90 minutes after a dose.',['prazosin'],{mk:mk(10),kind:'case'}),

 Q('hy-q-16','retest','Complex behaviours','Which of these four is rated highest for complex sleep behaviours?','Zaleplon',[['Suvorexant','Rated low.'],['Melatonin','Rated none.'],['Ramelteon','Rated low.']],'Zaleplon carries the boxed warning.',['zaleplon','suvorexant','melatonin','ramelteon'],{mk:mk(1),cmp:'complex'}),
 Q('hy-q-17','retest','Next day','A woman takes eszopiclone 3 mg. Which warning goes with this dose?','Do not drive the next day',[['Take it after a large meal','A heavy, high-fat meal slows absorption.'],['Repeat it if awake at night','The dose is once a night, 3 mg at most.'],['Driving is safe if alert','Impairment can be present without feeling sleepy.']],'Impairment can persist to 11.5 hours.',['eszopiclone'],{mk:mk(2),kind:'case'}),
 Q('hy-q-18','retest','Forms','Which zolpidem form is for waking in the middle of the night?','1.75 or 3.5 mg sublingual tablet',[['5 or 10 mg IR tablet','Taken at bedtime with 7 to 8 hours left.'],['6.25 or 12.5 mg CR tablet','Taken at bedtime with 7 to 8 hours left.'],['5 or 10 mg Edluar tablet','Sublingual, but taken at bedtime with 7 to 8 hours left.']],'Take it in bed only if at least 4 hours remain.',['zolpidem'],{mk:mk(3)}),
 Q('hy-q-19','retest','Mechanism','How does Quviviq work?','Blocks orexin receptors',[['Activates melatonin receptors','That is ramelteon and its group.'],['Blocks alpha-1 receptors','That is prazosin.'],['Acts on GABA-A receptors','That is how the Z drugs are thought to act.']],'It blocks OX1 and OX2, reducing wake drive.',['daridorexant','ramelteon','prazosin','eszopiclone'],{mk:mk(5)}),
 Q('hy-q-20','retest','Uses','Which of these is labelled for non-24-hour sleep-wake disorder?','Tasimelteon',[['Ramelteon','Labelled for trouble falling asleep.'],['Suvorexant','Labelled for insomnia.'],['Zaleplon','Labelled for short-term insomnia.']],'Tasimelteon is labelled for it in adults.',['tasimelteon','ramelteon','suvorexant','zaleplon'],{mk:mk(6)}),
 Q('hy-q-21','retest','Liver','Which of these is contraindicated in hepatic impairment?','Agomelatine',[['Tasimelteon','Not recommended in severe impairment only.'],['Suvorexant','Not recommended in severe impairment only.'],['Daridorexant','Lower maximum if moderate; not recommended if severe.']],'Agomelatine exposure rises very greatly in liver impairment.',['agomelatine','tasimelteon','suvorexant','daridorexant'],{mk:mk(8)}),
 Q('hy-q-22','retest','Overdose','A man has taken too much sodium oxybate. What is true of naloxone and flumazenil?','Neither one reverses it',[['Only naloxone reverses it','Naloxone does not reverse sodium oxybate.'],['Only flumazenil reverses it','Flumazenil does not reverse sodium oxybate.'],['The pair together reverses it','Neither drug reverses it.']],'Support the airway and breathing, and call poison control.',['sodium-oxybate'],{mk:mk(9),kind:'case'}),
 Q('hy-q-23','retest','Prazosin','What did the 26-week VA trial of prazosin in veterans find?','No significant difference',[['A large gain over placebo','The trial found no significant difference.'],['A cure of PTSD as a whole','VA/DoD suggests against it for PTSD overall.'],['Worse results than placebo','The trial did not report it as worse.']],'The evidence conflicts, and the use is off-label.',['prazosin'],{mk:mk(10)})];

const AC=ids=>src(ids);
const receptors=[
 {target:'GABA-A receptor complex (Z drugs)',effect:'Sleep, with next-day impairment and complex sleep behaviours listed',dim:null,note:'Zolpidem is a positive modulator, presumed to act at the benzodiazepine site of receptors with an alpha-1 subunit. Eszopiclone is thought to act at or near benzodiazepine sites; the exact mechanism is not fully understood. Zaleplon acts at the GABA-A receptor complex. No receptor action is described here for zopiclone.',sources:AC(['eszopiclone','zaleplon','zopiclone','zolpidem'])},
 {target:'Orexin OX1 and OX2 receptors (blocked)',effect:'Less wake drive',dim:null,note:'Suvorexant, lemborexant and daridorexant. Sleep paralysis and cataplexy-like symptoms are listed for all three.',sources:AC(DORA)},
 {target:'Melatonin MT1 and MT2 receptors (agonist)',effect:'Action on the sleep-wake rhythm',dim:null,note:'Ramelteon, melatonin, tasimelteon (more affinity for MT2) and agomelatine.',sources:AC(MEL)},
 {target:'Serotonin 5-HT2C receptor (blocked)',effect:'Part of the action of an antidepressant',dim:null,note:'Agomelatine, which also acts at MT1 and MT2.',sources:AC(['agomelatine'])},
 {target:'Gamma-hydroxybutyrate (GHB) itself',effect:'Strong central nervous system depression',dim:null,note:'Sodium oxybate is the sodium salt of GHB. The entry names no receptor.',sources:AC(['sodium-oxybate'])},
 {target:'Alpha-1 adrenergic receptor (blocked)',effect:'Lower blood pressure and first-dose fainting',dim:null,note:'Prazosin. Its use for PTSD nightmares is off-label.',sources:AC(['prazosin'])}];

const monitoring=draft({tracks:[
 {id:'z',label:'Z drugs',title:'Z drugs: the night and the next day',steps:[
   {when:'Before starting',what:'Any **past complex sleep behaviour**; alcohol and other sedatives; a **full night** for sleep; breathing problems. Zopiclone is contraindicated in **myasthenia gravis, respiratory failure and severe sleep apnoea**'},
   {when:'At each review',what:'**Ask about complex sleep behaviours**; stop at once if one is reported'},
   {when:'Next day',what:'**Alertness**, driving, memory and falls'},
   {when:'During treatment',what:'**Mood and suicidal thoughts**; misuse and dependence; supply small quantities of zopiclone where there is a risk of depression or suicide'},
   {when:'Allergy',what:'Anaphylaxis or angioedema on **eszopiclone or zaleplon**: do not give that drug again'},
   {when:'Laboratory tests',what:'None specific recommended for zaleplon; no laboratory monitoring for zolpidem'}],from:Z},
 {id:'dora',label:'Orexin antagonists',title:'Orexin antagonists: daytime effects and sleep events',steps:[
   {when:'Before starting',what:'**Narcolepsy** is a contraindication; review **CYP3A** drugs, alcohol and liver function'},
   {when:'Next day',what:'**Sleepiness**, driving and falls'},
   {when:'During treatment',what:'**Sleep paralysis**, hallucinations; **stop** if a complex sleep behaviour occurs'},
   {when:'Mood',what:'**Depression and suicidal thoughts**'},
   {when:'Lung disease or sleep apnoea',what:'**Breathing**'},
   {when:'Suvorexant with digoxin',what:'**Digoxin levels**'},
   {when:'Lemborexant with bupropion or methadone',what:'Watch their **effect**'}],from:DORA},
 {id:'mel',label:'Melatonin-type',title:'Ramelteon, tasimelteon and melatonin',head:['Drug','What to follow'],steps:[
   {when:'Ramelteon',what:'Response at **7 to 10 days**; mood; complex sleep behaviour; if menstrual, libido or fertility changes are unexplained, consider **prolactin and testosterone**; not for severe sleep apnoea; after angioedema, never again'},
   {when:'Tasimelteon',what:'**Sleep diary** over weeks to months; next-day sleepiness; **smoking** and interacting drugs'},
   {when:'Melatonin',what:'No laboratory tests; daytime drowsiness; keep supplements **out of reach of children**'},
   {when:'Slenyto (melatonin)',what:'Assess at **3 months**, review at least every **6 months**'}],from:['ramelteon','tasimelteon','melatonin']},
 {id:'ago',label:'Agomelatine',title:'Agomelatine: liver tests and mood',steps:[
   {when:'Before starting',what:'**Liver tests**; do not start if ALT or AST is over 3 times the upper limit of normal'},
   {when:'About 3, 6, 12 and 24 weeks',what:'**Liver tests**, then as clinically indicated'},
   {when:'After a dose increase',what:'**Repeat the same schedule**'},
   {when:'Any raised transaminase',what:'Repeat **within 48 hours**'},
   {when:'Over 3 times the limit, or symptoms of liver injury',what:'**Stop**'},
   {when:'Throughout',what:'**Suicidality** and a switch to mania'}],from:['agomelatine']},
 {id:'oxy',label:'Sodium oxybate',title:'Sodium oxybate: breathing, misuse and sodium',steps:[
   {when:'Before and during',what:'Alcohol or substance use, **sleep-related breathing disorder**, other CNS depressants'},
   {when:'REMS review',what:'Within the **first 3 months**, then about every 3 months'},
   {when:'Throughout',what:'**Mood**, confusion, parasomnias, misuse and diversion'},
   {when:'Heart failure, hypertension or kidney disease',what:'Take care with the **sodium load**'},
   {when:'After a dose',what:'No driving or hazardous activity for **at least 6 hours**'}],from:['sodium-oxybate']},
 {id:'praz',label:'Prazosin',title:'Prazosin: blood pressure and benefit',steps:[
   {when:'Before starting',what:'Planned **cataract surgery** and **PDE5 inhibitor** use'},
   {when:'Start and each increase',what:'**Blood pressure, including standing**'},
   {when:'During treatment',what:'**Dizziness, fainting** and falls'},
   {when:'Review',what:'**Nightmare frequency** and sleep, to judge benefit'}],from:['prazosin']},
 {id:'stop',label:'Review and stopping',title:'How long, and how to stop',head:['Drug','What the entry says'],steps:[
   {when:'Zolpidem, zaleplon, eszopiclone, orexin antagonists, ramelteon',what:'Insomnia after **7 to 10 days**: look for another cause or reassess'},
   {when:'Zopiclone',what:'**No longer than 4 weeks**, taper included'},
   {when:'Z drugs',what:'Rapid reduction or abrupt stopping can cause **withdrawal effects**; zopiclone information lists delirium and, rarely, seizures'},
   {when:'Slenyto (melatonin)',what:'**Down-titrate** before stopping'},
   {when:'Agomelatine',what:'**No taper** needed'}],from:Z.concat(DORA,['ramelteon','melatonin','agomelatine'])}],
 questions:[
 Q('hy-mon-1','part','Monitoring','At which weeks are agomelatine liver tests repeated after the start?','Weeks 3, 6, 12 and 24',[['Weeks 1, 2, 3 and 4'],['Weeks 26, 52, 78 and 104'],['Only if jaundice shows']],'Liver tests are done before starting, at about 3, 6, 12 and 24 weeks, then as clinically indicated.',['agomelatine']),
 Q('hy-mon-2','part','Monitoring','About how much sodium is in 9 g a night of Xyrem?','About 1,640 mg',[['About 820 mg'],['About 131 mg'],['About 87 mg']],'Xyrem and Lumryz carry about 1,640 mg at 9 g; Xywav about 87 to 131 mg at 6 to 9 g.',['sodium-oxybate']),
 Q('hy-mon-3','part','Monitoring','A man takes sodium oxybate. For how long after a dose should he not drive?','At least 6 hours',[['At least 1 hour'],['At least 2 hours'],['At least 24 hours']],'No driving or hazardous activity for at least 6 hours after a dose.',['sodium-oxybate'],{kind:'case'}),
 Q('hy-mon-4','part','Monitoring','What is checked at the start and with each increase of prazosin?','Standing blood pressure',[['Fasting blood glucose'],['Serum liver enzymes'],['White cell count']],'Blood pressure, including standing.',['prazosin']),
 Q('hy-mon-5','part','Monitoring','When does ongoing insomnia on a hypnotic call for a look for another cause?','After 7 to 10 days',[['After one night'],['After 3 months'],['After 6 months']],'Several entries give 7 to 10 days.',['zolpidem','eszopiclone','suvorexant','ramelteon']),
 Q('hy-mon-6','part','Monitoring','A woman starts suvorexant. Which of her other medicines needs its level followed?','Digoxin',[['Lithium'],['Valproate'],['Clozapine']],'Suvorexant slightly raises digoxin levels.',['suvorexant'],{kind:'case'})]});

const interactions=draft({lead:'The pairs worth knowing by heart. Every drug page has the full list.',pairs:[
 {a:'Z drugs',b:'alcohol and other CNS depressants',text:'**Sedation and impairment add up**. The zopiclone entry says to avoid alcohol and notes more risk of complex sleep behaviours.',dir:'risk',from:Z},
 {a:'Orexin antagonists or ramelteon',b:'alcohol',text:'**Avoid** with daridorexant, lemborexant and ramelteon. With suvorexant effects add up and lower doses may be needed.',dir:'risk',from:['daridorexant','lemborexant','suvorexant','ramelteon']},
 {a:'Zolpidem, zaleplon or zopiclone',b:'opioids',text:'**Respiratory depression** with zolpidem and zopiclone; the zopiclone entry also lists sedation, coma and death. With zaleplon, sedation adds up.',dir:'risk',from:['zolpidem','zaleplon','zopiclone']},
 {a:'Zolpidem',b:'rifampin or St John\'s wort',text:'Not recommended. Rifampin **lowers** zolpidem exposure by 73%.',dir:'down',from:['zolpidem']},
 {a:'Zaleplon',b:'cimetidine',text:'Exposure **rises** about 85%: start at 5 mg.',dir:'up',from:['zaleplon']},
 {a:'Eszopiclone',b:'potent CYP3A4 inhibitors such as ketoconazole',text:'**Maximum 2 mg**.',dir:'up',from:['eszopiclone']},
 {a:'Sodium oxybate',b:'alcohol or sedative hypnotics',text:'**Contraindicated**.',dir:'no',from:['sodium-oxybate']},
 {a:'Sodium oxybate (Xyrem or Xywav)',b:'divalproex',text:'Exposure **rises**. Cut the oxybate dose by at least 20% when adding divalproex, or start lower if already on it.',dir:'up',from:['sodium-oxybate']},
 {a:'Ramelteon',b:'fluvoxamine',text:'**Contraindicated**: exposure rises about 190-fold.',dir:'no',from:['ramelteon']},
 {a:'Agomelatine',b:'fluvoxamine or ciprofloxacin',text:'**Contraindicated** (potent CYP1A2 inhibitors). Fluvoxamine raises exposure about 60-fold.',dir:'no',from:['agomelatine']},
 {a:'Melatonin or tasimelteon',b:'fluvoxamine',text:'**Avoid**: exposure rises about 17-fold with melatonin and 7-fold with tasimelteon.',dir:'no',from:['melatonin','tasimelteon']},
 {a:'Ramelteon or tasimelteon',b:'rifampin',text:'Exposure **falls**, by about 80% with ramelteon and 90% with tasimelteon. Rifampin is **avoided** with tasimelteon.',dir:'down',from:['ramelteon','tasimelteon']},
 {a:'Tasimelteon, melatonin or agomelatine',b:'smoking',text:'Levels **may fall**. With tasimelteon, exposure is about 40% lower.',dir:'down',from:['tasimelteon','melatonin','agomelatine']},
 {a:'Suvorexant',b:'CYP3A inhibitors',text:'Strong: **not recommended**. Moderate: 5 mg, generally not above 10 mg.',dir:'no',from:['suvorexant']},
 {a:'Lemborexant',b:'strong or moderate CYP3A inhibitors or inducers',text:'**Avoid**. With weak inhibitors the maximum is 5 mg.',dir:'no',from:['lemborexant']},
 {a:'Daridorexant',b:'strong CYP3A4 inhibitors, or strong or moderate inducers',text:'**Avoid**. With a moderate inhibitor the maximum is 25 mg.',dir:'no',from:['daridorexant']},
 {a:'Lemborexant',b:'bupropion or methadone',text:'Their exposure **falls** (CYP2B6): monitor.',dir:'down',from:['lemborexant']},
 {a:'Suvorexant',b:'digoxin',text:'Digoxin levels **rise slightly**: monitor.',dir:'up',from:['suvorexant']},
 {a:'Prazosin',b:'PDE5 inhibitors, diuretics, other antihypertensives or propranolol',text:'**Low blood pressure** adds up. A PDE5 inhibitor is started at its lowest dose.',dir:'risk',from:['prazosin']}],
 questions:[
 Q('hy-int-1','part','Interactions','A woman stable on Xyrem is started on divalproex. What happens to the oxybate dose?','Cut it by 20% or more',[['Raise it by 20% or more'],['Keep it just as before'],['Take both doses at once']],'Divalproex raises exposure: cut the oxybate dose by at least 20%.',['sodium-oxybate'],{kind:'case'}),
 Q('hy-int-2','part','Interactions','What does rifampin do to ramelteon exposure?','Lowers it greatly',[['Raises it greatly'],['Leaves it unchanged'],['Raises it slightly']],'Rifampin cuts ramelteon exposure by about 80%.',['ramelteon']),
 Q('hy-int-3','part','Interactions','Which drug raises zaleplon exposure enough to call for a 5 mg start?','Cimetidine',[['Rifampin'],['Erythromycin'],['Digoxin']],'Cimetidine raises exposure about 85%.',['zaleplon']),
 Q('hy-int-4','part','Interactions','A man on itraconazole is being considered for lemborexant. What does the entry say?','Avoid the pair',[['Use 10 mg'],['No change needed'],['Raise the dose']],'Strong or moderate CYP3A inhibitors are avoided with lemborexant.',['lemborexant'],{kind:'case'}),
 Q('hy-int-5','part','Interactions','Which pair adds to low blood pressure?','Prazosin and a PDE5 inhibitor',[['Suvorexant and digoxin'],['Zaleplon and cimetidine'],['Ramelteon and rifampin']],'PDE5 inhibitors add to the fall in pressure with prazosin.',['prazosin']),
 Q('hy-int-6','part','Interactions','A woman takes agomelatine and needs an antibiotic. Which of these is contraindicated?','Ciprofloxacin',[['Rifampicin'],['Erythromycin'],['Clarithromycin']],'Ciprofloxacin is a potent CYP1A2 inhibitor.',['agomelatine'],{kind:'case'})]});

const special=draft({cols:[
 {id:'kidney',label:'Kidney',cats:[
  ['Lower starting dose',{zopiclone:'Start at 3.75 mg'}],
  ['Caution, or sodium load, no dose figure',{agomelatine:'Moderate or severe: limited data',melatonin:'Not studied','sodium-oxybate':'Consider the sodium load'}],
  ['No dose change',{daridorexant:'Includes CrCl under 30, not on dialysis',eszopiclone:'',lemborexant:'Severe: higher exposure, maybe more sleepiness',ramelteon:'Includes haemodialysis',suvorexant:'',tasimelteon:'Includes severe impairment and haemodialysis',zaleplon:'Mild or moderate; severe not adequately studied',zolpidem:'No build-up in haemodialysis patients'}],
  ['No specific dose guidance',{prazosin:'Not removed by dialysis'}]]},
 {id:'liver',label:'Liver',cats:[
  ['Contraindicated',{agomelatine:'Hepatic impairment',zopiclone:'Severe; mild to moderate: start 3.75 mg'}],
  ['Not recommended with any impairment',{melatonin:'No experience'}],
  ['Not recommended or avoided if severe',{daridorexant:'Moderate: maximum 25 mg',lemborexant:'Moderate: maximum 5 mg',ramelteon:'Moderate: caution',suvorexant:'Severe: not studied',tasimelteon:'Mild or moderate: no change',zaleplon:'Mild to moderate: 5 mg',zolpidem:'Mild to moderate: lower dose'}],
  ['Lower dose advised',{eszopiclone:'Severe: maximum 2 mg','sodium-oxybate':'Xyrem and Xywav: half the start. Do not start Lumryz'}],
  ['No specific dose guidance',{prazosin:''}]]},
 {id:'older',label:'Older adults',shared:'The rows group what each entry says about age. A drug in a lower row is not thereby recommended. The 2023 Beers Criteria advise avoiding zolpidem, zaleplon and eszopiclone at 65 and older.',cats:[
  ['Not for people aged 75 and over',{agomelatine:'No benefit seen; higher exposure'}],
  ['Lower dose or maximum',{eszopiclone:'Maximum 2 mg. Beers 2023: avoid',zaleplon:'5 mg; not over 10 mg. Beers 2023: avoid',zolpidem:'Lower dose, such as IR 5 mg. Beers 2023: avoid',zopiclone:'Start 3.75 mg. Not named by Beers; avoid like the others','sodium-oxybate':'Start at the low end; little data'}],
  ['Caution: falls, sleepiness or higher levels',{daridorexant:'No dose change; watch for falls',lemborexant:'Caution above 5 mg',suvorexant:'Higher fall risk',tasimelteon:'Levels about 2 times higher',prazosin:'Dizziness and falls. Beers 2023: avoid for blood pressure'}],
  ['No overall difference reported',{ramelteon:'Exposure still higher'}],
  ['Has a licence for older adults (UK)',{melatonin:'Circadin from age 55'}]]},
 {id:'children',label:'Under 18',shared:'A use in children for one purpose is not approval for another.',cats:[
  ['Labelled use for some ages',{melatonin:'UK Slenyto, for some conditions; US has no approved drug','sodium-oxybate':'Narcolepsy from 7',tasimelteon:'Smith-Magenis syndrome from 3'}],
  ['Not recommended or not for use',{agomelatine:'More hepatic events in adolescents',zopiclone:'Not for under 18'}],
  ['Not established',{daridorexant:'',eszopiclone:'',lemborexant:'',prazosin:'',ramelteon:'',suvorexant:'',zaleplon:'',zolpidem:'ADHD insomnia trial: no benefit; more dizziness and hallucinations'}]]},
 {id:'pregnancy',label:'Pregnancy',shared:'Read the full entry before drawing any conclusion. The rows group what each one says.',cats:[
  ['Not recommended, or avoid as a precaution',{agomelatine:'Fewer than 300 outcomes',melatonin:'UK licensed products',zaleplon:'No studies',zopiclone:'Late use can affect the newborn'}],
  ['Only if benefit justifies risk',{prazosin:'No adequate studies'}],
  ['Effects on the newborn are the stated concern',{zolpidem:'Late third trimester: may cause breathing depression and sedation in the newborn'}],
  ['Human data show no drug-related risk',{ramelteon:'Major birth defects or miscarriage, postmarketing data'}],
  ['No or too few human data',{daridorexant:'No animal fetal toxicity seen',eszopiclone:'Toxicity in rat pups',lemborexant:'Animal toxicity only at high multiples','sodium-oxybate':'More rat stillbirths at the highest dose',suvorexant:'Animal effects only at high multiples',tasimelteon:'Rabbit embryo death and fetal toxicity at the highest dose'}]]}]});
special.cols.forEach(c=>{const seen={};c.cats=c.cats.map(([label,drugs])=>{Object.keys(drugs).forEach(id=>{if(!BY[id])err.push('special '+c.id+' unknown '+id);if(seen[id])err.push('special '+c.id+' twice '+id);seen[id]=1;});return{label,drugs};});ALL.forEach(id=>{if(!seen[id])err.push('special '+c.id+' missing '+id);});});

const LV={N:0,L:1,M:2,H:3},LN={N:'none or minimal',L:'low',M:'moderate',H:'high'},DL={sedation:'next-day sedation',dependence:'dependence',complex:'complex sleep behaviours',onset:'speed of onset',interact:'drug interactions'};
const K=(n,dim,most,stem,right,wrong)=>{const id='hy-case-'+String(n).padStart(2,'0'),pos=(n*3)%4,o=wrong.slice();o.splice(pos,0,right);const l=x=>LV[BY[x].profile[dim]];
  wrong.forEach(w=>{if((most?l(right)-l(w):l(w)-l(right))<2)err.push(id+' gap '+w);});
  return{id,pool:'part',topic:'Profiles: '+TP,kind:'case',stem:stem+' Looking only at '+DL[dim]+', which of these four is rated '+(most?'highest':'lowest')+'?',options:o.map(x=>({t:BY[x].name,drug:x})),answer:pos,
   why:'**'+BY[right].name+'** is rated '+LN[BY[right].profile[dim]]+' for '+DL[dim]+'.',whyNot:o.map(x=>x===right?'':'Rated '+LN[BY[x].profile[dim]]+'.'),cmp:dim,from:o};};
const plus=(q,t)=>{q.why+=' '+t;return q;};
const cases=draft({note:'A study question about drug profiles. It is not a treatment recommendation.',questions:[
 plus(K(1,'sedation',1,'A team is comparing four drugs for a woman who drives early each morning.','sodium-oxybate',['melatonin','ramelteon','zaleplon']),'No driving for at least 6 hours after a dose.'),
 plus(K(2,'dependence',0,'A 44-year-old man has had an alcohol use disorder.','ramelteon',['zolpidem','eszopiclone','sodium-oxybate']),'It is still contraindicated with fluvoxamine.'),
 plus(K(3,'complex',1,'A team is reviewing four drugs after a ward incident at night.','zaleplon',['suvorexant','melatonin','tasimelteon']),'A short half-life does not remove this risk.'),
 K(4,'complex',0,'A team is comparing four profiles.','melatonin',['zolpidem','zopiclone','eszopiclone']),
 plus(K(5,'onset',1,'A team is comparing how quickly four drugs act.','zolpidem',['agomelatine','melatonin','prazosin']),'Fast onset is one profile point, not a reason to choose a drug.'),
 K(6,'onset',0,'A second team is looking for the slowest of four.','melatonin',['ramelteon','zolpidem','zaleplon']),
 plus(K(7,'dependence',1,'A team is reviewing misuse risk before prescribing.','sodium-oxybate',['daridorexant','ramelteon','melatonin']),'It is supplied only through a REMS programme.'),
 plus(K(8,'complex',1,'A man asks about acts done while asleep.','eszopiclone',['lemborexant','ramelteon','prazosin']),'Lemborexant and ramelteon still list the problem.')]});

const mnemonics=draft({items:[
 {id:'hy-mn-1',kind:'app',title:'Melatonin-receptor drugs: keep fluvoxamine away',phrase:'Moon And Rooster Time',letters:[['M','Melatonin'],['A','Agomelatine'],['R','Ramelteon'],['T','Tasimelteon']],note:'Contraindicated with ramelteon and agomelatine; avoided with melatonin and tasimelteon.',from:MEL},
 {id:'hy-mn-2',kind:'app',title:'Z drugs and complex sleep behaviours',phrase:'Stop Night Wandering',letters:[['S','Stop the drug at once if one occurs'],['N','Never again: a past episode is a contraindication'],['W','Walking, driving and other acts while not fully awake']],note:'The US box covers zolpidem, zaleplon and eszopiclone. Zopiclone follows UK information. Other sleep drugs can list this too.',from:Z},
 {id:'hy-mn-3',kind:'app',title:'Z drugs from shortest to longest half-life',phrase:'Zip, Zoom, Zzz, Eventually',letters:[['Z','Zaleplon, about 1 hour'],['Z','Zolpidem, about 2.5 to 3 hours'],['Z','Zopiclone, about 5 hours'],['E','Eszopiclone, about 6 hours']],note:'Figures are for adults and can be longer in older people. Half-life alone does not tell how long impairment lasts.',from:Z},
 {id:'hy-mn-4',kind:'app',title:'Orexin antagonists: one bar and three sleep events',phrase:'No Sleepers Can Hurry',letters:[['N','Narcolepsy is a contraindication'],['S','Sleep paralysis'],['C','Cataplexy-like symptoms'],['H','Hallucinations']],note:'Not the full list. Daytime impairment, mood change and complex sleep behaviours also matter.',from:DORA},
 {id:'hy-mn-5',kind:'app',title:'Agomelatine liver test rules',phrase:'Bloods When Dose Steps',letters:[['B','Before starting; not above 3 times the upper limit'],['W','Weeks about 3, 6, 12 and 24'],['D','Dose increase: repeat the same schedule'],['S','Stop if over 3 times the limit or liver symptoms appear']],note:'Any raised transaminase is also repeated within 48 hours. UK product information.',from:['agomelatine']},
 {id:'hy-mn-6',kind:'app',title:'Sodium oxybate: four things to remember',phrase:'SALT',letters:[['S','Slowed breathing and CNS depression (boxed)'],['A','Alcohol and sedative hypnotics are contraindicated'],['L','Load of sodium each night'],['T','Tightly restricted: abuse warning and REMS']],note:'Not the full list. Mood, parasomnias and another contraindication are on the drug page.',from:['sodium-oxybate']}]});
mnemonics.items.forEach(m=>{const caps=m.phrase.split(' ').filter(w=>/^[A-Z]/.test(w)),init=caps.length===1?caps[0]:caps.map(w=>w[0]).join('');if(init!==m.letters.map(l=>l[0]).join(''))err.push('letters '+m.id);m.letters.forEach(l=>{if(l[1][0]!==l[0])err.push('letter '+m.id+' '+l);});});

const lesson=draft({rxActs:true,boxed,mustKnow,
 tags:[{label:'US box for complex sleep behaviours',drugs:['eszopiclone','zaleplon','zolpidem']},{label:'Contraindicated in narcolepsy',drugs:DORA},{label:'Act on melatonin receptors',drugs:MEL},{label:'Rated none for dependence',drugs:['agomelatine','melatonin','prazosin','ramelteon','tasimelteon']},{label:'No FDA-approved product',drugs:['agomelatine','melatonin','zopiclone']}],
 familyRule:'**Z drugs** are thought to act around the GABA-A receptor and bring complex sleep behaviours, next-day impairment and withdrawal. **Orexin antagonists** turn down wake drive and are not for narcolepsy. **Melatonin-receptor drugs** have little dependence risk, but never combine ramelteon or agomelatine with fluvoxamine, and avoid it with melatonin and tasimelteon. **Sodium oxybate** is a restricted, strong depressant for narcolepsy (Xywav also for idiopathic hypersomnia in adults), not a general sleeping pill. **Prazosin** is a blood pressure drug used off-label for nightmares.',
 receptors,questions,monitoring,interactions,special,cases,mnemonics});

// checks
const ids={};Object.keys(L.classes).filter(k=>k!==ID).map(k=>L.classes[k]).concat(Object.values(L.effects)).forEach(c=>{(c.questions||[]).concat(...['monitoring','interactions','cases'].map(k=>(c[k]||{}).questions||[])).forEach(q=>ids[q.id]=1);});
const qs=questions.concat(monitoring.questions,interactions.questions,cases.questions);
qs.forEach(q=>{if(ids[q.id])err.push('dup '+q.id);ids[q.id]=1;if(q.options.length!==4||new Set(q.options.map(o=>o.t)).size!==4)err.push('options '+q.id);if(q.mk&&!mustKnow.some(m=>m.id===q.mk))err.push('mk '+q.id);
 if(q.cmp&&q.pool!=='part'){const l=i=>LV[BY[i].profile[q.cmp]],r=l(q.options[q.answer].drug);q.options.forEach((o,i)=>{if(i!==q.answer&&Math.abs(l(o.drug)-r)<2)err.push('gap '+q.id+' '+o.t);});}});
const n=p=>questions.filter(q=>q.pool===p).length;if(n('pre')!==5||n('post')!==10||n('retest')!==8||mustKnow.length!==10)err.push('counts');
mustKnow.forEach(m=>{if(!questions.some(q=>q.pool==='post'&&q.mk===m.id))err.push('no post question for '+m.id);});
mustKnow.concat(mnemonics.items,qs.filter(q=>!q.id.startsWith('hy-'))).forEach(x=>{if(!x.id.startsWith('hy-'))err.push('id '+x.id);});
JSON.stringify(lesson,(k,v)=>{if((k==='from'||k==='drugs')&&Array.isArray(v))v.forEach(i=>{if(!BY[i])err.push(k+' '+i);});if(k==='url'&&!/^https:/.test(v))err.push('url '+v);return v;});
if(/kaplan|sadock|stahl|—/i.test(JSON.stringify(lesson)))err.push('banned text');
// claims that depend on the entries
const same=(what,a,b)=>{if(a.slice().sort().join()!==b.slice().sort().join())err.push(what+': '+a.join());};
same('boxed',ALL.filter(i=>(BY[i].boxed||[]).length),BOX);
const grp=g=>ALL.filter(i=>BY[i].group===g);
same('z',grp('z'),Z);same('mel',grp('mel'),MEL);same('dora',grp('dora'),DORA);
if(ALL.length!==13||grp('z').length!==4||grp('mel').length!==4||grp('dora').length!==3||grp('oxy').length!==1||grp('praz').length!==1)err.push('group counts');
same('high complex',ALL.filter(i=>BY[i].profile.complex==='H'),Z);
same('no dependence',ALL.filter(i=>BY[i].profile.dependence==='N'),['agomelatine','melatonin','prazosin','ramelteon','tasimelteon']);
same('not in the US',ALL.filter(i=>BY[i].nonus),['agomelatine','zopiclone']);
DORA.forEach(i=>{if(!/narcolepsy/i.test(BY[i].interactions.join(' ')))err.push('narcolepsy '+i);});
const old=L.classes[ID];if(old&&!process.argv.includes('--force')&&[old].concat(Object.values(old)).some(x=>x&&x.status==='reviewed'))err.push('reviewed content; use --force');
if(err.length){console.error(err.join('\n'));process.exit(1);}
// --keep (with --force): a correction Isay has approved keeps the status and review date already in data/learn.js
if(old&&process.argv.includes('--keep'))[[lesson,old]].concat(['monitoring','interactions','special','cases','mnemonics'].map(k=>[lesson[k],old[k]||{}])).forEach(([n,o])=>{if(o.status){n.status=o.status;n.reviewed=o.reviewed;}});
L.classes[ID]=lesson;
const f=path.join(root,'data/learn.js'),head=fs.readFileSync(f,'utf8').split('window.PD_LEARN')[0];
fs.writeFileSync(f,head+'window.PD_LEARN = '+JSON.stringify(L,null,1)+';\n');console.log('ok',ALL.length,'drugs,',qs.length,'questions');
