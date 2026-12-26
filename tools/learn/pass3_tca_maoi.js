// Learn pass 3 content: TCAs and MAOIs, one lesson inside the antidepressants class.
// Run from PsychDrugs/: node ../pd-dev/tools/learn/pass3_tca_maoi.js [--force [--keep]]   (--keep: keep the statuses and dates found, for corrections Isay approved)
// Writes classes['tca-maoi'] into data/learn.js as draft. Every line comes from the reviewed entries named in `from`
// (receptor rows: the reviewed Library targets). Refuses to overwrite a lesson or part Isay has marked reviewed unless --force.
const fs=require('fs'),path=require('path');global.window={};const root=process.cwd();
['drugs','learn','library','library-more'].forEach(f=>require(path.join(root,'data',f+'.js')));
const D=window.PD,L=window.PD_LEARN,LIB=window.PD_LIB,ID='tca-maoi',GROUPS=['tca','maoi'],TP='TCAs and MAOIs',BY={},err=[];
D.drugs.forEach(d=>{if(d.cls==='antidepressants'&&GROUPS.includes(d.group)&&d.status==='reviewed'&&!d.historical&&!d.kind)BY[d.id]=d;});
const ALL=Object.keys(BY),TCA=ALL.filter(i=>BY[i].group==='tca'),MAOI=ALL.filter(i=>BY[i].group==='maoi');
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


const NBK={label:'StatPearls: Tricyclic Antidepressant Toxicity',url:'https://www.ncbi.nlm.nih.gov/books/NBK430931/'},RCH={label:'Royal Children\u2019s Hospital Melbourne: Tricyclic antidepressant poisoning',url:'https://www.rch.org.au/clinicalguide/guideline_index/tricyclic_antidepressant_(tca)_poisoning/'};
const IRR=['isocarboxazid','phenelzine','tranylcypromine'];

const boxed={shared:'Every one sold in the US carries the boxed warning on **suicidal thoughts and behaviour in children, adolescents and young adults**. Dosulepin, lofepramine and moclobemide are not sold in the US, so they have no boxed warning, but their pages still list suicidal thoughts and behaviour early in treatment. Watch everyone who starts one, above all early and when the dose changes.',
 exceptions:[{drugs:['tranylcypromine'],text:'Also boxed for **hypertensive crisis** with high-tyramine food or drink, or certain drugs.'},
  {drugs:['selegiline-td'],text:'The box also says **contraindicated under age 12**, because of the risk of hypertensive crisis.'},
  {drugs:['doxepin'],text:'The box is on the **capsules and oral liquid**, the antidepressant doses.'}],none:['dothiepin','lofepramine','moclobemide'],sources:src(['amitriptyline','tranylcypromine','selegiline-td','doxepin','dothiepin','lofepramine','moclobemide'])};

const VDE={label:'Van den Eynde 2022: the prescriber\u2019s guide to the MAOI diet',url:'https://pmc.ncbi.nlm.nih.gov/articles/PMC9172554/'},WSH={label:'West Suffolk NHS: MAOIs and diet, patient sheet (2020)',url:'https://www.wsh.nhs.uk/CMS-Documents/Patient-leaflets/NutritionandDieteticService/MAOI-Monoamine-Oxidase-Inhibitors-Diet-Sheet.pdf'};
const M=(n,title,text,drugs,more)=>({id:'tm-mk-'+String(n).padStart(2,'0'),title,text,drugs,sources:src(drugs).concat(more||[])});
const mustKnow=[
 M(1,'Boxed warnings','Every one sold in the US is boxed for {{suicidal thoughts and behaviour}} in children, adolescents and young adults. {{Tranylcypromine}} is also boxed for {{hypertensive crisis}}. Dosulepin, lofepramine and moclobemide are not sold in the US and have {{no boxed warning}}.',['amitriptyline','phenelzine','tranylcypromine','dothiepin','lofepramine','moclobemide']),
 M(2,'TCA overdose','Every TCA here is rated high for danger in overdose except {{lofepramine}}, which is rated moderate and still needs hospital assessment. The ECG sign to look for is a {{QRS}} of {{0.10 seconds}} or more. Monitor the heart for at least {{6 hours}}. Several labels name {{sodium bicarbonate}}. {{Amoxapine}} differs: seizures are frequent, and a narrow QRS does not mean the overdose is mild.',['amitriptyline','clomipramine','desipramine','imipramine','trimipramine','amoxapine','lofepramine','dothiepin']),
 M(3,'TCAs and the heart','Eight TCAs are contraindicated in the recovery phase after a {{heart attack}}: clomipramine, desipramine, dosulepin, imipramine, lofepramine, nortriptyline, protriptyline and trimipramine. Amitriptyline and amoxapine are {{not recommended}} in that phase. Before desipramine, ask about a family history of {{sudden death}}, arrhythmia or conduction disorder.',['imipramine','nortriptyline','desipramine','protriptyline','trimipramine','clomipramine','dothiepin','lofepramine','amitriptyline','amoxapine']),
 M(4,'CYP2D6 sets the level','TCAs are cleared through {{CYP2D6}}. Poor metabolisers can have up to about {{8 times}} the usual exposure, and inhibitors such as some SSRIs raise levels too. After stopping fluoxetine, wait at least {{5 weeks}} before a TCA.',['amitriptyline','nortriptyline','protriptyline','imipramine']),
 M(5,'Sedating or not','{{Amitriptyline}}, {{clomipramine}}, {{dosulepin}}, {{doxepin}} and {{trimipramine}} are rated high for both sedation and anticholinergic effects. {{Desipramine}} is rated low for both. {{Protriptyline}} is activating, not sedating.',['amitriptyline','clomipramine','dothiepin','doxepin','trimipramine','desipramine','protriptyline']),
 M(6,'Nortriptyline has a level window','The labelled plasma range is {{50 to 150 ng/mL}}. Check the level when the dose goes above {{100 mg}} a day. Doses above {{150 mg}} a day are not recommended.',['nortriptyline']),
 M(7,'Two TCAs with a feature of their own','{{Amoxapine}} also blocks dopamine receptors, so it can cause EPS, {{tardive dyskinesia}} and NMS. {{Clomipramine}} is the one whose US label is for {{OCD}}, from age 10. Adults never go above 250 mg a day, because of {{seizures}}. Ages 10 to 17: 3 mg/kg or 200 mg, whichever is smaller.',['amoxapine','clomipramine']),
 M(8,'Hypertensive crisis','On an MAOI, a sudden {{headache at the back of the head}} with a stiff neck, palpitations, sweating or vomiting is a {{hypertensive crisis}} until proven otherwise. {{Stop the MAOI}} and lower the blood pressure at once.',['phenelzine','tranylcypromine','isocarboxazid','selegiline-td']),
 M(9,'Who needs the diet','Phenelzine, tranylcypromine and isocarboxazid need a strict low-{{tyramine}} diet. For phenelzine and tranylcypromine it goes on for {{2 weeks}} after the last dose. The isocarboxazid label gives no figure. A 2022 prescriber\u2019s guide says 2 weeks after stopping an irreversible MAOI. The selegiline patch needs it only from {{9 mg/24 h}}, and for 2 weeks after going back to 6 mg or stopping. With {{moclobemide}}, only large amounts are avoided.',['phenelzine','tranylcypromine','isocarboxazid','selegiline-td','moclobemide'],[VDE]),
 M(10,'Gaps when switching','The TCA labels ask for at least {{14 days}} after an MAOI. After {{moclobemide}} stops, a TCA or other antidepressant can generally start the {{next day}}. Before phenelzine, tranylcypromine, isocarboxazid or the selegiline patch, wait {{5 weeks}} after fluoxetine.',['amitriptyline','nortriptyline','moclobemide','phenelzine','tranylcypromine','isocarboxazid','selegiline-td'])];

const mk=n=>'tm-mk-'+String(n).padStart(2,'0');
const questions=[
 Q('tm-q-01','pre','TCA overdose','After a TCA overdose, which ECG finding signals a severe poisoning?','QRS of 0.10 seconds or more',[['PR of 0.16 seconds','This is within the normal range.'],['A heart rate of 80','This is a normal rate.'],['Tall P waves only','Not the sign the labels name.']],'A wide QRS warns of seizures and arrhythmia.',['amitriptyline','desipramine'],{mk:mk(2)}),
 Q('tm-q-02','pre','Diet','Which dose of the selegiline patch needs no special diet?','6 mg/24 h',[['9 mg/24 h','The tyramine diet starts at this dose.'],['12 mg/24 h','Needs the tyramine diet.'],['Every dose needs it','The lowest patch does not.']],'The diet applies from 9 mg/24 h.',['selegiline-td'],{mk:mk(9)}),
 Q('tm-q-03','pre','Sedation','Which of these four is rated lowest for sedation?','Protriptyline',[['Amitriptyline','Rated high.'],['Doxepin','Rated high.'],['Trimipramine','Rated high.']],'Protriptyline is activating. Its dose increases go into the morning dose.',['protriptyline','amitriptyline','doxepin','trimipramine'],{mk:mk(5),cmp:'sedation'}),
 Q('tm-q-04','pre','Hypertensive crisis','A man on phenelzine gets a sudden headache at the back of his head and a stiff neck after eating aged cheese. What is the first thought?','Hypertensive crisis',[['Tension headache','Too mild for this story: MAOI, tyramine and a sudden headache.'],['Alcohol withdrawal','Nothing here points to it.'],['Lithium toxicity','Nothing says he takes lithium.']],'Aged cheese is rich in tyramine, which an MAOI stops the body from clearing.',['phenelzine'],{mk:mk(8),kind:'case'}),
 Q('tm-q-05','pre','Special features','Which TCA has only OCD as its approved use on the US label?','Clomipramine',[['Nortriptyline','Labelled for depression.'],['Imipramine','Labelled for depression, and for bedwetting in children.'],['Desipramine','Labelled for depression.']],'It is approved for OCD from age 10, and not for depression in the US.',['clomipramine','nortriptyline','imipramine','desipramine'],{mk:mk(7)}),

 Q('tm-q-06','post','Boxed warnings','Which MAOI is also boxed for hypertensive crisis?','Tranylcypromine',[['Phenelzine','It can cause one, but its box is about suicidality.'],['Isocarboxazid','It can cause one, but its box is about suicidality.'],['Moclobemide','No boxed warning is listed for it.']],'Its box names high-tyramine food or drink, and certain drugs.',['tranylcypromine','phenelzine','isocarboxazid','moclobemide'],{mk:mk(1)}),
 Q('tm-q-07','post','TCA overdose','A woman has taken a large amount of amitriptyline. She is awake and her first ECG is normal. What do the labels ask for?','Heart monitoring for at least 6 hours',[['Discharge now, because the ECG is normal','Too early: the labels ask for at least 6 hours.'],['Another ECG in a week','Far too late.'],['A plasma level to decide the treatment','TCA levels do not guide overdose treatment.']],'A TCA overdose can worsen after a calm start. Follow your hospital protocol.',['amitriptyline','clomipramine','imipramine','nortriptyline'],{mk:mk(2),kind:'case'}),
 Q('tm-q-08','post','Heart','A man had a heart attack 10 days ago and is still in the acute recovery phase. What do the labels say about starting nortriptyline?','Contraindicated',[['Safe at the usual dose','It is contraindicated in this phase.'],['Safe if given at bedtime','Timing does not remove the risk.'],['Safe with a weekly ECG','The label does not offer this option.']],'The same rule is on clomipramine, desipramine, dosulepin, imipramine, lofepramine, protriptyline and trimipramine.',['nortriptyline','imipramine'],{mk:mk(3),kind:'case'}),
 Q('tm-q-09','post','CYP interactions','A woman stopped fluoxetine last week and needs amitriptyline. How long after stopping should she wait in total?','At least 5 weeks',[['At least 3 days','Far too short.'],['At least 1 week','Too short: fluoxetine leaves slowly.'],['At least 2 weeks','This is the gap after an MAOI.']],'Fluoxetine and its metabolite leave slowly and block CYP2D6, so TCA levels would rise.',['amitriptyline'],{mk:mk(4),kind:'case'}),
 Q('tm-q-10','post','Anticholinergic effects','Which of these four is rated lowest for anticholinergic effects?','Desipramine',[['Amitriptyline','Rated high.'],['Clomipramine','Rated high.'],['Imipramine','Rated high.']],'Desipramine mainly blocks norepinephrine reuptake and is rated low.',['desipramine','amitriptyline','clomipramine','imipramine'],{mk:mk(5),cmp:'ach'}),
 Q('tm-q-11','post','Plasma levels','Which TCA here has a labelled plasma range of 50 to 150 ng/mL?','Nortriptyline',[['Desipramine','No best range is established for it.'],['Imipramine','Its label gives no range.'],['Doxepin','No range is given.']],'Check the level when the dose goes above 100 mg a day.',['nortriptyline','desipramine','imipramine','doxepin'],{mk:mk(6)}),
 Q('tm-q-12','post','Special features','A woman on a tricyclic-type antidepressant develops lip-smacking movements. Which drug best explains this?','Amoxapine',[['Nortriptyline','Its entry does not list tardive dyskinesia.'],['Protriptyline','Its entry does not list tardive dyskinesia.'],['Trimipramine','Its entry does not list tardive dyskinesia.']],'Amoxapine blocks dopamine receptors, like an antipsychotic. It is a breakdown product of loxapine.',['amoxapine','nortriptyline','protriptyline','trimipramine'],{mk:mk(7),kind:'case'}),
 Q('tm-q-13','post','Hypertensive crisis','A woman on isocarboxazid has a hypertensive crisis. What does the label ask for first?','Stop the drug and lower the blood pressure at once',[['Halve the dose and recheck next week','A crisis can be fatal and needs action now.'],['Give pseudoephedrine','A sympathomimetic would make it worse.'],['Wait for the headache to pass','Brain bleeding can be fatal.']],'The label names phentolamine 5 mg IV, given slowly. Follow your hospital protocol.',['isocarboxazid'],{mk:mk(8),kind:'case'}),
 Q('tm-q-14','post','Diet','Phenelzine was stopped today. How long does the tyramine diet go on?','2 more weeks',[['It ends today','The enzyme stays blocked after the last dose.'],['1 more day','Too short.'],['6 more months','Longer than the label asks.']],'MAO inhibition outlasts the drug.',['phenelzine'],{mk:mk(9)}),
 Q('tm-q-15','post','Switching','Moclobemide has been stopped. When can a tricyclic generally start?','The next day',[['After 2 weeks','This is the gap after an irreversible MAOI.'],['After 3 weeks','Longer than needed.'],['After 5 weeks','This is the gap after fluoxetine.']],'Moclobemide is reversible and leaves quickly, with a half-life of 1 to 4 hours.',['moclobemide'],{mk:mk(10)}),

 Q('tm-q-16','retest','TCA overdose','Which treatment do the clomipramine, desipramine and trimipramine entries name for the heart effects of an overdose?','Bicarbonate',[['Physostigmine','Not named in these entries.'],['Flumazenil','This is for benzodiazepines.'],['Haemodialysis','Not named. The trimipramine entry says dialysis does not help.']],'Clomipramine entry: keep the pH at 7.45 to 7.55.',['clomipramine','desipramine','trimipramine'],{mk:mk(2)}),
 Q('tm-q-17','retest','Switching','An irreversible MAOI has been stopped. How long do the TCA labels ask to wait before starting a TCA?','At least 14 days',[['At least 1 day','This fits moclobemide, which is reversible.'],['At least 3 days','Too short.'],['At least 7 days','Too short by the TCA labels.']],'Nortriptyline, imipramine and the other TCA labels say 14 days.',['nortriptyline','imipramine','amitriptyline'],{mk:mk(10)}),
 Q('tm-q-18','retest','Diet','A man on the 9 mg/24 h selegiline patch goes back to 6 mg/24 h. When can he stop the tyramine diet?','After 2 more weeks',[['The same day','Too early: the enzyme is still blocked.'],['After 1 day','Too early.'],['Never','The 6 mg patch needs no special diet.']],'The diet goes on for 2 weeks after dropping to 6 mg or stopping.',['selegiline-td'],{mk:mk(9),kind:'case'}),
 Q('tm-q-19','retest','Heart','Before desipramine, which family history matters most?','Sudden death or arrhythmia',[['Colour blindness','Not related.'],['Gallstones','Not related.'],['Asthma','Its entry does not ask for this.']],'Its label asks for extreme caution with this family history.',['desipramine'],{mk:mk(3)}),
 Q('tm-q-20','retest','CYP interactions','About how much higher can TCA exposure be in a CYP2D6 poor metaboliser?','Up to about 8 times',[['No higher','CYP2D6 is the main way out for these drugs.'],['Up to about 10% higher','Far too small.'],['Up to about 100 times','Far too large.']],'About 7 to 10% of Caucasians are poor metabolisers, on the US labels.',['amitriptyline','nortriptyline','trimipramine'],{mk:mk(4)}),
 Q('tm-q-21','retest','Plasma levels','A man takes nortriptyline 125 mg a day. What does the label ask for?','A plasma level',[['A bone scan','Not related.'],['A weekly neutrophil count','This belongs to clozapine.'],['A thyroid scan','Not related.']],'The level is checked when the dose goes above 100 mg a day.',['nortriptyline'],{mk:mk(6),kind:'case'}),
 Q('tm-q-22','retest','Special features','Why is clomipramine never taken above 250 mg a day by adults?','Risk of seizures',[['Risk of kidney stones','Not a listed effect.'],['Loss of taste','Not the reason for the limit.'],['Risk of gout','Not a listed effect.']],'Seizures reached 1.45% at one year with doses up to 300 mg a day.',['clomipramine'],{mk:mk(7)}),
 Q('tm-q-23','retest','Hypertensive crisis','A woman on tranylcypromine has a cold. Which kind of product must she not take?','A decongestant with pseudoephedrine',[['Plain saline nose drops','No sympathomimetic in it.'],['Honey and warm water','No interaction listed.'],['Steam inhalation','No drug in it.']],'Sympathomimetics can set off a hypertensive crisis with an MAOI.',['tranylcypromine'],{mk:mk(8),kind:'case'})];

const receptors=[
 {target:'Muscarinic receptors',effect:'Dry mouth, constipation, blurred vision and urinary retention',dim:'ach',note:'Strongest with amitriptyline, clomipramine, dosulepin, doxepin, imipramine and trimipramine.',sources:[lib('ach'),NBK]},
 {target:'Histamine H1 receptors',effect:'Sleepiness',dim:'sedation',note:'Doxepin blocks H1 strongly enough to be used for insomnia at 3 to 6 mg.',sources:[NBK].concat(src(['doxepin']))},
 {target:'Alpha-1 receptors',effect:'Blood pressure drop on standing (TCAs)',dim:'ortho',note:'MAOIs can also drop the blood pressure on standing.',sources:[lib('fadr'),NBK]},
 {target:'Cardiac sodium channels',effect:'Wide QRS and arrhythmia in overdose',dim:'overdose',note:'TCAs only. This is why sodium bicarbonate is used.',sources:[RCH].concat(src(['desipramine']))},
 {target:'Dopamine D2 receptors',effect:'EPS, tardive dyskinesia and raised prolactin',dim:null,note:'Marked with amoxapine. Tardive dyskinesia is also on the amitriptyline and doxepin labels.',sources:src(['amoxapine','amitriptyline','doxepin']).concat([lib('apt')])},
 {target:'MAO-A in the gut and liver',effect:'Hypertensive crisis after tyramine-rich food',dim:null,note:'MAO-A normally breaks tyramine down. Moclobemide lets go of the enzyme, so its food rules are lighter.',sources:[lib('fmao')].concat(src(['phenelzine','moclobemide']))}];

const monitoring=draft({tracks:[
 {id:'everyone',label:'Everyone',title:'Checks for every TCA and MAOI',steps:[
   {when:'Before starting',what:'Ask about **bipolar disorder** or mania. Ask what was stopped and when: **MAOI, SSRI, fluoxetine**'},
   {when:'First months',what:'**Suicidal thoughts and behaviour**, agitation, switch to mania'},
   {when:'After each dose change',what:'Suicidal thoughts again'},
   {when:'When stopping',what:'**Taper** after long use. Stopping tranylcypromine suddenly can cause delirium within 1 to 3 days'}],from:['nortriptyline','trimipramine','amitriptyline','tranylcypromine','phenelzine','moclobemide']},
 {id:'heart',label:'Heart',title:'TCAs: heart and ECG',steps:[
   {when:'Before starting',what:'Ask about heart disease, a **recent heart attack** and, for desipramine, a **family history of sudden death**'},
   {when:'Imipramine',what:'**ECG** before larger-than-usual doses and at intervals until steady state'},
   {when:'Desipramine',what:'ECG often at doses up to 300 mg: QRS, QT and PR'},
   {when:'Trimipramine',what:'ECG in heart disease, older people and high doses (above 2.5 mg/kg a day)'},
   {when:'Protriptyline',what:'Pulse, blood pressure lying and standing, and ECG. Close watch above 20 mg a day in older adults'},
   {when:'Dosulepin',what:'Pulse, blood pressure and **ECG**, particularly in older people and in heart disease'},
   {when:'Lofepramine',what:'Blood pressure before starting. Pulse, and an ECG when there is heart or QT risk'}],
  note:'The amitriptyline, clomipramine and nortriptyline entries say their labels set no routine ECG schedule.',from:['imipramine','desipramine','trimipramine','protriptyline','dothiepin','lofepramine','amitriptyline','clomipramine','nortriptyline']},
 {id:'blood',label:'Blood tests',title:'Levels, blood count and liver',steps:[
   {when:'Nortriptyline above 100 mg a day',what:'**Plasma level**: 50 to 150 ng/mL'},
   {when:'A CYP2D6 inhibitor is added',what:'TCA level'},
   {when:'Fever and sore throat on a TCA',what:'**White cell count**'},
   {when:'Lofepramine',what:'**Liver tests**, above all in the first 3 months. Blood count if there is fever, sore throat or another sign of infection, and consider periodic counts'},
   {when:'Isocarboxazid',what:'Liver tests from time to time. Stop at the first sign of liver trouble'},
   {when:'Tranylcypromine',what:'Liver enzymes. Glucose in people on insulin or other glucose-lowering drugs'},
   {when:'Phenelzine',what:'Liver tests if symptoms suggest liver injury. Glucose in diabetes'}],
  note:'TCA levels do not guide the treatment of an overdose.',from:['nortriptyline','amoxapine','desipramine','clomipramine','imipramine','lofepramine','isocarboxazid','tranylcypromine','phenelzine']},
 {id:'bp',label:'Blood pressure',title:'MAOIs: blood pressure and diet',steps:[
   {when:'Before starting',what:'**Blood pressure**. Not for anyone with pheochromocytoma'},
   {when:'During treatment',what:'Blood pressure **lying and standing**. Diet and every new medicine, including cold remedies'},
   {when:'Sudden headache or palpitations',what:'Treat as a possible **hypertensive crisis**'},
   {when:'After stopping',what:'Diet for **2 more weeks** with phenelzine, tranylcypromine and the selegiline patch at 9 or 12 mg'}],
  note:'The isocarboxazid label gives no number of days for the diet after stopping, though it says the enzyme block may last a substantial time. A 2022 prescriber\u2019s guide says 2 weeks after stopping an irreversible MAOI, and one UK hospital diet sheet (2020) asks for 3 to 4 weeks: both are among the sources on the isocarboxazid page. Moclobemide needs lighter food rules, but blood pressure is still watched in hypertension.',from:['tranylcypromine','phenelzine','isocarboxazid','selegiline-td','moclobemide']},
 {id:'movement',label:'Amoxapine',title:'Amoxapine: movements and seizures',steps:[
   {when:'Before starting and before raising the dose',what:'**Seizure history**'},
   {when:'During treatment',what:'**Abnormal movements** and EPS. Stop if possible when signs appear'},
   {when:'Fever, rigidity and confusion',what:'Think of **NMS**'}],note:'Tardive dyskinesia risk appears highest in older women.',from:['amoxapine']},
 {id:'surgery',label:'Surgery',title:'Before elective surgery',steps:[
   {when:'Phenelzine, tranylcypromine, isocarboxazid',what:'Stop **at least 10 days** before'},
   {when:'Amitriptyline, nortriptyline, protriptyline, trimipramine',what:'Stop **several days** before, if possible'},
   {when:'Imipramine and desipramine',what:'Stop before surgery. Desipramine as early as possible'},
   {when:'Dosulepin',what:'The entry gives no stop interval. **Tell the anaesthetist**: adrenaline and noradrenaline, also in some local anaesthetics, act more strongly'},
   {when:'Moclobemide and the selegiline patch',what:'No set interval. **Tell the anaesthetist** early'}],
  note:'The lofepramine entry gives no advice about surgery.',from:['phenelzine','tranylcypromine','isocarboxazid','amitriptyline','nortriptyline','protriptyline','trimipramine','desipramine','imipramine','dothiepin','moclobemide','selegiline-td']}],
 questions:[
 Q('tm-mon-01','part','Monitoring','A man on imipramine has a fever and a sore throat. Which test is needed?','White cell count',[['Thyroid function'],['Serum calcium'],['Lipids']],'TCAs can rarely cause agranulocytosis.',['imipramine'],{kind:'case'}),
 Q('tm-mon-02','part','Monitoring','How long before elective surgery is phenelzine stopped?','At least 10 days',[['At least 1 day'],['At least 2 days'],['At least 5 days']],'Tranylcypromine and isocarboxazid have the same rule.',['phenelzine','tranylcypromine','isocarboxazid']),
 Q('tm-mon-03','part','Monitoring','When does the imipramine label ask for an ECG?','Before larger-than-usual doses, then until steady state',[['Only after a year'],['Never'],['Only when stopping']],'With heart disease, the heart is watched at every dose.',['imipramine']),
 Q('tm-mon-04','part','Monitoring','How should blood pressure be measured in someone on phenelzine?','Lying and standing',[['Only after exercise'],['Only at night'],['Only when there is a headache']],'Low blood pressure on standing is common.',['phenelzine']),
 Q('tm-mon-05','part','Monitoring','Which movement problem is watched for with amoxapine?','Tardive dyskinesia',[['Essential tremor'],['Huntington disease'],['Restless legs from low iron']],'It blocks dopamine receptors, and the movements may not go away.',['amoxapine']),
 Q('tm-mon-06','part','Monitoring','Tranylcypromine was stopped suddenly 2 days ago and the man is now confused. What does the entry suggest?','Withdrawal delirium',[['A normal response'],['Low vitamin C'],['Tyramine shortage']],'It starts within 1 to 3 days, even after low doses. Taper slowly.',['tranylcypromine'],{kind:'case'}),
 Q('tm-mon-07','part','Monitoring','What should every MAOI patient check before buying a cold remedy?','Whether it is safe with an MAOI',[['Whether it is sugar-free'],['Whether it is a capsule'],['Whether it is a local brand']],'Decongestants and dextromethorphan are dangerous with MAOIs.',['phenelzine','isocarboxazid','moclobemide']),
 Q('tm-mon-08','part','Monitoring','A 78-year-old takes protriptyline 25 mg a day. What needs close watching at this dose?','The heart',[['The hearing'],['The skin colour'],['The calcium level']],'In older adults the label asks for close heart monitoring above 20 mg a day.',['protriptyline'],{kind:'case'})]});

const interactions=draft({lead:'The pairs worth knowing by heart. Every drug page has the full list.',pairs:[
 {a:'Any TCA',b:'an MAOI',text:'**Contraindicated.** The TCA labels ask for at least 14 days after an MAOI, and most ask for the same gap from the TCA to an MAOI. NHS advice is 21 days from isocarboxazid to clomipramine or imipramine. After moclobemide, a TCA can generally start the next day.',dir:'no',from:['clomipramine','desipramine','doxepin','imipramine','nortriptyline','trimipramine','isocarboxazid','moclobemide']},
 {a:'Any MAOI',b:'an SSRI or SNRI',text:'**Contraindicated**: serotonin syndrome. After fluoxetine, wait at least 5 weeks before an irreversible MAOI. Moclobemide also needs a long wait, with no fixed figure. After phenelzine, isocarboxazid or the selegiline patch, wait 2 weeks before an SSRI.',dir:'no',from:['phenelzine','tranylcypromine','selegiline-td','isocarboxazid','moclobemide']},
 {a:'Any MAOI',b:'pethidine (meperidine) or dextromethorphan',text:'**Do not combine**: risk of serotonin syndrome. Dextromethorphan is in many cough medicines.',dir:'no',from:MAOI.slice()},
 {a:'Phenelzine, tranylcypromine or isocarboxazid',b:'decongestants and stimulants',text:'**Contraindicated**: hypertensive crisis. Check cold, hay fever and weight-loss products. With moclobemide, avoid ephedrine and pseudoephedrine too. With the selegiline patch, monitor blood pressure.',dir:'no',from:MAOI.slice()},
 {a:'Phenelzine, tranylcypromine or isocarboxazid',b:'tyramine-rich food',text:'**Hypertensive crisis.** Aged cheese, dry or cured sausage, pickled herring, yeast extract, sauerkraut. **Beer**: none with phenelzine or isocarboxazid, even alcohol-free; no tap or unpasteurised beer with tranylcypromine. The selegiline patch joins this list from 9 mg/24 h.',dir:'risk',from:IRR.concat('selegiline-td')},
 {a:'Any TCA',b:'linezolid or IV methylene blue',text:'**Do not start together.** Linezolid and methylene blue act as MAOIs.',dir:'no',from:['amitriptyline','clomipramine','desipramine','doxepin','imipramine','nortriptyline','trimipramine']},
 {a:'Any TCA',b:'CYP2D6 inhibitors such as fluoxetine, paroxetine or quinidine',text:'TCA levels rise and can reach the toxic range. Lower the dose and check levels.',dir:'up',from:['amitriptyline','desipramine','imipramine','nortriptyline']},
 {a:'Clomipramine',b:'fluvoxamine',text:'Clomipramine levels rise, through CYP1A2.',dir:'up',from:['clomipramine']},
 {a:'Doxepin',b:'cimetidine',text:'Doxepin exposure roughly doubles. Insomnia tablets (Silenor): no more than **3 mg**.',dir:'up',from:['doxepin']},
 {a:'Moclobemide',b:'cimetidine',text:'Moclobemide is cleared more slowly. Cut its daily dose to **a half or a third**.',dir:'up',from:['moclobemide']},
 {a:'Selegiline patch',b:'carbamazepine',text:'**Contraindicated**: selegiline exposure doubles.',dir:'no',from:['selegiline-td']},
 {a:'Clomipramine or imipramine',b:'clonidine',text:'The TCA blocks its effect on blood pressure.',dir:'down',from:['clomipramine','imipramine']},
 {a:'Amitriptyline or amoxapine',b:'other anticholinergic drugs',text:'Higher risk of **paralytic ileus**. With amitriptyline, dangerously high fever as well.',dir:'risk',from:['amitriptyline','amoxapine']},
 {a:'Phenelzine, tranylcypromine or isocarboxazid',b:'insulin or diabetes tablets',text:'Risk of **low blood sugar**. Doses may need to come down.',dir:'risk',from:IRR.slice()}],
 questions:[
 Q('tm-ix-01','part','Interactions','A woman on tranylcypromine has a cough. Which ingredient must be avoided?','Dextromethorphan',[['Glucose syrup'],['Menthol flavour'],['Citric acid']],'It is contraindicated with MAOIs, because of serotonin syndrome.',['tranylcypromine'],{kind:'case'}),
 Q('tm-ix-02','part','Interactions','Which opioid is best known as dangerous with MAOIs?','Pethidine (meperidine)',[['Naloxone'],['Loperamide'],['Methylnaltrexone']],'All five MAOI entries say not to combine them.',['phenelzine','tranylcypromine','selegiline-td','moclobemide','isocarboxazid']),
 Q('tm-ix-03','part','Interactions','A man on Silenor (doxepin) for insomnia takes cimetidine. What is the most doxepin he should take?','3 mg',[['6 mg'],['10 mg'],['25 mg']],'Cimetidine roughly doubles doxepin exposure.',['doxepin'],{kind:'case'}),
 Q('tm-ix-04','part','Interactions','Paroxetine is added to desipramine. What happens to the desipramine level?','It rises sharply',[['It falls by half'],['It does not change'],['It falls to zero']],'Desipramine depends heavily on CYP2D6. Check levels when an inhibitor is added.',['desipramine']),
 Q('tm-ix-05','part','Interactions','What does carbamazepine do to exposure from the selegiline patch?','Doubles it',[['Halves it'],['Leaves it unchanged'],['Removes it']],'The pair is contraindicated.',['selegiline-td']),
 Q('tm-ix-06','part','Interactions','A man on imipramine is given clonidine for blood pressure. What is the problem?','Clonidine may not work',[['Clonidine causes a rash'],['Imipramine is not absorbed'],['Imipramine becomes an MAOI']],'Imipramine and clomipramine block the effect of clonidine.',['imipramine','clomipramine'],{kind:'case'}),
 Q('tm-ix-07','part','Interactions','A diabetic woman on insulin starts phenelzine. What should be expected?','She may need less insulin',[['She will always need twice as much insulin'],['Insulin will stop being absorbed'],['No change is possible']],'MAOIs can lower blood sugar in people on diabetes drugs.',['phenelzine'],{kind:'case'}),
 Q('tm-ix-08','part','Interactions','Which food is most dangerous with phenelzine?','Aged cheese',[['Cottage cheese'],['Fresh rice'],['Boiled egg']],'Aged and fermented foods are rich in tyramine. Cottage and cream cheese are allowed on its label.',['phenelzine'])]});

const special=draft({cols:[
 {id:'kidney',label:'Kidney',cats:[
  ['Contraindicated in severe impairment',{isocarboxazid:'Otherwise watch for build-up',lofepramine:'Caution in milder disease',phenelzine:'Severe impairment or kidney disease'}],
  ['Caution, no dose figure',{amoxapine:'Take kidney function into account, above all in older adults',clomipramine:'Significant impairment',desipramine:'Checking kidney function may help in older adults',dothiepin:'Severe kidney disease: toxic levels can build up',imipramine:'Significant impairment',trimipramine:'Largely cleared by the kidney'}],
  ['No dose change',{moclobemide:'','selegiline-td':'Not studied in end-stage disease or dialysis'}],
  ['No guidance in the label',{amitriptyline:'',doxepin:'Not studied',nortriptyline:'',protriptyline:'',tranylcypromine:''}]]},
 {id:'liver',label:'Liver',cats:[
  ['Contraindicated',{dothiepin:'Severe liver disease. Caution in milder impairment',isocarboxazid:'Past liver disease or abnormal liver tests',lofepramine:'Severe impairment. Caution in milder disease: it can raise liver enzymes itself',phenelzine:'Past liver disease or abnormal liver tests'}],
  ['Lower dose',{doxepin:'Silenor: start 3 mg. Capsules: not studied, levels may be higher',moclobemide:'Severe: a half to a third of the daily dose'}],
  ['Caution, no dose figure',{amitriptyline:'',amoxapine:'Take liver function into account',clomipramine:'Known liver disease: check enzymes periodically',imipramine:'Significant impairment',tranylcypromine:'Watch for liver injury. In cirrhosis, for excess drowsiness',trimipramine:''}],
  ['No dose change',{'selegiline-td':'Mild or moderate. Not studied in severe'}],
  ['No dosing guidance',{desipramine:'Cleared by the liver',nortriptyline:'Rare jaundice and enzyme rises. Isolated deaths from cholestasis',protriptyline:''}]]},
 {id:'older',label:'Older adults',shared:'Shared by most: **drops in blood pressure on standing**, and so falls. TCAs can also cause **confusion**. The rows are about dose.',cats:[
  ['Lower dose given in the entry',{amitriptyline:'For example 10 mg three times a day plus 20 mg at bedtime',amoxapine:'Start 25 mg two or three times a day, max 300 mg. Tardive dyskinesia risk highest in older women',desipramine:'25 to 100 mg, max 150 mg',dothiepin:'Start 50 to 75 mg a day, or avoid. More heart toxicity and confusion',doxepin:'Silenor: start 3 mg. Capsules: start lower',imipramine:'Start 30 to 40 mg, generally not above 100 mg',nortriptyline:'30 to 50 mg a day',protriptyline:'Start 5 mg three times a day. Watch the heart above 20 mg','selegiline-td':'6 mg/24 h from age 65',trimipramine:'Start 50 mg, max 100 mg'}],
  ['Lower dose, no figure',{clomipramine:'Higher risk of low sodium',lofepramine:'Lower doses may be enough. Watch for constipation and ileus',phenelzine:'Low end of the range',tranylcypromine:'Raise gradually. More serious reactions'}],
  ['No dose change',{moclobemide:''}],
  ['No dosing guidance',{isocarboxazid:'Watch blood pressure on standing'}]]},
 {id:'children',label:'Under 18',shared:'Those sold in the US carry the boxed warning on suicidal thoughts in young people. Dosulepin, lofepramine and moclobemide are not sold there and have none.',cats:[
  ['Has a labelled use',{clomipramine:'OCD from 10. Max 3 mg/kg or 200 mg a day, whichever is smaller',imipramine:'Bedwetting from 6, tablets only. Not for depression'}],
  ['Contraindicated',{moclobemide:'Children. Not recommended under 18','selegiline-td':'Under 12: hypertensive crisis. Not shown to work at 12 to 17'}],
  ['Adolescent dose given, but not for children',{amitriptyline:'Not recommended under 12',desipramine:'Sudden deaths reported in children',nortriptyline:'Not recommended under 18, although a dose is printed',protriptyline:'5 mg three times a day to start',trimipramine:'50 to 100 mg a day'}],
  ['No labelled use',{amoxapine:'',dothiepin:'Not recommended for children. Australia: not under 18',doxepin:'',isocarboxazid:'Not recommended under 16',lofepramine:'Not recommended under 18',phenelzine:'',tranylcypromine:''}]]},
 {id:'pregnancy',label:'Pregnancy',shared:'None has good human safety data. The rows show what each entry adds.',cats:[
  ['Problems reported in babies',{clomipramine:'Newborn withdrawal: jitteriness, tremor, seizures',dothiepin:'Late pregnancy: newborn symptoms. Avoid unless there is a compelling reason',doxepin:'Third trimester: poor newborn adaptation',imipramine:'Birth defects reported, cause not established. Only if the need justifies the risk',lofepramine:'Late pregnancy: newborn withdrawal, breathing depression, agitation. Only for compelling reasons',tranylcypromine:'Limited reports of placental infarction and birth defects'}],
  ['Only if benefit outweighs risk',{amitriptyline:'No harm in animals, but crosses the placenta',amoxapine:'Harmful in animals',isocarboxazid:'Only if clearly needed',trimipramine:'Harmful in animals'}],
  ['No or too few human data',{desipramine:'Safety not established',moclobemide:'No fetal risk in animals',nortriptyline:'Safety not established',phenelzine:'Safety not established',protriptyline:'Safety not established','selegiline-td':'Slight defects in animals. Weigh the hypertensive crisis risk'}]]}]});
special.cols.forEach(c=>{const seen={};c.cats=c.cats.map(([label,drugs])=>{Object.keys(drugs).forEach(id=>{if(!BY[id])err.push('special '+c.id+' unknown '+id);if(seen[id])err.push('special '+c.id+' twice '+id);seen[id]=1;});return{label,drugs};});ALL.forEach(id=>{if(!seen[id])err.push('special '+c.id+' missing '+id);});});

const LV={N:0,L:1,M:2,H:3},LN={N:'none or minimal',L:'low',M:'moderate',H:'high'},DL={qtc:'QTc and heart conduction',ach:'anticholinergic effects',sexual:'sexual side effects',sedation:'sedation',weight:'weight gain',ortho:'blood pressure drops on standing',overdose:'danger in overdose'};
const K=(n,dim,most,stem,right,wrong)=>{const id='tm-case-'+String(n).padStart(2,'0'),pos=(n*3)%4,o=wrong.slice();o.splice(pos,0,right);const l=x=>LV[BY[x].profile[dim]];
  wrong.forEach(w=>{if((most?l(right)-l(w):l(w)-l(right))<2)err.push(id+' gap '+w);});
  return{id,pool:'part',topic:'Profiles: '+TP,kind:'case',stem:stem+' Looking only at '+DL[dim]+', which of these four is rated '+(most?'highest':'lowest')+'?',options:o.map(x=>({t:BY[x].name,drug:x})),answer:pos,
   why:'**'+BY[right].name+'** is rated '+LN[BY[right].profile[dim]]+' for '+DL[dim]+'.',whyNot:o.map(x=>x===right?'':'Rated '+LN[BY[x].profile[dim]]+'.'),cmp:dim,from:o};};
const plus=(q,t)=>{q.why+=' '+t;return q;};
const cases=draft({note:'A study question about drug profiles. It is not a treatment recommendation.',questions:[
 K(1,'sedation',0,'A 45-year-old bus driver cannot afford to be drowsy at work.','protriptyline',['amitriptyline','clomipramine','doxepin']),
 K(2,'ach',1,'A 70-year-old man has an enlarged prostate and constipation.','imipramine',['desipramine','moclobemide','selegiline-td']),
 K(3,'ach',0,'A 62-year-old woman already has a very dry mouth.','desipramine',['amitriptyline','doxepin','trimipramine']),
 K(4,'ortho',0,'A 74-year-old woman has fallen twice after getting up from a chair.','moclobemide',['clomipramine','phenelzine','tranylcypromine']),
 K(5,'weight',0,'A 33-year-old woman gained 12 kg on her last antidepressant.','tranylcypromine',['amitriptyline','clomipramine','phenelzine']),
 K(6,'sexual',1,'A 36-year-old man asks which option is most likely to affect his sex life.','phenelzine',['isocarboxazid','moclobemide','tranylcypromine']),
 plus(K(7,'qtc',0,'A 50-year-old woman has a borderline QTc on her last ECG.','isocarboxazid',['desipramine','imipramine','protriptyline']),'It has other heart limits: it is contraindicated in cardiovascular disease and hypertension.'),
 plus(K(8,'overdose',0,'A team is comparing how dangerous four antidepressants are when too much is taken.','moclobemide',['amitriptyline','desipramine','phenelzine']),'Mixed overdoses with moclobemide can still be life-threatening.')]});

const mnemonics=draft({items:[
 {id:'tm-mn-1',kind:'app',title:'TCA overdose: what the labels ask for',phrase:'QRS',letters:[['Q','QRS width: 0.10 seconds or more is a danger sign'],['R','Rhythm: monitor the heart for at least 6 hours'],['S','Sodium bicarbonate, to a pH of 7.45 to 7.55']],note:'A memory aid, not a protocol. With amoxapine a narrow QRS does not rule out a severe overdose.',from:['amitriptyline','clomipramine','trimipramine','amoxapine']},
 {id:'tm-mn-2',kind:'app',title:'The five TCAs rated high for sedation',phrase:'All Cats Do Doze Together',letters:[['A','Amitriptyline'],['C','Clomipramine'],['D','Dosulepin (dothiepin)'],['D','Doxepin'],['T','Trimipramine']],from:['amitriptyline','clomipramine','dothiepin','doxepin','trimipramine']},
 {id:'tm-mn-3',kind:'app',title:'The five MAOIs',phrase:'Please Try It Sans Marmite',letters:[['P','Phenelzine'],['T','Tranylcypromine'],['I','Isocarboxazid'],['S','Selegiline patch'],['M','Moclobemide']],note:'Marmite is a yeast extract, and yeast extract is on the tyramine list.',from:MAOI.slice()},
 {id:'tm-mn-4',kind:'app',title:'Signs of a hypertensive crisis',phrase:'Stinky Parmesan Hurts Very Suddenly',letters:[['S','Stiff neck'],['P','Palpitations'],['H','Headache at the back of the head'],['V','Vomiting'],['S','Sweating']],from:IRR.slice()},
 {id:'tm-mn-5',kind:'app',title:'Amoxapine: what its dopamine block can cause',phrase:'TEN',letters:[['T','Tardive dyskinesia'],['E','EPS'],['N','NMS']],from:['amoxapine']}]});
mnemonics.items.forEach(m=>{const caps=m.phrase.split(' ').filter(w=>/^[A-Z]/.test(w)),init=caps.length===1?caps[0]:caps.map(w=>w[0]).join('');if(init!==m.letters.map(l=>l[0]).join(''))err.push('letters '+m.id);m.letters.forEach(l=>{if(l[1][0]!==l[0])err.push('letter '+m.id+' '+l);});});
[['sedation',['amitriptyline','clomipramine','dothiepin','doxepin','trimipramine']],['ach',['amitriptyline','clomipramine','dothiepin','doxepin','imipramine','trimipramine']]].forEach(([d,w])=>{const h=ALL.filter(i=>BY[i].profile[d]==='H').sort().join();if(h!==w.join())err.push('high '+d+': '+h);});
TCA.forEach(i=>{if(BY[i].profile.overdose!==(i==='lofepramine'?'M':'H'))err.push('overdose '+i);});

const lesson=draft({cls:'antidepressants',groups:GROUPS,label:TP,drillAlso:['ssri','snri'],boxed,mustKnow,
 tags:[{label:'Also blocks dopamine receptors',drugs:['amoxapine']},{label:'US label is for OCD',drugs:['clomipramine']},{label:'Activating',drugs:['protriptyline']},{label:'Irreversible',drugs:['isocarboxazid','phenelzine','tranylcypromine','selegiline-td']},{label:'Reversible, MAO-A only',drugs:['moclobemide']},{label:'Skin patch',drugs:['selegiline-td']}],
 familyRule:'**TCAs** block the reuptake of norepinephrine, serotonin or both, and most also block several receptors, which causes most of their side effects. **MAOIs** stop the enzyme that breaks monoamines down, which is why food and other drugs matter so much.',
 receptors,questions,monitoring,interactions,special,cases,mnemonics});

// checks
const ids={};Object.keys(L.classes).filter(k=>k!==ID).map(k=>L.classes[k]).concat(Object.values(L.effects)).forEach(c=>{(c.questions||[]).concat(...['monitoring','interactions','cases'].map(k=>(c[k]||{}).questions||[])).forEach(q=>ids[q.id]=1);});
const qs=questions.concat(monitoring.questions,interactions.questions,cases.questions);
qs.forEach(q=>{if(ids[q.id])err.push('dup '+q.id);ids[q.id]=1;if(q.options.length!==4||new Set(q.options.map(o=>o.t)).size!==4)err.push('options '+q.id);if(q.mk&&!mustKnow.some(m=>m.id===q.mk))err.push('mk '+q.id);
 if(q.cmp&&q.pool!=='part'){const l=i=>LV[BY[i].profile[q.cmp]],r=l(q.options[q.answer].drug);q.options.forEach((o,i)=>{if(i!==q.answer&&Math.abs(l(o.drug)-r)<2)err.push('gap '+q.id+' '+o.t);});}});
const n=p=>questions.filter(q=>q.pool===p).length;if(n('pre')!==5||n('post')!==10||n('retest')!==8||mustKnow.length!==10)err.push('counts');
mustKnow.forEach(m=>{if(!questions.some(q=>q.pool==='post'&&q.mk===m.id))err.push('no post question for '+m.id);});
JSON.stringify(lesson,(k,v)=>{if((k==='from'||k==='drugs')&&Array.isArray(v))v.forEach(i=>{if(!BY[i])err.push(k+' '+i);});if(k==='url'&&!/^https:/.test(v))err.push('url '+v);return v;});
if(/kaplan|sadock|stahl|—/i.test(JSON.stringify(lesson)))err.push('banned text');
const old=L.classes[ID];if(old&&!process.argv.includes('--force')&&[old].concat(Object.values(old)).some(x=>x&&x.status==='reviewed'))err.push('reviewed content; use --force');
if(err.length){console.error(err.join('\n'));process.exit(1);}
// --keep (with --force): a correction Isay has approved keeps the status and review date already in data/learn.js
if(old&&process.argv.includes('--keep'))[[lesson,old]].concat(['monitoring','interactions','special','cases','mnemonics'].map(k=>[lesson[k],old[k]||{}])).forEach(([n,o])=>{if(o.status){n.status=o.status;n.reviewed=o.reviewed;}});
L.classes[ID]=lesson;
const f=path.join(root,'data/learn.js'),head=fs.readFileSync(f,'utf8').split('window.PD_LEARN')[0];
fs.writeFileSync(f,head+'window.PD_LEARN = '+JSON.stringify(L,null,1)+';\n');console.log('ok',ALL.length,'drugs,',qs.length,'questions');
