/* Claude's corrections after the checker reports (A to E). node /tmp/mn/fix.js  -> writes tools/mnemonics/*.json */
var fs=require('fs'),IN='/tmp/mn/out/',OUT='/home/claude/pd-dev/tools/mnemonics/';
var DROP={'mnx-3':'same four effects as mnsc-2','mnx-9':'same set and phrase as mnms-7','mnx-10':'same rule as mnss-1','mncl-1':'no cited source prints this spelling; lines leave out bradycardia and bronchorrhoea; revisit with the cognitive chapter','mncl-9':'FEVER is already in the antipsychotics lesson','mncl-10':'FINISH is already in the SSRI lesson'};
var F={};function fx(id,o){F[id]=Object.assign(F[id]||{},o)}
function L(id,letter,nth,text){(F[id]=F[id]||{}).L=(F[id].L||[]).concat([[letter,nth,text]])}
function P(id,i,text){(F[id]=F[id]||{}).P=(F[id].P||[]).concat([[i,text]])}
// A
fx('mnap-1',{title:'Extrapyramidal effects: four kinds and when to look',fact:'Extrapyramidal effects include dystonia, akathisia, parkinsonism and tardive dyskinesia.'});L('mnap-1','P',0,'Parkinsonism: tremor, rigidity and slowness, dose-related; looked for at every visit');
fx('mnap-2',{phrase:'Check Charts, Observe Ounces'});
fx('mnap-4',{note:'Ratings compare antipsychotics with each other. Clozapine more often causes excess saliva than a dry mouth, and its constipation can progress to fatal bowel obstruction.',fact:'Chlorpromazine, clozapine and thioridazine are the antipsychotics rated high for anticholinergic effects.'});
L('mnap-6','T',0,'Temperature: fever of 38.5 °C or more means holding clozapine and checking the ANC, at any stage; myocarditis watch (chest pain, fast pulse, fever) in the first 2 months');
fx('mnap-8',{fact:'The olanzapine pamoate label asks for at least 3 hours of observation after each injection because of post-injection delirium/sedation syndrome.',note:'These are the US label rules; local requirements may differ. The label says cases have also started after the 3 hours.',sources:[{label:'Zyprexa Relprevv prescribing information, revised 05/2026 (FDA)',url:'https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/022173s043lbl022173s040lbl.pdf'}]});
fx('mnap-9',{phrase:'Sugar and fats: start, week twelve, then yearly',fact:'For olanzapine, quetiapine, risperidone, paliperidone and aripiprazole, weight, glucose and lipids are checked at baseline, 12 weeks and then yearly; with olanzapine, weight is also checked monthly for 3 months, then every 3 months.'});P('mnap-9',1,'Olanzapine: weight every month for 3 months, then every 3 months');P('mnap-9',3,'Then every year; more often if gaining weight (stated for olanzapine)');
fx('mnms-1',{note:'Not the full list: lightheadedness and tremor (a coarse tremor points to toxicity) also count. These signs are urgent: lithium is stopped and a level checked. Toxicity can occur at a normal level.'});
fx('mnms-3',{title:'Valproate: common side effects',note:'Not the full list. Dizziness, vomiting and weakness are also common. New or marked nausea, vomiting or drowsiness can also signal pancreatitis or high ammonia.'});
fx('mnms-4',{note:'The gene and ancestry wording is from the US label. A negative test does not end the watch for rash: it does not predict DRESS or milder rashes.'});
fx('mnms-5',{fact:'Carbamazepine can lower clozapine and aripiprazole levels and makes hormonal contraceptives and DOACs less effective.',note:'Not the full list. With clozapine the pair is not recommended, as it also adds bone marrow risk. Carbamazepine also induces its own metabolism over 3 to 5 weeks.'});
fx('mnms-6',{phrase:'Valproate: half the dose. Inducers: double the dose'});P('mnms-6',2,'Inducers include carbamazepine, phenytoin, phenobarbital, primidone, rifampin and lopinavir/ritonavir');
fx('mnms-7',{fact:'In this lesson, valproate, carbamazepine, phenytoin and topiramate are rated high for teratogenic risk.'});
fx('mnms-8',{note:'Not the full list: fetal harm, including oral clefts, also matters. Sudden blurred vision or eye pain needs urgent assessment. The word STONES itself recalls kidney stones.'});L('mnms-8','S',1,'Shedding weight (weight loss)');
// B
fx('mnss-1',{phrase:'Five, three, two, one weeks, then five days',note:'These are minimum gaps before starting an MAOI. After an irreversible MAOI the wait is at least 14 days for every drug here; moclobemide is different, and another antidepressant can generally start the next day.'});
fx('mnss-2',{note:'The 3 weeks is how long levels can stay raised, not the wait: at least 5 weeks are allowed after fluoxetine before a tricyclic is started.',from:['fluoxetine','amitriptyline']});L('mnss-2','O',0,'Ongoing high tricyclic levels for 3 weeks or more after stopping');
fx('mnss-3',{note:'The older-adult doses are from the US label for immediate-release tablets. Controlled-release has its own figures.'});L('mnss-3','E',0,'Elderly: start 10 mg, maximum 40 mg a day (immediate-release)');
fx('mnss-4',{title:'Fluvoxamine: five drugs that are off-limits',note:"Not the full list. MAOIs, linezolid and IV methylene blue are also ruled out. These are US label rules: ramelteon is contraindicated on the extended-release label and 'should not be used' on the tablet label."});
L('mnss-7','F',0,'Food: taken with food; fasting about halves exposure');
L('mnss-8','T',0,'Twenty-one days or more off before an MAOI');
fx('mntm-2',{fact:"Six tricyclics are rated high for QTc prolongation, a delay in the heart's electrical recovery between beats.",note:'A lower rating is not a clean bill. Lofepramine is rated moderate, yet torsades de pointes is among its serious effects.'});
fx('mntm-3',{note:"A moderate rating still matters: protriptyline's page warns of postural hypotension."});
fx('mntm-4',{title:'MAOI diet: foods and drinks to watch',note:'Not the full list: liver, spoiled food, yoghurt and soy products are among others on one or more labels, and phenelzine rules out wine. The diet goes on for 2 weeks after stopping. The selegiline patch needs a tyramine diet from 9 mg/24 h. With moclobemide, large amounts are avoided.'});
L('mntm-4','B',0,'Beer: tap or unpasteurised with all three; with phenelzine or isocarboxazid any beer, even alcohol-free. Some labels rule out wine too');L('mntm-4','C',0,'Cheese that is aged (with phenelzine, all but cottage and cream cheese)');
fx('mntm-5',{title:'MAOI: four kinds of medicine that clash',phrase:'Cough, cold, pain, mood: the MAOI red flags',note:'Not the full list. Other antidepressants also clash. With the selegiline patch, the label asks for blood pressure monitoring with decongestants rather than ruling them out.'});P('mntm-5',3,'Mood: SSRIs and SNRIs');
fx('mntm-6',{phrase:'Two weeks off, five for fluoxetine, next day after moclobemide',note:"The tranylcypromine label says at least 1 week, and the isocarboxazid label allows 1 week before another MAOI or a tricyclic. The next drug's label may ask for longer: SSRI, SNRI and TCA labels ask for at least 14 days. The next day rule is only for stopping moclobemide, not for starting it."});P('mntm-6',0,'After an irreversible MAOI: generally 2 weeks before another antidepressant');
fx('mntm-7',{phrase:'Six needs no diet, nine does'});
// C
fx('mnoa-1',{note:'Not every warning: it also has the suicidality box. Fever or sore throat calls for a white cell count.'});L('mnoa-1','N',0,'Neutrophils can fall: rare agranulocytosis');
fx('mnoa-2',{fact:'Nefazodone has a boxed warning for liver failure. Transaminases are checked at baseline, and it is stopped for good at 3 times the upper limit of normal or if failure is suspected.',note:'Warning signs of liver injury are taught and watched for. Periodic liver tests may be considered but are not proven to prevent serious injury.'});
fx('mnoa-3',{fact:'Blood pressure, heart rate, oxygen saturation and consciousness are watched before, during and for at least 1 hour after a ketamine infusion.',note:'Not the full list. Depression scores are followed, and repeated dosing also needs liver tests (including ALP and GGT), urinary symptom checks and misuse checks. Use for depression is off-label.'});
fx('mnoa-4',{note:'US label. The limit covers other hazardous tasks too, for the whole 14-day course.'});
fx('mnoa-5',{fact:'Gepirone, which is taken with food, is contraindicated with MAOIs, strong CYP3A4 inhibitors, a baseline QTc above 450 msec and severe liver impairment.',note:'Not the full list. Congenital long QT and hypersensitivity are also contraindications. Electrolytes are corrected and bipolar history is screened before starting.'});L('mnoa-5','A',0,'Azoles and other strong CYP3A4 inhibitors: contraindicated');
fx('mnoa-6',{title:'Dextromethorphan-bupropion: four cautions',note:'Not the full list. It is contraindicated with a seizure disorder, bulimia or anorexia, abrupt withdrawal of alcohol or sedatives, and MAOIs within 14 days. Moderate kidney impairment also calls for once a day; in severe impairment it is not recommended.'});
fx('mnoa-7',{note:'Never FDA-approved. The French limit is lower, 25 mg a day, in some patients. Stopping can bring withdrawal that looks like opioid withdrawal.'});
fx('mnoa-8',{note:'Not the full list. Bone health is watched with long-term over-replacement. Both add-on uses here are off-label; levothyroxine is not a standard add-on for major depression.'});L('mnoa-8','A',0,'Adrenal insufficiency, uncorrected: contraindicated');
fx('mnsc-3',{title:'Blocking D2: four unwanted effects',note:'Not the full list: neuroleptic malignant syndrome is not included. Akathisia and tardive dyskinesia are often counted among the EPS.'});
fx('mnsc-7',{title:'Blocking SERT: three unwanted effects',note:'Not the full list: bleeding risk and serotonin syndrome are not included.'});
// E
fx('mncl-2',{fact:'Anticholinergic toxicity can cause fever, dilated pupils, dryness, flushing and delirium.',note:'Both sources also give full as a flask: urinary retention. A fast heart rate is common and is not one of these five. Not every sign need be present.'});
fx('mncl-3',{note:'They are still handled by the liver. Their half-lives change little in liver disease, but they can still oversedate and can worsen hepatic encephalopathy.'});
L('mncl-6','E',0,'Eye-opener: a morning drink to steady nerves or get rid of a hangover?');
fx('mncl-7',{form:'rule',phrase:'Three Cs + A',points:['Convulsions','Coma','Cardiac conduction changes','Anticholinergic effects'],letters:null,note:'It is not the full picture. A wide QRS, arrhythmias and low blood pressure can be life threatening; low blood pressure is not one of the four.'});
try{eval(fs.readFileSync('/tmp/mn/fixD.js','utf8'))}catch(e){if(e.code!=='ENOENT')throw e}
var n=0,log=[];
['antipsychotics','ssri-snri','tca-maoi','other-ad','mood-stabilizers','across','science','classics'].forEach(function(f){
  var a=JSON.parse(fs.readFileSync(IN+f+'.json','utf8')).filter(function(m){if(DROP[m.id]){log.push('dropped '+m.id+': '+DROP[m.id]);return false}return true});
  a.forEach(function(m){var x=F[m.id];delete m.why;delete m.seen;if(!x)return;n++;
    (x.L||[]).forEach(function(l){var k=0,hit=false;m.letters.forEach(function(q){if(q[0]===l[0]){if(k===l[1]){q[1]=l[2];hit=true}k++}});if(!hit)throw new Error(m.id+' letter '+l[0]);});
    (x.P||[]).forEach(function(p){if(!m.points||m.points[p[0]]==null)throw new Error(m.id+' point '+p[0]);m.points[p[0]]=p[1]});
    Object.keys(x).forEach(function(k){if(k==='L'||k==='P')return;if(x[k]===null)delete m[k];else m[k]=x[k]});delete F[m.id]});
  fs.writeFileSync(OUT+f+'.json',JSON.stringify(a,null,1)+'\n');});
if(Object.keys(F).length)throw new Error('unused fixes: '+Object.keys(F));
console.log(n+' items corrected');console.log(log.join('\n'));
