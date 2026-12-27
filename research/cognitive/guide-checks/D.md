# Checker D: gi-weight, heart, cholinergic, patch, memantine-safety, aria, infusion, overdose (27 Dec 2026)

## Findings

D1 | patch | ERROR | "Every day, the same four steps" (flow) | The four steps do not display. cognitive.js passes plain strings, but the flow renderer takes [label, text] pairs (s[0], s[1]; see mood-stabilizers.js flows and stahl/js/app.js 'flow'), so each step shows one or two characters ("*", "*"). /tmp/secs-cognitive/patch.txt shows 8 asterisks. The same fault hits every flow in cognitive.js (lines 98, 129, 316, 389 "How" halving the dose, 404 DICE, 437). | For patch: flow('Rivastigmine patch: every day, the same four steps',[['Take off','The old patch.'],['Look','Over the whole body for a forgotten one.'],['Put on','One new patch: clean, dry, hairless, healthy skin of the back, upper arm or chest.'],['Write down','The place and the time. Do not use that spot again for 14 days.']]). Convert the other five flows the same way.

D2 | overdose | ERROR | "A patch goes on releasing until it is taken off, and then the level halves about every 3 hours." | 3 hours is the rivastigmine patch only. The donepezil patch half-life is about 91 hours (entry donepezil pk), and the chapter teaches both patches. A resident could discharge a donepezil patch overdose within hours. | "A patch goes on releasing until it is taken off. After removal the rivastigmine level halves about every 3 hours, but a donepezil patch leaves over days (half-life about 91 hours)."

D3 | patch | ERROR | EMERGENCY "take them all off, put no new one on for 24 hours" (also the monitoring row "Overdose: Remove the patch; no new patch for 24 hours") | The 24-hour rule is the rivastigmine label's instruction for an ASYMPTOMATIC overdose (FDA label 2016 022083s023, section 10; MHRA gives it for overdose generally). In a symptomatic patient, or with a donepezil patch, it reads as "restart after 24 hours". | "Vomiting, drowsiness, slow pulse or fainting in someone with a patch: strip and look for every patch, take them all off, call for senior help and follow the hospital protocol or poison centre. Put no new patch on until a senior says so (never within 24 hours)."

D4 | aria | ERROR | Table "What the US labels do with it": "ARIA-H moderate or severe | Suspend | Suspend. If severe, also decide on stopping for good" | The decision on permanent stopping applies to severe ARIA-H with or without symptoms. It sits only in the Symptoms column. Both current labels attach it to asymptomatic severe ARIA-H (lecanemab Table 4 footnote 3; Kisunla ARIA-H footnote b), and both entries say "Severe ARIA-H: also decide whether to stop for good". | No symptoms cell: "Suspend. If severe, also decide on stopping for good". Symptoms cell: the same.

D5 | aria | ERROR | "give no thrombolytic until ARIA has been thought of" | Too weak, and reads as "thought of it, now give it". Entry lecanemab: "exclude ARIA first"; both expert groups advise no thrombolytic in treated patients (PMC10313141; alz.org donanemab AUR); EU SmPCs: avoid except immediately life-threatening indications with no alternative. | "...get an urgent MRI, and do not give a thrombolytic while ARIA has not been excluded. The expert groups advise against thrombolytics altogether in these patients." Also add "Give no further antibody dose until a senior has reviewed the MRI."

D6 | aria | ERROR | "The labels say caution. The expert groups go further..." | True of US labels only. EU SmPCs for both drugs say treatment must not be started in a patient on ongoing anticoagulant therapy, and to pause the antibody if anticoagulation becomes necessary (https://www.ema.europa.eu/en/documents/product-information/leqembi-epar-product-information_en.pdf ; .../kisunla-epar-product-information_en.pdf). | "The US labels say caution. The EU labels say do not start it in someone on an anticoagulant, and pause it if one is needed later. The expert groups also say no antibody with an anticoagulant. Aspirin and similar drugs alone are accepted."

D7 | aria | GAP | "What the US labels do with it" and the MRI/ARIA table | Only US rules are given, and the chapter rule says disagreements show both. EU SmPC (both drugs): stop for good after intracerebral haemorrhage over 1 cm and after severe ARIA-H (radiographic or symptomatic); donanemab also after radiographically severe ARIA-E, serious ARIA and recurrence. The expert groups also stop for good after any macrohaemorrhage or severe ARIA (PMC10313141; donanemab AUR). "Suspend, then decide" is the US position only. Add EU sources. | Add under the table: "The EU labels and the expert groups are stricter: stop for good after a bleed over 1 cm or severe ARIA-H (EU), and after severe ARIA of either kind (expert groups; EU donanemab)."

D8 | aria | GAP | "Restart after ARIA-E only when the scan has cleared, after ARIA-H when it is stable..." | No follow-up MRI is mentioned anywhere in the section, so a resident cannot tell how "cleared" or "stable" is found. Labels: consider repeat MRI 2 to 4 months after ARIA is found; expert groups: monthly MRI until ARIA-E resolves and ARIA-H is stable. | Append: "Repeat the MRI to find out: the labels suggest 2 to 4 months after ARIA is found, the expert groups every month."

D9 | aria | GAP | "ARIA-E mild | ... | Mild symptoms: judge. Worse: suspend" | Symptom severity, the second axis of the action table, is never defined, and "Worse" can be read as "getting worse". Both labels: mild = discomfort without disrupting daily activity; moderate = reduces or affects daily activity; severe = incapacitating. | Cell: "Mild symptoms: clinical judgement. Moderate or severe symptoms: suspend". Note: "Mild symptoms do not disturb daily life; moderate ones do; severe ones stop it."

D10 | aria | GAP | "When? Early." | Omits that ARIA can occur at any time (both labels); a late headache or fit could be discounted. | "When? Mostly early, but it can happen at any time."

D11 | aria | STYLE | "The donanemab entry gives no placebo figures by gene." | Refers the reader to an internal "entry", and the figures exist: current Kisunla label, any ARIA on placebo 22% (two copies), 13% (one), 12% (none). | Cells: "55% (placebo 22%)", "36% (13%)", "25% (12%)"; delete the sentence.

D12 | aria | OVERSTATED | "The expert groups advise against thrombolytics in these patients; for a proved large vessel blockage, thrombectomy may be considered." | Thrombectomy comes from the donanemab recommendations only; the lecanemab paper (Cummings 2023) does not mention it (checked on link.springer.com/article/10.14283/jpad.2023.30). | "...advise against thrombolytics in these patients. The donanemab group adds that thrombectomy may be considered for a proved large vessel blockage."

D13 | compare (outside my sections; MRI schedule) | ERROR | "In the EU the lecanemab scans are timed by dose: before the 5th, 7th and 14th." | The current EU SmPC section 4.2 reads MRI prior to the 3rd, 5th, 7th and 14th infusions (leqembi-epar-product-information_en.pdf, stored copy of 22 Nov 2026). The writer relied on the older EMA overview page (notes (d)). | "In the EU the lecanemab scans are timed by dose: before the 3rd, 5th, 7th and 14th infusions." Check any other mention of the old EU timing.

D14 | chei (outside my sections; emergency dose) | ERROR | Drug fold-out: "Overdose causes cholinergic crisis; atropine 1 to 2 mg IV is the initial treatment" | An emergency statement with a dose shows on the page (chei.txt line 36), from entry donepezil effects.serious, while the overdose section says doses are withheld on purpose. | Entry/fold-out wording: "Overdose causes cholinergic crisis: call for senior help and follow the hospital protocol or poison centre." (Or suppress that line in the fold-out.)

D15 | memantine-safety | ERROR | "In trials of the plain tablets as many people stopped on placebo (11.5%) as on the drug (10.1%)." | Missing "because of side effects" (label: discontinuation due to adverse reactions). As written it says only about 1 in 10 stopped for any reason, and the sense is garbled. | "In trials of the plain tablets, no more people stopped because of side effects on the drug (10.1%) than on placebo (11.5%)."

D16 | memantine-safety | STYLE | "Kidneys: in severe disease exposure rises by about 115%." | "Severe disease" reads as severe dementia. | "Kidneys: in severe kidney impairment (creatinine clearance 5 to 29 mL/min) exposure rises by about 115%."

D17 | memantine-safety | GAP | "Think of acetazolamide, sodium bicarbonate, renal tubular acidosis..." | Topiramate, a common psychiatric prescription with carbonic anhydrase activity, is not named (the Kaplan reference app flags it; basis here is outside knowledge plus the label's "carbonic anhydrase inhibitors"). | "Think of acetazolamide, topiramate (also a carbonic anhydrase inhibitor), sodium bicarbonate, ..."

D18 | heart | OVERSTATED | "Fainting on a cholinesterase inhibitor is the drug until shown otherwise." | The evidence is an observational association (HR 1.76). A tired resident could stop looking for arrhythmia, stroke or another cause. | "With fainting on a cholinesterase inhibitor, suspect the drug early, but still examine, take an ECG and look for other causes."

D19 | heart | GAP | "What to check" | Nothing says what to do for the patient who has fainted or has a slow pulse now. | Add: "Fainting, collapse or a very slow pulse now: hold the next dose, take an ECG and call for senior help."

D20 | heart | GAP | "Drugs that slow the heart: beta-blockers ...; verapamil; digoxin." | Diltiazem and amiodarone are missing (outside knowledge). | "...verapamil and diltiazem; digoxin; amiodarone."

D21 | heart | STYLE | "Nearly all reported cases had two or more other risks" | Malone 2020 says all patients in the 13 case reports it reviewed had at least two. | "In the 13 case reports reviewed, every patient had two or more other risks, such as..."

D22 | cholinergic | STYLE | "neuroleptic malignant syndrome and, in the combined product's entry, rhabdomyolysis." | "Entry" is internal wording. The 2012 Aricept label cited lists NMS but not rhabdomyolysis, so the attribution must stay clear. The passage also gives no action beyond "urgent help". | "...neuroleptic malignant syndrome and, on the label of the memantine-donepezil capsule, rhabdomyolysis (said there of donepezil). Stiffness, fever or dark urine: stop the drug and call for senior help at once, even without an antipsychotic."

D23 | infusion | GAP | "9% with donanemab in the main trial" | The current label also gives 16% in the second trial, which used the now-current slower titration (Kisunla DailyMed, and writer's note (c)6). Quoting only 9% understates what the resident will see. | "...and with donanemab 9% in the main trial and 16% in a later trial of the slower schedule, mostly within the first four."

D24 | overdose | GAP | EMERGENCY "Airway, breathing, circulation..." | No warning for whoever intubates: cholinesterase inhibitors exaggerate and prolong succinylcholine (donepezil label 5.1). | Add: "Tell the anaesthetist which drug it is: succinylcholine-type relaxants act more strongly."

D25 | gi-weight | STYLE | "Donepezil 23 mg | 12% (10 mg in the same trial: 3%) | Not tested" | "Not tested" in the placebo column is unclear. | "No placebo group"

## Length (sections over 350 words)
- aria (641): the schedule table's rows "ARIA-E", "ARIA-H" and "Haemorrhage over 1 cm" repeat the "What the US labels do with it" table. Cut them (keep the "Severe ARIA-H: decide on stopping" point via D4) and the row "Infusion reaction" (covered in infusion). About 100 words, no safety point lost.
- heart (371): the "Pacemaker put in" row could go (the take-home already mentions pacemakers).
- patch (351, fewer words in fact because the flow is broken): the monitoring row "Each day" repeats the four steps.

## Checked and found correct
Both labels' ARIA-E rules against schedule row and entries; lecanemab MRI months 1, 2, 3, 6 and donanemab before infusions 2, 3, 4, 7; MRI severity cut-offs; lecanemab ARIA by ApoE4 with placebo; donanemab by ApoE4 on drug; 2.5% (2/79); FDA August 2025 deaths; infusion 26% v 7%; brain volume directions; Gill figures; QT classes; SPS pulse schedule; patch rotation, fall-off and three-day rules; memantine renal and urine pH figures; no treatment dose in the written emergency passages of my sections.

## Sources
Opened (WebFetch, some stored copies, summaries rather than raw text): FDA Leqembi label 2026 (first 100,000 of 100,144 characters); DailyMed Kisunla (first 100,000 of 108,092); EMA Leqembi and Kisunla product information; FDA Aug 2025 safety communication; Cummings 2023 (PMC10313141 and Springer); donanemab AUR (alz.org); Sims 2023; Belder 2024; MHRA patch alert; Exelon Patch label 2016; Aricept label 2012; DailyMed galantamine ER and memantine; CDC atropine page; NHS SPS; Malone 2020; Gill 2009 abstract.
Not opened: MSD toxic syndromes table and AGS Beers 2023 (found by search, not fetched; those two statements rest on my own knowledge, which agrees).
Sections checked: 8 (plus the lines in compare and chei above). Sections with no problem: 0.
