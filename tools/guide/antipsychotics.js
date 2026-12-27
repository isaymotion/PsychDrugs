// Study guide text: antipsychotics. Written for this app from the reviewed entries (`from`) and the open sources in build_guides.js (`src`). No book text.
const p=t=>({type:'p',text:t}),h=t=>({type:'h',text:t}),li=(items,title,ordered)=>({type:'list',items,title,ordered}),defs=(items,title)=>({type:'defs',items,title}),
 call=(kind,text,title)=>({type:'callout',kind,text,title}),tb=(caption,head,rows,note,wide)=>({type:'table',caption,head,rows,note,wide}),flow=(title,steps)=>({type:'flow',title,steps}),cs=(text,point)=>({type:'case',text,point}),
 S=(id,title,blocks,src,from)=>({id,title,blocks,src:src||[],from:from||[]}),
 N=(...a)=>Object.assign(S(...a),{draft:true}); // added after Isay's review of the guide: draft until she approves it
module.exports={cls:'antipsychotics',intro:'This guide takes you from how antipsychotics work to how they are used on the ward. Read it once from top to bottom, then come back to single sections. Tap a drug name for its full page.',
objectives:['Explain the wanted and unwanted effects of D2 blockade with the dopamine pathways','Place each drug in its family and say what sets it apart','Recognise dystonia, akathisia, parkinsonism, tardive dyskinesia and NMS, and know the first step for each','Plan baseline tests and follow-up for any antipsychotic, and for clozapine','Say when a trial has failed, and when to think of clozapine'],
parts:[
{title:'How they work',sections:[
 S('uses','What antipsychotics are used for',[
  p('Schizophrenia is the core use, but the class reaches much further: mania, bipolar depression, add-on treatment in major depression, tics, and irritability in autism. The labelled uses differ from drug to drug, so check before you assume.'),
  tb('Labelled uses worth knowing',['Use','Drugs'],[
   ['Schizophrenia','Nearly all. Not [[pimavanserin]], [[pimozide]] or [[droperidol]]'],
   ['Treatment-resistant schizophrenia','[[clozapine]]'],
   ['Recurrent suicidal behaviour in schizophrenia or schizoaffective disorder','[[clozapine]]'],
   ['Mania or mixed episodes','[[aripiprazole]], [[asenapine]], [[cariprazine]], [[chlorpromazine]], [[iloperidone]], [[olanzapine]] (also with samidorphan), [[quetiapine]], [[risperidone]], [[ziprasidone]]. In the UK, [[zuclopenthixol]] acetate for acute psychosis including mania'],
   ['Bipolar depression','[[cariprazine]], [[lumateperone]], [[lurasidone]], [[quetiapine]], and [[olanzapine]] only with fluoxetine'],
   ['Add-on to an antidepressant in major depression','[[aripiprazole]], [[brexpiprazole]], [[cariprazine]], [[lumateperone]], [[quetiapine]] XR'],
   ['Treatment-resistant depression','[[olanzapine]] with fluoxetine'],
   ['Agitation in Alzheimer dementia','[[brexpiprazole]], not for as-needed use'],
   ['Parkinson disease psychosis','[[pimavanserin]]'],
   ['Tourette disorder','[[aripiprazole]], [[haloperidol]], [[pimozide]]'],
   ['Irritability in autism','[[aripiprazole]], [[risperidone]]']],'US labels unless the drug page says otherwise.')],[],
  ['aripiprazole','asenapine','brexpiprazole','cariprazine','chlorpromazine','clozapine','haloperidol','iloperidone','lumateperone','lurasidone','olanzapine','pimavanserin','pimozide','quetiapine','risperidone','ziprasidone','zuclopenthixol','olanzapine-samidorphan']),
 S('pathways','Dopamine pathways: one block, four results',[
  p('Almost every antipsychotic lowers signalling at the **dopamine D2 receptor**. The drug cannot choose where it does this. The same block that eases voices also stiffens muscles and lets prolactin rise.'),
  {type:'pathways',caption:'What happens in each pathway'},
  p('The mesolimbic story is a simplification. Newer imaging work puts much of the extra dopamine in the **dorsal (associative) striatum**. Learn the pathways as a map for side effects first, and as a theory of psychosis second.'),
  call('key','Positive symptoms ease with D2 blockade. Negative and cognitive symptoms are helped much less.')],['dap','dap2','gmcc','gcor']),
 S('occupancy','How much D2 block is enough',[
  p('In one PET study of 22 people with first-episode schizophrenia on low-dose haloperidol, the effects appeared in order as more receptors were occupied.'),
  tb('D2 occupancy and what became more likely',['Occupancy','What to expect'],[['Above about 65%','Clinical response'],['Above about 72%','Raised prolactin'],['Above about 78%','Extrapyramidal side effects']],'One small study with one drug. It is a way of thinking, not a dosing tool.'),
  p('The gap between response and EPS is narrow. This is why raising the dose beyond the usual range often adds side effects without adding benefit. With [[risperidone]], for example, doses above 6 mg a day added no benefit and more EPS.'),
  p('Some drugs do not follow these limits. [[^clozapine]] and [[quetiapine]] bind D2 weakly, and **partial agonists** occupy many receptors but still pass on some signal.')],['kapur'],['risperidone','clozapine','quetiapine']),
 S('partial','Partial agonists: turning down, not off',[
  p('[[^aripiprazole]], [[brexpiprazole]] and [[cariprazine]] are D2 partial agonists. Where dopamine signalling is high they lower it. Where it is low they supply a little. The result is little prolactin rise and usually modest EPS.'),
  p('The price is **akathisia**. It is common with aripiprazole, the main problem with cariprazine, and less of a problem with brexpiprazole.'),
  call('caution','Ask directly about gambling, shopping, eating and sexual urges on aripiprazole and brexpiprazole. Patients rarely link these to a tablet.')],[],['aripiprazole','brexpiprazole','cariprazine']),
 S('serotonin','Serotonin: 5-HT2A and 5-HT1A',[
  p('Most second-generation drugs block **5-HT2A** as well as D2. This pairing goes with less EPS, and with a smaller prolactin rise, than D2 block alone. It is a tendency, not a guarantee: [[risperidone]] blocks both and still raises prolactin a lot.'),
  p('5-HT2A block is not free. It has been linked to more food intake and weaker glucose uptake by muscle.'),
  p('[[^aripiprazole]], [[brexpiprazole]], [[cariprazine]] and [[lurasidone]] are also partial agonists at **5-HT1A**, a receptor linked to relief of anxiety and low mood.')],['apx','fmet'],['risperidone','aripiprazole','brexpiprazole','cariprazine','lurasidone']),
 S('mood','Why some also treat mood',[
  p('Lower dopamine signalling is thought to help mania, and most drugs in the class that were tested for mania have the label. Depression is different: only some drugs work, and probably for different reasons.'),
  li(['[[^quetiapine]]: its metabolite **norquetiapine** blocks the norepinephrine transporter and is a 5-HT1A partial agonist.','[[^lurasidone]]: strong 5-HT7 block and 5-HT1A partial agonism.','[[^cariprazine]]: a D2 and D3 partial agonist that prefers D3.','[[^lumateperone]]: likely 5-HT2A block with D2 partial agonism.']),
  call('exam','These are proposed explanations. The label tells you which drugs work in bipolar depression. The receptor list does not.')],[],['quetiapine','lurasidone','cariprazine','lumateperone']),
 S('receptors','Beyond D2: receptors explain the side effects',[
  {type:'receptors',caption:'From receptor to effect'},
  p('[[^pimavanserin]] acts mainly at **5-HT2A** and hardly touches dopamine. It is used only for Parkinson disease psychosis.'),
  p('[[^xanomeline-trospium]] takes another road: xanomeline is thought to stimulate **M1 and M4 muscarinic receptors** in the brain, while trospium blocks muscarinic effects in the body. It was approved for schizophrenia in 2024 and does not block dopamine.')],['mxan'],['olanzapine','haloperidol','iloperidone','pimavanserin','xanomeline-trospium'])]},
{title:'The drugs',sections:[
 S('families','The families, and what the evidence says',[
  {type:'families'},
  p('First-generation drugs are often sorted by **potency**, meaning how many milligrams are needed. As a tendency, high-potency drugs cause more EPS, and low-potency drugs cause more sedation, low blood pressure and anticholinergic effects.'),
  p('The labels "first" and "second" generation hide large differences inside each group. A network meta-analysis of 402 trials and 32 drugs found that differences in **benefit** were mostly gradual, while differences in **side effects** were marked. Clozapine, amisulpride, olanzapine and risperidone were among those that worked better than many others.'),
  call('key','Choose mostly by side-effect profile. The clear exception is treatment resistance, where clozapine stands apart.')],['huhn'],['clozapine','amisulpride','olanzapine','risperidone']),
 S('grid','The whole class compared',[p('Use this table to rule drugs in or out for the patient in front of you. Then open the drug page.'),{type:'grid',caption:'Side-effect levels'},p('To drill it one column at a time, use *Compared* on the class page.')]),
 S('equiv','Dose equivalents: comparing doses across drugs',[
  p('A dose equivalent answers one question: how many milligrams of drug B do about the same work as a given dose of drug A? The old yardstick is **chlorpromazine 100 mg a day**. Newer tables use **olanzapine 1 mg a day**.'),
  p('There is no gold standard. Four methods are in use, and they give different numbers for the same drug.'),
  defs([['Minimum effective dose','The lowest dose that beat placebo in fixed-dose trials. It comes from trials in acute schizophrenia, so it does not apply to first-episode, stable or treatment-resistant patients. It says nothing about side effects.'],
   ['Classical mean dose','The average dose doctors reached in flexible-dose trials. It depends on the dose range each trial allowed.'],
   ['Expert consensus','43 experts from 18 countries were asked what dose matches olanzapine 20 mg a day. It is opinion, and it assumes doses scale in a straight line.'],
   ['Defined daily dose (DDD)','A WHO unit for counting drug use. It was never meant to show equal effect. Use it only when nothing better exists.']],'The four methods'),
  tb('Oral dose equivalents, mg a day',['Drug','Equals chlorpromazine 100 mg (minimum effective dose)','Equals olanzapine 1 mg: consensus','Mean dose','DDD'],[
   ['[[^chlorpromazine]]','100','30.3','38.9','30'],['[[^haloperidol]]','1.6','0.5','0.74','0.8'],['[[^fluphenazine]]','No figure','0.6','No figure','1'],['[[^trifluoperazine]]','No figure','1','No figure','2'],
   ['[[^perphenazine]]','No figure','1.49','No figure','3'],['[[^thioridazine]]','No figure','25','No figure','30'],['[[^risperidone]]','0.8','0.3','0.38','0.5'],['[[^paliperidone]]','1.2','0.45','No figure','0.6'],
   ['[[^olanzapine]]','3','1','1','1'],['[[^quetiapine]]','60','37','32.3','40'],['[[^aripiprazole]]','4','1.49','1.41','1.5'],['[[^ziprasidone]]','16','8','7.9','8'],
   ['[[^lurasidone]]','16','No figure','No figure','6'],['[[^asenapine]]','4','No figure','0.89','2'],['[[^amisulpride]]','No figure','34.5','38.3','40'],['[[^clozapine]]','120, very uncertain','20','30.6','30']],
   'Figures as printed in the two source papers. For brexpiprazole, cariprazine and lumateperone, the sources read give no agreed figure.',true),
  p('Look at [[quetiapine]]: the dose that equals olanzapine 1 mg is 20 mg by the minimum effective dose method and 40 mg by DDD. A table can tell you roughly where a dose sits. It cannot tell you the exact dose.'),
  call('caution','Use these tables to compare doses roughly, for example when you read a chart or a study. Do not use them as a formula to convert a patient from one drug to another. When switching, start from the new drug\'s own dosing and go by response and side effects.')],
 ['eq14','eq16','eqg'],['chlorpromazine','haloperidol','fluphenazine','trifluoperazine','perphenazine','thioridazine','risperidone','paliperidone','olanzapine','quetiapine','aripiprazole','ziprasidone','lurasidone','asenapine','amisulpride','clozapine']),
 S('fga-high','High-potency first-generation drugs',[p('Potent D2 block, little sedation from most, and the most EPS. Raised prolactin is common. [[^haloperidol]] is the one you will meet most often.'),{type:'drugs',group:'fga-high'},
  call('caution','[[^haloperidol]] is contraindicated in Parkinson disease and dementia with Lewy bodies.')],[],['haloperidol','fluphenazine','flupenthixol','droperidol','pimozide']),
 S('fga-mid','Mid-potency first-generation drugs',[p('These sit between the two ends. [[^zuclopenthixol]] is sedating and comes as a short-acting acetate injection as well as a depot. Inhaled [[loxapine]] can cause bronchospasm.'),{type:'drugs',group:'fga-mid'}],[],['zuclopenthixol','loxapine']),
 S('fga-low','Low-potency first-generation drugs',[p('Expect sedation and a drop in blood pressure on standing. [[^thioridazine]] is second-line only because of dose-related QTc prolongation and sudden death.'),{type:'drugs',group:'fga-low'}],[],['chlorpromazine','thioridazine','levomepromazine']),
 S('sga-partial','Second generation: the partial agonists',[p('Often thought of when sedation or prolactin matters most. For weight, [[aripiprazole]] and [[cariprazine]] are rated low and [[brexpiprazole]] moderate. [[^cariprazine]] has a metabolite that lasts 1 to 3 weeks, so side effects can appear late and fade slowly.'),{type:'drugs',ids:['aripiprazole','brexpiprazole','cariprazine']}],[],['aripiprazole','brexpiprazole','cariprazine']),
 S('sga','Second generation: the other drugs',[
  li(['**Most weight gain after clozapine:** [[olanzapine]]. Adding samidorphan lessens it but does not remove it, and that combination must never be given with opioids.','**Highest prolactin:** [[risperidone]] and [[paliperidone]], with [[amisulpride]].','**Least EPS among those used every day:** [[quetiapine]], at the price of sedation and low blood pressure.','**Lighter on weight:** [[lurasidone]] and [[ziprasidone]]. Both must be taken with food.','**Under the tongue:** [[asenapine]]. Swallowed, it is almost useless.','**Slow titration for blood pressure:** [[iloperidone]].','**Goes by kidney function:** [[paliperidone]] and [[amisulpride]].'],'What to remember each one for'),
  {type:'drugs',group:'sga',not:['aripiprazole','brexpiprazole','cariprazine','clozapine']}],[],['amisulpride','asenapine','blonanserin','iloperidone','lumateperone','lurasidone','olanzapine','olanzapine-samidorphan','paliperidone','perospirone','quetiapine','risperidone','sertindole','ziprasidone','zotepine']),
 S('new','Newer mechanisms',[{type:'drugs',group:'new'},p('Not every new idea works. **Ulotaront**, which acts at TAAR1, did not beat placebo in two phase 3 trials. **Emraclidine**, an M4 drug, missed its main goal in two phase 2 trials in 2024.'),call('caution','With [[xanomeline-trospium]], think of the bladder, liver, gut and heart rate instead of EPS and weight.')],['bulo','cemra'],['pimavanserin','xanomeline-trospium']),
 S('boxed','Boxed warnings',[{type:'boxed'}],[],['clozapine','droperidol','thioridazine','loxapine','olanzapine'])]},
{title:'Clozapine',sections:[
 S('cloz-why','Clozapine: why and for whom',[
  p('[[^clozapine]] is the drug with proof in **treatment-resistant schizophrenia**, and it lowers recurrent suicidal behaviour in schizophrenia and schizoaffective disorder. The APA guideline recommends it for both, and suggests it when aggression remains a high risk despite other treatment.'),
  p('Its low D2 occupancy explains why EPS and raised prolactin are nearly absent. Its strong H1, muscarinic and alpha-1 block explains sedation, constipation and low blood pressure.'),
  {type:'drugs',ids:['clozapine']}],['apa'],['clozapine']),
 S('cloz-start','Starting, monitoring and restarting clozapine',[
  flow('Starting',[['Check','Baseline ANC at least 1,500/µL, or 1,000/µL in benign ethnic neutropenia. ECG, electrolytes, weight, glucose, lipids, bowel habit and smoking.'],['Start low','12.5 mg once or twice a day.'],['Go slowly','Add 25 to 50 mg a day if tolerated, to 300 to 450 mg a day by the end of 2 weeks. Many services go slower.'],['Take a level','A trough of about 350 ng/mL or more is linked to response. Above 600 ng/mL, side effects and seizures are more common.']]),
  {type:'monitoring',tracks:['clozapine']},
  tb('What the ANC result means (general population)',['ANC per µL','What to do'],[['1,000 to 1,499','Continue. Test 3 times a week until 1,500 or more'],['500 to 999','Interrupt. Haematology consult. Test daily. Resume at 1,000 or more'],['Below 500','**Stop.** Rechallenge only if the benefit outweighs the risk']],'Limits are lower in benign ethnic neutropenia. See the drug page.'),
  tb('After missed doses (label of June 2025)',['Missed','Restart at'],[['1 day','40 to 50% of the previous dose'],['2 days','About 25% of the previous dose'],['Longer','12.5 mg once or twice a day']]),
  p('In the US, the REMS programme ended in June 2025, but the label keeps the same ANC schedule. Local rules still apply, so follow your hospital protocol.')],['icloz'],['clozapine']),
 S('cloz-danger','Clozapine: the dangers to name out loud',[
  defs([['Neutropenia','Highest risk in the first 18 weeks. Fever of 38.5 °C or more: hold clozapine and check the ANC.'],['Myocarditis','Mostly in the first 2 months. Chest pain, fast pulse, fever, breathlessness or a flu-like illness.'],['Constipation and ileus','Can kill. Ask at every visit and treat early. Avoid adding other anticholinergics where possible.'],['Seizures','Dose-related, about 5% by 1 year.'],['Collapse','Low blood pressure, slow pulse and fainting, above all while the dose is rising. **Take great care with benzodiazepines, especially injected ones, during this time**: collapse and respiratory arrest have been reported.']]),
  cs('A 34-year-old man in week 3 of clozapine has a fever, a pulse of 120 and chest discomfort. The team thinks of influenza.','In the first 2 months this is possible **myocarditis**, and fever also calls for an **ANC**. Hold clozapine and assess both today.'),
  cs('A woman stable on clozapine is admitted to a smoke-free ward. A week later she is very drowsy and drooling.','Stopping smoking removes CYP1A2 induction, so her level has **risen**. Reduce the dose and check a level.')],[],['clozapine']),
 S('cloz-rechallenge','After severe neutropenia: can clozapine be restarted?',[
  p('The US label says to **stop** [[clozapine]] when the ANC falls below 500/µL. It generally advises against trying again. It allows an exception when the risk of the illness without clozapine is judged greater than the risk of neutropenia returning, for example when no other treatment is left.'),
  p('If it is tried, a haematology consultation is recommended, the ANC must first be back to 1,500/µL (1,000/µL and at least the person\'s own baseline in benign ethnic neutropenia), and monitoring starts again as for a new patient.'),
  tb('What happened when it was tried',['Report','After neutropenia','After agranulocytosis'],[
   ['UK and Ireland, 2006: 53 people rechallenged after a low white count','20 (38%) had a second fall. In most of them it was more severe and came sooner','Not reported separately'],
   ['Review of published cases, 2012','78 of 112 (70%) could continue','3 of 15 (20%) could continue'],
   ['Pooled cases, 2018','128 of 203 (63%) could continue','3 of 17 (18%) could continue']],
   'The 2006 figures come from the UK and Ireland monitoring registry. The other two rows are published cases, not trials. Failures are less likely to be published, so the true figures may be worse.'),
  call('key','The lower the count fell, the worse the odds. After mild or moderate neutropenia a new trial often works. After agranulocytosis it usually fails.'),
  li(['**A second fall tends to come early.** In the 2012 review the mean was about 4 weeks, although one came after 3 years. Watch most closely from the first day.',
   '**Check that clozapine was the cause.** Benign ethnic neutropenia has its own lower limits in the label, so a low count in that group may not be a reason to stop.',
   '**Lithium or G-CSF** have been added to hold the count up. In reports, 82 of 94 people given lithium and about three quarters of 59 given a colony-stimulating factor, mostly G-CSF, could continue. These are uncontrolled cases, and the decision belongs to a specialist team.',
   '**Rules differ by country.** UK product information still says not to give clozapine again after it was stopped for a low count. In 2025 European regulators moved to ANC-only monitoring with a stop limit of ANC below 1,000/µL. Follow your hospital protocol.'],'Points to know')],
 ['clzl','rdunk','rmanu','rmanu18','rboaz','rgcsf','ruk','reu'],['clozapine'])]},
{title:'Side effects',sections:[
 S('eps','Acute movement side effects',[
  p('Three problems look different, arrive at different times and need different treatment. Name the right one first.'),
  tb('Acute movement side effects',['Problem','When','What you see','First steps'],[
   ['Acute dystonia','About half within 48 hours, 90% within 5 days','Twisted neck, locked jaw, eyes rolled up. Young men are at higher risk','**Anticholinergic**, for example benztropine 1 to 2 mg IM. Throat involvement is an airway emergency'],
   ['Akathisia','Usually within 4 weeks of starting or raising the dose','Inner restlessness, cannot sit still. Often mistaken for anxiety or agitation','Lower the dose or switch. Then propranolol, mirtazapine or a benzodiazepine'],
   ['Parkinsonism','After days to weeks','Tremor, stiffness, slow movement, flat face. Older women are at higher risk','Lower the dose or switch. An anticholinergic is an option, not a routine']],'APA 2020 lists an anticholinergic as one choice for parkinsonism. INTEGRATE 2025 says it is not usually recommended.',true),
  call('caution','Akathisia read as agitation leads to a higher dose, which makes it worse. Before raising the dose, ask: "Do you feel you cannot keep still inside?"'),
  cs('A 22-year-old man received haloperidol IM last night. This morning his neck is pulled to one side and his eyes are fixed upwards. He is frightened.','**Acute dystonia with oculogyric crisis.** Give an IM anticholinergic and check his breathing and voice.')],['eps','apa','int','cpt'],['haloperidol']),
 S('balance','Why anticholinergics help one problem and worsen another',[
  p('In the striatum, dopamine and acetylcholine pull against each other. Block dopamine and acetylcholine gains the upper hand: this fits **dystonia and parkinsonism**, and an anticholinergic restores the balance.'),
  p('**Tardive dyskinesia** is thought to be the opposite state, too much dopamine effect. Taking acetylcholine away then makes it worse.'),
  tb('Early and late are opposites',['','Parkinsonism','Tardive dyskinesia'],[['Timing','Early','Late'],['Movement','Too little, slow','Too much, unasked for'],['Proposed state','Too little dopamine effect','Too much dopamine effect'],['Lowering the antipsychotic','Helps','May worsen it for a while'],['Anticholinergic','Can help','Can worsen it']],'A teaching model. The exact mechanism of tardive dyskinesia is not known.'),
  call('caution','Count every anticholinergic drug, not only benztropine. Clozapine, chlorpromazine, thioridazine and olanzapine, tricyclics and sedating antihistamines all add up to constipation, retention and confusion.')],['cpt','eps'],['clozapine','olanzapine','chlorpromazine','thioridazine']),
 S('td','Tardive dyskinesia',[
  p('Slow, writhing or jerky movements that you did not ask for, mostly of the tongue, lips and face, sometimes of the trunk and limbs. They appear after months or years and may not go away. Older women are at higher risk.'),
  p('**How common:** estimates put it at 20 to 30% of people taking antipsychotics. With second-generation drugs the reported rate is about 0.8 to 3% a year, lower than with the first generation but not zero. Metoclopramide can cause it too.'),
  p('**How it may develop:** after long blockade, D2 receptors are thought to increase in number and sensitivity. VMAT2 inhibitors load less dopamine into vesicles, so less is released onto those receptors.'),
  li(['**Find it:** look at every visit, and use the AIMS on long-term treatment.','**Act on the cause:** review whether the drug is still needed. Expect a possible brief worsening when it is lowered.','**Review anticholinergics:** they can make it worse.','**Switch:** INTEGRATE names clozapine, olanzapine, quetiapine or a partial agonist. The evidence that switching improves it is weak.','**Treat:** APA recommends a VMAT2 inhibitor for moderate to severe or disabling tardive dyskinesia. See [[valbenazine]] and [[deutetrabenazine]].']),
  call('exam','Anticholinergics treat dystonia but can worsen tardive dyskinesia.')],['eps','apa','int','tdspot','tdcar','tdgol','fvmat'],['valbenazine','deutetrabenazine']),
 S('nms','Neuroleptic malignant syndrome',[
  call('emergency','**Fever, rigidity, confusion and unstable vital signs** on an antipsychotic: stop the drug and get medical help now.'),
  p('Rare, now about 0.01 to 0.02% of those treated, but around 10% die. Most cases begin within 2 weeks and nearly all within 30 days. Quick dose rises, high-potency drugs, depots, lithium, dehydration and exhaustion raise the risk.'),
  flow('What is done',[['Stop','Stop the antipsychotic. If a dopamine drug was just withdrawn, that is restarted instead.'],['Support','Fluids, active cooling, correction of electrolytes, close monitoring, usually in intensive care.'],['Confirm','CK and white count are often raised, but a normal value does not rule it out. Look for infection too.'],['Consider drugs','A benzodiazepine, bromocriptine or dantrolene, with specialist advice. ECT has been used when these fail.'],['Wait before restarting','About 2 weeks after the syndrome has fully resolved for an oral drug, and at least 6 weeks for a depot. The count starts at recovery, not at the last dose. Use a different drug, low and slow.']]),
  tb('NMS or serotonin syndrome?',['','NMS','Serotonin syndrome'],[['Trigger','Dopamine blocker, or dopamine drug withdrawn','Serotonergic drug, often two together'],['Muscles','Rigid, slow','Tremor, clonus, brisk reflexes'],['Gut','Not typical','Nausea, vomiting, diarrhoea'],['CK and white count','Often raised','Usually normal']]),
  p('Lethal catatonia can look the same, but weeks of behaviour change usually come first.')],['nms'],['haloperidol']),
 S('metabolic','Weight, glucose and lipids',[
  p('[[^clozapine]], [[olanzapine]] (with or without samidorphan) and [[chlorpromazine]] are rated highest. [[^quetiapine]], [[risperidone]] and [[paliperidone]] sit in the middle. [[^aripiprazole]], [[cariprazine]], [[lurasidone]] and [[ziprasidone]] are lighter.'),
  {type:'monitoring',tracks:['metabolic']},
  p('INTEGRATE asks for more: weight, waist and blood pressure **every week for 6 weeks**, fasting glucose at 4 weeks, all baseline tests again at 3 months, then yearly.'),
  call('caution','Diabetic ketoacidosis has been reported, for example with olanzapine. New thirst, passing a lot of urine, vomiting or drowsiness calls for a glucose check the same day.'),
  li(['Weight up by 5% or more in 3 months: act. Options are a switch, adding metformin, or a GLP-1 receptor agonist.','Starting clozapine, or olanzapine in someone at high cardiometabolic risk: INTEGRATE advises offering **metformin from the start**, after checking kidney function.'],'When to act'),
  cs('A 25-year-old woman on olanzapine has gained 6 kg from 60 kg in 10 weeks. Her voices have gone.','A 10% gain in under 3 months calls for action now, not at the next yearly check. Discuss a switch or adding metformin, and check glucose and lipids.')],['int'],['clozapine','olanzapine','quetiapine','risperidone','paliperidone','aripiprazole','cariprazine','lurasidone','ziprasidone']),
 S('prolactin','Prolactin and sexual side effects',[
  p('Dopamine holds prolactin down, so D2 block lets it rise. Rated high: [[risperidone]], [[paliperidone]], [[amisulpride]], [[haloperidol]] and several other first-generation drugs. Rated none or minimal: [[aripiprazole]], [[brexpiprazole]], [[cariprazine]], [[clozapine]], [[quetiapine]], [[pimavanserin]] and [[xanomeline-trospium]].'),
  {type:'monitoring',tracks:['prolactin']},
  p('If symptoms trouble the patient, INTEGRATE suggests switching to a partial agonist or adding aripiprazole 5 mg a day. Untreated for long, high prolactin matters for bone density.')],['int'],['risperidone','paliperidone','amisulpride','haloperidol','aripiprazole','brexpiprazole','cariprazine','clozapine','quetiapine']),
 S('qt','QT and the heart',[
  p('Rated high for QTc: [[ziprasidone]], [[thioridazine]], [[pimozide]] and [[droperidol]]. IV haloperidol and high doses also raise the risk. A second QT-prolonging drug, low potassium or low magnesium adds to it.'),
  {type:'monitoring',tracks:['heart']},
  p('For the full picture see [QT prolongation](#/learn/effect/qt) in Learn.')],[],['ziprasidone','thioridazine','pimozide','droperidol','haloperidol','iloperidone']),
 S('other-ae','Sedation, blood pressure, blood count and the rest',[
  defs([['Sedation','Highest with chlorpromazine, clozapine, levomepromazine, olanzapine, quetiapine, thioridazine and zuclopenthixol. Give more of the dose at night where the label allows.'],['Drop in blood pressure on standing','From alpha-1 block. Highest with chlorpromazine, clozapine, iloperidone, levomepromazine, quetiapine and thioridazine. Do not treat a severe drop with **epinephrine** after haloperidol, droperidol, thiothixene or a phenothiazine: pressure can fall further.'],['Anticholinergic effects','Dry mouth, constipation, retention, confusion. Highest with chlorpromazine, clozapine and thioridazine.'],['Seizures','The whole class can lower the threshold. Clozapine most, by dose.'],['Heat','Many labels warn of poor temperature control. Think of it in hot weather, dehydration and hard exercise.'],['Eyes and skin','Long high-dose phenothiazines can cause skin pigment and deposits in the lens and cornea. Thioridazine can damage the retina above recommended doses. The US quetiapine label asks for lens checks.'],['Swallowing','Dysphagia and aspiration can occur, above all in older people.']]),
  {type:'monitoring',tracks:['blood']}],[],['chlorpromazine','clozapine','quetiapine','iloperidone','haloperidol','levomepromazine','olanzapine','thioridazine','zuclopenthixol','aripiprazole','droperidol','thiothixene']),
 S('overdose','Overdose',[
  p('Most antipsychotic overdoses cause drowsiness, a fast pulse and low blood pressure, and most people recover with supportive care. The dangers are coma with an unprotected airway, QT prolongation with arrhythmia, and seizures. Anticholinergic signs and acute dystonia can also appear.'),
  p('Do not assume a newer drug is safer. In an Australian series of 2,930 antipsychotic overdoses, about 16% of people needed intensive care after first-generation drugs and about 15% after second-generation drugs.'),
  tb('What stands out, drug by drug',['Drug','In overdose'],[
   ['[[^thioridazine]]','More QT prolongation, wide QRS and arrhythmia than other older drugs'],
   ['[[^chlorpromazine]] and other phenothiazines','Coma and low blood pressure. Seizures are uncommon. Effects usually begin within 2 to 4 hours'],
   ['[[^quetiapine]]','Above about 3 g: deep sedation, low blood pressure and a fast pulse. Delirium can occur. After large amounts, coma can last more than 3 days'],
   ['[[^clozapine]]','Sedation or delirium, fast pulse, drooling, aspiration, seizures and slowed breathing'],
   ['[[^olanzapine]]','Sedation with a state that goes up and down, small pupils, fast pulse. Can last 48 hours'],
   ['[[^amisulpride]]','Above about 4 g: QT prolongation, torsades de pointes, slow pulse. ECG monitoring for at least 16 hours']],
   'Amounts are from toxicology references. They are guides to risk, not safe limits.'),
  flow('What is done',[['Call for help','An overdose is a medical emergency. Move the patient to emergency care and ask the poison centre.'],
   ['Airway and breathing','Drowsy patients can lose their airway and aspirate.'],
   ['ECG','At arrival and repeated. How long to monitor depends on the drug and the form taken.'],
   ['Low blood pressure','IV fluid first. If a vasopressor is needed, noradrenaline is the usual choice. Adrenaline is generally avoided: with alpha receptors blocked, its beta-2 effect can lower the pressure further.'],
   ['Arrhythmia and seizures','Magnesium for torsades, with potassium and other electrolytes corrected. A benzodiazepine for seizures.'],
   ['Charcoal','Early only, in a patient awake enough to protect the airway or already intubated, and on poison centre advice.']]),
  call('key','There is no antidote, and dialysis does not remove these drugs usefully. Care is supportive.'),
  p('One event looks like an overdose but is not one: sedation and delirium after an [[olanzapine]] pamoate injection. It is reported after fewer than 1 in 1,000 injections, at any injection, and mostly within 3 hours. This is why the patient is observed for at least 3 hours every time.')],
 ['odwik','odlptz','odlqtp','odlclz','odlolz','odlami','odberl','odbuck','odcons','odrel'],['thioridazine','chlorpromazine','quetiapine','clozapine','olanzapine','amisulpride'])]},
{title:'Using them well',sections:[
 S('before','Before the first dose',[
  li(['Ask what worked and what was hated before, and what the patient wants to avoid.','Personal and family history: diabetes, obesity, heart disease, sudden death, movement problems, seizures, low white count.','Pregnancy, breastfeeding, smoking, alcohol, other drugs and all other medicines.','Weight, BMI, waist, blood pressure and pulse.','Glucose or HbA1c, lipids, kidney and liver function, full blood count.','ECG where there is a heart risk or a QT-prolonging drug. INTEGRATE asks for an ECG and prolactin in everyone at baseline.','A look for abnormal movements, so you know later what is new.']),
  {type:'monitoring',tracks:['movement']}],['int','kapa','kor'],['cariprazine','haloperidol']),
 S('first','Choosing the first drug and judging the trial',[
  p('Decide with the patient, by the side effects they most want to avoid. In a first episode, start low. If there is no preference, INTEGRATE suggests aripiprazole.'),
  flow('A fair trial',[['Reach a treatment dose','Within the labelled range, not above it.'],['Give it time','INTEGRATE: at least 4 weeks at a treatment dose, with good adherence.'],['Still clearly psychotic?','Check adherence first, with a plasma level where you can. Look for substance use and side effects that mimic symptoms.'],['Second drug','INTEGRATE lists amisulpride, risperidone, paliperidone or olanzapine. Cross-taper gradually.'],['Still not better','Go back over the diagnosis, then think of clozapine.']]),
  call('exam','There is no convincing evidence that very high doses work better in resistant schizophrenia. Combining antipsychotics is not a routine step.')],['int'],[]),
 S('resistant','When it is treatment resistance',[
  p('The TRRIP consensus asks for at least these before calling schizophrenia treatment resistant:'),
  li(['Symptoms of at least moderate severity, for at least 12 weeks','At least moderate loss of functioning','**At least 2** antipsychotic trials without enough response','Each for **at least 6 weeks**, at a dose equal to 600 mg or more of chlorpromazine a day','At least **80%** of doses taken, with a plasma level checked at least once']),
  p('About one third of people with schizophrenia are thought to be treatment resistant. The usual mistake is delay. INTEGRATE uses a shorter 4-week trial for the decision to move on.'),
  cs('A man has "failed" three antipsychotics. The notes show each lasted about 10 days, and his mother found most of the tablets in a drawer.','This is not treatment resistance. No trial was long enough and adherence was poor. Talk about why, and discuss a **long-acting injection**.')],['trrip','trsthird','int']),
 S('lai','Long-acting injections',[
  p('Offer them early and as a choice, not as a punishment. APA suggests them for people who prefer them or whose adherence is poor or uncertain. Show that the oral form is tolerated first.'),
  {type:'depots',caption:'Depots compared'},
  p('[[^olanzapine]] has two long-acting products, and they must not be mixed up. **Zyprexa Relprevv** (olanzapine pamoate) goes into muscle every 2 or 4 weeks and keeps its 3-hour observation. **Weltruza**, with a US label since October 2026, goes under the skin of the abdomen once a month, with no loading dose and no set observation period. Its label still asks for a warning about post-injection delirium and sedation at every injection, because the risk is not known.'),
  call('emergency','After every olanzapine pamoate (Relprevv) injection, watch the patient for **at least 3 hours**: post-injection delirium and sedation can follow.')],['apa','int'],['aripiprazole','flupenthixol','fluphenazine','haloperidol','olanzapine','paliperidone','risperidone','zuclopenthixol']),
 S('agitation','Acute agitation',[
  p('This section is about the injections. Calming the situation and offering oral medicine come first, as your ward protocol sets out.'),
  {type:'short'},
  call('caution','Do not give IM olanzapine together with an injected benzodiazepine: excess sedation and breathing problems have been reported.')],[],['haloperidol','olanzapine','ziprasidone','chlorpromazine','zuclopenthixol']),
 S('delirium','Antipsychotics and delirium',[
  p('You will often be asked for "something for the delirium". Trials do not support routine use. Antipsychotics have not been shown to prevent delirium or to make it end sooner.'),
  tb('What the trials found',['Study','Who','Result'],[
   ['MIND-USA, 2018','566 intensive care patients: IV haloperidol, ziprasidone or placebo','No difference in days alive without delirium or coma'],
   ['AID-ICU, 2022','1,000 intensive care patients: IV haloperidol or placebo','No significant gain in days alive and out of hospital at 90 days'],
   ['Cochrane review, 2018','9 trials, 727 patients outside intensive care','No clear effect on severity or on how soon it cleared. Very low-quality evidence']]),
  li(['**First:** look for and treat the causes, and use non-drug steps.',
   '**When a drug is considered:** only if those steps have failed and the person is severely distressed or at risk of harm.',
   '**NICE:** short-term haloperidol at the lowest dose, usually for a week or less.',
   '**APA 2025:** low doses, about half the usual adult dose or less. Review the order after 3 to 5 days. Review it at discharge, and stop or taper it. Not for prevention.',
   '**Intensive care (SCCM 2025):** no recommendation for or against.'],'What guidelines say'),
  call('caution','In Parkinson disease and dementia with Lewy bodies, [[haloperidol]] is contraindicated on its label, because it can make movement much worse. The APA guideline prefers a second-generation drug such as [[quetiapine]] there. For other patients given haloperidol, check the QT interval and the other QT drugs first, above all before IV use.'),
  p('Antipsychotics can also **cause** delirium. Drugs with anticholinergic effects carry this risk, and [[clozapine]] is the best documented. In one inpatient study, 14 of 139 people on clozapine (10%) had delirium. It was linked to older age and to other anticholinergic drugs given with it, and mild cases were often missed.'),
  cs('A 68-year-old woman on olanzapine, amitriptyline and an antihistamine becomes muddled at night and picks at the sheets. The nurse asks for more olanzapine.','Count the **anticholinergic load** first. Three such drugs in an older person can cause this picture, and more of one will not help. Review the drugs and look for a medical cause.')],
 ['dlnice','dlapa','dlapag','dlsccm','dlmind','dlaid','dlcoch','dlcent'],['haloperidol','quetiapine','clozapine','chlorpromazine','olanzapine']),
 S('labtests','Laboratory tests that antipsychotics can confuse',[
  p('Urine drug screens are immunoassays. They react to shapes, and some antipsychotics have the wrong shape. A positive screen that does not fit the history is not proof.'),
  tb('False-positive urine drug screens',['Screen reads positive for','Reported with','How strong is the report'],[
   ['Tricyclic antidepressants','[[^quetiapine]], phenothiazines','In the quetiapine US label, plus case reports'],
   ['Methadone','[[^quetiapine]], [[olanzapine]]','In the quetiapine US label, plus case reports'],
   ['Amphetamine','[[^aripiprazole]]','Case reports only. One laboratory study found no reaction on one assay, so it may depend on the test kit'],
   ['Fentanyl','[[^risperidone]] and [[paliperidone]]','One laboratory study that also used patient samples'],
   ['Buprenorphine','[[^amisulpride]]','Laboratory only, at very high concentrations']],
   'Promethazine, a related phenothiazine, gave a false-positive amphetamine screen in about a third of 22 samples on one assay.',true),
  call('key','Before a positive screen changes a diagnosis, a discharge or a legal report, ask for confirmation by mass spectrometry (GC-MS or LC-MS).'),
  li(['**Pregnancy test:** the [[chlorpromazine]] and [[thioridazine]] labels say false positives have been reported. The chlorpromazine label adds that this is less likely with a blood test. No open study of current test kits was found, so confirm an unexpected result with a serum hCG.',
   '**Phenylketonuria test:** the chlorpromazine label says phenothiazines may give a false positive.'],'Other tests'),
  cs('A man admitted on quetiapine has a urine screen positive for tricyclics. He denies taking any, and his ECG is normal.','Quetiapine is a known cause of this result. Do not record a tricyclic overdose on the screen alone. Ask for a confirmatory test if the answer matters.')],
 ['lbqtp','lbalg','lbmor','lbcar','lbrack','lbsait','lbmel','lbcpz','lbthz'],['quetiapine','olanzapine','aripiprazole','risperidone','paliperidone','haloperidol','chlorpromazine','amisulpride','thioridazine']),
 S('interactions','Interactions, food and smoking',[{type:'interactions',caption:'The pairs to know by heart'},p('Two must be taken **with food**: [[lurasidone]] (at least 350 calories) and [[ziprasidone]] (food can double its absorption). [[^xanomeline-trospium]] is the reverse: at least 1 hour before or 2 hours after a meal. After [[asenapine]], nothing to eat or drink for 10 minutes. Food also changes the levels of [[paliperidone]], [[quetiapine]] XR and [[amisulpride]].')],[],['clozapine','olanzapine','quetiapine','lurasidone','ziprasidone','haloperidol','xanomeline-trospium','asenapine','paliperidone','amisulpride']),
 S('special','Special groups',[p('Tap a group. Each line is a short form of the drug entry.'),{type:'special'},
  call('caution','In older people with dementia, antipsychotics raise the risk of death and stroke. Try other care first, and review often.')],[],['risperidone','haloperidol','brexpiprazole']),
 S('negative','Negative symptoms: primary or secondary?',[
  p('Low drive, little speech and a flat face may be part of the illness (**primary**) or caused by something you can treat (**secondary**). Primary negative symptoms generally respond poorly to current drugs. Secondary ones can improve, so look for them first.'),
  tb('Look for a cause you can treat',['Cause','Clue','What to do'],[['Positive symptoms','Stays in the room out of fear','Treat the psychosis'],['Depression','Sadness, guilt, hopelessness','Therapy, an antidepressant, or both'],['Parkinsonism','Slow, stiff, little arm swing','Lower the dose or switch'],['Sedation','Sleeps through the day','Lower the dose, move it to night, or switch'],['Substance use or isolation','History, home situation','Address it directly']]),
  p('If they persist with positive symptoms controlled, INTEGRATE suggests a careful dose reduction within range, then cariprazine or aripiprazole, or low-dose [[amisulpride]] when negative symptoms dominate.'),
  call('caution','Mistaking parkinsonism or sedation for worsening illness leads to more dopamine block, and a flatter patient.')],['gcor','negsec','int'],['amisulpride','cariprazine','aripiprazole']),
 S('switching','Switching without a crash',[
  p('A switch is usually done by **cross-tapering**: one goes down while the other goes up. Good trials comparing methods are few. Gradual switching is preferred because it may avoid rebound.'),
  tb('What can rebound when the old drug is withdrawn',['Lost effect','What you may see','Think of it after'],[['Muscarinic block','Nausea, vomiting, diarrhoea, sweating, drooling','Clozapine, olanzapine, chlorpromazine, quetiapine'],['Histamine block','Insomnia','Sedating drugs such as quetiapine, olanzapine and clozapine'],['Dopamine block','Return of psychosis, restlessness, new movements','Any, clozapine above all']]),
  call('caution','Finish the switch. A cross-taper that stalls halfway leaves the patient on two antipsychotics by accident.')],['swrev','sw13','swaus','swhos','swcar'],['clozapine','olanzapine','quetiapine']),
 S('stopping','Staying on, and stopping',[
  li(['**Staying on:** APA recommends that people who improved on an antipsychotic keep taking one. INTEGRATE adds: the lowest dose that works, reviewed every 6 months.','**Stopping:** INTEGRATE allows it to be considered after more than 2 years of full remission with no earlier relapse on stopping. Taper over at least 6 months with close follow-up.','**Clozapine:** taper over 1 to 2 weeks when possible, unless neutropenia or myocarditis means stopping at once.']),
  call('pearl','Agree early warning signs with the patient and family before the dose comes down.')],['apa','int'],['clozapine'])]},
{title:'Pull it together',sections:[
 S('cases','Four short cases',[
  cs('A 19-year-old woman with a first episode of psychosis is worried most of all about gaining weight.','A drug that is light on weight fits her priority, and aripiprazole is what INTEGRATE suggests when there is no other preference. Warn her about **akathisia** and see her within a week or so.'),
  cs('A 40-year-old woman on risperidone has had no period for 5 months. Her pregnancy test is negative.','Think of **raised prolactin**. Check a level. Options are a switch to a partial agonist or adding aripiprazole.'),
  cs('A 72-year-old man with Parkinson disease sees people in his room and is frightened.','Haloperidol is contraindicated. Review his Parkinson medicines first. [[^pimavanserin]] is the drug labelled for this, and low-dose clozapine works but needs blood counts.'),
  cs('A 30-year-old man on fluphenazine decanoate has a temperature of 39.5 °C, stiff limbs, sweating and confusion.','**NMS until proven otherwise.** Stop the drug and transfer him. After a depot, recovery takes longer, and any restart waits at least 6 weeks.')],['int','nms','pdp'],['pimavanserin','haloperidol','risperidone','fluphenazine','aripiprazole']),
 S('mustknow','Ten points to keep',[{type:'mustknow'}],[],['clozapine','olanzapine','aripiprazole','haloperidol','risperidone','ziprasidone','lurasidone','asenapine']),
 S('mnemonics','Memory hooks',[{type:'mnemonics'}])]}]};
