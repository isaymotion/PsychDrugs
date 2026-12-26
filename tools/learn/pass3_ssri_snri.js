// Learn pass 3 content: SSRIs and SNRIs, one lesson inside the antidepressants class.
// Run from PsychDrugs/: node ../pd-dev/tools/learn/pass3_ssri_snri.js [--force]
// Writes classes['ssri-snri'] into data/learn.js as draft. Every line comes from the reviewed entries named in `from`
// (receptor rows: the reviewed Library targets). Refuses to overwrite a lesson or part Isay has marked reviewed unless --force.
const fs=require('fs'),path=require('path');global.window={};const root=process.cwd();
['drugs','learn','library'].forEach(f=>require(path.join(root,'data',f+'.js')));
const D=window.PD,L=window.PD_LEARN,LIB=window.PD_LIB,ID='ssri-snri',GROUPS=['ssri','snri'],TP='SSRIs and SNRIs',BY={},err=[];
D.drugs.forEach(d=>{if(d.cls==='antidepressants'&&GROUPS.includes(d.group)&&d.status==='reviewed'&&!d.historical&&!d.kind)BY[d.id]=d;});
const ALL=Object.keys(BY),SSRI=ALL.filter(i=>BY[i].group==='ssri'),SNRI=ALL.filter(i=>BY[i].group==='snri');
const src=ids=>ids.map(i=>{if(!BY[i]){err.push('source '+i);return null;}const s=BY[i].sources[0];return{label:s.label,url:s.url};}).filter(Boolean);
const lib=k=>{const s=LIB.src[k];if(!s){err.push('lib '+k);return{};}return{label:s[0],url:s[1]};};
const draft=o=>Object.assign({status:'draft',reviewed:null},o);
// w: [[wrong option, why not]...]; the right answer moves by a fixed rotation; options that are drug names get their id
const nameId={};ALL.forEach(i=>nameId[BY[i].name]=i);
const opt=t=>nameId[t]?{t,drug:nameId[t]}:{t};
function Q(id,pool,topic,stem,right,w,why,from,x){
  const n=(+id.match(/\d+$/)[0])%4,o=w.map(a=>opt(a[0])),wn=w.map(a=>a[1]||'');o.splice(n,0,opt(right));wn.splice(n,0,'');
  if(w.length!==3)err.push(id+' options');
  return Object.assign({id,pool,topic:topic+': '+TP,kind:'fact',stem,options:o,answer:n,why,whyNot:wn,from},x||{});
}

const boxed={shared:'All of them carry the boxed warning on **suicidal thoughts and behaviour in children, adolescents and young adults**. Watch everyone who starts one, above all early and when the dose changes.',
 exceptions:[{drugs:['fluoxetine'],text:'The combination with olanzapine (Symbyax) is also boxed for **higher death rates in elderly people with dementia-related psychosis**.'}],none:[],sources:src(['citalopram','venlafaxine','fluoxetine'])};
boxed.sources.push({label:BY.fluoxetine.sources[3].label,url:BY.fluoxetine.sources[3].url});

const M=(n,title,text,drugs)=>({id:'ss-mk-'+String(n).padStart(2,'0'),title,text,drugs,sources:src(drugs)});
const mustKnow=[
 M(1,'Boxed warning, and what to ask first','All of them are boxed for {{suicidal thoughts and behaviour}} in children, adolescents and young adults. Before the first dose, ask about a personal or family history of {{bipolar disorder}} or mania.',['sertraline','citalopram','venlafaxine','vilazodone']),
 M(2,'Sexual side effects','{{Paroxetine}}, {{sertraline}} and {{venlafaxine}} are rated high for sexual side effects. {{Vilazodone}} is the only one of this set rated low.',['paroxetine','sertraline','venlafaxine','vilazodone']),
 M(3,'The MAOI gap','After an MAOI, wait at least {{14 days}} before starting any of these. Going the other way the gap depends on the drug: {{5 weeks}} after fluoxetine, {{21 days}} after vortioxetine, 14 days after the other SSRIs, 7 days after venlafaxine, desvenlafaxine or levomilnacipran, and 5 days after duloxetine or milnacipran.',['fluoxetine','vortioxetine','sertraline','venlafaxine','duloxetine','milnacipran']),
 M(4,'Citalopram has a ceiling','Citalopram prolongs the QT interval with dose: never above {{40 mg}} a day. The limit is {{20 mg}} a day over age 60, in liver impairment, in CYP2C19 poor metabolisers, and with a CYP2C19 inhibitor such as {{omeprazole}}.',['citalopram']),
 M(5,'The three strongest enzyme blockers','{{Fluoxetine}} and {{paroxetine}} are strong CYP2D6 inhibitors. {{Fluvoxamine}} blocks CYP1A2, 2C9, 2C19 and 3A4, and must not be given with {{tizanidine}}.',['fluoxetine','paroxetine','fluvoxamine']),
 M(6,'Two cautions for paroxetine','Paroxetine may make {{tamoxifen}} work less well, because it blocks CYP2D6. Use in the {{first trimester}} is linked to a small rise in {{heart defects}} in the baby.',['paroxetine']),
 M(7,'SNRIs and blood pressure','Check {{blood pressure}} before and during treatment with every SNRI. With venlafaxine the rise goes up with the {{dose}}. Levomilnacipran and milnacipran also raise the {{heart rate}}.',['venlafaxine','desvenlafaxine','duloxetine','levomilnacipran','milnacipran']),
 M(8,'Stopping','{{Taper}} rather than stop suddenly. Sudden stopping is a marked problem with {{venlafaxine}} and {{paroxetine}}. {{Fluoxetine}} partly tapers itself because of its long half-life. Vortioxetine is the exception: 10 mg or less can be stopped at once, and higher doses go to 10 mg for a week first.',['venlafaxine','paroxetine','fluoxetine','vortioxetine']),
 M(9,'When to avoid duloxetine','Avoid duloxetine in {{chronic liver disease}} or cirrhosis, and when the GFR is under {{30 mL/min}}.',['duloxetine']),
 M(10,'Bleeding and low sodium','SSRIs and SNRIs can raise the risk of {{bleeding}}, more so with NSAIDs, aspirin or warfarin. Any of them can cause {{low sodium}}, above all in {{older adults}} and people on diuretics.',['sertraline','paroxetine','venlafaxine','duloxetine'])];

const mk=n=>'ss-mk-'+String(n).padStart(2,'0');
const questions=[
 Q('ss-q-01','pre','Switching','Fluoxetine has just been stopped. How long must pass before an MAOI can start?','At least 5 weeks',[['At least 3 days','Far too short for any of these drugs.'],['At least 1 week','This is the gap after venlafaxine, not fluoxetine.'],['At least 2 weeks','This is the gap after most other SSRIs.']],'Fluoxetine and its active metabolite leave slowly, so its gap is the longest of the group.',['fluoxetine'],{mk:mk(3)}),
 Q('ss-q-02','pre','QTc and dose','What daily dose of citalopram should never be exceeded, even in a healthy young adult?','40 mg',[['20 mg','This is the limit for four groups, such as people over 60.'],['60 mg','Above the limit, because of QT prolongation.'],['80 mg','Above the limit, because of QT prolongation.']],'Citalopram prolongs the QT interval with dose, so 40 mg a day is never exceeded.',['citalopram'],{mk:mk(4)}),
 Q('ss-q-03','pre','CYP interactions','Which of these four is rated highest for CYP interactions?','Paroxetine',[['Escitalopram','Rated low.'],['Desvenlafaxine','Rated low.'],['Levomilnacipran','Rated low.']],'Paroxetine is a strong CYP2D6 inhibitor and is rated high.',['paroxetine','escitalopram','desvenlafaxine','levomilnacipran'],{mk:mk(5),cmp:'interact'}),
 Q('ss-q-04','pre','Blood pressure','What should be checked before starting venlafaxine and regularly afterwards?','Blood pressure',[['Neutrophil count','This belongs to clozapine.'],['Prolactin','Its entry does not ask for this.'],['Thyroid function','Its entry does not ask for this.']],'Venlafaxine can cause a sustained, dose-related rise in blood pressure.',['venlafaxine'],{mk:mk(7)}),
 Q('ss-q-05','pre','Boxed warnings','What does the boxed warning shared by all SSRIs and SNRIs concern?','Suicidal thoughts and behaviour in young people',[['Severe neutropenia','This is boxed for clozapine.'],['Death in dementia-related psychosis','This is the shared warning of antipsychotics.'],['Liver failure','This is not their shared warning.']],'It covers children, adolescents and young adults.',['sertraline','venlafaxine'],{mk:mk(1)}),

 Q('ss-q-06','post','Boxed warnings','In the pooled trials on the citalopram label, which age group had the most extra cases of suicidal thoughts and behaviour per 1,000 treated?','Under 18',[['18 to 24','About 5 extra cases per 1,000.'],['25 to 64','About 1 case fewer per 1,000.'],['65 and over','About 6 cases fewer per 1,000.']],'About 14 extra cases per 1,000 under 18. The extra risk shrinks with age, and at 25 and over there were fewer cases than on placebo.',['citalopram'],{mk:mk(1)}),
 Q('ss-q-07','post','Sexual side effects','Which of these four is rated lowest for sexual side effects?','Vilazodone',[['Paroxetine','Rated high.'],['Sertraline','Rated high.'],['Venlafaxine','Rated high.']],'Vilazodone is rated low.',['vilazodone','paroxetine','sertraline','venlafaxine'],{mk:mk(2),cmp:'sexual'}),
 Q('ss-q-08','post','Switching','Venlafaxine is being replaced by an MAOI. What is the shortest gap after the last venlafaxine dose?','7 days',[['1 day','Too short: this risks serotonin syndrome.'],['14 days','This is the gap in the other direction, from an MAOI to venlafaxine.'],['5 weeks','This is the gap after fluoxetine.']],'At least 7 days after venlafaxine, and at least 14 days after an MAOI.',['venlafaxine'],{mk:mk(3)}),
 Q('ss-q-09','post','QTc and dose','A 68-year-old woman with normal liver tests takes citalopram for depression. What is the most she should take in a day?','20 mg',[['10 mg','This is the limit for escitalopram in older adults.'],['30 mg','Above the limit over age 60.'],['40 mg','This is the limit for younger adults.']],'Over age 60 the limit is 20 mg a day.',['citalopram','escitalopram'],{mk:mk(4),kind:'case'}),
 Q('ss-q-10','post','CYP interactions','Which SSRI must not be given with tizanidine?','Fluvoxamine',[['Sertraline','Its entry does not list tizanidine.'],['Citalopram','Its entry does not list tizanidine.'],['Escitalopram','Its entry does not list tizanidine.']],'Fluvoxamine raised tizanidine exposure about 33 times. The pair is contraindicated.',['fluvoxamine','sertraline','citalopram','escitalopram'],{mk:mk(5)}),
 Q('ss-q-11','post','CYP interactions','A woman with breast cancer takes tamoxifen. Which SSRI may make tamoxifen work less well by strongly blocking CYP2D6?','Paroxetine',[['Citalopram','Not a strong CYP2D6 inhibitor.'],['Escitalopram','Not a strong CYP2D6 inhibitor.'],['Vilazodone','Not a strong CYP2D6 inhibitor.']],'Tamoxifen needs CYP2D6 to form its active metabolite, endoxifen. Paroxetine lowers endoxifen.',['paroxetine'],{mk:mk(6),also:[mk(5)],kind:'case'}),
 Q('ss-q-12','post','Blood pressure','Which of these four needs blood pressure and heart rate checks before and during treatment?','Levomilnacipran',[['Sertraline','An SSRI. Its entry sets no blood pressure checks.'],['Escitalopram','An SSRI. Its entry sets no blood pressure checks.'],['Vortioxetine','Its entry sets no blood pressure checks.']],'It is an SNRI, and it raises the heart rate by about 7 beats a minute on average.',['levomilnacipran','sertraline','escitalopram','vortioxetine'],{mk:mk(7)}),
 Q('ss-q-13','post','Stopping','Which of these four partly tapers itself when it is stopped?','Fluoxetine',[['Paroxetine','Known for discontinuation symptoms.'],['Venlafaxine','Known for a marked discontinuation syndrome.'],['Sertraline','Needs a gradual taper. Half-life about 26 hours.']],'Its active metabolite, norfluoxetine, has a half-life of 4 to 16 days.',['fluoxetine','paroxetine','venlafaxine','sertraline'],{mk:mk(8)}),
 Q('ss-q-14','post','Liver and kidney','Which of these four should be avoided in cirrhosis?','Duloxetine',[['Vortioxetine','No dose change in liver impairment.'],['Vilazodone','No dose change in liver impairment.'],['Levomilnacipran','No dose change in liver impairment.']],'Duloxetine is avoided in chronic liver disease and cirrhosis.',['duloxetine','vortioxetine','vilazodone','levomilnacipran'],{mk:mk(9)}),
 Q('ss-q-15','post','Bleeding and sodium','A 76-year-old woman on a diuretic starts sertraline. Which blood result needs watching most?','Sodium',[['Calcium','Its entry does not ask for this.'],['Neutrophil count','This belongs to clozapine.'],['Prolactin','Its entry does not ask for this.']],'Older age and diuretics both raise the risk of low sodium.',['sertraline'],{mk:mk(10),kind:'case'}),

 Q('ss-q-16','retest','Switching','An MAOI has been stopped. How long must pass before any SSRI or SNRI can start?','At least 14 days',[['At least 2 days','Too short: this risks serotonin syndrome.'],['At least 5 days','This is the gap from duloxetine or milnacipran to an MAOI.'],['At least 7 days','This is the gap from venlafaxine to an MAOI.']],'The gap after an MAOI is the same for all of them.',['sertraline','venlafaxine','duloxetine','milnacipran'],{mk:mk(3)}),
 Q('ss-q-17','retest','QTc and dose','A 40-year-old man on citalopram starts omeprazole. What is his citalopram limit now?','20 mg a day',[['10 mg a day','Lower than the label asks.'],['40 mg a day','This was his limit before omeprazole.'],['60 mg a day','Never allowed.']],'Omeprazole blocks CYP2C19 and raises citalopram levels.',['citalopram'],{mk:mk(4),also:[mk(5)],kind:'case'}),
 Q('ss-q-18','retest','CYP interactions','Which of these four is rated lowest for CYP interactions?','Milnacipran',[['Fluoxetine','Rated high.'],['Fluvoxamine','Rated high.'],['Paroxetine','Rated high.']],'Milnacipran is rated none or minimal. More than half of a dose leaves unchanged in the urine.',['milnacipran','fluoxetine','fluvoxamine','paroxetine'],{mk:mk(5),cmp:'interact'}),
 Q('ss-q-19','retest','Pregnancy','Which SSRI entry warns of heart defects after first-trimester use?','Paroxetine',[['Sertraline','No clear overall rise in major birth defects.'],['Fluoxetine','Its entry lists late-pregnancy risks only.'],['Citalopram','Its entry lists late-pregnancy risks only.']],'The rise is small: less than two-fold overall.',['paroxetine','sertraline','fluoxetine','citalopram'],{mk:mk(6)}),
 Q('ss-q-20','retest','Blood pressure','Blood pressure stays high on venlafaxine. What does its entry say to do?','Lower the dose or stop',[['Raise the dose','The rise is dose-related, so this could make it worse.'],['Carry on and recheck in a year','A sustained rise needs action.'],['Add a second SNRI','This adds to the problem and to serotonin risk.']],'The rise is dose-related.',['venlafaxine'],{mk:mk(7),kind:'case'}),
 Q('ss-q-21','retest','Stopping','During a venlafaxine taper the symptoms become intolerable. What does its entry suggest?','Go back to the last dose, then taper more slowly',[['Stop at once','This makes discontinuation symptoms more likely.'],['Double the original dose','Its entry does not suggest this.'],['Start an MAOI the same day','Contraindicated: a gap is needed.']],'Some people need months to come off.',['venlafaxine'],{mk:mk(8),kind:'case'}),
 Q('ss-q-22','retest','Liver and kidney','A man has a GFR of 22 mL/min. Which of these four should he avoid?','Duloxetine',[['Sertraline','No change in kidney impairment.'],['Vortioxetine','No change in kidney impairment.'],['Vilazodone','No change. Studied down to a GFR of 15.']],'Duloxetine is avoided when the GFR is under 30.',['duloxetine','sertraline','vortioxetine','vilazodone'],{mk:mk(9),kind:'case'}),
 Q('ss-q-23','retest','Bleeding and sodium','A man on warfarin starts paroxetine. What needs closer watching?','INR and signs of bleeding',[['Neutrophil count','This belongs to clozapine.'],['Prolactin','Its entry does not ask for this.'],['Serum calcium','Its entry does not ask for this.']],'SSRIs and SNRIs add to the bleeding risk of anticoagulants.',['paroxetine'],{mk:mk(10),kind:'case'})];

const receptors=[
 {target:'Serotonin transporter (SERT)',effect:'Early nausea and sexual side effects',dim:'sexual',note:'Every SSRI and SNRI blocks it.',sources:[lib('ssri'),lib('adt')]},
 {target:'Serotonin transporter (SERT)',effect:'Low sodium in older people',dim:null,note:'More likely with a diuretic.',sources:[lib('ssri')].concat(src(['sertraline']))},
 {target:'Norepinephrine transporter (NET)',effect:'Higher blood pressure and heart rate',dim:null,note:'SNRIs only. Fastest pulse with levomilnacipran and milnacipran.',sources:[lib('adt')].concat(src(['levomilnacipran','milnacipran','venlafaxine']))},
 {target:'Muscarinic receptors',effect:'Dry mouth and constipation',dim:'ach',note:'Paroxetine is rated moderate, the others low or none. Dry mouth can still occur with a low rating.',sources:[lib('ach')].concat(src(['paroxetine']))},
 {target:'CYP2D6',effect:'Higher levels of tricyclics and metoprolol',dim:'interact',note:'Fluoxetine and paroxetine block it strongly, duloxetine moderately.',sources:src(['fluoxetine','paroxetine','duloxetine'])},
 {target:'CYP1A2',effect:'Higher levels of tizanidine and theophylline',dim:null,note:'Fluvoxamine. It blocks CYP2C9, 2C19 and 3A4 too.',sources:src(['fluvoxamine'])}];

const monitoring=draft({tracks:[
 {id:'everyone',label:'Everyone',title:'Checks for every SSRI and SNRI',steps:[
   {when:'Before starting',what:'Ask about personal or family **bipolar disorder**, mania or hypomania. Ask about bleeding risk, NSAIDs and warfarin'},
   {when:'First months',what:'**Suicidal thoughts and behaviour**, worsening mood or new agitation'},
   {when:'After each dose change',what:'Suicidal thoughts again'},
   {when:'If at higher risk',what:'**Sodium** in older adults and people on diuretics. **INR** with warfarin'},
   {when:'When stopping',what:'Taper (vortioxetine 10 mg or less can simply stop). Ask about dizziness, nausea, tingling and irritability'}],
  note:'The labels set no routine blood test schedule for SSRIs.',from:['sertraline','escitalopram','paroxetine','venlafaxine','vilazodone','vortioxetine']},
 {id:'bp',label:'Blood pressure',title:'SNRIs: blood pressure and pulse',steps:[
   {when:'Before starting',what:'**Blood pressure**. Control it first if it is high. Heart rate too for levomilnacipran and milnacipran'},
   {when:'During treatment',what:'Regular blood pressure checks. Heart rate too for levomilnacipran and milnacipran'},
   {when:'If it stays high',what:'Venlafaxine: lower the dose or stop'}],
  note:'The entries say regularly or periodically. None gives fixed dates.',from:['venlafaxine','desvenlafaxine','duloxetine','levomilnacipran','milnacipran']},
 {id:'heart',label:'Heart',title:'Citalopram: ECG and electrolytes',steps:[
   {when:'Before starting, if at risk',what:'**Potassium and magnesium**, corrected first'},
   {when:'During treatment, if at risk',what:'Repeat potassium and magnesium. **ECG** with other QT-prolonging drugs, or if it must be used despite long QT, slow pulse, recent heart attack or uncompensated heart failure'},
   {when:'Dizziness, palpitations or fainting',what:'Needs evaluation'},
   {when:'QTc stays above 500 ms',what:'**Stop citalopram**'}],note:'Best avoided in congenital long QT, slow pulse, low potassium or magnesium, recent heart attack or uncompensated heart failure, unless the benefit clearly outweighs the risk.',from:['citalopram']},
 {id:'organs',label:'Liver and kidney',title:'Liver and kidney checks',steps:[
   {when:'Duloxetine',what:'**Liver tests**. Avoid in chronic liver disease or cirrhosis, and if the GFR is under 30'},
   {when:'Levomilnacipran and milnacipran',what:'**Kidney function**, because it sets the dose limit'},
   {when:'Milnacipran',what:'**Liver tests** if there is jaundice. Avoid in chronic liver disease or heavy alcohol use'},
   {when:'Venlafaxine and desvenlafaxine',what:'Kidney and liver function, because both change the dose'}],
  note:'This track goes by drug, not by date.',from:['duloxetine','levomilnacipran','milnacipran','venlafaxine','desvenlafaxine']},
 {id:'children',label:'Under 18',title:'Growth in children',steps:[
   {when:'Before starting',what:'Height and weight'},
   {when:'During treatment',what:'Height and weight with fluoxetine and duloxetine, weight and growth with sertraline, growth with fluvoxamine'}],from:['fluoxetine','duloxetine','sertraline','fluvoxamine']}],
 questions:[
 Q('ss-mon-01','part','Monitoring','When is the watch for suicidal thoughts closest?','In the first months and after dose changes',[['Only after a year'],['Only when stopping'],['Only in people over 65']],'The labels ask for closer watching early and when the dose changes.',['sertraline','escitalopram']),
 Q('ss-mon-02','part','Monitoring','What should be asked about before the first dose of any SSRI or SNRI?','Past mania or hypomania',[['Colour blindness'],['Recent travel'],['Handedness']],'Personal or family bipolar disorder is asked about first, because these drugs can bring on mania.',['sertraline','vilazodone']),
 Q('ss-mon-03','part','Monitoring','Duloxetine is about to start. When is blood pressure checked?','Before starting and periodically',[['Only if there is a headache'],['Only at 12 weeks'],['Never']],'Its entry asks for blood pressure before treatment and periodically.',['duloxetine']),
 Q('ss-mon-04','part','Monitoring','On citalopram the QTc is 515 ms, and still 515 ms on repeat. What does the label ask for?','Stop citalopram',[['Repeat the ECG in 6 months'],['Raise the dose'],['Add pimozide']],'Citalopram is stopped if the QTc stays above 500 ms. Pimozide is contraindicated with it.',['citalopram'],{kind:'case'}),
 Q('ss-mon-05','part','Monitoring','Which two blood results are corrected before citalopram in someone at risk of QT prolongation?','Potassium and magnesium',[['Sodium and calcium'],['Glucose and lipids'],['ALT and bilirubin']],'Low potassium or magnesium adds to the QT risk.',['citalopram']),
 Q('ss-mon-06','part','Monitoring','Besides blood pressure, what is checked before and during levomilnacipran?','Heart rate',[['Neutrophil count'],['Prolactin'],['Peak flow']],'Mean heart rate rises by about 7 beats a minute.',['levomilnacipran']),
 Q('ss-mon-07','part','Monitoring','A 9-year-old takes fluoxetine for OCD. What is followed over time besides mood?','Height and weight',[['Neutrophil count'],['Serum level every week'],['Prolactin']],'Its entry asks for height and weight in children.',['fluoxetine'],{kind:'case'}),
 Q('ss-mon-08','part','Monitoring','Which test sets the maximum dose of levomilnacipran?','Kidney function',[['Liver tests'],['Thyroid function'],['Lipids']],'Maximum 80 mg at CrCl 30 to 59 and 40 mg at 15 to 29. The liver needs no dose change.',['levomilnacipran'])]});

const interactions=draft({lead:'The pairs worth knowing by heart. Every drug page has the full list.',pairs:[
 {a:'Any SSRI or SNRI',b:'an MAOI',text:'**Contraindicated**: serotonin syndrome. Linezolid and IV methylene blue count as MAOIs.',dir:'no',from:['sertraline','escitalopram','venlafaxine','duloxetine']},
 {a:'Fluoxetine, now stopped',b:'an MAOI',text:'Wait **at least 5 weeks**.',dir:'no',from:['fluoxetine']},
 {a:'Citalopram, escitalopram, fluoxetine, fluvoxamine, paroxetine or sertraline',b:'pimozide',text:'**Contraindicated** with all six.',dir:'no',from:['citalopram','escitalopram','fluoxetine','fluvoxamine','paroxetine','sertraline']},
 {a:'Fluoxetine, fluvoxamine, paroxetine or duloxetine',b:'thioridazine',text:'**Do not combine**: thioridazine prolongs the QT interval, and these can raise its level.',dir:'no',from:['fluoxetine','fluvoxamine','paroxetine','duloxetine']},
 {a:'Fluvoxamine',b:'tizanidine',text:'**Contraindicated**: tizanidine exposure rises about 33 times.',dir:'no',from:['fluvoxamine']},
 {a:'Fluvoxamine',b:'theophylline',text:'Theophylline is cleared at about a third of the usual rate. Use one-third of the usual dose.',dir:'up',from:['fluvoxamine']},
 {a:'Fluvoxamine',b:'duloxetine',text:'Duloxetine exposure rises about 6 times. **Avoid.**',dir:'up',from:['duloxetine']},
 {a:'Fluoxetine',b:'imipramine or desipramine',text:'Tricyclic levels rise 2 to 10 times and can stay up for 3 weeks or more after fluoxetine stops.',dir:'up',from:['fluoxetine']},
 {a:'Paroxetine',b:'tamoxifen',text:'Less endoxifen, the active form, so tamoxifen may work less well. Consider an antidepressant with little or no effect on CYP2D6.',dir:'down',from:['paroxetine']},
 {a:'Citalopram',b:'omeprazole or cimetidine',text:'Citalopram levels rise. Limit it to **20 mg a day**.',dir:'up',from:['citalopram']},
 {a:'Vortioxetine',b:'bupropion, fluoxetine or paroxetine',text:'Vortioxetine levels rise. **Halve its dose**, then restore it when the other drug stops.',dir:'up',from:['vortioxetine']},
 {a:'Vilazodone',b:'clarithromycin or itraconazole',text:'Strong CYP3A4 inhibitors raise vilazodone. No more than **20 mg a day**.',dir:'up',from:['vilazodone']},
 {a:'Any SSRI or SNRI',b:'NSAIDs, aspirin or warfarin',text:'More bleeding. With warfarin, watch the INR.',dir:'risk',from:['escitalopram','sertraline','venlafaxine','levomilnacipran']}],
 questions:[
 Q('ss-ix-01','part','Interactions','Fluvoxamine is added for a man on theophylline. How much theophylline does the entry advise?','One-third of the usual dose',[['The usual dose'],['Twice the usual dose'],['One and a half times the usual dose']],'Fluvoxamine cuts theophylline clearance to about a third.',['fluvoxamine'],{kind:'case'}),
 Q('ss-ix-02','part','Interactions','A patient on escitalopram is prescribed linezolid. What is the danger?','Serotonin syndrome',[['Severe neutropenia'],['Kidney stones'],['Loss of antibiotic effect']],'Linezolid acts as an MAOI. The pair is contraindicated.',['escitalopram'],{kind:'case'}),
 Q('ss-ix-03','part','Interactions','How does paroxetine interfere with tamoxifen?','It lowers the active form, endoxifen',[['It raises endoxifen'],['It stops tamoxifen being absorbed'],['It speeds tamoxifen out through the kidney']],'Paroxetine blocks CYP2D6, which makes endoxifen.',['paroxetine']),
 Q('ss-ix-04','part','Interactions','Bupropion is added to vortioxetine. What happens to the vortioxetine dose?','It is halved',[['It is doubled'],['It stays the same'],['It is tripled']],'Bupropion is a strong CYP2D6 inhibitor. The dose is restored when it stops.',['vortioxetine'],{kind:'case'}),
 Q('ss-ix-05','part','Interactions','What does fluvoxamine do to duloxetine exposure?','Raises it about 6 times',[['Halves it'],['Leaves it unchanged'],['Lowers it by about 20%']],'Duloxetine is cleared by CYP1A2, which fluvoxamine blocks. Avoid the pair.',['duloxetine']),
 Q('ss-ix-06','part','Interactions','A woman on vilazodone 40 mg needs clarithromycin. What is the most vilazodone she should take meanwhile?','20 mg a day',[['40 mg a day'],['60 mg a day'],['80 mg a day']],'Clarithromycin is a strong CYP3A4 inhibitor. The previous dose returns when it stops.',['vilazodone'],{kind:'case'}),
 Q('ss-ix-07','part','Interactions','Fluoxetine was stopped 2 weeks ago and imipramine is planned. What should be expected?','Imipramine levels can still run high',[['Imipramine levels will be low'],['No effect, because fluoxetine is gone'],['Imipramine will not be absorbed']],'The effect on tricyclics can last 3 weeks or more. The label advises starting low if fluoxetine was taken in the past 5 weeks.',['fluoxetine'],{kind:'case'}),
 Q('ss-ix-08','part','Interactions','Which drug is contraindicated with sertraline?','Pimozide',[['Lithium'],['Digoxin'],['Atenolol']],'Sertraline raised pimozide levels by about 40%. It does not change the levels of the other three.',['sertraline'])]});

const special=draft({cols:[
 {id:'kidney',label:'Kidney',cats:[
  ['Not recommended below a limit',{duloxetine:'Avoid if GFR is under 30',levomilnacipran:'End-stage. Max 80 mg at CrCl 30 to 59, 40 mg at 15 to 29',milnacipran:'End-stage. Halve at CrCl 5 to 29'}],
  ['Lower dose',{desvenlafaxine:'Max 50 mg at CrCl 30 to 50. Below 30: 25 mg a day, or 50 mg every other day',paroxetine:'Severe: start 10 mg, max 40 mg (not CR)',venlafaxine:'Cut by 25 to 50% at CrCl 30 to 89, and by half or more below 30 or on dialysis'}],
  ['No dose change',{citalopram:'Mild to moderate. No data below CrCl 20',escitalopram:'Mild to moderate. Not studied below CrCl 20',fluoxetine:'No routine reduction',fluvoxamine:'No build-up at CrCl 5 to 45',sertraline:'',vilazodone:'Studied down to GFR 15',vortioxetine:''}]]},
 {id:'liver',label:'Liver',cats:[
  ['Avoid',{duloxetine:'Chronic liver disease or cirrhosis',milnacipran:'Chronic liver disease or heavy alcohol use',sertraline:'Moderate or severe. Mild: half the usual dose'}],
  ['Lower dose or slower start',{citalopram:'Max 20 mg',desvenlafaxine:'Moderate or severe: 50 mg, never above 100 mg',escitalopram:'10 mg',fluoxetine:'Lower or less frequent dose',fluvoxamine:'Lower start, slower rise',paroxetine:'Severe: start 10 mg, max 40 mg (not CR)',venlafaxine:'Cut the dose by half, or more if severe'}],
  ['No dose change',{levomilnacipran:'',vilazodone:'',vortioxetine:''}]]},
 {id:'older',label:'Older adults',shared:'Shared: a higher risk of **low sodium**. The rows are about dose.',cats:[
  ['Lower maximum dose',{citalopram:'Max 20 mg over age 60',escitalopram:'10 mg',paroxetine:'Start 10 mg, max 40 mg (not CR)'}],
  ['Lower dose or slower start',{duloxetine:'Anxiety: 30 mg for 2 weeks, then 60 mg. Otherwise no change. More falls',fluoxetine:'Lower or less frequent dose',fluvoxamine:'Clearance about half. Start low',sertraline:'Low end of the range'}],
  ['No change for age alone',{desvenlafaxine:'Check kidney function. More drops in blood pressure on standing',levomilnacipran:'',milnacipran:'Check kidney function',venlafaxine:'',vilazodone:'',vortioxetine:''}]]},
 {id:'children',label:'Under 18',shared:'All carry the boxed warning on suicidal thoughts in young people. Ages are the youngest given in each entry.',cats:[
  ['Has a labelled use',{duloxetine:'From 7 (anxiety), 13 (fibromyalgia)',escitalopram:'From 7 (anxiety), 12 (depression)',fluoxetine:'From 7 (OCD), 8 (depression)',fluvoxamine:'From 8 (OCD), tablets',sertraline:'From 6 (OCD)'}],
  ['No labelled use',{citalopram:'Two trials were not enough',desvenlafaxine:'Trials did not show benefit',levomilnacipran:'No better than placebo in two studies',milnacipran:'Not recommended',paroxetine:'Trials did not show benefit',venlafaxine:'Studies did not support use',vilazodone:'No benefit in two trials',vortioxetine:'No better than placebo in two trials'}]]},
 {id:'pregnancy',label:'Pregnancy',shared:'SSRIs late in pregnancy may raise the risk of **persistent pulmonary hypertension of the newborn**. SSRIs and SNRIs late in pregnancy can cause **breathing, feeding or adaptation problems in the newborn**, and near delivery they can add to **postpartum haemorrhage**. The rows show anything further.',cats:[
  ['First-trimester warning',{paroxetine:'Small rise in heart defects (under two-fold)'}],
  ['Linked to preeclampsia',{desvenlafaxine:'Mid to late exposure',venlafaxine:'Late exposure'}],
  ['Some human data',{duloxetine:'No clear rise in major birth defects',sertraline:'No clear rise in major birth defects. Avoid the concentrate: contains alcohol'}],
  ['No or too few human data',{milnacipran:'Not enough to judge birth-defect risk',vortioxetine:'Limited'}],
  ['Nothing further in the entry',{citalopram:'',escitalopram:'',fluoxetine:'',fluvoxamine:'',levomilnacipran:'',vilazodone:''}]]}]});
special.cols.forEach(c=>{const seen={};c.cats=c.cats.map(([label,drugs])=>{Object.keys(drugs).forEach(id=>{if(!BY[id])err.push('special '+c.id+' unknown '+id);if(seen[id])err.push('special '+c.id+' twice '+id);seen[id]=1;});return{label,drugs};});ALL.forEach(id=>{if(!seen[id])err.push('special '+c.id+' missing '+id);});});

const LV={N:0,L:1,M:2,H:3},LN={N:'none or minimal',L:'low',M:'moderate',H:'high'},DL={interact:'CYP interactions',qtc:'QTc',ach:'anticholinergic effects',sexual:'sexual side effects'};
const K=(n,dim,most,stem,right,wrong)=>{const id='ss-case-'+String(n).padStart(2,'0'),pos=(n*3)%4,o=wrong.slice();o.splice(pos,0,right);const l=x=>LV[BY[x].profile[dim]];
  wrong.forEach(w=>{if((most?l(right)-l(w):l(w)-l(right))<2)err.push(id+' gap '+w);});
  return{id,pool:'part',topic:'Profiles: '+TP,kind:'case',stem:stem+' Looking only at '+DL[dim]+', which of these four is rated '+(most?'highest':'lowest')+'?',options:o.map(x=>({t:BY[x].name,drug:x})),answer:pos,
   why:'**'+BY[right].name+'** is rated '+LN[BY[right].profile[dim]]+' for '+DL[dim]+'.',whyNot:o.map(x=>x===right?'':'Rated '+LN[BY[x].profile[dim]]+'.'),cmp:dim,from:o};};
const plus=(q,t)=>{q.why+=' '+t;return q;};
const cases=draft({note:'A study question about drug profiles. It is not a treatment recommendation.',questions:[
 K(1,'interact',0,'A 58-year-old man takes nine medicines for his heart, lungs and diabetes, and has new depression.','escitalopram',['fluoxetine','fluvoxamine','paroxetine']),
 K(2,'interact',1,'A 34-year-old woman with OCD also takes theophylline and warfarin, so the team wants to know which drug to be most wary of.','fluvoxamine',['desvenlafaxine','escitalopram','venlafaxine']),
 K(3,'sexual',0,'A 29-year-old man stopped his last antidepressant because of delayed ejaculation.','vilazodone',['paroxetine','sertraline','venlafaxine']),
 K(4,'qtc',1,'A 55-year-old woman has a borderline QTc on her last ECG.','citalopram',['duloxetine','fluvoxamine','vortioxetine']),
 K(5,'ach',1,'A 72-year-old man has constipation and slow urine flow.','paroxetine',['escitalopram','fluoxetine','vortioxetine']),
 K(6,'interact',0,'A 47-year-old woman takes tamoxifen and several other drugs cleared by the liver.','desvenlafaxine',['paroxetine','fluoxetine','fluvoxamine']),
 K(7,'interact',1,'A 41-year-old man on metoprolol is choosing between four options with his doctor.','paroxetine',['milnacipran','desvenlafaxine','levomilnacipran']),
 plus(K(8,'interact',1,'A 50-year-old woman may later need a tricyclic, so her team is thinking ahead about drug levels.','fluoxetine',['escitalopram','venlafaxine','levomilnacipran']),'A low rating does not mean no effect: escitalopram doubled desipramine exposure.')]});

const mnemonics=draft({items:[
 {id:'ss-mn-1',kind:'app',title:'Citalopram: the four groups limited to 20 mg',phrase:'PAIL',letters:[['P','Poor metaboliser (CYP2C19)'],['A','Age over 60'],['I','Inhibitor of CYP2C19, such as omeprazole'],['L','Liver impairment']],from:['citalopram']},
 {id:'ss-mn-2',kind:'app',title:'The three rated high for CYP interactions',phrase:'Fast Food Problems',letters:[['F','Fluoxetine'],['F','Fluvoxamine'],['P','Paroxetine']],from:['fluoxetine','fluvoxamine','paroxetine']},
 {id:'ss-mn-3',kind:'app',title:'The five SNRIs',phrase:'Very Daring Doctors Love Mornings',letters:[['V','Venlafaxine'],['D','Desvenlafaxine'],['D','Duloxetine'],['L','Levomilnacipran'],['M','Milnacipran']],from:SNRI.slice()},
 {id:'ss-mn-4',kind:'app',title:'The three rated high for sexual side effects',phrase:'Patients Stay Very quiet',letters:[['P','Paroxetine'],['S','Sertraline'],['V','Venlafaxine']],note:'People often do not mention it, so ask.',from:['paroxetine','sertraline','venlafaxine']},
 {id:'ss-mn-5',kind:'published',title:'Antidepressant discontinuation syndrome',phrase:'FINISH',letters:[['F','Flu-like symptoms'],['I','Insomnia'],['N','Nausea'],['I','Imbalance'],['S','Sensory disturbances'],['H','Hyperarousal']],sources:[{label:'Antidepressant discontinuation syndrome (CMAJ 2017)',url:'https://www.cmaj.ca/content/189/21/e747'}]}]});
mnemonics.items.forEach(m=>{const caps=m.phrase.split(' ').filter(w=>/^[A-Z]/.test(w)),init=caps.length===1?caps[0]:caps.map(w=>w[0]).join('');if(init!==m.letters.map(l=>l[0]).join(''))err.push('letters '+m.id);m.letters.forEach(l=>{if(l[1][0]!==l[0])err.push('letter '+m.id+' '+l);});});
[['interact',['fluoxetine','fluvoxamine','paroxetine']],['sexual',['paroxetine','sertraline','venlafaxine']]].forEach(([d,w])=>{const h=ALL.filter(i=>BY[i].profile[d]==='H').sort().join();if(h!==w.join())err.push('high '+d+': '+h);});

const lesson=draft({cls:'antidepressants',groups:GROUPS,label:TP,drillAlso:['tca','maoi'],boxed,mustKnow,
 tags:[{label:'Also act on serotonin receptors',drugs:['vilazodone','vortioxetine']},{label:'Closely related',drugs:['citalopram','escitalopram']},{label:'Venlafaxine and its active metabolite',drugs:['venlafaxine','desvenlafaxine']},{label:'US label is for fibromyalgia only',drugs:['milnacipran']}],
 familyRule:'Both groups block **serotonin** reuptake. **SNRIs** also block **norepinephrine** reuptake, which is why every SNRI needs blood pressure checks.',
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
// --keep (with --force): keeps the status and review date already in data/learn.js (without it, --force resets the lesson to draft)
if(old&&process.argv.includes('--keep'))[[lesson,old]].concat(['monitoring','interactions','special','cases','mnemonics'].map(k=>[lesson[k],old[k]||{}])).forEach(([n,o])=>{if(o.status){n.status=o.status;n.reviewed=o.reviewed;}});
L.classes[ID]=lesson;
const f=path.join(root,'data/learn.js'),head=fs.readFileSync(f,'utf8').split('window.PD_LEARN')[0];
fs.writeFileSync(f,head+'window.PD_LEARN = '+JSON.stringify(L,null,1)+';\n');console.log('ok',ALL.length,'drugs,',qs.length,'questions');
