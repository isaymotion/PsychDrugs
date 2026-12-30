// Corrections after the independent check (CHECK.md), applied by Claude 2026-12-30
const fs=require('fs'),f='/tmp/rash/tools/learn/effects/rash.json',e=JSON.parse(fs.readFileSync(f,'utf8'));
function idx(sec,start){const a=e.sections[sec],i=a.findIndex(l=>l.replace(/\*\*/g,'').startsWith(start));if(i<0)throw 'no line '+sec+' '+start;return i;}
function line(sec,start,nw){e.sections[sec].splice(idx(sec,start),1,...[].concat(nw));}
function after(sec,start,nw){e.sections[sec].splice(idx(sec,start)+1,0,...[].concat(nw));}
function num(label){const n=e.numbers.find(x=>x.label===label);if(!n)throw label;return n;}
function grp(start){const g=e.groups.find(x=>x.label.startsWith(start));if(!g)throw start;return g;}
function q(id){const x=e.questions.find(x=>x.id===id);if(!x)throw id;return x;}
const S=l=>{const s=e.sectionSources.find(x=>x.label.startsWith(l));if(!s)throw l;return s;};
const LAM=S('Lamictal'),TEG=S('Tegretol'),PROV=S('Provigil');
e.lead='Most drug rashes are mild, but a few psychiatric medicines can cause **Stevens-Johnson syndrome (SJS), toxic epidermal necrolysis (TEN) or DRESS**, which can kill. At the start **you cannot be sure which is which**, so act early.';
// numbers
num('Lamotrigine: how often').text+=' Nearly all life-threatening ones start within **2 to 8 weeks**; a few after 6 months.';
let n=num('DRESS: when');n.text='A 2023 review: rash and fever usually 3 weeks to 3 months after starting; check drugs begun 2 to 8 weeks before. Levetiracetam: usually 2 to 8 weeks. Modafinil label: median 13 days (range 4 to 33).';if(!n.drugs.includes('levetiracetam'))n.drugs.push('levetiracetam');
// groups
let g=grp('Angioedema');g.ids=g.ids.filter(i=>!['melatonin','agomelatine','cyamemazine','n-acetylcysteine'].includes(i));g.ids.push('buprenorphine','ketamine');
g.note='Swelling of lips, tongue or throat, or wheeze: stop the drug and call for help. Some drugs above are repeated here: they can do both. Oxcarbazepine and phenytoin can too. Not a full list. Thiamine: do not withhold it from someone who may have Wernicke encephalopathy.';
// table
const R=s=>e.contrast.rows.find(r=>r[0].startsWith(s));
R('DRESS')[1]='About 2 weeks to 3 months';R('SJS')[2]='Fever first; skin pain, sores, peeling';
e.contrast.note='Early SJS or DRESS can look like a simple rash. A rash with fever is an emergency. Any rash on a high-risk drug is seen the same day. Do not try to tell them apart alone.';
// sections
line('recognise','DRESS (drug reaction','**DRESS** (drug reaction with eosinophilia and systemic symptoms): later, with fever, rash, facial swelling and swollen glands. Fever and glands may come first, and **there may be no rash at all**.');
line('recognise','DRESS also inflames',['DRESS also harms organs: most often the liver; also kidneys, lungs, **heart (myocarditis)**, blood and muscle. Eosinophils are often high, sometimes late.','**On lamotrigine**, lasting fever and rash can also be haemophagocytic lymphohistiocytosis (low blood counts, very high ferritin): send to hospital at once and stop it unless another cause is clear.']);
line('why','Lamotrigine: risk rises','Lamotrigine: risk rises with a high starting dose or fast steps. The schedule lowers the risk but does not remove it (lamotrigine).');
line('why','Cross-reaction','Cross-reaction: **25 to 30%** (oxcarbazepine) to **about a third** (Tegretol label) of people allergic to carbamazepine also react to oxcarbazepine.');
line('risk','The first weeks','**The first weeks.** Lamotrigine: mostly weeks 2 to 8. Carbamazepine: over 90% of SJS and TEN in the first few months. Later cases happen: no time point is risk-free.');
line('risk','Children','**Children:** higher rash rate (lamotrigine); serious rash including SJS has occurred (modafinil).');
line('risk','A gap in lamotrigine','**A gap in lamotrigine** of more than 5 half-lives (half-life about 25 hours alone, 70 with valproate, 13 with inducers): restart from the first step, never at the old dose.');
line('risk','HLA-B*1502','**HLA-B*1502** (carbamazepine, oxcarbazepine, phenytoin), above all with Asian ancestry, Filipinos included; **HLA-A*3101**, described in European, Korean and Japanese people among others (carbamazepine).');
line('risk','A past drug rash','**A past rash or allergy to another antiseizure drug** (lamotrigine, carbamazepine labels) or to the same drug.');
line('monitor','Oxcarbazepine: consider','Oxcarbazepine in at-risk ancestry: consider the test; if positive, avoid unless benefit clearly outweighs risk. Phenytoin: in HLA-B*1502 carriers, consider not using it instead of carbamazepine.');
line('monitor','A 2018 case report','Testing may not be routine here (a Filipino case report said so in 2018). **Ask your laboratory how to get it, and do not start untested without a senior decision.**');
line('monitor','Follow the lamotrigine','Follow the lamotrigine schedule exactly. Ask about missed days, and about **starting valproate or stopping an inducer or oestrogen pill**: each raises the lamotrigine level.');
line('todo','Rash on lamotrigine',['**Any danger sign: emergency now** (see below).','Other rash on lamotrigine, carbamazepine or phenytoin: **stop it unless clearly not drug-related, and get a doctor to see the patient the same day.** Their US labels say stop at the first rash.','Rash on modafinil, armodafinil or galantamine: **stop at the first sign** and get a doctor the same day (their pages).']);
line('emergency','Blisters, peeling','**Blisters, peeling or painful skin; dusky, purple or fast-spreading rash; sore mouth, eyes or genitals; rash with fever, facial swelling or swollen glands:** stop the suspected drug and arrange emergency transfer at once.');
line('emergency','Rash with jaundice','**Rash with jaundice, dark urine, breathlessness or chest pain**, or fever with swollen glands, even before any rash, with no other clear cause: same emergency action.');
line('emergency','Swelling of lips','**Swelling of lips, tongue or throat, noisy breathing, wheeze or fainting:** stop the drug, call for emergency help and give adrenaline as the hospital anaphylaxis protocol sets out. Lie the person flat (sit up if breathing is hard) and watch the airway.');
line('emergency','SJS and TEN with much','Over 10% of the skin lost: **burns unit or intensive care**. In every SJS or TEN, an **eye doctor** at the first assessment (within 24 hours).');
if(!e.sectionSources.some(s=>s.url===LAM.url))e.sectionSources.push(LAM);
// questions
let x=q('rash-q-01');x.options[x.answer].t='Stop it and have a doctor see her today';
Object.assign(q('rash-q-03'),{kind:'case',topic:'Serious rash: lamotrigine with valproate',stem:'In a study case, lamotrigine is planned for a patient who already takes valproate. Which plan lowers the risk of serious rash best?',
 options:[{t:'Use the slower valproate schedule'},{t:'Use the usual starting schedule'},{t:'Use the faster inducer schedule'},{t:'Start high, then lower on rash'}],answer:0,
 why:'Valproate raises the lamotrigine level slightly more than 2-fold, so the slower schedule for people on valproate is used (lamotrigine).',
 whyNot:['','The usual schedule is for people on neither valproate nor an inducer.','The faster schedule is for enzyme inducers without valproate.','A high start raises the risk, and a rash means stop.'],sources:[LAM]});
x=q('rash-q-04');x.options[0].t='Valproate';x.whyNot[0]='Valproate is not tied to HLA-B*1502, though its page lists DRESS and serious skin reactions.';
x.why='HLA-B*1502 also predicts SJS and TEN with phenytoin, less strongly, so consider avoiding it as a swap for carbamazepine; oxcarbazepine needs the same care.';
x=q('rash-q-05');x.options[1].t='Stevens-Johnson syndrome';x.whyNot[1]='SJS is marked by painful, blistering skin and sores of the linings.';x.options[3].t='Anaphylaxis';x.whyNot[3]='Anaphylaxis comes quickly with airway or circulation signs.';
Object.assign(q('rash-q-06'),{kind:'case',topic:'Serious rash: modafinil and armodafinil',stem:'In a study case, modafinil was stopped for a serious rash. A colleague suggests armodafinil instead. What fits?',
 options:[{t:'Give armodafinil at a lower dose'},{t:'Give armodafinil after a week off'},{t:'Do not give armodafinil either'},{t:'Give armodafinil with an antihistamine'}],answer:2,
 why:'Armodafinil is the R-form of modafinil and is contraindicated after hypersensitivity to modafinil (armodafinil).',
 whyNot:['A lower dose does not remove an allergy.','A gap does not remove an allergy.','','An antihistamine can hide an early sign; it does not prevent SJS.'],sources:[PROV]});
fs.writeFileSync(f,JSON.stringify(e,null,1));
