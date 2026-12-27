// Learn pass 3 content: Drugs for psychotropic side effects, a whole-class lesson (anticholinergics, antihistamines,
// dopaminergic drugs, VMAT2 inhibitors, dantrolene, antiemetics, weight drugs). Historical entries (nabilone, reserpine) are left out.
// Run from PsychDrugs/:
//   node ../pd-dev/tools/learn/pass3_sideeffect.js [--live]            first run; --live writes a NEW lesson as reviewed today (Manila time), else draft
//   node ../pd-dev/tools/learn/pass3_sideeffect.js --force [--keep]    rewrite; --keep: keep the statuses and dates found, for corrections Isay approved
// Writes classes['sideeffect'] into data/learn.js. Every line comes from the reviewed entries named in `from`
//. Refuses to overwrite a lesson or part marked reviewed unless --force.
const fs=require('fs'),path=require('path');global.window={};const root=process.cwd();
['drugs','learn','library','library-more'].forEach(f=>require(path.join(root,'data',f+'.js')));
const D=window.PD,L=window.PD_LEARN,LIB=window.PD_LIB,ID='sideeffect',TP='Drugs for psychotropic side effects',BY={},err=[];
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
nameId['Phentermine-topiramate']='phentermine-topiramate';
const opt=t=>nameId[t]?{t,drug:nameId[t]}:{t};
function Q(id,pool,topic,stem,right,w,why,from,x){
  const n=(+id.match(/\d+$/)[0])%4,o=w.map(a=>opt(a[0])),wn=w.map(a=>a[1]||'');o.splice(n,0,opt(right));wn.splice(n,0,'');
  if(w.length!==3)err.push(id+' options');
  return Object.assign({id,pool,topic:topic+': '+TP,kind:'fact',stem,options:o,answer:n,why,whyNot:wn,from},x||{});
}
const ACH=['benztropine','biperiden','trihexyphenidyl','physostigmine'],AH=['cyproheptadine','diphenhydramine','doxylamine','hydroxyzine','promethazine'];
const DA=['amantadine','bromocriptine','carbidopa-levodopa','pramipexole','rasagiline','ropinirole','safinamide'],MAOB=['rasagiline','safinamide'];
const VMAT=['deutetrabenazine','tetrabenazine','valbenazine'],NMS=['dantrolene'],NAU=['dronabinol','ondansetron'],WT=['metformin','orlistat','phentermine-topiramate','semaglutide'];
const ANTICH=['benztropine','biperiden','trihexyphenidyl'],BOX=VMAT.concat(['dantrolene','promethazine','metformin','semaglutide']);
const boxed={sharedLabel:'No shared box',shared:'There is **no box for the whole class**. 7 of the 26 drugs here have a US boxed warning, about different dangers; only the three VMAT2 inhibitors share a theme, and even their boxes differ. **No box does not mean no serious risk**: physostigmine can cause slow pulse, seizures and asystole, hydroxyzine can prolong the QT interval, and phentermine-topiramate is contraindicated in pregnancy.',
 exceptions:[{drugs:['deutetrabenazine','tetrabenazine'],text:'**Depression and suicidal thoughts and behaviour in Huntington disease.** Contraindicated in that disease if the patient is suicidal (tetrabenazine: actively suicidal) or depression is untreated or inadequately treated. Monitor closely.'},
  {drugs:['valbenazine'],text:'**Huntington disease**: VMAT2 inhibitors can increase the risk of depression and suicidal thoughts. Weigh this against the need to treat chorea and monitor closely. This box states no contraindication.'},
  {drugs:['dantrolene'],text:'**Capsules**: liver injury, including **fatal hepatitis**. Risk is much higher at 800 mg a day or more than at up to 400 mg, and in women, people over 35 and those on other medicines.'},
  {drugs:['promethazine'],text:'Two warnings: **contraindicated under 2 years** (fatal respiratory depression; caution at 2 and over), and **severe tissue injury and gangrene** with injection by any route.'},
  {drugs:['metformin'],text:'**Lactic acidosis**, sometimes fatal: kidney or liver impairment, age 65 or over, iodinated contrast, surgery, hypoxia, heavy alcohol use and some drugs raise the risk.'},
  {drugs:['semaglutide'],text:'**Thyroid C-cell tumours** in rodents (human relevance unknown). Contraindicated with a personal or family history of medullary thyroid carcinoma or MEN 2.'}],
 none:ALL.filter(i=>!BOX.includes(i)),sources:src(BOX)};

const PHYS_SRC=[sx('physostigmine',/salicylate label, Akorn/),sx('physostigmine',/Missouri Poison Center/),sx('physostigmine',/ASHP shortage detail/)];
const M=(n,title,text,drugs,more)=>({id:'se-mk-'+String(n).padStart(2,'0'),title,text,drugs,sources:src(drugs).concat(more||[])});
const mustKnow=[
 M(1,'Movement problems and the drugs named for them','**Acute dystonia**: an injected {{anticholinergic}} (benztropine, biperiden) or {{diphenhydramine}} (off-label). Laryngeal dystonia is an emergency: call for senior help and follow the hospital protocol. **Parkinsonism**: an anticholinergic or {{amantadine}}. **Akathisia**: no drug on this shelf is a proven answer. The Irish label of prolonged-release biperiden lists akathisia as a use; a network meta-analysis does {{not recommend}} cyproheptadine. **Tardive dyskinesia**: valbenazine or deutetrabenazine, which are {{VMAT2}} inhibitors. Anticholinergics are not for it: benztropine can {{worsen}} it.',['benztropine','biperiden','trihexyphenidyl','diphenhydramine','amantadine','cyproheptadine','valbenazine','deutetrabenazine'],[sx('biperiden',/Akineton Retard 4 mg/),sx('cyproheptadine',/Network meta-analysis: akathisia/),sx('diphenhydramine',/Dystonic Reactions/)]),
 M(2,'Anticholinergic harm and physostigmine','Dry mouth, retention, {{ileus}}, confusion and {{heat stroke}}; more with other anticholinergics (clozapine counts). Beers 2023: avoid benztropine and trihexyphenidyl in older adults. Both can be {{misused}}. Narrow-angle {{glaucoma}} contraindicates biperiden and trihexyphenidyl; benztropine is contraindicated under 3 years. Do not stop trihexyphenidyl suddenly. **Physostigmine** reverses anticholinergic {{delirium}}, was never FDA-approved and can cause {{slow pulse}}, seizures and asystole: ECG first, give slowly on a cardiac monitor, atropine at the bedside, {{not}} with tricyclic overdose or wide QRS. Call for senior help; follow the hospital protocol or poison centre.',ACH,PHYS_SRC),
 M(3,'Sedating antihistamines','Beers 2023: {{avoid}} doxylamine, diphenhydramine, hydroxyzine and cyproheptadine in older adults. Diphenhydramine is strongly {{anticholinergic}}; overdose in children can cause {{convulsions}} and death. Hydroxyzine can prolong the {{QT interval}}; contraindicated with a prolonged QT and in {{early pregnancy}}. EU and UK: at most {{100 mg}} a day in adults; older people avoid, or at most 50 mg if unavoidable. Promethazine is boxed: never under {{2 years}}, and injection can cause {{gangrene}}.',['diphenhydramine','doxylamine','hydroxyzine','promethazine','cyproheptadine'],[sx('doxylamine',/Beers Criteria 2023/),sx('hydroxyzine',/EMA/),sx('hydroxyzine',/Beers Criteria 2023/)]),
 M(4,'Cyproheptadine','An antihistamine that also blocks {{serotonin}} receptors. In serotonin syndrome it is {{off-label}}, an add-on to {{stopping}} serotonergic drugs and supportive care, and efficacy is {{not proven}}. It may undo an {{antidepressant}} effect. Contraindications include {{MAOIs}}, breastfeeding, angle-closure glaucoma and, on the label, elderly or debilitated patients. Serotonin syndrome is an emergency: call for senior help and follow the hospital protocol or poison centre.',['cyproheptadine'],[sx('cyproheptadine',/retrospective series/),sx('cyproheptadine',/reversal of fluoxetine/)]),
 M(5,'Dopaminergic drugs','Ask about {{hallucinations}}, {{impulse control}} problems, sudden {{sleep}} and dizziness on standing. Most entries warn against {{sudden stopping}}: fever and rigidity like NMS can follow, an emergency; call for senior help and follow the hospital protocol. **Amantadine** is dosed by {{kidney function}} and lists suicide attempts and psychosis. **Levodopa** and **safinamide** are generally avoided in major {{psychotic}} disorder, **rasagiline** should ordinarily not be used, and bromocriptine is not recommended in severe psychotic disorders.',DA),
 M(6,'MAO-B inhibitors','Rasagiline and safinamide both contraindicate other MAOIs, {{tramadol}}, methadone, pethidine and {{dextromethorphan}}. **Safinamide** also contraindicates {{SNRIs}}, tricyclics, methylphenidate and {{amphetamine}}; SSRIs are not contraindicated: lowest effective dose, and watch for {{serotonin syndrome}}. **Rasagiline**: SSRIs, SNRIs and tricyclics are {{not recommended}}; wait at least {{5 weeks}} after fluoxetine. No tyramine diet, but avoid {{very high}}-tyramine foods.',MAOB),
 M(7,'VMAT2 inhibitors','Boxed for depression and suicidality in {{Huntington}} disease. Watch {{sleepiness}}, parkinsonism and the {{QT interval}}. **CYP2D6** limits: deutetrabenazine {{36 mg}} and tetrabenazine {{50 mg}} a day with strong inhibitors; valbenazine {{40 mg}}. Deutetrabenazine and tetrabenazine contraindicate {{MAOIs}}, reserpine and a second VMAT2 inhibitor. Both are contraindicated in {{liver impairment}}. Valbenazine: avoid MAOIs; do not combine it with tetrabenazine or deutetrabenazine (their labels name it) or with reserpine.',VMAT),
 M(8,'NMS: dantrolene and bromocriptine','Both are {{off-label}} and go on top of {{stopping}} the antipsychotic and giving supportive care; they never replace it. Dantrolene evidence is {{case reports}} only; capsules are boxed for {{liver}} injury, and it causes {{weakness}}, including breathing muscles. Bromocriptine is an {{ergot}}: hypotension, valve disease, worse psychosis. NMS is an emergency: call for senior help and follow the hospital protocol.',['dantrolene','bromocriptine'],[sx('dantrolene',/Reulbach 2007/),sx('bromocriptine',/Ware et al/)]),
 M(9,'Drugs against weight gain','**Metformin**: check {{eGFR}} (contraindicated below 30); boxed for {{lactic acidosis}}; watch B12. **Semaglutide**: boxed for {{thyroid}} C-cell tumours (not with a personal or family history of medullary thyroid carcinoma or MEN 2); pancreatitis, gallbladder disease, {{slower stomach emptying}} (tell the anaesthetist). **Phentermine-topiramate**: contraindicated in {{pregnancy}}, under a {{REMS}}; watch mood and suicidal thoughts. **Orlistat**: case reports of weaker effect of {{psychotropics}}.',WT,[sx('orlistat',/SmPC, UK/)]),
 M(10,'Ondansetron and dronabinol','**Ondansetron** can prolong the {{QT interval}}, cause {{serotonin syndrome}} and hide ileus: ask about bowels on {{clozapine}}. Never with {{apomorphine}}. **Dronabinol** can worsen {{mania}}, depression or schizophrenia: its entry says to avoid it with a psychiatric history and, if it cannot be avoided, monitor closely. Its oral solution contains {{alcohol}}: not with disulfiram or metronidazole.',NAU,[sx('ondansetron',/clozapine and constipation/)])];

const mk=n=>'se-mk-'+String(n).padStart(2,'0');
const questions=[
 Q('se-q-01','pre','Movement','Which of these is a VMAT2 inhibitor labelled for tardive dyskinesia?','Valbenazine',[['Benztropine','An anticholinergic, which can worsen tardive dyskinesia.'],['Amantadine','A dopaminergic option for extrapyramidal symptoms.'],['Tetrabenazine','A VMAT2 inhibitor labelled only for Huntington chorea.']],'Deutetrabenazine carries this label too.',['valbenazine','benztropine','amantadine','tetrabenazine'],{mk:mk(1)}),
 Q('se-q-02','pre','Anticholinergic effects','Which of these is a typical anticholinergic effect of benztropine?','Urinary retention',[['Watery diarrhoea','It is common with metformin; benztropine constipates.'],['Excess salivation','A common effect of physostigmine.'],['Heavy sweating','Benztropine reduces sweating, so overheating is the risk.']],'Dry mouth, blurred vision and confusion also occur.',['benztropine','physostigmine','metformin'],{mk:mk(2)}),
 Q('se-q-03','pre','Boxed warnings','Which of these antihistamines carries a US boxed warning?','Promethazine',[['Hydroxyzine','It can prolong the QT interval but has no box.'],['Doxylamine','Beers advises avoiding it when older; it has no box.'],['Diphenhydramine','Strongly anticholinergic, with no boxed warning.']],'It covers children under 2 and injury from injection.',['promethazine','hydroxyzine','doxylamine','diphenhydramine'],{mk:mk(3)}),
 Q('se-q-04','pre','MAO-B','Which of these is contraindicated with both rasagiline and safinamide?','Dextromethorphan',[['Levodopa','Both are used with levodopa.'],['Paracetamol','Neither entry names it.'],['Metformin','Neither entry names it.']],'Psychosis or bizarre behaviour is the concern.',['rasagiline','safinamide','carbidopa-levodopa','metformin'],{mk:mk(6)}),
 Q('se-q-05','pre','Kidney','Which drug used against weight gain is contraindicated when eGFR is below 30?','Metformin',[['Orlistat','Its kidney concern is oxalate stones; no eGFR cut-off is given.'],['Semaglutide','No significant change in levels down to eGFR 30.'],['Phentermine-topiramate','Below CrCl 50 the dose is capped; it is avoided on dialysis.']],'Lactic acidosis is the danger.',['metformin','orlistat','semaglutide','phentermine-topiramate'],{mk:mk(9)}),

 Q('se-q-06','post','Movement','According to the benztropine entry, what may it do to tardive dyskinesia?','It can worsen it',[['It usually cures it','The label excludes tardive dyskinesia.'],['It is first choice','VMAT2 inhibitors are the labelled option among these drugs.'],['It prevents it','The entry states no preventive effect.']],'Its labelled use covers other extrapyramidal disorders.',['benztropine'],{mk:mk(1)}),
 Q('se-q-07','post','Physostigmine','A man has delirium after a tricyclic overdose with a wide QRS. What does the physostigmine entry say?','Do not give it',[['Give it quickly','Fast pushes add bradycardia and seizures.'],['Halve the dose','The bar is complete, not a lower dose.'],['Add succinylcholine','Succinylcholine is contraindicated with it.']],'Asystole is reported. Call for senior help and follow the hospital protocol or poison centre.',['physostigmine'],{mk:mk(2),kind:'case'}),
 Q('se-q-08','post','Promethazine','Below which age is promethazine contraindicated?','2 years',[['6 years','6 marks an age band in hydroxyzine dosing.'],['12 years','Over-the-counter doxylamine is not for under 12.'],['18 years','Levodopa is not recommended under 18.']],'Fatal respiratory depression is the reason.',['promethazine','hydroxyzine','doxylamine','carbidopa-levodopa'],{mk:mk(3)}),
 Q('se-q-09','post','Serotonin','What does the cyproheptadine entry say about its place in serotonin syndrome?','Unproven add-on',[['Proven antidote','Efficacy is not proven.'],['Labelled first line','This use is off-label.'],['Contraindicated','It is used off-label for this.']],'Serotonergic drugs are stopped and supportive care given; call for senior help and follow the hospital protocol.',['cyproheptadine'],{mk:mk(4)}),
 Q('se-q-10','post','Urges','A woman on pramipexole has begun to gamble. Which known effect of the drug is this?','Impulse control problem',[['Restless legs augmentation','Augmentation is earlier or stronger leg symptoms.'],['Withdrawal apathy state','That follows reducing or stopping the drug.'],['Abnormal trunk posture','That is bending of the neck or trunk.']],'Ask directly about gambling, sex, spending and eating.',['pramipexole'],{mk:mk(5),kind:'case'}),
 Q('se-q-11','post','MAO-B','A man on safinamide is offered an SNRI. What does the safinamide entry say?','It is contraindicated',[['Use the lowest dose','That is the advice for SSRIs.'],['Wait one day, then start','The washout named is 14 days.'],['No limit applies','SNRIs are on the contraindicated list.']],'Serotonin syndrome is the concern.',['safinamide'],{mk:mk(6),kind:'case'}),
 Q('se-q-12','post','CYP2D6','A woman on deutetrabenazine starts paroxetine. What is the labelled daily maximum?','36 mg',[['48 mg','48 mg is the maximum without this interaction.'],['40 mg','40 mg is the valbenazine adjusted dose.'],['50 mg','50 mg is the tetrabenazine cap.']],'Strong CYP2D6 inhibitors raise metabolite exposure about 3-fold.',['deutetrabenazine','valbenazine','tetrabenazine'],{mk:mk(7),kind:'case'}),
 Q('se-q-13','post','Dantrolene','How does the dantrolene entry describe the evidence for its use in NMS?','Case reports only',[['Large trials','No trial is cited.'],['A labelled use','The NMS use is off-label.'],['Proven first line','A 2007 analysis did not support first choice.']],'It goes on top of stopping the antipsychotic and supportive care.',['dantrolene'],{mk:mk(8)}),
 Q('se-q-14','post','Semaglutide','A man on semaglutide is booked for sedation. What does the entry say?','Tell the anaesthetist',[['No action needed','Slow stomach emptying brings an aspiration risk.'],['Double the dose','No dose rise is linked to surgery.'],['Add an NSAID','The entry names no such step.']],'Aspiration under anaesthesia or deep sedation is listed.',['semaglutide'],{mk:mk(9),kind:'case'}),
 Q('se-q-15','post','Ondansetron','A man on clozapine takes ondansetron. What should be asked about?','Bowel habit',[['Hair loss','Neither effect list in the entry names it.'],['Hearing loss','The entry names transient blindness, not hearing loss.'],['Ankle swelling','Oedema is listed for amantadine, not here.']],'Ondansetron can constipate and hide ileus; clozapine can cause fatal obstruction.',['ondansetron','amantadine'],{mk:mk(10),kind:'case'}),

 Q('se-q-16','retest','Amantadine','What mainly sets the amantadine dose?','Kidney function',[['Liver function','Liver use needs care, but no dose rule is given.'],['Body weight','No weight rule is given for adults.'],['QT interval','That is a concern with other drugs here.']],'It accumulates when clearance falls.',['amantadine'],{mk:mk(5)}),
 Q('se-q-17','retest','Stopping','What has been reported after trihexyphenidyl is reduced or stopped?','Neuroleptic malignant syndrome',[['Serotonin syndrome','That is listed for drugs such as ondansetron and rasagiline.'],['Lactic acidosis','That is the metformin box.'],['Liver injury','That is the dantrolene capsule box.']],'Do not stop it abruptly.',['trihexyphenidyl','ondansetron','metformin','dantrolene'],{mk:mk(2)}),
 Q('se-q-18','retest','Pregnancy','Which of these needs a pregnancy test before starting and then monthly?','Phentermine-topiramate',[['Semaglutide','Stopped in pregnancy; no monthly test is stated.'],['Metformin','Human data are limited; no test is stated.'],['Orlistat','Stopped once pregnancy is recognised.']],'It is contraindicated in pregnancy because of oral clefts.',['phentermine-topiramate','semaglutide','metformin','orlistat'],{mk:mk(9)}),
 Q('se-q-19','retest','QT','Which of these antihistamines is contraindicated with a prolonged QT interval?','Hydroxyzine',[['Doxylamine','Its cautions include glaucoma and prostate, not QT.'],['Diphenhydramine','Its cautions include glaucoma and prostate, not QT.'],['Cyproheptadine','Its contraindications do not name the QT interval.']],'Torsade de pointes is the risk.',['hydroxyzine','doxylamine','diphenhydramine','cyproheptadine'],{mk:mk(3)}),
 Q('se-q-20','retest','Cyproheptadine','What may cyproheptadine do in a patient whose depression improved on an SSRI?','Bring it back',[['Speed recovery','The reports are of the reverse.'],['Raise SSRI levels','The effect described is opposing action.'],['Nothing at all','Return of depression is listed.']],'It may oppose serotonergic antidepressants.',['cyproheptadine'],{mk:mk(4),kind:'case'}),
 Q('se-q-21','retest','Dronabinol','Which drug is contraindicated with dronabinol oral solution?','Disulfiram',[['Apomorphine','That is contraindicated with ondansetron.'],['Levothyroxine','Orlistat needs it given apart.'],['Ciclosporin','Never together with orlistat.']],'The solution is 50% alcohol.',['dronabinol','ondansetron','orlistat'],{mk:mk(10)}),
 Q('se-q-22','retest','VMAT2','Which of these is contraindicated in any liver impairment?','Tetrabenazine',[['Valbenazine','The dose is lowered to 40 mg if moderate or severe.'],['Safinamide','Contraindicated only if severe.'],['Ondansetron','Severe impairment caps the daily dose.']],'Deutetrabenazine is too.',['tetrabenazine','valbenazine','safinamide','ondansetron'],{mk:mk(7)}),
 Q('se-q-23','retest','Bromocriptine','What does the bromocriptine entry ask for before starting?','An echocardiogram',[['A lung CT scan','Fibrosis is a risk, but this scan is not named.'],['A CYP2D6 test','That applies to high-dose tetrabenazine.'],['An eye pressure test','That is listed for trihexyphenidyl.']],'Ergot drugs can damage heart valves.',['bromocriptine','tetrabenazine','trihexyphenidyl'],{mk:mk(8)})];

const AC=ids=>src(ids);
const receptors=[
 {target:'Muscarinic acetylcholine receptors (antagonist)',effect:'Relief of dystonia and parkinsonism; dry mouth, retention, constipation, confusion and overheating',dim:null,note:'Benztropine, biperiden and trihexyphenidyl. Diphenhydramine, doxylamine, promethazine and cyproheptadine share this action strongly.',sources:AC(ANTICH.concat(['diphenhydramine','doxylamine','promethazine','cyproheptadine']))},
 {target:'Cholinesterase (reversibly inhibited)',effect:'Raises acetylcholine and reverses anticholinergic delirium; slow pulse, secretions and seizures',dim:null,note:'Physostigmine.',sources:AC(['physostigmine']).concat(PHYS_SRC)},
 {target:'Histamine H1 receptor (blocked)',effect:'Sedation; used for allergy, sleep, anxiety or nausea depending on the drug',dim:null,note:'Cyproheptadine, diphenhydramine, doxylamine, hydroxyzine and promethazine.',sources:AC(AH)},
 {target:'Serotonin receptors (blocked)',effect:'Off-label add-on in serotonin syndrome; may oppose serotonergic antidepressants',dim:null,note:'Cyproheptadine.',sources:AC(['cyproheptadine'])},
 {target:'Dopamine receptors and supply (increased dopamine action)',effect:'Better movement; psychosis, impulse control problems, sudden sleep and low standing blood pressure',dim:null,note:'Bromocriptine (D2 agonist), pramipexole and ropinirole (D2-family agonists), levodopa (precursor) and amantadine (promotes dopamine; also a weak NMDA antagonist).',sources:AC(['amantadine','bromocriptine','carbidopa-levodopa','pramipexole','ropinirole'])},
 {target:'MAO-B (inhibited)',effect:'Slower dopamine breakdown; serotonin syndrome and interaction risk',dim:null,note:'Rasagiline and safinamide.',sources:AC(MAOB)},
 {target:'VMAT2 (inhibited)',effect:'Less dopamine released; sleepiness, parkinsonism, depression risk',dim:null,note:'Deutetrabenazine, tetrabenazine and valbenazine.',sources:AC(VMAT)},
 {target:'Ryanodine receptor in skeletal muscle (less calcium release)',effect:'Less contraction and heat; weakness',dim:null,note:'Dantrolene.',sources:AC(NMS)},
 {target:'Serotonin 5-HT3 receptor (antagonist)',effect:'Less nausea; constipation, QT prolongation',dim:null,note:'Ondansetron.',sources:AC(['ondansetron'])},
 {target:'Cannabinoid receptors (acted on by synthetic THC)',effect:'Less nausea and more appetite; euphoria, paranoia, sedation',dim:null,note:'Dronabinol.',sources:AC(['dronabinol'])},
 {target:'GLP-1 receptor (agonist)',effect:'Less appetite, slower stomach emptying, more insulin when glucose is high',dim:null,note:'Semaglutide.',sources:AC(['semaglutide'])},
 {target:'Gut lipase (inhibited)',effect:'Less fat absorbed; oily stool and reduced absorption of some medicines',dim:null,note:'Orlistat.',sources:AC(['orlistat'])},
 {target:'Sympathomimetic action with carbonic anhydrase inhibition',effect:'Less appetite; faster pulse, acidosis, mood and cognitive problems',dim:null,note:'Phentermine-topiramate.',sources:AC(['phentermine-topiramate'])},
 {target:'No single receptor target: biguanide',effect:'Lowers glucose; used off-label against antipsychotic weight gain',dim:null,note:'Metformin.',sources:AC(['metformin'])}];

const monitoring=draft({tracks:[
 {id:'achol',label:'Anticholinergics',title:'Benztropine, biperiden, trihexyphenidyl',steps:[
   {when:'Before starting',what:'**Glaucoma** (trihexyphenidyl: gonioscopy), prostate and bowel problems, heart disease, other anticholinergic drugs'},
   {when:'During treatment',what:'**Bowels and urine**, confusion and hallucinations, heart rate; eye pressure with trihexyphenidyl'},
   {when:'Hot weather',what:'**Temperature and sweating**: heat stroke can be fatal'},
   {when:'Drug-induced EPS',what:'**Review the need** after 1 to 2 weeks (benztropine)'},
   {when:'Stopping',what:'Do not stop **trihexyphenidyl** abruptly'}],from:ANTICH},
 {id:'phys',label:'Physostigmine',title:'Physostigmine: an emergency drug',steps:[
   {when:'Before',what:'**12-lead ECG** (PR and QRS); not with tricyclic overdose or QRS over 100 ms; US label contraindications include asthma, diabetes and cardiovascular disease; check the **product concentration**'},
   {when:'During',what:'**Give slowly** on a cardiac monitor, airway support, **atropine** at the bedside; heart rate, secretions and seizures; **stop** if the heart rate falls below 70'},
   {when:'Too much',what:'**Stop** for excess salivation, vomiting, urination or defecation'},
   {when:'Afterwards',what:'**Delirium can return** as it wears off; call for senior help and follow the hospital protocol or poison centre'}],from:['physostigmine']},
 {id:'ah',label:'Antihistamines',title:'Sedating antihistamines',steps:[
   {when:'Before',what:'**Age**, pregnancy and breastfeeding, glaucoma, prostate; QT risk factors for hydroxyzine'},
   {when:'During',what:'**Sedation**, falls, driving, confusion, bowels and urine'},
   {when:'After an injection',what:'**Breathing and blood pressure**; for promethazine also the injection site'},
   {when:'With an antidepressant',what:'Mood (**cyproheptadine** may undo its effect)'},
   {when:'Sleep use',what:'See a doctor if sleeplessness lasts **more than 2 weeks** (doxylamine)'},
   {when:'In serotonin syndrome',what:'Temperature, heart rate, blood pressure, clonus and mental state; call for senior help and follow the hospital protocol or poison centre'}],from:AH},
 {id:'da',label:'Dopamine agonists, levodopa',title:'Levodopa, pramipexole, ropinirole, bromocriptine',steps:[
   {when:'Ask directly',what:'**Gambling, sexual, spending and eating urges**'},
   {when:'Throughout',what:'**Hallucinations, psychosis**, mood; daytime sleepiness and driving'},
   {when:'Blood pressure',what:'**Standing and lying**'},
   {when:'Levodopa',what:'Vitamin **B6**, skin checks for melanoma, liver function; eye pressure in wide-angle glaucoma'},
   {when:'Bromocriptine',what:'**Echocardiogram** before and every 6 to 12 months; visual fields in macroprolactinoma'},
   {when:'Pramipexole',what:'**Kidney function**'},
   {when:'Stopping',what:'Do not stop levodopa, pramipexole or ropinirole **suddenly**; taper bromocriptine where possible. Fever, rigidity or confusion: senior help and the hospital protocol'}],from:['carbidopa-levodopa','pramipexole','ropinirole','bromocriptine']},
 {id:'aman',label:'Amantadine',title:'Amantadine',steps:[
   {when:'Before',what:'**Kidney function**; seizures, heart failure and oedema history'},
   {when:'During',what:'**Mood, suicidal thoughts**, hallucinations and urges; oedema, standing blood pressure, vision'},
   {when:'Stopping',what:'**Do not stop abruptly**'}],from:['amantadine']},
 {id:'maob',label:'MAO-B inhibitors',title:'Rasagiline and safinamide',steps:[
   {when:'Before',what:'**Check every medicine** (opioids, antidepressants, cough remedies), liver function and psychosis'},
   {when:'During',what:'**Serotonin syndrome** signs, blood pressure, sleep attacks, urges, mood'},
   {when:'Eyes (safinamide)',what:'Vision if there is **retinal** disease'},
   {when:'Stopping',what:'Avoid sudden withdrawal (rasagiline); from safinamide 100 mg take 50 mg for 1 week first'}],from:MAOB},
 {id:'vmat',label:'VMAT2 inhibitors',title:'VMAT2 inhibitors',steps:[
   {when:'Before',what:'**Depression and suicidality**, liver function, QT risk, MAOI, reserpine and other VMAT2 inhibitor use'},
   {when:'At visits',what:'**Mood and suicidal thoughts**; sleepiness, akathisia, parkinsonism'},
   {when:'Response',what:'AIMS or another movement rating (clinical practice)'},
   {when:'Tetrabenazine above 50 mg',what:'**CYP2D6 genotype** first'}],from:VMAT},
 {id:'nms',label:'Dantrolene',title:'Dantrolene',steps:[
   {when:'Capsules: before and during',what:'**Liver tests**'},
   {when:'In NMS',what:'Temperature, rigidity, vital signs, CK, kidney function (usual practice)'},
   {when:'Throughout',what:'**Breathing, swallowing**, sedation; IV site'},
   {when:'Calcium channel blockers',what:'**Collapse and high potassium** can occur with IV dantrolene; do not give together in malignant hyperthermia'},
   {when:'Emergency',what:'Call for senior help and follow the hospital protocol'}],from:NMS},
 {id:'wt',label:'Weight drugs',title:'Metformin, semaglutide, orlistat, phentermine-topiramate',head:['Drug','What to follow'],steps:[
   {when:'Metformin',what:'**eGFR**, yearly blood count, **B12** every 2 to 3 years, weight and glucose'},
   {when:'Semaglutide',what:'**Bowel habit**, hydration and kidneys, heart rate, vision, gallbladder and pancreas symptoms'},
   {when:'Orlistat',what:'Liver symptoms, effect or levels of **other medicines**, mental state on psychotropics'},
   {when:'Phentermine-topiramate',what:'**Pregnancy test** before starting and monthly, bicarbonate, creatinine, potassium, **depression and suicidal thoughts**, heart rate, eyes'}],from:WT},
 {id:'nau',label:'Antiemetics',title:'Ondansetron and dronabinol',head:['Drug','What to follow'],steps:[
   {when:'Ondansetron',what:'**ECG** with low potassium or magnesium, heart failure, slow rhythm or QT drugs; **bowels**; serotonin syndrome signs'},
   {when:'Dronabinol',what:'**Psychiatric and substance history**; mood, psychosis, cognition; blood pressure and pulse; misuse'}],from:NAU}],
 questions:[
 Q('se-mon-1','part','Monitoring','A man on benztropine has not opened his bowels and his belly is swelling. Which serious effect fits?','Paralytic ileus',[['Bile duct stone'],['Lactic acidosis'],['Gastric ulcer']],'Paralytic ileus is a serious effect of benztropine. Get senior help at once and follow the hospital protocol.',['benztropine'],{kind:'case'}),
 Q('se-mon-2','part','Monitoring','What is kept at the bedside when physostigmine is given?','Atropine',[['Adrenaline'],['Flumazenil'],['Calcium']],'Atropine reverses a cholinergic excess.',['physostigmine']),
 Q('se-mon-3','part','Monitoring','Which test does the trihexyphenidyl entry ask for before starting?','Gonioscopy',[['Spirometry'],['Audiometry'],['Endoscopy']],'Intraocular pressure is then followed.',['trihexyphenidyl']),
 Q('se-mon-4','part','Monitoring','Which vitamin is checked during carbidopa-levodopa treatment?','Vitamin B6',[['Vitamin B12'],['Vitamin D'],['Vitamin K']],'Deficiency can cause seizures that resist usual drugs.',['carbidopa-levodopa']),
 Q('se-mon-5','part','Monitoring','Before tetrabenazine goes above 50 mg a day, what is checked?','CYP2D6 genotype',[['CYP3A4 genotype'],['Serum prolactin'],['Serum ferritin']],'Poor metabolisers stay at 50 mg.',['tetrabenazine']),
 Q('se-mon-6','part','Monitoring','Which blood tests go with dantrolene capsules?','Liver tests',[['Lipid tests'],['Thyroid tests'],['Clotting tests']],'The box concerns liver injury.',['dantrolene'])]});

const interactions=draft({lead:'The pairs worth knowing by heart. Each drug page lists more.',pairs:[
 {a:'Benztropine',b:'phenothiazines, haloperidol or tricyclics',text:'Added anticholinergic effect: **ileus, hyperthermia, heat stroke**.',dir:'risk',from:['benztropine']},
 {a:'Trihexyphenidyl',b:'MAOIs and anticholinergic tricyclics',text:'**Anticholinergic effects intensify**.',dir:'up',from:['trihexyphenidyl']},
 {a:'Diphenhydramine',b:'MAOIs',text:'Anticholinergic effect is **longer and stronger**.',dir:'up',from:['diphenhydramine']},
 {a:'Cyproheptadine or doxylamine with pyridoxine',b:'MAOIs',text:'**Contraindicated**.',dir:'no',from:['cyproheptadine','doxylamine']},
 {a:'Cyproheptadine',b:'serotonergic antidepressants',text:'May **oppose their effect**; serotonin toxicity can appear when it is stopped.',dir:'down',from:['cyproheptadine']},
 {a:'Hydroxyzine',b:'QT-prolonging drugs, including antipsychotics, citalopram and methadone',text:'**QT and torsade risk** add up; EU and UK: **contraindicated**.',dir:'risk',from:['hydroxyzine']},
 {a:'Promethazine',b:'alcohol, sedatives and opioids',text:'**More sedation**; cut barbiturates by at least half and opioids by 25 to 50%.',dir:'risk',from:['promethazine']},
 {a:'Physostigmine',b:'succinylcholine, decamethonium or choline esters',text:'**Contraindicated**.',dir:'no',from:['physostigmine']},
 {a:'Amantadine',b:'quinidine, quinine, triamterene with hydrochlorothiazide, urine alkalinisers',text:'Amantadine levels **rise**.',dir:'up',from:['amantadine']},
 {a:'Carbidopa-levodopa',b:'nonselective MAOIs',text:'**Contraindicated**; stop the MAOI at least 2 weeks before.',dir:'no',from:['carbidopa-levodopa']},
 {a:'Levodopa, bromocriptine, pramipexole or ropinirole',b:'antipsychotics and other dopamine antagonists',text:'The dopaminergic effect **may be reduced**.',dir:'down',from:['carbidopa-levodopa','bromocriptine','pramipexole','ropinirole']},
 {a:'Bromocriptine',b:'CYP3A4 inhibitors',text:'**Avoid strong** ones; lower the maximum with moderate ones.',dir:'up',from:['bromocriptine']},
 {a:'Ropinirole',b:'ciprofloxacin, or a change in smoking',text:'Ciprofloxacin **raises** levels; smoking **lowers** them.',dir:'risk',from:['ropinirole']},
 {a:'Rasagiline',b:'pethidine, tramadol, methadone, other MAOIs, dextromethorphan, St John\'s wort, cyclobenzaprine',text:'**Contraindicated**; 14-day gap after rasagiline before the opioids or an MAOI.',dir:'no',from:['rasagiline']},
 {a:'Rasagiline',b:'SSRIs, SNRIs, tricyclics and similar antidepressants',text:'**Not recommended**; wait 14 days after rasagiline before starting them, and at least 5 weeks after fluoxetine before rasagiline.',dir:'no',from:['rasagiline']},
 {a:'Safinamide',b:'SNRIs, tricyclic, tetracyclic and trazodone-type antidepressants, St John\'s wort, cyclobenzaprine, methylphenidate, amphetamine, dextromethorphan, pethidine and related opioids, methadone, tramadol, propoxyphene, MAOIs including linezolid',text:'**Contraindicated**, with a 14-day gap for MAOIs, opioids and serotonergic drugs. SSRIs: lowest dose and watch.',dir:'no',from:['safinamide']},
 {a:'Deutetrabenazine or tetrabenazine',b:'MAOIs, reserpine or another VMAT2 inhibitor',text:'**Contraindicated**; wait 20 days after reserpine.',dir:'no',from:['deutetrabenazine','tetrabenazine']},
 {a:'Deutetrabenazine or tetrabenazine',b:'strong CYP2D6 inhibitors such as fluoxetine or paroxetine',text:'Metabolite levels **rise**: daily limit **36 mg** (deutetrabenazine) or **50 mg**, 25 mg a dose (tetrabenazine).',dir:'up',from:['deutetrabenazine','tetrabenazine']},
 {a:'Deutetrabenazine or tetrabenazine',b:'antipsychotics and other dopamine blockers',text:'More **parkinsonism, akathisia and NMS**.',dir:'risk',from:['deutetrabenazine','tetrabenazine']},
 {a:'Valbenazine',b:'MAOIs',text:'**Avoid**, also within 14 days of one.',dir:'no',from:['valbenazine']},
 {a:'Valbenazine',b:'strong CYP3A4 or CYP2D6 inhibitors, or strong CYP3A4 inducers',text:'Inhibitor: **40 mg** a day. Inducer: **not recommended**.',dir:'risk',from:['valbenazine']},
 {a:'Valbenazine',b:'tetrabenazine or deutetrabenazine',text:'**Contraindicated** (their US labels name valbenazine).',dir:'no',from:['valbenazine','tetrabenazine','deutetrabenazine']},
 {a:'Valbenazine',b:'reserpine',text:'**Do not combine**: the Ingrezza label is silent; the Xenazine and Austedo labels contraindicate it and require 20 days after stopping reserpine.',dir:'no',from:['valbenazine','tetrabenazine','deutetrabenazine']},
 {a:'Dantrolene IV',b:'verapamil and other calcium channel blockers',text:'**Cardiovascular collapse** with high potassium; not together in malignant hyperthermia.',dir:'no',from:['dantrolene']},
 {a:'Orlistat',b:'antidepressants, antipsychotics, lithium, benzodiazepines',text:'**Reduced effect** reported (UK label); watch for relapse.',dir:'down',from:['orlistat']},
 {a:'Ondansetron',b:'apomorphine',text:'**Contraindicated**: profound low blood pressure.',dir:'no',from:['ondansetron']},
 {a:'Ondansetron',b:'serotonergic or QT-prolonging drugs, or clozapine',text:'**Serotonin syndrome**, QT risk, or constipation and hidden ileus.',dir:'risk',from:['ondansetron']},
 {a:'Dronabinol oral solution',b:'disulfiram or metronidazole',text:'**Contraindicated** (alcohol in the solution).',dir:'no',from:['dronabinol']},
 {a:'Metformin',b:'topiramate, iodinated contrast or alcohol',text:'More **lactic acidosis** risk; contrast has stopping rules.',dir:'risk',from:['metformin']},
 {a:'Phentermine-topiramate',b:'MAOIs',text:'**Contraindicated**, also within 14 days.',dir:'no',from:['phentermine-topiramate']},
 {a:'Phentermine-topiramate',b:'valproate',text:'**High ammonia and low body temperature** reported.',dir:'risk',from:['phentermine-topiramate']}],
 questions:[
 Q('se-int-1','part','Interactions','A man takes orlistat and lithium. What does the orlistat entry say to check?','Lithium levels',[['Liver biopsy'],['Serum sodium'],['Urine drug screen']],'Reduced effect of psychotropics is reported.',['orlistat'],{kind:'case'}),
 Q('se-int-2','part','Interactions','What does ciprofloxacin do to ropinirole exposure?','Raises it',[['Lowers it'],['Abolishes it'],['Leaves it unchanged']],'By 84%, through CYP1A2.',['ropinirole']),
 Q('se-int-3','part','Interactions','Which pair is contraindicated?','Ondansetron and apomorphine',[['Ondansetron and metformin'],['Metformin and cimetidine'],['Hydroxyzine and atropine']],'Profound low blood pressure and loss of consciousness.',['ondansetron','metformin','hydroxyzine']),
 Q('se-int-4','part','Interactions','A woman finished fluoxetine 2 weeks ago and is to start rasagiline. What does the entry say?','Wait at least 5 weeks',[['Start at half the dose'],['Start it straight away'],['Never start rasagiline']],'The gap after fluoxetine is at least 5 weeks.',['rasagiline'],{kind:'case'}),
 Q('se-int-5','part','Interactions','A man on haloperidol starts carbidopa-levodopa. What can the antipsychotic do?','Oppose its effect',[['Double its effect'],['Raise its levels'],['Cause lactic acid']],'Dopamine antagonists can oppose levodopa.',['carbidopa-levodopa'],{kind:'case'}),
 Q('se-int-6','part','Interactions','Which drug needs a 40 mg daily limit with a strong CYP3A4 inhibitor?','Valbenazine',[['Tetrabenazine'],['Deutetrabenazine'],['Amantadine']],'The same limit applies with strong CYP2D6 inhibitors.',['valbenazine','tetrabenazine','deutetrabenazine','amantadine'])]});

const special=draft({cols:[
 {id:'kidney',label:'Kidney',shared:'No specific advice does not mean no risk or no need to adjust. Read the entry.',cats:[
  ['Contraindicated if severe (some products)',{metformin:'eGFR below 30; do not start at 30 to 45',amantadine:'Reduce by CrCl; extended-release forms contraindicated below 15'}],
  ['Lower dose, lower maximum or some stages not recommended',{pramipexole:'Kidney function sets the dose; ER not under CrCl 30',ropinirole:'Lower maximum on dialysis','phentermine-topiramate':'Lower maximum below CrCl 50; avoid on dialysis'}],
  ['Caution or monitoring; no dose given',{trihexyphenidyl:'Monitor closely',cyproheptadine:'Elimination is reduced',doxylamine:'Use with caution: not studied','carbidopa-levodopa':'Use with caution',orlistat:'Oxalate stones and kidney injury'}],
  ['No dose change stated (some stages may be unstudied)',{biperiden:'No data given',physostigmine:'',promethazine:'',bromocriptine:'',rasagiline:'Severe: not studied',safinamide:'Moderate or severe: levels unchanged',valbenazine:'',dantrolene:'',ondansetron:'',semaglutide:'Watch kidneys if vomiting or diarrhoea'}],
  ['Not studied or no specific advice',{benztropine:'',diphenhydramine:'',hydroxyzine:'',deutetrabenazine:'Not studied',tetrabenazine:'',dronabinol:''}]]},
 {id:'liver',label:'Liver',shared:'No specific advice does not mean no risk or no need to adjust. Read the entry.',cats:[
  ['Contraindicated (any, severe or a named liver condition)',{deutetrabenazine:'Any hepatic impairment',tetrabenazine:'Any hepatic impairment',safinamide:'Severe; moderate: maximum 50 mg',dantrolene:'Capsules: active liver disease',orlistat:'Cholestasis'}],
  ['Not recommended or avoided at some stages',{rasagiline:'Moderate or severe; mild: maximum 0.5 mg',metformin:'Not recommended: lactic acidosis','phentermine-topiramate':'Severe: avoid; moderate: lower maximum'}],
  ['Lower dose or daily limit',{valbenazine:'Moderate or severe: 40 mg',ondansetron:'Severe: 8 mg a day'}],
  ['Caution or monitoring',{trihexyphenidyl:'Monitor closely',amantadine:'Use with care',doxylamine:'Use with caution: not studied','carbidopa-levodopa':'Use with caution'}],
  ['No dose change stated',{biperiden:'No data given',physostigmine:'',promethazine:'Cleared by the liver',semaglutide:''}],
  ['Not studied or no specific advice',{benztropine:'',cyproheptadine:'',diphenhydramine:'',hydroxyzine:'',bromocriptine:'Not evaluated',pramipexole:'Not studied',ropinirole:'Not studied',dronabinol:''}]]},
 {id:'older',label:'Older adults',shared:'The rows group what each entry says about age. A drug in a lower row is not thereby recommended.',cats:[
  ['Avoid, or listed as a contraindication',{benztropine:'Beers 2023: avoid; if used, small doses only',trihexyphenidyl:'Beers 2023: avoid; sensitivity rises over 60',doxylamine:'Beers 2023: avoid',diphenhydramine:'Beers 2023: avoid by mouth',hydroxyzine:'Beers 2023, EU and UK: avoid; if unavoidable, at most 50 mg a day',cyproheptadine:'US label: contraindicated in elderly, debilitated patients; Beers 2023: avoid'}],
  ['Lower dose, low start or cautious dosing',{biperiden:'Lowest dose, shortest time',promethazine:'Reduce from about age 60',amantadine:'Reduce at 65 and over',deutetrabenazine:'Start at the low end',dronabinol:'Start low; psychiatric effects and postural hypotension',metformin:'Dose cautiously; check kidneys','phentermine-topiramate':'Few studied; start low'}],
  ['More adverse effects or extra attention',{physostigmine:'Look for heart disease and conduction block','carbidopa-levodopa':'Higher levels; hallucinations',pramipexole:'More hallucinations',safinamide:'Some may be more sensitive',semaglutide:'75 and over: more serious reactions and fractures'}],
  ['Not studied or too few studied',{bromocriptine:'',orlistat:'',dantrolene:'Liver risk rises over 35',tetrabenazine:''}],
  ['No dose change stated or no important difference',{rasagiline:'',ropinirole:'',valbenazine:'',ondansetron:'Slower clearance over 75'}]]},
 {id:'children',label:'Under 18',shared:'A labelled use at one age or for one purpose is not approval for another.',cats:[
  ['Contraindicated at some ages',{benztropine:'Under 3 years',diphenhydramine:'Neonates and premature infants',promethazine:'Under 2 years'}],
  ['Not recommended or not for some ages',{'carbidopa-levodopa':'Under 18',doxylamine:'Sleep product not under 12; pregnancy product not established under 18'}],
  ['Labelled use, dosing or dose limits from some ages',{physostigmine:'Weight-based dose with a rate limit; never FDA-approved',cyproheptadine:'Allergy from 2; not newborns',hydroxyzine:'Dosed by age',amantadine:'Not established under 1; dosing is for influenza',bromocriptine:'Adenoma only, from 11',dantrolene:'Malignant hyperthermia; capsules by weight',ondansetron:'Ages differ by route and use',metformin:'Diabetes from 10; XR not established',orlistat:'Prescription from 12',semaglutide:'Wegovy injection from 12','phentermine-topiramate':'From 12; slows growth'}],
  ['Not established',{biperiden:'',trihexyphenidyl:'',pramipexole:'',rasagiline:'',ropinirole:'',safinamide:'',deutetrabenazine:'Tourette trials did not show efficacy',tetrabenazine:'',valbenazine:'',dronabinol:'May be more sensitive'}]]},
 {id:'pregnancy',label:'Pregnancy',shared:'Read the full entry before drawing any conclusion. The rows group what each one says.',cats:[
  ['Contraindicated, avoid or stop',{'phentermine-topiramate':'Contraindicated: oral clefts',hydroxyzine:'Contraindicated in early pregnancy',dronabinol:'Avoid: may harm the fetus',semaglutide:'Stop if used for weight or heart risk; 2 months before a planned pregnancy',orlistat:'Stop once pregnancy is recognised',bromocriptine:'Generally stop when diagnosed (prolactin uses)'}],
  ['Harm to the fetus is a stated concern',{valbenazine:'May cause fetal harm'}],
  ['Only if needed, or weigh benefit against risk',{biperiden:'Irish label: only if essential',trihexyphenidyl:'Only if clearly needed',cyproheptadine:'Only if clearly needed',physostigmine:'Anticholium: only if absolutely necessary','carbidopa-levodopa':'Weigh benefit and risk',dantrolene:'Capsules only if clearly needed; do not withhold IV treatment of malignant hyperthermia'}],
  ['One product is made for pregnancy nausea',{doxylamine:'With pyridoxine; the sleep product needs advice first'}],
  ['Data conflict on a possible small risk',{ondansetron:'First trimester: oral clefts, septal defects'}],
  ['No or too few human data; safety not established',{benztropine:'',diphenhydramine:'No harm in animals',promethazine:'Near delivery: newborn platelets',amantadine:'Fetal harm in animals',pramipexole:'Embryo loss in rats',rasagiline:'Lower pup survival in rats',ropinirole:'Birth defects in animals',safinamide:'Fetal abnormalities in animals',deutetrabenazine:'',tetrabenazine:'Stillbirths in rats',metformin:'No harm to development in animals'}]]}]});

special.cols.forEach(c=>{const seen={};c.cats=c.cats.map(([label,drugs])=>{Object.keys(drugs).forEach(id=>{if(!BY[id])err.push('special '+c.id+' unknown '+id);if(seen[id])err.push('special '+c.id+' twice '+id);seen[id]=1;});return{label,drugs};});ALL.forEach(id=>{if(!seen[id])err.push('special '+c.id+' missing '+id);});});

const LV={N:0,L:1,M:2,H:3},LN={N:'none or minimal',L:'low',M:'moderate',H:'high'},DL={anticholinergic:'anticholinergic burden',sedation:'sedation',cardiac:'heart and blood pressure effects',psych:'psychiatric effects',interact:'drug interactions'};
const K=(n,dim,most,right,wrong)=>{const id='se-case-'+String(n).padStart(2,'0'),pos=(n*3)%4,o=wrong.slice();o.splice(pos,0,right);const l=x=>LV[BY[x].profile[dim]];
  wrong.forEach(w=>{if((most?l(right)-l(w):l(w)-l(right))<2)err.push(id+' gap '+w);});
  return{id,pool:'part',topic:'Profiles: '+TP,kind:'case',stem:'Looking only at '+DL[dim]+' in the app\'s profiles, which of these four drugs is rated '+(most?'highest':'lowest')+'?',options:o.map(x=>({t:BY[x].name,drug:x})),answer:pos,
   why:'**'+BY[right].name+'** is rated '+LN[BY[right].profile[dim]]+' for '+DL[dim]+'.',whyNot:o.map(x=>x===right?'':'Rated '+LN[BY[x].profile[dim]]+'.'),cmp:dim,from:o};};
const plus=(q,t)=>{q.why+=' '+t;return q;};
const cases=draft({note:'A study question about drug profiles. It is not a treatment recommendation.',questions:[
 plus(K(1,'anticholinergic',1,'trihexyphenidyl',['amantadine','pramipexole','valbenazine']),'Heat intolerance and angle-closure glaucoma are listed.'),
 plus(K(2,'anticholinergic',0,'ondansetron',['benztropine','diphenhydramine','hydroxyzine']),'It can still constipate and prolong the QT interval.'),
 plus(K(3,'sedation',1,'doxylamine',['benztropine','amantadine','semaglutide']),'Sleepiness can carry into the next day.'),
 plus(K(4,'sedation',0,'physostigmine',['diphenhydramine','dantrolene','pramipexole']),'Its dangers are slow pulse, seizures and asystole.'),
 plus(K(5,'cardiac',1,'bromocriptine',['trihexyphenidyl','rasagiline','semaglutide']),'Valve disease and low blood pressure are listed.'),
 plus(K(6,'cardiac',0,'metformin',['ondansetron','hydroxyzine','amantadine']),'Its boxed warning is lactic acidosis.'),
 plus(K(7,'psych',1,'carbidopa-levodopa',['hydroxyzine','dantrolene','semaglutide']),'Hallucinations, delusions and impulse control problems are listed.'),
 plus(K(8,'psych',0,'orlistat',['tetrabenazine','dronabinol','pramipexole']),'It can still reduce the effect of psychiatric medicines.'),
 plus(K(9,'interact',1,'safinamide',['pramipexole','amantadine','metformin']),'Its contraindicated list includes many psychiatric drugs.'),
 plus(K(10,'interact',0,'semaglutide',['orlistat','tetrabenazine','rasagiline']),'Slower stomach emptying can still affect oral drugs.')]});

const mnemonics=draft({items:[
 {id:'se-mn-1',kind:'app',title:'VMAT2 inhibitors: what to watch',phrase:'Sad, Sleepy, Stiff, QT',letters:[['S','Sad mood and suicidal thoughts (boxed for Huntington disease)'],['S','Sleepiness: care with driving'],['S','Stiffness and slowness (parkinsonism); akathisia can occur too'],['Q','QT prolongation']],note:'Not the full list. Liver limits, CYP2D6 dose limits and MAOI and reserpine rules are on the drug pages.',from:VMAT},
 {id:'se-mn-2',kind:'app',title:'Physostigmine: three safeguards',phrase:'Trace, Trickle, Atropine',letters:[['T','Trace first: 12-lead ECG; do not give with tricyclic overdose or a wide QRS'],['T','Trickle it in: slowly, on a cardiac monitor'],['A','Atropine at the bedside']],note:'Not the full list. Contraindications include asthma and cardiovascular disease. Call for senior help and follow the hospital protocol or poison centre.',from:['physostigmine']},
 {id:'se-mn-3',kind:'app',title:'Dopamine agonists: four things to ask',phrase:'Bets, Naps, Visions, Falls',letters:[['B','Bets and other urges: gambling, sex, spending, eating'],['N','Naps without warning, including while driving'],['V','Visions and other psychotic symptoms'],['F','Falls in blood pressure on standing']],note:'Not the full list. Sudden stopping of pramipexole, ropinirole or bromocriptine can cause an NMS-like state or withdrawal symptoms.',from:['pramipexole','ropinirole','bromocriptine']},
 {id:'se-mn-4',kind:'app',title:'Safinamide: contraindicated groups',phrase:'Pain, Cough, Mood, Focus',letters:[['P','Pain drugs: pethidine and related opioids, methadone, tramadol, propoxyphene'],['C','Cough remedy dextromethorphan'],['M','Mood drugs: SNRIs, tricyclic, tetracyclic and trazodone-type antidepressants, St John\'s wort'],['F','Focus drugs: methylphenidate, amphetamine and derivatives']],note:'Not the full list. Other MAOIs including linezolid, cyclobenzaprine and severe liver impairment are contraindications too. SSRIs need caution.',from:['safinamide']},
 {id:'se-mn-5',kind:'app',title:'Metformin: three things to check',phrase:'Kidneys, Acid, B12',letters:[['K','Kidneys: eGFR before and during; not started at 30 to 45; contraindicated below 30'],['A','Acidosis (lactic) is the boxed warning'],['B','B12 deficiency: check every 2 to 3 years']],note:'Not the full list. Liver impairment, contrast studies and alcohol matter too.',from:['metformin']},
 {id:'se-mn-6',kind:'app',title:'Semaglutide: four stops and checks',phrase:'Neck, Pancreas, Theatre, Eyes',letters:[['N','Neck: not with medullary thyroid carcinoma or MEN 2, personal or family'],['P','Pancreas and gallbladder symptoms'],['T','Theatre: tell the anaesthetist, as the stomach empties slowly'],['E','Eyes: sudden painless vision loss (NAION) and retinopathy complications']],note:'Not the full list. Bowels, especially on clozapine, and pregnancy also matter.',from:['semaglutide']}]});
mnemonics.items.forEach(m=>{const caps=m.phrase.split(' ').filter(w=>/^[A-Z]/.test(w)),init=caps.length===1?caps[0]:caps.map(w=>w[0]).join('');if(init!==m.letters.map(l=>l[0]).join(''))err.push('letters '+m.id);m.letters.forEach(l=>{if(l[1][0]!==l[0])err.push('letter '+m.id+' '+l);});});
// no phrase may repeat one already in the app
require(path.join(root,'data','mnemonics.js'));
{const used=[];Object.keys(L.classes).filter(k=>k!==ID).map(k=>L.classes[k]).concat(Object.values(L.effects)).forEach(c=>((c.mnemonics||{}).items||[]).forEach(m=>used.push(m.phrase)));((window.PD_MNEM||{}).items||[]).filter(m=>!String(m.id).startsWith('se-')).forEach(m=>used.push(m.phrase));
 const low=used.map(p=>String(p).toLowerCase());mnemonics.items.forEach(m=>{if(low.includes(m.phrase.toLowerCase()))err.push('phrase taken '+m.phrase);});}

const ACHH=['benztropine','biperiden','trihexyphenidyl','cyproheptadine','diphenhydramine','doxylamine','promethazine'],TDL=['deutetrabenazine','valbenazine'],STOP=['trihexyphenidyl','amantadine','carbidopa-levodopa','phentermine-topiramate','pramipexole','rasagiline','ropinirole','safinamide','bromocriptine'];
const lesson=draft({rxActs:true,boxed,mustKnow,
 tags:[{label:'US boxed warning',drugs:BOX},{label:'Rated high for anticholinergic burden',drugs:ACHH},{label:'Labelled for tardive dyskinesia',drugs:TDL},{label:'VMAT2 inhibitor',drugs:VMAT},{label:'MAO-B inhibitor',drugs:MAOB},{label:'Do not stop suddenly or cut fast',drugs:STOP}],
 familyRule:'**Which drug belongs to which problem in the entries**: anticholinergics and diphenhydramine for dystonia, anticholinergics or amantadine for parkinsonism, VMAT2 inhibitors for tardive dyskinesia. Each brings its own harm: **anticholinergics** confuse, constipate and overheat; **antihistamines** sedate; **dopaminergic drugs** can cause psychosis and urges; **MAO-B inhibitors** bring serious interactions; **VMAT2 inhibitors** can depress mood. Dantrolene, antiemetics and weight drugs each need their own checks.',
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
mustKnow.concat(mnemonics.items,qs.filter(q=>!q.id.startsWith('se-'))).forEach(x=>{if(!x.id.startsWith('se-'))err.push('id '+x.id);});
JSON.stringify(lesson,(k,v)=>{if((k==='from'||k==='drugs')&&Array.isArray(v))v.forEach(i=>{if(!BY[i])err.push(k+' '+i);});if(k==='url'&&!/^https:/.test(v))err.push('url '+v);return v;});
if(/kaplan|sadock|stahl|—/i.test(JSON.stringify(lesson)))err.push('banned text');
// claims that depend on the entries
const same=(what,a,b)=>{if(a.slice().sort().join()!==b.slice().sort().join())err.push(what+': '+a.join());};
const grp=g=>ALL.filter(i=>BY[i].group===g),has=(i,f,re)=>re.test([].concat(BY[i][f]||[]).join(' ').replace(/\*/g,''));
const all=(ids,f,re,what)=>ids.forEach(i=>{if(!has(i,f,re))err.push(what+' '+i);});
const eff=(i,re)=>re.test(BY[i].effects.serious.concat(BY[i].effects.common).join(' ').replace(/\*/g,''));
const sp=(i,k,re)=>re.test(String(BY[i].special[k]||'').replace(/\*/g,''));
same('boxed',ALL.filter(i=>(BY[i].boxed||[]).length),BOX);
same('achol',grp('achol'),ACH);same('ah',grp('ah'),AH);same('da',grp('da'),DA);same('vmat2',grp('vmat2'),VMAT);same('nms',grp('nms'),NMS);same('nausea',grp('nausea'),NAU);same('wt',grp('wt'),WT);
if(ALL.length!==26||ACH.length!==4||AH.length!==5||DA.length!==7||VMAT.length!==3||NAU.length!==2||WT.length!==4||BOX.length!==7||boxed.none.length!==19)err.push('group counts');
all(VMAT,'boxed',/Huntington.*depression/i,'vmat box');
same('box with contraindication',VMAT.filter(i=>has(i,'boxed',/contraindicated/i)),['deutetrabenazine','tetrabenazine']);
same('anticholinergic high',ALL.filter(i=>BY[i].profile.anticholinergic==='H'),ACHH);
same('TD labelled',ALL.filter(i=>BY[i].indications.approved.some(t=>/tardive dyskinesia, adults/i.test(t))),TDL);
same('MAO-B',ALL.filter(i=>/MAO-B inhibitor/i.test(BY[i].mechanism.replace(/\*/g,''))),MAOB);
same('akathisia label',ALL.filter(i=>BY[i].indications.approved.some(t=>/akathisia/i.test(t))),['biperiden']);
same('do not stop',ALL.filter(i=>/do not stop (abruptly|or cut suddenly|suddenly)|avoid rapid dose reduction|on rapid (dose )?reduction|on rapid dose reduction|on reducing or stopping|abrupt withdrawal|dose reduction or (stopping|discontinuation)|rather than stop suddenly/i.test(JSON.stringify([BY[i].dose.notes,BY[i].effects.serious]).replace(/\*/g,'').replace(/Do not stop abruptly after misuse/,''))),STOP);
DA.forEach(i=>{const t=JSON.stringify([BY[i].effects,BY[i].monitoring]);if(!/hallucinat|psychosis/i.test(t))err.push('da psychosis '+i);if(!/impulse/i.test(t))err.push('da impulse '+i);if(!/asleep|sleep/i.test(t))err.push('da sleep '+i);if(!/orthostatic|standing|postural/i.test(t))err.push('da bp '+i);});
all(MAOB,'interactions',/dextromethorphan/i,'maob dxm');all(MAOB,'interactions',/tramadol/i,'maob tramadol');all(MAOB,'interactions',/methadone/i,'maob methadone');all(MAOB,'interactions',/pethidine/i,'maob pethidine');all(MAOB,'interactions',/Tyramine/,'tyramine');
all(['deutetrabenazine','tetrabenazine'],'interactions',/Contraindicated:.*MAOIs/,'vmat maoi');all(['deutetrabenazine','tetrabenazine'],'interactions',/reserpine.*20 days/,'reserpine');all(['deutetrabenazine','tetrabenazine'],'interactions',/valbenazine/,'two vmat');
same('liver contraindicated vmat',VMAT.filter(i=>sp(i,'hepatic',/^Contraindicated/)),['deutetrabenazine','tetrabenazine']);
same('pregnancy test',ALL.filter(i=>sp(i,'pregnancy',/test before starting/i)),['phentermine-topiramate']);
same('QT contraindication among antihistamines',AH.filter(i=>/Contraindicated with prolonged QT/i.test(BY[i].dose.notes.join(" ").replace(/\*/g,""))),['hydroxyzine']);
const VM2=['deutetrabenazine','tetrabenazine'];
all(['deutetrabenazine'],'interactions',/CYP2D6 inhibitors.*paroxetine.*fluoxetine.*36 mg/,'deu 2d6');all(['tetrabenazine'],'interactions',/CYP2D6 inhibitors.*fluoxetine.*paroxetine.*50 mg/,'tbz 2d6');all(VM2,'interactions',/Antipsychotics and other dopamine blockers.*parkinsonism, akathisia.*NMS/i,'vmat antipsychotic');
all(['valbenazine'],'interactions',/MAOIs:.?.? avoid/,'valbenazine maoi');
[/SNRIs/,/tetracyclic/,/trazodone/,/St John/,/cyclobenzaprine/].forEach(re=>all(['safinamide'],'interactions',re,'safinamide list '+re));
all(['rasagiline'],'interactions',/major psychotic disorder\W+should ordinarily not/i,'rasagiline psychosis');all(['safinamide'],'interactions',/Generally avoid safinamide in a major psychotic disorder/i,'safinamide psychosis');all(['carbidopa-levodopa'],'interactions',/Major psychotic disorder:\W*generally should not/i,'levodopa psychosis');all(['bromocriptine'],'interactions',/not recommended in severe psychotic/i,'bromocriptine psychosis');
if(!/narrow chamber angle/i.test(BY.biperiden.interactions.join(' '))||!/narrow-angle glaucoma/i.test(BY.trihexyphenidyl.summary))err.push('glaucoma contraindication');
if(!sp('benztropine','pediatric',/Contraindicated under 3 years/))err.push('benztropine under 3');
all(['semaglutide'],'boxed',/personal or family history of medullary thyroid carcinoma or MEN 2/i,'semaglutide mtc');
same('boxed antihistamine',AH.filter(i=>(BY[i].boxed||[]).length),['promethazine']);
same('older avoid',ALL.filter(i=>/Beers( Criteria)? 2023: avoid|Avoid \(AGS Beers/i.test(String(BY[i].special.elderly).replace(/\*/g,''))),Object.keys(special.cols.find(c=>c.id==='older').cats[0].drugs));
same('anticholinergic misuse',ACH.filter(i=>eff(i,/Misuse/)),['benztropine','trihexyphenidyl']);
all(['valbenazine'],'interactions',/Contraindicated with tetrabenazine or deutetrabenazine/,'valbenazine two vmat');all(['valbenazine'],'interactions',/Do not combine with reserpine/,'valbenazine reserpine');
same('use with caution kidney and liver',['doxylamine'].filter(i=>sp(i,'renal',/Use with caution/)&&sp(i,'hepatic',/Use with caution/)),['doxylamine']);
all(['hydroxyzine'],'interactions',/Contraindicated \(EU, UK\)/,'hydroxyzine eu');if(!/100 mg a day in adults/.test(BY.hydroxyzine.dose.max.replace(/\*/g,'')))err.push('hydroxyzine max');
if(!BY.bromocriptine.dose.notes.some(t=>/Taper rather than stop suddenly/.test(t.replace(/\*/g,''))))err.push('bromocriptine taper');
const old=L.classes[ID];if(old&&!process.argv.includes('--force')&&[old].concat(Object.values(old)).some(x=>x&&x.status==='reviewed'))err.push('reviewed content; use --force');
if(err.length){console.error(err.join('\n'));process.exit(1);}
// --keep (with --force): a correction Isay has approved keeps the status and review date already in data/learn.js
if(old&&process.argv.includes('--keep'))[[lesson,old]].concat(['monitoring','interactions','special','cases','mnemonics'].map(k=>[lesson[k],old[k]||{}])).forEach(([n,o])=>{if(o.status){n.status=o.status;n.reviewed=o.reviewed;}});
L.classes[ID]=lesson;
const f=path.join(root,'data/learn.js'),head=fs.readFileSync(f,'utf8').split('window.PD_LEARN')[0];
fs.writeFileSync(f,head+'window.PD_LEARN = '+JSON.stringify(L,null,1)+';\n');console.log('ok',ALL.length,'drugs,',qs.length,'questions');
