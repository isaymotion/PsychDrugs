# Anxiolytics and sedatives lesson: notes for the second-agent check

## (a) Points I was unsure of
- Lesson mnemonics need `extra` lines in tools/mnemonics/extra.json: build_mnemonics.js stops with an error without them. Not added (outside this task). Suggested topics: ax-mn-1 boxed, ax-mn-2 interactions, ax-mn-3 use, ax-mn-4 special, ax-mn-5 sidefx, ax-mn-6 emergency; each also needs a one-line fact.
- Must-know choice: there is no separate point for the hypnotics' complex sleep behaviours and next-day impairment (a monitoring track covers them; a hypnotics lesson is planned). ECT/methohexital and pregnancy are also outside the ten.
- Alcohol withdrawal: the lesson lists only the four entries with that labelled use. Lorazepam's entry has none, so it is not named there.
- Special columns: headings are my judgement. Pregnancy has "Effects on the newborn are the stated concern" (late-pregnancy use; no "benefit outweighs risk" line). Lorazepam, chlordiazepoxide and meprobamate are under "Harm, or avoid in a stated period". Buspirone ("only if clearly needed") is with the benefit/risk lines.
- Under 18: "Labelled use or dose for some ages" mixes labelled indications with label dosing (pentobarbital, phenobarbital tablets, which are unapproved). Phenobarbital's approved use is neonatal seizures only (Sezaby).
- Receptor rows: all have dim null. No meprobamate row (the entry names no receptor).
- Interaction "Lorazepam + clozapine or haloperidol" has dir 'risk' and mentions that the ACEP option pairs haloperidol with lorazepam.
- No question or case uses propranolol's overdose rating, on purpose (see b).

## (b) Possible errors or gaps in the drug entries (not changed)
- Beta-blocker overdose ratings look inconsistent: propranolol is rated L, atenolol, metoprolol and nadolol H, pindolol M. Propranolol's entry has no overdose text at all. Please check against sources before release.
- clonazepam interactions: lamotrigine and phenobarbital are listed with "enzyme inducers (... lower clonazepam levels by about 38%)". The lesson repeats the list as written.
- lorazepam: no alcohol withdrawal use (approved or other) in the entry.
- No benzodiazepine entry other than diazepam/flumazenil gives overdose management; alprazolam and others give none. The lesson teaches none.
- Catatonia is stated only in the lorazepam entry.
- diazepam: the withdrawal text does not name seizures.
- propranolol: the abrupt-stop warning is not in `boxed` (metoprolol neither, with a note that older labels boxed it). Consistent with their text, noted only.
- midazolam: `indications` has no status epilepticus or catatonia; nothing to teach there.

## (c) What the model's shape could not express
- The boxed card has one shared line; the midazolam, methohexital and Sezaby boxes are listed as exceptions. "none" is computed from empty `boxed` arrays (7 drugs), although propranolol, metoprolol and pindolol still carry a do-not-stop-abruptly warning.
- The phenobarbital box belongs to one product (Sezaby); the card cannot attach a box to a product.
- A "speed of onset" comparison reads as "rated highest for speed of onset".
