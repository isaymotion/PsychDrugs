// Applies the checker's findings (CHECK.md) to the weight page draft. Run once: node apply.js <path to weight.json>
const fs=require('fs'),f=process.argv[2],e=JSON.parse(fs.readFileSync(f,'utf8'));
const rep=(arr,start,neu)=>{const i=arr.findIndex(x=>x.startsWith(start));if(i<0)throw new Error('no line '+start);if(Array.isArray(neu))arr.splice(i,1,...neu);else if(neu===null)arr.splice(i,1);else arr[i]=neu;};
const after=(arr,start,neu)=>{const i=arr.findIndex(x=>x.startsWith(start));if(i<0)throw new Error('no line '+start);arr.splice(i+1,0,neu);};
const S=e.sections,SS=e.sectionSources,src=(label,url)=>{let s=SS.find(x=>x.url===url);if(!s){s={label,url};SS.push(s);}return s;};
const N=l=>{const n=e.numbers.find(x=>x.label===l);if(!n)throw new Error('no number '+l);return n;};
const byL=p=>SS.find(s=>s.label.startsWith(p));
const INT=src('INTEGRATE 2025, full text (open copy, University of North Carolina)','https://www.med.unc.edu/psych/epi-nc/wp-content/uploads/sites/720/2026/02/INTEGRATE_-international-guidelines-for-the-algorithmic-treatment-of-schizophrenia-2.pdf');
const ADA=src('ADA Standards of Care: diagnosis and classification of diabetes (PMC12690183)','https://pmc.ncbi.nlm.nih.gov/articles/PMC12690183');
const NHS=src('NHS: type 2 diabetes, symptoms','https://www.nhs.uk/conditions/type-2-diabetes/symptoms/');
const WEG=src('Wegovy prescribing information (FDA label, 2026)','https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/215256s031lbl218316s003lbl.pdf');
const AFP=src('American Family Physician 2022: acute pancreatitis','https://www.aafp.org/pubs/afp/issues/2022/0700/acute-pancreatitis.html');
const CG155=src('NICE CG155: psychosis and schizophrenia in children and young people, monitoring','https://www.nice.org.uk/guidance/cg155/chapter/Supplementary-information-on-baseline-investigations-and-monitoring');
const ZIP=src('Geodon (ziprasidone) prescribing information (FDA label, 2025)','https://www.accessdata.fda.gov/drugsatfda_docs/label/2025/020825s065%2C020919s053lbl.pdf');
const WOF=src('World Obesity Federation: obesity classification (Asia-Pacific cut-offs)','https://www.worldobesity.org/about/about-obesity/obesity-classification/');
const SPS=src('NHS Specialist Pharmacy Service: lithium monitoring','https://www.sps.nhs.uk/monitorings/lithium-monitoring/');
const DKA=byL('Review and case report: antipsychotic-associated'),REV=byL('Review: antipsychotic-induced weight gain');
// numbers: merge two, add glucose cut-offs
const a=N('When weight rises'),b=N('Early warning');
a.label='When weight rises';a.text='A review: in people never treated before, most gain comes in the first few months; it then slows but may go on for 1 to 4 years. A gain of more than **5% in the first month** is the best predictor of long-term gain. Smaller early gains still need action.';
e.numbers.splice(e.numbers.indexOf(b),1);
N('Olanzapine trials').text='US label, adults: 22% on olanzapine against 3% on placebo gained 7% or more (median exposure 8 weeks). With 48 weeks or longer on olanzapine, 64% did.';
N('Time to act').text='INTEGRATE 2025: act at 5% or more gain in 3 months, or BMI over 30 (over 27 with a metabolic problem; 2.5 lower for Asian people). The 2025 metformin guideline: start it above 3% gain in the first year.';N('Time to act').sources.push(INT);
N('Metabolic syndrome').text='Any 3 of 5 (2009): large waist (population cut-off); triglycerides 150 or more; HDL under 40 (men), 50 (women); pressure 130/85 or more (either); fasting glucose 100 or more. Units mg/dL. Treatment for these counts.';
N('Asian cut-offs').text='Asia-Pacific report (WHO Western Pacific and partners, 2000): BMI 23.0 to 24.9 overweight, 25 or more obese; waist 90 cm or more (men), 80 cm or more (women). WHO 2004 added public health action points at 23.0 and 27.5.';N('Asian cut-offs').sources.push(WOF);
N('Without weight gain').text='Big weight gain may play no part in up to 25% of new diabetes on antipsychotics (a review of case reports); another review of reports found no weight gain in 50% of new diabetes or ketoacidosis. A steady weight rules nothing out.';N('Without weight gain').sources.push(DKA);
e.numbers.splice(e.numbers.indexOf(N('Asian cut-offs')),0,{label:'Glucose cut-offs',text:'ADA: diabetes is fasting glucose 126 mg/dL (7.0 mmol/L) or more, or HbA1c 6.5% or more; prediabetes 100 to 125 mg/dL, or 5.7 to 6.4%. Without clear symptoms, confirm with a second result.',drugs:[],sources:[ADA]});
// groups
const G=p=>{const g=e.groups.find(x=>x.label.startsWith(p));if(!g)throw new Error('no group '+p);return g;};
G('Weight gain in classes').note='Their entries list weight gain or more appetite. Size and frequency differ.';
G('Glucose or lipids').note='Check every antipsychotic, first-generation ones too. US labels give the glucose warning for second-generation antipsychotics as a class (olanzapine, ziprasidone labels); entries differ in wording.';
let g=G('Lower weight');g.label='Appetite or weight can fall';g.ids=['methylphenidate','dexmethylphenidate','serdexmethylphenidate','amphetamine','dextroamphetamine','lisdexamfetamine','methamphetamine','atomoxetine','centanafadine','bupropion','topiramate','zonisamide','cannabidiol','donepezil','rivastigmine','galantamine','sodium-oxybate'];
g.note='A side effect to watch (children\'s growth, eating disorders, frail older people). Never a reason to choose a drug for weight. SSRIs and SNRIs can cut appetite early; weight may rise later with SSRIs.';
G('Used against').note='Mostly off-label; weak evidence for orlistat, zonisamide, phentermine-topiramate. Topiramate and phentermine-topiramate harm a fetus; phentermine can cause psychosis. Orlistat can weaken other medicines. Olanzapine-samidorphan still causes gain; never with opioids.';
// table
e.contrast.caption='What to check and when (antipsychotics, adults, INTEGRATE 2025). Sooner if rising; olanzapine weight more often.';
const row=e.contrast.rows.find(r=>r[0].startsWith('Glucose'));if(row[2]!=='4 wk; 3 mo')throw new Error('glucose cell');row[2]='Glucose 4 wk; 3 mo';
// sections
rep(S.recognise,'**High glucose:**',['**High glucose:** thirst, passing much urine, tiredness, weakness, hunger, blurred vision, infections. It can also be silent.','**New thirst, much urine, vomiting, drowsiness or unplanned weight loss:** check glucose the same day, sooner if ill.']);
rep(S.why,'Some antipsychotics also seem','Some antipsychotics also seem to affect **insulin and glucose** directly: olanzapine changed metabolism within days in healthy volunteers, without a clear weight change (review).');
rep(S.why,'Illness, smoking','Illness, smoking, diet, poverty and little activity add to the risk, on top of the drug.');
rep(S.why,'**Lithium and valproate**',null);
rep(S.risk,'**Children and adolescents**','**Adolescents** gain more weight and have larger lipid rises than adults (olanzapine).');
rep(S.risk,'Younger age, female sex','Younger age and female sex are linked with more gain; a low starting weight may be too (review, still debated).');
rep(S.monitor,'INTEGRATE:','INTEGRATE: weight, waist and blood pressure **weekly for 6 weeks**, fasting glucose at 4 weeks, all tests again at 3 months, then yearly. Same again after a switch.');
rep(S.monitor,'**Clozapine:**',['**Clozapine:** glucose and lipids at baseline and regularly. Olanzapine can push **triglycerides** above 500 mg/dL (olanzapine): check lipids as scheduled.','**Children and young people** (NICE): weight weekly for 6 weeks; weight, glucose and lipids at 12 weeks, then every 6 months. Plot weight on growth charts (aripiprazole).']);
rep(S.monitor,'**Valproate** (NICE)','**Valproate** (NICE): weight at start, 6 months, then yearly. **Lithium** (NHS): every 3 to 6 months once stable (NICE: 6 months). **Mirtazapine:** weigh before and after starting.');
after(S.todo,'Offer help with','**Stopping smoking raises clozapine and olanzapine levels:** tell the prescriber before, watch for sedation, and check levels (clozapine, olanzapine).');
after(S.todo,'**Weigh a switch**','**Prevent:** the 2025 guideline starts **metformin with** olanzapine or clozapine; also with quetiapine, risperidone or paliperidone if there is a risk factor or age 10 to 25 (metformin).');
rep(S.todo,'**Metformin** (off-label)','**Metformin** (off-label): check eGFR (do not start at 30 to 45; never below 30), liver and drinking; never in acidosis. Watch stomach upset and B12. Boxed lactic acidosis warning; low-certainty evidence.');
rep(S.todo,'**GLP-1 drugs**','**GLP-1 drugs** (semaglutide, liraglutide): not with medullary thyroid cancer or MEN 2, or in pregnancy (semaglutide: stop 2 months before). Treat constipation first on clozapine. Trials are few.');
rep(S.emergency,'**Confused on clozapine',['**Confused, drowsy or very thirsty on any antipsychotic, above all clozapine or olanzapine? Check glucose now.**','**High glucose or ketones: send for emergency medical care now.** Very high glucose is an emergency even without ketones. A senior reviews the drug.']);
rep(S.emergency,'**Severe upper belly pain',['**Pancreatitis:** belly pain, nausea, vomiting or loss of appetite on valproate. Get urgent medical review and check **serum lipase**. If confirmed, valproate is normally stopped (label).','**Belly pain on a GLP-1 drug:** stop it and get urgent review for pancreatitis (lipase).']);
// questions
const Q=id=>e.questions.find(q=>q.id===id);
let q=Q('weight-q-03');const o3=['A fasting lipid profile today','Capillary glucose and ketones','A repeat weight and waist today','An HbA1c sent to the laboratory'];q.options.forEach((x,i)=>{x.t=o3[i];});q.whyNot[3]='HbA1c reflects past weeks and does not find ketoacidosis.';
q=Q('weight-q-04');let i=q.options.findIndex(x=>x.t.startsWith('Add a second antipsychotic'));q.options[i].t="Book the next weight check for a year's time";q.whyNot[i]='Weight can rise fast early; a year is too long to wait.';
q=Q('weight-q-06');q.options[q.answer].t='Stopping clozapine risks a return of the psychosis';
q=Q('weight-q-07');q.sources=q.sources.filter(s=>!/Bak 2014/.test(s.label));q.why="Valproate often raises weight itself, so adding it can add to the antipsychotic's effect.";
Q('weight-q-08').why='Bupropion: weight loss was more common than on placebo. This is not a reason on its own to choose it; it is contraindicated in seizure disorder, bulimia and anorexia.';
if(!JSON.stringify([e.numbers,e.questions]).includes('Bak 2014')&&!S.why.concat(S.risk).some(l=>/meta-analysis/i.test(l))){const k=SS.findIndex(s=>/Bak 2014/.test(s.label));if(k>=0)SS.splice(k,1);}
fs.writeFileSync(f,JSON.stringify(e,null,1));console.log('applied',e.numbers.length,'numbers',SS.length,'section sources');
