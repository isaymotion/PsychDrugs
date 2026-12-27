# Lesson notes: Other medicines met in psychiatry (tools/learn/pass3_othermed.js)

## (a) Points I was unsure of
- Three dextromethorphan products (must-know 7): no entry says "not interchangeable". I wrote "Do not treat one as another" and gave each use. Auvelity is described only as FDA approved for agitation in Alzheimer dementia (dextromethorphan-quinidine entry); the task mentioned depression, which none of the six entries states, so it is left out.
- Receptors: "anticholinergic" is given as an acetylcholine action; the cyclobenzaprine entry names no receptor. No cannabinoid receptor row, as the nabiximols entry names none.
- Breastfeeding: the task asked for 5 special columns, but the model builder also has a breastfeeding column. Nabiximols (contraindicated) is covered in must-know 10, the boxed card and monitoring; the others (cyclobenzaprine caution, dextromethorphan ask first, quinidine in milk, lidocaine in milk, riluzole no human data) are not in the lesson. Consider adding the column.
- Interactions: 18 pairs. Left out for length: dextromethorphan-quinidine with digoxin (levels may double), codeine or hydrocodone, memantine; cyclobenzaprine with guanethidine; lidocaine with oxidising drugs; nabiximols test-tube enzyme data.
- Cases: only 2 are possible with a two-level gap (sedation: cyclobenzaprine highest; interactions: lidocaine lowest). Psych, cardiac and abuse have no gap that gives one right answer and three valid wrong ones.
- Must-know 1 and 6 lean on dense lists; check readability on a phone.

## (b) Judgement calls in the special columns
- Kidney: riluzole has an empty renal field, shown as "Not addressed in the entry". Lidocaine sits under caution because of the IV line, although no patch change is listed.
- Liver: riluzole placed under "do not use at some level" from the dose note (transaminases above 5 times the upper limit), which is a test threshold, not an impairment grade.
- Older adults: nabiximols ("may have more central nervous system effects") and lidocaine ("if debilitated") are grouped with dextromethorphan-quinidine under "Caution, low start or smaller area".
- Under 18: cyclobenzaprine "not established" although the tablet line says only "under 15"; no approval from 15 is claimed. Lidocaine under "not recommended or a form never to use" (teething solution).
- Pregnancy: lidocaine ("only if clearly needed") shares the heading with nabiximols ("benefit outweighs risk"). Cyclobenzaprine placed under animal-data harm because of the Tonmya warning.

## (c) Possible errors, gaps or contradictions in the ENTRIES (not changed)
1. cyclobenzaprine, pk.notes: several contraindications ("Also contraindicated: recovery after a heart attack, arrhythmias, heart block or conduction disturbance, heart failure, hyperthyroidism, hypersensitivity") sit under pharmacokinetics; `interactions` lists only MAOIs, and `monitoring` says only "Heart history before starting". Easy to miss on the page.
2. cyclobenzaprine, special.pediatric: "Tablets not established under 15" while indications.approved gives no age.
3. lidocaine, notes: "Avoid over-the-counter skin pain products with more than 4% lidocaine" next to a prescription "5% patch". Correct if the warning is over-the-counter only, but a reader could confuse them.
4. lidocaine, profile: psych "L" and cardiac "L" although effects.serious lists "hallucinations, psychosis" and summary says "Too much lidocaine can cause confusion, psychosis and seizures". May be intended for patch use.
5. lidocaine, interactions: "Propranolol and other beta-blockers raise levels"; the figures given are for propranolol only.
6. dextromethorphan, interactions: "within 2 weeks of stopping one"; summary says "within 14 days of an MAOI". Consistent, but neither gives the gap for starting an MAOI after dextromethorphan (dextromethorphan-quinidine states 14 days in either direction; cyclobenzaprine only after stopping).
7. dextromethorphan, profile: psych "L" although summary says "misuse that can look like psychosis" (abuse "M").
8. dextromethorphan-quinidine, interactions: no line for dextromethorphan-containing cough products taken at the same time (the dextromethorphan entry's "Check the label of every cold product" is not echoed here). A real safety gap to check against the label.
9. dextromethorphan-quinidine, interactions: "Strong CYP2D6 inhibition raises levels of drugs cleared by this enzyme" does not say plainly that this drug causes it.
10. nabiximols, profile: cardiac "L" although effects.serious says "avoid in serious heart disease"; abuse "L" for a THC product (monitoring asks for misuse watch). Also "serious heart disease" is not in the contraindication line.
11. riluzole, special.renal: empty string.
12. riluzole, monitoring/dose: no action stated for a low neutrophil count (only "check the neutrophil count").

## (d) Mnemonics: suggested topic and one-sentence fact
- om-mn-1 "Mind The Heart" (boxed): Cyclobenzaprine is contraindicated with MAOIs and several heart conditions, and behaves like a tricyclic.
- om-mn-2 "Cough Syrup Matters" (interactions): Dextromethorphan must not be taken with an MAOI, can add to serotonin syndrome, and its misuse can look like psychosis.
- om-mn-3 "Heart, Drugs, Salts" (monitoring): Before dextromethorphan-quinidine, check the heart, the full drug list, and potassium and magnesium.
- om-mn-4 "Patch Half Day" (use): A lidocaine patch is worn for at most 12 hours in any 24, with no more than 3 patches.
- om-mn-5 "Liver, Lungs, Count, Pancreas" (sidefx): Riluzole can injure the liver, lungs and pancreas and can cause severe neutropenia.
- om-mn-6 "Minds, Babies, Wheels" (special): Nabiximols is ruled out by a history of psychosis and needs contraception and driving advice.
