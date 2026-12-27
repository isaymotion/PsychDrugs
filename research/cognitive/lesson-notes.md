# Cognitive lesson draft: notes

## (a) Points I was unsure of
- Rivastigmine stages. The task says "mild to moderate"; the entry says the patch is labelled mild to severe, capsules and solution mild to moderate, Parkinson disease dementia mild to moderate. I followed the entry.
- QT. Only the combination entry states QTc prolongation and torsade, attributing it to the donepezil-only label. Must-know 5 uses it, sourced to both entries.
- Butyrylcholinesterase is not in the rivastigmine entry, so it is left out.
- Tacrine and aducanumab are not mentioned at all.
- NSAIDs are tied only to donepezil and the combination, as the entries do. Beta-blockers are tied only to rivastigmine.
- Profile cases (8): two-level gaps exist for GI (highest and lowest), bradycardia or syncope (lowest only), liver (highest only, galantamine) and monitoring burden (highest only). None for drug interactions. Several cases share wrong-option sets because the class is small.
- The app's ABBR table (js/learn.js) has no short label for gi, cardiac or burden; the grid falls back to "gi", "car", "bur". Worth adding before release (not changed).
- The builder's --live date is the Manila date (2026-12-27 on this run).

## (b) Judgement calls in the special columns
- Kidney: rivastigmine has its own row ("lower doses may be all that is tolerated", oral label). Donepezil is "No dose change stated", based on 11 patients plus the dose note. Antibodies are "Not studied", not "no change".
- Liver: galantamine "Not recommended if severe". Memantine and the combination "No change if mild or moderate; severe not studied". Donepezil "No dose change stated" (20% lower clearance in 10 patients). No entry here is contraindicated.
- Older adults: no entry gives an age-based dose rule. Rows are: low body weight matters (donepezil, rivastigmine); trial ages only (galantamine, memantine); no age difference reported (combination and antibodies).
- Under 18: only rivastigmine says "not recommended"; the other six are "Not established".
- Pregnancy: none has a "benefit outweighs risk" line, so all seven are under "No or too few human data".

## (c) Possible errors, gaps or contradictions in the entries (not changed)
1. donepezil, effects.serious: no QT line, while memantine-donepezil effects.serious says "The donepezil-only label also lists **QTc prolongation, torsade de pointes** and rhabdomyolysis". The donepezil page lacks a serious cardiac risk and rhabdomyolysis. Its monitoring also lacks the combination's "ECG if there is heart disease, QT risk or bradycardia".
2. donepezil, galantamine, memantine-donepezil, interactions: no beta-blocker or other pulse-slowing drug line. Only rivastigmine has one ("**Beta-blockers**, especially atenolol ..."); galantamine has only the digoxin case.
3. galantamine and rivastigmine: NSAIDs are not named anywhere, although both list GI bleeding. donepezil names them in effects and monitoring but not in interactions.
4. profile.liver: donepezil "L" and memantine "L", but memantine-donepezil "N". The combination is rated below both of its parts.
5. memantine and memantine-donepezil, special.renal and dose: guidance covers "CrCl 5 to 29"; nothing for below 5 or dialysis.
6. donepezil, galantamine: no contraindication (hypersensitivity) line in interactions, unlike rivastigmine, the combination and the antibodies. memantine has it only as effects.serious "Hypersensitivity is a contraindication", which is not a side effect.
7. lecanemab and donanemab, interactions: ARIA management and microhaemorrhage grading sit in the interactions field; they are not interactions.
8. memantine-donepezil, effects.common: "diarrhea" (US spelling), elsewhere "diarrhoea".

## (d) Mnemonics: suggested topic and fact
- cg-mn-1 "Slow Pulse, Upset Gut": sidefx. Cholinesterase inhibitors can cause syncope, slow pulse, GI bleeding and gut upset with weight loss.
- cg-mn-2 "Three Days Low": use. After more than 3 days off, galantamine or rivastigmine restarts at the lowest dose.
- cg-mn-3 "One Clean Patch": use. Wear one rivastigmine patch on clean intact skin and do not reuse a spot for 14 days.
- cg-mn-4 "Urine, Kidneys, NMDA": interactions. Memantine is affected by alkaline urine and severe kidney impairment, and needs caution with other NMDA antagonists.
- cg-mn-5 "Prove Gene, Scan Thinners": monitoring. Before an anti-amyloid antibody check amyloid, ApoE4, a baseline MRI and antithrombotics.
- cg-mn-6 "Lecanemab Months, Donanemab Doses": monitoring. Lecanemab MRIs follow months 1, 2, 3 and 6; donanemab MRIs precede infusions 2, 3, 4 and 7.
