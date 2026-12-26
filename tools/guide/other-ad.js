// Study guide text: other antidepressants. Written for this app from the reviewed entries (`from`) and open sources (`src`, see other-ad.src.json). No book text.
const p=t=>({type:'p',text:t}),h=t=>({type:'h',text:t}),li=(items,title,ordered)=>({type:'list',items,title,ordered}),defs=(items,title)=>({type:'defs',items,title}),
 call=(kind,text,title)=>({type:'callout',kind,text,title}),tb=(caption,head,rows,note,wide)=>({type:'table',caption,head,rows,note,wide}),flow=(title,steps)=>({type:'flow',title,steps}),cs=(text,point)=>({type:'case',text,point}),
 S=(id,title,blocks,src,from)=>({id,title,blocks,src:src||[],from:from||[]});
const ATY=['bupropion','mirtazapine','trazodone','nefazodone','mianserin','reboxetine','tianeptine'],RAPID=['ketamine','esketamine'],NEW=['dextromethorphan-bupropion','gepirone','zuranolone'],THY=['liothyronine','levothyroxine'],ALL=ATY.concat(RAPID,NEW,THY);
module.exports={cls:'other-ad',intro:'These 14 drugs share a shelf, not a mechanism. Some are everyday tablets, one is a nasal spray given in a clinic, one is a two-week course after childbirth, and two are thyroid hormones. This guide shows what sets each one apart, what can go wrong, and where each fits.',
objectives:['Match each of the 14 drugs to its main target and its labelled use','Name the one danger that belongs to each drug, such as seizures, liver failure, priapism or low white cells','Describe what happens before, during and after a ketamine or esketamine dose','Say what the evidence shows when a first antidepressant fails: switch, combine or add','Plan the checks, the MAOI gaps and the stopping of these drugs'],
parts:[
{title:'What they are and how they work',sections:[
 S('uses','What each drug is used for',[
  p('Depression links nearly all of them, but the exact label differs a lot. Always ask two questions: **is this use on the label, and in which country?**'),
  tb('Labelled and unlabelled uses',['Use','Drugs'],[
   'On a label',
   ['Major depression, adults (US)','[[^bupropion]], [[mirtazapine]], [[trazodone]], [[nefazodone]], [[dextromethorphan-bupropion]], [[gepirone]]'],
   ['Depression, adults (not sold in the US)','[[^mianserin]] (UK, Australia), [[reboxetine]] (UK), [[tianeptine]] (France)'],
   ['Preventing seasonal depression','[[^bupropion]] XL and Aplenzin'],
   ['Stopping smoking','[[^bupropion]] as Zyban. The brand is discontinued in the US but licensed in the UK'],
   ['Treatment-resistant depression','[[^esketamine]], with an oral antidepressant or alone. Use alone was approved in January 2025'],
   ['Depression with acute suicidal thoughts or behaviour','[[^esketamine]], with an oral antidepressant'],
   ['Postpartum depression','[[^zuranolone]]. The FDA lowered the age limit to 15 in November 2026'],
   ['Agitation in Alzheimer dementia','[[^dextromethorphan-bupropion]], since April 2026'],
   'Off-label',
   ['Treatment-resistant depression','[[^ketamine]]. Its label covers anaesthesia only'],
   ['Add-on to an antidepressant','[[^liothyronine]]'],
   ['Bipolar depression, add-on (weak evidence)','High-dose [[levothyroxine]]. Its label covers thyroid disease, not mood disorders, and it is not a standard add-on for major depression'],
   ['Adult ADHD, a non-stimulant option (small trials)','[[^bupropion]]'],
   ['Sleep','Low-dose [[trazodone]]. A US sleep guideline advises against it']],
   'US labels unless the row says otherwise.')],['oaz15'],ALL),
 S('families','Four groups, one mixed bag',[
  p('Many of these drugs are called **atypical**. The word only tells you what they are not: not an SSRI, SNRI, tricyclic or MAOI. It says nothing about how they work or how safe they are.'),
  {type:'families'},
  p('[[^zuranolone]] is a neurosteroid and also acts fast. This app lists it with the newer agents.'),
  p('A name built on the mechanism tells you more: noradrenaline and dopamine reuptake inhibitor, alpha-2 blocker, NMDA blocker, GABA-A modulator. [[^agomelatine]], another antidepressant outside the main classes, sits with the sleep drugs in this app.'),
  call('key','Do not assume that one drug\'s warnings fit another. Learn each drug\'s own **danger and interactions**, and still watch mood and suicide risk with every one.')],[],ALL),
 S('ndri','Bupropion: noradrenaline and dopamine',[
  p('[[^bupropion]] is thought to block the reuptake of **noradrenaline and dopamine**. It is not a serotonin drug, which explains why it causes few sexual side effects and why it can feel activating.'),
  p('**Is dopamine the whole story? Probably not.** In a small PET study of 8 depressed patients, bupropion occupied about **14%** of dopamine transporters. A later paper puts the ceiling at 20 to 25%. That looks low for a main mechanism, so how it works is still open.'),
  tb('Three forms of the same drug',['Form','Peak','Taken'],[
   ['Immediate release (IR)','1.3 to 1.9 hours','Originally 3 times a day'],
   ['Sustained release (SR)','Usually within 3 hours','Twice a day above the starting dose, 8 hours apart'],
   ['Extended release (XL)','About 5 hours','Once in the morning']],'Slower forms give a later and smoother peak. The SR label caps a single dose at 200 mg to avoid high peaks.'),
  p('The liver enzyme CYP2B6 makes **hydroxybupropion**. Its peak is about 7 times that of bupropion itself. In a mouse test it was about half as potent. Two other active products are weaker. Their blood levels are as high as or higher than bupropion\'s, so they may carry much of the clinical effect.'),
  call('pearl','With liver or kidney disease the active products can build up too. That is why the label asks for less drug.')],['oadat','oadat2','oabuprev','oabupsr','oabupxl'],['bupropion']),
 S('alpha2','Mirtazapine and mianserin: taking off the brake',[
  p('Noradrenaline nerve endings carry **alpha-2 receptors** that act as a brake on release. [[^mirtazapine]] blocks them, so more noradrenaline and more serotonin come out. It does not need to block a reuptake pump. [[^mianserin]] also blocks these presynaptic receptors and raises noradrenaline turnover.'),
  tb('Mirtazapine: which block explains what',['Block','Effect'],[
   ['Alpha-2','More noradrenaline and serotonin released'],
   ['5-HT2 and 5-HT3','May help sleep and spare some SSRI-type side effects. Pushes more signal through 5-HT1A receptors'],
   ['Histamine H1','Sleepiness, more appetite']],'The serotonin effects in this table are a proposed explanation, not a proven fact.'),
  p('**"More sedating at a low dose": a model, not a law.** The idea is that H1 block wins at low doses and rising noradrenaline overtakes it at higher ones. Reviews repeat it, mostly from older reports. In one small crossover trial in sleep apnoea, sleepiness scores did not rise or fall in order across 7.5, 15, 30 and 45 mg. That scale may miss sedation, so the question stays open.'),
  call('exam','An antidepressant that raises noradrenaline and serotonin **without blocking reuptake**: mirtazapine.')],['oamirt','oamars','oalmir'],['mirtazapine','mianserin']),
 S('sari','Trazodone and nefazodone: 5-HT2 first',[
  p('Both drugs block **5-HT2 receptors** and also inhibit serotonin reuptake. [[^trazodone]] blocks H1 and alpha-1 receptors too. [[^nefazodone]] blocks alpha-1 receptors, inhibits noradrenaline reuptake as well, and inhibits CYP3A4. How nefazodone lifts mood is not known.'),
  tb('Trazodone: one drug, two dose ranges',['','Low dose','Antidepressant dose'],[
   ['Range in one review','25 to 100 mg','150 to 600 mg'],
   ['Main blocks','5-HT2A, alpha-1 and H1','The same, plus the serotonin transporter'],
   ['Expected effect','Sleep','Mood, with sedation']],'A model built on laboratory affinity and computer simulation. The authors of the simulation say it still needs brain imaging to confirm it.'),
  p('US label: outpatients usually no more than 400 mg a day in divided doses; up to 600 mg a day is for inpatients.'),
  p('The simulation used 30 mg and 300 mg. At 30 mg it predicted near-full 5-HT2A block. The serotonin transporter reached a useful level only at 300 mg. The sources disagree on H1: one gives it a role at about 50 mg, the other only at 300 mg.'),
  p('CYP3A4 turns trazodone into **mCPP**, an active metabolite.'),
  call('key','Low-dose trazodone at night is a sleep dose. Do not count it as an antidepressant trial.')],['oatrins','oatrocc'],['trazodone','nefazodone']),
 S('single','Reboxetine, gepirone and tianeptine: one main action each',[
  p('Three drugs, three single targets. They make good exam questions because each is the only one of its kind here.'),
  defs([['Reboxetine','Blocks **noradrenaline reuptake** and little else. Expect insomnia, a dry mouth, a fast pulse and slow urine flow. "Selective" does not mean effective: see the evidence section.'],
   ['Gepirone','A **5-HT1A agonist**, like its relative [[buspirone]]. It acts on the receptors that brake serotonin neurons and on those that receive the signal. The proposed model: the brakes lose sensitivity over time and serotonin signalling settles.'],
   ['Tianeptine','A full **mu-opioid agonist** in laboratory tests. In mice without the mu receptor its antidepressant-like effects vanished.']],'What each one does'),
  p('**History:** its shape made people file tianeptine with the tricyclics, and it is still sometimes wrongly called an SSRI. Later tests found that it does not block the serotonin or noradrenaline transporters. The opioid finding also explains the misuse.'),
  call('exam','Looks like a tricyclic, acts like an opioid: **tianeptine**.')],['oagep','oatiamor','oatiamou','oatiarev'],['reboxetine','gepirone','tianeptine','buspirone']),
 S('glutamate','Ketamine, esketamine and dextromethorphan: the NMDA receptor',[
  p('All three block the **NMDA glutamate receptor**. [[^esketamine]] is one mirror-image half of [[ketamine]]. Dextromethorphan is the cough medicine, and it also acts on sigma-1 receptors.'),
  flow('One model of a fast effect (not proven)',[['Block','Ketamine blocks NMDA receptors, perhaps first on inhibitory GABA neurons.'],['Surge','Glutamate release rises for a short time.'],['AMPA receptors','They are activated more, and later there may be more of them.'],['Growth signals','BDNF and mTOR pathways switch on.'],['New synapses','New contacts between neurons may form.']]),
  p('Some researchers doubt that NMDA block is enough. In rodent studies, one breakdown product, hydroxynorketamine, worked without blocking the receptor, so it may play a part. All of this is work in progress.'),
  p('**Why add bupropion to dextromethorphan?** CYP2D6 breaks down dextromethorphan. Bupropion blocks that enzyme, so levels rise and the half-life becomes about 3 times longer.'),
  tb('How fast',['Drug','First difference reported'],[
   ['Ketamine infusion','Improvement can start as early as about 2 hours. The effect peaks at about 24 hours'],
   ['Esketamine spray','Most of the difference from placebo was there at 24 hours in one label trial'],
   ['Dextromethorphan-bupropion','Ahead of placebo at week 1']]),
  call('caution','Fast is not the same as lasting. After one ketamine infusion, relapse usually comes within about 10 days.')],['oaket','oaesl','oagem','oaketc'],['ketamine','esketamine','dextromethorphan-bupropion']),
 S('neurosteroid','Zuranolone: a steroid for GABA-A receptors',[
  p('[[^zuranolone]] is a **neuroactive steroid**, a relative of the natural hormone product allopregnanolone. It makes GABA-A receptors respond more strongly to GABA.'),
  tb('Not simply another benzodiazepine',['','Benzodiazepine','Zuranolone'],[
   ['Receptors reached','Those with a gamma subunit, in the synapse','Those in the synapse **and** those outside it (delta subunit)'],
   ['Binding site','Between the alpha and gamma subunits','Not the benzodiazepine site; exact site unknown (steroids of this kind are thought to act on the alpha subunit)'],
   ['Kind of inhibition','Short bursts','Short bursts and a steady background tone']],'From laboratory work paid for by the drug\'s developer.'),
  p('**The hormone-drop model.** Allopregnanolone climbs through pregnancy and falls steeply after birth. In women at risk, GABA-A receptors may not adjust in time. The weak point: every new mother has the drop, and most do not become depressed. The review that sets out this model was written by employees of the company that developed the drug.'),
  p('**History in one line:** brexanolone, a 60-hour infusion of allopregnanolone, was approved in 2019 and has since left the US market.'),
  call('key','A different binding site does not make it safe with other sedatives. The two effects add up.')],['jppd','oaster','oaccjm'],['zuranolone']),
 S('thyroid-how','Thyroid hormone as an add-on',[
  p('**T4** ([[levothyroxine]]) is mostly a store. The body converts it to **T3** ([[liothyronine]]), the active hormone. As an add-on for depression, T3 is the one with trials behind it.'),
  li(['It may switch on genes, including the one for BDNF.','It may change how sensitive serotonin receptors are. In rats it raised serotonin in the frontal cortex.','It may work through noradrenaline, but this is unclear.'],'Why might it help? Proposed, none proven'),
  p('**Who was studied?** Mostly adults with normal thyroid function and unipolar depression. Most older trials added it to a **tricyclic** and were short, about 2 to 4 weeks. Trials with SSRIs are few and disagree.'),
  call('key','T3 as an add-on is not treatment of a hidden thyroid disease. The evidence comes from people whose thyroid function was normal.')],['dt3','dthr'],['liothyronine','levothyroxine']),
 S('receptors','Receptors and effects',[
  p('The table joins target and effect. Read the notes: several drugs reach the same effect by different roads. Sleepiness is **H1 block** for mirtazapine, but **GABA** for zuranolone. The GABA-A receptor is not a row below; see the zuranolone section. Trazodone shows the other pattern: one drug in more than one row, because it blocks H1 and alpha-1. It also blocks 5-HT2A, which this table does not list.'),
  {type:'receptors',caption:'From target to effect'},
  call('exam','Two rows are enzymes, not receptors. **Bupropion blocks CYP2D6. Nefazodone blocks CYP3A4.** Swap them and you lose the mark.')],[],['mirtazapine','zuranolone','trazodone','bupropion','nefazodone'])]},
{title:'The drugs',sections:[
 S('grid','All fourteen compared',[
  p('Read down one column at a time. **Sedation** splits the group most clearly: six drugs are high and several have none. Only [[mirtazapine]] is rated high for weight, and only [[trazodone]] for low blood pressure on standing.'),
  {type:'grid',caption:'Side-effect levels'},
  p('The levels are relative to other antidepressants. The columns do not show every danger: [[nefazodone]] is rated high only for CYP interactions, and no column shows its liver box.')],[],ALL),
 S('d-main','Bupropion, mirtazapine, trazodone, nefazodone',[
  p('These four are the US tablets of the atypical group. Bupropion wakes people up, while mirtazapine and trazodone make them sleepy. Nefazodone stands apart because of the liver.'),
  li(['[[^bupropion]]: activating, no weight gain, few sexual side effects. **Think seizures.**','[[^mirtazapine]]: sleep and appetite go up. **Think weight, and fever with a sore throat.**','[[^trazodone]]: often used off-label for sleep. **Think priapism and falls.**','[[^nefazodone]]: weight and libido close to placebo. **Think liver**, then CYP3A4.'],'One hook for each'),
  {type:'drugs',ids:['bupropion','mirtazapine','trazodone','nefazodone']},
  call('caution','The nefazodone profile repeats its label on priapism: see a urologist if it lasts over 24 hours. **Do not wait that long.** An erection over 4 hours is an emergency: see the priapism section.')],[],['bupropion','mirtazapine','trazodone','nefazodone']),
 S('d-nonus','Mianserin, reboxetine, tianeptine',[
  p('None of these three is sold as a medicine in the US. You may still meet them in exams, in papers and in patients who come from abroad.'),
  li(['[[^mianserin]]: sedating, with an alpha-2 action like mirtazapine. **Blood counts** are the price.','[[^reboxetine]]: the FDA sent a not-approvable letter in 2001. The UK keeps the licence, with benefit shown clearly only in severe depression.','[[^tianeptine]]: a regulated antidepressant in France, an illegal "gas station" product in the US.'],'One hook for each'),
  {type:'drugs',ids:['mianserin','reboxetine','tianeptine']}],[],['mianserin','reboxetine','tianeptine']),
 S('d-rapid','Ketamine and esketamine',[
  p('Same family, very different paperwork. This table is worth learning by heart.'),
  tb('The two side by side (US)',['','Ketamine','Esketamine'],[
   ['What it is','Both mirror-image halves (racemic)','The S half only'],
   ['Labelled use','Anaesthesia','Treatment-resistant depression, and depression with acute suicidal thoughts'],
   ['Use in depression','**Off-label**','**Labelled**'],
   ['Route','Slow IV infusion over 40 minutes','Nasal spray'],
   ['Setting','A clinic with heart and breathing monitoring and rescue medicines','A certified setting, under supervision'],
   ['Restricted programme','No REMS','**REMS**'],
   ['Watching after the dose','At least 1 hour (Canadian guidance)','At least **2 hours** (label)'],
   ['Controlled drug','Schedule III','Schedule III'],
   ['Do not give if','A rise in blood pressure would be a serious hazard; hypersensitivity','Aneurysmal vascular disease, arteriovenous malformation, past intracerebral haemorrhage, hypersensitivity']],'',true),
  {type:'drugs',ids:['ketamine','esketamine']},
  p('**New:** on 21 December 2026 the FDA approved the first generic esketamine spray. It is for use with an oral antidepressant and has the same REMS and 2-hour rule.')],['oaketc','oahik'],RAPID),
 S('d-newer','Dextromethorphan-bupropion, gepirone, zuranolone',[
  p('Three recent US drugs for three different patients.'),
  li(['[[^dextromethorphan-bupropion]]: a tablet that carries **all the bupropion rules**, seizures and eating disorders included, plus those of a serotonergic drug.','[[^gepirone]]: approved in 2023 and on the US market since December 2025. **No ECG, no gepirone.**','[[^zuranolone]]: 14 evening doses with fatty food, then stop. **No driving for 12 hours after each one.**'],'One hook for each'),
  {type:'drugs',ids:['dextromethorphan-bupropion','gepirone','zuranolone']},
  p('The FDA extended zuranolone to patients from **age 15** on 13 November 2026. Its drug page here still describes the adult label.')],['oaz15'],NEW),
 S('d-thyroid','Liothyronine and levothyroxine',[
  p('Two hormones with one shared box: **not for weight loss**. What they do in psychiatry differs.'),
  tb('T3 and T4 in psychiatry',['','Liothyronine (T3)','Levothyroxine (T4)'],[
   ['Main role','Add-on in depression, off-label','Treating an underactive thyroid, also when [[lithium]] caused it'],
   ['Place in Canadian guidance','Second-line add-on for depression','High doses in bipolar depression: third-line, off-label'],
   ['Half-life','About 2.5 days','6 to 7 days'],
   ['Taken','Once a day','On an empty stomach, 30 to 60 minutes before breakfast']]),
  {type:'drugs',ids:['liothyronine','levothyroxine']}],[],['liothyronine','levothyroxine']),
 S('evidence','How well they work',[
  p('The largest comparison pooled 522 trials of 21 antidepressants in adults. Most trials lasted about 8 weeks, and people with treatment-resistant or psychotic depression were left out.'),
  tb('Drugs of this chapter in that analysis',['Drug','Head-to-head result'],[
   ['[[^mirtazapine]]','More effective than several others'],
   ['[[^trazodone]]','Less effective, and more people dropped out'],
   ['[[^reboxetine]]','Less effective, and more people dropped out'],
   ['[[^bupropion]], [[nefazodone]]','Not named in either list']]),
  p('**The reboxetine dispute.** In a 2010 analysis, the data on 74% of patients had never been published. With all the data, remission was not clearly better than placebo, and it was worse than with SSRIs. Published trials alone had overstated the benefit against placebo by up to 115%.'),
  tb('The fast drugs: effect and durability',['Question','What was found'],[
   ['Esketamine: who relapses?','People in stable remission were continued or switched to placebo spray. Relapse: 26.7% against 45.3%'],
   ['Esketamine or quetiapine XR?','Remission at week 8: 27.1% against 17.6%. The patients knew which drug they had'],
   ['Esketamine in acute suicidal thoughts?','Depression scores fell faster than on placebo at 24 hours. The suicide-risk score did **not** differ clearly'],
   ['Ketamine or ECT?','In treatment-resistant depression without psychosis, over 3 weeks: response 55.4% against 41.2%, not worse than ECT'],
   ['One ketamine infusion: how long?','About 45% still respond at day 7'],
   ['Dextromethorphan-bupropion','Remission at week 6: 39.5% against 17.3% on placebo']],'',true),
  p('STAR*D, which tested later steps, is in the section on resistant depression.'),
  call('exam','The classic example of **publication bias** in psychiatry: reboxetine.')],['tmcip','oareb','oasus','oaesc','oaasp','oaelekt','oaketc','oagem'],['reboxetine','esketamine','ketamine'])]},
{title:'Side effects and dangers',sections:[
 S('boxed','Boxed warnings',[
  p('Seven of the 14 share the box on suicidal thoughts in young people. Four have no box at all. The rest is what examiners like: boxes that belong to **one drug or one pair**, such as liver failure, driving, and use for weight loss.'),
  {type:'boxed'},
  call('caution','No box does not mean no danger. [[^mianserin]], [[reboxetine]] and [[tianeptine]] have no US label, so they cannot have a US box. [[^ketamine]] is labelled as an anaesthetic.')],[],ALL),
 S('seizures','Bupropion and seizures',[
  p('The risk follows the **dose**. The label figures: about 0.1% at up to 300 mg a day of SR, about 0.4% at 400 mg, and roughly ten times more between 450 and 600 mg a day of the immediate-release form.'),
  tb('Ceilings by form, per day',['Form','Maximum'],[
   ['SR','400 mg, never more than 200 mg in one dose'],
   ['XL','300 mg once a day (label of November 2025)'],
   ['Aplenzin','522 mg once a day'],
   ['Zyban','300 mg, in 150 mg doses']],'The same section of the XL label also says that keeping to 450 mg or less lowers the risk. Do not read that as permission: the stated XL ceiling is 300 mg once a day.'),
  p('These ceilings assume a healthy liver. In moderate to severe liver impairment the US labels allow at most 150 mg every other day for XL, and 100 mg a day or 150 mg every other day for SR. In kidney impairment, consider a lower dose.'),
  li(['Seizure disorder','Bulimia or anorexia nervosa, **now or in the past**','Abrupt stopping of alcohol, benzodiazepines, barbiturates or antiepileptics','An MAOI within 14 days','Any other bupropion product'],'Contraindicated'),
  p('**Why eating disorders?** In an early trial in bulimia, 4 of 55 people on bupropion had a grand mal seizure.'),
  p('**What else raises the risk:** head injury, brain tumour, severe cirrhosis, low blood sugar or low sodium, stimulants or cocaine, heavy alcohol or sedative use, diabetes treated with tablets or insulin, and other drugs that lower the threshold.'),
  call('emergency','**A seizure on bupropion:** protect the airway, call for senior help and follow the hospital protocol. Ask about an overdose. Bupropion is stopped and never restarted.')],['oabul','oabupxl','oabupsr'],['bupropion','dextromethorphan-bupropion']),
 S('liver','Nefazodone and the liver',[
  p('The US box describes **liver failure that can kill**. The reported rate is about 1 death or transplant for every 250,000 to 300,000 patient-years. It usually starts between 2 weeks and 6 months after the first dose.'),
  flow('What the label asks for',[['Before','Measure transaminases. Active liver disease or raised values: do not start.'],['During','Teach the warning signs. Periodic tests may be considered, but nobody has shown that they prevent serious injury.'],['Stop','AST or ALT at 3 times the upper limit, or any suspicion of liver failure.'],['After','Never restart it.']]),
  call('emergency','**Jaundice, dark urine or other signs of liver failure on nefazodone,** especially with confusion, drowsiness or easy bleeding: stop the drug, call for senior help at once and follow the hospital protocol. Do not wait for a routine clinic visit or repeat test.'),
  p('**What the patient needs to hear:** report yellow eyes or skin, dark urine, loss of appetite, stomach pain or feeling ill **at once**, not at the next visit.'),
  p('Other liver notes in this group: [[mianserin]] is contraindicated in severe liver disease and [[gepirone]] in severe impairment. Repeated [[ketamine]] can injure the liver and bile ducts.'),
  call('exam','Brand gone, drug still here: US sales of Serzone ended in 2004, but generic nefazodone is available.')],['oanefl'],['nefazodone','mianserin','gepirone','ketamine']),
 S('priapism','Trazodone: priapism, blood pressure and QT',[
  call('emergency','**An erection that lasts more than 4 hours is an emergency**, painful or not. Stop trazodone, send the patient to an emergency department now, call urology and senior help, and follow the hospital protocol.'),
  p('Trapped blood starves the tissue of oxygen. The longer it lasts, the higher the chance of **permanent erectile dysfunction**. One review puts priapism on trazodone at about 1 in 1,000 to 1 in 10,000. Alpha-1 block is the usual explanation. [[^nefazodone]] can do it too, rarely. Its label mentions a urologist only after 24 hours: do not wait that long, the 4-hour rule fits every drug.'),
  li(['**Before the first tablet:** tell men about it in plain words. They may be too embarrassed to report it.','**Ask before prescribing:** sickle cell disease, myeloma, leukaemia, or a bent or scarred penis (including Peyronie\'s disease) make priapism a bigger concern, so weigh another drug. Ask also about earlier long erections and other drugs that can cause them.','**Standing blood pressure:** trazodone is rated high for the drop. Fainting is on the label. Check lying and standing, and think of falls at night.','**QT:** prolongation and torsades have been reported even at 100 mg a day or less. Look for other QT drugs and heart disease.'],'Four things to cover'),
  cs('A 32-year-old man takes trazodone 50 mg for sleep. He phones the ward: he has had a painful erection since midnight, and it is now 6 a.m.','**Priapism.** Six hours is past the 4-hour limit. He stops the drug and goes to an emergency department at once. A low dose does not rule it out.')],['oaeau','oatrins','oanefl','oatrzpri'],['trazodone','nefazodone']),
 S('sedation-weight','Sedation, weight and sex: two sides of the coin',[
  p('The same property can be a side effect in one patient and a help in another.'),
  tb('Rated highest and lowest in our entries',['Effect','High','None or minimal'],[
   ['Sedation','[[^mirtazapine]], [[mianserin]], [[trazodone]], [[zuranolone]], [[ketamine]], [[esketamine]]','[[^bupropion]], [[reboxetine]], thyroid hormones'],
   ['Weight gain','[[^mirtazapine]] ([[mianserin]]: moderate)','[[^bupropion]], [[nefazodone]], [[reboxetine]], [[gepirone]] and most others'],
   ['Sexual side effects','None. [[^reboxetine]] is the only one rated moderate','[[^bupropion]], [[gepirone]], [[tianeptine]] and others']]),
  p('**The numbers for mirtazapine:** sleepiness in 54% against 18% on placebo, more appetite in 17% against 2%, and weight gain in 12% against 2%. Cholesterol can rise too.'),
  p('**Bupropion goes the other way.** In the seasonal depression trials, 23% lost 5 lb or more, against 11% on placebo.'),
  call('pearl','Weigh the patient before mirtazapine, not after the trousers stop fitting.')],[],['mirtazapine','mianserin','trazodone','bupropion','reboxetine','gepirone','tianeptine','nefazodone','zuranolone','ketamine','esketamine'].concat(THY)),
 S('blood','Low white cells: mirtazapine and mianserin',[
  p('Both can lower the white cell count. What differs is what each label asks you to do.'),
  tb('Side by side',['','Mirtazapine (US)','Mianserin (UK)'],[
   ['What was seen','2 of 2,796 trial patients had agranulocytosis and 1 had severe neutropenia. All recovered','Bone marrow suppression, most often after 4 to 6 weeks. Usually reversible'],
   ['Routine counts','None set by the label','**Every 4 weeks for the first 3 months**'],
   ['Fever, sore throat, mouth ulcers','Check a white cell count. Stop if it is low','Stop and check a count at once']],'Be especially watchful in older people on mianserin.'),
  p('In the mirtazapine cases the problem started on days 9, 14 and 61. A normal count in week 1 proves little.'),
  call('caution','Tell every patient on either drug: **fever, sore throat or mouth ulcers mean a blood count the same day**, not a throat sweet. On mianserin, stop the drug at once while the count is checked. On mirtazapine, check at once and stop if the count is low. A fever with a low neutrophil count is an **emergency**: stop the drug, call for senior help at once and follow the hospital protocol.')],[],['mirtazapine','mianserin']),
 S('dissociation','The hours after ketamine or esketamine, and the months',[
  p('Most trouble comes early and passes the same day. In a long esketamine study, dissociation and blood pressure both peaked at **about 40 minutes** and had mostly settled by 1.5 hours. The label is more careful about pressure: it may stay up for about 4 hours.'),
  p('This is not a discharge time. Observe for at least 2 hours after esketamine, with pulse oximetry, and at least 1 hour after a ketamine infusion, and let the patient go only when clinically stable.'),
  tb('What to expect',['Problem','Esketamine figures'],[
   ['Dissociation','Reported by 41% against 9% on placebo. More when patients were asked with a rating scale'],
   ['Sedation','49 to 61% had some on a rating scale. 0.3% lost consciousness'],
   ['Large rise in blood pressure','8 to 17% of patients, against 1 to 3% on placebo'],
   ['Dizziness, nausea, vertigo','Common']]),
  p('**Psychosis:** Canadian guidance lists psychotic symptoms as a relative contraindication to ketamine. **Driving:** not until the next day, after restful sleep.'),
  p('**Months later: the bladder.** More than a quarter of recreational users report urinary symptoms: urgency, frequency, pain, blood. Dose and frequency drive the risk. Early on, stopping usually helps. Ask at every visit.'),
  p('**Compounded ketamine:** in October 2023 the FDA warned that ketamine is not approved for any psychiatric disorder, and that taking it at home leaves sedation, high blood pressure and slow breathing unwatched.'),
  call('emergency','**Hard to rouse, slow breathing, falling oxygen saturation, very high blood pressure, or severe distressing dissociation, during or after a dose:** stop the infusion if one is running, support the airway and breathing, keep monitoring, call for senior help and follow the hospital protocol. Ask about opioids, benzodiazepines and alcohol.')],['oalong','oaesl','oaketc','oacyst'],['ketamine','esketamine']),
 S('cns','Zuranolone and other sedating mixes',[
  p('At 50 mg, 36% of women on [[zuranolone]] were sleepy, against 6% on placebo. The box is about **driving**: none for at least 12 hours after each dose, for all 14 days. Patients may feel fine and still drive badly.'),
  li(['**Alcohol, benzodiazepines, opioids, tricyclics** with zuranolone: consider a lower dose if the mix cannot be avoided.','**Ketamine or esketamine** with the same sedatives: deep sedation and slow breathing.','**Mirtazapine, mianserin, trazodone** with alcohol or a sleeping tablet: more impairment, more falls.'],'Mixes to look for'),
  p('**The baby at night:** a sleepy mother is a safety question. The update from US obstetricians (ACOG), as summarised in a 2026 round-up, says not to care for the infant alone for at least 12 hours after a dose. Ask who else is at home.'),
  call('pearl','If the evening dose is at 9 p.m., the earliest drive is 9 a.m. A school run at 8 is too early.')],['oappi'],['zuranolone','ketamine','esketamine','mirtazapine','mianserin','trazodone']),
 S('misuse','Misuse and dependence',[
  p('Several drugs here carry a misuse risk. Ask about them in unexplained intoxication or withdrawal.'),
  tb('Who misuses what, and how it looks',['Drug','Picture','Status'],[
   ['[[^tianeptine]]','Opioid-like: tolerance, then chills, sweating, muscle pain and anxiety when it wears off. Users may take about 100 times the medical dose','No lawful US product. The DEA proposed Schedule I on 8 July 2026'],
   ['[[^ketamine]], [[esketamine]]','Dissociation, tolerance, bladder pain','Schedule III. Esketamine is boxed for abuse and misuse'],
   ['Dextromethorphan','Euphoria first, then distorted senses, then full dissociation as the dose climbs','Sold in cough medicines'],
   ['[[^bupropion]]','Tablets crushed and snorted or injected. A weaker cocaine-like high, and **seizures**','Prescription only']],'',true),
  li(['Early refills, lost prescriptions, several prescribers.','"Supplements" from petrol stations or websites: Zaza, Tianaa, Neptune\'s Fix, Pegasus, TD Red.','Skin ulcers that do not heal (bupropion injection).'],'Clues'),
  p('[[^zuranolone]] is Schedule IV. In studies its abuse potential was like that of alprazolam.'),
  call('exam','Opioid-like withdrawal in someone who only admits to a "mood supplement": think **tianeptine**.')],['oatiarev','oabupmis','oadxm','oabupxl'],['tianeptine','ketamine','esketamine','bupropion','zuranolone','dextromethorphan-bupropion']),
 S('thyroid-risk','Thyroid hormone: risks and tests',[
  p('Most harm is simply **too much hormone**. The patient is anxious, shaky, sweaty and awake at night. That can be mistaken for the illness you are treating.'),
  defs([['Heart','Fast pulse, angina, atrial fibrillation. Older people and those with heart disease start with much less.'],['Bone','Density falls with long over-replacement. One review advises a bone density scan every 2 years in postmenopausal women.'],['Diabetes','Sugar control can worsen.'],['Adrenal','Uncorrected adrenal insufficiency is a contraindication: the hormone can trigger a crisis.'],['Weight loss','**Boxed: not for this.** Large doses can be life-threatening, above all with stimulant-like drugs.']],'Where the harm shows'),
  h('When to test the thyroid in depression'),
  p('Canadian guidance recommends TSH and a blood count as low-cost tests for treatable causes of low mood and energy, although direct evidence is limited. One study questioned whether screening every patient with depression helps. The firm rule is the one for treatment: **test before you add thyroid hormone, and while it continues.**'),
  p('For T3 add-on, one review rechecks at 3 months, then every 6 months or at least once a year.'),
  p('On [[lithium]], check thyroid function at baseline, at about 6 months, then at least yearly. The lithium drug page also gives closer schedules.')],['dt3','sscanmat','oatsh'],THY.concat('lithium')),
 S('serotonin-bp','Serotonin syndrome and high blood pressure',[
  p('Two questions for each drug: does it raise serotonin signalling, and does it raise blood pressure?'),
  tb('Quick sort',['Drug','Serotonin syndrome','Blood pressure'],[
   ['Mirtazapine, trazodone, gepirone','Yes, mainly with a second serotonergic drug','Trazodone: can fall on standing. The label also reports high pressure in some inpatients'],
   ['Dextromethorphan-bupropion','Yes','Can rise'],
   ['Bupropion','Not serotonergic itself','**Can rise**, more with a nicotine patch'],
   ['Reboxetine','Reported','Up or down, with a fast pulse'],
   ['Ketamine, esketamine','Not a listed effect; still check the full drug list','**Rises after each dose**'],
   ['Mianserin','Reported in overdose','Can fall on standing'],
   ['Nefazodone','Possible: it blocks serotonin reuptake','Can fall on standing'],
   ['Tianeptine','Dangerous reaction with irreversible MAOIs','Severe rise with irreversible MAOIs']],'',true),
  p('In one stop-smoking trial, blood pressure rose newly in 6.1% of people on bupropion plus a nicotine patch, 2.5% on bupropion alone and 3.1% on placebo.'),
  p('**Nine of the 14 have an MAOI ban with a drug-free gap.** The five without one are zuranolone, the two thyroid hormones, ketamine and esketamine. Even so, an MAOI with esketamine may raise blood pressure. Linezolid and IV methylene blue count as MAOIs.'),
  call('emergency','**Any of these** after a serotonergic drug was added, raised or taken in excess: clonus, tremor with brisk reflexes, or agitation and sweating with inducible or eye clonus. Stop all serotonergic drugs, call for senior help, follow the hospital protocol or poison centre. High temperature or rigidity means severe: cooling and benzodiazepines are standard. **Severe headache with very high blood pressure** on an MAOI mix is a hypertensive crisis: same call, same speed.')],['sshunter','oabupxl','oatrzlbl'],['mirtazapine','trazodone','gepirone','dextromethorphan-bupropion','bupropion','reboxetine','ketamine','esketamine','mianserin','nefazodone','tianeptine']),
 S('overdose','Overdose, drug by drug',[
  call('emergency','**Any overdose: call for senior help, follow the hospital protocol or poison centre.** Airway first, then ECG, glucose and a paracetamol level. Assume that more than one drug was taken.'),
  tb('What to look for',['Drug','Picture','Trap'],[
   ['Bupropion (also in the combination)','**Seizures**, fast pulse, agitation, tremor. In large doses a wide QRS, long QT and collapse','Seizures usually start at 2 to 8 hours but can take **up to 24 hours**. Observe at least 24 hours. With the combination, dextromethorphan adds dissociation and serotonin toxicity'],
   ['Trazodone','Drowsiness, low blood pressure, long QT; also seizures, breathing arrest, priapism. Deaths have occurred with other sedatives','QTc rose over about 5 hours in one report. Repeat the ECG'],
   ['Mirtazapine','Often mild: drowsy, fast pulse','Deep coma means another drug until proved otherwise'],
   ['Mianserin','Drowsiness, vomiting, seizures, coma, arrhythmia, serotonin toxicity. No flumazenil in a mixed overdose','Watch at least 6 hours, 24 if there are symptoms'],
   ['Tianeptine','Falling consciousness and **slow breathing**, like an opioid','Pupils can be small or large. Slow breathing: support the airway and give [[naloxone]] by protocol. It has reversed toxicity in case reports but not always, so keep watching. Check QRS and QTc'],
   ['Reboxetine','Anxiety, low pressure on standing or high pressure','Watch the heart, above all if other drugs were taken'],
   ['Ketamine, esketamine','Deep sedation, slow or absent breathing','Worse with sedatives'],
   ['Zuranolone','Deep sleepiness, confusion','Worse with alcohol or other sedatives'],
   ['Gepirone','Expect QT prolongation','ECG and electrolytes'],
   ['Nefazodone','Nausea, vomiting, drowsiness','Other drugs are often involved'],
   ['Levothyroxine, liothyronine','Agitation, fast pulse, sweating, fever; rarely seizures, shock, coma or stroke','**Signs can be delayed by days.** A well patient on day 1 is not cleared by that alone']],'',true),
  li(['Support airway, breathing and circulation. There is no antidote for most of these drugs.','Seizures: a benzodiazepine is the standard treatment.','Wide QRS after bupropion: sodium bicarbonate is used, but the response can be poor. One suggested reason is that bupropion disturbs gap junctions between heart cells and not only sodium channels.','Low blood pressure: IV fluid first, then a vasopressor.','Bupropion can cause clonus and brisk reflexes, so it can look like serotonin syndrome.','Thyroid hormone: supportive care; a beta blocker is the usual choice for symptoms if not contraindicated.','Long QT: continuous ECG, correct potassium and magnesium; magnesium is the standard treatment for torsades.','Once medically safe, assess suicide risk before discharge.'],'Principles'),
  call('key','Two that fool you: **bupropion** (late seizure) and **levothyroxine** (late everything).')],['oalbup','oabupgap','oabupxl','oawtraz','oatrcase','oalmir','oaberl','oatiarev','oatiatox','oatiacase','oalthy','oatrzlbl','oacyt','oanefl'],['bupropion','trazodone','mirtazapine','mianserin','reboxetine','tianeptine','ketamine','levothyroxine','esketamine','zuranolone','gepirone','nefazodone','liothyronine','dextromethorphan-bupropion'])]},
{title:'Using them',sections:[
 S('choosing','Matching a profile to a problem',[
  p('These rows are study questions. They show how a profile points one way and a danger points the other.'),
  tb('The pull and the push',['Situation','Profile that fits','Check first'],[
   ['Poor sleep and weight loss','[[^mirtazapine]]','Later weight gain, fever'],
   ['Sexual side effects on an SSRI','[[^bupropion]], added or instead. Also mirtazapine','Seizure risk'],
   ['Wants to stop smoking','[[^bupropion]]: about 6 to 8 more quitters per 100 people','Varenicline works better. Blood pressure with a patch'],
   ['Low energy, poor concentration','[[^bupropion]] is one of the drugs CANMAT names for cognition','Insomnia, anxiety'],
   ['Epilepsy or an eating disorder','Not bupropion, not the combination','Past history counts too'],
   ['Liver disease','Not nefazodone. In severe disease, not gepirone ER or mianserin','Each drug\'s liver advice; several need lower doses or are best avoided'],
   ['Long QT','Not [[gepirone]]. Care with trazodone and mianserin','ECG, potassium']],'',true),
  p('**What the guidelines say.** CANMAT 2023 puts bupropion among its 17 first-line drugs and dextromethorphan-bupropion second line. A family medicine summary of it lists bupropion and mirtazapine among the most effective. When NICE advises an antidepressant, an SSRI is the usual first choice. For less severe depression it does not offer antidepressants routinely as the first treatment.'),
  call('key','Choose by the symptom, then veto by the danger.')],['sssexrev','oacochs','sscanmat','oaafp','ssnice','ssnicebmj'],['mirtazapine','bupropion','nefazodone','gepirone','trazodone','mianserin','dextromethorphan-bupropion']),
 S('resistant','When the first drug fails',[
  p('**Treatment-resistant** usually means that at least **2 antidepressants**, each at a proper dose for long enough, have not worked. CANMAT keeps "difficult to treat" for depression that has outlasted many standard treatments. NICE says to check the diagnosis, adherence, and social and physical problems first.'),
  tb('Switch or add? (CANMAT 2023)',['Think switch','Think add'],[['No response at all, or side effects that bother the patient','Partial response, and the drug is well tolerated']]),
  tb('Add-ons by line (CANMAT 2023)',['Line','Drugs'],[
   ['First','[[^aripiprazole]], [[brexpiprazole]]'],
   ['Second','[[^quetiapine]] XR, [[olanzapine]], risperidone, [[cariprazine]], [[lithium]], **T3**, **bupropion**, **mirtazapine or mianserin**, IV ketamine, esketamine, modafinil']]),
  p('**What the trials found**'),
  li(['**STAR*D:** a re-analysis gives remission of 25.5% at step 1, then 21.3%, 13.2% and 10.4%. Adding bupropion at step 2 gave 25.0%. At step 3, adding T3 gave 18.9% and lithium 12.1%. (The original paper used a different count: 24.7% and 15.9%, not a significant difference.)','**VAST-D** (1,522 veterans, 12 weeks): remission 28.9% adding aripiprazole, 26.9% adding bupropion, 22.3% switching to bupropion. Only aripiprazole against the switch was a clear difference.','**MIR** (480 people in UK general practice): mirtazapine added to an SSRI or SNRI gave no clear benefit and more side effects.'],''),
  p('**Esketamine** is second line in CANMAT. NICE does **not** recommend it for the NHS: the long-term and cost evidence was too uncertain.'),
  p('Drugs are not the only step. NICE also offers adding or changing a psychological therapy, and ECT is one of its further-line options.'),
  call('exam','The original STAR*D total of 67% was a theoretical sum. The re-analysis found 35%.')],['sscanmat','ssstard','oavast','oamir','oata','oanicef','oanier'],['bupropion','mirtazapine','mianserin','liothyronine','ketamine','esketamine','aripiprazole','brexpiprazole','quetiapine','olanzapine','cariprazine','lithium']),
 S('combos','Two antidepressants together',[
  p('The logic is simple: add a second mechanism. The evidence is mixed. In a meta-analysis of 39 trials, combinations beat one drug, but the lead shrank after a correction for missing trials.'),
  tb('The two pairs you will meet',['','Bupropion + SSRI','Mirtazapine or mianserin + SSRI or SNRI'],[
   ['Idea','Noradrenaline and dopamine added to serotonin','Release goes up while reuptake is blocked'],
   ['Pooled result','Not better overall. A small signal in non-responders','Better than one drug'],
   ['Big single trials','CO-MED: no better than escitalopram alone as a first step','CO-MED: venlafaxine + mirtazapine no better, with more side effects. MIR: no clear benefit'],
   ['Also useful for','Sexual side effects of the SSRI','Sleep and appetite']],'',true),
  p('**The interaction to remember:** bupropion strongly inhibits **CYP2D6**. The label warns that [[paroxetine]], [[fluoxetine]], [[sertraline]] and [[venlafaxine]] may need lower doses. So may [[metoprolol]].'),
  call('caution','Two drugs mean two sets of side effects and two drugs to stop later. Agree on a date to review.')],['sscombo','oacomed','oamir','sssexrev'],['bupropion','mirtazapine','mianserin','paroxetine','fluoxetine','sertraline','venlafaxine']),
 S('session','A ketamine or esketamine treatment day',[
  p('The drug is quick. The day is not. Plan staff, a quiet room and a ride home before the patient arrives.'),
  flow('From door to door',[['Before','Blood pressure, new illness, new medicines, alcohol and drugs, pregnancy. Check the driver. For the spray: no food for 2 hours, no drink for 30 minutes.'],['Explain','Things may look, sound or feel strange. It passes. Tell the patient that staff will stay near.'],['Dose','The patient sprays under supervision, with 5 minutes between devices. Ketamine runs over 40 minutes.'],['Peak','Spray: blood pressure again at about 40 minutes. Infusion: monitor throughout. Keep noise and questions low.'],['Watch','At least 2 hours after esketamine, with pulse oximetry. At least 1 hour after a ketamine infusion.'],['Home','Only when awake, steady and with pressure coming down. Ask about suicidal thoughts. No driving until the next day.']]),
  {type:'monitoring',tracks:['session']},
  p('For esketamine, the label says to weigh the risk if pressure is already above 140/90. Ketamine is contraindicated if a big rise in pressure would be a serious hazard.'),
  p('In an interview study, patients on oral esketamine asked for clear warning about the experience, privacy, music and somebody in the room.'),
  call('exam','Not for esketamine: aneurysmal vascular disease, arteriovenous malformation, or a past bleed in the brain. **Why? The pressure rises.**')],['oaketc','oaprac'],RAPID),
 S('ppd','Postpartum depression and zuranolone',[
  p('Start with the usual care. US obstetric guidance puts psychotherapy, medication or both first, with an SSRI as the first medicine, often sertraline or escitalopram. **Zuranolone is an option mainly for severe illness.** One review also allows moderate illness, or when a fast effect is needed.'),
  tb('Zuranolone in one table',['Question','Answer'],[
   ['Who was studied?','Women with severe postpartum depression. The trials left out bipolar disorder, psychosis, past suicide attempt and active suicidal thoughts or risk, and ACOG advises against zuranolone in these'],
   ['Course','One evening dose for **14 days**, with fatty food. Alone or with an antidepressant'],
   ['How fast?','Better than placebo from **day 3**'],
   ['How much?','At day 15 the depression score fell by 15.6 points, against 11.6 on placebo'],
   ['How long?','Followed to day 45. Nothing firm is known after that'],
   ['Contraception','During the course and for 1 week after it'],
   ['Breastfeeding','Little gets into milk. Effects on the baby have not been studied, so it is a shared decision'],
   ['Age','From 15 years in the US since November 2026'],
   ['After each dose','No driving or hazardous tasks for at least 12 hours (boxed warning). ACOG adds: no caring for the baby alone in that time, including feeding, changing and bathing, so arrange another adult']],'',true),
  p('Reviews allow moderate to severe illness. The ACOG update (published October 2025) is narrower: consider it after birth, within 12 months of delivery, for severe depression that began in the third trimester or within 4 weeks of birth.'),
  call('emergency','**Confusion, odd beliefs about the baby or thoughts of harm after childbirth** may be postpartum psychosis. That is an emergency for senior and psychiatric help now, not a case for a 14-day course.')],['oaccjm','oasky','oazrev','oappi','oaz15','oasmfm'],['zuranolone','sertraline','escitalopram']),
 S('interactions','Interactions and washouts',[
  p('Most trouble comes from three places: MAOIs, liver enzymes and sedatives.'),
  {type:'interactions',caption:'The pairs to know by heart'},
  tb('The CYP map',['Enzyme','Blocks it','Depends on it'],[
   ['CYP2D6','**Bupropion**, also in the combination','Dextromethorphan, and mirtazapine in part'],
   ['CYP3A4','**Nefazodone**','[[^gepirone]], [[zuranolone]], [[trazodone]], [[reboxetine]], mirtazapine in part'],
   ['CYP2B6','','[[^bupropion]], [[ketamine]] and [[esketamine]] (with CYP3A4)'],
   ['None','','[[^tianeptine]]']]),
  tb('MAOI gaps',['Drug','After an MAOI','Before an MAOI'],[
   ['Bupropion, mirtazapine, trazodone, gepirone, dextromethorphan-bupropion','14 days','14 days'],
   ['Nefazodone','14 days','At least 7 days'],
   ['Mianserin','2 weeks','1 to 2 weeks'],
   ['Reboxetine','At least 2 weeks','Not stated in our entry'],
   ['Tianeptine (France)','2 weeks','24 hours']]),
  p('**Gene tests.** The 2023 CPIC guideline gives dose advice for CYP2D6, CYP2C19 and CYP2B6, but its drugs are the SSRIs, the SNRIs, vilazodone and vortioxetine, not the ones in this chapter. CANMAT does not recommend routine test panels. They may help to explain odd side effects or a poor response.')],['oacpic','sscanmat'],ALL),
 S('before','Before the first dose and while on treatment',[
  p('Start with the same four questions for everyone: **bipolar disorder, suicidal thoughts, the last antidepressant and its stop date, and what else the patient takes.** Then go to the track for the drug. Some checks come before the first dose, some during treatment, and some only when a symptom appears. Know which is which: a routine count belongs to mianserin, a symptom-led count to mirtazapine.'),
  {type:'monitoring',tracks:['mood','seizure','heart','blood','thyroid','safety']},
  p('Before any ketamine or esketamine: ask about aneurysm or other vascular malformation and past bleeding in the brain (esketamine is contraindicated), and about any condition where a sharp rise in blood pressure would be dangerous (ketamine is contraindicated).'),
  call('pearl','One question that is easy to forget before bupropion: "Have you **ever** had bulimia or anorexia?" Ask it of men too.')],[],ALL),
 S('special','Special groups, and ECT',[
  p('Tap a group. Each line is a short form of the drug entry.'),
  {type:'special'},
  li(['**Older adults:** the 2023 Beers Criteria ask for caution and sodium checks with mirtazapine, when starting and at dose changes. Separately, in this app\'s ratings trazodone is the one rated high for blood pressure drops on standing, so think of falls.','**Under 18:** since 13 November 2026 the US label of zuranolone covers postpartum depression from age 15.','**Breastfeeding a healthy, full-term baby:** the NHS specialist service accepts mirtazapine and trazodone with caution, but prefers an SSRI or a tricyclic. Watch for irritability, drowsiness, gut symptoms, poor feeding and poor weight gain.','**ECT:** bupropion may lengthen the seizure, and status epilepticus has been reported. Some teams lower or stop it first. Trazodone has little effect on seizure length. Tell the anaesthetist about every drug.'],'Points to add')],['tmbeers','oaz15','oaspsb','tmect'],ALL),
 S('stopping','How long, and how to stop',[
  p('**How long:** CANMAT advises 6 to 12 months after remission, and 2 years or more when recurrence is likely. How long to keep an **add-on** is not known.'),
  tb('Stopping, drug by drug',['Drug','What to expect','How'],[
   ['[[^bupropion]], [[mirtazapine]]','CANMAT rates the risk of withdrawal symptoms as low. Another review calls it unclear, because there are only case reports','Step down where possible. Bupropion for seasonal depression: 300 to 150 mg before stopping'],
   ['[[^trazodone]]','A discontinuation syndrome is on the label','Taper'],
   ['[[^tianeptine]]','Anxiety, muscle pain, poor sleep. Opioid-like after high doses','Over 7 to 14 days at label doses. Misuse needs specialist help'],
   ['[[^zuranolone]]','Mild to moderate symptoms when healthy people stopped after 6 to 7 days','A 14-day course, then stop'],
   ['Thyroid add-on','No clear guidance found','Specialist decision, with thyroid tests']],'',true),
  p('In general: taper over weeks to months, leaving longer between dose cuts towards the end. After less than 4 weeks of treatment, a faster taper of 2 weeks or less can be used. Paroxetine and venlafaxine are the ones rated high for withdrawal.'),
  p('**Switching from mirtazapine:** NHS advice is a cross-taper over 2 to 4 weeks to most other antidepressants. The exceptions are the MAOIs, which need a drug-free gap.'),
  call('caution','Suicide risk rises in the month after stopping, too. Book a visit **after** the last tablet.')],['sscanmat','tmhens','oaspsm'],['bupropion','mirtazapine','trazodone','tianeptine','zuranolone'])]},
{title:'Review',sections:[
 S('cases','Six short cases',[
  cs('A 23-year-old woman with depression wants a tablet that will not cause weight gain. She mentions that she had bulimia at 17.','The profile says bupropion. The history says no. **Past bulimia is a contraindication**, and so it is for the dextromethorphan combination.'),
  cs('A man took 30 bupropion tablets 3 hours ago. He feels well, his ECG is normal and he wants to go home.','He stays for **at least 24 hours**, because seizures can come that late. Senior help, a monitored bed with IV access, repeat ECGs, a paracetamol level and the poison centre. Assess suicide risk and capacity; feeling well does not clear him.'),
  cs('A woman has taken mirtazapine for 2 weeks. She has a fever and mouth ulcers.','**A white cell count today.** If it is low, stop mirtazapine; fever with a low neutrophil count is an emergency. In the trials, the three cases of agranulocytosis or severe neutropenia began on days 9, 14 and 61.'),
  cs('A man finishes his esketamine session. After 70 minutes he feels normal and wants to drive to work.','No to both. Observation is **at least 2 hours**, and driving waits until the next day after restful sleep.'),
  cs('A man arrives drowsy with slow breathing. In his bag is a bottle of a "mood and focus" product from a petrol station.','Think **tianeptine**, but also other opioids and sedatives. Support the breathing first, call for senior help and the poison centre, and give naloxone as the hospital protocol directs for opioid-like toxicity. In tianeptine case reports it has not always worked. Check an ECG.'),
  cs('A patient on nefazodone is started on simvastatin by another clinic. A month later his thighs ache and his urine is dark.','Nefazodone blocks **CYP3A4** and simvastatin rises about 20 times. Suspect muscle breakdown, which can damage the kidneys: **get senior help now**, hold the simvastatin, and check CK, kidney function and liver tests at once. Dark urine can also mean nefazodone liver injury: stop nefazodone if that is suspected.')],['oalbup'],['bupropion','dextromethorphan-bupropion','mirtazapine','esketamine','tianeptine','nefazodone']),
 S('mustknow','Ten points to keep',[
  p('Read these the night before. One date to add: since November 2026 the US label of [[zuranolone]] starts at age 15.'),
  {type:'mustknow'},
  p('If you keep only one line for each of the older tablets: bupropion and **seizures**, mirtazapine and **weight**, trazodone and **priapism**, nefazodone and the **liver**. Then add two with special regulatory limits: esketamine in its restricted programme, and tianeptine, which no lawful US medicine or supplement contains.')],['oaz15'],ALL),
 S('mnemonics','Memory hooks',[
  p('Made up for this app. Cover the right-hand side and say each word aloud. If a letter will not come back, open that drug above and read its key points once more. The two worth most in an exam are the list of who must not take [[bupropion]] and the list of unusual boxed warnings. The bupropion hook leaves out one item: no second bupropion product. The esketamine hook helps you recall the session steps. It is not a full bedside checklist: it leaves out contraindications, pulse oximetry and fitness for discharge.'),
  {type:'mnemonics'}],[],['bupropion','esketamine'])]}]};
