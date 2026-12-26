// Adds two layout samples to data/drugs.js of a COPY of the app (never merged).
var fs=require('fs'),f=process.argv[2];global.window={};eval(fs.readFileSync(f,'utf8'));var P=window.PD;
var base=(o)=>Object.assign({status:'draft',reviewed:null,brands:{us:[],ph:[]},ind:[],indications:{approved:[],other:[]},boxed:[],forms:'',dose:{start:'',titration:'',range:'',max:'',notes:[]},lai:null,special:{},effects:{common:[],serious:[]},profile:{},monitoring:[],interactions:[],pk:{half:'',notes:[]},notes:[],sources:[]},o);
P.classes.push({id:'substances',label:'Substances of use',groups:[{id:'stim',label:'Stimulants',short:'Stimulants'}],profile:[],lowFilters:[],indications:{}});
var MSD={label:'Merck Manual Professional, cocaine (June 2026)',url:'https://www.merckmanuals.com/en-ca/professional/special-subjects/illicit-drugs-and-intoxicants/cocaine',date:'2026-12'},ASAM={label:'ASAM/AAAP stimulant use disorder guideline (2024), PMC',url:'https://pmc.ncbi.nlm.nih.gov/articles/PMC11105801/',date:'2026-12'},MAYO={label:'Mayo Clinic Laboratories, cocaine and metabolite',url:'https://www.mayocliniclabs.com/test-catalog/drug-book/specific-drug-groups/cocaine-and-metabolite',date:'2026-12'};
P.drugs.push(base({id:'cocaine',name:'Cocaine',kind:'substance',cls:'substances',group:'stim',
summary:'Short-acting stimulant. Think of it in a young patient with **chest pain, agitation or new paranoia**. The crash that follows can bring low mood and **suicide risk**.',
mechanism:'Blocks reuptake of dopamine, norepinephrine and serotonin. Also blocks sodium channels, which explains its local anaesthetic effect and the arrhythmias.',
sub:{danger:['Chest pain, arrhythmia, very high blood pressure','**High temperature**, seizures, delirium','Stroke signs, or tearing chest pain (aortic dissection)','Slow breathing: suspect **fentanyl** in the supply'],
care:['**Benzodiazepine first** for agitation, fast heart rate, high blood pressure and seizures','Cool quickly if hot; cooling water bath when severe (generally above 40.5 °C)','ECG and cardiac work-up for chest pain that does not settle','**β-blockers:** generally avoided, though this is debated','Avoid phenothiazines such as chlorpromazine: lower seizure threshold, hinder cooling'],
body:['Wide pupils, sweating, tremor','Fast heart rate, high blood pressure, raised temperature'],mind:['Euphoria, energy, little need for sleep','Anxiety, panic, aggression','Paranoid delusions, hallucinations'],
wd:{pattern:'Sleepiness, low mood, poor concentration, increased appetite',time:'Starts soon after the last use: 12 to 24 hours of sleepiness and irritability. Low mood, anxiety and insomnia can last weeks to months',care:['Supportive care in a calm place; treat the symptoms present','**Ask about suicide** as intoxication wears off, and again in withdrawal']},
psych:['Can look like mania, panic disorder or a primary psychosis: **get the timeline** and a urine test','Psychosis: treat with an antipsychotic; consider a gradual taper once symptoms clear'],
treat:['**Contingency management** has the best evidence','Medicines are off-label'],
test:['Urine looks for **benzoylecgonine**, usually up to about 5 days','Longer with heavy use']  ,
legal:{ph:'Dangerous drug under RA 9165',us:'Schedule II',medical:'Topical anaesthetic for nasal procedures'}},
interactions:['**Clozapine, chlorpromazine:** avoid in stimulant psychosis (seizure risk)','**Alcohol:** forms cocaethylene, a longer-lasting stimulant'],
sources:[ASAM,MSD,MAYO]}));
P.drugs.push(base({id:'ulotaront',name:'Ulotaront',kind:'trial',cls:'antipsychotics',group:'new',
summary:'TAAR1 agonist studied as an antipsychotic that does not block D2 receptors. **Both phase 3 schizophrenia trials missed their goal in 2023**; anxiety trials started in 2026.',
mechanism:'Agonist at **trace amine-associated receptor 1 (TAAR1)** and at 5-HT1A receptors.',
trial:{stage:'Phase 3',target:'Generalized anxiety disorder; schizophrenia',maker:'Otsuka',asof:'26 December 2026',
studies:[{name:'Phase 2, schizophrenia',result:'met',who:'Acute schizophrenia, 4 weeks',text:'PANSS total improved more than on placebo (effect size 0.45).'},
{name:'DIAMOND 1 (2023)',result:'missed',who:'435 adults with acute psychosis, 6 weeks',text:'PANSS change −16.9 and −19.6 on the two doses, **−19.3 on placebo**.'},
{name:'DIAMOND 2 (2023)',result:'missed',who:'464 adults with acute psychosis, 6 weeks',text:'PANSS change −16.4 and −18.1 on the two doses, −14.3 on placebo; not significant.'},
{name:'Generalized anxiety disorder',result:'running',who:'Two US trials, started August and October 2026',text:'No phase 3 results yet.'}],
safety:['Well tolerated in the 4-week trial; side effects were no more frequent than on placebo'],
why:['Shows how a **high placebo response** can sink a trial']},
sources:[{label:'DIAMOND 1 and 2 results, Otsuka (31 July 2023)',url:'https://www.otsuka.co.jp/en/company/newsreleases/2023/20230731_1.html',date:'2026-12'},{label:'Review of ulotaront trials, PMC',url:'https://www.ncbi.nlm.nih.gov/pmc/articles/PMC10465394/',date:'2026-12'},{label:'Otsuka pipeline',url:'https://www.otsuka.co.jp/en/research-development/pharmaceutical/pipeline/',date:'2026-12'},{label:'Ulotaront development record, AdisInsight',url:'https://adisinsight.springer.com/drugs/800036955',date:'2026-12'}]}));
fs.writeFileSync(f,'window.PD = '+JSON.stringify(P)+';\n');
