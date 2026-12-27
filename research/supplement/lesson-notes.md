# Supplement lesson: notes (builder: tools/learn/pass3_supplement.js)

Result: ok 12 drugs, 47 questions. 10 must-know; 23 test questions (5 pre, 10 post, 8 retest); monitoring 8 tracks and 6 questions; interactions 24 pairs and 6 questions; special 6 columns; 12 cases; 6 mnemonics; 6 receptor rows. Status draft.

## (a) Points I was unsure of
- Monitoring has 8 tracks (task said about 6 or 7); huperzine and folate/NAC were kept apart.
- sp-mk-05 adds "get urgent medical review" for jaundice. The kava entry says stop at once and do not restart; the review wording is mine.
- sp-mk-06 says to tell the surgeon or anaesthetist "about these". The entries state this for ginkgo (stop), kava, NAC, St. John's wort and huperzine A, not for omega-3 (which says "surgery plans") or ginseng.
- Receptor rows: none for L-methylfolate and SAMe (cofactor and methyl donor, no target or enzyme), and none for ginseng, kava, valerian and omega-3 (mechanism not established). Ginkgo (platelet aggregation), NAC (glutamate) and St. John's wort (pregnane X receptor, enzyme induction) have rows; drop them if only drug targets are wanted.
- The medical food group (mf) holds only one true medical food (L-methylfolate); the lesson calls it "Medical food group" and says NAC and omega-3 also come as prescription products.
- check_release, live flag, --force and --keep were not exercised beyond a plain run.

## (b) Judgement calls in the special columns
- Kidney: all are too few data; kratom has its own row (kidney injury reported).
- Liver: kava (do not use) and kratom (avoid) in one row. Omega-3 (monitor ALT/AST) and NAC (longer half-life) are under "monitoring or slower clearance". SAMe ("studied in liver disease; no psychiatric dosing data") and the rare-injury reports stay under too few data.
- Older adults: kava under "avoid in one condition" (Parkinson disease). L-methylfolate is under checks (check B12) although it also says no adequate data. Omega-3 under no overall difference (prescription products only). SAMe under too few data with its case noted.
- Under 18: omega-3 and NAC under "little or conflicting benefit data". Valerian's "under 12" is under not recommended, with a note that this approves nothing above 12.
- Pregnancy: huperzine A under avoid ("avoid unsupervised use"). NAC and omega-3 under caution or only if needed.
- Breastfeeding: omega-3 has its own row (normal in milk; higher doses little studied). NAC under too few data despite the 30-hour line.
- Cases: 12 possible and used (two-level gaps). Three rest on "lowest" ratings (cases 6, 9, 11); see (c) item 1.

## (c) Possible errors, gaps or contradictions in the ENTRIES (not changed)
1. Several profiles rate a risk N ("none or minimal") where the text says there are no data. Examples: hydroxytryptophan liver and bleed N, "Seizures, bleeding, liver injury: no adequate data"; s-adenosylmethionine liver and bleed N, "Bleeding, liver injury, seizures, driving, CYP interactions: no adequate data"; l-methylfolate serotonin, liver, bleed N, "Serotonin syndrome, bleeding, liver injury, driving: no adequate data"; huperzine-a serotonin and bleed N; ginkgo serotonin and liver N; kava serotonin and bleed N; valerian serotonin and bleed N. The grid and cases can read as "safe". ginseng serotonin L also sits on "no adequate data".
2. valerian, dose: range "400-600 mg up to 3 times daily" but max "4 single doses a day (EU monograph)". The fourth dose is not explained.
3. valerian, dose.notes: "NCCIH: 300-600 mg a day appears safe in adults for up to 6 weeks", while the range allows up to 1,800 mg a day (more with 4 doses). Both may be correct for different sources, but the entry does not say so.
4. n-acetylcysteine, dose.range: gives OCD, skin picking, schizophrenia and cannabis trial doses but no trichotillomania dose, although summary says "best evidence in adult trichotillomania".
5. huperzine-a: succinylcholine is only in monitoring ("cholinesterase inhibitors add to succinylcholine"), not in interactions.

## (d) Mnemonic topics and facts
1. Pills Go Weak: interactions. St. John's wort induces CYP3A4 and P-glycoprotein, so many other drugs fall.
2. Serotonin From Shelves: emergency. St. John's wort, 5-HTP and SAMe can add to serotonergic drugs and cause serotonin syndrome.
3. Do Stop, Look, Breathe: emergency. Kratom can depress breathing; naloxone is given, though reversal may be partial.
4. Fish Affect Blood: sidefx. Omega-3 raises the risk of atrial fibrillation and bleeding.
5. Check Memory Pills: interactions. Huperzine A is a cholinesterase inhibitor and is not added to donepezil, rivastigmine or galantamine.
6. Bottle, Medicines, Reason: use. Supplement content varies, so record the brand and ask why it is taken.
