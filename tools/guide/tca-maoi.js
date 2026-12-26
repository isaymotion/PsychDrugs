// Study guide text: TCAs and MAOIs. Written for this app from the reviewed entries (`from`) and open sources (`src`, see tca-maoi.src.json). No book text.
const p=t=>({type:'p',text:t}),h=t=>({type:'h',text:t}),li=(items,title,ordered)=>({type:'list',items,title,ordered}),defs=(items,title)=>({type:'defs',items,title}),
 call=(kind,text,title)=>({type:'callout',kind,text,title}),tb=(caption,head,rows,note,wide)=>({type:'table',caption,head,rows,note,wide}),flow=(title,steps)=>({type:'flow',title,steps}),cs=(text,point)=>({type:'case',text,point}),
 S=(id,title,blocks,src,from)=>({id,title,blocks,src:src||[],from:from||[]});
const TCA=['amitriptyline','amoxapine','clomipramine','desipramine','dothiepin','doxepin','imipramine','lofepramine','nortriptyline','protriptyline','trimipramine'],MAOI=['isocarboxazid','moclobemide','phenelzine','selegiline-td','tranylcypromine'];
module.exports={cls:'tca-maoi',intro:'These are the oldest antidepressants. They work, but one group is dangerous in overdose and the other is dangerous with the wrong food or medicine. This guide shows where those dangers come from, how to recognise them, and why the drugs still have a place.',
objectives:['Explain TCA side effects from the four unwanted blocks: muscarinic, H1, alpha-1 and sodium channel','Tell tertiary from secondary amine TCAs, and irreversible from reversible MAOIs','Recognise tricyclic overdose, MAOI overdose, hypertensive crisis and serotonin syndrome, and call for help early','Say which foods and medicines matter with an MAOI, and for how long','Plan the checks, the washouts and the stopping of a TCA or an MAOI'],
parts:[
{title:'How they work',sections:[
 S('uses','What TCAs and MAOIs are used for',[
  p('Depression is the shared use. A few drugs have a job of their own, and three of those are favourite exam questions: **clomipramine for OCD, imipramine for bedwetting, and low-dose doxepin for insomnia**.'),
  tb('Uses, drug by drug',['Use','Drugs'],[
   ['Depression in adults (US label)','[[amitriptyline]], [[amoxapine]], [[desipramine]], [[doxepin]] capsules and liquid, [[imipramine]], [[nortriptyline]], [[protriptyline]], [[trimipramine]], [[isocarboxazid]], [[phenelzine]], [[selegiline-td]], [[tranylcypromine]]'],
   ['Depression in adults (UK licence)','[[clomipramine]], [[lofepramine]], [[moclobemide]], and [[dothiepin]] only when other drugs have failed or are not tolerated'],
   ['Obsessive-compulsive disorder','[[clomipramine]], from age 10. The US label does not include depression'],
   ['Bedwetting in children aged 6 and over','[[imipramine]] tablets, as a temporary add-on'],
   ['Insomnia with trouble staying asleep','[[doxepin]] tablets of 3 or 6 mg'],
   ['Social anxiety disorder','[[moclobemide]] (UK, one brand). [[^phenelzine]] is unlabelled for this: NICE keeps it for after two other drugs have failed'],
   ['Neuropathic pain','Unlabelled in the US. [[^amitriptyline]] is one of the first choices in NICE guidance'],
   ['Panic disorder','Unlabelled. NICE names [[imipramine]] or [[clomipramine]] when an SSRI is not suitable'],
   ['Narcolepsy with cataplexy','[[^clomipramine]] is licensed for this in adults in the UK, as an add-on. [[^protriptyline]] is unlabelled and weakly supported']],
   'US labels unless the row says otherwise.')],[],TCA.concat(MAOI)),
 S('tca-how','Tricyclics: two wanted blocks, four unwanted ones',[
  p('Tricyclics block the **reuptake of serotonin and noradrenaline**, so more of each stays in the synapse. That is the wanted part. How this turns into a better mood weeks later is not fully known, and the [[protriptyline]] and [[trimipramine]] labels say so openly.'),
  p('Almost every problem in this chapter comes from four other blocks. Learn these four and you can predict the rest.'),
  defs([['Muscarinic block','Dry mouth, constipation, blurred vision, urinary retention, a fast pulse and confusion.'],['Histamine H1 block','Sleepiness, more appetite and weight gain.'],['Alpha-1 block','Blood pressure falls on standing. Dizziness and falls follow.'],['Sodium channel block in the heart','Slower conduction. At normal doses the ECG intervals lengthen a little. In overdose the QRS widens and the rhythm can fail.']],'The four unwanted blocks'),
  {type:'receptors',caption:'From target to effect, both groups'},
  call('key','A TCA is an SNRI with baggage. The baggage decides who should not have one.')],['tmstat','tmcard','tmlitfl'],['protriptyline','trimipramine','amitriptyline','amoxapine','doxepin']),
 S('amines','Tertiary and secondary amines',[
  p('The liver removes a methyl group from a **tertiary amine** and makes a **secondary amine**, mostly with CYP2C19. CYP2D6 then turns both kinds into less active products. So a patient on [[amitriptyline]] is also on [[nortriptyline]], and a patient on [[imipramine]] is also on [[desipramine]].'),
  tb('What the two kinds predict',['','Tertiary amines','Secondary amines'],[
   ['Drugs','[[^amitriptyline]], [[clomipramine]], [[doxepin]], [[imipramine]], [[trimipramine]]','[[^desipramine]], [[nortriptyline]], [[protriptyline]]'],
   ['Leaning','More serotonin','More noradrenaline'],
   ['Anticholinergic level in our entries','All high','Low (desipramine) or moderate'],
   ['Sedation level in our entries','High, but moderate for imipramine','None (protriptyline), low (desipramine) or moderate (nortriptyline)']],
   'A tendency, not a law. The heart risk and the danger in overdose do not disappear with a secondary amine. [[^dothiepin]] and [[lofepramine]] are tertiary amines by structure too, but lofepramine does not follow the pattern: much of it becomes desipramine, and it is grouped with the secondary amines here.'),
  p('Parents and active products worth knowing: [[clomipramine]] gives desmethylclomipramine, [[doxepin]] gives nordoxepin, and [[lofepramine]] gives **desipramine**, which reaches higher levels than lofepramine itself. [[^amoxapine]] is a breakdown product of the antipsychotic [[loxapine]].'),
  call('exam','Fewer anticholinergic effects and less low blood pressure together? CANMAT names **nortriptyline**. For anticholinergic effects alone, desipramine is rated lowest in our entries.')],['tmcpic','tmstat','lc23'],['amitriptyline','nortriptyline','imipramine','desipramine','clomipramine','doxepin','trimipramine','protriptyline','lofepramine','amoxapine']),
 S('mao','Monoamine oxidase: A and B',[
  p('Monoamine oxidase (MAO) breaks down monoamines. There are two forms, and the difference explains both the benefit and the danger of these drugs.'),
  tb('The two forms',['','MAO-A','MAO-B'],[
   ['Prefers','Serotonin and noradrenaline','Phenylethylamine'],
   ['Also handles','Dopamine and tyramine','Dopamine and tyramine'],
   ['Found in','Brain, gut, liver','Brain, platelets'],
   ['Blocking it gives','Antidepressant effect, and the tyramine problem','Used in Parkinson disease']],'The split is not complete. At high doses a drug that prefers one form blocks both.'),
  p('**In the brain**, blocking MAO-A leaves more serotonin and noradrenaline to work with. **In the gut and liver**, MAO-A normally destroys tyramine from food before it reaches the circulation. Block it there and tyramine gets through.'),
  p('History in one line: iproniazid, first tried for tuberculosis, became the first MAOI antidepressant and left the US market in 1961 because of hepatitis.'),
  call('key','One enzyme, two places. The brain gives the benefit. The gut and liver give the diet sheet.')],['fmao','tmaapi'],['phenelzine','iproniazid']),
 S('maoi-types','Irreversible, reversible, and the patch',[
  p('An **irreversible** MAOI binds the enzyme for good. The tablet may be gone within a day, but the effect lasts until the body has built new enzyme. A **reversible** one lets go, and tyramine itself can push it off.'),
  tb('Three kinds',['Kind','Drugs','What follows'],[
   ['Irreversible, blocks A and B','[[^phenelzine]] and [[isocarboxazid]] (hydrazines), [[tranylcypromine]]','Full diet and drug rules'],
   ['Irreversible, through the skin','[[^selegiline-td]]','The drug skips the first pass through gut and liver. At 6 mg/24 h the label asks for no diet. From 9 mg/24 h it does'],
   ['Reversible, MAO-A only','[[^moclobemide]]','Lighter food rules, but still dangerous with serotonergic drugs']]),
  p('**How long until the enzyme is back?** Sources differ. One review gives about 2 to 3 weeks after an irreversible drug. The [[tranylcypromine]] entry gives 3 to 5 days, with some block for up to 10 days. In one study the response to tyramine took about 30 days to become normal after tranylcypromine. After [[moclobemide]], which lets go of the enzyme, another antidepressant can generally start the next day.'),
  call('key','For an irreversible MAOI, forget the half-life. Count the time since the **last dose**, and treat the rules as lasting at least 2 weeks.')],['fmao','tmaapi','tmflock'],MAOI)]},
{title:'The drugs',sections:[
 S('families','The two groups, and how well they work',[
  {type:'families'},
  p('In a network meta-analysis of 522 trials and 21 antidepressants in adults with depression, [[amitriptyline]] had the best odds of response against placebo (odds ratio 2.13). [[^clomipramine]] was the one drug that people dropped out of **more often than placebo** (odds ratio 1.30).'),
  li(['Only these two tricyclics were studied, and no MAOI.','Most trials lasted about 8 weeks, so the result says little about the long term.','People with psychotic or treatment-resistant depression were left out.','For amitriptyline, confidence in most comparisons was low or very low.'],'Read it with care'),
  call('key','Tricyclics and MAOIs are mostly kept for later because of harm and burden. Do not take that to mean they are weak.')],['tmcip'],['amitriptyline','clomipramine']),
 S('grid','Both groups compared',[p('Read down one column at a time. Look first at **danger in overdose**: nearly every row is high. The exceptions are [[lofepramine]] and [[selegiline-td]] (moderate) and [[moclobemide]] (low when taken alone).'),{type:'grid',caption:'Side-effect levels'}],[],['lofepramine','moclobemide','selegiline-td']),
 S('tca-tertiary','Tertiary amine TCAs',[
  p('Expect sedation, dry mouth, constipation and low blood pressure. [[^dothiepin]] belongs here too, and is close to amitriptyline.'),
  li(['[[^amitriptyline]]: rated high for sedation, weight, anticholinergic effects and low blood pressure on standing. Often met at low dose for pain.','[[^clomipramine]]: the OCD drug. Most sexual side effects of the group, and seizures that rise with dose.','[[^dothiepin]]: very dangerous in overdose. UK advice is not to start it in new patients, unless a specialist finds no suitable alternative.','[[^doxepin]]: two products in one name. The insomnia tablets use doses 10 to 100 times lower than the antidepressant ones.','[[^imipramine]]: the bedwetting drug, and rated high for heart rhythm effects.','[[^trimipramine]]: very sedating. The label asks for an ECG in heart disease, older people and high doses.'],'What to remember each one for'),
  {type:'drugs',ids:['amitriptyline','clomipramine','dothiepin','doxepin','imipramine','trimipramine']}],[],['amitriptyline','clomipramine','dothiepin','doxepin','imipramine','trimipramine']),
 S('tca-secondary','Secondary amines and relatives',[
  p('These lean towards noradrenaline and are usually easier to live with. Do not read that as safe.'),
  li(['[[^desipramine]]: the least anticholinergic, but its label reports a **higher death rate in overdose** than other TCAs. Ask about sudden death in the family.','[[^nortriptyline]]: the one with a plasma level window on its label.','[[^protriptyline]]: activating, not a sedating drug. Raise the **morning** dose. Its half-life is very long, about 74 hours or more.','[[^lofepramine]]: used in the UK. Rated safer in overdose than other TCAs, but watch the liver, above all in the first 3 months.','[[^amoxapine]]: also **blocks dopamine**, so it can cause movement side effects, tardive dyskinesia and NMS. In overdose it causes seizures more than heart trouble.'],'What to remember each one for'),
  {type:'drugs',ids:['desipramine','nortriptyline','protriptyline','lofepramine','amoxapine']},
  p('**Maprotiline**, a tetracyclic relative known for seizures, left the US market in 2021.')],[],['desipramine','nortriptyline','protriptyline','lofepramine','amoxapine','maprotiline']),
 S('maoi','The MAOIs',[
  p('Five drugs, and each has one thing that sets it apart.'),
  li(['[[^phenelzine]]: more weight gain, sexual side effects and drowsiness than tranylcypromine.','[[^tranylcypromine]]: more like a stimulant, with insomnia. Its boxed warning covers hypertensive crisis with high-tyramine food and certain drugs. Stopping it suddenly can cause delirium.','[[^isocarboxazid]]: its label has a very long list of contraindications, including high blood pressure and a history of headache. US supply has been limited since 2026.','[[^selegiline-td]]: a patch. Skin reactions are the commonest complaint. Do not cut it or heat it.','[[^moclobemide]]: reversible, taken after meals, not sold in the US.'],'What to remember each one for'),
  {type:'drugs',group:'maoi'}],['tmaape'],MAOI),
 S('levels','Blood levels: when a number helps',[
  p('TCA levels vary widely. On the same dose of [[desipramine]], levels can differ up to 36-fold between people. **CYP2D6** is the main reason. About 7 to 10% of Caucasians are poor metabolisers, and their exposure to a TCA can be up to about 8 times higher. A CYP2D6 inhibitor can do the same to anyone.'),
  tb('Reference ranges, ng/mL',['What is measured','AGNP 2017 range','AGNP alert level','US label'],[
   ['Nortriptyline','70 to 170','300','**50 to 150**'],['Amitriptyline + nortriptyline','80 to 200','300','No range'],['Imipramine + desipramine','175 to 300','300','No range'],['Clomipramine + desmethylclomipramine','230 to 450','450','No target range'],['Desipramine','100 to 300','300','States that none is established'],['Doxepin + nordoxepin','50 to 150','300','No range']],
   'AGNP is a European expert consensus. Check the unit on the report: some laboratories use nmol/L, and those numbers cannot be compared with this table.',true),
  p('**How strong is the link with response?** A 1987 review found a middle window for nortriptyline and desipramine, a rising line for imipramine, and no clear link for amitriptyline. AGNP still recommends measuring TCA levels, and the top of each range is there mainly to avoid toxicity.'),
  li(['Nortriptyline above 100 mg a day (label).','No response, doubtful adherence, or side effects at a normal dose.','A CYP2D6 inhibitor is added or stopped.','Older people and known poor metabolisers. CPIC advises poor metabolisers to avoid TCAs where possible, or to use half the starting dose with level checks.'],'When to measure'),
  p('Take the sample just before the next dose, once the dose has been steady long enough (4 to 6 half-lives).'),
  {type:'monitoring',tracks:['blood']},
  cs('A woman on nortriptyline 100 mg a day is started on fluoxetine by another clinic. Two weeks later she is confused, with a dry mouth and a fast pulse.','Fluoxetine blocks **CYP2D6**, so the nortriptyline level may have climbed into the toxic range. Treat it as urgent: hold the next dose, get an ECG and a level, and call a senior.')],['tmagnp','tmperry','tmcpic'],['nortriptyline','desipramine','amitriptyline','imipramine','clomipramine','doxepin']),
 S('boxed','Boxed warnings',[p('A boxed warning is a US label feature. Read the shared one first, then the exceptions.'),{type:'boxed'},p('[[^dothiepin]] and [[lofepramine]] have no US label, so they have no US box. Their UK product information still warns about suicidal thoughts, above all early in treatment and under age 25.')],[],['tranylcypromine','selegiline-td','doxepin','moclobemide','dothiepin','lofepramine'])]},
{title:'Side effects',sections:[
 S('anticholinergic','Anticholinergic effects',[
  p('This is what patients complain about first. Rated high: [[amitriptyline]], [[clomipramine]], [[dothiepin]], [[doxepin]], [[imipramine]] and [[trimipramine]]. Rated low: [[desipramine]]. Dry mouth affected 84% of people on clomipramine in its label trials, against 17% on placebo.'),
  tb('From nuisance to harm',['Where','What you see','Who is at risk'],[
   ['Mouth and gut','Dry mouth, constipation, and rarely paralytic ileus','People on a second anticholinergic drug'],
   ['Bladder','Slow stream, retention','Men with prostate symptoms. The doxepin labels list urinary retention as a contraindication'],
   ['Eye','Blurred vision, angle-closure glaucoma','Narrow angles or known glaucoma'],
   ['Brain','Confusion, delirium','Older people, dementia'],
   ['Heart','Fast pulse','People with heart disease']]),
  p('The 2023 Beers Criteria advise against strongly anticholinergic antidepressants in older adults. The list names amitriptyline, amoxapine, clomipramine, desipramine, doxepin above 6 mg a day, imipramine and nortriptyline.'),
  call('caution','Count the whole load. A TCA with an antihistamine, a bladder drug or [[chlorpromazine]] adds up, and high fever has been reported with such mixes.')],['tmbeers','tmstat'],['amitriptyline','clomipramine','dothiepin','doxepin','imipramine','trimipramine','desipramine','protriptyline','amoxapine','lofepramine']),
 S('heart','The heart: conduction and rhythm',[
  p('Tricyclics slow the fast sodium current in heart muscle. The PR, QRS and QT intervals lengthen and the pulse goes up. The danger is greatest in a heart that already has a **conduction defect**: people with bundle branch block are more likely to develop symptomatic heart block.'),
  p('Rated high for QTc: [[amitriptyline]], [[desipramine]], [[dothiepin]], [[imipramine]], [[protriptyline]] and [[trimipramine]].'),
  {type:'monitoring',tracks:['heart']},
  li(['**Recent heart attack:** avoid every TCA in the recovery phase. Most labels call it a contraindication (clomipramine, imipramine, nortriptyline, desipramine, protriptyline, trimipramine, dothiepin, lofepramine). The amitriptyline and amoxapine labels say not recommended.','**Family history** of sudden death or conduction disorder: extreme caution with desipramine.','**Brugada syndrome:** the nortriptyline label says avoid it. Treat the other TCAs with the same caution and ask cardiology.','**ECG:** one teaching reference asks for it from age 50. NICE wants one before clomipramine in every child or young person, and in adults at significant heart risk. Many labels set no routine schedule.'],'Who needs extra thought'),
  call('exam','MAOIs do not share the TCA sodium channel effect. Their main heart risk runs through blood pressure, but [[moclobemide]] can lengthen the QT interval.')],['tmcard','tmstat','tmcg31'],['amitriptyline','desipramine','dothiepin','imipramine','protriptyline','trimipramine','nortriptyline','lofepramine','amoxapine','phenelzine','tranylcypromine']),
 S('ortho','Low blood pressure on standing, and falls',[
  p('**Both groups do this.** With TCAs the cause is alpha-1 block. MAOIs lower standing pressure too, which surprises people who only remember the hypertensive crisis. Rated high: [[amitriptyline]], [[clomipramine]], [[imipramine]], [[phenelzine]] and [[tranylcypromine]].'),
  p('With an MAOI the drop tends to be greatest 10 to 14 days after a dose increase and to ease over 3 to 4 weeks. One guideline puts fainting at about 10 to 20% of people treated.'),
  li(['Measure lying and standing, not only sitting.','Ask about dizziness on getting out of bed at night.','Look for partners in crime: diuretics, other blood pressure tablets, alcohol, dehydration.','In older people a history of falls or fainting is a reason to look for another drug. The Beers Criteria list several tertiary TCAs as drugs to avoid after syncope.'],'At the bedside'),
  call('caution','A headache on an MAOI needs a blood pressure reading before anything else. It may be a high reading or a low one.')],['tmpres','tmaape','tmbeers','tmcheese','tmcard'],['amitriptyline','clomipramine','imipramine','phenelzine','tranylcypromine','dothiepin']),
 S('sedation-weight','Sedation, weight and sexual side effects',[
  tb('Rated highest and lowest',['Effect','High','Low, none or minimal'],[
   ['Sedation','[[^amitriptyline]], [[clomipramine]], [[dothiepin]], [[doxepin]], [[trimipramine]]','[[^protriptyline]], [[desipramine]], [[lofepramine]], [[isocarboxazid]], [[moclobemide]], [[selegiline-td]]'],
   ['Weight gain','[[^amitriptyline]], [[clomipramine]], [[phenelzine]]','[[^amoxapine]], [[desipramine]], [[lofepramine]], [[protriptyline]], [[isocarboxazid]], [[tranylcypromine]], [[moclobemide]], [[selegiline-td]]'],
   ['Sexual side effects','[[^clomipramine]], [[phenelzine]]','[[^imipramine]], [[nortriptyline]], [[isocarboxazid]], [[tranylcypromine]], [[moclobemide]], [[selegiline-td]]']],'Drugs not shown are rated moderate.'),
  p('Clomipramine shows the scale of it. In its label trials 42% of men had ejaculatory failure, against 2% on placebo, and 28% of patients gained 7% or more of their body weight, against 4%.'),
  p('Sedation can be put to use: most TCAs may be given as one bedtime dose once the dose is settled. Protriptyline is the exception: it is given in divided doses, and any increase goes into the morning dose.'),
  call('pearl','Ask about sex directly and early. A patient may not mention it, and it can be a reason for stopping the tablets.')],[],TCA.concat(MAOI)),
 S('seizures','Seizures, movement and the less common ones',[
  defs([['Seizures','All TCAs can lower the threshold. With [[clomipramine]] the label figures are 0.64% at 90 days and 1.45% at 365 days, at doses up to 300 mg a day. This is why adults stay at or below 250 mg a day.'],
   ['Movement and NMS','[[^amoxapine]] blocks dopamine receptors, so it can cause extrapyramidal effects, tardive dyskinesia that may not go away, and NMS. Older women seem most at risk of tardive dyskinesia.'],
   ['Low sodium','Hyponatraemia and SIADH are on many of the labels. Think of it in new confusion, above all in older people.'],
   ['Blood count','Agranulocytosis is rare. Fever with a sore throat calls for a white cell count.'],
   ['Liver','[[^lofepramine]] can raise enzymes, usually in the first 3 months. For clomipramine, check from time to time if liver disease is known.'],
   ['Mood switch','Mania or hypomania can appear. Screen for bipolar disorder first.']]),
  {type:'monitoring',tracks:['movement']},
  call('exam','An antidepressant that causes tardive dyskinesia and raises prolactin: **amoxapine**.')],[],['clomipramine','amoxapine','imipramine','amitriptyline','lofepramine','desipramine','nortriptyline','doxepin','trimipramine']),
 S('tca-overdose','Tricyclic overdose',[
  call('emergency','**Drowsiness, seizures, low blood pressure or a wide QRS after a tricyclic overdose can turn into a fatal arrhythmia within hours.** Call for senior help, move the patient to a monitored area, and follow the hospital protocol or poison centre.'),
  p('Toxicity usually starts early, often within 1 to 2 hours. Look for the four blocks at full strength: an **anticholinergic picture** (fast pulse, wide pupils, dry warm skin, retention, agitated delirium), then coma, seizures, low blood pressure and broad-complex rhythms.'),
  tb('What the ECG tells you',['Finding','What it warns of'],[
   ['QRS over 100 ms','Seizures: seen in 33% of such patients in the original study'],
   ['QRS over 160 ms','Ventricular arrhythmia: seen in 50% in the same study'],
   ['Tall end R wave in aVR (over 3 mm)','Sodium channel block'],
   ['Sinus tachycardia, long QT','Common and less specific']],'One Australian guideline uses 120 ms as the seizure cut-off. With amoxapine a narrow QRS does not rule out a severe overdose.'),
  flow('Principles of care',[['Airway and monitoring','Continuous ECG, and early airway support if consciousness falls.'],['Sodium bicarbonate','The standard treatment for a wide QRS or arrhythmia.'],['Seizures','A benzodiazepine.'],['Low blood pressure','IV fluid first, then a vasopressor.'],['Avoid','Class 1a and 1c antiarrhythmics, beta-blockers and amiodarone.'],['Observe','At least 6 hours of heart monitoring even when well, longer with any sign. Arrhythmias can appear after apparent recovery (reported with dothiepin). Blood levels do not guide treatment.']]),
  p('**Prevention starts with the prescription.** The margin is small: with [[clomipramine]], death has been reported after 750 mg, a few days of a full dose. UK data from 2000 to 2006 showed that overdoses with [[dothiepin]] and [[doxepin]] ended in death about 2.7 and 2.6 times as often as those with amitriptyline. NICE advises not to start a TCA routinely in someone at significant risk of suicide, with [[lofepramine]] as the exception, and to limit the amount supplied if necessary.')],['tmlitfl','tmbruc','tmaus','tmstat','tmhaw','tmnice'],['amitriptyline','amoxapine','desipramine','dothiepin','doxepin','imipramine','lofepramine','nortriptyline','trimipramine']),
 S('maoi-overdose','MAOI overdose: quiet first, then sudden',[
  call('emergency','**A patient who looks well after an MAOI overdose is not in the clear.** Call for senior help and the poison centre at once, and arrange monitored observation.'),
  p('The trap is the **delay**. Signs usually begin 6 to 12 hours after the tablets and can take up to 24 hours. Then the patient can get worse quickly. Another serotonergic drug taken at the same time makes it worse.'),
  flow('How it unfolds',[['No signs','Hours of calm.'],['Early','Headache, agitation, brisk reflexes, fast pulse, wide pupils.'],['Worsening','High blood pressure, rigidity, clonus, rising temperature.'],['Severe','Coma, seizures, very high temperature, and blood pressure that **falls** instead of rising.']]),
  li(['**Observation:** at least 24 hours in a monitored bed after an irreversible drug or a mixed overdose, even if well. Longer with any sign, or with the selegiline patch. Signs can last for days.','**Blood pressure swings both ways.** Short-acting drugs are preferred for high pressure, and one toxicology guideline rules out beta-blockers. Fluids come first for low pressure. If that fails, guides choose noradrenaline, started cautiously because pressor drugs can have exaggerated effects.','**Agitation and seizures:** a benzodiazepine. **Fever:** active cooling.','**[[^selegiline-td]]:** effects may take up to 12 hours to start and peak at 24 to 48 hours.','**[[^moclobemide]]** alone is usually mild. Mixed with a serotonergic drug it can kill.'],'Principles'),
  call('key','TCA overdose usually shows itself early, MAOI overdose late. Neither is cleared by looking well on arrival.')],['tmausm','tmwik'],['isocarboxazid','moclobemide','selegiline-td','tranylcypromine','phenelzine']),
 S('tyramine','The tyramine reaction and hypertensive crisis',[
  call('emergency','**Sudden severe headache, often at the back of the head, on an MAOI: measure the blood pressure now.** Stop the MAOI, or take off the patch, call for senior help and follow the hospital protocol.'),
  p('Tyramine enters nerve endings through the noradrenaline transporter and pushes stored noradrenaline out. Normally MAO-A in the gut and liver removes tyramine first. With that enzyme blocked, one meal can raise blood pressure sharply.'),
  flow('A typical reaction',[['The meal','About 10 mg of tyramine can raise pressure in a sensitive person. An average patient may need 20 mg or more.'],['30 minutes to 2 hours','Pounding headache, stiff neck, palpitations, sweating, nausea or vomiting, wide pupils, dislike of light.'],['1 to 4 hours','Most reactions settle.'],['The danger','Bleeding in the brain, heart rhythm trouble, lung oedema. Pressure above 180/120 mm Hg with organ damage is an emergency.']]),
  p('**Treatment, in principle.** The labels say to lower the pressure without delay, and to cool a fever. Toxicology guides prefer a **short-acting** drug in hospital, because the pressure can fall suddenly afterwards. MAOI experts add that many reactions pass on their own, and they use a benzodiazepine with close monitoring when there is no organ damage.'),
  call('caution','Patients used to carry **nifedipine to put under the tongue**. Expert guides now advise against this: the reaction is short, and a sudden fall in pressure can do harm.'),
  p('[[^tranylcypromine]] can raise blood pressure for a few hours after a dose even without tyramine.')],['tmtyr','tmpres','tmaapx','tmgill','tmcheese','tmflock','tmwik'],['phenelzine','tranylcypromine','isocarboxazid','selegiline-td']),
 S('diet','The MAOI diet today',[
  p('Old diet sheets banned almost everything. Food production has changed, and **most food today holds much less tyramine**. A short list still matters. Patients follow a short list better than a long one.'),
  tb('What still matters',['Food','What reviews say now','What to know'],[
   ['Aged cheese','Most shop cheese is low, under 10 mg/kg. Some long-aged cheese is high, rarely about 1,000 mg/kg, and you cannot tell by looking','**Avoid.** Cottage, cream and ricotta cheese are allowed'],
   ['Fermented, cured or air-dried meat','Dry sausage can be high','**Avoid.** Fresh meat other than liver, cooked and eaten soon, is fine'],
   ['Pickled herring, other preserved fish, and liver','On the label lists','**Avoid**'],
   ['Yeast extract, sauerkraut, fermented soya','Can be high and hard to predict. Reviews disagree on soy sauce','**Avoid**'],
   ['Broad (fava) bean pods','The problem is probably levodopa, not tyramine','**Avoid**'],
   ['Tap or unpasteurised beer','Can be high. Bottled and canned beer is low','**Avoid** tap and unpasteurised beer. The phenelzine and isocarboxazid labels ban all beer, even alcohol-free'],
   ['Wine, sherry, liqueurs, yoghurt, sour cream','Not all are high in tyramine','Some labels ban them (phenelzine: wine and yoghurt. Isocarboxazid: sour cream, yoghurt, sherry, liqueurs). Check the label and the local sheet'],
   ['Spoiled or badly stored protein food','Levels climb with time','**Avoid.** When in doubt, throw it out'],
   ['Chocolate, avocado, banana, raspberries, Chianti','Little or no tyramine in one review','Some labels still limit or ban them']],
   'Where a review is more relaxed than the label, the label and the local diet sheet decide.',true),
  li(['**[[^phenelzine]] and [[tranylcypromine]]:** diet during treatment and for 2 weeks after.','**[[^isocarboxazid]]:** keep the diet for at least 2 weeks after the last tablet. That figure is from an expert guide: our label summary gives no number.','**[[^selegiline-td]]:** no diet at 6 mg/24 h. Diet at 9 and 12 mg/24 h, and for 2 weeks after going down or stopping.','**[[^moclobemide]]:** avoid only large amounts.'],'For how long'),
  p('Some hospital sheets ask for 3 to 4 weeks after stopping. That is longer than the US labels.'),
  {type:'monitoring',tracks:['bp']}],['tmaapx','tmflock','tmedin','tmpres','tmwsh'],MAOI),
 S('maoi-drugs','Drugs to keep away from an MAOI',[
  p('More danger comes from the pharmacy than from the kitchen. Two different reactions are possible, so sort each drug by **what it does**.'),
  tb('Two reactions, two lists',['Drug','What can happen'],[
   'Serotonin syndrome',
   ['SSRIs, SNRIs, [[clomipramine]], [[imipramine]]','The classic severe reaction. Never together'],
   ['Pethidine (meperidine), tramadol, methadone, tapentadol','Opioids that also raise serotonin'],
   ['Dextromethorphan','Hidden in cough and cold products'],
   ['Fentanyl','Serotonin reactions reported. Only with anaesthetic or specialist advice'],
   ['Linezolid, IV methylene blue','They block MAO themselves. Outside psychiatry people may not know this'],
   ['St John\'s wort, tryptophan, MDMA','Ask about herbal and street drugs'],
   'Hypertensive crisis',
   ['Pseudoephedrine, ephedrine, phenylephrine','Cold, hay fever and weight-loss products'],
   ['Amphetamines, methylphenidate, cocaine','They raise noradrenaline'],
   ['Levodopa','More dopamine and noradrenaline'],
   ['Bupropion','Contraindicated on MAOI labels'],
   ['Adrenaline, dopamine, dental local anaesthetic with a vasoconstrictor','Pressure can surge. Tell the dentist and the anaesthetist'],
   'Other',
   ['Another MAOI','Never two together, and leave a washout between them'],
   ['Insulin and diabetes tablets','Low blood sugar. Needs may fall'],
   ['Blood pressure tablets','Marked drops in pressure'],
   ['Carbamazepine','Contraindicated with several MAOIs. It also doubles selegiline exposure']],
   'Some experts call parts of the labels too strict, for example on mirtazapine and on TCAs other than clomipramine and imipramine. Several labels still contraindicate them, so do not combine without specialist advice. Some triptans (sumatriptan, zolmitriptan, rizatriptan) are broken down by MAO: check before giving any.'),
  call('caution','Rule for patients: **no new medicine, not even a cold remedy, before asking a pharmacist or doctor.**')],['tmpres','tmedin','tmaapx','tmflock','tmgill'],MAOI.concat(['clomipramine','imipramine'])),
 S('serotonin-syndrome','Serotonin syndrome with these drugs',[
  call('emergency','**Clonus, or agitation with sweating, tremor or brisk reflexes, after a new or raised serotonergic drug** (fever may not be there yet): stop the serotonergic drugs, call for senior help, and follow the hospital protocol or poison centre.'),
  p('An MAOI stops serotonin from being broken down. A strong reuptake blocker stops it from being taken back in. Together they leave no way out. When an SSRI overdose is mixed with an irreversible MAOI, one review expects a **severe reaction in about half**. Among tricyclics, clomipramine and imipramine are the ones to fear. Moclobemide can do it too.'),
  p('Onset is fast: most cases show within 6 to 8 hours, and usually within 24 hours of the change.'),
  li(['Clonus that comes by itself','Clonus you can bring out, or rolling eye clonus, with agitation or sweating','Tremor with brisk reflexes','Stiff muscles and a temperature above 38 °C, with eye clonus or clonus you can bring out'],'Hunter criteria: a serotonergic drug plus any one of these'),
  p('**Principles:** stop the drugs, support the vital signs, calm with a benzodiazepine and cool actively. Fever medicine is not useful here. Cyproheptadine is an option in hospital. Mild cases often clear in a day, but after an irreversible MAOI or fluoxetine the syndrome can last days or longer.'),
  call('exam','Clonus and brisk reflexes point to serotonin syndrome. Slow onset with lead-pipe rigidity on a dopamine blocker points to NMS, and remember that amoxapine is one.')],['tmvolp','tmella','tmscot','tmpres','nms'],['clomipramine','imipramine','moclobemide','phenelzine','amoxapine']),
 S('maoi-ae','Other MAOI side effects',[
  p('Hypertensive crisis is rare. These are the everyday reasons people stop.'),
  tb('What to expect from which drug',['Problem','Most with','Notes'],[
   ['Insomnia, activation','[[^tranylcypromine]]','It behaves partly like a stimulant. An earlier last dose may help. The patch causes insomnia too (12% against 7%)'],
   ['Daytime drowsiness','[[^phenelzine]]','More of the dose can move to the evening'],
   ['Weight gain','[[^phenelzine]]','In one series 8% gained 15 lb or more. Tranylcypromine, moclobemide and the patch look neutral'],
   ['Sexual side effects','[[^phenelzine]]','22% in the same series. Very low with moclobemide and the patch'],
   ['Oedema','[[^phenelzine]]','Also reported with isocarboxazid'],
   ['Low vitamin B6','Phenelzine, a hydrazine','Levels were about half those of controls in one study of 19 patients, none of whom had symptoms. **Tingling or numb feet** should make you think of it'],
   ['Liver injury','Hydrazines, rarely','Liver disease rules out phenelzine and isocarboxazid. Test the liver from time to time on isocarboxazid and tranylcypromine, and on phenelzine if symptoms appear'],
   ['Skin reaction','[[^selegiline-td]]','24% against 12% on placebo. Change the site every day']],'',true),
  call('pearl','Pins and needles on phenelzine: check vitamin B6 before you blame anxiety.')],['tmaape','tmb6','tmpres'],MAOI)]},
{title:'Using them well',sections:[
 S('place','Where they fit today',[
  p('CANMAT 2023 puts **TCAs second line and irreversible MAOIs third line**. Both work. They were moved down because of side effects, safety and, for MAOIs, the food and drug rules. NICE wants a switch to a TCA or an MAOI made in secondary care or with specialist advice.'),
  p('**The goal is remission**, meaning symptoms gone or nearly gone. Staying partly ill carries a higher risk of relapse and poorer functioning. This is why a patient who has only improved a little on two newer drugs may still deserve a strong older one.'),
  tb('When people think of them',['Situation','What the evidence says'],[
   ['Several newer drugs have failed','Both guidelines keep TCAs and MAOIs as options. An international MAOI expert group wants MAOIs used earlier: after two failed antidepressants and before ECT'],
   ['Atypical depression: mood still lifts with good news, with features such as overeating, oversleeping, leaden limbs or marked sensitivity to rejection','MAOIs, above all phenelzine, did better than TCAs in outpatient trials. CANMAT makes no separate recommendation'],
   ['Severe depression in hospital','In a 1995 meta-analysis phenelzine and isocarboxazid did worse than TCAs in inpatients'],
   ['Depression with chronic pain','Amitriptyline is one of the drugs CANMAT names']],'Study framing. The choice for a real patient belongs to the treating team.'),
  call('key','Later line does not mean last resort. It means more checks, more teaching and a specialist on board.')],['lc23','tmnice','tmthase','tmrew','tmedin'],['amitriptyline','phenelzine','tranylcypromine','isocarboxazid']),
 S('before','Before the first dose',[
  p('Most disasters with these drugs could have been seen coming. Ten minutes of questions do more than any blood test.'),
  li(['**Suicide risk**, past overdoses, and who keeps the tablets. Keep the supply small when risk is raised.','**Heart:** angina, heart attack, fainting, conduction defects, long QT, and sudden death or long QT in the family. Check potassium if it may be low.','**Eyes and bladder:** glaucoma, prostate symptoms, retention.','**Seizures**, thyroid disease, liver and kidney disease.','**Bipolar disorder** or mania, in the patient or family.','**Every medicine**, with the date the last antidepressant was stopped. Include herbal and cold remedies.','**For an MAOI:** diet, alcohol, planned surgery, and whether the person can keep to the rules. Phaeochromocytoma is a contraindication.','**Measure:** pulse, blood pressure lying and standing, and an ECG before a TCA from age 50, or earlier if the heart or the drug calls for it.']),
  {type:'monitoring',tracks:['everyone']}],['tmnice','tmstat'],['amitriptyline','desipramine','doxepin','dothiepin','nortriptyline','phenelzine','tranylcypromine','selegiline-td']),
 S('start-tca','Starting and adjusting a tricyclic',[
  p('Doses are in the fold-out profiles above. The method is the same for all: **start low, go up in steps, and stop climbing when it works or when it hurts.**'),
  flow('A fair trial',[['Before','The checks in the last section, with an ECG if needed.'],['Start low','Lower still in older people. Give the sedating ones mostly at night. Protriptyline is given in divided doses.'],['Each step up','Ask about dizziness, bowels, bladder, sleep and suicidal thoughts. Check pulse and blood pressure lying and standing.'],['Heart signs','With any tricyclic, a longer PR, QRS or QT, new drowsiness or a drop in pressure on standing raises the question of too high a dose. The desipramine label says so directly.'],['A level','If the dose is high, the response is poor, or a CYP2D6 inhibitor is on board.'],['Judge it','Sedation can come before any benefit. Labels give about 1 to 4 weeks for the full effect. CANMAT looks for an early improvement of at least 20% by 2 to 4 weeks. With none by 4 weeks, check adherence, dose and level, and review the plan.']]),
  call('caution','The weeks after starting and after each dose change are the time to ask about **suicidal thoughts**. NICE wants a review after 1 week for people aged 18 to 25 or at higher risk.'),
  p('Some MAOIs can be slower: [[phenelzine]] may need 4 weeks at a full dose, and [[isocarboxazid]] 3 to 6 weeks.')],['lc23','tmnice'],['amitriptyline','desipramine','imipramine','protriptyline','trimipramine','nortriptyline','phenelzine','isocarboxazid']),
 S('other-uses','Uses beyond depression',[
  p('Many people take a TCA for pain or sleep, not for depression. The doses are often lower, but the interactions, and the danger in overdose, remain.'),
  tb('The common ones',['Use','What guidance says'],[
   ['Neuropathic pain','NICE: amitriptyline is one of four first choices, beside duloxetine, gabapentin and pregabalin. Not for trigeminal neuralgia'],
   ['Migraine prevention','NICE: consider propranolol, topiramate or amitriptyline. Under 18 this use of amitriptyline is off-label'],
   ['OCD','NICE, adults: clomipramine after at least one SSRI has failed or was not tolerated. Continue for at least 12 months if it works'],
   ['Bedwetting','NICE: a tricyclic is never first line. If one is used it is imipramine, only after all other treatments have failed and after a specialist assessment. More than 2 in 3 children relapse after a 3-month course. Withdraw it gradually'],
   ['Insomnia','The American sleep medicine guideline makes a weak suggestion for doxepin 3 or 6 mg when the problem is **staying** asleep']],'',true),
  call('caution','Imipramine in a home with small children is a poison risk. Store it locked away.')],['tmcg173','tmcg150','tmcg31','tmcg111','tmaasm'],['amitriptyline','clomipramine','imipramine','doxepin']),
 S('washouts','Washouts and switching',[
  p('Two weeks is the number to remember, in both directions. The exceptions are what examiners ask.'),
  tb('Drug-free gaps',['From','To','Gap'],[
   ['Irreversible MAOI','TCA','**14 days.** NHS advice: 21 days before clomipramine or imipramine'],
   ['TCA','Irreversible MAOI','**At least 14 days.** After clomipramine or imipramine, NHS advice is 21 days. Some MAOI labels print less (phenelzine 10 days, isocarboxazid 1 week): do not rely on the shorter figure'],
   ['TCA','[[^moclobemide]]','7 days by NHS advice. After clomipramine, 7 to 21 days'],
   ['Fluoxetine','TCA or irreversible MAOI','**At least 5 weeks**'],
   ['Other SSRI, or an SNRI','Irreversible MAOI','14 days in the phenelzine label for SSRIs. The tranylcypromine and patch labels count 4 to 5 half-lives. Some drugs need longer, such as vortioxetine (21 days)'],
   ['Irreversible MAOI','SSRI, SNRI','**14 days** (NHS advice and most labels). The tranylcypromine label says at least 1 week, and to check the next drug'],
   ['Irreversible MAOI','Another MAOI, including moclobemide','At least 14 days by NHS advice'],
   ['[[^moclobemide]]','TCA or another antidepressant','Generally the **next day**'],
   ['SSRI','[[^moclobemide]]','4 to 5 half-lives, and much longer for fluoxetine']],'When a label and local advice differ, use the longer gap.',true),
  li(['Never cross-taper into or out of an MAOI. NHS advice makes one exception: moving from an MAOI to agomelatine.','Continue the diet through the gap.','The gap is untreated time. Plan who will see the patient, and how often.']),
  cs('A man stopped fluoxetine 2 weeks ago. The team wants to start phenelzine today, because "2 weeks is the rule".','Two weeks is not enough here. Fluoxetine and its metabolite last for weeks, and the gap before an irreversible MAOI is **at least 5 weeks**.')],['tmsps','tmpres'],['amitriptyline','clomipramine','imipramine','desipramine','trimipramine','phenelzine','isocarboxazid','tranylcypromine','selegiline-td','moclobemide']),
 S('interactions','Interactions to know by heart',[
  p('Three ideas cover most of the table: MAOIs and serotonin, **CYP2D6** and TCA levels, and side effects that stack.'),
  {type:'interactions',caption:'The pairs to know by heart'},
  li(['**CYP2D6 inhibitors:** [[fluoxetine]], [[paroxetine]], quinidine, cimetidine and phenothiazines raise TCA levels. After an inhibitor is stopped the level falls again.','**Anticholinergic stacking:** antihistamines, bladder drugs, some antipsychotics.','**Adrenaline, noradrenaline and other sympathomimetics:** a TCA can strengthen their effect, including adrenaline in a local anaesthetic. Tell the anaesthetist or dentist.','**QT stacking:** [[pimozide]], sotalol and quinidine are named with dothiepin. Avoid amiodarone with lofepramine.','**Alcohol** adds sedation, and danger in overdose.']),
  call('exam','TCA plus fluoxetine or paroxetine: two problems at once. The TCA level rises, and serotonin effects add up.')],[],['amitriptyline','desipramine','imipramine','nortriptyline','dothiepin','lofepramine','clomipramine','fluoxetine','paroxetine']),
 S('surgery','Surgery and the emergency room',[
  p('An MAOI patient in an accident has two hidden risks: the **painkiller** and the **drug used to raise the blood pressure**. The anaesthetist needs to know the drug, the dose and the time of the last dose, including any irreversible MAOI taken in the past 2 weeks.'),
  tb('What the anaesthetist weighs up on an MAOI',['','Avoid','Usually preferred, with care'],[
   ['Opioid','**Pethidine**, tramadol, methadone, tapentadol','Morphine, at a reduced starting dose. Fentanyl is disputed: serotonin toxicity has been reported, and a UK handbook says avoid it'],
   ['Pressor','**Indirect** ones: ephedrine, metaraminol','**Direct** ones in small steps: noradrenaline, phenylephrine'],
   ['Others','Cocaine, ketamine, methylene blue, pancuronium','Local anaesthetic with adrenaline: sources differ']]),
  {type:'monitoring',tracks:['surgery']},
  p('**Stop or continue?** For phenelzine, tranylcypromine and isocarboxazid the labels say stop at least 10 days before. Newer anaesthetic and psychiatric reviews doubt that stopping is needed, and warn of withdrawal and relapse. If the drug is stopped, it is tapered, not cut off. The clomipramine label asks to stop before a general anaesthetic for as long as is clinically feasible. With any TCA, tell the anaesthetist. A UK handbook asks for a joint decision, a slow taper if the drug is stopped, and moclobemide last taken about 24 hours before.'),
  call('key','Never stop an MAOI suddenly because surgery is booked. Phone the psychiatrist and the anaesthetist early.')],['tmukp','tmukm','tmoa','tmpres'],MAOI.concat(['amitriptyline','desipramine','imipramine','nortriptyline'])),
 S('special','Special groups, and ECT',[
  p('Tap a group. Each line is a short form of the drug entry.'),{type:'special'},
  li(['**Not in the tables above:** [[lofepramine]] is contraindicated in severe kidney or liver impairment. [[^dothiepin]] is contraindicated in severe liver disease, with caution in severe kidney disease. In pregnancy both are for compelling reasons only. Lofepramine is not recommended under 18. In older adults dothiepin brings more heart risk (start at 50 to 75 mg a day, or avoid), and lofepramine may work at lower doses.','**Children:** sudden deaths have been reported with [[desipramine]], and its label does not recommend it in children. In a review of 24 studies with 730 young people on TCAs, pulse, blood pressure and ECG intervals rose only slightly, and ECG changes went with higher levels. NICE wants an **ECG before clomipramine** in a child, to look for conduction problems.','**Older adults:** confusion, falls, retention and low sodium. The Beers Criteria say avoid for most TCAs, but accept doxepin up to 6 mg a day.','**Pregnancy:** the UK leaflet on amitriptyline says it is not known to harm the baby and can be used on specialist advice. Use near birth can cause short-lived jitteriness and feeding or sleep problems. MAOI data are scarce.','**Breastfeeding:** the NHS specialist service prefers **imipramine or nortriptyline** among TCAs for a healthy, full-term baby, and watches the baby for drowsiness and poor feeding. For a premature or unwell baby, get specialist advice. This is more relaxed than several US labels. The current doxepin capsule label advises against breastfeeding.','**ECT:** a 2016 review found no evidence that MAOIs interact with ECT itself, but the anaesthetist must know about the drug: ketamine and indirect sympathomimetics are to be avoided. A TCA may lower the seizure threshold and add heart risk, so it is best avoided with ECT in older people and in heart disease.'],'Points to add')],['tmwil','tmcg31','tmbeers','tmbump','tmspsb','tmect'],['desipramine','clomipramine','doxepin','imipramine','nortriptyline','amitriptyline','tranylcypromine']),
 S('stopping','How long, and how to stop',[
  p('**How long:** CANMAT advises 6 to 12 months after remission, and 2 years or more when the risk of recurrence is high. NICE says at least 6 months, with regular review.'),
  p('**Why it can go wrong:** after months of muscarinic block the body becomes over-responsive to acetylcholine. Take the TCA away suddenly and this shows. Doctors call it **cholinergic rebound**.'),
  tb('What happens after a sudden stop',['Group','What you may see','When'],[
   ['TCAs','Nausea, headache, malaise, poor sleep, irritability, sweating','Usually within a week. Across antidepressants, often strongest at about 36 to 96 hours'],
   ['[[^phenelzine]]','Nightmares, agitation, rarely psychosis or seizures','24 to 72 hours'],
   ['[[^tranylcypromine]]','**Delirium**, even after low doses. It may last weeks','1 to 3 days']]),
  li(['Taper over weeks, not days. German guidance asks for more than 4 weeks. NICE suggests taking off a proportion of the previous dose at each step, for example half, with smaller cuts such as a quarter as the dose gets low.','If symptoms are severe, going back to the last dose usually settles them. Then go more slowly.','Tell withdrawal from relapse: withdrawal starts early, is mostly bodily (dizziness, nausea, odd sensations) and passes.','**After the last dose of an irreversible MAOI, the drug rules continue for at least 2 weeks, and so does the diet if one was needed.** Moclobemide is the exception.'],'Rules of thumb')],['lc23','tmnice','tmhens','tmpres'],['amitriptyline','imipramine','lofepramine','dothiepin','phenelzine','tranylcypromine','isocarboxazid'])]},
{title:'Pull it together',sections:[
 S('cases','Five short cases',[
  cs('A 24-year-old is brought in 90 minutes after taking amitriptyline. She is drowsy, with a pulse of 130, wide pupils and a QRS of 130 ms.','**Severe tricyclic poisoning in progress.** The wide QRS warns of seizures and arrhythmia. Senior help, a monitored bed, airway support and sodium bicarbonate by protocol come before any psychiatric interview.'),
  cs('A man on tranylcypromine took "all his tablets" 3 hours ago. He is calm and his vital signs are normal. The ward asks if he can go home.','No. MAOI overdose is **delayed**, often by 6 to 12 hours and up to 24. He needs monitored observation and the poison centre, however well he looks.'),
  cs('A woman on phenelzine has a pounding headache at the back of her head an hour after a cheese and wine evening. She has old nifedipine capsules in her bag.','**Tyramine reaction.** Measure the blood pressure and send her for emergency care. Stop the phenelzine, and she must not take the nifedipine.'),
  cs('A 79-year-old man on amitriptyline for sleep has fallen twice and cannot pass urine.','Two of the four unwanted blocks explain it: **alpha-1** (falls) and **muscarinic** (retention). The drug is the first suspect, and he needs lying and standing blood pressure and a full medicine review. **He cannot pass urine: that needs a bladder check the same day.** Look for injury from the falls and record an ECG.'),
  cs('A woman with a selegiline 6 mg/24 h patch asks if she can take a cough syrup, since she "does not need the diet".','The diet and the drug rules are separate. No diet at 6 mg/24 h, but **dextromethorphan is still contraindicated**.')],['tmlitfl','tmausm','tmpres','tmaapx'],['amitriptyline','tranylcypromine','phenelzine','selegiline-td']),
 S('mustknow','Ten points to keep',[p('Read these the night before. Two footnotes for the drugs sold outside the US: [[lofepramine]] is rated moderate, not high, for danger in overdose, and neither it nor [[dothiepin]] has a US boxed warning. And for the heart attack point, add [[clomipramine]] (contraindicated) and [[amitriptyline]] (not recommended): avoid every TCA then.'),{type:'mustknow'}],[],['lofepramine','dothiepin','amitriptyline','nortriptyline','phenelzine','moclobemide']),
 S('mnemonics','Memory hooks',[p('Made up for this app. For the sedation hook, add [[dothiepin]] if you work where it is sold: it is rated high too.'),{type:'mnemonics'}],[],['dothiepin'])]}]};

// sources and entries added after the second-agent check (2026-12-26)
(function(){const M=module.exports,sec=id=>M.parts.flatMap(p=>p.sections).find(x=>x.id===id),add=(id,src,from)=>{const x=sec(id);(src||[]).forEach(k=>{if(x.src.indexOf(k)<0)x.src.push(k);});(from||[]).forEach(k=>{if(x.from.indexOf(k)<0)x.from.push(k);});};
 add('uses',['tmclomuk','tmcg113'],['clomipramine','imipramine']);add('amines',[],['dothiepin','lofepramine']);add('maoi-types',[],['moclobemide']);add('heart',['tmamil','tmclomus'],['amitriptyline','clomipramine','moclobemide']);add('tca-overdose',[],['clomipramine','dothiepin']);add('maoi-overdose',[],['selegiline-td','isocarboxazid']);add('diet',[],['phenelzine','isocarboxazid','tranylcypromine']);add('maoi-drugs',[],['phenelzine','tranylcypromine','isocarboxazid','moclobemide']);add('maoi-ae',[],['isocarboxazid','phenelzine','tranylcypromine']);add('washouts',['tmspst'],['tranylcypromine','selegiline-td']);add('surgery',['tmclomus'],['clomipramine']);add('special',[],['lofepramine','dothiepin']);add('before',['tmstat']);add('interactions',[],['imipramine','dothiepin','protriptyline','trimipramine']);add('stopping',[],['moclobemide']);add('mustknow',['tmamil','tmclomus'],['clomipramine']);add('mnemonics',[],['amitriptyline','clomipramine','doxepin','trimipramine','amoxapine','phenelzine','tranylcypromine','isocarboxazid','selegiline-td','moclobemide']);})();
