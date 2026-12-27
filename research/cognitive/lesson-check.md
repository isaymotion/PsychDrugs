# Cognitive lesson check (draft of 2026-12-27)

Checked against the 7 usable entries in /tmp/cog/entries.json. No other file edited. Line format: id | class | what | proposed exact wording.

## Findings

cg-q-22 (whyNot, "1, 2, 3 and 4") | ERROR | "Infusions 1 to 4 are the donanemab step-up doses" is wrong. donanemab dose.titration: "Infusion 2: 700 mg; infusion 3: 1050 mg"; dose.range: "1400 mg from infusion 4, every 4 weeks". Infusion 4 is the full dose. | "Infusions 1 to 3 are the step-up doses; the routine MRIs are before 2, 3, 4 and 7."

monitoring patch, "Liver disease or under 50 kg" | ERROR | "Consider **4.6 mg/24 h**; titrate carefully" joins two different rules. rivastigmine dose.notes: "in mild to moderate impairment consider 4.6 mg/24 h to start and for maintenance. Body weight under 50 kg: titrate carefully and consider 4.6 mg if toxicity appears." special.hepatic: "No data in severe impairment." The row drops "if toxicity appears" and extends the liver advice to severe disease. | Two rows: "Mild to moderate liver impairment" / "Consider **4.6 mg/24 h** to start and for maintenance; no data if severe". "Under 50 kg" / "Titrate carefully; consider **4.6 mg/24 h** if toxicity appears".

monitoring aria, ARIA-E and ARIA-H | GAP | Suspension is given with no condition for resuming. lecanemab interactions: "Resume only after resolution (E) or stability (H) with symptoms gone"; donanemab: "Resume after MRI resolution and symptoms gone", "suspend until stable". "suspend if moderate or severe" also drops that either MRI or symptoms can trigger it (lecanemab: "suspend if moderate or severe on MRI or symptoms moderate or severe"). | ARIA-E: "Continue if asymptomatic and mild on MRI (mild symptoms: clinical judgment); **suspend** if MRI or symptoms are moderate or severe. Resume only after MRI resolution and symptoms gone". ARIA-H: "Continue only if asymptomatic and mild; otherwise **suspend**. Resume only when stable and symptoms gone. Severe: also decide whether to stop for good".

tag "Lower maximum in severe kidney disease" | GAP | galantamine special.renal: "Cap at 16 mg a day for CrCl 9 to 59 mL/min". This is not only severe disease, so a reader may think galantamine needs no cap at CrCl 30 to 59. memantine has a lower "target". | "Lower maximum or target in kidney impairment"

int pair "Cholinesterase inhibitors + bethanechol and other cholinergic drugs" | GAP | rivastigmine interactions: "Other cholinomimetic or anticholinergic drugs ... not recommended unless necessary". The anticholinergic pair carries this, but this pair does not, so it reads as additive effect only. | "Cholinergic effects **add up**. With rivastigmine, not recommended unless necessary. The galantamine entry includes other cholinesterase inhibitors."

monitoring chei, "Before starting" | GAP | No pulse-slowing drugs and no contraindication in this row. rivastigmine: "Beta-blockers ... additive bradycardia and syncope"; galantamine: "Heart block was seen in one patient also given digoxin"; rivastigmine and memantine-donepezil list hypersensitivity contraindications (carbamates; "donepezil or piperidine derivatives"). | "Heart rhythm problems, fainting, **beta-blockers** (rivastigmine) and digoxin (galantamine), **ulcer** history, NSAIDs, asthma or COPD, seizures, urinary obstruction; **anticholinergic** drugs; hypersensitivity (carbamates for rivastigmine; piperidine derivatives for donepezil); for galantamine, **kidney and liver** function"

cg-mk-10 | GAP | Only anticoagulants are named. donanemab interactions: "Anticoagulants, antiplatelets, thrombolytics: use extra caution"; lecanemab: "All antithrombotics: 0.9% vs 0.6% without." | "Use great or extra caution with {{anticoagulants}} and other antithrombotics; fatal brain haemorrhage has followed {{thrombolytics}}."

special pregnancy, rivastigmine | GAP | "No embryo-fetal effects in animals at the doses tested" can read as safe. The entry gives the limit: "up to 2.3 mg/kg/day (2 and 4 times the 12 mg/day human dose)". | "No human data; none seen in rats or rabbits, tested only to 2 to 4 times the human dose"

tag "Labelled into severe dementia" | OVERSTATED | For rivastigmine only the patch is: "mild to severe (patch)", "Mild to moderate ... (capsules, oral solution)". | "Has a form labelled for severe dementia"

cg-q-15 (whyNot, "Infusion reaction") | OVERSTATED | "Chills, rash and the like" is not in the lecanemab entry (from: lecanemab only), which gives "Infusion reactions (26% vs 7% placebo), mostly at the first infusion". Chills and rash are listed under donanemab. | "An infusion reaction, mostly at the first infusion; it is not the stroke mimic warned about."

cg-q-19 (whyNot, Lecanemab) | OVERSTATED | "Rash can be part of an infusion reaction" is not in the lecanemab entry; rash is in donanemab effects.common. | "Its listed reactions are infusion reactions and allergy; its box is about ARIA."

cg-q-04 | STYLE | The key is not strictly the only option that raises levels. memantine special.renal: "Exposure (AUC) rises 4% in mild". The whyNot concedes this. | Stem: "Which of these is expected to raise memantine levels markedly?"

cg-q-07 | STYLE | The key "After 4 to 6 weeks" is the only range and the longest option, which gives it away. | Make one distractor a range: "After 1 to 2 weeks" in place of "After 2 weeks", with whyNot "2 weeks is the minimum capsule step for rivastigmine in Alzheimer disease; donepezil needs 4 to 6."

cg-q-13 | STYLE | "on donepezil 10" and "on galantamine 16" have no units. | "Moderate to severe, on donepezil 10 mg"; "Mild to moderate, on galantamine 16 mg"

cg-mk-05 | STYLE | donepezil dose.notes: "Do not split, crush or chew the 23 mg tablet." "Chew" is dropped. | "do not split, crush or chew it"

special kidney, donepezil | STYLE | "No different in 11 patients with ClCr under 18" does not say what was no different, and "ClCr" differs from "CrCl" elsewhere. | "Clearance no different in 11 patients with CrCl under 18"

cg-case-04 | STYLE | "A man has a history of fainting ... which is rated lowest?" with an anti-amyloid antibody as the key reads like choosing a drug for him, although these drugs are not substitutes. | "A study group is comparing four drug profiles. Looking only at bradycardia or syncope, which of these four is rated lowest?"

cg-mn-6 | STYLE | The second and fourth letters do not encode their words: M ("Months") stands for "MRI at baseline", the last D ("Doses") for "Do an urgent MRI". The phrase does not help recall those two facts. | Keep L and D as the letters; move the two other facts into the note: "Both need a baseline MRI and an urgent MRI for new symptoms. Extra vigilance lasts 14 weeks with lecanemab and 24 weeks with donanemab."

## Notes outside the count

- int pair "succinylcholine and other neuromuscular blockers" follows the donepezil and rivastigmine entries. From general pharmacology, not from the entries: cholinesterase inhibitors oppose non-depolarising blockers rather than add to them. Worth checking against the labels; "succinylcholine-type muscle relaxants" (the combination entry's wording) would be the safer phrase, also in cg-mk-04 (which already uses it).
- lesson-notes.md (c) already records the donepezil entry's missing QT line. cg-mk-05 is supported only through the memantine-donepezil entry.

## Items checked: 157

Boxed card 1, must-know 10, tags 6, family rule 1, receptor rows 4, class questions 23, monitoring steps 37, monitoring questions 6, interaction pairs 14, interaction questions 6, special cells 35 (5 columns by 7 drugs), cases 8, mnemonics 6.

## No problem found

- Boxed card (2 of 7 drugs, the five "none" drugs, wording); family rule; all 4 receptor rows.
- Must-know: cg-mk-01, 02, 03, 04, 06, 07, 08, 09 (every hidden word and number matched).
- Tags: US box for ARIA; contains a cholinesterase inhibitor; Parkinson disease dementia; restart after more than 3 days.
- Questions: cg-q-01, 02, 03, 05, 06, 08, 09, 10, 11, 12, 14, 16, 17, 18, 20, 21, 23. All 23 keys are correct (cg-q-04 wording noted above).
- Monitoring: chei rows other than "Before starting"; patch rows other than liver/weight; all memantine and before-antibody rows; the two MRI schedules, symptoms, haemorrhage over 1 cm and infusion reaction rows; all 6 stopping rows; all 6 monitoring questions.
- Interactions: the other 13 pairs (direction, size, action); all 6 questions.
- Special: all five columns put each of the 7 drugs under a heading that matches its entry; no pregnancy entry has a "benefit outweighs risk" line.
- Cases: cg-case-01, 02, 03, 05, 06, 07, 08 (ratings match the profile fields); cg-case-04 key is also correct.
- Mnemonics: cg-mn-1 to 5 (letters, facts, notes). None claims to be a classic.
- No em dash and no American spelling found in the lesson text.
