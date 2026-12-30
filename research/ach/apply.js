// Corrections after the independent check (CHECK.md), applied by Claude 2026-12-30
const fs=require('fs'),f='/tmp/ach/tools/learn/effects/ach.json',e=JSON.parse(fs.readFileSync(f,'utf8'));
function line(sec,start,nw){const a=e.sections[sec],i=a.findIndex(l=>l.replace(/\*\*/g,'').startsWith(start));if(i<0)throw 'no line '+sec+' '+start;if(Array.isArray(nw))a.splice(i,1,...nw);else a[i]=nw;}
function num(label){const n=e.numbers.find(x=>x.label===label);if(!n)throw label;return n;}
function grp(start){const g=e.groups.find(x=>x.label.startsWith(start));if(!g)throw start;return g;}
function q(id){return e.questions.find(x=>x.id===id);}
function move(id,pos){const x=q(id),a=x.answer;if(a===pos)return;[x.options[a],x.options[pos]]=[x.options[pos],x.options[a]];[x.whyNot[a],x.whyNot[pos]]=[x.whyNot[pos],x.whyNot[a]];x.answer=pos;}
const PD={label:'Anticholinergic drugs in Parkinson disease (review)',url:'https://pmc.ncbi.nlm.nih.gov/articles/PMC8564829'};
// numbers
num('ACB score').text='NHS leaflet: an ACB (Anticholinergic Cognitive Burden) total of **3 or more** may raise the risk of poorer thinking, falls and death in older adults. Scales disagree, so a low score does not clear the chart.';
num('Dementia link').text='Coupland 2019, English records, people aged 55 and over: the highest exposure over years went with more dementia (odds ratio **1.49**). An association, not proof of cause.';
// groups
let g=grp('Constipation that can kill');g.ids=g.ids.filter(i=>i!=='ondansetron');g.ids.splice(g.ids.indexOf('lofepramine')+1,0,'amoxapine');
g.note='These entries warn of ileus or severe gut slowing. **Not a full list:** any strongly anticholinergic drug above can block the bowel, and opioids add to it.';
grp('Used for anticholinergic delirium').note='Toxicology or poison centre advice, an ECG and a monitor first, with atropine ready. Physostigmine never with a wide QRS or tricyclic overdose. Rivastigmine here is off-label, and not with a slow pulse or heart block.';
// table
e.contrast.rows.find(r=>r[0]==='Heart')[2]='Wide QRS: tricyclic overdose';
// sections
line('recognise','In an older person','In an older person it may look like **forgetfulness or falls**, and be put down to **age or illness**.');
line('why',"Also on the guide's list",'Also listed as culprits: carbamazepine, oxybutynin, hyoscine and datura (angel\'s trumpet).');
line('risk','Older adults',['**Older adults**, and anyone with **dementia** or delirium: Beers 2023 says avoid strongly anticholinergic drugs in dementia or delirium.','**Older adults on an antipsychotic:** Beers 2023 says not to use benztropine or trihexyphenidyl to prevent or treat EPS (benztropine, trihexyphenidyl).','**Parkinson disease:** these drugs can worsen memory, confusion and hallucinations (a review).']);
line('risk','Hot weather','**Hot weather and hard effort:** less sweating makes heat stroke easier, so take care in Philippine heat.');
line('monitor','Long dry mouth','Dry mouth: look at the **teeth** and arrange dental care. One small study linked a higher anticholinergic load with more decay.');
line('monitor','Bowels, at every visit',['Bowels, at every visit: **"When did you last go? How often? Is it hard?"** On clozapine, check before starting and at every visit.','Ondansetron constipates and can **hide an ileus** (ondansetron): ask about the bowels all the more.']);
line('todo','Constipation on clozapine','Constipation on clozapine: **first check for the red flags** of a blocked bowel (see the emergency section). None: treat at once. A New Zealand protocol uses **docusate with senna**, then adds **macrogol**. New York advice: no bulk-forming laxatives.');
line('emergency','Anticholinergic delirium or toxicity',['**Anticholinergic delirium or toxicity** (hot, dry, flushed, wide pupils, fast pulse, agitated, retention): stop the cause; airway, breathing, circulation; cool; drain a full bladder; ECG, glucose, CK, electrolytes.','Think **overdose**: check paracetamol. Benzodiazepine for agitation or seizures. **Avoid haloperidol, droperidol** and other drugs that add to the load. Coma, seizures, wide QRS or low blood pressure mean severe poisoning.']);
line('emergency','Blocked bowel or ileus','**Blocked bowel or ileus** (no stool or wind, swollen or painful belly, vomiting, silent abdomen, signs of sepsis; watery stool may be overflow): hold clozapine and anticholinergics; **surgical opinion now**. Do not simply restart clozapine.');
line('emergency','Urine retention','**Urine retention:** drain the bladder and stop the cause. **Angle closure** (sudden painful red eye, haloes, vomiting): **emergency eye care now** to save sight.');
line('emergency','Anticholinergic delirium, a blocked bowel',"Anticholinergic delirium, a blocked bowel, a bladder that will not empty, a painful red eye and heat stroke are emergencies: call for senior help and follow your hospital's protocol or poison centre advice.");
// sources
e.sectionSources=e.sectionSources.filter(s=>!/Akineton|Psychopharmacology Institute|Network meta-analysis 2023/.test(s.label));e.sectionSources.push(PD);
// questions
let x=q('ach-q-02');x.whyNot[x.options.findIndex(o=>/Put it down/.test(o.t))]='Slow change over years may be ageing; sudden confusion a week after a new drug is delirium until proved otherwise.';
x.whyNot[x.options.findIndex(o=>/cholinesterase/.test(o.t))]='A cholinesterase inhibitor is for diagnosed dementia, not for new, sudden confusion after a drug was added.';
x=q('ach-q-03');x.whyNot[x.options.findIndex(o=>/Gastroenteritis/.test(o.t))]='Gastroenteritis gives loose stool without a swollen belly; here an antidiarrhoeal would slow a gut that may be blocked.';
x=q('ach-q-04');x.options[x.answer].t='The two work against each other, blunting both';x.why='Donepezil raises acetylcholine and benztropine blocks its muscarinic action. The donepezil label says cholinesterase inhibitors can interfere with anticholinergics.';
x=q('ach-q-05');x.options[x.answer].t='Acute angle closure of the affected eye';
x.options.forEach((o,i)=>{if(/Dry eye/.test(o.t)){o.t='Dry eye that will settle with some rest';x.whyNot[i]='Dry eye gives grit and mild blur, not sudden severe pain with vomiting.';}if(/Ordinary blurred/.test(o.t)){o.t='Ordinary blurred near vision from the drug';x.whyNot[i]='Blurred near vision is common on a tricyclic, but it is painless and the eye stays white.';}if(/migraine/.test(o.t)){o.t='A migraine to treat now and review later';x.whyNot[i]='Migraine can give visual haloes and vomiting, but not a red, painful eye; waiting risks permanent loss of vision.';}});
x=q('ach-q-07');x.whyNot[x.options.findIndex(o=>/second anticholinergic/.test(o.t))]='A second anticholinergic is never the answer to anticholinergic effects: it adds to the harm.';
x.whyNot[x.options.findIndex(o=>/raise heart rate/.test(o.t))]='Anticholinergics already speed the pulse; the problem here is the load, not a slow heart.';
x=q('ach-q-08');x.topic='Anticholinergic burden: physostigmine';x.stem='What should be in place before physostigmine is given for anticholinergic delirium?';
x.options=[{t:'A dose of haloperidol to settle the agitation first'},{t:'A wide QRS on the ECG to confirm the diagnosis'},{t:'A succinylcholine infusion ready for any seizures'},{t:'Toxicology advice, an ECG, a monitor and atropine'}];x.answer=3;
x.whyNot=['Haloperidol adds to the load and is avoided in anticholinergic toxicity.','A wide QRS or a possible tricyclic overdose rules physostigmine out.','Succinylcholine is contraindicated with physostigmine (its entry); seizures are treated with a benzodiazepine.',''];
x.why='It is a specialist or poison-centre decision: ECG first, a monitored bed and atropine at hand. Asystole has been reported, and its effect lasts under an hour.';
[['ach-q-01',2],['ach-q-02',0],['ach-q-03',3],['ach-q-04',1],['ach-q-05',1],['ach-q-06',3],['ach-q-07',0],['ach-q-08',2]].forEach(p=>move(p[0],p[1]));
fs.writeFileSync(f,JSON.stringify(e,null,1));console.log('applied');
