# Checker A: sections what, circuits, gaba, others-how, pk, equiv, families, grid

Format: section | severity | sentence or cell | problem and evidence | replacement

## ERROR

families | ERROR | "Thirteen of the 25 are benzodiazepines" and the rows "Barbiturates: Methohexital, Pentobarbital, Phenobarbital" / "Other older sedatives: Meprobamate" | The app's class has 27 drugs. amobarbital and chloral-hydrate are reviewed entries (2026-12-26) with cls anxiolytics in entries.json and in PsychDrugs data/drugs.js (branch learn), and the barb and oldsed sections name both. The same "25" is in the chapter intro, and the BARB/ALL arrays in anxiolytics.js omit both. | Rows: "Barbiturates | Amobarbital, Methohexital, Pentobarbital, Phenobarbital" and "Other older sedatives | Chloral hydrate, Meprobamate". Callout: "Thirteen of the 27 are benzodiazepines. Learn that family well and you know about half the shelf." Intro: "These 27 drugs sit on one shelf ..."

grid | ERROR | table "The class compared" (25 rows) and the "What stands out" lists | Amobarbital and chloral hydrate are missing (same evidence as above). Their entry profiles: amobarbital H H H M H H; chloral hydrate H H H M H M. | Add the two rows. Dependence: "... and also amobarbital, pentobarbital, phenobarbital, chloral hydrate and meprobamate." Interactions rated high: add amobarbital.

grid | ERROR | "Propranolol ... Overdose danger L" (atenolol, metoprolol, nadolol H) with "WATCH FOR: An overdose rating describes one drug taken alone. ... Read the overdose section with this column, above all for the beta-blockers." | Relies on the flagged entry ratings. A reader takes propranolol as the safe beta-blocker; it is the most dangerous (axlitbb; axbjgp https://pmc.ncbi.nlm.nih.gov/articles/PMC11526748 says convulsion risk and toxicity are higher than with other beta-blockers). The callout gives no warning of the direction. | "An overdose rating describes one drug taken alone, and most dangerous overdoses are mixed. **Do not rely on this column for the beta-blockers.** Propranolol is rated low here, but in overdose it can widen the QRS, cause seizures and kill. Treat any propranolol overdose as an emergency." (add axlitbb, axbjgp to the section sources)

others-how | ERROR | "Four groups on this shelf do not use the benzodiazepine site at all. So flumazenil is no antidote to them." | Five of the eight groups do not: barbiturates too (the gaba section says flumazenil does not block them; flumazenil label axflumlbl). Chloral hydrate is not covered either. A reader could think flumazenil works for barbiturates. | "The drugs below do not use the benzodiazepine site at all, and neither do the barbiturates. Flumazenil is no antidote to any of them."

pk | ERROR | flurazepam, Route out: "Mainly urine" | In a column where the others give the metabolising route, this reads as renal clearance that spares the liver. Flurazepam is metabolised in the liver (joint guideline Appendix F: CYP2C19, CYP3A4, axtaperpdf); only the excretion is urinary (the entry's "Excreted mainly in urine"). | "Liver (CYP3A4, CYP2C19); leaves mainly in urine" (and cite axtaperpdf)

equiv | ERROR | "The 2025 American tapering guideline puts diazepam 10 mg a day in the same band as about alprazolam 1 mg, lorazepam 2 mg or clonazepam 0.5 mg. ... these figures agree on clonazepam but not on alprazolam, lorazepam or oxazepam." | Those are upper limits of risk bands (Table 3 footnotes). The same document's equivalence table (Appendix H, "approximate equivalents to 10 mg oral diazepam") prints two columns, VA/DoD 2021 and Ashton 2002: alprazolam 1 / 0.5; clonazepam 1 / 0.5; lorazepam 2 / 1; oxazepam 30 / 20; temazepam 15 / 20; chlordiazepoxide 25 / 25. So clonazepam does NOT agree: it differs twofold. https://downloads.asam.org/sitefinity-production-blobs/docs/default-source/guidelines/benzodiazepine-tapering-2025/bzd-tapering-document---final-approved-version-for-distribution-02-28-25.pdf (read at offset 300000) | "**Another source, other numbers.** The 2025 American tapering guideline calls its equivalents approximate and prints two older tables that disagree. For diazepam 10 mg they give alprazolam 0.5 to 1 mg, clonazepam 0.5 to 1 mg, lorazepam 1 to 2 mg, oxazepam 20 to 30 mg, temazepam 15 to 20 mg and chlordiazepoxide 25 mg. The Australian alcohol guideline sets lorazepam 2 mg against diazepam 10 mg, and oxazepam 15 to 30 mg against diazepam 5 mg. So the same drug can differ two or three times between tables."

## GAP

pk | GAP | "They differ in how fast they arrive, how long they stay, and how they leave." (no word on single doses) | Missing key point: after a single dose, duration depends on redistribution from the brain as much as on half-life. Diazepam (long half-life, very fat-soluble) wears off sooner than lorazepam. A resident would expect the reverse from the table. Open source: https://www.mdedge.com/content/optimizing-benzodiazepine-treatment-anxiety-disorders/page/0/1 (also a point in the Kaplan reference app). The equiv bullet "two equal doses do not last equally long" (by half-life) has the same limit. | Add to pk: "**One dose is not the same as many.** After a single dose, the effect ends when the drug moves out of the brain into fat. So very fat-soluble diazepam can wear off sooner than lorazepam, although its half-life is far longer. With repeated doses the half-life takes over, and diazepam builds up." (new source key for the MDedge page)

pk | GAP | chlordiazepoxide: Half-life "24 to 48 hours", Active metabolite "Yes, nordiazepam among them" | 24 to 48 h is the parent drug only; the metabolites last much longer (desmethyldiazepam 30 to 200 h, demoxepam 14 to 95 h: https://www.drugs.com/monograph/chlordiazepoxide.html). A resident would think it is cleared in two days. | "**Yes, nordiazepam among them; these last days**"

## OVERSTATED

what | OVERSTATED | "Anxiety disorders are treated first with psychological therapy, an SSRI or an SNRI. NICE, the Canadian guideline and ... (WFSBP) agree on that." | NICE CG113 does not offer an SNRI for panic disorder (SSRI licensed for panic; then imipramine or clomipramine). axnice113 PDF. | Add after the sentence: "(For panic disorder, NICE names an SSRI, not an SNRI.)"

what | OVERSTATED | "no more than 4 weeks, including the taper. Epilepsy is an exception." | The MHRA report names two exceptions: epilepsy and symptom management in end-of-life care (axmhra26). | "Epilepsy and end-of-life care are exceptions."

circuits | OVERSTATED | "In imaging studies of generalised anxiety, the prefrontal cortex is busy during worry, and the anterior cingulate stays active after it has been set off." | Fonzo and Etkin (PMC5573561): this is one study (Paulesu 2010), and during worry itself the cingulate and prefrontal activation was similar in patients and controls; only the persistence differed. | "In one imaging study, worry switched on the anterior cingulate and prefrontal cortex in people with and without generalised anxiety. Only in the patients did the activity carry on afterwards."

gaba | OVERSTATED | table row "Atenolol and metoprolol are beta-1 selective. Metoprolol loses selectivity as levels rise. Both can cause rebound angina if stopped suddenly." | Every beta-blocker here can (propranolol, nadolol, pindolol entries: angina or MI on abrupt stop). The wording suggests only the selective ones do. | Note: "... Metoprolol loses selectivity as levels rise." and in the nonselective row: "Propranolol, nadolol and pindolol. Pindolol also has partial agonist activity. No beta-blocker on this shelf should be stopped suddenly."

## UNSOURCED

pk | UNSOURCED (weak source) | "Nordiazepam and desmethyldiazepam are two names for one substance. Diazepam, clorazepate and chlordiazepoxide all form it." | The statement is correct but rests on Wikipedia (axnorda). Better open sources, all returned by search and opened: synonym and clorazepate precursor, "N-desmethyldiazepam (nordiazepam)", https://pmc.ncbi.nlm.nih.gov/articles/PMC2958754/ ; chlordiazepoxide forms desmethyldiazepam, https://www.drugs.com/monograph/chlordiazepoxide.html ; diazepam and clorazepate from their entries. | Keep the text; replace axnorda with these two sources.

## STYLE

pk | STYLE | clorazepate "About 40 to 50 hours (nordiazepam)" against diazepam "Desmethyldiazepam, up to 100 hours" | The next paragraph says they are one substance, so two figures look like a mistake. | Add to the table note: "Labels give different half-lives for nordiazepam (about 40 to 50 hours, or up to 100)."

grid | STYLE | "Rated none: buspirone and the beta-blockers." (dependence) | Flumazenil is also rated N in the table. | "Rated none: flumazenil, buspirone and the beta-blockers."

gaba | STYLE | "From target to effect, the whole shelf" | Meprobamate, amobarbital and chloral hydrate are not in the table; the section's source list names only the Flumazenil, Diazepam and Phenobarbital entries although rows use buspirone, beta-blocker, dexmedetomidine, methohexital and pentobarbital entries. | Caption: "From target to effect"; add those entries to the section `from`.

## Checked and correct
Every kinetics cell (onset rating, peak, half-life, metabolite, route) matches the entries except the points above. Every figure in the NHS table matches the SPS page; Australian figures match; the section says the figures are approximate and not a switching formula. Every grid level matches the entry profiles.

## Sources opened
NHS SPS equivalents; joint tapering guideline (PMC copy and PDF); Australian alcohol guideline; Griffin 2013; Peppers 1996 abstract; Wikipedia nordazepam; MHRA January 2026; NICE CG113 PDF; Katzman 2014 (first part); WFSBP abstract; Steimer; Kenwood (first part); Fonzo and Etkin; worry study; Quirk and Mueller; Goldschen-Ohm; Thompson; Vinkers; LITFL barbiturate and benzodiazepine; flumazenil label; Psychopharmacology Institute; BJGP 2024; Weerink; Kumar and Dillon; plus new: PMC2958754, PMC1401650, PMC12654502 (part), Drugs.com chlordiazepoxide, MDedge.

## Could not open
NCBI Bookshelf NBK501210 (LactMed clorazepate): bot check page. NCBI Bookshelf NBK423855: fetch-service rate limit. PubMed 788991: empty page. None is a listed source of these sections.

Sections checked: 8. Sections with no problem: 0.
