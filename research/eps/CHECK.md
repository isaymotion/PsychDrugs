# Check of eps.json (EPS and akathisia)

Build check: CHECK PASSED. No doses, em dashes or textbook names found. No new question repeats an existing lesson question.

## Findings

eps | emergency, "Rigidity with fever, confusion..." | ERROR | Says only "Stop dopamine blockers". Guide motor-map, hot-and-stiff and stopping say: or restart the dopaminergic drug that was stopped. A reader facing parkinsonism-hyperpyrexia would miss the key step. No call for help on this line. PMC9535593 (opened) says to give dopaminergic drugs at once. | "**Rigidity with fever, confusion or unstable pulse or pressure:** treat as NMS until proven otherwise. Call senior help now. Stop dopamine blockers; restart a dopaminergic drug that was stopped. See the NMS page."

eps | emergency, after "Give an injected anticholinergic or diphenhydramine" | GAP | No mimic for stridor after an injection. The haloperidol label (DailyMed a9970612, opened) lists laryngeal oedema and laryngospasm as hypersensitivity reactions. A tired reader could treat anaphylaxis as dystonia only. Guide dystonia also says no response should make you doubt the diagnosis. Cite that label. | "**Swelling, rash, wheeze or low blood pressure, or no response:** think of anaphylaxis or another airway cause. Follow the anaphylaxis protocol at once."

eps | emergency, "Give an injected anticholinergic..." | GAP | Drug names are missing here (task: by name), and the guide's "Do not wait for a line" is dropped. Nothing says the spasm can return (guide dystonia; StatPearls 30350 opened). | "Give **benztropine, biperiden or diphenhydramine** by injection at once: into a vein if a line is ready, otherwise into muscle. Do not wait for a line." and add "Keep watching after relief: the spasm can come back."

eps | monitor, "Ask about swallowing and falls..." | OVERSTATED (understates the risk) | "(case report)" makes swallowing trouble look like a rarity. It is a label warning: aripiprazole label 5.15 (opened, setid de2dc5fd-ecb4-4445-9cfb-10e64fe3269d) says dysmotility and aspiration are associated with antipsychotic use. The app entries asenapine, brexpiprazole, cariprazine, risperidone and others list dysphagia. | "Ask about **swallowing** and falls. Antipsychotic labels warn of swallowing problems and aspiration (aripiprazole); falls are a listed harm (haloperidol)." Add source: DailyMed aripiprazole label; drop or keep the case report.

eps | todo, "Akathisia add-on: propranolol..." | GAP | Mirtazapine is offered next to a line about suicidal thoughts, without its boxed suicidality warning (mirtazapine entry, boxed; guide akathisia-drugs table). Guide also gives low blood pressure for propranolol and "never stop suddenly". | "**Akathisia add-on:** propranolol (not with asthma, slow pulse, heart block or low pressure; evidence disputed; do not stop suddenly), low-dose mirtazapine (boxed suicide warning in the young), or a benzodiazepine."

eps | risk, "Check the whole chart..." | ERROR | "can cause these too" gives long-term valproate dystonia and akathisia. The guide (parkinsonism) supports valproate for parkinsonism only. | "Check the whole chart: metoclopramide and prochlorperazine block dopamine too. Long-term valproate can cause parkinsonism."

eps | risk, "Parkinson disease or Lewy body dementia..." | OVERSTATED / GAP | "severe or fatal reactions" is sourced for Lewy body disease (McKeith, opened), not for Parkinson disease. Beers 2023 (opened) says avoid antipsychotics in Parkinson disease except clozapine, pimavanserin and quetiapine, because they worsen parkinsonism. | "**Lewy body dementia:** antipsychotics can cause severe or fatal reactions. **Parkinson disease:** they can worsen movement (Beers 2023: avoid, except clozapine, pimavanserin, quetiapine). Haloperidol is contraindicated in both."

eps | risk, "Akathisia: high-potency drugs..." / "also linked with..." | GAP | Musco 2020 Table 1 (opened) also lists injected (parenteral) route and existing parkinsonism. writer-notes says "injected raises risk" has no source; for akathisia it does. | "Akathisia is also linked with injected drugs, young age, male sex, substance use, bipolar depression, brain damage and low iron (Musco 2020)."

eps | group "Used for akathisia", note | OVERSTATED | "Biperiden is labelled for it in Europe": the biperiden entry gives akathisia only for the Irish prolonged-release label; the Swedish label does not. | "Evidence is disputed (propranolol) or weak (metoprolol, nadolol). One Irish biperiden label includes akathisia, but APA says anticholinergics tend not to work. Mirtazapine is also used (study guide)."

eps | number "Parkinsonism course" | OVERSTATED | Shin and Chung (opened): "may persist or progress in 10-50%". The hedge is dropped (the guide drops it too). | "...usually lasts weeks to months after stopping; in 10 to 50% it may persist or progress"

eps | number "Relief by injection" | STYLE | StatPearls 30350 (opened) gives 10 to 30 minutes for parenteral anticholinergics as a group; the diphenhydramine entry repeats it. | "Response usually in 10 to 30 minutes (StatPearls, injected anticholinergics). It can come back, so a short oral course follows."

eps | number "D2 occupancy" | STYLE | drugs:["haloperidol"], but the haloperidol entry has no 78% or Kapur. The figure was confirmed on the Kapur abstract (opened). | "drugs": []

eps | contrast, Acute dystonia "What you see" | GAP | The table omits the throat, the dangerous form. | "Neck, jaw, tongue, eyes or throat **pulled and held**; stridor is an emergency"

eps | why | GAP (minor) | The task asked why serotonin-blocking drugs differ; guide balance (model 3) has it. | "Drugs that block 5-HT2A more than D2 seem to cause less akathisia."

eps | eps-q-02, whyNot[0] | OVERSTATED | "A higher dose suits worsening psychosis once akathisia is excluded" is an unsourced blanket rule that reads as dosing advice. | "A higher dose would be weighed only for true worsening of psychosis; here it would worsen akathisia."

eps | eps-q-02, sources | STYLE | Musco 2020 is listed twice. | Delete the second copy.

eps | eps-q-04, stem and options | STYLE | Stem says "from a new antipsychotic", but options 2 and 3 are on a long-stable or lowered dose. | Stem: "Which person is at the highest risk of acute dystonia?"

eps | eps-q-05, option B | STYLE | The stem asks for a "finding"; B names a test without a result, while the other three are findings, so it stands out by form. | "Reduced uptake on a DaT scan"

eps | eps-q-07, options | STYLE | Dry mouth, weight and periods are not credible, so the answer is obvious. | Use "Whether the person has been sleeping in the day", "Whether there is a family history of tremor", "Whether the person has had a dystonia before", keeping the suicide option. Rewrite whyNot: sleepiness is a sedation check; family history bears on other tremors; past dystonia predicts dystonia.

eps | eps-q-08, whyNot[1] | OVERSTATED | "reactions can be severe and early": "early" was not in the McKeith text returned. "A monthly check suits no one at high risk" is unclear. | "A delayed check is unsafe: a severe sensitivity reaction can occur, so the drug is avoided."

## Items with no problem
- Numbers: 4 of 7 with no problem (Dystonia onset, Past dystonia, Akathisia onset, AIMS). The other three have the minor points above.
- Groups: all 22 listed members are supported by their own entries (olanzapine weakest: "akathisia" in common effects, no rate). No obvious app drug is missing that the automatic High/Moderate list does not already show (droperidol, prochlorperazine). Groups 1 to 4 and their notes have no problem.
- Contrast: onset cells agree with the guide; other rows have no problem.
- Sections: recognise 6/6; why 6/6; risk 3/6 clean (dystonia, parkinsonism, akathisia high-potency line apart from the gap); monitor 5/6; todo 6/7; emergency: oculogyric, akathisia-urgent, do-not-stop and the required last line have no problem.
- Questions: all 8 keys are correct and single. q-01, q-03 and q-06 have no problem. All stems are worded as study cases.
- Guide agreement: the only conflict found is the NMS line (restart omitted).

## Sources opened
PMC1116493; NBK534115; statpearls.com/sp/al/21/30350/ (same article as the cited page, different URL; it showed no date, so the "11/19/2020" label was not confirmed); PMC7457694 (first 100000 characters); PMC3325428; PMC8227528; PMC5496518; DailyMed haloperidol a9970612; DailyMed metoclopramide 998f1782; DailyMed aripiprazole de2dc5fd (not cited by the page); PMC10921255; PMC4732312; PMC7725154 (first 100000 characters); Kapur 2000 (abstract, summarised); Beers 2023 Hawaii copy (first 100000 characters); PMC9535593; drugs.com/pro/trihexyphenidyl; NY State Health scales page; mdpi rabbit syndrome review; PMC6991157.

## Sources not opened
Cochrane 2004 beta-blockers; APA psychiatryonline statements (open PMC copy used); APA Table T1 (main PMC page used, which has the figures); INTEGRATE 2025; Guzman 2016; PMC6493805 table; PMC7851276; PMC2100123 table; PMC8801818; PMC3036975; PMC8962297; Xenazine label. None of these carries a key figure on the page.
