// Corrections after the independent check (CHECK.md), applied by Claude 2026-12-30
const fs=require('fs'),f='/tmp/sodium/tools/learn/effects/sodium.json',e=JSON.parse(fs.readFileSync(f,'utf8'));
function line(sec,start,nw){const a=e.sections[sec],i=a.findIndex(l=>l.replace(/\*\*/g,'').startsWith(start));if(i<0)throw 'no line '+sec+' '+start;if(Array.isArray(nw))a.splice(i,1,...nw);else a[i]=nw;}
function num(label){const n=e.numbers.find(x=>x.label===label);if(!n)throw label;return n;}
function grp(start){const g=e.groups.find(x=>x.label.startsWith(start));if(!g)throw start;return g;}
const SPS={label:'NHS Specialist Pharmacy Service: carbamazepine monitoring',url:'https://sps.nhs.uk/monitorings/carbamazepine-monitoring/'},
 PREC={label:'Precedex (dexmedetomidine injection) prescribing information, FDA 2026',url:'https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/021038s061lbl.pdf'};
// numbers
let n=num('Heavy water drinking');n.text='Polydipsia: about 7% of people with schizophrenia in one review; other reports give higher figures. Weight rising through the day is a warning: check sodium, at any weight.';
n.sources=n.sources.filter(s=>!/PMC7683824/.test(s.url)||true);
num('Speed limit for correction').text='Most rise in 24 hours. European guideline (severe symptoms): 10 mmol/L in the first day, then 8 a day. US advice: 8 to 12 (6 to 8 if high risk). US lithium label: 10 to 12, and 18 in 48 hours.';
num('When it starts').text='Danish register (638,352 people): the antidepressant link was strongest in the first 2 weeks. A US and Canadian expert group: suspect a drug 2 to 4 weeks after a start or a big dose rise. Later cases occur.';
n=num('Label figures');n.text=n.text.replace('Sodium under 125 in trials.','Sodium under 125 mmol/L in trials.');
// groups
grp('Antipsychotics and others').note='Reviews link older and newer antipsychotics to low sodium, so an unlisted one can still do it. Also think of heavy water drinking. Rare with melatonin.';
grp('The opposite problem').note='Diabetes insipidus: much dilute urine; sodium can rise if water is not replaced (dexmedetomidine: during intravenous sedation). Lithium can also lower sodium, and losing sodium or water raises toxicity risk.';
// table
const r=e.contrast.rows.find(x=>/^Not real/.test(x[0]));r[0]='Glucose or lab error';r[1]='Check blood first';r[2]='Glucose: water dilutes. Lipids, protein: false low';
// sections
line('recognise','Mild or slow falls','A mild or slow drop in sodium may cause no symptoms, so only a test finds it.');
line('recognise','Worse:','**Act now:** new confusion, drowsiness, hallucinations, fainting or vomiting.');
line('recognise','Water intoxication warning signs','Water intoxication: unsteadiness, nausea, confusion, sedation, then seizures or coma. **Stop the drinking and call the doctor at once.**');
line('why','Losses and illness','**Losses and illness:** vomiting, diarrhoea, sweating, heart failure, cirrhosis, kidney disease and diuretics. The team also rules out **adrenal and thyroid** disease before blaming a drug.');
line('why','Lithium can lower sodium','Lithium can lower sodium: the kidney takes back less of it (lithium).');
line('risk','Several sodium-lowering drugs',['**More than one** such drug: for example an SSRI, antiseizure drugs, diuretics or NSAIDs.','**Higher doses**, above all of antiseizure drugs.']);
line('risk','Hot weather','**Hot weather**, or drinking large amounts of fluid. A Berlin hospital study found more cases in heat, especially over age 65.');
line('monitor','Carbamazepine:',['Carbamazepine (NHS pharmacy advice): sodium before starting, 2 weeks after a start or dose change, then monthly for 3 months. CANMAT: at least yearly.','Oxcarbazepine (label): consider checks during treatment, above all if older or on other sodium-lowering drugs; check if symptoms appear.']);
line('monitor','Eslicarbazepine:','Eslicarbazepine (label): consider sodium checks during treatment; always check if symptoms appear or seizures increase.');
line('todo','Picture fits?','Picture fits? **Check serum sodium the same day.** With any emergency sign, do not wait: call now.');
line('todo','Mirtazapine and bupropion','Mirtazapine or bupropion **may** carry a lower risk (limited evidence), not none. Older people on mirtazapine still need checks. Recheck sodium after any change.');
line('todo','Record it.','Record the drug. Avoid giving it again unless there is no other choice; take care with any new psychotropic, as low sodium may return.');
line('emergency','Seizure, marked confusion','**Seizure, coma, drowsiness, new confusion, hallucinations, fainting, vomiting, breathing trouble, or sodium under 125:** get the medical team or emergency transfer at once.');
line('emergency','Protect the airway',['**Protect the airway** and check **glucose** too.','**Stop extra water and non-essential fluids**; the team holds the drugs that may be causing it.']);
line('emergency','Specialists raise the sodium','Severe symptoms need an **urgent first rise** with strong salt solution by the medical team; fluid limits alone are not enough. The total rise is limited: too fast can cause **osmotic demyelination**. Risk is higher with liver disease, low potassium, alcohol excess or malnutrition.');
line('emergency','On lithium with vomiting','On lithium with vomiting, diarrhoea, heavy sweating or low sodium: think **lithium toxicity**, stop lithium, check a level and treat as urgent (lithium).');
// sources
e.sectionSources=e.sectionSources.filter(s=>!/igalmi/i.test(s.label+s.url));e.sectionSources.push(SPS,PREC);
fs.writeFileSync(f,JSON.stringify(e,null,1));console.log('applied',e.sections.monitor.length);
