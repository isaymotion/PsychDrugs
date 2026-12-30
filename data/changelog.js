/* What's new. Newest entry FIRST. version = semver string (also the key for the unseen badge),
   date = ISO YYYY-MM-DD. Item type: feature | update | correction | content.
   Optional per item: href (an in-app '#/...' link) shown as "Open". Add an entry for every release,
   then bump APP_META.version, VERSION in sw.js, and "Latest version" in the footer / README. */
window.APP_CHANGELOG = [
  {
    version: '0.12.43',
    date: '2026-12-30',
    title: 'Side-effect pages: Blood problems and Serious rash',
    items: [
      { type: 'content', text: 'Two new side-effect pages in Learn: Blood problems (clozapine ANC rules, carbamazepine, valproate and platelets, other drugs, what to do first) and Serious rash (SJS, TEN, DRESS, HLA tests, lamotrigine rules, angioedema). Each has numbers to know, a tell-them-apart table and 8 questions.', href: '#/drugs' }
    ]
  },
  {
    version: '0.12.42',
    date: '2026-12-30',
    title: 'New ways to study: Quiz me, mock exam, drills, and two side-effect pages',
    items: [
      { type: 'content', text: 'New in Learn: Quiz me on any drug page, a 50-question mock exam with your score by class, an interaction drill, a numbers drill, My progress, and Report a problem under every question and card. Two new side-effect pages: Anticholinergic burden and Low sodium.', href: '#/learn' }
    ]
  },
  {
    version: '0.12.41',
    date: '2026-12-28',
    title: 'Weight and tardive dyskinesia pages; akathisia and parkinsonism lines',
    items: [
      { type: 'content', text: 'Two new side-effect pages in Learn: Weight and metabolic effects (levels by class, what to check and when, glucose cut-offs, first steps, ketoacidosis) and Tardive dyskinesia (tell-them-apart table, AIMS, first steps, VMAT2 inhibitors). Drug pages: akathisia line on eight SSRI-type antidepressants; parkinsonism on valproate and lithium; mirtazapine in akathisia (off-label); akathisia figures for lumateperone, quetiapine and olanzapine.', href: '#/learn' }
    ]
  },
  {
    version: '0.12.40',
    date: '2026-12-27',
    title: 'EPS and akathisia',
    items: [
      { type: 'content', text: 'New side-effect page in Learn: EPS and akathisia. Acute dystonia, akathisia and parkinsonism told apart, which drugs, who is at risk, what to check, what to do first, and when it is an emergency, with 8 questions. Treatments are named without doses.', href: '#/drugs' }
    ]
  },
  {
    version: '0.12.39',
    date: '2026-12-27',
    title: 'Supplements, medical foods and herbs, in Learn',
    items: [
      { type: 'content', text: 'A new Learn chapter for twelve products that patients often take without saying so: St. John\'s wort, SAMe, 5-HTP, L-methylfolate, omega-3, N-acetylcysteine, kava, valerian, ginkgo, ginseng, huperzine A and kratom. It has a lesson (47 questions), a 56-section study guide, 184 flashcards and 15 mnemonics. It covers what the law does and does not require of a supplement, which guidelines support what, lowered drug levels and failed contraception with St. John\'s wort, serotonin syndrome and mania, liver injury, bleeding before surgery, and kratom emergencies. Study guide drug boxes for these products now say "Studied dose".', href: '#/learn/class/supplement' }
    ]
  },
  {
    version: '0.12.38',
    date: '2026-12-27',
    title: 'Other medicines met in psychiatry, in Learn',
    items: [
      { type: 'content', text: "A new Learn chapter for six medicines that psychiatry meets on other clinics' lists: cyclobenzaprine, lidocaine, dextromethorphan, dextromethorphan with quinidine, riluzole and nabiximols. It has a lesson (37 questions), a 44-section study guide, 152 flashcards and 15 mnemonics. It covers MAOI and serotonin syndrome dangers, CYP2D6, cough medicine misuse that looks like psychosis, pseudobulbar affect, and lidocaine toxicity.", href: '#/drugs' }
    ]
  },
  {
    version: '0.12.37',
    date: '2026-12-27',
    title: 'Erection and low-desire drug pages corrected',
    items: [
      { type: 'content', text: 'Seven drug pages were corrected from their labels and guidelines: sildenafil, tadalafil, vardenafil, avanafil, flibanserin, yohimbine and phenylephrine. The four PDE-5 pages now say that sexual stimulation is needed, name nicorandil with the nitrates, give the Princeton IV intervals beside the label ones, and say what to do for sudden hearing loss. Sildenafil gained its missing cautions and the Vybrique oral film. The lesson, study guide, flashcards and mnemonics for sexual disorders follow these pages.', href: '#/drugs' }
    ]
  },
  {
    version: '0.12.36',
    date: '2026-12-27',
    title: 'Drugs for sexual disorders in Learn',
    items: [
      { type: 'content', text: 'New in Learn: drugs for sexual disorders, with a lesson (8 drugs, 36 questions), a study guide (43 sections: sexual side effects of psychiatric drugs, PDE-5 inhibitors and nitrates, priapism, low desire, yohimbine), 153 flashcards and 15 mnemonics.', href: '#/drugs' }
    ]
  },
  {
    version: '0.12.35',
    date: '2026-12-27',
    title: 'Side-effect drugs in Learn, and corrections to twelve drug pages',
    items: [
      { type: 'content', text: 'New in Learn: drugs for psychotropic side effects, with a lesson (26 drugs, 45 questions), a study guide (55 sections), 192 flashcards and 15 mnemonics. Corrections to twelve drug pages: benztropine (overdose line, 6 mg a day maximum, Beers Criteria 2023, misuse), trihexyphenidyl (Beers 2023, misuse), biperiden (maximum by source), hydroxyzine (EU and UK limits and contraindications), diphenhydramine and cyproheptadine (older adults, contraindications), doxylamine, valbenazine (not with another VMAT2 inhibitor or reserpine), tetrabenazine, bromocriptine (taper; add-on only in NMS), naltrexone ER (liver), propranolol (akathisia evidence).', href: '#/drugs' }
    ]
  },
  {
    version: '0.12.34',
    date: '2026-12-27',
    title: 'Corrections to nine addiction medicine pages',
    items: [
      { type: 'content', text: 'Disulfiram, naltrexone (tablets and injection), varenicline, nicotine, methadone and the three buprenorphine pages were corrected against current labels and guidelines: the full disulfiram contraindications and hidden-alcohol list, naltrexone in liver disease, what varenicline does with alcohol, the waiting time before a first buprenorphine dose after methadone, methadone interactions (inducers, inhibitors and antivirals), checks before a first methadone dose, and the signs of opioid withdrawal. The lesson, study guide and flashcards on drugs for substance use disorders follow the corrected pages.', href: '#/drugs' }
    ]
  },
  {
    version: '0.12.33',
    date: '2026-12-27',
    title: 'Drugs for substance use disorders in Learn',
    items: [
      { type: 'feature', text: 'New in Learn: drugs for substance use disorders (opioid, alcohol and smoking treatments). A lesson on 19 drugs with 44 questions, a study guide of 56 sections, 216 flashcards and 15 mnemonics.', href: '#/learn/class/substance' }
    ]
  },
  {
    version: '0.12.32',
    date: '2026-12-27',
    title: 'Three small safety lines',
    items: [
      { type: 'content', text: 'Rivastigmine and galantamine pages now state QT prolongation (torsade de pointes reported). The clozapine page says that fever in the first 3 weeks is usually benign but still needs an ANC and a check for infection, myocarditis and NMS. The dementia lesson and study guide follow.', href: '#/drugs' }
    ]
  },
  {
    version: '0.12.31',
    date: '2026-12-27',
    title: 'Dementia drug page corrections',
    items: [
      { type: 'content', text: 'Drug pages corrected. Donepezil: QT prolongation and torsade de pointes, rhabdomyolysis, when to think of an ECG, beta-blockers and QT-prolonging drugs (UK label), contraindication, and an overdose line without a treatment dose. Galantamine: serious skin reactions named, NSAIDs, heart-slowing drugs, overdose, contraindications. Rivastigmine: acts on both cholinesterases, NSAIDs, overdose. Memantine: kidney doses (US and UK), rare serious reports, overdose. Lecanemab and donanemab: clearer ARIA and infusion-reaction figures, more warning symptoms, and the stricter EU rules. Also suvorexant and lemborexant trials in Alzheimer disease, clozapine in serious infection and pneumonia, lithium overdose care and dialysis criteria, modafinil in children, and Ritalin dosing. The cognitive and stimulant lessons, guides and cards follow the pages.', href: '#/drugs' }
    ]
  },
  {
    version: '0.12.30',
    date: '2026-12-27',
    title: 'Cognitive enhancers and anti-amyloid drugs in Learn',
    items: [
      { type: 'content', text: 'New chapter for the dementia drugs: a lesson on donepezil, galantamine, rivastigmine, memantine, the fixed capsule, lecanemab and donanemab (7 drugs, 43 questions), a study guide in 50 sections (the dementias, how the drugs act, ARIA and patch safety, overdose, behaviour, mood and sleep in dementia, seven short cases), 192 flashcards and 15 mnemonics, one of them the classic SLUDGE with its source. Rules that differ between the US, the EU and NICE are shown side by side.', href: '#/learn/class/cognitive' }
    ]
  },
  {
    version: '0.12.29',
    date: '2026-12-27',
    title: 'Four emergency pages, and stimulant page corrections',
    items: [
      { type: 'content', text: 'Emergencies now has all five pages: neuroleptic malignant syndrome, serotonin syndrome (with a table that tells the two apart), clozapine and fever, and lithium toxicity join QT prolongation. Each has numbers to know, which drugs, what to check, what to do first and 8 questions; no treatment doses. Drug pages corrected: modafinil and armodafinil in pregnancy (UK: do not use; contraception until 2 months after stopping, US label 1 month), controlled-drug status on seven pages, methylphenidate checks before starting, growth and Concerta ages, amphetamine mechanism, heart and aggression lines, atomoxetine and viloxazine trial figures. The stimulants lesson, guide, cards and mnemonics follow.', href: '#/drugs' }
    ]
  },
  {
    version: '0.12.28',
    date: '2026-12-27',
    title: 'Stimulants and wake-promoting drugs: lesson, study guide, flashcards and mnemonics',
    items: [
      { type: 'content', text: 'New in Learn: stimulants and wake-promoting drugs. A lesson on 20 drugs with 44 questions, a study guide of 51 sections (ADHD, narcolepsy and sleepiness, misuse, heart, pregnancy, overdose), 202 flashcards and 15 mnemonics.', href: '#/learn/class/stimulants' }
    ]
  },
  {
    version: '0.12.27',
    date: '2026-12-27',
    title: 'Sleep drug pages corrected',
    items: [
      { type: 'content', text: 'Nine sleep drug pages corrected from current labels: zolpidem (how it acts, contraindications, overdose, breathing), the 2023 Beers Criteria advice for older adults on the Z drugs and prazosin, FDA advice after a complex sleep behaviour, ramelteon, zaleplon, zopiclone, melatonin and tasimelteon.', href: '#/drugs' }
    ]
  },
  {
    version: '0.12.26',
    date: '2026-12-27',
    title: 'Hypnotics and sleep drugs: lesson, study guide, flashcards and mnemonics',
    items: [
      { type: 'content', text: 'New in Learn: the hypnotics and sleep drugs lesson (13 drugs, 43 questions), a study guide in 47 sections (how sleep is switched on and off, Z drugs, orexin antagonists, melatonin and its relatives, agomelatine and the liver, sodium oxybate, prazosin for nightmares, complex sleep behaviours, next-day driving, older adults, overdose, CBT for insomnia first, what the guidelines say and where they disagree, body clock disorders, narcolepsy), 183 flashcards and 15 new mnemonics.', href: '#/learn/class/hypnotics' }
    ]
  },
  {
    version: '0.12.25',
    date: '2026-12-27',
    title: 'Drug page corrections: olanzapine, beta-blockers, sedatives',
    items: [
      { type: 'correction', text: 'Olanzapine: the monthly injection under the skin (Weltruza) added beside Zyprexa Relprevv. Beta-blockers: propranolol is now rated high for overdose danger, with its overdose signs; atenolol, metoprolol and nadolol are rated moderate. Benzodiazepines and barbiturates: the 2023 Beers Criteria line for older adults. Also corrected: phenobarbital (withdrawal timing, contraceptives), chlordiazepoxide (older adults, liver, metabolites), lorazepam (alcohol withdrawal, catatonia), thiamine and glucose, diazepam, clonazepam, triazolam, nadolol, pindolol and pentobarbital.', href: '#/drugs' }
    ]
  },
  {
    version: '0.12.24',
    date: '2026-12-27',
    title: 'Anxiolytics and sedatives: lesson, study guide, flashcards and mnemonics',
    items: [
      { type: 'content', text: 'New in Learn: the anxiolytics and sedatives lesson (25 drugs, 43 questions), a study guide in 49 sections (how benzodiazepines differ, withdrawal and tapering, opioids and breathing, flumazenil, buspirone, beta-blockers, barbiturates, dexmedetomidine, and where each fits in panic, PTSD, agitation, catatonia, alcohol withdrawal and ECT), 203 flashcards and 15 new mnemonics.', href: '#/learn/class/anxiolytics' }
    ]
  },
  {
    version: '0.12.23',
    date: '2026-12-27',
    title: 'Corrections to four pages',
    items: [
      { type: 'correction', text: 'Pimozide: the antidepressants that must not be combined with it are now listed with the reason for each (citalopram and escitalopram, sertraline, paroxetine, fluvoxamine), and fluoxetine is covered as a strong CYP2D6 inhibitor.', href: '#/drugs/d/pimozide' },
      { type: 'correction', text: 'Phenelzine: the wait before starting now includes 21 days after vortioxetine.', href: '#/drugs/d/phenelzine' },
      { type: 'correction', text: 'Antipsychotics lesson, weight and metabolic checks: only olanzapine has a monthly weight check; weight is also listed at 12 weeks and yearly.', href: '#/learn/class/antipsychotics/monitoring' },
      { type: 'content', text: 'Library: the D2, muscarinic and serotonin transporter pages now list neuroleptic malignant syndrome, fast heart rate, overheating, angle-closure glaucoma, bleeding and serotonin syndrome.', href: '#/library/targets' }
    ]
  },
  {
    version: '0.12.22',
    date: '2026-12-27',
    title: 'Mnemonics page',
    items: [
      { type: 'feature', text: 'New Mnemonics page with every memory hook in one place, at the top of Learn and in the menu. Look by class, by topic or by drug, or search. Practise them both ways, star the ones you want to keep, and add your own under any class or drug.', href: '#/learn/mnemonics' },
      { type: 'content', text: '63 new mnemonics, so 91 in all: 56 written for this app from the reviewed drug and Library pages, and 7 classics shown with where they were published. Each has a fact line, links to its drug pages, and a note where it simplifies or is not the full list.', href: '#/learn/mnemonics' },
      { type: 'feature', text: 'Drug pages show a Memory hook for the drug and a Mnemonics button. Receptor and transmitter pages in the Library show their hooks too.', href: '#/drugs/d/clozapine' }
    ]
  },
  {
    version: '0.12.21',
    date: '2026-12-27',
    title: 'Drug page corrections',
    items: [
      { type: 'content', text: 'Corrected on drug pages: zuranolone (US label from age 15), nefazodone (an erection over 4 hours is an emergency), esketamine (first generic, December 2026), liothyronine (which trials support it), lithium (early signs of toxicity), valproate (folic acid wording, UK rules, two label points), carbamazepine (falls in white cells), oxcarbazepine (interaction wording). Added what the evidence says in bipolar disorder for topiramate, gabapentin, pregabalin, tiagabine and cannabidiol.', href: '#/drugs' }
    ]
  },
  {
    version: '0.12.20',
    date: '2026-12-27',
    title: 'Mood stabilizers: lesson, study guide and flashcards',
    items: [
      { type: 'content', text: 'New in Learn: the mood stabilizers lesson (18 drugs, 43 questions), a study guide in 46 sections (lithium levels and toxicity, valproate and pregnancy, lamotrigine titration and rash, carbamazepine and HLA-B*1502, low sodium, what works and what does not in bipolar disorder) and 205 flashcards. Fixed: gene names such as HLA-B*1502 no longer lose their asterisk on drug pages.', href: '#/drugs' }
    ]
  },
  {
    version: '0.12.19',
    date: '2026-12-27',
    title: 'Other antidepressants: lesson, study guide and flashcards',
    items: [
      { type: 'content', text: 'New in Learn: the other antidepressants, 14 drugs (bupropion, mirtazapine, trazodone, nefazodone, mianserin, reboxetine, tianeptine, ketamine, esketamine, dextromethorphan-bupropion, gepirone, zuranolone, liothyronine, levothyroxine). A lesson with pre-test and post-test, a 41-section study guide and 163 flashcards.', href: '#/drugs' }
    ]
  },
  {
    version: '0.12.18',
    date: '2026-12-26',
    title: 'Corrections to the TCAs and MAOIs lesson and ten drug pages',
    items: [
      { type: 'content', text: 'TCAs and MAOIs lesson: dosulepin and lofepramine added to the boxed-warning card, heart, overdose, sedation, monitoring and special-groups parts; isocarboxazid diet after stopping explained. Drug pages corrected: sertraline, paroxetine (Brisdelle use), fluoxetine (tamoxifen), desvenlafaxine (half-life), escitalopram (CYP2C19 poor metabolisers), clomipramine and amitriptyline (after a heart attack), imipramine, isocarboxazid, perphenazine (schizophrenia dose range). Antipsychotics lesson and guide: boxed-warning list completed and four small wording fixes.', href: '#/drugs' }
    ]
  },
  {
    version: '0.12.17',
    date: '2026-12-26',
    title: 'Flashcards for the two antidepressant study guides',
    items: [
      { type: 'content', text: '156 flashcards for the SSRIs and SNRIs guide and 150 for the TCAs and MAOIs guide. Each belongs to one guide section, and every wrong answer says what it is true of.', href: '#/learn/class/ssri-snri/cards' }
    ]
  },
  {
    version: '0.12.16',
    date: '2026-12-26',
    title: 'Two new study guides: SSRIs and SNRIs, TCAs and MAOIs',
    items: [
      { type: 'content', text: 'Study guide for SSRIs and SNRIs: 38 sections, from how they work to switching and stopping, with serotonin syndrome, low sodium, bleeding, QT, pregnancy and overdose.', href: '#/learn/class/ssri-snri/guide' },
      { type: 'content', text: 'Study guide for TCAs and MAOIs: 36 sections, with tricyclic and MAOI overdose, the tyramine reaction, the MAOI diet today, washouts, blood levels and surgery.', href: '#/learn/class/tca-maoi/guide' },
      { type: 'content', text: 'Both guides were written from the reviewed drug pages and open sources, and checked section by section by a second reader. Every section lists its sources.' }
    ]
  },
  {
    version: '0.12.15',
    date: '2026-12-26',
    title: 'Learn and Library leave out substances of use and drugs still in trials',
    items: [
      { type: 'content', text: 'Lessons, study guides, flashcards, cheat sheets and drawings are now built only from medicines in use. Substances of use and drugs still in trials keep their own pages. Study guide drug profiles show a tag for medicines not sold in the US.', href: '#/learn' }
    ]
  },
  {
    version: '0.12.14',
    date: '2026-12-26',
    title: 'Three drugs still in trials; haloperidol EPS figure corrected',
    items: [
      { type: 'content', text: "New pages for three drugs that are not approved anywhere: dextromethadone (esmethadone), roluperidone and ulotaront. Each shows where its trials stand as of 26 December 2026.", href: '#/drugs' },
      { type: 'correction', text: 'Haloperidol side effects: "about half of patients vs 16% on placebo" now reads as the rate of any extrapyramidal effect; dystonia alone was 6.7% vs 0.4% (Haldol label).', href: '#/drugs/d/haloperidol' }
    ]
  },
  {
    version: '0.12.13',
    date: '2026-12-26',
    title: 'Substances of use reviewed',
    items: [
      { type: 'content', text: 'The 9 substance pages are now reviewed (26 December 2026): alcohol, cannabis, cocaine, MDPV, MDMA, LSD, psilocybin, mescaline and phencyclidine. 256 pages are reviewed in all.', href: '#/drugs' }
    ]
  },
  {
    version: '0.12.12',
    date: '2026-12-26',
    title: 'Flashcards for the whole antipsychotics study guide',
    items: [
      { type: 'content', text: 'The antipsychotics study guide now has 185 flashcards across 42 sections, each with its sources and a line under every wrong choice. Thin sections have fewer cards or none.', href: '#/learn/class/antipsychotics/cards' }
    ]
  },
  {
    version: '0.12.11',
    date: '2026-12-26',
    title: 'Substances of use',
    items: [
      { type: 'content', text: 'Nine new draft pages in a new class, Substances of use: alcohol, cannabis, cocaine, MDPV, MDMA, LSD, psilocybin, mescaline and phencyclidine. Each covers emergencies, intoxication, withdrawal, psychiatric effects, treatment and drug tests.', href: '#/drugs' }
    ]
  },
  {
    version: '0.12.10',
    date: '2026-12-26',
    title: 'Antipsychotics flashcards and five guide sections reviewed',
    items: [
      { type: 'content', text: 'Learn: the 40 flashcards for the antipsychotics study guide are now reviewed (26 December 2026). The five guide sections added that day (dose equivalents, restarting clozapine after severe neutropenia, overdose, delirium and laboratory tests) are reviewed too, so the whole guide of 45 sections is reviewed.', href: '#/learn/class/antipsychotics/cards' }
    ]
  },
  {
    version: '0.12.9',
    date: '2026-12-26',
    title: 'Batch 26 reviewed; three group names shortened',
    items: [
      { type: 'content', text: 'Aducanumab, iproniazid, mazindol and pipotiazine are now reviewed (26 December 2026), so all 247 drugs are reviewed. Three group names were shortened: Newer agents (antidepressants), Newer mechanisms (antipsychotics) and Orexin receptor antagonists (hypnotics).', href: '#/drugs' }
    ]
  },
  {
    version: '0.12.8',
    date: '2026-12-26',
    title: 'Flashcards for the antipsychotics study guide (draft pilot)',
    items: [
      { type: 'content', text: 'Learn: 40 flashcards for eight sections of the antipsychotics study guide. Some ask you to say the answer aloud, others give four choices with every wrong choice explained. Open them from the class page or under a guide section. Missed cards come back in Mixed 10. The five guide sections added on 26 December were corrected after a second check and are still drafts.', href: '#/learn/class/antipsychotics/cards' }
    ]
  },
  {
    version: '0.12.7',
    date: '2026-12-26',
    title: 'Four older drugs added',
    items: [
      { type: 'content', text: 'New draft pages, awaiting review: aducanumab and iproniazid (historical), mazindol (sold in Japan) and pipotiazine (sold in France).', href: '#/drugs' }
    ]
  },
  {
    version: '0.12.6',
    date: '2026-12-26',
    title: 'Thirteen drugs not sold in the US reviewed',
    items: [
      { type: 'content', text: 'Now reviewed: sulpiride, sertindole, blonanserin, perospirone, zotepine, cyamemazine, dosulepin (dothiepin), lofepramine, mianserin, reboxetine, tianeptine, zopiclone and nabiximols.', href: '#/drugs' }
    ]
  },
  {
    version: '0.12.5',
    date: '2026-12-26',
    title: 'Drugs not sold in the US',
    items: [
      { type: 'content', text: 'Thirteen more drugs, all drafts awaiting review: sulpiride, sertindole, blonanserin, perospirone, zotepine, cyamemazine, dosulepin, lofepramine, mianserin, reboxetine, tianeptine, zopiclone and nabiximols. A new Not sold in the US tag shows where a drug is used and which country its doses come from. Six older pages, such as amisulpride and moclobemide, have it too.', href: '#/drugs' }
    ]
  },
  {
    version: '0.12.4',
    date: '2026-12-26',
    title: 'Simpler Learn page, five new study guide sections',
    items: [
      { type: 'content', text: 'The Learn page now shows one list at a time under four tabs: Classes, Guides, Side effects and My study. Each lesson is one row; its study guide, comparison table and exam are on the class page. The antipsychotics study guide is reviewed, and has five new draft sections: dose equivalents, restarting clozapine after severe neutropenia, overdose, delirium, and laboratory tests that antipsychotics can confuse.', href: '#/learn' }
    ]
  },
  {
    version: '0.12.3',
    date: '2026-12-26',
    title: 'Thirteen more drugs reviewed',
    items: [
      { type: 'content', text: 'Now reviewed: rasagiline, safinamide, reserpine (historical), doxylamine, morphine, fentanyl, caffeine, levothyroxine, lidocaine, cyclobenzaprine, riluzole, dextromethorphan–quinidine and dextromethorphan.', href: '#/drugs' }
    ]
  },
  {
    version: '0.12.2',
    date: '2026-12-26',
    title: 'Study guides in the menu, tidier Learn page',
    items: [
      { type: 'feature', text: 'Study guides now have their own group in the menu, so a guide is one tap away from any page. The Learn page is in four parts (lessons by class, study guides, lessons by side effect, more) with a row at the top to jump between them, antidepressant lessons sit together under one heading, and each lesson has shortcuts to its study guide, comparison grid and exam mode.', href: '#/learn' }
    ]
  },
  {
    version: '0.12.1',
    date: '2026-12-26',
    title: 'Thirteen new drug drafts',
    items: [
      { type: 'content', text: 'Thirteen more drugs, all drafts awaiting review: rasagiline, safinamide, reserpine (historical), doxylamine, morphine, fentanyl, caffeine, levothyroxine, lidocaine, cyclobenzaprine, riluzole, dextromethorphan–quinidine and dextromethorphan. The last five are in a new class, Other medicines met in psychiatry.', href: '#/drugs' }
    ]
  },
  {
    version: '0.12.0',
    date: '2026-12-26',
    title: 'Study guides, starting with antipsychotics',
    items: [
      { type: 'content', text: 'New in Learn: a study guide you read from top to bottom. The first one covers antipsychotics in 40 short sections, marked Draft until reviewed.', href: '#/learn/class/antipsychotics/guide' },
      { type: 'feature', text: 'Jump to any section, tick what you have read, and continue where you stopped. On a wide screen, Aa lets you choose where the section list sits.', href: '#/learn' }
    ]
  },
  {
    version: '0.11.2',
    date: '2026-12-26',
    title: 'TCAs and MAOIs lesson reviewed',
    items: [
      { type: 'content', text: 'The TCAs and MAOIs lesson is now reviewed, so its Draft tags are gone.', href: '#/learn/class/tca-maoi' }
    ]
  },
  {
    version: '0.11.1',
    date: '2026-12-26',
    title: 'Ten more drugs reviewed',
    items: [
      { type: 'content', text: 'The ten newest drugs are now reviewed: centanafadine, oveporexton, nicotine, tetrabenazine, dantrolene, ondansetron, dronabinol, nabilone, cannabidiol and eslicarbazepine.', href: '#/drugs' }
    ]
  },
  {
    version: '0.11.0',
    date: '2026-12-26',
    title: 'New lesson: TCAs and MAOIs',
    items: [
      { type: 'content', text: 'TCAs and MAOIs, marked Draft until reviewed: 14 drugs, ten must-know points, tests, monitoring, interactions, special groups, cases and mnemonics.', href: '#/learn/class/tca-maoi' },
      { type: 'correction', text: 'Exam mode now always has the full 20 questions. Before, it could come up one or two short.', href: '#/learn' }
    ]
  },
  {
    version: '0.10.2',
    date: '2026-12-26',
    title: 'Ten new drug drafts',
    items: [
      { type: 'content', text: 'Ten more drugs, all drafts awaiting review: centanafadine and oveporexton (both new in 2026), nicotine replacement, tetrabenazine, dantrolene, ondansetron, dronabinol, nabilone, cannabidiol and eslicarbazepine.', href: '#/drugs' }
    ]
  },
  {
    version: '0.10.1',
    date: '2026-12-26',
    title: 'Library expansion reviewed',
    items: [
      { type: 'content', text: 'The larger Library is now reviewed, so its Draft tags are gone: 108 receptors and targets, 16 transmitters, circuits by disorder, NbN-style names, occupancy meters and monitoring rows.', href: '#/library' }
    ]
  },
  {
    version: '0.10.0',
    date: '2026-12-26',
    title: 'A much larger Library',
    items: [
      { type: 'content', text: 'New in the Library, marked Draft until reviewed: 75 more receptors and targets, 6 more transmitters, and 84 symptoms with their circuits, grouped by disorder. The pages that were already there have more detail.', href: '#/library' },
      { type: 'content', text: 'Also Draft: NbN-style names for 93 more drugs, six more occupancy meters, a fifth dopamine pathway and ten more monitoring rows.', href: '#/library/nbn' },
      { type: 'feature', text: 'Every new fact has a link to its own source.', href: '#/library/targets' }
    ]
  },
  {
    version: '0.9.5',
    date: '2026-12-26',
    title: 'Page layouts for substances and drugs in trials',
    items: [
      { type: 'content', text: 'Two new page layouts are ready for the next drugs: substances of use, and drugs still in trials. Searching allopregnanolone now finds brexanolone.', href: '#/drugs' }
    ]
  },
  {
    version: '0.9.4',
    date: '2026-12-26',
    title: 'Drug pages fit the phone screen',
    items: [
      { type: 'correction', text: 'Drug pages no longer slide sideways on phones: long web addresses and long drug names now wrap.', href: '#/drugs' },
      { type: 'content', text: 'Fluoxetine, pregnancy: the postpartum haemorrhage line now says when the risk applies (use in the month before delivery).', href: '#/drugs' }
    ]
  },
  {
    version: '0.9.3',
    date: '2026-12-26',
    title: 'Fluoxetine: bleeding warning added',
    items: [
      { type: 'content', text: 'Fluoxetine now warns about bleeding with NSAIDs, aspirin, warfarin and other anticoagulants (FDA label), in interactions, serious effects and monitoring.', href: '#/drugs/d/fluoxetine' }
    ]
  },
  {
    version: '0.9.2',
    date: '2026-12-26',
    title: 'Supplements reviewed',
    items: [
      { type: 'content', text: 'Reviewed by Dr. Navarro: the 12 supplements and herbs. Every drug in the app is now reviewed.', href: '#/drugs' }
    ]
  },
  {
    version: '0.9.1',
    date: '2026-12-26',
    title: 'SSRIs and SNRIs lesson reviewed',
    items: [
      { type: 'content', text: 'Reviewed by Dr. Navarro: the whole SSRIs and SNRIs lesson.', href: '#/learn/class/ssri-snri' }
    ]
  },
  {
    version: '0.9.0',
    date: '2026-12-26',
    title: 'Learn: SSRIs and SNRIs',
    items: [
      { type: 'content', text: 'New lesson, marked Draft until reviewed: SSRIs and SNRIs. Ten must-know points, 23 test questions, a monitoring timeline, interactions, short cases, mnemonics and grid columns for kidney, liver, older adults, under 18 and pregnancy.', href: '#/learn/class/ssri-snri' }
    ]
  },
  {
    version: '0.8.2',
    date: '2026-12-26',
    title: 'Learn and Library parts reviewed',
    items: [
      { type: 'content', text: 'Reviewed by Dr. Navarro: monitoring timeline, interactions, special-group columns, cases and mnemonics for antipsychotics, and the whole Library. Four special-group entries were moved or reworded: levomepromazine, haloperidol, molindone and fluphenazine.', href: '#/library' }
    ]
  },
  {
    version: '0.8.1',
    date: '2026-12-26',
    title: 'Draft review page',
    items: [
      { type: 'feature', text: 'A review page for the parts still marked Draft: each point is shown beside the drug entry or source it came from. Web version only.', href: '#/review' }
    ]
  },
  {
    version: '0.8.0',
    date: '2026-12-26',
    title: 'Library: receptors, circuits, cheat sheets and drawings',
    items: [
      { type: 'feature', text: 'Library is new, in the menu and on Home: neurotransmitters, receptors and targets, symptoms and circuits, drug names by mechanism (NbN) and monitoring checklists. Every page links to the drugs. These parts are marked Draft until reviewed.', href: '#/library' },
      { type: 'feature', text: 'Side-effect mapper: start from a side effect and see which receptor or transporter explains it.', href: '#/library/targets' },
      { type: 'feature', text: 'Cheat sheets for every drug class, made from the reviewed entries. Print them or save them as a PDF.', href: '#/library/cheat' },
      { type: 'feature', text: 'Four interactive drawings: agonist slider, occupancy meter, dopamine pathways and a side-effect ring that compares two drugs.', href: '#/library/diagrams' }
    ]
  },
  {
    version: '0.7.0',
    date: '2026-12-26',
    title: 'Learn: exam mode, notes, mnemonics and more',
    items: [
      { type: 'feature', text: 'Exam mode: 20 questions in 20 minutes, with your score by topic and the reasons at the end.', href: '#/learn/class/antipsychotics/exam' },
      { type: 'feature', text: 'My notes: write your own notes for a class, a drug or a side effect, and turn them into cards that come back in Mixed 10.', href: '#/learn/notes' },
      { type: 'feature', text: 'Name drill: brand to generic, generic to brand, and generic to group. Philippine brands come first.', href: '#/learn/class/antipsychotics/names' },
      { type: 'content', text: 'New for antipsychotics, marked Draft until reviewed: a monitoring timeline, interactions that matter, 12 short cases, mnemonics, and grid columns for kidney, liver, older adults, under 18 and pregnancy.', href: '#/learn/class/antipsychotics' }
    ]
  },
  {
    version: '0.6.1',
    date: '2026-12-26',
    title: 'Supplements rewritten: 12 drafts',
    items: [
      { type: 'content', text: "Twelve supplements and herbs rewritten from regulator, NIH and guideline sources, as drafts awaiting review: St. John's wort, kava, kratom, valerian, 5-HTP, SAMe, L-methylfolate, NAC, omega-3, ginkgo, ginseng and huperzine A. Kratom is a safety entry with no dose. New filter: Negative symptoms (schizophrenia).", href: '#/drugs' }
    ]
  },
  {
    version: '0.6.0',
    date: '2026-12-26',
    title: 'Learn: short lessons that test you first',
    items: [
      { type: 'feature', text: 'Learn is new, with its own tab. Antipsychotics come first: a pre-test, ten must-know points, a comparison grid of the whole class, a post-test, and a re-test 3 days later. There is also a family map, receptor-to-effect card, and a list of depots and forms.', href: '#/learn' },
      { type: 'feature', text: 'The first side effect lesson is QT prolongation: numbers to know, which drugs, who is at risk and what to monitor.', href: '#/learn/effect/qt' },
      { type: 'feature', text: 'Mixed 10 on Home puts your missed questions, guesses and due Deck cards in one short daily queue.', href: '#/' },
      { type: 'update', text: 'Compare moved from the bottom bar to the menu and Home, to make room for Learn.', href: '#/drugs/compare' }
    ]
  },
  {
    version: '0.5.7',
    date: '2026-12-26',
    title: 'Six more drugs reviewed',
    items: [
      { type: 'content', text: 'Memantine-donepezil, bremelanotide, flibanserin, phenylephrine for priapism, physostigmine and yohimbine are now reviewed (26 December 2026). Only the 12 supplements are still to be rewritten.', href: '#/drugs' }
    ]
  },
  {
    version: '0.5.6',
    date: '2026-12-26',
    title: 'Six more drugs, awaiting review',
    items: [
      { type: 'content', text: 'Rewritten entries with linked sources, awaiting review: memantine-donepezil, bremelanotide, flibanserin, phenylephrine for priapism, physostigmine and yohimbine. Only the 12 supplements are still to be rewritten.', href: '#/drugs' }
    ]
  },
  {
    version: '0.5.5',
    date: '2026-12-26',
    title: 'Ten more drugs reviewed',
    items: [
      { type: 'content', text: 'Amobarbital (historical), pentobarbital, methohexital, nadolol, pindolol, isradipine, nimodipine, tiagabine, serdexmethylphenidate-dexmethylphenidate and sodium oxybate are now reviewed (26 December 2026).', href: '#/drugs' }
    ]
  },
  {
    version: '0.5.4',
    date: '2026-12-26',
    title: 'Ten more drugs drafted',
    items: [
      { type: 'content', text: 'Amobarbital (historical), pentobarbital, methohexital, nadolol, pindolol, isradipine, nimodipine, tiagabine, serdexmethylphenidate-dexmethylphenidate and sodium oxybate are rewritten from current labels, with linked sources. They are drafts awaiting review.', href: '#/drugs' }
    ]
  },
  {
    version: '0.5.3',
    date: '2026-12-26',
    title: 'Ten more drugs reviewed',
    items: [
      { type: 'content', text: 'Thiothixene, molindone, clorazepate, estazolam, flurazepam, quazepam, meprobamate, methamphetamine, phentermine and phentermine-topiramate are now reviewed (26 December 2026).', href: '#/drugs' }
    ]
  },
  {
    version: '0.5.2',
    date: '2026-12-26',
    title: 'Ten more drugs, awaiting review',
    items: [
      { type: 'content', text: 'Rewritten entries with linked sources, awaiting review: thiothixene, molindone, clorazepate, estazolam, flurazepam, quazepam, meprobamate, methamphetamine, phentermine and phentermine-topiramate.', href: '#/drugs' }
    ]
  },
  {
    version: '0.5.1',
    date: '2026-12-26',
    title: 'Fifteen more drugs reviewed',
    items: [
      { type: 'content', text: 'Amoxapine, maprotiline, protriptyline, trimipramine, nefazodone, isocarboxazid, gepirone ER, milnacipran, pitolisant and tasimelteon are now reviewed, and so are the historical entries for mesoridazine, chlorprothixene, tacrine, chloral hydrate and brexanolone (26 December 2026).', href: '#/drugs' }
    ]
  },
  {
    version: '0.5.0',
    date: '2026-12-26',
    title: 'Fifteen more drugs, and historical entries',
    items: [
      { type: 'content', text: 'Rewritten entries with linked sources, awaiting review: amoxapine, maprotiline, protriptyline, trimipramine, nefazodone, isocarboxazid, gepirone ER, milnacipran, pitolisant and tasimelteon. Short historical entries: mesoridazine, chlorprothixene, tacrine, chloral hydrate and brexanolone.', href: '#/drugs' },
      { type: 'feature', text: 'Drugs no longer marketed in the US now carry a Historical tag, with the year and the reason. Their doses are labelled as former doses, and Hide historical on the Drugs page leaves them out.', href: '#/drugs' }
    ]
  },
  {
    version: '0.4.1',
    date: '2026-12-26',
    title: 'Ten more drugs reviewed',
    items: [
      { type: 'content', text: 'Tadalafil, vardenafil, avanafil, pramipexole, ropinirole, cyproheptadine, orlistat, zonisamide, amlodipine and solriamfetol are now reviewed (26 December 2026).', href: '#/drugs' }
    ]
  },
  {
    version: '0.4.0',
    date: '2026-12-24',
    title: 'How to Use, with a guided tour',
    items: [
      { type: 'feature', text: 'New How to Use page in the menu: short guides to each part of the app. Tap Show me on a topic and the app points to the real buttons, one step at a time. New users are offered a short tour the first time they open the app.', href: '#/how-to-use' }
    ]
  },
  {
    version: '0.3.4',
    date: '2026-12-23',
    title: 'Ten more drugs: ED drugs, dopamine agonists, weight and wakefulness',
    items: [
      { type: 'content', text: 'Rewritten entries with linked label sources, awaiting review: tadalafil, vardenafil, avanafil, pramipexole, ropinirole, cyproheptadine, orlistat, zonisamide, amlodipine and solriamfetol.', href: '#/drugs' }
    ]
  },
  {
    version: '0.3.3',
    date: '2026-12-23',
    title: 'Ten more drugs reviewed',
    items: [
      { type: 'content', text: 'Dexmethylphenidate, dextroamphetamine, daridorexant, zaleplon, extended-release buprenorphine, nalmefene, lofexidine, guanfacine, verapamil and atenolol are now reviewed (23 December 2026).', href: '#/drugs' }
    ]
  },
  {
    version: '0.3.2',
    date: '2026-12-23',
    title: 'Ten more drugs: stimulants, sleep, opioid use and heart drugs',
    items: [
      { type: 'content', text: 'Rewritten entries with linked label sources, awaiting review: dexmethylphenidate, dextroamphetamine, daridorexant, zaleplon, extended-release buprenorphine injection, nalmefene, lofexidine, guanfacine, verapamil and atenolol.', href: '#/drugs' }
    ]
  },
  {
    version: '0.3.1',
    date: '2026-12-23',
    title: 'Ten more drugs reviewed; buprenorphine dose wording',
    items: [
      { type: 'content', text: 'Batch 15 is reviewed, so 134 drugs are now reviewed. Buprenorphine: there is no fixed maximum dose; doses above 24/6 mg were not studied in randomised trials but may suit some patients, and the old 16 mg target wording is removed.', href: '#/drugs' }
    ]
  },
  {
    version: '0.3.0',
    date: '2026-12-23',
    title: 'Ten more drugs: phenytoin, levetiracetam, semaglutide and more',
    items: [
      { type: 'content', text: 'Rewritten entries with linked label sources, awaiting review: phenytoin, levetiracetam, tramadol, carbidopa–levodopa, promethazine, metoprolol, liothyronine (T3), sildenafil, armodafinil and semaglutide. Philippine formulary: tramadol injection and levodopa–carbidopa ER tablet added.', href: '#/drugs' }
    ]
  },
  {
    version: '0.2.9',
    date: '2026-12-23',
    title: 'Thirty more drugs reviewed',
    items: [
      { type: 'content', text: 'Batches 11, 13 and 14 are reviewed: MAOIs, more tricyclics and antidepressants, ADHD drugs, opioid use disorder drugs, tardive dyskinesia drugs, gabapentin, pregabalin, metformin and the anti-amyloid antibodies. 124 drugs are now reviewed.', href: '#/drugs' }
    ]
  },
  {
    version: '0.2.8',
    date: '2026-12-23',
    title: 'Small additions to six drafts',
    items: [
      { type: 'content', text: 'Drafts awaiting review: Lyrica CR added to pregabalin, Cycloset added to bromocriptine, a schizophrenia warning added to moclobemide, and use filters corrected for gabapentin, clonidine and buprenorphine–naloxone.', href: '#/drugs' }
    ]
  },
  {
    version: '0.2.7',
    date: '2026-12-23',
    title: 'Philippine formulary fix',
    items: [
      { type: 'content', text: 'Metformin, metoprolol, atenolol, amlodipine, verapamil, nimodipine, carbidopa–levodopa, tramadol and phenylephrine (eye drops) are in the Philippine National Formulary; their pages wrongly said they were not.', href: '#/drugs' }
    ]
  },
  {
    version: '0.2.6',
    date: '2026-12-23',
    title: 'Twenty more drugs: ADHD, opioid use, tardive dyskinesia and more',
    items: [
      { type: 'content', text: 'Twenty rewritten entries, each with linked label sources, awaiting review: lisdexamfetamine, mixed amphetamine salts, guanfacine ER, clonidine ER, viloxazine, ramelteon, prazosin, buprenorphine–naloxone, extended-release naltrexone, naloxone, clonidine, valbenazine, deutetrabenazine, amantadine, bromocriptine, metformin, gabapentin, pregabalin, lecanemab and donanemab.', href: '#/drugs' }
    ]
  },
  {
    version: '0.2.5',
    date: '2026-12-23',
    title: 'Ten more drugs: MAOIs, tricyclics, ketamine and more',
    items: [
      { type: 'content', text: 'Ten rewritten entries, each with linked label sources, awaiting review: phenelzine, tranylcypromine, selegiline patch, moclobemide, desipramine, doxepin, vilazodone, levomilnacipran, ketamine and prochlorperazine.', href: '#/drugs' }
    ]
  },
  {
    version: '0.2.4',
    date: '2026-12-23',
    title: 'Twenty more drugs reviewed',
    items: [
      { type: 'content', text: 'Dr. Navarro has reviewed 20 more entries: ten antipsychotics (perphenazine, trifluoperazine, thioridazine, pimozide, loxapine, iloperidone, lumateperone, pimavanserin, xanomeline–trospium, olanzapine/samidorphan) and ten sedatives, hypnotics and newer antidepressants (dextromethorphan–bupropion, zuranolone, oxazepam, temazepam, triazolam, phenobarbital, flumazenil, eszopiclone, suvorexant, lemborexant). That makes 94 reviewed drugs.', href: '#/drugs' }
    ]
  },
  {
    version: '0.2.3',
    date: '2026-12-23',
    title: 'Ten more drugs: sleep, sedation and newer antidepressants',
    items: [
      { type: 'content', text: 'Ten rewritten entries, each with linked label sources, awaiting review: dextromethorphan–bupropion, zuranolone, oxazepam, temazepam, triazolam, phenobarbital, flumazenil, eszopiclone, suvorexant and lemborexant.', href: '#/drugs' }
    ]
  },
  {
    version: '0.2.2',
    date: '2026-12-23',
    title: 'Ten more antipsychotics',
    items: [
      { type: 'content', text: 'Ten rewritten antipsychotic entries, each with linked label sources, awaiting review: perphenazine, trifluoperazine, thioridazine, pimozide, loxapine, iloperidone, lumateperone, pimavanserin, xanomeline–trospium and olanzapine/samidorphan.', href: '#/drugs' }
    ]
  },
  {
    version: '0.2.1',
    date: '2026-12-23',
    title: 'All 74 core drugs reviewed',
    items: [
      { type: 'content', text: 'Dr. Navarro has reviewed the remaining 64 drug entries (antipsychotics, antidepressants, mood stabilizers, anxiolytics and hypnotics, substance use, ADHD and cognitive drugs, anticholinergics, plus biperiden, dexmedetomidine, droperidol, levomepromazine and thiamine). Each now shows its sources and a Last reviewed date.', href: '#/drugs' }
    ]
  },
  {
    version: '0.2.0',
    date: '2026-12-23',
    title: 'Full screen from the sidebar button',
    items: [
      { type: 'feature', text: 'On computers and iPad landscape, press the sidebar button once to hide the menu and again for full screen: the top bar, menu and bottom tabs disappear and the page fills the screen. On iPad portrait one press does it. The round button in the top-right corner, or Esc, brings everything back.' }
    ]
  },
  {
    version: '0.1.9',
    date: '2026-12-23',
    title: 'Top bar moved back up',
    items: [
      { type: 'correction', text: 'The top bar on iPhone sat too low after the last update. The extra space above it is now half as tall.' }
    ]
  },
  {
    version: '0.1.8',
    date: '2026-12-22',
    title: 'Clear top bar on iPhone',
    items: [
      { type: 'correction', text: 'On newer iPhones the top bar looked blurred when the app was opened from the Home Screen. The bar now sits below the blurred area.' },
      { type: 'update', text: 'Optional: to remove the extra space above the bar, export a backup first, then delete the app from the Home Screen and add it again from Safari. Deleting it can erase your progress, so do not skip the backup.' }
    ]
  },
  {
    version: '0.1.7',
    date: '2026-12-17',
    title: 'Five more drugs',
    items: [
      { type: 'content', text: 'Added draft entries for biperiden, dexmedetomidine (including the November 2026 at-home Igalmi approval), droperidol, levomepromazine and thiamine, each written from current product information with linked sources. Biperiden and thiamine on the Philippine Formulary page now open their drug pages.', href: '#/drugs' }
    ]
  },
  {
    version: '0.1.6',
    date: '2026-12-17',
    title: 'Philippine Formulary',
    items: [
      { type: 'feature', text: 'New Philippine Formulary page: the psychiatric medicines in the Philippine National Formulary with their listed forms, and the DOH MAP-MH free-medicine list. Drug pages now say whether a drug is in the PNF, and the drug list has In the PNF and MAP-MH filters.', href: '#/ph' }
    ]
  },
  {
    version: '0.1.5',
    date: '2026-12-17',
    title: '52 more drugs rewritten from current labels',
    items: [
      { type: 'content', text: "Drafts written from current US labels (UK product information for agomelatine and melatonin), each with linked sources: 19 antidepressants, 6 mood stabilisers, 11 anxiolytics and hypnotics, 13 substance-use, ADHD and dementia drugs, and 3 side-effect drugs. Varenicline is new, under a new Smoking cessation group. Awaiting Dr. Navarro's review.", href: '#/drugs' },
      { type: 'correction', text: 'Seven antipsychotic drafts from 0.1.4 now list their full contraindications (ziprasidone, chlorpromazine, amisulpride, asenapine), and cariprazine shows its CYP3A4 starting doses for bipolar depression and add-on use.' }
    ]
  },
  {
    version: '0.1.4',
    date: '2026-12-17',
    title: 'Seven more antipsychotics rewritten from current labels',
    items: [
      { type: 'content', text: "Drafts written from current US labels (and the UK product information for amisulpride), each with linked sources: asenapine, brexpiprazole, cariprazine, chlorpromazine, lurasidone, ziprasidone, and amisulpride, which is new to the app. Awaiting Dr. Navarro's review.", href: '#/drugs' },
      { type: 'correction', text: 'Boxed warnings on drug pages show in a full-width red-edged box again (a leftover style was squeezing them into a narrow column).' }
    ]
  },
  {
    version: '0.1.3',
    date: '2026-12-17',
    title: 'First reviewed drugs and a navy-purple look',
    items: [
      { type: 'content', text: 'Reviewed by Dr. Navarro: haloperidol, fluphenazine, flupenthixol, zuclopenthixol, risperidone, paliperidone, aripiprazole, olanzapine, clozapine and quetiapine. Each page ends with its sources, linked to the label or product information used.', href: '#/drugs' },
      { type: 'update', text: 'The top bar and menus are now navy-purple to match the app icon.' },
      { type: 'correction', text: 'Recent-changes notes on drug pages show as readable boxes again (they were shrinking into small capital-letter tags).' }
    ]
  },
  {
    version: '0.1.2',
    date: '2026-12-17',
    title: 'Antipsychotics rewritten from current labels, with long-acting injection schedules',
    items: [
      { type: 'content', text: 'Ten antipsychotics rewritten from current prescribing information: haloperidol, fluphenazine, flupenthixol, zuclopenthixol, risperidone, paliperidone, aripiprazole, olanzapine, clozapine and quetiapine. Each lists its sources. They are drafts until reviewed.', href: '#/drugs' },
      { type: 'content', text: 'Long-acting injections: start, maintenance, oral overlap and missed-dose rules for haloperidol and fluphenazine decanoate, flupenthixol and zuclopenthixol depots, Risperdal Consta, Perseris, Uzedy, Rykindo, Risvan, Invega Sustenna, Trinza, Hafyera, Erzofri, Abilify Maintena, Asimtufii, Aristada and Zyprexa Relprevv.' },
      { type: 'content', text: 'Clozapine: the 2025 end of the US REMS and the new restart rule after missed doses.', href: '#/drugs/d/clozapine' },
      { type: 'update', text: 'Updated app icon: the STUDY bottle with the PSYCH DRUGS banner.' }
    ]
  },
  {
    version: '0.1.1',
    date: '2026-12-17',
    title: 'New app icon',
    items: [
      { type: 'update', text: 'New pixel-art icon: the PSYCH bottle, for the home screen, the app stores and the splash screen.' }
    ]
  },
  {
    version: '0.1.0',
    date: '2026-12-17',
    title: 'First build: drug pages, deck, compare and monitoring sheet',
    items: [
      { type: 'feature', text: 'One page per drug: dosing, special populations, side effects with level bars, monitoring, interactions, kinetics, recent changes and sources.', href: '#/drugs' },
      { type: 'feature', text: 'Filter by class, indication and side-effect profile (low weight gain, low EPS and more).', href: '#/drugs' },
      { type: 'feature', text: 'Drug deck with spaced repetition, Compare 2 to 4 drugs, and a printable monitoring sheet.', href: '#/drugs/deck' },
      { type: 'content', text: 'Development build: entries are being rewritten from current prescribing information and are marked until reviewed.', href: '#/sources' }
    ]
  }
];
