# Writer A: cognitive enhancers, points a to g and k

34 patches in A.json (donepezil 10, galantamine 7, rivastigmine 4, memantine 5, memantine-donepezil 8). Dry run: all fit.

## What the sources said
- (a) US Aricept label, revised 12/2021 (no newer revision found): no QT section in 5. 6.2 lists QTc prolongation, torsade de pointes, rhabdomyolysis, NMS, heart block. Read on the DailyMed fdaDrugXsl page and the FDA label service, same setid. Risk groups and ECG advice come from the UK SmPC, HSA and Health Canada. Health Canada's page asks for no ECG. No MHRA Drug Safety Update on this was found. The combination entry's wording agrees (the Namzaric 3/2026 label does not list QTc or rhabdomyolysis); only interaction items were added there.
- (b) Antidote doses in the current entries: only donepezil (removed). memantine-donepezil named atropine without a dose (rewritten).
- (c) US donepezil section 7 names no beta-blockers. US galantamine 5.3 says all patients are at risk for conduction effects, names no heart-slowing drugs; beta-blockers appear nowhere. UK donepezil 4.5: beta-blockers (no digoxin, calcium blocker or amiodarone conduction line; amiodarone is under QT drugs). UK galantamine 4.5: digoxin, beta-blockers, some calcium blockers, amiodarone. Galantamine and rivastigmine labels do name concurrent NSAIDs under GI bleeding.
- (e) The memantine "Hypersensitivity is a contraindication" item is replaced with post-marketing serious effects, so nothing needs deleting by hand. New "**Contraindicated:**" items sit at the end of `interactions`; move to the top if wanted. In memantine-donepezil the existing contraindication item is now followed by the two new items.
- (f) Labels give nothing below CrCl 5 or on dialysis. UK Ebixa SmPC (dated 1/2021) differs from the US: moderate impairment (CrCl 30 to 49) is 10 mg a day, up to 20 mg if tolerated. This is in the memantine patch; reviewer to decide whether to keep it.
- (g) liver L: each component has post-marketing hepatitis, and both single entries are L.
- (k) US Exelon 12.1 does not mention butyrylcholinesterase. Source used: PMC5402908. It calls the drug "pseudo-irreversible" and "slowly reversible" but gives no formal definition; carbamylation is therefore not mentioned.

## Not done / not verified
- EMA Exelon product information: fetch failed, not retried.
- MHRA donepezil QT communication: none found.
- Adlarity (patch) label not reopened.

## Other things that look wrong (not patched)
1. rivastigmine has no QT line, but the Exelon patch 6.2 lists QTc prolongation and torsades de pointes (EX page, offset 100000); Health Canada also supports a link. Suggested effects.serious item: "Post-marketing (patch): **QTc prolongation and torsade de pointes**; take care with other QT risks, and do an ECG after fainting".
2. galantamine has no QT item in effects.serious (only in the new interaction and overdose lines). UK SmPC 4.4: QTc prolongation reported at therapeutic doses. Worth one item.
3. Meta text to remove by hand or patch: donepezil note ("Current DailyMed revision not verified"), memantine note ("Current Namenda brand label not located on DailyMed"), forms of galantamine and memantine ("strength not verified"), rivastigmine forms ("current US availability not verified").
4. The galantamine tablets page now shows "Revised: 6/2026" in places (highlights 7/2025); the source label text could be updated.
5. rivastigmine monitoring has no ECG advice.
