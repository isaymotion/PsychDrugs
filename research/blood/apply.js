// Corrections after the independent check (CHECK.md), applied by Claude 2026-12-30
const fs=require('fs'),f='/tmp/blood/tools/learn/effects/blood.json',e=JSON.parse(fs.readFileSync(f,'utf8'));
function idx(sec,start){const a=e.sections[sec],i=a.findIndex(l=>l.replace(/\*\*/g,'').startsWith(start));if(i<0)throw 'no line '+sec+' '+start;return i;}
function line(sec,start,nw){e.sections[sec].splice(idx(sec,start),1,...[].concat(nw));}
function after(sec,start,nw){e.sections[sec].splice(idx(sec,start)+1,0,...[].concat(nw));}
function num(label){const n=e.numbers.find(x=>x.label===label);if(!n)throw label;return n;}
function grp(start){const g=e.groups.find(x=>x.label.startsWith(start));if(!g)throw start;return g;}
function q(id){const x=e.questions.find(x=>x.id===id);if(!x)throw id;return x;}
const S=l=>{const s=e.sectionSources.find(x=>x.label.startsWith(l));if(!s)throw l;return s;};
const CLZ=S('Clozaril'),EMA=S('EMA 2025'),REM=S('Remeron');
e.lead='Some psychiatric drugs can lower **white cells, platelets** or every blood count. **Fever, sore throat or unusual bleeding** need a **full blood count at once**. Fever on clozapine is never left for later.';
// numbers
num('Clozapine ANC, general').text='US label, ANC per µL: 1,000 to 1,499: continue, test 3 times a week until 1,500 or more. 500 to 999: interrupt, haematology, test daily, resume at 1,000 or more. Below 500: stop, haematology, test daily. EU rules (2025) stop below 1,000 (BEN: below 500).';
num('Clozapine ANC in BEN').text='US label, ANC per µL: normal is 1,000 or more and at least the person\'s baseline. 500 to 999: haematology, continue, test 3 times a week until 1,000 or more and at least baseline. Below 500: stop, haematology, test daily.';
let n=num('Clozapine: how often');n.text='US label: ANC weekly for 6 months, every 2 weeks in months 7 to 12, then monthly. Weekly again after a break of 30 days or more. EU (2025) differs: weekly for 18 weeks, monthly to 1 year, then less often. Follow your local protocol.';
if(!n.sources.some(s=>s.url===EMA.url))n.sources.push(EMA);
num('Valproate platelets').text='US label: low-platelet risk rises significantly at trough levels of 110 mcg/mL or more (women) and 135 or more (men). In a high-dose epilepsy trial, 27% had platelets of 75 x10^9/L or less at some point.';
// groups
grp('Clozapine').note='Boxed warning: severe neutropenia. ANC before and throughout treatment. Any fever or sign of infection: ANC now.';
let g=grp('Other antipsychotics');g.ids=[];g.note='Nearly every antipsychotic page in the app carries this class warning (low white cells, neutropenia, agranulocytosis). Fever or sore throat: get a count. Count often in the first months if white cells were low before or a drug has lowered them. Many labels stop below an ANC of 1,000/µL, some at the first unexplained fall.';
g=grp('Antidepressants and others');g.label='Antidepressants, antiseizure and other drugs: low counts';g.ids=g.ids.filter(i=>!['lorazepam','oxazepam','melatonin'].includes(i));g.ids.splice(g.ids.indexOf('zonisamide')+1,0,'lamotrigine','levetiracetam');
g.note='Watch mianserin, mirtazapine and riluzole most; many others are rare reports. Fever or sore throat: get a count at once. An unlisted drug is not proven free of risk.';
grp('Low platelets').note='Their pages name low platelets or a platelet purpura; most can also lower white cells. Memantine reports include thrombotic thrombocytopenic purpura, an emergency. New bruises or red spots: get a count the same day.';
g=grp('Bleeding without');if(!g.ids.includes('omega-3'))g.ids.push('omega-3');
grp('The opposite').note='The study guide notes that lithium can raise white cells, usually with no illness behind it (the lithium drug page does not list this). Look for infection first. Never use lithium to explain away a fever.';
// sections
line('recognise','Fever on clozapine','**Fever on clozapine is an emergency** until the ANC is known. Get it now.');
line('recognise','High eosinophils',['High eosinophils with rash, fever or swollen glands: think of **DRESS**.','**Eosinophils above 700/µL on clozapine**: look for myocarditis and other organ harm now (US label).']);
line('why','Lithium can','Lithium is reported to **raise** the white count (study guide; its drug page does not list this).');
line('risk','Two drugs that harm','**Two drugs that harm the marrow**: avoid carbamazepine with clozapine. Chemotherapy and others add risk too. If a pair cannot be avoided, count more often (US clozapine label).');
line('monitor','Valproate: count','Valproate: count with platelets and **clotting** before, then periodically, and before planned surgery (US label).');
line('todo','Full blood count','**Full blood count with differential now.** Check temperature, pulse, blood pressure and breathing.');
line('todo','Tell the doctor','**Tell the doctor in charge and a senior**: at once with fever or bleeding, otherwise the same day. Do not wait for the next routine test.');
line('todo','Clozapine with','Clozapine with **any fever or sign of infection**: get the ANC now. At 38.5 °C or more the US label says interrupt clozapine. A lower temperature is not an all-clear.');
line('todo','Low platelets','Low platelets: **ask before any aspirin, NSAID, anticoagulant or intramuscular injection**.');
line('todo','Clozapine bands',['Clozapine ANC below the limits: follow the bands and call **haematology**. Repeat a first ANC below 1,500 within 24 hours, but never wait for the repeat if the person is unwell (US label).','After severe neutropenia on clozapine, generally **do not restart**; only specialists weigh an exception (EU rules: no re-exposure).']);
after('todo','Do not stop an antiseizure',['Carbamazepine count falling: **repeat it and get senior advice early**. An older New Zealand article stops or reduces below white cells 3,000 or neutrophils 1,000 per mm³: outer limits, not a safe zone.','Valproate with bruising or bleeding: count and clotting today; the prescriber lowers the dose or withdraws it (US label).']);
line('emergency','Fever (38.5','**Any fever or sign of infection with low neutrophils, or on clozapine while the ANC is unknown**: get the medical team now. Do not wait for 38.5 °C.');
line('emergency','Possible neutropenic sepsis',['Possible **neutropenic sepsis**: antibiotics must not wait. Cancer guidance (NICE): neutrophils 0.5 x10^9/L or lower with over 38 °C **or other signs of sepsis, even without fever**.','**Transfer to medical or emergency care now**: blood count, blood cultures and lactate, without delaying antibiotics (NICE).']);
line('emergency','Stop the suspected drug',['**Fever with low neutrophils: stop the suspected drug** and call a senior at once (antiseizure drug: the senior plans cover against seizures). Start infection precautions by protocol.','**Rash with fever, swollen glands or high eosinophils** (possible DRESS): stop the suspected drug with senior help and get the medical team now.']);
// questions
Object.assign(q('blood-q-01'),{kind:'case',topic:'Blood problems: what to do first',stem:'In a study case, a man on clozapine has mouth ulcers and a sore throat. His temperature is 37.4 °C. What is done first?',
 options:[{t:'Wait for the next routine weekly count'},{t:'Recheck only if the fever reaches 38.5 °C'},{t:'Get an ANC now and tell the doctor'},{t:'Give lozenges and review him tomorrow'}],answer:2,
 why:'Signs of infection on clozapine need a count now. A temperature below 38.5 °C is not an all-clear.',
 whyNot:['The weekly count is for a well patient, not one with signs of infection.','38.5 °C is where the US label says to interrupt clozapine; infection signs need a count at any temperature.','','Symptom relief misses a possible severe neutropenia.'],sources:[CLZ]});
let x=q('blood-q-02');x.options[3].t='Stop, ask haematology, no further tests';x.whyNot[3]='Stopping is for an ANC below 500, and it needs daily counts.';
x=q('blood-q-03');x.options[0].t='Stop clozapine and do not restart it';x.options[2].t='Interrupt, ask haematology, test daily';x.whyNot[2]='Interrupting with daily tests is the general-population action at 500 to 999.';
Object.assign(q('blood-q-06'),{kind:'case',topic:'Blood problems: mirtazapine',stem:'A study patient on mirtazapine has a sore throat and a fever. Which action fits its US label?',
 options:[{t:'Continue, since no routine counts are set'},{t:'Wait a week and see if it settles'},{t:'Check a white count now, stop if it is low'},{t:'Count once a month for three months'}],answer:2,
 why:'The mirtazapine label sets no routine counts, but sore throat, fever or mouth ulcers mean a white count now, and stopping if it is low.',
 whyNot:['No routine counts are set, but symptoms still need a count at once.','Waiting can miss agranulocytosis, which was seen in the trials.','','Four-weekly counts for 3 months is the UK schedule for mianserin in well patients.'],sources:[REM]});
q('blood-q-08').why='Lithium is reported to raise the white count, but fever and cough still need a search for infection, and a lithium level if the person is unwell.';
q('blood-q-08').whyNot[0]='Lithium is reported to raise the count, but it does not explain a cough and fever.';
fs.writeFileSync(f,JSON.stringify(e,null,1));
