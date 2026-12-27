// Study guide text: Supplements, medical foods and herbs. Written for this app from the reviewed entries (`from`) and open sources (`src`, see supplement.src.json). No book text.
const p=t=>({type:'p',text:t}),h=t=>({type:'h',text:t}),li=(items,title,ordered)=>({type:'list',items,title,ordered}),defs=(items,title)=>({type:'defs',items,title}),
 call=(kind,text,title)=>({type:'callout',kind,text,title}),tb=(caption,head,rows,note,wide)=>({type:'table',caption,head,rows,note,wide}),flow=(title,steps)=>({type:'flow',title,steps}),cs=(text,point)=>({type:'case',text,point}),
 S=(id,title,blocks,src,from)=>({id,title,blocks,src:src||[],from:from||[]});
const ALL=['ginkgo','ginseng','kava','kratom','st-johns-wort','valerian','hydroxytryptophan','huperzine-a','s-adenosylmethionine','l-methylfolate','n-acetylcysteine','omega-3'];
module.exports={cls:'supplement',intro:`Your patient takes four things. Three are on the chart. The fourth is in the kitchen, came from a cousin or a website, and may be the reason the clozapine level fell or the sleep disappeared. This guide is arranged by what people take these products for (mood, calm, sleep, memory, energy, relief from opioids) and asks two plain questions of each: does it work, and what can it do to the rest of the treatment?`,
objectives:[`Take a supplement history that finds the product, the dose, the brand and the reason, without shaming the person`,`Name the drugs that St. John's wort weakens, and explain what happens to their levels when it is stopped`,`Say in one honest sentence how strong the evidence is for each of the twelve products, and where guidelines disagree`,`Recognise serotonin syndrome, mania, liver injury, bleeding, kratom overdose and cholinergic poisoning when a supplement may be the cause, and name the first actions`,`Advise which products the surgeon and anaesthetist must hear about, and why`],
parts:[
{title:'What these products are, and why to ask',sections:[
 S('what','What this chapter covers and leaves out',[
  p(`**Twelve products, three groups, one thing in common: none is an FDA-approved psychiatric drug in the form patients buy.**`),
  tb('The three groups',['Group','Products','In one line'],[
   ['Herbs','[[^st-johns-wort]], [[kava]], [[valerian]], [[ginkgo]], [[ginseng]], [[kratom]]','Plant parts or extracts. Many ingredients, varying strength'],
   ['Single substances','[[^hydroxytryptophan]] (5-HTP), [[s-adenosylmethionine]] (SAMe), [[huperzine-a]]','One active molecule, sold as a supplement'],
   ['Medical food group','[[^l-methylfolate]], [[n-acetylcysteine]] (NAC), [[omega-3]]','Only the first is sold as a medical food. The other two are also made as prescription products']],'',true),
  p(`Why should a psychiatrist care? Because "natural" says where a thing comes from, not what it does.`),
  li([`**Levels.** [[^st-johns-wort]] lowers clozapine, quetiapine, methadone and many more.`,`**Serotonin.** St. John's wort, 5-HTP and SAMe can add to an antidepressant.`,`**Mania.** Reported with St. John's wort, SAMe, 5-HTP and ginseng.`,`**Liver.** Kava and kratom above all.`,`**Bleeding.** Ginkgo and omega-3.`,`**Sedation and breathing.** Kava, valerian and kratom on top of alcohol, benzodiazepines or opioids.`],'Six reasons to ask'),
  p(`**Taught elsewhere.** [[^melatonin]], [[tianeptine]], [[caffeine]], [[yohimbine]], [[cannabidiol]] and [[thiamine]] have their own pages. You will meet the first four again here when they turn up in a shop bottle.`),
  call('key',`Three questions for every product: **Does it work for this? What does it do to the other drugs? What harm would I see first?**`)],[],ALL.concat(['melatonin','tianeptine','caffeine','yohimbine','cannabidiol','thiamine'])),
 S('law','Supplement, medical food, herbal medicine, drug',[
  p(`Two bottles stand on the same shelf. One was tested before sale; the other was not. **The law, not the look of the label, decides which.**`),
  tb('Four legal boxes',['Box','What must be shown before sale','What it may claim'],[
   ['**Drug** (US)','Safety and efficacy, to the FDA','To treat a disease'],
   ['**Dietary supplement** (US, under the DSHEA law of 1994)','No FDA approval. The company is responsible for safety. A new ingredient needs a notice to the FDA at least **75 days** before marketing','How it affects structure or function, **not** that it treats, prevents or cures a disease. A disclaimer must say that the FDA has not evaluated the claim'],
   ['**Medical food** (US)','The FDA keeps no full list and the guidance describes no approval step. It is a food for the dietary management of a disease with **distinctive nutritional needs**, used under a physician\'s supervision','Dietary management of that disease. "Rx only" on the label is not allowed: that phrase belongs to drugs'],
   ['**Herbal medicine** (EU), well-established use','Published literature: at least **10 years** of medicinal use in the EU, recognised efficacy, acceptable safety','A medical indication'],
   ['**Herbal medicine** (EU), traditional use','No clinical trials required. Enough safety data, at least **30 years** of use, **15 of them in the EU**, and a plausible effect','A minor complaint that needs no doctor']],'US rows: FDA consumer page and the medical food guidance of March 2023. EU rows: European Medicines Agency.',true),
  p(`**The FDA acts mainly after a product is on sale.** It inspects, collects reports of harm and can remove a product. Ephedra is the example: on **12 April 2004** a rule took effect declaring supplements with ephedrine alkaloids adulterated, because they carried an unreasonable risk of illness or injury.`),
  p(`**A medical food is a narrow idea.** The FDA's examples are inborn errors of metabolism such as phenylketonuria. It says that diabetes and pregnancy do not generally qualify. A product can call itself a medical food without the FDA having judged that it works for depression.`),
  p(`**In the Philippines,** Department of Health Administrative Order 2010-0008 requires advertisements for food and dietary supplements to say, in Filipino, that the product **is not a medicine and should not be used to treat any illness**. The Court of Appeals upheld the order in November 2014. We could not confirm the exact label wording in force in 2026.`),
  call('exam',`US supplement: **no approval of efficacy or safety before sale**. EU "traditional use": plausible, **not proven**.`)],['spfdaqa','spfdamf','speph','spemah','spphao','spphca'],['l-methylfolate']),
 S('quality','What is really in the bottle',[
  p(`Every trial result in this chapter belongs to **the product that was tested**. The bottle in your patient's bag may be something else.`),
  tb('What analysts found',['Product','Finding'],[
   ['[[^huperzine-a]]','22 US products: a serving held from unmeasurably little to 267.1 micrograms. **Only 2 were within 10% of the label**'],
   ['[[^ginkgo]]','In one analysis of 59 products, **48 were adulterated**'],
   ['[[^melatonin]] gummies','2023 study: **22 of 25 mislabelled**, holding 74% to 347% of the stated amount'],
   ['[[^yohimbine]]','49 US brands: none to 12.1 mg a serving. Only 11 stated an amount'],
   ['[[^kratom]]','Fentanyl, *Salmonella* and heavy metals reported'],
   ['Products with hidden drugs','FDA warnings named hidden drugs in supplements **776** times (746 different products) between 2007 and 2016. Of the 776, 45.5% were sold for sex, 40.9% for weight loss and 11.9% for muscle']],'From the drug entries and a 2018 review of FDA warnings.',true),
  p(`**The lesson of 1989.** People taking **L-tryptophan** supplements fell ill with severe muscle pain and very high eosinophil counts: the **eosinophilia-myalgia syndrome**. By 10 July 1990 the US count was **1,531 cases and 27 deaths**, and 97% of the patients had taken tryptophan. The illness is tied to contaminated product. A "simple amino acid" was only as safe as the factory that made it.`),
  p(`**Read the hidden-drug list as a psychiatrist.** In the FDA list, 17 weight-loss products contained **fluoxetine**, 14 sexual products contained **dapoxetine**, and most weight-loss products (84.9%) contained **sibutramine**. A patient on an MAOI who buys a slimming tea may be taking a serotonergic drug without knowing.`),
  tb('What a quality mark tells you',['It says','It does not say'],[
   ['**USP Verified:** holds the listed ingredients in the stated amounts, no harmful level of named contaminants, breaks down in time, made to good manufacturing rules','That the product **works**, or that it is safe with your patient\'s other drugs'],
   ['"Standardised", "verified" or "certified" in the maker\'s **own** words','Anything certain: NCCIH says these words do not guarantee quality']]),
  p(`The FDA has also found **warfarin** and **phenytoin** in products sold as supplements. An unexplained bruise or a level that makes no sense can have its answer in the bottle.`),
  call('pearl',`Ask for **the bottle, a photograph or the web page**. Record brand, species or extract, and the amount per serving. "Ginkgo" alone tells you very little.`)],['sptuck','spems','spusp','spwise'],['huperzine-a','ginkgo','melatonin','yohimbine','kratom','hydroxytryptophan']),
 S('who-uses','How many take them, and how many tell',[
  p(`Assume the answer is yes until the patient says no.`),
  tb('Numbers worth remembering',['Who','Figure'],[
   ['US adults, any supplement in the past 30 days (2017 to 2018)','**57.6%**: women 63.8%, men 50.8%'],
   ['US women aged 60 and over','**80.2%**'],
   ['US adults aged 60 and over taking omega-3','21.8%'],
   ['Adults in Luzon aged 20 to 50 (3,072 people), any complementary medicine','**43%**'],
   ['Users of biological products (herbs, supplements) who told their medical provider, 14 studies pooled','**33%** (95% confidence interval 24 to 43%)'],
   ['Metro Cebu, 316 people surveyed online in 2023, who inform their provider','57% (a hand-picked sample, not a population figure)']],'',true),
  p(`**Psychiatric patients.** In a US telephone survey of 1997 to 1998, people with a psychiatric problem used herbs and supplements about as often as others (11.9% against 10.4%), but they took **St. John's wort** more often: 3.3% against 0.8%. The figures are old; the pattern is worth knowing.`),
  p(`**Does it matter?** A 2015 US study put emergency visits linked to supplements at about **23,000 a year**.`),
  li([`**They feared disapproval.**`,`Nobody asked.`,`They thought it did not matter, or that the product was safe.`,`They thought the doctor would know nothing about it.`,`There was no time.`],'Why people do not tell (2019 review)'),
  call('key',`Two reasons for silence are in our hands: patients **fear our disapproval**, and **we do not ask**. The commonest reason given for telling is that somebody asked.`)],['spnchs','spactam','spfoley','spcebu','sphmds','spwise'],['st-johns-wort']),
 S('history','Taking a supplement history',[
  p(`One open question is not enough. People do not count tea, powder, a gummy or a drink from a kratom bar as medicine.`),
  flow('Two minutes, at every first visit and before every new prescription',[
   ['Ask by purpose','"Do you take anything to help with **mood, sleep, nerves, memory, energy, pain or weight**?"'],
   ['Ask by name','"St. John\'s wort? Fish oil? Ginkgo? Melatonin? Kava or kratom drinks? 7-OH? Anything from the gym or from a relative abroad?"'],
   ['See it','Bottle, photograph or web page. Brand, extract, amount, how often, since when.'],
   ['Ask why','"What were you hoping it would do?" The answer is often the untreated symptom.'],
   ['Check the clash','Contraception, anticoagulants, antidepressants, clozapine, methadone and other opioids, benzodiazepines and alcohol, antiseizure, HIV, transplant and cancer medicines. History of mania, seizures, liver disease. Pregnancy.'],
   ['Write it down','On the medicine list, with a start date. **Record the stop date too**: levels of other drugs may rise after it.']]),
  tb('Words that open the door',['Rather than','Try'],[
   ['"You are not taking any herbs, are you?"','"Many people take something extra. What do you take?"'],
   ['"That is useless."','"Let us look at what it can and cannot do."'],
   ['"Stop it."','"This one clashes with your tablets, so we need to stop it safely. Let me show you why."']]),
  {type:'monitoring',tracks:['ask']},
  call('pearl',`Ask again when **a level changes for no reason, a stable patient turns manic, sleep vanishes, or liver tests rise**.`)],['spfoley'],ALL),
 S('evidence-read','How to read the evidence words',[
  p(`The same supplement can be "recommended" in one document and "third line" in another. Both can be honest: they use different rulers.`),
  tb('Four rulers',['Source','Its words','What they mean'],[
   ['**WFSBP and CANMAT taskforce, 2022** (a guideline only for nutrients and herbs)','**+++** recommended; **++** provisionally recommended; **+** weakly recommended; **+/-** not currently recommended (mixed or unclear); **-** not recommended','Only a meta-analysis or at least two randomised trials counted. 80% of the group had to agree. **Dementia and sleep disorders were not covered**'],
   ['**CANMAT depression guideline, 2023 update**','First, second and third **line**','Strength of evidence plus expert judgement on safety and practicality. Third line can rest on weak evidence'],
   ['**EU herbal monograph**','"Well-established use" or "traditional use"','The first rests on published evidence of efficacy, the second on long use'],
   ['**Cochrane**','High, moderate, low or very low **certainty**','How likely the figure is to change with better trials']],'',true),
  p(`**CANMAT 2023 sets the frame:** no complementary treatment has evidence comparable to first-line psychotherapy or medication in moderate to severe depression. Alone, such treatments are for **mild** episodes; in moderate episodes some may be added on. **St. John's wort is the exception: never add it to an antidepressant.**`),
  p(`**Why bright early results fade.** The taskforce blames varied doses and extracts that were not standardised. Trial size matters too. In the Cochrane review of St. John's wort, the nine **smaller** placebo trials gave a response ratio of 1.87, and the nine **larger** ones only 1.28. Small positive trials are a reason to look further, not a reason to prescribe.`),
  call('exam',`"**No adequate data**" means **unknown**. It never means safe.`)],['sptask22','sptasksum','lc23','spemah','spcochsjw'],[])]},
{title:'Mood: St. John\'s wort, the methyl donors, 5-HTP and omega-3',sections:[
 S('sjw','St. John\'s wort: the herb that acts like a drug',[
  p(`*Hypericum perforatum* is a yellow-flowered plant. Two constituents matter to you. **Hypericin** is often used to standardise extracts. **Hyperforin** is the one that switches on drug metabolism. Products differ widely, above all in hyperforin.`),
  p(`**How it might lift mood (a model).** In the laboratory hyperforin slows the reuptake of serotonin, noradrenaline and dopamine, and also of GABA and glutamate. It does not sit on the transporter as an SSRI does; it seems to change the flow of sodium that the transporters run on. Whether this explains the clinical effect is **not settled**. What is certain enough to act on: it adds to serotonergic drugs.`),
  {type:'drugs',ids:['st-johns-wort']},
  call('key',`Treat it as **an antidepressant with strong interactions** that happens to be sold without a prescription.`)],['sphyf','spapay','sphypmech'],['st-johns-wort']),
 S('sjw-evidence','Does St. John\'s wort work? Both sides',[
  p(`Of all the products here, this one has the best evidence in depression. It also has a famous negative trial and guidelines that point in opposite directions.`),
  tb('The numbers',['Source','Result'],[
   ['**Cochrane 2008:** 29 trials, 5,489 people','Response against placebo: ratio 1.28 in larger trials, 1.87 in smaller ones. Against SSRIs **1.00** (12 trials). Fewer people stopped for side effects than on SSRIs. **Trials from German-speaking countries were more favourable**'],
   ['**Systematic review 2016:** 35 trials, 6,993 people','Response ratio **1.53** against placebo and **1.01** against antidepressants. Mild and moderate depression only: a single trial was devoted to severe illness'],
   ['**US trial 2002:** 340 outpatients with moderately severe depression, 8 weeks','Full response: placebo **31.9%**, St. John\'s wort **23.9%**, sertraline **24.8%**. Neither beat placebo on the main measures (sertraline did on a secondary one)']],'',true),
  p(`**Read the 2002 trial with care.** It is often quoted as proof that the herb fails. But **sertraline failed too**, so the trial may not have been able to detect a working drug. The authors say so, and add that nothing in the data hinted at benefit from the herb.`),
  tb('What guidelines say',['Guideline','Position'],[
   ['CANMAT 2023 (Canada)','**First line for mild**, second line for moderate episodes'],
   ['WFSBP and CANMAT taskforce 2022','**Recommended (+++)** alone for mild to moderate depression'],
   ['NICE NG222 (UK; wording kept from 2009)','May help less severe depression, but **do not prescribe it or advise its use**: uncertain doses, varying preparations, serious interactions'],
   ['VA/DoD 2022 (US)','**Weak** suggestion, St. John\'s wort **on its own**, only for **mild** depression in people who are **not pregnant or breastfeeding** and who prefer a herbal treatment'],
   ['ACP 2023 (US)','Its recommendations **do not include** St. John\'s wort']],'',true),
  p(`So the disagreement is less about whether the extract works than about **whether anyone can control what the patient buys**. The data are too few to support it in **severe depression** or as **maintenance** treatment.`),
  call('exam',`Mild depression in an adult, not pregnant or breastfeeding, no other medicines: guidelines differ. Severe depression, suicidal risk or a full medicine list: **not this**.`)],['spcochsjw','spapay','sphyp02','lc23','sptask22','spnice222','spvadod','spacp'],['st-johns-wort']),
 S('sjw-induction','Why other drugs stop working',[
  p(`Hyperforin binds the **pregnane X receptor (PXR)**, a sensor inside cells that responds to foreign chemicals. The cell answers by making more **CYP3A4**, more **P-glycoprotein** and some other enzymes. Drugs that use these routes are broken down or pumped out faster. The dose is the same, the tablet is swallowed, and the level falls.`),
  flow('Slow to come, slow to go',[
   ['Start','More enzyme is built over days. Other drugs weaken.'],
   ['Two weeks','In 12 healthy men, clearance of the test drug midazolam by mouth was about **1.4 times** its starting value.'],
   ['Stop','After 3 days clearance was still raised (about 1.17 times).'],
   ['About one week later','Back to the starting value on average; it varies. **The other drug\'s level has climbed again.**']]),
  tb('Psychiatric and related drugs affected',['Drug','What happens'],[
   ['[[^clozapine]]','Strong inducer: the label says **not recommended**'],
   ['[[^quetiapine]]','Much lower levels. The label has a dose rule for potent inducers; avoiding the herb is simpler'],
   ['[[^methadone]], [[buprenorphine]]','Lower levels and **withdrawal**. When the herb stops: sedation and breathing depression'],
   ['[[^carbamazepine]], [[phenytoin]], [[phenobarbital]], [[valproate]]','Levels may fall: **seizures**'],
   ['[[^alprazolam]], [[diazepam]], [[midazolam]]','Less effect'],
   ['[[^amitriptyline]], [[aripiprazole]], [[methylphenidate]], [[lithium]]','Lowered or may be lowered (lithium is listed by a UK label)'],
   ['[[^zolpidem]]','Its label does not recommend the combination']],'Also lowered or possibly lowered: digoxin, simvastatin, thyroxine, oxycodone, calcium channel blockers, omeprazole, theophylline. From the drug entries.',true),
  p(`**Is a low-hyperforin extract safer?** A 2020 review found no clinically relevant interactions at **1 mg of hyperforin a day or less**. Three of its four authors worked for a maker of the herb, and most labels do not tell you the content. Treat every product as interacting.`),
  {type:'monitoring',tracks:['sjw']},
  call('caution',`The dangerous day can be the day the patient does what you asked and **stops**. Plan the levels of the other drugs for the next **1 to 2 weeks**.`),
  p(`**Before surgery:** UK product advice is to stop **10 days** ahead; SPAQI, a US perioperative society, as summarised by OpenAnesthesia (July 2025), says **2 weeks**. Tell the anaesthetist early. **Warfarin is contraindicated:** if the two have already been taken together, check the INR and make an urgent plan with a senior.`)],['sphyf','spimai','spspaqi'],['st-johns-wort','clozapine','quetiapine','methadone','buprenorphine','carbamazepine','phenytoin','phenobarbital','valproate','alprazolam','diazepam','midazolam','amitriptyline','aripiprazole','methylphenidate','lithium','zolpidem']),
 S('sjw-contraception','Contraception, clots, transplants and HIV',[
  p(`Psychiatrists rarely prescribe these drugs. Their patients take them, and here the price of a lower level is a pregnancy, a clot, a lost kidney or a resistant virus.`),
  tb('What not to combine with St. John\'s wort',['Group','Position','What can happen'],[
   ['Warfarin and other coumarins','**Contraindicated**','Less anticoagulation'],
   ['Apixaban; rivaroxaban','Apixaban label: avoid. Rivaroxaban levels may fall','Stroke, clots'],
   ['Ciclosporin, tacrolimus, sirolimus, everolimus','**Contraindicated**','Organ rejection'],
   ['HIV protease and reverse transcriptase inhibitors','**Contraindicated**','Loss of HIV control'],
   ['Irinotecan, imatinib and other affected cancer drugs','**Contraindicated**','Weaker treatment'],
   ['Hormonal contraceptives','**Advise against**','Unplanned pregnancy']],'',true),
  p(`**The UK evidence on contraception.** In March 2014 the regulator (MHRA) reported 19 suspected interactions since 2000; **15 ended in an unplanned pregnancy**. Implants are included. Its advice: women who rely on hormonal contraception should not take products with St. John's wort.`),
  li([`**Affected:** combined pill, patch and ring, progestogen-only pill, implant.`,`**Not affected:** the progestogen injection, copper coil and hormonal coil.`,`**If she keeps taking the herb:** NHS specialists recommend an intrauterine method.`,`**With another hormonal method, this app\'s drug page:** add condoms during use and for **28 days after stopping**.`,`**NHS Specialist Pharmacy Service, stricter:** keeping the method and adding condoms (for at least 28 days after) is only for **short use, under 2 months**. For longer, change to an intrauterine method or the medroxyprogesterone injection.`],'Contraception while taking St. John\'s wort'),
  p(`**Emergency contraception can fail too (MHRA, September 2016).** If she has taken an enzyme inducer such as this herb in the **last 4 weeks**, send her urgently to a contraception service: a **copper intrauterine device** is preferred, **ulipristal is not recommended**, and the usual **levonorgestrel** dose may not be enough.`),
  p(`[[^carbamazepine]] can weaken hormonal contraception in the same way, so it earns the same question.`),
  call('caution',`**Clopidogrel** goes the other way: its effect becomes stronger, with more bleeding. "Weaker" is the rule, not a law.`)],['spmhra','spsps','spmhraec'],['st-johns-wort','carbamazepine']),
 S('sjw-serotonin','Serotonin syndrome, mania and sunlight',[
  p(`**Not with a serotonergic drug.** St. John's wort is not combined with SSRIs, SNRIs, tricyclics, MAOIs, [[buspirone]], triptans, [[tramadol]], [[dextromethorphan]] or any other serotonergic drug or supplement (for example linezolid or 5-HTP). CANMAT calls the size of the risk with SSRIs and SNRIs uncertain. Uncertain is not a licence: **do not combine**.`),
  p(`**Switching.** Published advice is thin. One review asks for a **14-day gap** around [[tranylcypromine]]. For other antidepressants we found no agreed washout, so this is a decision for a senior or pharmacist, using the rules of the prescribed drug. The MAOI rules are in [the TCAs and MAOIs guide](#/learn/class/tca-maoi/guide).`),
  tb('Three more harms',['Harm','What you see','What to do'],[
   ['**Mania or worse psychosis**','Case reports. Less sleep, speed, irritability after starting','Ask about bipolar disorder **before**. **New mania is an emergency:** stop the herb, keep the person safe, ask directly about suicidal thoughts, call for senior help and follow the hospital protocol or poison centre. Recheck drugs whose levels rise once it stops'],
   ['**Photosensitivity**','Burning, tingling skin, more in fair people','Sun protection. UK advice: not with known photosensitivity or phototherapy'],
   ['**Overdose**','Confusion, seizures','Supportive care, and shield from sunlight for 1 to 2 weeks. Senior help and poison centre']]),
  call('emergency',`**Agitation or confusion, sweating, tremor, fast pulse, fever, clonus** in someone on St. John's wort and a serotonergic drug: think serotonin syndrome. Stop both. Check temperature, clonus and rigidity. **Call for senior help and follow the hospital protocol or poison centre.** The rest is on the page for [serotonin syndrome](#/learn/effect/serotonin).`)],['lc23'],['st-johns-wort','buspirone','tramadol','dextromethorphan','tranylcypromine']),
 S('one-carbon','Folate, methyl groups and monoamines',[
  p(`Two products in this part, L-methylfolate and SAMe, sit on the same small wheel of chemistry. Learn the wheel once.`),
  li([`Folate from food or tablets is turned, in several steps, into **L-methylfolate** (5-MTHF), the main form in plasma.`,`The enzyme **MTHFR** makes the last step.`,`L-methylfolate hands its methyl group to homocysteine. **Vitamin B12** is needed here.`,`Homocysteine becomes methionine, and methionine becomes **SAMe**.`,`SAMe gives methyl groups away, including in the making of monoamine transmitters.`,`What is left turns back into homocysteine, and the wheel goes round.`],'The one-carbon cycle in six steps',true),
  p(`**The antidepressant idea is a model:** more methyl groups, better monoamine synthesis, better mood. It fits the chemistry. It does not prove that adding folate treats depression, and the trials, as you will see, are modest.`),
  p(`**What the studies show.** People with depression often have lower folate, and low folate goes with worse and longer episodes. But these are observations. Depression may lead to poor eating, and then to low folate. A 2023 review says plainly that the simple story, low folate so low monoamines, **lacks sufficient support**.`),
  p(`**"My MTHFR gene is faulty."** You will hear this from patients who bought a test. The American College of Medical Genetics titled its 2013 document "lack of evidence for MTHFR polymorphism testing"; in 2020 it kept it as a practice resource. The College of American Pathologists advises against the test for clots and pregnancy loss. It lists **choosing depressed patients for folate** among a few limited uses, yet adds that a link between the variants and depression was not confirmed. So: not a routine test, and no reason for alarm.`),
  call('pearl',`Notice where **B12** sits: with B12 short the wheel jams. See the B12 warning under L-methylfolate.`)],['spfolrev','spmthfr','spacmg','spb12'],['l-methylfolate','s-adenosylmethionine']),
 S('methylfolate','L-methylfolate: small effect, one trap',[
  p(`Sold in the US as a medical food. The two trials that made its name were published together in 2012, and they are a lesson in **dose**. Both were paid for by the maker of the product.`),
  tb('Added to an SSRI that had not worked',['Trial','Dose','Result'],[
   ['First, 148 people','7.5 mg a day; some went up to 15 mg','**No better than placebo**'],
   ['Second, 75 people','15 mg a day','Response **32.3% against 14.6%** (number needed to treat about 6)'],
   ['Meta-analysis 2022','Mixed','Response ratio 1.25; moderate to high risk of bias']]),
  p(`**Guidelines:** CANMAT 2023 puts it second line, as an add-on in mild to moderate depression. The 2022 taskforce recommends it provisionally (++) at 15 mg (its abstract prints +; the body and the summary paper say ++), and gives **plain folic acid** a minus. For negative symptoms of schizophrenia the taskforce also says ++, on small trials.`),
  {type:'drugs',ids:['l-methylfolate']},
  call('caution',`**Check vitamin B12 first.** High-dose folate can correct the anaemia of B12 deficiency and hide it, while **nerve damage goes on**. Think of older people, vegans, and people on metformin or acid-lowering drugs. Ask about numb feet and unsteady gait. **B12 deficiency can itself look like depression, mania or psychosis**, and fewer than 20% of people with a low level have the large-cell anaemia you were taught to look for. Watch seizure control as well: folate may lower the levels of [[carbamazepine]], [[valproate]], [[phenytoin]] and [[phenobarbital]].`)],['lc23','sptask22','spb12','spmfpap','sptasksum'],['l-methylfolate','carbamazepine','valproate','phenytoin','phenobarbital']),
 S('same','SAMe: a methyl donor with mixed trials',[
  p(`The body makes SAMe from methionine. As a supplement it is sold as different salts, so the milligrams on the label may count the SAMe or the whole salt.`),
  tb('Why the evidence is called mixed',['Source','Finding'],[
   ['Cochrane 2016','Alone: no clear difference from placebo. One add-on trial (73 people) favoured SAMe. All low or very low certainty'],
   ['Meta-analysis 2024','Better than placebo overall, but **no benefit as an add-on**'],
   ['Taskforce 2022','Add-on: weakly recommended (+). Alone: not currently recommended (+/-)'],
   ['Dose doubling, from a 12-week trial of 189 people','65 people who had not improved had SAMe, escitalopram or placebo doubled: **no significant difference** between the three (the trial as a whole had found none either)'],
   ['CANMAT 2023','**Moved down** from second to third line, as an add-on in mild to moderate depression']],'Cochrane\'s single add-on trial and the 2024 pooled analysis disagree about add-on use.',true),
  {type:'drugs',ids:['s-adenosylmethionine']},
  p(`**Mania** is the harm to remember, mainly in bipolar disorder and with injected forms. Only one case of **serotonin syndrome** is on record ([[clomipramine]] raised in a 71-year-old taking SAMe). That does not make the combination safe: with any serotonergic drug, MAOIs included, monitor closely.`),
  call('emergency',`**New mania:** stop SAMe, keep the person safe, ask directly about suicidal thoughts, **call for senior help and follow the hospital protocol or poison centre**.`),
  call('exam',`A "natural antidepressant" can cause a **natural-looking mania**. Ask about past highs before anyone starts SAMe.`)],['lc23','sptask22','spsamehd'],['s-adenosylmethionine','clomipramine']),
 S('htp','5-HTP: one step from serotonin',[
  p(`Tryptophan becomes 5-HTP, and 5-HTP becomes serotonin. The first step is the slow one. **5-HTP skips it.** Much of the conversion happens outside the brain, which explains the nausea. Some old trials added **carbidopa** to block that; it raises 5-HTP levels about tenfold, and belongs in research, not in the kitchen.`),
  {type:'drugs',ids:['hydroxytryptophan']},
  p(`**Evidence: weak.** Cochrane (2002) found only two usable trials, 64 people, for tryptophan and 5-HTP together: they favoured the supplement but were too weak to decide. A 2020 meta-analysis was positive, with few placebo controls. The 2022 taskforce puts both in "not currently recommended" (+/-): no guideline recommends 5-HTP.`),
  call('emergency',`**5-HTP and an MAOI must not meet.** With any serotonergic drug, new agitation, sweating, fever or clonus is [serotonin syndrome](#/learn/effect/serotonin) until ruled out: stop both, **call for senior help and follow the hospital protocol or poison centre**. Muscle pain with a high eosinophil count: stop it and investigate.`)],['sptask22','spems'],['hydroxytryptophan']),
 S('omega3','Omega-3: count the EPA',[
  p(`Fish oil holds two long fatty acids: **EPA** and **DHA**. In depression trials the EPA matters. Mixtures dominated by DHA did not work. How EPA might act on mood is not established; changes in cell membranes and inflammation are **models**.`),
  tb('Same word, different products',['Product','What it is','Approved for'],[
   ['Fish oil from a shop','Very variable EPA and DHA','Nothing (US supplement)'],
   ['Omega-3-acid ethyl esters (Lovaza and generics)','EPA 465 mg and DHA 375 mg in each 1 g capsule: a ratio **well under 2 to 1**','Very high triglycerides'],
   ['Icosapent ethyl (Vascepa)','EPA only','Very high triglycerides; heart risk in selected adults on a statin']]),
  {type:'drugs',ids:['omega-3']},
  p(`**No upper limit is set for psychiatric use**, and atrial fibrillation risk rises with dose: a safety figure quoted for supplements is not a promise of safety.`),
  call('pearl',`"1,000 mg fish oil" on the front is not 1,000 mg EPA. **Turn the bottle round** and add up the EPA per capsule.`)],['spisnpr'],['omega-3']),
 S('omega3-evidence','Omega-3 in depression: why guidelines disagree',[
  p(`These expert groups read overlapping trials and came to different answers.`),
  tb('Who says what in major depression',['Source','Position'],[
   ['ISNPR 2019','**Supports** it as an add-on: pure EPA, or EPA to DHA above 2 to 1, 1 to 2 g of EPA a day, at least 8 weeks'],
   ['WFSBP and CANMAT taskforce 2022','Add-on: **recommended (+++)**. Alone: not currently recommended (+/-)'],
   ['Cochrane 2021','34 placebo trials, 1,924 people; pooled result (33 trials): about **2.5 points** on the Hamilton scale, below the 3 points set as worthwhile. **Very low certainty**'],
   ['CANMAT 2023','**Moved down** from second to third line, mild depression only'],
   ['US guidelines, read through a 2023 editorial','VA/DoD 2022: recommends **against**. American Psychological Association 2019: not enough evidence']],'',true),
  p(`**What explains the gap?** Cochrane pooled every formula and asked how sure we can be. The supporters looked at EPA-rich add-on trials. Both statements can be true: a small average effect, very uncertain, perhaps better with EPA added to an antidepressant.`),
  p(`**Prevention failed.** In VITAL-DEP, 18,353 adults aged 50 or over without depression took 1 g of fish oil or placebo for a median of **5.3 years**. Depression was slightly **more** common with omega-3 (hazard ratio 1.13), and mood scores did not differ.`),
  tb('Other uses',['Use','What is known'],[
   ['Bipolar depression, add-on','Weak (lowest positive grade). Not shown to help mania'],
   ['Schizophrenia','No efficacy (taskforce)'],['**Preventing psychosis** in young people at high risk','An early Vienna trial (2010) was positive. The larger **NEURAPRO** trial (304 people) was not: six months of treatment; after a mean 3.4 years, 12% against 14% had become psychotic'],['ADHD','Mixed data'],['Dementia','Mild to moderate Alzheimer disease: no benefit shown (Cochrane 2016); other dementias not studied']]),
  call('exam',`Omega-3 in depression: **EPA-rich, added on, small and uncertain effect, no prevention.**`)],['spisnpr','sptask22','spcoch3','lc23','spafpg','spvital','spneura'],['omega-3']),
 S('omega3-risks','Fish oil, heart rhythm and bleeding',[
  p(`Fish oil has a gentle reputation. At high dose it is a drug with two measurable harms.`),
  tb('The figures',['Harm','Numbers'],[
   ['**Atrial fibrillation or flutter**','Meta-analysis: hazard ratio **1.49** above 1 g a day and 1.12 at 1 g or less. Icosapent ethyl 4 g: admission for it in 3% against 2% on placebo; more likely with past atrial fibrillation'],
   ['**Bleeding**','Icosapent ethyl: 12% against 10%. Higher with aspirin, clopidogrel or warfarin'],
   ['**LDL cholesterol**','Rises with DHA-containing products, not with EPA alone'],
   ['**Allergy**','Caution with fish or shellfish allergy']]),
  p(`**The European regulator agrees.** In September 2023 the EMA safety committee asked for atrial fibrillation to be listed as a **common** side effect of prescription omega-3-acid ethyl esters. In trials in people with heart disease or heart risk factors, the risk rose with dose and was highest at 4 g a day. If it develops, the medicine is stopped for good.`),
  li([`Past atrial fibrillation, or palpitations now?`,`Aspirin, clopidogrel, or an anticoagulant as well?`,`Allergy to fish or shellfish?`,`An operation planned? Tell the surgeon.`],'Four things to ask before any fish oil, and again during it'),
  p(`Some people offered omega-3 for mood also take aspirin or an anticoagulant. Weigh a small and uncertain gain in mood against a small and better-proven risk.`),
  call('caution',`**New palpitations, breathlessness or fainting** on fish oil: pulse and ECG the same day, and call for senior help. Heavy or unexplained bleeding is an emergency: call for senior help and follow the hospital protocol.`)],['spprac'],['omega-3']),
 S('mood-others','Other products people take for mood',[
  p(`These have no page in this app. Here is only how the 2022 taskforce graded them for unipolar depression, so that you can answer the question at the bedside.`),
  tb('Taskforce 2022 grades, unipolar depression',['Product','Grade','Note'],[
   ['Saffron','++','CANMAT 2023: third line, mild depression; the trials have major limitations'],
   ['Curcumin','++','**Liver:** US liver guidance (2022) lists turmeric and curcumin among products that injure it'],
   ['Zinc, added to an antidepressant','++',''],
   ['Probiotics','++ added on; + alone','Strains differ from trial to trial'],
   ['Vitamin D','+',''],
   ['Lavender','+','CANMAT 2023: third line, mild'],
   ['Creatine, rhodiola, vitamin C, tryptophan','+/-','Mixed or unclear. CANMAT puts rhodiola (roseroot) third line, mild'],
   ['Magnesium, inositol, folic acid','-','Not recommended']],'++ provisionally recommended; + weakly recommended; +/- not currently recommended; - not recommended. A blank note does not mean no harm: only grades are listed. Tryptophan, for example, can add to serotonergic drugs and cause serotonin syndrome.',true),
  p(`**Provisionally recommended is not the same as proven.** It means two or more trials, or a meta-analysis, leaned the right way. None of these replaces treatment for a moderate or severe episode.`),
  call('key',`When a patient asks "is it worth trying?", ask back: **how severe is the episode, what else are you taking, and what will we do if it has not helped by a date we agree now?**`)],['sptask22','lc23','spaasldt'],[])]},
{title:'Anxiety, sleep and the sedating herbs',sections:[
 S('kava','Kava: calm at a price',[
  p(`Kava comes from the root of *Piper methysticum*. The traditional drink is made by soaking the root in cold water or coconut milk. Shop products are mostly extracts made with alcohol or acetone. The active compounds are the **kavalactones**. They sedate and relax muscle.`),
  p(`**How it acts is not settled.** An effect on GABA is often proposed: treat that as a **model**. What you can see at the bedside is a sedative that adds to other sedatives.`),
  {type:'drugs',ids:['kava']},
  p(`**This app gives no dose to take.** The amounts used in trials appear only inside the liver warning of the fold-out, to show that study doses were not proven safe. **Depression has been reported** with kava: ask about mood and suicidal thoughts, and get senior help the same day if there is risk.`)],['spfdakava','spspaqi'],['kava']),
 S('kava-evidence','Does kava work? Early hope, later trial',[
  p(`The story follows a familiar path: small positive trials first, a longer and larger one later.`),
  tb('Both sides',['Side','What it rests on'],[
   ['**For**','Cochrane (2003): 12 trials, 700 people. On the Hamilton anxiety scale 3.9 points better than placebo (7 trials, 380 people), but the true figure could lie anywhere from 0.1 to 7.7. The authors call the effect **small and not robust**'],
   ['**Also for**','NCCIH and the 2022 taskforce both note possible short-term benefit for anxiety symptoms'],
   ['**Against**','A 16-week trial in **171 adults with generalised anxiety disorder**: no better than placebo, with poorer memory, more tremor and more abnormal liver tests'],
   ['**Taskforce 2022**','Generalised anxiety disorder: **not recommended (-)**']]),
  p(`**The two sides do not answer the same question.** Feeling tense for a few weeks is not generalised anxiety disorder, and a short sedative effect is not treatment. The drug page sets the possible short-term benefit against the liver risk and decides against kava.`),
  p(`What a patient who likes kava usually needs is a good assessment, and then a treatment with evidence. Those are in [the anxiolytics guide](#/learn/class/anxiolytics/guide).`),
  call('exam',`Kava in generalised anxiety disorder: **negative 16-week trial, not recommended**.`)],['sptask22','spcochkava'],['kava']),
 S('kava-liver','Kava and the liver',[
  p(`Most people who drink kava do not get liver failure. A few do, and nobody can say beforehand who. **That is why the entry does not recommend it.**`),
  tb('Regulators, by date',['Year','What happened'],[
   ['2002','25 March: the FDA warned the public about liver injury, after reports of hepatitis, cirrhosis and at least four transplants'],
   ['2007 to 2019','**Germany** revoked its kava medicines in December 2007. A court overturned that in February 2015; conditions then imposed were mostly upheld in January 2019, and the regulator ordered revocation again in December 2019'],
   ['2017','European Medicines Agency committee: **no herbal monograph**, because harm outweighs benefit'],
   ['2020','FDA scientific review: kava is **not generally recognised as safe** as an ingredient of ordinary food. Supplements are still sold'],
   ['2026','CDC: poison centre reports have risen again; in 2025, **30% also involved kratom**']]),
  p(`**How many?** A WHO review counted **93 case reports: 7 deaths and 14 transplants**. In that review, reports were more frequent with organic-solvent extracts than with synthetic products (the FDA review's own comparison). The water-based drink is not cleared: liver injury was also reported with traditional water extracts, in heavy drinkers of kava. In the CDC figures (3,101 reports to US poison centres, 2000 to 2025) no acute liver failure was identified. Eight deaths were recorded; the report does not say that kava caused them.`),
  li([`**Who should never take it:** anyone with liver disease or another risk to the liver.`,`**What adds to it:** alcohol and other liver-toxic drugs.`],'The pattern to know'),
  p(`**Advise stopping now.** If the patient will not stop today: say that no amount is proven safe; no alcohol or other sedatives; stop at once and seek urgent care for yellow eyes, dark urine, nausea or unusual tiredness, and do not restart. Arrange liver tests.`),
  {type:'monitoring',tracks:['liver']},
  call('emergency',`**Jaundice, dark urine, vomiting, new confusion or bleeding** in someone who has taken kava: possible acute liver failure. Stop it and every other suspect product. Urgent liver tests and clotting. **Call for senior help and follow the hospital protocol or poison centre.** Confusion here is not "anxiety". Never restart kava after liver injury.`)],['spfdakava','spbfarm','spkava26','spaasld'],['kava','kratom']),
 S('valerian','Valerian: popular, weak evidence',[
  p(`The root of *Valeriana officinalis*. Which constituent sedates, and how, is not settled.`),
  tb('What the evidence says',['Question','Answer'],[
   ['Chronic insomnia','AASM 2017 suggests clinicians **do not use it** (weak recommendation)'],
   ['Sleep quality','2020 review, 60 studies: **no clear gain** when pooled, although its authors still write that valerian "could be" useful'],
   ['Anxiety disorders','Cochrane 2006: one small trial, no difference from placebo'],
   ['EU monograph','Accepts one named extract for **mild nervous tension and sleep disorders**. That is not a diagnosis of insomnia or an anxiety disorder']]),
  p(`**Why do trials disagree?** The authors of the 2020 review point to the **variable quality of the extracts**. "Valerian" is really several products. A positive trial of one extract tells you nothing certain about another.`),
  {type:'drugs',ids:['valerian']},
  call('caution',`It adds to alcohol, benzodiazepines, opioids and anaesthetics. After long use, **do not stop suddenly**: anxiety, insomnia, a racing heart and, rarely, delirium are reported.`),
  p(`**What to offer instead.** Look for the cause: pain, low mood, alcohol, caffeine, a stimulant taken late, sleep apnoea. The treatments with better evidence, first of all cognitive behavioural therapy for insomnia, are in [the hypnotics guide](#/learn/class/hypnotics/guide).`)],['tmaasm','spvaler'],['valerian']),
 S('sleep-others','Other products sold for sleep or calm',[
  p(`"It is only a gummy." These products are the likeliest to be left within reach of a child.`),
  tb('What you can say about each',['Product','Evidence','Harm to know'],[
   ['[[^melatonin]]','AASM 2017 advises against it for adult insomnia (weak recommendation). UK has licensed forms for selected groups','Drowsiness and impaired driving; avoid with fluvoxamine. US products vary widely from the label. More in [the hypnotics guide](#/learn/class/hypnotics/guide)'],
   ['Ashwagandha','Taskforce 2022: ++ for generalised anxiety disorder. NCCIH: may help insomnia and stress, unclear for anxiety','**Liver injury**, rare. Avoid in pregnancy, breastfeeding, thyroid or autoimmune disease, hormone-sensitive prostate cancer and before surgery. May interact with sedatives, antiseizure, diabetes, blood pressure, thyroid and immunosuppressant drugs. **Denmark has banned it** (in force by 2023)'],
   ['Lavender','Taskforce 2022: ++ for generalised anxiety disorder, mainly for one kind of **oral capsule of lavender oil**','More sleepiness with sedatives. The result does not carry over to teas or other lavender oils'],
   ['Chamomile','Taskforce 2022: +/- for generalised anxiety disorder. Two small trials leaned positive','Allergy in people sensitive to daisies or ragweed. Interactions reported with **warfarin** and **ciclosporin**'],
   ['Galphimia','Taskforce 2022: + for generalised anxiety disorder','No adequate safety data gathered here: unknown, not safe']],'++ provisionally recommended; + weakly recommended; +/- not currently recommended. The taskforce did not grade products for sleep disorders.',true),
  p(`**Children and melatonin.** US poison centres recorded 260,435 ingestions in people aged 19 and under from 2012 to 2021, with a rise of 530% in the yearly number. Most, 84.4%, had no symptoms. Five needed a ventilator and **two children under 2 died**. A later CDC report estimated about **10,930 emergency visits** after children aged 5 or under swallowed melatonin unsupervised, 2019 to 2022. In 93.5% the child was not admitted. Gummies were the commonest named form.`),
  call('emergency',`**A child has swallowed any sleep or calming product:** call the poison centre now, whatever the label says. Check breathing and wakefulness, find the bottle, and ask what else was within reach. **Call for senior help and follow the hospital protocol.**`)],['sptask22','tmaasm','hycdc','hycdcerr','spashw','spashed','spanx','spmel24','spdkash'],['melatonin']),
 S('sedation-add','Sedatives on top of sedatives',[
  p(`Kava, valerian and kratom are often taken at bedtime, with a drink, by someone who already has a benzodiazepine. No single item looks alarming. **The sum does.**`),
  tb('Who adds to what',['Product','With','Result'],[
   ['[[^kratom]]','Opioids, benzodiazepines, alcohol, other depressants','**Breathing depression.** Kratom may also raise [[midazolam]] and possibly [[methadone]], [[quetiapine]] and [[trazodone]]'],
   ['[[^kava]]','Alcohol, benzodiazepines, barbiturates, other sedatives','More sedation; alcohol may also add to the liver risk'],
   ['[[^valerian]]','Alcohol, benzodiazepines, barbiturates, opioids, propofol','More sedation'],
   ['[[^st-johns-wort]] stopped','[[^methadone]] or [[buprenorphine]]','The opioid level **rises**: sedation, slow breathing']],'',true),
  li([`Driving: kava and valerian impair it. Say so, and write that you said so.`,`Older adults: watch sedation and falls with valerian; avoid kava in Parkinson disease, because it may worsen movement and weaken [[carbidopa-levodopa]].`,`Before an anaesthetic: tell the anaesthetist about all three.`],'Three practical points'),
  call('emergency',`**Hard to wake, slow or noisy breathing, blue lips:** airway and breathing first, call for senior help, give [[naloxone]] if an opioid or kratom may be involved; reversal may be partial or wear off, so keep watching breathing; and follow the hospital protocol or poison centre.`)],[],['kava','valerian','kratom','st-johns-wort','midazolam','methadone','quetiapine','trazodone','buprenorphine','carbidopa-levodopa','naloxone'])]},
{title:'Memory, energy and stimulant products',sections:[
 S('ginkgo','Ginkgo: the leaf, the extract and the seed',[
  p(`From the ginkgo tree people use two parts. The **leaf extract** goes into tablets. The main dementia trials used one standardised extract, **EGb 761**, which contains flavonoids, ginkgolides and bilobalide. The **seed** is eaten as a nut, and is a poison in excess.`),
  p(`**Mechanism: not established.** The extract makes platelets clump less, which explains the interest in blood flow and the worry about bleeding. The link from there to memory is a model.`),
  {type:'drugs',ids:['ginkgo']},
  call('pearl',`"Ginkgo" on a label is not EGb 761. In one analysis 48 of 59 products were adulterated, so trial results do not transfer to the shop shelf.`)],['spseed'],['ginkgo']),
 S('ginkgo-evidence','Ginkgo: treating against preventing dementia',[
  p(`Keep two questions apart. **Can it help someone who already has dementia?** Disputed. **Can it prevent dementia?** No.`),
  tb('Treating dementia: the dispute',['For','Against'],[
   ['Meta-analyses of EGb 761 at 240 mg a day are positive (2014; mild dementia, 2025)','Cochrane 2009: benefit unreliable'],
   ['EU monograph: well-established use in mild dementia','**NICE NG97: do not offer** herbal formulations for dementia']]),
  p(`Read the dispute as you did for St. John's wort. The **For** column rests on one named extract at one dose. The **Against** column asks whether the result can be trusted and repeated. A family that wants to try it should hear both, together with the EU monograph's advice: review after 3 months and stop if nothing has changed.`),
  tb('Preventing dementia: two large trials',['Trial','Result'],[
   ['**GEM**, 3,069 people, about 6 years, 120 mg twice daily','No fewer cases (hazard ratio 1.12)'],
   ['**GuidAge**, 120 mg twice daily','Negative']]),
  tb('Uses you may be asked about in psychiatry',['Use','Position'],[
   ['Negative symptoms of schizophrenia, add-on','Weakly recommended by the 2022 taskforce (+)'],
   ['Tardive dyskinesia','Off-label. Trials from China at 240 mg a day for 12 weeks were positive, in Chinese patients with schizophrenia. American Academy of Neurology 2013: probably useful (level B); better trials needed'],
   ['Sexual dysfunction on an antidepressant','**Not supported**: three placebo-controlled trials found no benefit']]),
  call('exam',`Ginkgo: **does not prevent dementia**, has a **disputed** effect in mild dementia, and has **case reports of bleeding**.`)],['cgnice97','cggem','sptask22','spaan','spgktd'],['ginkgo']),
 S('ginkgo-risks','Ginkgo: bleeding, seizures, efavirenz and seeds',[
  p(`**Bleeding** is reported in the brain, eye and gut. These are case reports: the large trials did not show more major bleeding than placebo. So the honest message is "rare and uncertain, but do not stack it" on anticoagulants, aspirin, clopidogrel or an NSAID.`),
  li([`**Seizures** cannot be excluded in epilepsy. Recurrence on [[valproate]] is reported.`,`**Efavirenz** levels fall, with one case of HIV treatment failure: do not combine.`,`**Dabigatran** and **nifedipine** exposure may rise.`,`**[[^trazodone]]:** one case of coma, in a person with Alzheimer disease on other drugs too.`,`**Pregnancy:** contraindicated in the EU monograph.`,`**Surgery:** stop 3 to 4 days before (EU monograph); SPAQI, a US perioperative society, as summarised by OpenAnesthesia (July 2025), says **2 weeks**. Tell the anaesthetist early.`],'Beyond bleeding'),
  {type:'monitoring',tracks:['bleed']},
  p(`**The seed is a different poison.** Raw or roasted seeds contain **ginkgotoxin**, which works against vitamin B6. The proposed result is too little GABA, and seizures. Symptoms begin about 1 to 12 hours after eating: vomiting, dizziness, tremor, convulsions. Most reported cases were children. One man of 48 had convulsions after about 80 fried seeds, and recovered.`),
  call('emergency',`**Ginkgo seeds eaten in quantity, or any by a child: call the poison centre now, even if the person looks well.** Vomiting or a seizure: airway, breathing, glucose; ask how many and when. **Vitamin B6** is named as the main treatment. Seizures can come back, so the person needs observation. Cooking does not make the seeds safe. **Major bleeding** on ginkgo, above all a sudden headache or weakness, is an emergency as well: stop the product. In both: **call for senior help and follow the hospital protocol or poison centre.**`)],['spseed','spspaqi'],['ginkgo','valproate','trazodone']),
 S('huperzine','Huperzine A: a dementia drug in disguise',[
  p(`In China it is a licensed drug for Alzheimer disease. In the US it stands on the shelf among the memory supplements. The molecule is the same: a **cholinesterase inhibitor**, doing the same job as [[donepezil]].`),
  tb('Evidence',['Source','Result'],[
   ['Meta-analyses of mostly Chinese trials','Positive, but the trials are of moderate or poor quality'],
   ['US phase II trial','**Missed its primary outcome** (200 micrograms twice daily)'],
   ['Cochrane 2008','Not enough evidence to recommend it']]),
  {type:'drugs',ids:['huperzine-a']},
  p(`**You cannot trust the amount either.** Of 22 US products only 2 held what the label promised, within 10%. A person may get nothing from one bottle and a full drug dose from the next.`),
  p(`**Never with [[donepezil]], [[rivastigmine]] or [[galantamine]].** Two inhibitors of one enzyme add up: nausea, slow pulse, fainting. The same care applies as with donepezil: heart block, peptic ulcer, asthma or COPD, seizures, urinary obstruction, and any beta-blocker. The rules for the prescribed drugs are in [the cognitive enhancers guide](#/learn/class/cognitive/guide).`),
  {type:'monitoring',tracks:['chol']},
  call('emergency',`**Drooling, tearing, wet chest, vomiting, incontinence, tremor, slow pulse:** cholinergic poisoning. Stop it. Airway and breathing first, monitor the heart. **Call for senior help and follow the hospital protocol or poison centre.** Mind the label: **micrograms, not milligrams**.`)],[],['huperzine-a','donepezil','rivastigmine','galantamine']),
 S('memory-others','Supplements for memory: what guidelines say',[
  p(`Families ask because they want to do something. Give them a clear answer, and then something that is worth doing.`),
  tb('Guidelines on supplements for memory',['Guideline','Advice'],[
   ['NICE NG97 (UK)','For dementia, **do not offer** ginseng, vitamin E supplements or herbal formulations'],
   ['WHO 2019, for **lowering the risk** of cognitive decline and dementia','Vitamins B and E, polyunsaturated fatty acids and multi-complex supplements: **not recommended** (strong recommendation, moderate evidence)'],
   ['Cochrane 2016, omega-3 in mild to moderate Alzheimer disease','No benefit shown; other dementias not studied']]),
  p(`This is about supplements taken to **lower risk**. A proven deficiency, such as of vitamin B12, still needs treatment.`),
  p(`**What to say to a daughter who has already bought the bottle:** "No supplement has been shown to stop this illness. This one may clash with the tablet your father takes. Let us put the effort into his hearing, his blood pressure and his walks." Hearing loss, high blood pressure and inactivity are among the 14 factors of the 2024 Lancet Commission. Then check his list for anticholinergic drugs.`),
  call('key',`Before a cholinesterase inhibitor is started, and whenever the pulse is slow, ask: **"Any memory supplement?"**`)],['cgnice97','spwho','cglancet','spb12'],['ginseng','huperzine-a','omega-3']),
 S('ginseng','Ginseng: energy, sleeplessness and mania',[
  p(`Asian ginseng is the root of *Panax ginseng*. American ginseng (*Panax quinquefolius*) is a different species, and doses are not interchangeable. **"Siberian ginseng" is not ginseng at all**: it belongs to another genus, *Eleutherococcus*. It also hides in energy drinks and mixtures, so read the small print.`),
  p(`**Fatigue is the main reason people take it, and the evidence conflicts.** One meta-analysis (2022) found a small benefit in fatigue from illness; another (2023) found no significant effect overall. The EU monograph of 2024 accepts it on **traditional use only**. For depression it is not supported, and NICE advises against it in dementia.`),
  {type:'drugs',ids:['ginseng']},
  li([`**Mind:** insomnia is common. Mania and psychosis are case reports, including with [[phenelzine]]. **Avoid it with any MAOI.**`,`**Glucose:** may fall further with insulin and tablets.`,`**Warfarin:** results differ, and one case had a falling INR. Check the INR.`,`**Liver:** rare injury, reported with imatinib and other CYP3A4 drugs.`,`**Heart:** raised blood pressure and palpitations are reported.`,`**Pregnancy, breastfeeding, under 18:** not recommended.`],'What to watch'),
  call('pearl',`Someone who is tired, takes ginseng and then cannot sleep will be tired tomorrow too. **Ask what caused the tiredness**: depression, anaemia, thyroid, sleep apnoea, a sedating drug.`)],['spmsdgin'],['ginseng','phenelzine']),
 S('stimulant-herbs','Stimulant products and the mind',[
  p(`Products for energy, slimming or sex often contain stimulants. In psychiatry they arrive as a panic attack, insomnia, or a mania that nobody can explain.`),
  tb('Names to know',['Ingredient','Where it hides','What it can do'],[
   ['**Ephedra** (ma huang)','Old slimming and gym products. US supplements banned since 12 April 2004','**Stroke, heart attack, seizure and death** reported; also palpitations, tremor, insomnia, psychiatric effects'],
   ['[[^caffeine]] and guarana','Energy drinks, "fat burners"','Anxiety, insomnia; raises [[clozapine]] levels. Starting heavy use can lower [[lithium]]; **cutting down sharply can raise it, even to toxic levels**'],
   ['**Bitter orange** (synephrine)','Slimming products, often in ephedra\'s old place','Rhythm problems, heart attack and stroke reported, mostly with mixed products, so the cause is uncertain. Only 5 of 23 labelled products came close to the stated amount'],
   ['[[^yohimbine]]','Sexual and gym products','Raises blood pressure. **Provoked panic in 37 of 68 people with panic disorder or agoraphobia**, against 1 of 20 healthy people. Mania is reported'],
   ['Hidden **sibutramine**','Slimming products','Raises pulse and blood pressure; psychosis; serotonin toxicity with an MAOI. In 84.9% of the adulterated weight-loss products in the FDA warnings; withdrawn, and not declared']],'',true),
  p(`**Energy drinks and severe mental illness.** A 2016 review found 12 published cases. They include mania in people with bipolar disorder and worse psychosis in people with schizophrenia. Case reports cannot prove a cause. They are reason enough to count the cans.`),
  p(`**Do not combine yohimbine or other stimulant products with an MAOI:** they can set off a hypertensive crisis. A sudden severe headache or very high blood pressure is an emergency: call for senior help and follow the hospital protocol. The rules are in [the TCAs and MAOIs guide](#/learn/class/tca-maoi/guide). Prescribed stimulants have [their own guide](#/learn/class/stimulants/guide).`),
  call('pearl',`First panic attack at 35, or first mania at 45? **Ask what they drink, and what they take at the gym.**`)],['speph','sptuck','sporange','spenergy'],['caffeine','yohimbine','clozapine','lithium','phenelzine'])]},
{title:'N-acetylcysteine, kratom, and products that are not what the label says',sections:[
 S('nac','N-acetylcysteine: an antidote with a second life',[
  p(`You will know it from the emergency department. It is the **antidote for paracetamol (acetaminophen) overdose**. In psychiatry the same molecule is tried, by mouth and for weeks, for urges and repetitive habits.`),
  tb('One molecule, two worlds',['','Antidote','Psychiatric trials'],[
   ['Status','Prescription, labelled use','Off-label or a shop supplement'],
   ['Aim','Protect the liver','Fewer urges, fewer negative symptoms']]),
  p(`**How it might work in psychiatry is a model.** It supplies cysteine, for the antioxidant glutathione. It is also thought to work through the **cystine-glutamate exchanger** on support cells of the brain: cystine goes in, glutamate comes out, and the nerve ending is then told to **release less glutamate**. That would suit disorders of urge and habit, but a good mechanism is not a good trial.`),
  {type:'drugs',ids:['n-acetylcysteine']},
  call('emergency',`**Never treat a paracetamol overdose with supplement capsules.** Any suspected overdose, even in a person who looks well: **call for senior help and follow the hospital protocol or poison centre** at once. **Nothing in this chapter is a reason to withhold the antidote.**`)],['spnacmech'],['n-acetylcysteine']),
 S('nac-evidence','NAC: what the trials found, disorder by disorder',[
  p(`One famous trial opened the field. The rest is a mixed picture, so look at the row you need.`),
  tb('NAC by disorder',['Disorder','Trials','Taskforce 2022'],[
   ['**Trichotillomania, adults**','Response **56% against 16%** at 12 weeks (one trial, 50 people; Cochrane 2021, moderate certainty)','+/-'],
   ['Trichotillomania, ages 8 to 17','No clear benefit: 25% against 21%','Not separate'],
   ['Skin picking','47% against 19% much improved, among those who finished (66 adults, 12 weeks)','Not separate'],
   ['OCD, added on','Borderline effect at 5 to 8 weeks (2 trials, 68 people), **none shown at 12 weeks or more** (2024 meta-analysis; 6 trials, 195 adults in all)','+'],
   ['Schizophrenia, negative symptoms','**Mixed.** A 52-week trial in clozapine-resistant illness: no benefit','++'],
   ['Bipolar depression','Pooled analyses disagree; Cochrane found no clear benefit','+/- (not currently recommended)'],
   ['Unipolar depression','Not enough to support it','+/-'],
   ['Cannabis use disorder','Adults: no effect (302 people). Youth: a 2012 trial was positive, a 2025 trial of 192 people was not','Not covered here']],'From the entry and the 2022 taskforce.',true),
  p(`**Look at the two cannabis trials in young people.** The positive one added a reward programme (contingency management). The later one did not, and failed. So the drug may have needed the therapy, or the first result was chance. Against the first idea: adults given the same kind of programme still showed no effect.`),
  p(`**Notice the disagreement on trichotillomania.** Cochrane calls the adult evidence moderate. The taskforce stays neutral. One small trial in adults and a negative one in children allow both readings. The first-line treatment is **habit reversal therapy**, and a capsule does not replace it.`),
  call('exam',`Sources rank NAC differently: its drug page puts **adult hair pulling** first (one small trial), while the 2022 taskforce grades **negative symptoms of schizophrenia** highest (++). Hair pulling in children: no clear benefit in one trial.`)],['sptask22','sphrt','spnacocd'],['n-acetylcysteine']),
 S('nac-safety','NAC: risks, interactions and an odd legal life',[
  p(`By mouth it is mostly a stomach problem. By vein it is another matter.`),
  tb('Risks by route',['Route','What to expect'],[
   ['By mouth','In young people on 2,400 mg a day: nausea 32.7% (placebo 17.0%), reflux 14.3% (3.2%). Rarely anaphylaxis or bronchospasm'],
   ['By vein','**Anaphylactoid reactions**, mostly early in the infusion: 17% within 2 hours in one trial. More care in **asthma**; one death reported']]),
  li([`**[[^carbamazepine]]:** its level may fall below the useful range. Check it.`,`**Nitroglycerin:** marked fall in blood pressure, and headache.`,`**Bleeding:** platelets clump less; importance unclear. Tell the surgeon.`,`**Earlier allergic-type reaction to acetylcysteine:** no supplement.`],'Before a trial of NAC'),
  {type:'monitoring',tracks:['mf']},
  p(`**Its legal position in the US is unusual.** The FDA holds that NAC was approved as a drug before it was sold as a supplement, and the law shuts such substances out. On **1 August 2022** its final guidance said that it would tolerate many NAC supplements all the same ("enforcement discretion"). In **November 2026** it proposed a rule that would allow NAC in supplements. The proposal **was not final** at the time of the entry.`),
  call('emergency',`**Flushing, wheeze, swelling or low blood pressure during an acetylcysteine infusion:** **pause the infusion**, check airway, breathing and circulation, treat the reaction, **call for senior help and follow the hospital protocol**. In paracetamol overdose **the antidote is not abandoned**: the team and the poison centre decide on a careful restart, as the US label allows.`)],['spnacfda','spnaclabel'],['n-acetylcysteine','carbamazepine']),
 S('kratom','Kratom: a leaf that acts like an opioid',[
  p(`Kratom is the leaf of *Mitragyna speciosa*, a tree of South-East Asia. It is sold as powder, capsules, tea, extracts and small bottles by the till.`),
  p(`Two of its alkaloids matter. **Mitragynine** is the main one. **7-hydroxymitragynine (7-OH)** is present in small amounts in the leaf and binds far more strongly, more than morphine. Both are **partial agonists at the mu-opioid receptor**, with adrenergic and serotonergic actions as well. People describe a stimulant effect from small amounts and an opioid-like effect from larger ones.`),
  {type:'drugs',ids:['kratom']},
  p(`**No dose is given in this app.** There is no approved use and no amount known to be safe, and the content of a packet is unreliable.`),
  call('key',`**"Partial agonist" does not mean "cannot stop breathing".** With another depressant, with 7-OH products or with heavy use, it can.`)],['sp7ohrec'],['kratom']),
 S('kratom-use','Who uses kratom, and what dependence looks like',[
  p(`Do not start with the law. Start with **"What does it do for you?"** Each answer names a problem that you can treat.`),
  tb('Who and why (US)',['Question','Figure'],[
   ['Used in the past year, age 12 and over (national survey, 2019)','**0.7%**. Among people with prescription opioid use disorder, about 10.4%'],
   ['Reasons, 2,798 users online (2017)','Pain **91%**, anxiety 67%, depression 65%, cutting down or stopping opioids **41%**'],
   ['Reports to US poison centres','258 in 2015, **3,434 in 2025**']],'The online group was recruited on kratom websites, so it leans towards satisfied users.'),
  p(`**Dependence and withdrawal.** Withdrawal **resembles opioid withdrawal**. It starts about 12 to 24 hours after the last use and lasts about a week. In the few case reports quoted by a 2023 review it was mild and short, which says little about most users; it may be worse with heavier use. Concentrated 7-OH is newer, so do not assume the same. The signs of opioid withdrawal are in [the substance use guide](#/learn/class/substance/guide).`),
  p(`**Routine urine drug screens may miss it.** A negative opioid screen does not exclude kratom. Ask by name, and ask the laboratory what it can test.`),
  p(`**Pregnancy and the newborn.** Withdrawal is reported in babies: jitteriness, stiffness, tremor, a high-pitched cry. Tell the obstetric and neonatal teams before the birth. **A newborn with these signs needs a neonatal doctor urgently:** call for senior help and follow the hospital protocol. Do not wait to see whether it settles. **Avoid kratom in breastfeeding** too: its safety is not established. Do not advise a pregnant woman to stop suddenly on her own: get senior and addiction advice the same day.`),
  {type:'monitoring',tracks:['kratom']},
  call('pearl',`Restless, aching, yawning and "anxious" on day two of admission, with a negative drug screen: ask about **kratom and 7-OH**, and about tianeptine.`)],['spkrnsduh','spkrsurv','spkratom26','spkrtx'],['kratom','tianeptine']),
 S('kratom-emergency','Kratom emergencies: breathing, seizures, liver',[
  p(`Most kratom deaths involve **other drugs as well**. That is not a comfort: many who use it also take opioids, benzodiazepines or alcohol.`),
  tb('Deaths in US figures',['Source','Finding'],[
   ['Overdose deaths, July 2016 to December 2017 (27,338 reviewed)','Kratom found in **152**, judged a cause in 91, and the **only** substance in 7. Fentanyl was a cause in 65.1% of the 152'],
   ['Poison centres, 2015 to 2025 (14,449 reports)','**233 deaths**. In 79% several substances were involved, most often opioids (62%)']]),
  tb('What arrives, and what to think of',['Picture','Think of'],[
   ['Drowsy, slow breathing','Opioid effect of kratom or 7-OH, another depressant, or **fentanyl in the product**'],
   ['Agitated, fast pulse, high blood pressure','Stimulant effect; also withdrawal, or another drug'],
   ['Seizure','Low oxygen or low glucose first; kratom itself, tramadol, bupropion, alcohol or benzodiazepine withdrawal'],
   ['Jaundice, itching, dark urine','**Cholestatic liver injury**, usually 1 to 8 weeks after starting'],
   ['Collapse, palpitations','QT prolongation and cardiac arrest are reported. Unresponsive and not breathing normally: **call the resuscitation team and start CPR**. Otherwise: urgent **ECG**, monitoring and senior help']]),
  call('emergency',`**Slow or absent breathing, unconsciousness or a seizure after kratom or 7-OH:** call for help at once, airway and breathing first. For slow breathing or reduced consciousness **give [[naloxone]]**, even though the reversal may be partial, and keep supporting breathing. Treat seizures. ECG, glucose, paracetamol level. Ask about other drugs and about intent. **Call for senior help and follow the hospital protocol or poison centre.** Watch for the effect returning after naloxone wears off.`),
  call('emergency',`**Jaundice after kratom:** stop it and check liver tests and clotting the same day. With confusion, drowsiness or bleeding this may be **acute liver failure**: call for senior help now, arrange urgent referral to a liver transplant centre and follow the hospital protocol or poison centre.`),
  p(`**Afterwards:** offer take-home naloxone where it is available, and ask about suicidal thoughts. The principles of opioid overdose are in [the substance use guide](#/learn/class/substance/guide).`)],['spkrdeath','spkratom26'],['kratom','naloxone','tramadol','bupropion']),
 S('kratom-7oh','Concentrated 7-OH and the law',[
  p(`A leaf holds a trace of 7-OH. A shop tablet can hold it concentrated or made in a laboratory. **That is a different product with an old name**, much nearer to a strong opioid.`),
  tb('Where the law stands (December 2026)',['Place','Position'],[
   ['US, sale','Kratom is **not lawfully marketed** as a drug, a dietary supplement or a food additive, says the FDA (December 2025)'],
   ['US, first step','29 July 2025: the FDA recommended control of concentrated 7-OH, and said that it was not aiming at the natural leaf'],
   ['US, 7-OH','DEA temporary order: **7-OH and mitragynine pseudoindoxyl above a set concentration, or a set ratio to mitragynine, are Schedule I from 9 December 2026 to 9 December 2028**'],
   ['US, leaf','The leaf and mitragynine are **not federally scheduled**. State laws differ. A product below the limit is not thereby lawful, safe or approved'],
   ['Philippines','Not found on the Dangerous Drugs Board list of 20 July 2026. **That does not mean it is legal or safe:** check the Board and the Philippine FDA']],'From the kratom entry, the US health department (July 2025), the Federal Register order of 9 December 2026 and a news report of December 2026.',true),
  p(`**Why it matters to you.** When a law changes overnight, people who depend on 7-OH may arrive in withdrawal, or switch to a street opioid. Ask about both, without a lecture.`),
  call('key',`Ask in two steps: **"Kratom?"** and then **"The leaf, or 7-OH tablets and shots?"**`)],['sp7ohrec','sp7ohdea','spdeafr'],['kratom']),
 S('kratom-treat','Helping someone stop kratom',[
  p(`**No treatment is approved, and there is no guideline and no controlled trial.** What follows is what a 2026 review describes, by name. It is a picture of practice, not a protocol.`),
  flow('A sensible order',[
   ['Why','Pain, mood, sleep, opioid use? Plan for **that** from day one, or the kratom comes back.'],
   ['What else','Opioids, benzodiazepines, alcohol, tianeptine. Pregnancy. Suicidal thoughts.'],
   ['Check','Liver tests, ECG if there are symptoms or QT drugs.'],
   ['Choose with a senior','A **gradual taper**, or supportive care: [[clonidine]] for the adrenergic signs; [[hydroxyzine]], [[gabapentin]] and comfort care are described.'],
   ['Dependence','[[^buprenorphine]] is used, on the strength of case reports and surveys. [[^methadone]] and [[naltrexone]] have even less behind them.'],
   ['Afterwards','Follow-up, treatment of the first problem, and naloxone at home if there is any opioid risk.']]),
  call('emergency',`Withdrawal with **suicidal thoughts, seizure, confusion, severe agitation or slow breathing**, or in **pregnancy or a newborn**: call for senior help now and follow the hospital protocol or poison centre.`),
  p(`**How thin is the evidence?** A 2023 review states that the medicines for opioid use disorder have **not been evaluated** as treatment for kratom use disorder. What exists is case reports, among them people treated with buprenorphine-naloxone.`),
  p(`**Two traps.** Naltrexone blocks opioid receptors, so in someone still using kratom it can be expected to bring on withdrawal. And a sedating comfort drug on top of hidden kratom can slow breathing.`),
  p(`How buprenorphine and methadone are started is in [the substance use guide](#/learn/class/substance/guide). It is a decision for an experienced prescriber.`),
  call('pearl',`Someone who uses kratom to stay off heroin has been **trying to treat themselves**. Say so. Then offer a treatment with better evidence.`)],['spkrtx'],['kratom','clonidine','hydroxyzine','gabapentin','buprenorphine','methadone','naltrexone']),
 S('not-supplements','Drugs dressed as supplements',[
  p(`Some bottles on the supplement shelf hold a medicine. The label may say so in small print, or not at all.`),
  tb('Four to recognise',['Product','What it is','How the patient arrives'],[
   ['[[^tianeptine]] ("gas station heroin")','An antidepressant licensed in France, never in the US; also a **mu-opioid agonist**','Opioid-like overdose, seizures, or withdrawal like that of an opioid'],
   ['**Phenibut**','Sold online for anxiety. The FDA says it may not be a supplement ingredient','**Sedation, slow breathing, confusion or agitation.** 1,320 US poison centre reports from 2009 to 2019: coma in 6.2%, three deaths. **Withdrawal:** anxiety, agitation, acute psychosis'],
   ['Sexual enhancers','Of 353 products on the FDA list, 81.3% held **sildenafil** or a relative of it, 4.0% **dapoxetine**','Collapse with a nitrate; serotonin toxicity'],
   ['Slimming products','84.9% held **sibutramine**, 5.4% **fluoxetine**','Raised pressure, fast pulse, insomnia, agitation, psychosis; serotonin toxicity with MAOIs, SSRIs, SNRIs and other serotonergic drugs']],'FDA list 2007 to 2016; phenibut from a CDC report of 2020.',true),
  p(`**Dates for tianeptine:** FDA warnings since 2018; an FDA warning updated in May 2025 that names products such as Zaza, Tianaa and Neptune's Fix; and a DEA **proposal** of 8 July 2026 to place it in Schedule I. A proposal is not a rule. US poison centre cases rose from **4 in 2013 to about 350 in 2024**.`),
  call('exam',`Sudden agitation and psychosis two days after stopping a "supplement": think of **phenibut withdrawal**, beside alcohol and benzodiazepines. Aching, restlessness and anxiety after stopping one: think of **tianeptine**.`),
  call('emergency',`**Drowsy with slow breathing, a seizure, or new confusion, severe agitation or psychosis, after taking or stopping a "supplement":** treat the patient, not the label. Airway and breathing first; [[naloxone]] if an opioid effect is possible. **Call for senior help and follow the hospital protocol or poison centre.** Keep the bottle: it may be the only clue.`)],['sptuck','spphen','sptian','spfdatia'],['tianeptine','naloxone','sildenafil','fluoxetine','phenelzine']),
 S('toxic-herbs','Herbs with special risks',[
  p(`The twelve products of this chapter are not the only ones that harm. This table is a memory aid, not a full list: a herb that is missing from it is not thereby safe.`),
  tb('Harm first, then the product',['Organ or group','Product','What is reported'],[
   ['**Liver**','**Green tea extract** (slimming)','Most recover; liver failure, transplant and death reported'],
   ['Liver','*Polygonum multiflorum* (anti-ageing)','Most recover; deaths reported'],
   ['Liver','Garcinia, turmeric, ashwagandha','Most recover; liver failure, transplant and death reported'],
   ['Liver','Chinese skullcap','Injury; most recover'],
   ['Liver','Bodybuilding steroids sold as supplements','Long jaundice and itching: a median of 91 days in one US series of young men'],
   ['**Kidney**','Herbs with **aristolochic acid**, in some Chinese remedies and old slimming pills','End-stage kidney failure and urinary tract cancer; more than 100 women in Belgium'],
   ['**Heart**','Ephedra, bitter orange, [[yohimbine]]','Raised pressure, palpitations, rhythm problems; heart attack and stroke reported. US ban on ephedra supplements from 12 April 2004'],
   ['**Pregnancy**','[[^ginkgo]] (contraindicated, EU), [[kava]], [[kratom]], ashwagandha','Ginkgo: bleeding and early labour. Kava: may raise uterine tone. Kratom: newborn withdrawal. Ashwagandha: NCCIH says avoid']],'Kava and kratom also belong in the liver rows: see their own sections.',true),
  p(`**Jaundice with confusion or bleeding, or a newborn with withdrawal signs, is an emergency:** call for senior help and follow the hospital protocol or poison centre.`),
  p(`**Notice how many are sold for slimming or muscle.** Patients who gain weight on an antipsychotic may buy exactly these. Ask, and offer a better plan before they do.`),
  call('key',`**Multi-ingredient bottles** are the hardest to judge. Photograph the whole label and ask the pharmacist or poison centre.`)],['speph','spaasldt','spdilin','sparis','sporange','spashw','spltgar','spltturm','spltash'],['kava','kratom','yohimbine','ginkgo','st-johns-wort'])]},
{title:'The whole shelf, and pulling it together',sections:[
 S('families','The three groups at a glance',[
  p(`Herbs hold many substances and vary most. Single substances are purer in theory, though not always in the bottle. The third group, medical foods and adjuncts, sits nearest to medicine. Only L-methylfolate is a medical food; the other two also exist as prescription products.`),
  {type:'families'}],[],ALL),
 S('grid','The whole shelf compared',[
  p(`Read across to find the harm, or down to find the product. **Two warnings before you do.** The levels compare these twelve with each other, not with prescription drugs. And the lowest level often stands for **"no adequate data"**, not for proven absence of harm. The grid has no column for seizures, mania or breathing, so kratom's danger to breathing is larger than its sedation mark shows.`),
  {type:'grid',caption:'Risk levels'},
  p(`Example: 5-HTP has the lowest level for liver and bleeding, yet its drug page says there are **no adequate data** on either. When a cell matters for a patient, open the entry and read the sentence.`),
  call('caution',`Never tell a patient "this one is safe for the liver" on the strength of the grid.`)],[],ALL),
 S('boxed','Boxed warnings: none, and why that proves little',[
  p(`A boxed warning belongs to a US drug label. A supplement has no such label, so it has no box. **The absence is legal, not medical.** Two of these products can kill through the liver or the breathing. The card below lists what a box might say.`),
  {type:'boxed'},
  p(`In the kratom line, the words about 7-OH products, high use and other depressants belong to the **breathing depression** only.`),
  p(`The prescription forms are different: omega-3 capsules and acetylcysteine have real labels with warnings, though no boxed warning, and those labels can be read.`)],[],ALL),
 S('sero-mania','Serotonin syndrome and mania across the shelf',[
  p(`Two emergencies can come from the same small bottle. One can develop in **hours**, usually after a new drug, a higher dose or a new mix. The other builds more slowly, often in someone with bipolar disorder that nobody had asked about.`),
  tb('What the entries report',['Product','Serotonin syndrome','Mania'],[
   ['[[^st-johns-wort]]','**Yes**, mainly with serotonergic drugs: do not combine','Case reports; also worse psychosis'],
   ['[[^hydroxytryptophan]]','**Treat the risk as real**, above all with MAOIs. One review found no documented human case','Reported when added to [[phenelzine]]'],
   ['[[^s-adenosylmethionine]]','One case, with [[clomipramine]]','**Yes**, mainly in bipolar disorder'],
   ['[[^ginseng]]','No adequate data','Case reports, including with [[phenelzine]]'],
   ['[[^l-methylfolate]]','No adequate data','One trial patient withdrew with manic symptoms'],
   ['[[^kratom]]','Has serotonergic actions; low level in the grid','No adequate data'],
   ['[[^omega-3]]','No adequate data','No adequate data either way']],'Products not listed here have no adequate data, which does not mean no risk.',true),
  {type:'monitoring',tracks:['sero']},
  p(`**One question can uncover a bipolar disorder that nobody had asked about:** "Have you ever had days of very high energy, little sleep and big plans, when others were worried about you?" Ask it before any "natural antidepressant", exactly as before an SSRI. If the answer is yes, advise against starting the product, ask a senior, and go to [the mood stabilizers guide](#/learn/class/mood-stabilizers/guide).`),
  call('emergency',`**Clonus, or agitation with sweating or fever, after a serotonergic product:** stop every serotonergic product and medicine now and see the page for [serotonin syndrome](#/learn/effect/serotonin). **New mania is an emergency** (no sleep, reckless acts, no insight): stop the product, keep the person safe, ask directly about suicidal thoughts and see them at once. In both, **call for senior help and follow the hospital protocol or poison centre.** After St. John's wort stops, levels of other drugs climb back (the quetiapine label speaks of 7 to 14 days): recheck [[clozapine]], [[methadone]], warfarin and the rest.`)],['omss'],['st-johns-wort','hydroxytryptophan','s-adenosylmethionine','ginseng','l-methylfolate','kratom','omega-3','phenelzine','clomipramine','clozapine','methadone']),
 S('liver-all','Liver injury: when to suspect the shelf',[
  p(`Raised liver tests in a patient on psychiatric medicines are usually blamed on the prescription. Ask about the kitchen cupboard before you stop a drug that works.`),
  p(`**How common?** In the US Drug-Induced Liver Injury Network, herbs and supplements caused **7%** of cases in 2004 to 2005 and **20%** in 2010 to 2012. And the injury was often worse. With products other than bodybuilding ones, 13% of patients needed a **transplant**, against 3% with ordinary medicines.`),
  tb('This chapter by liver risk',['Risk','Products','Timing in the entry'],[
   ['**High**','[[^kava]]','Usually 2 to 24 weeks'],
   ['**High**','[[^kratom]]','Usually 1 to 8 weeks, mainly cholestatic with jaundice'],
   ['Some','[[^valerian]]','Rare, usually 3 to 12 weeks, mostly with mixed products'],
   ['Rare reports','[[^ginseng]], [[huperzine-a]]','With ginseng, mostly beside CYP3A4 drugs such as imatinib'],
   ['Unlikely','[[^st-johns-wort]] itself','It can still weaken other drugs'],
   ['Unknown or not graded','[[^ginkgo]], [[omega-3]], [[n-acetylcysteine]], SAMe, 5-HTP, L-methylfolate','No adequate data for most; this is not proof of safety']],'',true),
  flow('First steps',[
   ['Suspect','New fatigue, nausea, itching, dark urine, jaundice, or raised tests with no clear cause.'],
   ['Ask and see','Every product of the last **180 days**, with bottles. Alcohol. **Paracetamol: check the level**, and if overdose is possible start the hospital paracetamol pathway without delay.'],
   ['Stop','The suspect product, all of it, **at once**. Ask a senior **the same day** about any needed prescription drug that could be the cause.'],
   ['Test','Liver enzymes, bilirubin, clotting; the team will look for viral and other causes.'],
   ['Never again','After liver injury the product is not restarted. Write it in the notes as an adverse reaction.']]),
  call('emergency',`**Jaundice with confusion, drowsiness or bleeding: possible acute liver failure.** US guidance asks for urgent referral to a **transplant centre**: without a transplant only about 1 in 4 recover. Call for senior help now and follow the hospital protocol or poison centre. Do not explain the confusion away as anxiety. **Jaundice or abnormal clotting without confusion** also needs senior advice the same day.`)],['spdilin','spaasld'],['kava','kratom','valerian','ginseng','huperzine-a','st-johns-wort','s-adenosylmethionine','hydroxytryptophan','l-methylfolate']),
 S('special','Special groups',[
  p(`Open one column at a time. In most cells you will find **"no adequate data"**: that is the honest state of knowledge, and a reason for caution.`),
  {type:'special'},
  li([`**Pregnancy.** [[^ginkgo]] is **contraindicated** in the EU monograph. [[^kava]] and [[kratom]]: avoid. [[^st-johns-wort]], [[ginseng]] and [[valerian]]: not recommended. A woman who stops an antidepressant for a "natural" one in pregnancy may have changed a studied drug for an unstudied one. Ask about relapse and suicidal thoughts, and get senior help the same day if there is risk.`,`**The newborn.** Kratom in pregnancy: watch for withdrawal, and warn the neonatal team. A pregnant woman who uses kratom needs obstetric and addiction help to stop, not advice to stop alone. Withdrawal signs in a newborn are an emergency: call for senior help and follow the hospital protocol.`,`**Breastfeeding.** Colic, drowsiness and lethargy are reported in infants with St. John's wort. EPA and DHA are normal parts of milk; high doses are little studied. **Kava and kratom: avoid.**`,`**Under 18.** NAC showed **no clear benefit** for hair pulling at 8 to 17. **Kratom: do not use.** St. John's wort, ginkgo, ginseng and kava are not recommended; valerian not under 12, which is no approval for older children.`,`**Older adults.** Check B12 before L-methylfolate, the pulse with huperzine A, and bleeding with ginkgo.`,`**Kidney and liver disease.** Almost nothing has been studied. **No kava or kratom with liver disease.**`],'What to add to the columns'),
  call('key',`For a pregnant woman, a child or someone with organ disease, the default answer to a new supplement is **no**. Where a drug page says contraindicated, avoid or do not use, checking does not change that.`)],[],ALL),
 S('surgery','Before an operation or ECT',[
  p(`The anaesthetist asks about tablets. The patient answers about tablets. **Ask about the rest, and pass it on in writing.**`),
  tb('What to tell the anaesthetist, and why',['Product','Why','What to do'],[
   ['[[^st-johns-wort]]','Lowers the levels of many drugs, including [[midazolam]]','Tell the anaesthetist early. Stop **10 days** ahead (UK product advice) or **2 weeks** (SPAQI, US)'],
   ['[[^ginkgo]]','Bleeding','Tell the anaesthetist early. Stop **3 to 4 days** before (EU monograph) or **2 weeks** (SPAQI, US)'],
   ['[[^ginseng]]','May lower blood sugar; may affect clotting','Tell them'],
   ['SAMe, 5-HTP','Serotonin syndrome with some drugs, such as tramadol or methylene blue','Tell them'],
   ['[[^omega-3]]','Bleeding, more with antiplatelets and anticoagulants','Ask about surgery plans'],
   ['[[^n-acetylcysteine]]','Platelets clump less; importance unclear','Tell the surgeon'],
   ['[[^kava]]','May increase the effect of anaesthetics','Tell them'],
   ['[[^valerian]]','Adds to propofol and other sedatives. **Withdrawal** if stopped suddenly after long use','Tell them early, do not stop overnight'],
   ['[[^huperzine-a]]','Adds to **succinylcholine**, which is also used in ECT','Tell them'],
   ['[[^kratom]]','Opioid effect, withdrawal on the ward, seizures; raises [[midazolam]] levels','Tell them; plan for withdrawal']],'',true),
  tb('Sources disagree on when to stop',['Product','Entry','SPAQI, a US perioperative society (as summarised by OpenAnesthesia, July 2025)'],[
   ['Ginkgo','3 to 4 days (EU monograph)','**2 weeks**'],
   ['St. John\'s wort','10 days (UK product advice)','**2 weeks**, above all before a transplant or anticoagulation'],
   ['Kava, ginseng','No interval given','**2 weeks**'],
   ['Fish oil','Ask about surgery plans','**Continue**: no substantial effect on bleeding shown'],
   ['Valerian','Do not stop abruptly after long use','**Continue**; others advise a slow taper']],'The two-week rule is a cautious consensus. Exact intervals are poorly studied. The anaesthetist decides.',true),
  p(`**ECT is an anaesthetic too.** Succinylcholine is the usual muscle relaxant. A 2016 review found **no studies at all** of herbs in ECT. It lists, mostly on theoretical grounds: **ginkgo** and **ginseng** are mixed and may raise or lower the seizure threshold (ginkgo may also add bleeding); **valerian, kava and St. John's wort** may add to sedation and possibly raise the threshold; St. John's wort may also prolong succinylcholine and is listed with a blood pressure risk. Huperzine A might add to succinylcholine and slow the heart, as other cholinesterase inhibitors might. **Tell the ECT team about every product.**`),
  call('caution',`Stopping St. John's wort before surgery lets other levels **rise** again (the quetiapine label speaks of 7 to 14 days). Recheck the drugs it was weakening: anticoagulants, [[clozapine]], [[methadone]].`)],['spspaqi','tmect','spwise'],['st-johns-wort','ginkgo','omega-3','n-acetylcysteine','kava','valerian','huperzine-a','kratom','midazolam','clozapine','methadone','ginseng','s-adenosylmethionine','hydroxytryptophan','tramadol']),
 S('interactions','Interactions that matter',[
  p(`If you can keep only six in your head, keep these. The main pairs follow; **a pair left out is not thereby safe**, so open the drug page.`),
  tb('Six to remember',['Pair','Result','First action'],[
   ['St. John\'s wort + hormonal contraception','**Pregnancy**','Do not combine; intrauterine method if the herb goes on'],
   ['St. John\'s wort + [[clozapine]], [[methadone]] or [[buprenorphine]]','**Relapse or withdrawal**, then toxicity when it is stopped','Senior or pharmacist plan, with levels'],
   ['5-HTP or St. John\'s wort + an MAOI or another serotonergic drug','**Serotonin syndrome**','Do not combine'],
   ['Kratom + opioids, benzodiazepines or alcohol','**Breathing stops**','**Airway and breathing first**, then naloxone (reversal may be partial); call for senior help and follow the hospital protocol or poison centre'],
   ['Huperzine A + [[donepezil]], [[rivastigmine]] or [[galantamine]]','**Slow heart, cholinergic toxicity**','Stop huperzine A; pulse and ECG'],
   ['Ginkgo or omega-3 + anticoagulants or antiplatelets','**Bleeding**','Tell the prescriber; watch INR with warfarin']],'',true),
  p(`**Serotonin syndrome, cholinergic poisoning or major bleeding is an emergency:** call for senior help and follow the hospital protocol or poison centre.`),
  p(`Also on the drug pages: St. John's wort with clopidogrel (more bleeding), and with digoxin, lithium, aripiprazole and amitriptyline (lower or possibly lower levels); kratom raises [[midazolam]] levels and may raise [[methadone]], [[quetiapine]] and [[trazodone]].`),
  {type:'interactions',caption:'The pairs to know by heart'}],[],ALL.concat(['clozapine','methadone','buprenorphine','donepezil','rivastigmine','galantamine','midazolam','quetiapine','trazodone'])),
 S('receptors','Where each product acts',[
  p(`Only a few have a target you can name. For **kava, valerian, ginseng and omega-3** the way they act is not established, and SAMe and L-methylfolate feed a chemical cycle and do not bind a receptor.`),
  {type:'receptors',caption:'Targets and what follows'},
  p(`**Use it to predict.** An enzyme inducer lowers levels. A cholinesterase inhibitor slows the heart. A mu agonist slows breathing. A serotonin precursor adds to serotonin. Several of the interaction pairs follow from these four lines.`)],[],ALL),
 S('before','Before and during: a one-page plan',[
  p(`The eight monitoring cards of this lesson are placed beside the products they belong to. Here is the common thread for the patient who has decided to take something and wants your help.`),
  p(`**This plan is not for kratom or kava, or for anything a check below rules out:** there the advice is not to take it, and to get senior help with stopping.`),
  flow('If the patient goes ahead',[
   ['Agree the target','One symptom, scored today.'],
   ['Rule out the no','MAOI or serotonergic drug, contraception, anticoagulant, transplant, HIV or cancer drug, bipolar disorder, epilepsy, liver disease, pregnancy, breastfeeding, under 18, surgery or ECT. **Ask about suicidal thoughts:** if there is risk, senior help the same day, not a supplement plan.'],
   ['One product','A single ingredient from one brand. No mixtures, so that you can tell what did what.'],
   ['Baseline','What the entry asks for: B12, liver tests, pulse, INR or a drug level.'],
   ['Review date','Agree it now. EU advice expects St. John\'s wort to help within 4 weeks; ISNPR asks for at least 8 weeks of omega-3.'],
   ['Stop rule','**Stop at once** for liver signs, serotonin signs, mania or serious bleeding (emergency: senior help, hospital protocol or poison centre). No benefit by the date: stop. Before stopping St. John\'s wort, plan level checks with a senior.']]),
  p(`**This is harm reduction, not a prescription.** You may disagree with the choice and still make it safer. A patient who can tell you about a supplement will also tell you when it goes wrong.`),
  call('key',`The plan has one more line: **"Tell me before you stop it, too."**`)],['spisnpr'],ALL),
 S('compare','One table to keep',[
  tb('Twelve products in one view',['Product','Taken for','Evidence','Catch this interaction','Watch for'],[
   ['[[^st-johns-wort]]','Low mood','Mild: CANMAT first line; NICE advises against','Contraindicated: warfarin, transplant, HIV and affected cancer drugs. Also contraception, clozapine, methadone, serotonergic drugs','Serotonin syndrome, mania, failing drugs'],
   ['[[^l-methylfolate]]','Mood, add-on','Modest, add-on only','Antiseizure drugs','Hidden B12 deficiency'],
   ['[[^s-adenosylmethionine]]','Mood','Weak and mixed','Serotonergic drugs, levodopa','**Mania**'],
   ['[[^hydroxytryptophan]]','Mood, sleep','Weak, old trials','**MAOIs**, SSRIs, carbidopa','Serotonin syndrome, muscle pain'],
   ['[[^omega-3]]','Mood, heart','Add-on: disputed','Anticoagulants, antiplatelets','Atrial fibrillation, bleeding'],
   ['[[^kava]]','Anxiety','Negative in GAD','Alcohol, sedatives, levodopa','**Liver failure**'],
   ['[[^valerian]]','Sleep','Weak','Alcohol, sedatives, propofol','Sedation, rare liver injury'],
   ['[[^ginkgo]]','Memory','Disputed in dementia; did not prevent it','Anticoagulants, efavirenz','Bleeding, seizures'],
   ['[[^huperzine-a]]','Memory','Weak, conflicting','**Donepezil** and relatives','Slow pulse, vomiting'],
   ['[[^ginseng]]','Energy','Weak, conflicting','Phenelzine, warfarin, insulin','Insomnia, mania'],
   ['[[^n-acetylcysteine]]','Urges, habits','Best in adult hair pulling (one small trial)','Carbamazepine, nitroglycerin','Nausea; infusion reactions'],
   ['[[^kratom]]','Pain, mood, opioid withdrawal','None proven','Opioids, benzodiazepines, alcohol','Dependence, seizures, breathing, liver']],'GAD: generalised anxiety disorder. From the entries; each has more.',true),
  call('pearl',`Cover the last three columns and say them aloud. The "catch" column is a start, not the full list: open the drug page, and where it says **do not combine**, do not combine.`)],['sptask22','lc23'],ALL.concat(['phenelzine'])),
 S('cases','Eight short cases',[
  p(`Each one starts with something the patient did not think worth mentioning. Decide before you read the answer.`),
  cs(`A woman of 27 on sertraline and the combined pill feels "flat" and buys St. John's wort. Two weeks later she comes for a repeat prescription. She is well. What do you check, and what do you say?`,`**Two clashes in one bottle.** Serotonin syndrome with sertraline: ask about restlessness, sweating, tremor and loose stools, and check for clonus. Clonus, fever or confusion is an emergency: call for senior help and follow the hospital protocol or poison centre. Ask directly about suicidal thoughts; if there is risk, get senior help the same day. **Contraceptive failure:** ask about the last period and offer a pregnancy test. Advise her to stop the herb, and use condoms with the pill from now, and for 28 days after stopping. If she has had unprotected sex, get urgent advice on emergency contraception (a copper device is preferred). Then return to why she bought it: the flat mood needs a review of the treatment.`),
  cs(`A man of 41 has been stable on clozapine for six years. He swallows every dose in front of his mother. The level has halved and the voices are back. He smokes as before. What is missing from the story?`,`**Ask what is new in the kitchen.** His mother gives him St. John's wort "for his nerves". It induces the enzymes, and the clozapine label does not recommend the combination. Do not simply raise the dose. Plan with a senior: stop the herb, repeat the level, and expect it to **climb over about one to two weeks**. Watch for sedation, constipation and seizures. Ask what the voices say and about suicidal thoughts; if there is risk, get senior help the same day.`),
  cs(`**Emergency.** A man of 34 on methadone took a "mood herb" for a month and felt sick, sweaty and sleepless; his methadone was raised. Ten days ago he stopped the herb. Today his partner cannot wake him properly and he breathes seven times a minute. What happened?`,`**Induction, a higher dose, and then the induction wore off.** The methadone level has risen. Airway and breathing first, **naloxone**, and long observation because methadone lasts. **Call for senior help and follow the hospital protocol or poison centre.** The lesson: starting or stopping St. John's wort is a methadone event, twice. Once awake, ask about low mood and whether this was self-harm; if so, senior help the same day.`),
  cs(`**Emergency.** A teacher of 30 with recurrent depression starts SAMe from a website. Three weeks later she sleeps three hours, is planning two companies and has spent her savings. She says she has never felt better. What now?`,`**Mania until shown otherwise.** SAMe can set it off, mainly in bipolar disorder. Stop it, keep her safe, ask directly about suicidal thoughts, and assess money, driving and sex. **Call for senior help now and follow the hospital protocol or poison centre.** Ask about earlier highs and the family. An antidepressant on its own is no longer the plan.`),
  cs(`**Emergency.** A man of 38 has taken kava capsules for stress for eight weeks, with a few beers most evenings. He is tired and itchy, and his eyes are yellow. This morning he muddled up the days. Is it safe to send him home with blood forms?`,`**No. Jaundice with confusion may be acute liver failure.** Stop the kava, no alcohol, no sedatives. Urgent liver tests and clotting, and a paracetamol level. **Call for senior help and follow the hospital protocol or poison centre.** Bring the bottle, and ask about kratom. He must never restart it.`),
  cs(`**Emergency.** A woman of 29 has a seizure in a waiting room. In her bag are small bottles marked "7-OH". She is drowsy, her breathing is shallow, and her urine opioid screen is negative. Her friend says: "It is only a plant." Your first moves?`,`**Airway and breathing, then naloxone**, even if the reversal is only partial. Treat the seizure. ECG and glucose. The negative screen does **not** exclude kratom or 7-OH. **Call for senior help and follow the hospital protocol or poison centre.** Ask about tianeptine, benzodiazepines, alcohol and pregnancy. Ask about suicidal intent; if there is risk, get senior help the same day. When she is well, ask why she uses it.`),
  cs(`**Emergency.** A man of 78 on donepezil has nausea and two falls. Pulse 44. His daughter proudly shows a "brain booster" that she added last month. What do you look for on the label?`,`**Huperzine A.** Two cholinesterase inhibitors together: slow pulse, nausea, falls. Stop the supplement, ECG and continuous pulse watch now, ask the senior whether to hold donepezil, and check for head or hip injury. **Call for senior help and follow the hospital protocol or poison centre.** Wet chest, drooling or fainting means it is getting worse. Look for beta-blockers too. Thank the daughter: she brought the bottle.`),
  cs(`A woman of 69 on aspirin and warfarin is booked for a hip operation in two weeks. She also takes ginkgo and fish oil "for the brain", and L-methylfolate from an American website. Her feet have been numb for months. Three things to do?`,`**One: tell the surgeon and anaesthetist** about ginkgo and fish oil. Ginkgo should stop: the EU monograph says 3 to 4 days before; SPAQI, a US perioperative society, as summarised by OpenAnesthesia (July 2025), says 2 weeks, so **tell the anaesthetist early: today**. Check the INR when it stops. **Two: ask about palpitations and past atrial fibrillation.** **Three: vitamin B12 now.** Numb feet while taking methylfolate may be B12 deficiency behind a normal blood count. If she bleeds, it is an emergency: call for senior help and follow the hospital protocol or poison centre.`)],['spsps','sptask22','spspaqi','spb12','spaasld'],['st-johns-wort','clozapine','methadone','naloxone','s-adenosylmethionine','kava','kratom','tianeptine','huperzine-a','donepezil','ginkgo','omega-3','l-methylfolate','sertraline']),
 S('mustknow','Must-know points',[
  p(`Read them once more. If one surprises you, go back to its section. Keep in mind beside them: stop-before-surgery times **differ between sources** (see Before an operation); **NICE advises against** St. John's wort although CANMAT puts it first line for mild episodes; ask about **suicidal thoughts** with mania or low mood; and the NAC allergy caution never means withholding the paracetamol antidote.`),
  {type:'mustknow'}],[],ALL),
 S('mnemonics','Memory hooks',[
  p(`Made for this app. Say each one aloud, then explain every letter to a colleague without looking. None of them is a full list: the drug page is. In the mood hooks, L-methylfolate and SAMe are **add-ons**. Serotonin syndrome is an emergency: call for senior help and follow the hospital protocol or poison centre.`),
  {type:'mnemonics'}],[],ALL)]}
]};
