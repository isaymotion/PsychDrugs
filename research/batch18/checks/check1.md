# Independent label check, batch 18 (6 entries), 2026-12-26
Method: WebFetch (small-model summaries, several from stored copies). OK counts are approximate counts of checked claims that matched.

URLs
- AMX https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=a16297df-3158-48db-85e5-5cd506885556
- MAP https://origin.healthyplace.com/sites/default/files/2019-10/MAPROTILINE-HYDROCHLORIDE-prescribing-information.pdf (archived copy of 5/2014 label)
- PRO https://www.drugs.com/pro/protriptyline.html
- TRI https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=326ef804-8d3a-425e-8513-8c9811856aa0 ; https://www.drugs.com/pro/surmontil.html
- NEF https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=51ff7db5-aaf9-4c3c-86e6-958ebf16b60f
- ISO https://dailymed.nlm.nih.gov/dailymed/fda/fdaDrugXsl.cfm?setid=95fde749-44ad-4668-86c4-0ff17bca0074&type=display

## amoxapine
WRONG: none.
MISSING (AMX label)
- "used with caution in patients with a history of urinary retention or angle-closure glaucoma" (urinary retention absent from entry).
- Convulsive disorder: "Extreme caution should be used" (entry only says check seizure history before raising dose).
- Psychosis may worsen in schizophrenia; manic switch in bipolar depression (no bipolar screening either).
UNSUPPORTED: none found. 7-hydroxy "similar to haloperidol" is supported by the ScienceDirect page (textbook excerpt), not by the PMC review.
OK: ~35 (600 mg inpatient divided, refractory, no seizure history; bedtime single dose <=300; elderly 25 bid-tid, 50 by week 1, up to 300; MAOI 14 d; strengths; half-lives 8 h/30 h; ADR %).

## maprotiline
WRONG / incomplete
- mechanism: "Tetracyclic antidepressant, grouped here with the tricyclics; it shares their ... risks." -> label says it acts by potentiating central adrenergic synapses "by blocking reuptake of norepinephrine at nerve endings" (stated as postulated, "not precisely known"). Add it. (MAP; Japan insert also: inhibits noradrenaline, not serotonin, uptake https://www.kegg.jp/medicus-bin/japic_med?japic_code=00060288)
MISSING (MAP)
- Hyperthyroid / thyroid medication: cardiovascular toxicity.
- Anticholinergics and sympathomimetics: additive effects, supervise/adjust. Guanethidine-like drugs blocked.
- ECT: avoid concurrent use.
- History of MI: extreme caution. Urinary retention / glaucoma caution.
- special.pregnancy / lactation / are empty, but label has: Category B, "only if clearly needed"; "excreted in breast milk", caution.
- Agranulocytosis (isolated reports; stop on neutrophil depression); hypomania/mania.
UNSUPPORTED: none.
OK: ~30 (doses, 2-week hold, 25 mg steps, 225 max, over-60 dose, contraindications, MAOI 14 d, half-life 51 h, Tmax 12 h, ADR %, QRS, US discontinuation June 2021 by Mylan sole supplier: ASHP updated 10 Sep 2021 https://www.ashp.org/drug-shortages/current-shortages/drug-shortage-detail.aspx?id=677&amp=&loginreturnUrl=SSOCheckOnly ; Japan marketing, insert 7/2024).

## protriptyline
WRONG: none.
MISSING (PRO)
- Caution with tendency to urinary retention or raised intraocular tension (only listed as side effects).
- Schizophrenia: psychotic symptoms may be aggravated; bipolar screening / manic shift (hypomania listed only as ADR).
- Stop several days before elective surgery; ECT may increase hazards.
- Blood sugar rise or fall.
- Label has no serotonin syndrome/linezolid/methylene blue text; consider adding as clinical safety, marked non-label.
UNSUPPORTED: narcolepsy "weak evidence" is fine for the 1977 report (5 cases, 10-20 mg hs); note StatPearls calls narcolepsy FDA-approved, which the label does not.
OK: ~30 (15-40 mg in 3-4 doses, max 60, elderly/adolescent 5 mg tid, >20 mg cardiac monitoring, morning increases, cisapride listed as contraindication in both Drugs.com and FDA Vivactil label, MAOI 14 d, fluoxetine 5 wk, half-life 74 h / 80-200 h from StatPearls, QRS).

## trimipramine
WRONG: none.
MISSING
- Hepatic: label says "should be used with caution in patients with impaired liver function" (entry hepatic omits caution) (surmontil).
- Caution with history of urinary retention.
- Stop several days before elective surgery.
- Blood sugar rise or fall.
UNSUPPORTED: none material ("take care in renal impairment" is editorial).
OK: ~35 (all doses per setting, MAOI 14 d both directions, linezolid/MB rule, half-life 14-46 h via AHFS only, QRS 0.10/0.16, dialysis ineffective, insomnia trial: sleep efficiency up, total sleep time, the primary outcome, not).

## nefazodone
WRONG
- indications.other: "PTSD: limited evidence (small open study of 17 civilians, up to 600 mg a day)" -> omits the placebo-controlled RCT. Davis 2004, 41 mostly male combat veterans, 12 wk: significant improvement in percentage change of total CAPS vs placebo (p=0.04, ES 0.6, LOCF). Preliminary study. https://www.carelonbehavioralhealth.com/content/dam/digital/carelon/cbh-assets/documents/historical/apa-acute-stress-disorder-ptsd-guideline-watch.pdf . Meta-analysis table: CAPS effect significant at wk 4 and 8, not wk 12 https://pmc.ncbi.nlm.nih.gov/articles/PMC4447407/ ; another review reads it as no symptom-severity benefit https://pmc.ncbi.nlm.nih.gov/articles/PMC6993948/ . VA/DoD 2023: insufficient evidence to recommend for or against (downgraded from Weak for in 2017) https://www.healthquality.va.gov/guidelines/MH/ptsd/VA-DoD-CPG-PTSD-Provider-Summary.pdf
- effects: "Liver failure (onset often after 6 weeks to 8 months)" -> label: "generally ranged from 2 weeks to 6 months" (6 wk-8 mo is LiverTox; prefer label).
MISSING (NEF)
- Alcohol: "concomitant use ... is not advised".
- Caution in cardiovascular or cerebrovascular disease, recent MI, and conditions predisposing to hypotension.
- Lovastatin with simvastatin (rhabdomyolysis); only simvastatin/atorvastatin named.
UNSUPPORTED: "100 and 150 mg are scored" not verifiable (fetch truncated).
OK: ~35 (boxed rate, AST/ALT 3x, contraindications, MAOI 14 d / 7 d, doses incl. elderly, triazolam 75%, alprazolam 50%, renal, cirrhosis 25%, half-life, ADR %, digoxin, haloperidol).
Source: replace Wikipedia with Federal Register 26 Oct 2004: BMS stopped US Serzone sales effective 14 Jun 2004; FDA found it was not withdrawn for safety or effectiveness reasons https://www.govinfo.gov/content/pkg/FR-2004-10-26/pdf/04-23857.pdf
Shortage: no nefazodone entry on the FDA current shortage list (copy of 26 Oct 2026) https://www.accessdata.fda.gov/scripts/drugshortages/Drugshortages.cfm ; Teva said available again Dec 2021 https://www.tevausa.com/news-and-media/press-releases/teva-nefazodone-statement (Drugs.com still shows a stale 2022 "current" page).

## isocarboxazid
WRONG: none against label.
MISSING
- Washout safety: label's 1 week to/from MAOI or TCA is shorter than practice. NHS SPS: "Wait at least 14 days before starting the new MAOI"; before a TCA "wait 14 days" (21 for clomipramine/imipramine) https://sps.nhs.uk/articles/maoi-to-other-antidepressants-switching-in-adults/ . (TCA -> MAOI: general advice at least 7 days https://gpnotebook.com/pages/general-information/starting-or-switching-from-an-maoi )
- Restricted distribution: ASHP (updated 26 Oct 2026): Marplan available through Express Scripts and Axia Medical Solutions customer pharmacies; moved Validus -> Lifsa late 2025 https://www.ashp.org/drug-shortages/current-shortages/drug-shortage-detail.aspx?id=1194&loginreturnUrl=SSOCheckOnly
- Overdose: nothing in entry. Label: death reported (400 mg with another drug), signs may last 8-14 days, supportive care, pressors may be potentiated, check liver tests 4-6 weeks after.
- Drugs named in label but not evident: carbamazepine, cyclobenzaprine ("dibenzazepine-related"), OTC cold/hay fever/weight-loss products, tryptophan/tyrosine/phenylalanine, dopamine/adrenaline/noradrenaline, barbiturates; disulfiram caution; hypotension with spinal anaesthesia.
- Screen for bipolar disorder; hypersensitivity contraindication.
- Consider (not label-verified here): linezolid, IV methylene blue, tramadol, methadone, St John's wort.
UNSUPPORTED: note source cites third-party trackers; cite FDA instead. FDA: Isocarboxazid, Lifsa, "Limited Availability", revised 08/06/2026, recovery TBD, earlier date 04/16/2026 (URL above under nefazodone shortage).
OK: ~45 (start, titration, max 60, caution >40, 3-6 wk, severe renal + liver contraindications, all food items, SSRI 10/14 d conflict, fluoxetine 5 wk, sertraline/paroxetine 2 wk, bupropion 14 d, buspirone 10 d, surgery 10 d, myelography, phentolamine, dizziness 29% vs 14%, pediatric <16).
