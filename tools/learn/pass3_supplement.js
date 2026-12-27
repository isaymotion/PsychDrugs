// Learn pass 3 content: Supplements, medical foods and herbs, a whole-class lesson (6 herbs, 3 other supplements,
// 3 in the medical food group: 12 products in groups herb, supp, mf).
// Run from PsychDrugs/:
//   node ../pd-dev/tools/learn/pass3_supplement.js [--live]            first run; --live writes a NEW lesson as reviewed today (Manila time), else draft
//   node ../pd-dev/tools/learn/pass3_supplement.js --force [--keep]    rewrite; --keep: keep the statuses and dates found, for corrections Isay approved
// Writes classes['supplement'] into data/learn.js. Every line comes from the reviewed entries named in `from`
//. Refuses to overwrite a lesson or part marked reviewed unless --force.
const fs=require('fs'),path=require('path');global.window={};const root=process.cwd();
['drugs','learn','library','library-more'].forEach(f=>require(path.join(root,'data',f+'.js')));
const D=window.PD,L=window.PD_LEARN,LIB=window.PD_LIB,ID='supplement',TP='Supplements, medical foods and herbs',BY={},err=[];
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
const HERB=['ginkgo','ginseng','kava','kratom','st-johns-wort','valerian'],SUPP=['hydroxytryptophan','huperzine-a','s-adenosylmethionine'],MF=['l-methylfolate','n-acetylcysteine','omega-3'];
const HTP=['hydroxytryptophan'],GKO=['ginkgo'],GSG=['ginseng'],HUP=['huperzine-a'],KAV=['kava'],KRA=['kratom'],LMF=['l-methylfolate'],NAC=['n-acetylcysteine'],O3=['omega-3'],SAM=['s-adenosylmethionine'],SJW=['st-johns-wort'],VAL=['valerian'];
const SERO=HTP.concat(SAM,SJW),MANIA=HTP.concat(GSG,LMF,SAM,SJW),LIVINJ=GSG.concat(HUP,KAV,KRA,VAL),SEDS=KAV.concat(KRA,VAL),RXTWIN=NAC.concat(O3),BLEEDM=GKO.concat(O3),BLEEDL=GSG.concat(NAC,SJW),HIGHI=KAV.concat(KRA,SJW);
const ALL12=HERB.concat(SUPP,MF);
const HELP='Call for senior help and follow the hospital protocol or poison centre advice.';
const boxed={sharedLabel:'No boxed warnings: these are not labelled drugs',shared:'The lines under \'Exceptions to remember\' are warnings, **not boxed warnings**. **None of the 12 entries lists a boxed warning**, because none of these has a US drug label in its supplement form. **No box does not mean no serious risk.** The warnings that matter most are below, not the full lists.',
 exceptions:[
  {drugs:KAV,text:'**Severe liver injury**, including liver failure, transplant and death.'},
  {drugs:KRA,text:'**Liver injury**, **dependence and withdrawal**, and seizures. **Breathing depression**, mostly with 7-OH products, high use or other depressants.'},
  {drugs:SJW,text:'**Treatment failure of other drugs** (transplant rejection, unplanned pregnancy, loss of HIV control, clots) and **serotonin syndrome**, mainly with serotonergic drugs.'},
  {drugs:HTP,text:'**Serotonin syndrome** with serotonergic drugs, especially MAOIs.'},
  {drugs:SAM,text:'**Mania or hypomania**, mainly in bipolar disorder.'},
  {drugs:GKO,text:'**Bleeding**, including in the brain, eye and gut (case reports and monograph); large trials did not show more major bleeding than placebo.'},
  {drugs:O3,text:'**Atrial fibrillation** or flutter, and **bleeding**.'},
  {drugs:HUP,text:'A **cholinesterase inhibitor**: do not add it to donepezil, rivastigmine or galantamine.'},
  {drugs:LMF,text:'**Can hide vitamin B12 deficiency**: blood counts improve while nerve damage continues.'},
  {drugs:GSG,text:'**Mania and psychosis** (case reports), including with phenelzine.'},
  {drugs:VAL,text:'**Adds to sedatives** and impairs driving.'},
  {drugs:NAC,text:'**Anaphylactoid reactions** with intravenous use; do not use the supplement after a previous allergic-type reaction (this does not mean withholding the antidote in overdose).'}],
 none:ALL12,sources:src(KAV.concat(KRA,SJW,HTP,SAM,GKO,O3,HUP,LMF,GSG,VAL,NAC))};

const M=(n,title,text,drugs,more)=>({id:'sp-mk-'+String(n).padStart(2,'0'),title,text,drugs,sources:src(drugs).concat(more||[])});
const mustKnow=[
 M(1,'What these products are','None of the 12 is an FDA-approved drug in supplement form. They are sold as {{dietary supplements}} or, for L-methylfolate, a {{medical food}}. Content and purity can {{vary}}. **Kratom** is {{not lawfully}} marketed as a supplement in the US. **Acetylcysteine** and **omega-3** also have {{prescription}} forms for other uses: paracetamol overdose; {{high triglycerides}}, and, for icosapent ethyl with a maximal statin, fewer cardiovascular events (adults with triglycerides of 150 mg/dL or more plus cardiovascular disease, or diabetes with 2 or more other risk factors).',ALL12),
 M(2,'St. John\'s wort lowers other drugs','It {{induces}} CYP3A4 and P-glycoprotein. **Contraindicated**: warfarin, {{ciclosporin}} and related drugs, HIV drugs, irinotecan, imatinib and other affected cancer drugs. Apixaban: avoid. Levels fall or may fall: clozapine, quetiapine, {{methadone}}, buprenorphine, some antiseizure drugs; benzodiazepines work less. Hormonal contraception may {{fail}}: advise against combining. If continued, use an {{intrauterine}} method, or add condoms to another hormonal method, during use and {{28 days}} after. Other advice differs: see the study guide.',SJW),
 M(3,'Serotonin syndrome','**St. John\'s wort**: do not combine with {{MAOIs}}, SSRIs, SNRIs, TCAs, buspirone, triptans, tramadol or dextromethorphan. **5-HTP**: {{avoid}} MAOIs; risk with SSRIs, SNRIs, {{clomipramine}}. **SAMe**: possible with serotonergic drugs, MAOIs included; monitor closely. **Kratom** also has {{serotonergic}} actions. **Ginseng, ginkgo, kava, valerian, huperzine A, L-methylfolate, NAC, omega-3**: no adequate data, so {{unknown}}. Serotonin syndrome is an emergency: call for senior help and follow the hospital protocol or poison centre advice.',SERO.concat(KRA,GSG,GKO,KAV,VAL,HUP,LMF,NAC,O3)),
 M(4,'Mania: ask about bipolar disorder','**SAMe**: mania, mainly in {{bipolar}} disorder; if used there at all, only with close supervision. **St. John\'s wort**: case reports of mania or worse {{psychosis}}. **Ginseng**: case reports of mania, including with {{phenelzine}}. **5-HTP**: mania reported when added to phenelzine. **L-methylfolate**: {{one}} trial patient withdrew with manic symptoms. Watch {{sleep}} and mood. New mania: call for senior help and follow the hospital protocol or poison centre advice.',MANIA),
 M(5,'Liver injury','**Kava**: liver injury, usually {{2-24 weeks}} after starting; liver {{failure}}, transplant and death are reported. **Kratom**: usually {{1-8 weeks}}, mainly {{cholestatic}}. **Valerian**: rare, usually 3-12 weeks, mostly {{mixed}} products. **Ginseng** (rare), **huperzine A**: reported. **St. John\'s wort**: unlikely from the herb. **5-HTP, ginkgo, L-methylfolate, SAMe**: no adequate data, so unknown. Jaundice, or on kava nausea or unusual tiredness: stop at once; do not restart kava after injury. {{Urgent}}: call for senior help and follow the hospital protocol or poison centre advice.',LIVINJ.concat(SJW,HTP,GKO,LMF,SAM)),
 M(6,'Bleeding, surgery and heart rhythm','**Ginkgo** and **omega-3** can cause {{bleeding}}; take care with anticoagulants and {{antiplatelets}}. Omega-3 also raises {{atrial fibrillation}} risk, more above {{1 g}} a day. Rated low for bleeding: **ginseng**, **NAC**, **St. John\'s wort**. **Surgery**: ginkgo, stop {{3 to 4 days}} before (EU monograph); St. John\'s wort, UK product advice is {{10 days}}; NAC, tell the {{surgeon}}; omega-3, ask about plans. Other bodies advise longer (the surgery section of the study guide shows both); tell the anaesthetist early.',BLEEDM.concat(BLEEDL)),
 M(7,'Kratom','{{Opioid}}-like and stimulant effects. Dependence, {{withdrawal}}, seizures and liver injury. {{Breathing}} depression, mostly with {{7-OH}} products, high use or other depressants. Overdose is an emergency: airway and breathing first, give {{naloxone}} (reversal may be partial), call for senior help and follow the hospital protocol or poison centre advice. Ask why it is taken. US, from 9 December 2026: concentrated 7-OH is temporarily {{Schedule I}}; leaf and mitragynine are not federally scheduled, and state laws differ.',KRA,[sx('kratom',/Federal Register page/)]),
 M(8,'What has some support','**St. John\'s wort**: CANMAT 2023 {{first-line}} for mild, second-line for moderate depression (guidelines differ: see the study guide); no data for maintenance or severe depression. **L-methylfolate**: {{add-on}} only, second line (mild to moderate). **SAMe**: weak, mixed evidence; {{third-line}} add-on (mild to moderate). **Omega-3**: {{EPA}}-rich add-on; guidelines {{disagree}} on its strength. **NAC**: best evidence in adult {{trichotillomania}} (one small trial); elsewhere weak, mixed or not supported.',SJW.concat(LMF,SAM,O3,NAC)),
 M(9,'What is not supported','**Kava** for {{generalised anxiety}} disorder. **Valerian** for chronic {{insomnia}} or anxiety disorders. **Ginkgo** to {{prevent}} dementia; NICE advises against {{herbal}} formulations for dementia. **Ginseng** for {{depression}}. **Huperzine A** for Alzheimer disease is not established, and it must not be added to {{donepezil}}, rivastigmine or galantamine.',KAV.concat(VAL,GKO,GSG,HUP),[sx('ginkgo',/NICE NG97/)]),
 M(10,'Sedating products','**Kava**, **valerian** and **kratom** add to sedation: with {{alcohol}}, {{benzodiazepines}} and other depressants, avoid. With kratom the danger is {{breathing}} depression. Kava and valerian impair {{driving}}. Before anaesthesia, tell the {{anaesthetist}}. Valerian after long use: do not stop {{abruptly}}.',SEDS)];

const mk=n=>'sp-mk-'+String(n).padStart(2,'0');
const questions=[
 Q('sp-q-01','pre','Legal status','Which of these is not lawfully marketed as a dietary supplement in the US?','Kratom',[['Kava kava','It is sold as a dietary supplement, despite FDA liver warnings.'],['Valerian','It is described as a herbal dietary supplement.'],['Ginseng','It is a root supplement, not an FDA-approved drug.']],'It is sold as a supplement but not lawfully marketed as one.',KRA.concat(KAV,VAL,GSG),{mk:mk(1)}),
 Q('sp-q-02','pre','Interactions','What does St. John\'s wort do to the levels of many other drugs?','Lowers them',[['Raises them','Levels rise again after it is stopped, not while it is taken.'],['Leaves them alone','Products with very little hyperforin showed no relevant interactions in one review, but content is often unknown.'],['Delays their peak','The entry describes enzyme induction, not delayed absorption.']],'It induces CYP3A4 and P-glycoprotein, among others.',SJW,{mk:mk(2)}),
 Q('sp-q-03','pre','Evidence','Which of these is supported for mild to moderate depression?','St. John\'s wort',[['Valerian','Its evidence is weak; it is not supported for insomnia or anxiety disorders.'],['Ginseng','It is not supported for depression.'],['Kava kava','It is not supported for generalised anxiety disorder.']],'WFSBP/CANMAT 2022 and CANMAT 2023.',SJW.concat(VAL,GSG,KAV),{mk:mk(8)}),
 Q('sp-q-04','pre','Trial dose units','The trial doses of which of these are counted in micrograms?','Huperzine A',[['Ginkgo biloba','Its studied extract is 240 mg a day.'],['Ginseng','The EU monograph gives the white root powder in milligrams, 600 to 2000 a day.'],['S-adenosyl-L-methionine','Oral trials usually aimed at 1,600 mg a day.']],'0.2 mg is 200 micrograms; a mix-up of units matters.',HUP.concat(GKO,GSG,SAM),{mk:mk(9)}),
 Q('sp-q-05','pre','Before starting','Before SAMe is used, what should be screened for?','Bipolar disorder',[['Seizure history','That is on the ginkgo monitoring list.'],['Shellfish allergy','That is a caution for omega-3.'],['Peptic ulcer history','That is on the acetylcysteine monitoring list.']],'SAMe can trigger mania.',SAM.concat(GKO,O3,NAC),{mk:mk(4)}),

 Q('sp-q-06','post','Prescription forms','Which pair also exists as prescription products for other uses?','NAC and omega-3',[['Kava and valerian','Both are herbal supplements; no prescription product is described.'],['Ginkgo and ginseng','Both are supplements; no prescription product is described.'],['SAMe and 5-HTP','Both are dietary supplements; no prescription product is described.']],'Acetylcysteine for paracetamol overdose; omega-3 products for high triglycerides, and icosapent ethyl also, with a maximal statin, to lower cardiovascular events in adults with triglycerides of 150 mg/dL or more plus cardiovascular disease, or diabetes with 2 or more other risk factors.',RXTWIN.concat(KAV,VAL,GKO,GSG,SAM,HTP),{mk:mk(1)}),
 Q('sp-q-07','post','Contraception','A woman on the combined pill wants to take St. John\'s wort. What does the entry advise?','Advise against combining',[['Take the two hours apart','Spacing does not undo enzyme induction; a 2-hour gap is the advice for oral antibiotics with acetylcysteine.'],['Add condoms only while taking it','If it is continued with a hormonal method, condoms are needed during use and for 28 days after.'],['Rely on an implant instead','Unplanned pregnancies are reported with implants too.']],'Hormonal contraceptives may fail. If it is continued, use an intrauterine method, or add condoms to another hormonal method during use and for 28 days after.',SJW.concat(NAC),{mk:mk(2),kind:'case'}),
 Q('sp-q-08','post','Serotonin syndrome','A man on an MAOI asks about supplements. Which carries a serotonin syndrome warning with MAOIs?','5-Hydroxytryptophan',[['Ginkgo biloba','Its entry has no adequate data on serotonin syndrome: unknown, not safe.'],['Omega-3 fatty acids','Its entry has no adequate data on serotonin syndrome: unknown, not safe.'],['Huperzine A','Its entry has no adequate data on serotonin syndrome: unknown, not safe.']],'MAOIs: avoid, because of serotonin syndrome. If it occurs it is an emergency: call for senior help and follow the hospital protocol or poison centre advice.',HTP.concat(GKO,O3,HUP),{mk:mk(3),kind:'case'}),
 Q('sp-q-09','post','Mania','Mania in people taking phenelzine is reported with which of these?','Ginseng',[['Ginkgo biloba','Its entry has no adequate data on mania: unknown, not ruled out.'],['Valerian','Its entry has no adequate data on mania: unknown, not ruled out.'],['Omega-3 fatty acids','Its entry has no adequate data on mania either way: unknown, not ruled out.']],'It is also reported with 5-HTP added to phenelzine.',GSG.concat(GKO,VAL,O3,HTP),{mk:mk(4)}),
 Q('sp-q-10','post','Liver timing','When does liver injury from kava usually appear?','2-24 weeks',[['1-8 weeks','That is the usual timing for kratom.'],['3-12 weeks','That is the usual timing for valerian.'],['1-2 years','No entry gives this timing.']],'Counted from starting.',KAV.concat(KRA,VAL),{mk:mk(5)}),
 Q('sp-q-11','post','Heart rhythm','Besides bleeding, which serious risk is raised by omega-3?','Atrial fibrillation',[['Eosinophilia-myalgia','That illness was tied to contaminated L-tryptophan; an impurity was also reported in some 5-HTP products.'],['QT prolongation','That is in case reports with kratom.'],['Slow heart rate','That is reported with huperzine A.']],'Higher above 1 g a day than at 1 g or less.',O3.concat(HTP,KRA,HUP),{mk:mk(6)}),
 Q('sp-q-12','post','Kratom overdose','A man who uses kratom is breathing very slowly. With airway support, what does the entry say to give?','Naloxone',[['Vitamin B6','That is the main treatment for ginkgo seed poisoning.'],['Acetylcysteine','That is the antidote for paracetamol overdose.'],['No drug at all','The entry says to give naloxone even though reversal may be partial.']],'Reversal may be partial. '+HELP,KRA.concat(GKO,NAC),{mk:mk(7),kind:'case'}),
 Q('sp-q-13','post','NAC evidence','Where is the best psychiatric evidence for N-acetylcysteine?','Trichotillomania',[['Cannabis use disorder','Not supported; adults showed no effect.'],['Bipolar depression','Not supported on balance.'],['Obsessive-compulsive disorder','The evidence is weak or mixed.']],'In adults, from one small trial; no clear benefit at ages 8 to 17.',NAC,{mk:mk(8)}),
 Q('sp-q-14','post','Combinations','Which of these should not have huperzine A added to it?','Donepezil',[['Warfarin','No adequate data with huperzine A: unknown, not safe.'],['Lithium','No adequate data with huperzine A: unknown, not safe.'],['Clozapine','No adequate data with huperzine A: unknown, not safe.']],'Same action: additive cholinergic effects are expected.',HUP,{mk:mk(9)}),
 Q('sp-q-15','post','Sedation','A man takes valerian at night. Which of these does the entry say to avoid with it?','Benzodiazepines',[['Levodopa','It may work less well with kava or SAMe.'],['Carbidopa','It raises 5-HTP levels.'],['Methotrexate','Check before combining it with L-methylfolate.']],'Added sedation, as with alcohol, opioids and barbiturates.',VAL.concat(KAV,SAM,HTP,LMF),{mk:mk(10),kind:'case'}),

 Q('sp-q-16','retest','Guideline line','How does CANMAT 2023 place L-methylfolate in major depression?','Second-line add-on',[['Third-line add-on','That is SAMe; omega-3 is also third line, for mild depression only.'],['First line by itself','That is St. John\'s wort, for mild episodes.'],['No guideline found','That is the case for 5-HTP.']],'With an antidepressant, mild to moderate; the effect is small.',LMF.concat(SAM,O3,SJW,HTP),{mk:mk(8)}),
 Q('sp-q-17','retest','Surgery','How long before surgery does the EU monograph stop ginkgo?','3 to 4 days',[['10 days','UK product advice for St. John\'s wort is 10 days.'],['28 days','28 days is how long condoms continue after St. John\'s wort.'],['2 hours','This is far too short; 2 hours is the antibiotic gap with acetylcysteine.']],'Because of bleeding. Other bodies advise longer (the surgery section of the study guide shows both); tell the anaesthetist early.',GKO.concat(SJW,NAC),{mk:mk(6)}),
 Q('sp-q-18','retest','US status','Under the US temporary order of December 2026, what is in Schedule I?','Concentrated 7-OH',[['All kratom leaf','Leaf is not federally scheduled; state laws differ.'],['Mitragynine itself','Mitragynine is not federally scheduled.'],['No kratom product','Concentrated 7-hydroxymitragynine products are covered.']],'Also mitragynine pseudoindoxyl, above the stated limits.',KRA,{mk:mk(7)}),
 Q('sp-q-19','retest','Liver pattern','How is liver injury from kratom mainly described?','Mainly cholestatic',[['Mainly hepatocellular','The entry describes a mainly cholestatic injury.'],['Mainly fatty liver','The entry describes a mainly cholestatic injury.'],['Mainly vascular','The entry describes a mainly cholestatic injury.']],'With jaundice; rare, but transplants are reported.',KRA,{mk:mk(5)}),
 Q('sp-q-20','retest','Studied dose','For the depression add-on, what daily amount of EPA does ISNPR 2019 describe?','1 to 2 g',[['4 to 6 g','4 g of product a day is the prescription triglyceride dose, not a psychiatric one.'],['0.1 to 0.2 g','This is below the at least 1 g of EPA that ISNPR names.'],['5 to 10 g','FDA considers up to 5 g a day of EPA plus DHA safe when used as directed; this goes past it.']],'Pure EPA, or EPA:DHA above 2:1, for at least 8 weeks.',O3,{mk:mk(8)}),
 Q('sp-q-21','retest','Stopping','About a week after St. John\'s wort is stopped, what happens to interacting drugs?','Their levels rise',[['Their levels fall more','Levels fall while the herb is inducing enzymes.'],['Their levels stay put','Induction wears off, so levels change.'],['Their half-lives shorten','Induction shortens exposure during use; it wears off after stopping.']],'Recheck doses and levels.',SJW,{mk:mk(2)}),
 Q('sp-q-22','retest','Dementia','What does the ginkgo entry say about preventing dementia?','Not supported',[['Weakly recommended','That is ginkgo as an add-on for negative symptoms of schizophrenia.'],['Accepted in the EU','The EU monograph accepts it in mild dementia, not for prevention.'],['Positive in two trials','The two large prevention trials were negative.']],'GEM and GuidAge were negative.',GKO,{mk:mk(9)}),
 Q('sp-q-23','retest','Pregnancy','Which of these is contraindicated in pregnancy by its EU monograph?','Ginkgo biloba',[['Ginseng','It is not recommended; safety is not established.'],['Valerian','It is not recommended; safety is not established.'],['Kava kava','Its entry says avoid; there is no EU monograph.']],'Bleeding and early labour are concerns.',GKO.concat(GSG,VAL,KAV),{mk:mk(6)})];

const AC=ids=>src(ids);
const receptors=[
 {target:'Acetylcholinesterase enzyme (inhibited)',effect:'More acetylcholine; nausea and sweating, and cholinergic poisoning in overdose',dim:null,note:'Huperzine A.',sources:AC(HUP)},
 {target:'Mu-opioid receptors (partial agonist)',effect:'Opioid-like effects, dependence and breathing depression',dim:null,note:'Mitragynine and 7-OH in kratom, which also has adrenergic and serotonergic actions.',sources:AC(KRA)},
 {target:'Serotonin synthesis (precursor supplied)',effect:'More serotonin in brain and body; serotonin syndrome risk with serotonergic drugs',dim:null,note:'5-HTP skips the rate-limiting step.',sources:AC(HTP)},
 {target:'Pregnane X receptor (switched on)',effect:'CYP3A4 and P-glycoprotein are induced, so many other drugs fall',dim:null,note:'Hyperforin in St. John\'s wort.',sources:AC(SJW)},
 {target:'Platelet aggregation (reduced)',effect:'Bleeding risk',dim:null,note:'Ginkgo extract; its overall mechanism is not established.',sources:AC(GKO)}];

const monitoring=draft({tracks:[
 {id:'ask',label:'Any supplement',title:'When a patient takes any supplement',steps:[
   {when:'Ask by name',what:'**Supplements, teas, drinks and shots**, at intake and before any new prescription; kratom and 7-OH by name'},
   {when:'Product',what:'**Brand, species or extract and amount**: content varies. Watch for mixtures'},
   {when:'Why',what:'**Ask why** it is taken, and look for the problem behind it, such as insomnia or anxiety'},
   {when:'Mood',what:'**Ask about mood and suicidal thoughts** when a product is taken for low mood'},
   {when:'Medicines',what:'**Full list**, including contraception, anticoagulants and antidepressants'},
   {when:'History',what:'**Bipolar disorder**, bleeding risk, liver disease, seizures, pregnancy or breastfeeding'},
   {when:'Surgery',what:'**Ask about planned operations** and tell the surgeon or anaesthetist what is taken'}],from:ALL12},
 {id:'sjw',label:'St. John\'s wort',title:'St. John\'s wort: before, during and stopping',head:['When','What to do'],steps:[
   {when:'Before',what:'**Check every medicine**, contraception included; never with a contraindicated drug or with serotonergic drugs. Bipolar disorder, schizophrenia, photosensitivity or phototherapy. Not recommended in pregnancy or under 18'},
   {when:'Starting',what:'Where an interacting drug that is not contraindicated is continued: **its levels or INR**'},
   {when:'During',what:'**Mood, suicide risk, switch to mania**; serotonin toxicity if another serotonergic drug was taken; photosensitivity'},
   {when:'New mania or serotonin syndrome',what:'An emergency: call for senior help and follow the hospital protocol or poison centre advice'},
   {when:'Before surgery',what:'Tell the anaesthetist early; UK product advice is to stop **10 days** ahead. Other bodies advise longer (the surgery section of the study guide shows both)'},
   {when:'Stopping',what:'Induction wears off in **about 1 week**: other drug levels **rise**. Recheck doses, levels or INR; with methadone or buprenorphine, watch for sedation and breathing depression'}],from:SJW},
 {id:'sero',label:'Serotonin',title:'The serotonergic three: St. John\'s wort, 5-HTP and SAMe',steps:[
   {when:'Before',what:'**Ask about all serotonergic medicines** and supplements; for SAMe and St. John\'s wort, bipolar disorder too'},
   {when:'During',what:'**Serotonin toxicity signs** (agitation or confusion, sweating, fast pulse, fever, clonus), especially after dose changes; mood switching'},
   {when:'5-HTP only',what:'Muscle pain with a high **eosinophil** count: stop and investigate'},
   {when:'Suspected toxicity',what:'An emergency: stop, call for senior help and follow the hospital protocol or poison centre advice'},
   {when:'New mania',what:'An emergency: call for senior help and follow the hospital protocol or poison centre advice'}],from:SERO},
 {id:'liver',label:'Liver',title:'Liver: kava, kratom and valerian',steps:[
   {when:'Ask',what:'**Kava drinks and supplements**, and whether they also contain **kratom**; alcohol and other liver-toxic drugs'},
   {when:'Liver disease',what:'Kava: **do not use**. Kratom: **avoid**'},
   {when:'During',what:'**Liver tests** and symptoms for kava and kratom; with valerian, test if symptoms appear'},
   {when:'Jaundice, nausea or unusual tiredness on kava',what:'**Stop at once** and do not restart after liver injury'},
   {when:'Also',what:'**Ginseng** (rare, with imatinib and other CYP3A4 drugs) and **huperzine A**: liver injury reported; test if symptoms appear'},
   {when:'Suspected liver injury',what:'Stop the product; call for senior help and follow the hospital protocol or poison centre advice'}],from:KAV.concat(KRA,VAL,GSG,HUP)},
 {id:'bleed',label:'Bleeding',title:'Ginkgo and omega-3: bleeding and rhythm',steps:[
   {when:'Before',what:'**Anticoagulants, antiplatelets, NSAIDs**, bleeding risk and planned surgery; fish or shellfish allergy (omega-3); seizure history (ginkgo)'},
   {when:'Omega-3 heart check',what:'**Palpitations and past atrial fibrillation**, before and during'},
   {when:'With warfarin',what:'**Watch INR** with omega-3; monitor when ginkgo is started, changed or stopped'},
   {when:'Surgery',what:'Ginkgo: stop **3 to 4 days** before (EU monograph). Ask about surgery plans with omega-3. Other bodies advise longer (the surgery section of the study guide shows both); tell the anaesthetist early'},
   {when:'Higher omega-3 doses',what:'LDL cholesterol, liver enzymes, fasting glucose, haemoglobin (ISNPR)'},
   {when:'Major bleeding',what:'An emergency: call for senior help and follow the hospital protocol or poison centre advice'},
   {when:'Ginkgo seeds',what:'**Raw or roasted seeds are toxic** (vomiting, convulsions): seek urgent care; vitamin B6 is the main treatment. An emergency: call for senior help and follow the hospital protocol or poison centre advice'}],from:BLEEDM},
 {id:'kratom',label:'Kratom',title:'Kratom: use, withdrawal and pregnancy',steps:[
   {when:'Ask',what:'**Pattern of use**, 7-OH products, opioid and other substance use, **why** it is taken'},
   {when:'Assess',what:'Withdrawal and use disorder; liver tests and jaundice; breathing, sedation, seizures'},
   {when:'Withdrawal',what:'**No approved treatment.** Starts about 12-24 hours after last use and lasts about a week. Reported approaches include gradual taper and comfort care; for dependence, buprenorphine rests on case reports and surveys. No guideline or controlled trial. Call for senior help and follow the hospital protocol or poison centre advice'},
   {when:'Pregnancy',what:'**Avoid**: newborn withdrawal is reported. Ask; routine drug screens may miss it'},
   {when:'Philippines',what:'Not on the Dangerous Drugs Board list of 20 July 2026, which **does not mean it is legal or safe**'},
   {when:'Overdose',what:'Airway and breathing first; naloxone, with partial reversal possible. An emergency: call for senior help and follow the hospital protocol or poison centre advice'}],from:KRA},
 {id:'chol',label:'Huperzine A',title:'Huperzine A: a cholinesterase inhibitor',steps:[
   {when:'Ask',what:'**Memory supplements**, before starting any cholinesterase inhibitor'},
   {when:'Do not combine',what:'**Donepezil, rivastigmine, galantamine**'},
   {when:'Heart',what:'**Pulse, blood pressure and ECG** if heart disease, fainting or rate-slowing drugs'},
   {when:'During',what:'Nausea, weight, appetite; record the brand, as contents vary'},
   {when:'Before surgery',what:'Tell the anaesthetist: it adds to succinylcholine'},
   {when:'Cholinergic poisoning',what:'Tremor, drooling, tearing, excess airway secretions, incontinence. An emergency: stop it, give supportive care, watch breathing and pulse, call for senior help and follow the hospital protocol or poison centre advice'},
   {when:'Cautions',what:'Heart block, fainting, peptic ulcer or NSAID use, asthma or COPD, seizures, urinary obstruction'}],from:HUP},
 {id:'mf',label:'Folate and NAC',title:'L-methylfolate and N-acetylcysteine',steps:[
   {when:'L-methylfolate, before',what:'**Vitamin B12** status, before and during use: L-methylfolate can hide deficiency while nerve damage continues. Bipolar history'},
   {when:'L-methylfolate, during',what:'Mood switching (new mania is an emergency: call for senior help and follow the hospital protocol or poison centre advice); **seizure control and antiseizure drug levels**; stop if no benefit'},
   {when:'NAC, before',what:'**Previous allergic-type reaction to acetylcysteine: do not use the supplement.** This is not a reason to withhold the antidote in paracetamol overdose: discuss with a poison centre. Asthma, peptic ulcer history, bleeding risk'},
   {when:'NAC, during',what:'Stomach effects; carbamazepine level and blood pressure where those drugs are used; stop if no benefit after an agreed trial'},
   {when:'Reaction during the infusion',what:'Anaphylactoid reactions, mostly early; extra care in asthma. In paracetamol overdose, discuss with a poison centre rather than withholding the antidote. An emergency: call for senior help and follow the hospital protocol or poison centre advice'},
   {when:'Paracetamol overdose',what:'**Never treat it with supplement capsules**; an emergency: call for senior help and follow the hospital protocol or poison centre advice'}],from:LMF.concat(NAC)}],
 questions:[
 Q('sp-mon-1','part','Monitoring','Which test does the entry ask for before and during L-methylfolate?','Vitamin B12',[['Serum lithium'],['Platelet count'],['Thyroid tests']],'Folate can hide B12 deficiency while nerve damage continues.',LMF),
 Q('sp-mon-2','part','Monitoring','A woman on warfarin starts ginseng. What is checked?','INR',[['QT interval'],['Sodium level'],['Neutrophils']],'Study results differ.',GSG,{kind:'case'}),
 Q('sp-mon-3','part','Monitoring','On 5-HTP, muscle pain appears. Which finding means stop and investigate?','High eosinophils',[['Low platelets'],['Low neutrophils'],['High triglycerides']],'Eosinophilia-myalgia syndrome is the concern.',HTP),
 Q('sp-mon-4','part','Monitoring','When does kratom withdrawal start after the last use?','12 to 24 hours',[['1 to 2 hours'],['4 to 5 days'],['2 to 3 weeks']],'It lasts about a week.',KRA),
 Q('sp-mon-5','part','Monitoring','Before anaesthesia, huperzine A adds to the effect of which drug?','Succinylcholine',[['Propofol'],['Lidocaine'],['Fentanyl']],'Tell the anaesthetist.',HUP),
 Q('sp-mon-6','part','Monitoring','Valerian has been used for a long time. What does the entry warn about?','Withdrawal if abrupt',[['Enzyme rebound'],['Serotonin syndrome'],['Bleeding risk']],'Anxiety, irritability, insomnia and heart symptoms are reported.',VAL)]});

const interactions=draft({lead:'The pairs worth knowing by heart. Each entry lists more. A pair left out is not thereby safe.',pairs:[
 {a:'St. John\'s wort',b:'SSRIs, SNRIs, TCAs, MAOIs, buspirone, triptans, tramadol or dextromethorphan',text:'**Serotonin syndrome**: do not combine.',dir:'no',from:SJW},
 {a:'St. John\'s wort',b:'warfarin, ciclosporin, tacrolimus, sirolimus, everolimus, HIV protease and reverse transcriptase inhibitors, irinotecan, imatinib and other affected cancer drugs',text:'**Contraindicated**: they work less well (clots, rejection, loss of HIV control).',dir:'no',from:SJW},
 {a:'St. John\'s wort',b:'hormonal contraceptives, implants included',text:'May **fail**: advise against combining. If continued, use an intrauterine method, or add condoms to another hormonal method during use and for 28 days after. Other advice differs: see the study guide.',dir:'down',from:SJW},
 {a:'St. John\'s wort',b:'clozapine',text:'Strong inducer: the label says **not recommended**.',dir:'down',from:SJW},
 {a:'St. John\'s wort',b:'quetiapine',text:'**Much lower levels.** The label allows dose increases with a potent inducer used for more than 7-14 days, reversed after stopping; avoiding St. John\'s wort is simpler.',dir:'down',from:SJW},
 {a:'St. John\'s wort',b:'methadone or buprenorphine',text:'Levels **fall**, with **withdrawal**; sedation and breathing depression may follow when it is stopped.',dir:'down',from:SJW},
 {a:'St. John\'s wort',b:'carbamazepine, phenytoin, phenobarbital or valproate',text:'Levels may **fall**: seizure risk.',dir:'down',from:SJW},
 {a:'St. John\'s wort',b:'apixaban or rivaroxaban',text:'Apixaban label says **avoid** (stroke risk); rivaroxaban levels may also fall.',dir:'no',from:SJW},
 {a:'St. John\'s wort',b:'alprazolam, diazepam or midazolam',text:'**Less effect**.',dir:'down',from:SJW},
 {a:'5-Hydroxytryptophan',b:'MAOIs',text:'**Avoid**: serotonin syndrome; mania reported with phenelzine.',dir:'no',from:HTP},
 {a:'5-Hydroxytryptophan',b:'SSRIs, SNRIs, clomipramine or other serotonergic drugs',text:'**Serotonin syndrome** risk; may add to their effect.',dir:'risk',from:HTP},
 {a:'S-adenosyl-L-methionine',b:'serotonergic drugs, including MAOIs, SSRIs, clomipramine, linezolid and tramadol',text:'Possible **serotonin syndrome**: monitor closely.',dir:'risk',from:SAM},
 {a:'S-adenosyl-L-methionine',b:'levodopa',text:'SAMe may **reduce its effect**.',dir:'down',from:SAM},
 {a:'Ginseng',b:'phenelzine and other MAOIs',text:'Mania, insomnia, headache and tremor reported: **avoid**.',dir:'no',from:GSG},
 {a:'Ginseng',b:'warfarin',text:'Results differ; INR fell in a case and with American ginseng in volunteers. **Check INR**.',dir:'risk',from:GSG},
 {a:'Ginkgo biloba',b:'warfarin and other anticoagulants, antiplatelets or NSAIDs',text:'**Bleeding**: monitor when ginkgo is started, changed or stopped.',dir:'risk',from:GKO},
 {a:'Ginkgo biloba',b:'efavirenz',text:'Lowers its levels, with a case of HIV treatment failure: **do not combine**.',dir:'no',from:GKO},
 {a:'Kava kava',b:'alcohol, benzodiazepines, barbiturates or other sedatives',text:'Added sedation: **avoid**. Alcohol may also add to liver risk.',dir:'no',from:KAV},
 {a:'Kava kava',b:'levodopa',text:'Levodopa may **work less well**.',dir:'down',from:KAV},
 {a:'Kratom',b:'opioids, benzodiazepines, alcohol or other depressants',text:'**Breathing depression**: avoid.',dir:'no',from:KRA},
 {a:'Valerian',b:'alcohol, benzodiazepines, barbiturates, opioids or propofol',text:'Added sedation: **avoid**.',dir:'no',from:VAL},
 {a:'Omega-3 fatty acids',b:'warfarin, anticoagulants or antiplatelets, aspirin included',text:'**More bleeding**; watch INR with warfarin.',dir:'risk',from:O3},
 {a:'Huperzine A',b:'donepezil, rivastigmine or galantamine',text:'Same action, additive cholinergic effects expected: **do not combine**.',dir:'no',from:HUP},
 {a:'L-methylfolate',b:'carbamazepine, valproate, phenytoin, fosphenytoin, phenobarbital or primidone',text:'These can lower folate, and folate may **lower their levels**. Watch seizure control. Drugs.com also lists lamotrigine.',dir:'down',from:LMF},
 {a:'L-methylfolate',b:'raltitrexed or capecitabine',text:'Raltitrexed: **avoid** (methylfolate may weaken it). Capecitabine: listed as interacting; ask the oncologist first.',dir:'no',from:LMF},
 {a:'N-acetylcysteine',b:'nitroglycerin',text:'**Significant hypotension** and headache: monitor.',dir:'risk',from:NAC},
 {a:'N-acetylcysteine',b:'carbamazepine',text:'Levels may **fall** below the therapeutic range: check levels.',dir:'down',from:NAC},
 {a:'5-Hydroxytryptophan',b:'carbidopa',text:'Raises 5-HTP levels about **tenfold**; Drugs.com says generally avoid.',dir:'up',from:HTP},
 {a:'Huperzine A',b:'beta-blockers and other drugs that slow the heart',text:'**Extra slowing** of the heart is a concern.',dir:'risk',from:HUP},
 {a:'St. John\'s wort',b:'clopidogrel',text:'**Stronger effect**, more bleeding.',dir:'up',from:SJW},
 {a:'St. John\'s wort',b:'digoxin',text:'**Lower levels**.',dir:'down',from:SJW},
 {a:'St. John\'s wort',b:'lithium',text:'Lowers or may lower it, as **listed by a UK label**.',dir:'down',from:SJW},
 {a:'St. John\'s wort',b:'aripiprazole or amitriptyline',text:'**Lowers or may lower** them.',dir:'down',from:SJW},
 {a:'Kratom',b:'midazolam',text:'CYP3A inhibitor: **raised midazolam levels** in a study.',dir:'up',from:KRA},
 {a:'Kratom',b:'other benzodiazepines, methadone, quetiapine or trazodone',text:'CYP3A inhibitor: **watch** these.',dir:'risk',from:KRA},
 {a:'Kratom',b:'QT-prolonging or seizure-threshold-lowering drugs',text:'**Extra caution**, as both problems are reported with kratom.',dir:'risk',from:KRA},
 {a:'Kava kava',b:'liver-toxic drugs',text:'**Avoid** the combination.',dir:'no',from:KAV},
 {a:'Kava kava',b:'anaesthetics',text:'Effect may **increase**; tell the anaesthetist.',dir:'up',from:KAV},
 {a:'Kava kava',b:'ropinirole',text:'**Higher levels**.',dir:'up',from:KAV},
 {a:'Kava kava',b:'antipsychotics and other dopamine drugs',text:'**Caution**.',dir:'risk',from:KAV},
 {a:'Ginkgo biloba',b:'dabigatran',text:'May **raise exposure** (P-glycoprotein).',dir:'up',from:GKO},
 {a:'Ginkgo biloba',b:'nifedipine',text:'Peak levels may **rise**, up to double in some people.',dir:'up',from:GKO},
 {a:'Ginkgo biloba',b:'drugs that lower the seizure threshold (some antipsychotics)',text:'**Caution**.',dir:'risk',from:GKO},
 {a:'Ginseng',b:'insulin and glucose-lowering drugs',text:'Possible **extra lowering of glucose**.',dir:'risk',from:GSG},
 {a:'Ginseng',b:'CYP3A4 drugs such as imatinib, raltegravir or atorvastatin',text:'Ginseng can **inhibit CYP3A4**; liver injury reported with imatinib and raltegravir, possible with atorvastatin.',dir:'risk',from:GSG},
 {a:'L-methylfolate',b:'methotrexate (a folate antagonist), pyrimethamine, trimethoprim or triamterene',text:'**Check before combining**.',dir:'risk',from:LMF}],
 questions:[
 Q('sp-int-1','part','Interactions','What does carbidopa do to 5-HTP levels?','About tenfold higher',[['About tenfold lower'],['About half as high'],['No change at all']],'Drugs.com says generally avoid.',HTP),
 Q('sp-int-2','part','Interactions','A serotonin syndrome case with SAMe followed a dose increase of which drug?','Clomipramine',[['Levodopa'],['Phenelzine'],['Trazodone']],'One case is reported, in a 71-year-old.',SAM,{kind:'case'}),
 Q('sp-int-3','part','Interactions','A man on carbamazepine takes N-acetylcysteine. What can happen to the carbamazepine level?','It may fall',[['It may rise'],['It stays put'],['It doubles']],'It may drop below the therapeutic range: check levels.',NAC,{kind:'case'}),
 Q('sp-int-4','part','Interactions','Which drug\'s levels may rise when ginkgo is added, up to double in some people?','Nifedipine',[['Efavirenz'],['Omeprazole'],['Lithium']],'Peak levels of nifedipine.',GKO),
 Q('sp-int-5','part','Interactions','Kratom raised the levels of which drug in a study?','Midazolam',[['Digoxin'],['Lithium'],['Warfarin']],'A CYP3A effect: watch other benzodiazepines, methadone, quetiapine and trazodone too.',KRA),
 Q('sp-int-6','part','Interactions','Which of these drugs may work less well with kava?','Levodopa',[['Warfarin'],['Digoxin'],['Lithium']],'Ropinirole levels, in contrast, rise.',KAV)]});

const U='Too few data: unknown, not safe';
const special=draft({cols:[
 {id:'kidney',label:'Kidney',shared:'No adequate data means unknown, not safe. Read the entry.',cats:[
  ['Too few data; kidney injury reported',{kratom:''}],
  [U,{'hydroxytryptophan':'',ginkgo:'',ginseng:'','huperzine-a':'',kava:'','l-methylfolate':'','n-acetylcysteine':'No adequate data for psychiatric dosing','omega-3':'Not studied with the prescription products','s-adenosylmethionine':'','st-johns-wort':'',valerian:''}]]},
 {id:'liver',label:'Liver',shared:'No adequate data means unknown, not safe. A product in a lower row is not thereby safe for the liver.',cats:[
  ['Do not use, or avoid',{kava:'Do not use with liver disease or other liver risk',kratom:'Avoid: liver injury reported'}],
  ['Monitoring or slower clearance stated',{'omega-3':'Prescription labels: monitor ALT and AST','n-acetylcysteine':'Half-life about 80% longer in severe liver damage; no psychiatric dosing data'}],
  [U,{'hydroxytryptophan':'',ginkgo:'',ginseng:'Rare liver injury reported','huperzine-a':'Liver injury has been reported','l-methylfolate':'','s-adenosylmethionine':'Studied in liver disease; no psychiatric dosing data','st-johns-wort':'Injury from the herb itself is unlikely',valerian:'Rare liver injury'}]]},
 {id:'older',label:'Older adults',shared:'The rows group what each entry says about age. A product in a lower row is not thereby safe.',cats:[
  ['Avoid in one condition',{kava:'No adequate data; sedation; avoid in Parkinson disease'}],
  ['Checks or caution stated',{ginkgo:'The usual studied group; watch for bleeding and interactions',ginseng:'Check diabetes and anticoagulant medicines','huperzine-a':'Check pulse, falls, fainting and other medicines','l-methylfolate':'No adequate data; check B12 before high-dose folate','st-johns-wort':'Review all other medicines',valerian:'No adequate data; watch sedation and falls'}],
  ['No overall safety difference seen',{'omega-3':'Seen with the prescription products'}],
  [U,{'hydroxytryptophan':'',kratom:'','n-acetylcysteine':'','s-adenosylmethionine':'A serotonin syndrome case involved a 71-year-old on clomipramine'}]]},
 {id:'children',label:'Under 18',shared:'A study in children is not approval, and no adequate data means unknown.',cats:[
  ['Do not use or not recommended',{ginkgo:'Not for use under 18',ginseng:'Not recommended under 18',kava:'Not recommended',kratom:'Do not use','st-johns-wort':'Not recommended under 18',valerian:'Not recommended under 12; that is no approval for older children'}],
  ['Little or conflicting benefit data',{'n-acetylcysteine':'No clear benefit in childhood trichotillomania; youth cannabis results conflict; safety is not settled by this: read the entry'}],
  ['Not established or too few data',{'omega-3':'Prescription products not established; too little evidence for depression','hydroxytryptophan':'Safety not established; agitation in 20% in one group of at-risk children','huperzine-a':'','l-methylfolate':'','s-adenosylmethionine':''}]]},
 {id:'pregnancy',label:'Pregnancy',shared:'Read the full entry before drawing any conclusion. The rows group what each one says.',cats:[
  ['Contraindicated',{ginkgo:'EU monograph: bleeding and early labour'}],
  ['Avoid',{kava:'May raise uterine tone',kratom:'Newborn withdrawal reported','huperzine-a':'No adequate data; avoid unsupervised use'}],
  ['Not recommended',{ginseng:'One constituent caused birth defects in animals','st-johns-wort':'Animal reproductive toxicity',valerian:'Safety not established'}],
  ['Caution, or only if needed',{'n-acetylcysteine':'US injection: only if clearly needed; UK oral: preferably avoid. Do not withhold the antidote on this basis','omega-3':'Insufficient data with prescription products; caution in perinatal depression'}],
  [U,{'hydroxytryptophan':'','l-methylfolate':'Ask the prescriber; dose needs differ in pregnancy','s-adenosylmethionine':'Safety not established for mood use'}]]},
 {id:'lactation',label:'Breastfeeding',shared:'Read the full entry before drawing any conclusion. The rows group what each one says.',cats:[
  ['Avoid',{kava:'Harmful constituents may pass into milk',kratom:'Infant withdrawal is a concern'}],
  ['Not recommended',{ginkgo:'Passage into milk unknown',ginseng:'Safety unknown','st-johns-wort':'Colic, drowsiness and lethargy reported in infants',valerian:'No data; laboratory toxicity concern'}],
  ['Normal in milk; higher doses: limited, mixed data',{'omega-3':'LactMed cites 250 to 375 mg a day of DHA plus EPA as usual advice for nursing mothers; infant data above this are limited and mixed'}],
  [U,{'hydroxytryptophan':'','huperzine-a':'','l-methylfolate':'','n-acetylcysteine':'Unknown whether it passes into milk; US injection label suggests nursing may resume 30 hours after a dose','s-adenosylmethionine':''}]]}]});

special.cols.forEach(c=>{const seen={};c.cats=c.cats.map(([label,drugs])=>{Object.keys(drugs).forEach(id=>{if(!BY[id])err.push('special '+c.id+' unknown '+id);if(seen[id])err.push('special '+c.id+' twice '+id);seen[id]=1;});return{label,drugs};});ALL.forEach(id=>{if(!seen[id])err.push('special '+c.id+' missing '+id);});});

const LV={N:0,L:1,M:2,H:3},LN={N:'none or minimal',L:'low',M:'moderate',H:'high'},DL={serotonin:'serotonin risk',interact:'drug interactions',liver:'liver risk',bleed:'bleeding risk',sedation:'sedation'};
// why-not line for a wrong option rated none or low in a "highest" case: a low level is never shown as safe
const NODATA='Rated none or minimal, but its entry has no adequate data: unknown, not safe.',NOREP='Rated none or minimal; its entry does not report on this, so it is not proof of safety.',LOWND='Rated low, but its entry has no adequate data: unknown, not safe.',LOWI='Rated low; low is not none.';
const WN={serotonin:{ginkgo:NODATA,valerian:NODATA,kava:NODATA,'omega-3':NODATA,ginseng:LOWND,kratom:'Rated low, but its entry notes serotonergic actions: low is not safe.'},
 liver:{'l-methylfolate':NODATA,ginkgo:NODATA,'omega-3':NOREP,'st-johns-wort':'Rated none or minimal. Injury from the herb itself is unlikely.',ginseng:'Rated low: rare liver injury is reported. Low is not safe.','huperzine-a':'Rated low, but liver injury has been reported.'},
 bleed:{valerian:NODATA,'huperzine-a':NODATA,'s-adenosylmethionine':NODATA,'l-methylfolate':NODATA,hydroxytryptophan:NODATA,kratom:NOREP},
 sedation:{ginseng:NODATA,'s-adenosylmethionine':NODATA,'n-acetylcysteine':NODATA},
 interact:{'l-methylfolate':LOWI,valerian:LOWI,'omega-3':LOWI}};
const K=(n,dim,most,right,wrong)=>{const id='sp-case-'+String(n).padStart(2,'0'),pos=(n*3)%4,o=wrong.slice();o.splice(pos,0,right);const l=x=>LV[BY[x].profile[dim]];
  wrong.forEach(w=>{if((most?l(right)-l(w):l(w)-l(right))<2)err.push(id+' gap '+w);});
  const wn=x=>{if(l(x)>1)return'Rated '+LN[BY[x].profile[dim]]+'.';if(!WN[dim][x])err.push(id+' why-not '+x);return WN[dim][x];};
  return{id,pool:'part',topic:'Profiles: '+TP,kind:'case',stem:'Looking only at '+DL[dim]+' in the app\'s profiles, which of these four products is rated '+(most?'highest':'lowest')+'?',options:o.map(x=>({t:BY[x].name,drug:x})),answer:pos,
   why:'**'+BY[right].name+'** '+(right==='omega-3'?'are':'is')+' rated '+LN[BY[right].profile[dim]]+' for '+DL[dim]+'.',whyNot:o.map(x=>x===right?'':wn(x)),cmp:dim,from:o};};
const plus=(q,t)=>{q.why+=' '+t;return q;};
const cases=draft({note:'A study question about product profiles. It is not a treatment recommendation. A low rating is not the same as safe: it can mean that little is known.',questions:[
 plus(K(1,'serotonin',1,'hydroxytryptophan',['ginkgo','valerian','ginseng']),'It is a direct precursor of serotonin.'),
 plus(K(2,'liver',1,'kava',['ginseng','omega-3','st-johns-wort']),'Liver failure, transplant and death are reported.'),
 plus(K(3,'bleed',1,'ginkgo',['valerian','huperzine-a','kratom']),'Ask about anticoagulants and surgery.'),
 plus(K(4,'sedation',1,'valerian',['ginseng','s-adenosylmethionine','n-acetylcysteine']),'Care with driving, and avoid other sedatives.'),
 plus(K(5,'interact',1,'st-johns-wort',['l-methylfolate','valerian','omega-3']),'It induces enzymes that clear many drugs.'),
 plus(K(6,'interact',0,'valerian',['kava','kratom','st-johns-wort']),'Low is not none: it adds to sedatives.'),
 plus(K(7,'liver',1,'kratom',['l-methylfolate','huperzine-a','ginkgo']),'The injury is mainly cholestatic.'),
 plus(K(8,'interact',0,'n-acetylcysteine',['kava','kratom','st-johns-wort']),'Low is not none: it has interactions with nitroglycerin and carbamazepine.'),
 plus(K(9,'liver',0,'st-johns-wort',['valerian','kava','kratom']),'Injury from the herb itself is unlikely. That says nothing about its interactions, and there are no adequate data in hepatic impairment.'),
 plus(K(10,'bleed',1,'omega-3',['s-adenosylmethionine','l-methylfolate','hydroxytryptophan']),'Icosapent ethyl showed more bleeding than placebo.'),
 plus(K(11,'sedation',0,'omega-3',['kava','kratom','valerian']),'Its entry identifies no concern.'),
 plus(K(12,'serotonin',1,'st-johns-wort',['kava','omega-3','kratom']),'Do not combine it with serotonergic drugs.')]});

const mnemonics=draft({items:[
 {id:'sp-mn-1',kind:'app',title:'St. John\'s wort: what stops working',phrase:'Pills Go Weak',letters:[['P','Pill and other hormonal contraceptives may fail: advise against combining'],['G','Grafts: ciclosporin, tacrolimus, sirolimus and everolimus are contraindicated'],['W','Warfarin and other coumarins: contraindicated']],note:'Not the full list. HIV drugs and some cancer drugs are also contraindicated, and psychiatric drugs and many more are affected.',from:SJW},
 {id:'sp-mn-2',kind:'app',title:'Serotonergic supplements',phrase:'Serotonin From Shelves',letters:[['S','St. John\'s wort: do not combine with serotonergic drugs'],['F','Five-hydroxytryptophan: avoid MAOIs; risk with other serotonergic drugs'],['S','SAMe: possible serotonin syndrome with serotonergic drugs; monitor closely']],note:'Not the only source of risk: kratom also has serotonergic actions, and no adequate data means unknown. Serotonin syndrome is an emergency: call for senior help and follow the hospital protocol or poison centre.',from:SERO},
 {id:'sp-mn-3',kind:'app',title:'Kratom dangers',phrase:'Do Stop, Look, Breathe',letters:[['D','Dependence and withdrawal'],['S','Seizures'],['L','Liver injury, mainly cholestatic'],['B','Breathing depression, mostly with 7-OH products, high use or other depressants; overdose is an emergency: airway and breathing first, naloxone (reversal may be partial), call for senior help and follow the hospital protocol or poison centre advice']],note:'Not the full list: QT prolongation and cardiac arrest are also reported.',from:KRA},
 {id:'sp-mn-4',kind:'app',title:'Before omega-3',phrase:'Fish Affect Blood',letters:[['F','Fibrillation (atrial): higher risk, more above 1 g a day'],['A','Allergy: caution with fish or shellfish allergy'],['B','Bleeding: more with aspirin, clopidogrel or warfarin']],note:'Not the full list. LDL cholesterol rises with DHA-containing products.',from:O3},
 {id:'sp-mn-5',kind:'app',title:'Huperzine A',phrase:'Check Memory Pills',letters:[['C','Cholinesterase inhibitor: do not add it to donepezil, rivastigmine or galantamine'],['M','Micrograms, not milligrams, and product content is unreliable'],['P','Pulse: slow heart rate is reported; take care with heart block and fainting']],note:'Not the full list: peptic ulcer, asthma or COPD, seizures and urinary obstruction need care too.',from:HUP},
 {id:'sp-mn-6',kind:'app',title:'When a patient takes a supplement',phrase:'Bottle, Medicines, Reason',letters:[['B','Bottle: which brand, species or extract; content varies'],['M','Medicines: the full list, contraception included'],['R','Reason: ask why it is taken, and look into that problem']],note:'Not the full list: ask about bipolar disorder, bleeding, liver disease, pregnancy and surgery too.',from:ALL12}]});

mnemonics.items.forEach(m=>{const caps=m.phrase.split(' ').filter(w=>/^[A-Z]/.test(w)),init=caps.length===1?caps[0]:caps.map(w=>w[0]).join('');if(init!==m.letters.map(l=>l[0]).join(''))err.push('letters '+m.id);m.letters.forEach(l=>{if(l[1][0]!==l[0])err.push('letter '+m.id+' '+l);});});
// no phrase may repeat one already in the app
require(path.join(root,'data','mnemonics.js'));
{const used=[];Object.keys(L.classes).filter(k=>k!==ID).map(k=>L.classes[k]).concat(Object.values(L.effects)).forEach(c=>((c.mnemonics||{}).items||[]).forEach(m=>used.push(m.phrase)));((window.PD_MNEM||{}).items||[]).filter(m=>!String(m.id).startsWith('sp-')).forEach(m=>used.push(m.phrase));
 const low=used.map(p=>String(p).toLowerCase());mnemonics.items.forEach(m=>{if(low.includes(m.phrase.toLowerCase()))err.push('phrase taken '+m.phrase);});}

const lesson=draft({rxActs:true,boxed,mustKnow,
 tags:[{label:'Serotonin syndrome warning',drugs:SERO},{label:'Mania or manic symptoms reported',drugs:MANIA},{label:'Liver injury warned of or reported',drugs:LIVINJ},{label:'Rated moderate for bleeding',drugs:BLEEDM},{label:'Sedating: avoid other sedatives',drugs:SEDS},{label:'Also a prescription product, for another use',drugs:RXTWIN},{label:'Rated high for drug interactions',drugs:HIGHI}],
 familyRule:'These 12 do not share one action: learn each by its main risk and its evidence. **Herbs**: St. John\'s wort (interactions), kava (liver), kratom (opioid-like; dependence and breathing), ginkgo (bleeding), ginseng (insomnia, mania), valerian (sedation). **Other supplements**: 5-HTP (serotonin), SAMe (mania), huperzine A (cholinesterase). **Medical foods and adjuncts**: L-methylfolate (the one medical food; B12), N-acetylcysteine and omega-3 (supplements that also exist as prescription products). Natural does not mean safe.',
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
mustKnow.concat(mnemonics.items,qs).forEach(x=>{if(!x.id.startsWith('sp-'))err.push('id '+x.id);});
JSON.stringify(lesson,(k,v)=>{if((k==='from'||k==='drugs')&&Array.isArray(v))v.forEach(i=>{if(!BY[i])err.push(k+' '+i);});if(k==='url'&&!/^https:/.test(v))err.push('url '+v);return v;});
if(/kaplan|sadock|stahl|—/i.test(JSON.stringify(lesson)))err.push('banned text');
// claims that depend on the entries
const same=(what,a,b)=>{if(a.slice().sort().join()!==b.slice().sort().join())err.push(what+': '+a.join());};
const grp=g=>ALL.filter(i=>BY[i].group===g),has=(i,f,re)=>re.test([].concat(BY[i][f]||[]).join(' ').replace(/\*/g,''));
const sp=(i,k,re)=>re.test(String(BY[i].special[k]||'').replace(/\*/g,''));
const note=(i,re)=>BY[i].interactions.some(t=>re.test(t.replace(/\*/g,'')));
const where=(f,re)=>ALL.filter(i=>has(i,f,re));
const serious=re=>ALL.filter(i=>BY[i].effects.serious.some(t=>re.test(t.replace(/\*/g,''))));
const lvl=(d,...v)=>ALL.filter(i=>v.includes(BY[i].profile[d]));
same('boxed',ALL.filter(i=>(BY[i].boxed||[]).length),[]);
same('boxed card none',boxed.none,ALL);same('boxed card rows',[].concat(...boxed.exceptions.map(e=>e.drugs)),ALL);
same('herb',grp('herb'),HERB);same('supp',grp('supp'),SUPP);same('mf',grp('mf'),MF);
if(ALL.length!==12)err.push('group counts');
same('no US approval in supplement form',ALL.filter(i=>/^(None|Acetylcysteine \(prescription\)|Lovaza)/.test(BY[i].indications.approved[0].replace(/\*/g,''))),ALL);
same('no dose',ALL.filter(i=>!BY[i].dose.range),KAV.concat(KRA));
same('serotonin rated moderate or high',lvl('serotonin','M','H'),SERO);
same('mania',serious(/(Mania|Manic)(?!.*no adequate data)/i),MANIA);
same('liver injury',serious(/^Liver injury/),LIVINJ);
same('bleed moderate',lvl('bleed','M'),BLEEDM);same('bleed low',lvl('bleed','L'),BLEEDL);
same('sedation moderate',lvl('sedation','M','H'),SEDS);
same('interaction high',lvl('interact','H'),HIGHI);
same('prescription twin',ALL.filter(i=>/prescription/i.test(BY[i].forms+' '+BY[i].indications.approved.join(' '))&&!/medical foods/i.test(BY[i].dose.notes.join(' '))),RXTWIN);
same('not lawfully marketed',where('summary',/not lawfully marketed/),KRA);
same('medical food',where('summary',/medical food/),LMF);
same('pregnancy contraindicated',ALL.filter(i=>sp(i,'pregnancy',/Contraindicated/)),GKO);
same('pregnancy avoid',ALL.filter(i=>sp(i,'pregnancy',/^Avoid|avoid unsupervised/)),KAV.concat(KRA,HUP));
same('pregnancy not recommended',ALL.filter(i=>sp(i,'pregnancy',/Not recommended/)),GSG.concat(SJW,VAL));
same('breastfeeding avoid',ALL.filter(i=>sp(i,'lactation',/^Avoid/)),KAV.concat(KRA));
same('breastfeeding not recommended',ALL.filter(i=>sp(i,'lactation',/Not recommended/i)),GKO.concat(GSG,SJW,VAL));
same('under 18 not recommended',ALL.filter(i=>sp(i,'pediatric',/Not recommended|not for use|do not use/i)),HERB);
same('hepatic do not use or avoid',ALL.filter(i=>sp(i,'hepatic',/^Do not use|^Avoid/)),KAV.concat(KRA));
if(!note('st-johns-wort',/SSRIs, SNRIs, TCAs, MAOIs, buspirone, triptans, tramadol, dextromethorphan: serotonin syndrome; do not combine/))err.push('sjw serotonin list');
if(!note('st-johns-wort',/28 days after stopping/))err.push('sjw contraception');
if(!note('huperzine-a',/Donepezil, rivastigmine, galantamine.*do not combine/))err.push('huperzine pair');
if(!note('valerian',/benzodiazepines.*avoid/i)||!note('kava',/benzodiazepines.*avoid/i)||!note('kratom',/benzodiazepines.*avoid/i))err.push('sedative pairs');
if(!BY.kratom.effects.serious.some(t=>/naloxone/.test(t)))err.push('naloxone');
if(!BY.kratom.notes.some(t=>/Schedule I \(temporary\)/.test(t.title)))err.push('kratom schedule');
const old=L.classes[ID];if(old&&!process.argv.includes('--force')&&[old].concat(Object.values(old)).some(x=>x&&x.status==='reviewed'))err.push('reviewed content; use --force');
if(err.length){console.error(err.join('\n'));process.exit(1);}
// --keep (with --force): a correction Isay has approved keeps the status and review date already in data/learn.js
if(old&&process.argv.includes('--keep'))[[lesson,old]].concat(['monitoring','interactions','special','cases','mnemonics'].map(k=>[lesson[k],old[k]||{}])).forEach(([n,o])=>{if(o.status){n.status=o.status;n.reviewed=o.reviewed;}});
L.classes[ID]=lesson;
const f=path.join(root,'data/learn.js'),head=fs.readFileSync(f,'utf8').split('window.PD_LEARN')[0];
fs.writeFileSync(f,head+'window.PD_LEARN = '+JSON.stringify(L,null,1)+';\n');console.log('ok',ALL.length,'drugs,',qs.length,'questions');
