# Check of "Mood stabilizers" lesson

Verdict: no wrong keyed answer, no false drug level and no boxed-list error found. Not ready to ship as is: there are large omissions (labelled bipolar uses, mood evidence for oxcarbazepine, valproate contraindications) and a few wordings a tired resident could misread. Fix those first.

Format: id | type | text | problem | replacement

## Wording and safety
interactions.pairs[7] (hormonal contraceptives) | OVERSTATED | "The contraceptive is **weakened**. Non-hormonal cover is advised with oxcarbazepine and eslicarbazepine." | Can be read as meaning carbamazepine needs no backup. Carbamazepine entry: "hormonal contraceptives and DOACs become less effective". (Outside knowledge: carbamazepine users need non-hormonal or other reliable cover.) | "All three **weaken** hormonal contraceptives, including carbamazepine, so do not rely on them alone. The oxcarbazepine and eslicarbazepine entries advise non-hormonal contraception."
mustKnow ms-mk-06 | OVERSTATED | "It is for {{maintenance}}, not for acute mood episodes." | This is the US label position, stated as absolute. The same entry: "CANMAT/ISBD 2018 guideline lists lamotrigine as first-line for bipolar I depression and for maintenance". | "Its US label is for {{maintenance}}, not acute mood episodes; CANMAT/ISBD also lists it first-line for bipolar I depression."
mustKnow ms-mk-05 | WEAK | "For migraine it is {{contraindicated}} in pregnancy and without effective contraception." | "without effective contraception" has no subject. Entry: "in pregnancy or in women of childbearing potential not using effective contraception". | "For migraine it is {{contraindicated}} in pregnancy, and in women who could become pregnant and are not using effective contraception."
mustKnow ms-mk-07 | WEAK | "Test {{HLA-B*1502}} before starting in at-risk ancestry; the label names parts of the {{Philippines}}. It is boxed for {{aplastic anaemia and agranulocytosis}}, so get a blood count first." | Never says what the test prevents, that SJS/TEN is also boxed, or what to do if positive. Entry boxed: "Screen patients of at-risk ancestry before starting; do not use if positive unless the benefit clearly outweighs the risk." | "Boxed for {{serious skin reactions (SJS/TEN)}}: test {{HLA-B*1502}} before starting in at-risk ancestry (the label names parts of the {{Philippines}}) and do not use if positive unless benefit clearly outweighs risk. Also boxed for {{aplastic anaemia and agranulocytosis}}, so get a blood count first." Keep the rest.
mustKnow ms-mk-02 (also ms-q-16) | WEAK (outside knowledge) | "It can occur at a {{normal level}}, so take symptoms seriously." | No recognition features and no first action anywhere in the lesson (coarse tremor, vomiting, diarrhoea, ataxia, slurred speech, confusion; withhold lithium, urgent level and renal function). The lithium entry does not contain these, so the drug entry needs them before the lesson can. | If only this lesson changes: "It can occur at a {{normal level}}, so take symptoms seriously and get urgent medical review." After the entry is updated, add the signs.
monitoring.tracks.valproate step "Periodically" | WEAK | "Blood count and coagulation" | Liver tests appear only "First 6 months", which suggests they stop. Entry: "Liver function tests before starting and frequently, especially in the first 6 months". | "Blood count, coagulation and liver tests"
monitoring.tracks.valproate step "Levels, as needed" | OVERSTATED | "Low platelets become much more likely at troughs of 110 or more in women, 135 or more in men" | Entry: "Thrombocytopenia risk rises significantly at trough levels of 110 mcg/mL or more in women and 135 mcg/mL or more in men." Significantly is not "much". | "The risk of low platelets rises significantly at troughs of 110 mcg/mL or more in women, 135 or more in men"
monitoring.tracks.lithium.note | WEAK | "or a last level of 0.8 or above" | No unit, and the lesson mixes mEq/L and mmol/L. | "or a last level of 0.8 mmol/L or above"
monitoring.tracks.pregnancy step 2 | OMISSION | "Carbamazepine, oxcarbazepine, eslicarbazepine, phenytoin" / "Hormonal contraception may be **weakened**" | Topiramate is missing, though the lesson's own tag includes it. Entry: "breakthrough bleeding or failure possible (more likely above 200 mg/day)". | when: "Carbamazepine, oxcarbazepine, eslicarbazepine, phenytoin, topiramate (more likely above 200 mg/day)"; add topiramate to the track's from.
interactions.pairs[10] carbamazepine + MAOI | STYLE | dir "risk" (shows "Added risk") | The app has dir "no" ("Do not combine"). Entry: "Contraindicated: ... MAOIs (or within 14 days)". | dir: "no"
interactions.pairs[13] gabapentinoids | WEAK (outside knowledge) | "**Respiratory depression**, sometimes fatal with gabapentin." | Implies pregabalin is not fatal. Gabapentin entry says "sometimes fatal"; pregabalin entry says only "respiratory depression". Both can be fatal. | "**Respiratory depression**, which can be fatal."
interactions.pairs[8] aripiprazole; ms-int-4 stem | STYLE | "The entry says the **aripiprazole dose should be doubled**" / "Which antipsychotic dose does the carbamazepine entry say to double?" | Refers to the app's data, not to clinical fact. | "**Double the aripiprazole dose** when carbamazepine is added; clozapine levels may fall." / "Carbamazepine is added. Which antipsychotic's dose should be doubled?"
receptors "Alpha-2-delta calcium channel subunit" | WEAK | effect "Gabapentinoid action: neuropathic pain and seizures" | The app shows it under "What is blocked" and drills "Blocking which target explains gabapentinoid action...?". Entry says "binds", and the wording gives the answer away and overlaps with the sodium-channel row ("used against seizures"). | effect "Relief of postherpetic neuralgia"; note "Gabapentin and pregabalin bind it (they do not block a transmitter receptor)."
receptors "Voltage-gated sodium channels" | WEAK | "Calmer firing; used against seizures" | In the drill, alpha-2-delta and GAT-1 are also targets of seizure drugs, so more than one option is defensible; "Calmer firing" is not in any entry. Lamotrigine entry: "stabilising neuronal membranes and reducing glutamate release". | "Steadier neuronal membranes and less glutamate release"
receptors "L-type calcium channels" | UNSUPPORTED (true by outside knowledge) | "Verapamil, amlodipine, nimodipine and isradipine." | Only the isradipine and nimodipine entries say L-type. Verapamil: "Calcium channel blocker"; amlodipine: "Dihydropyridine calcium channel blocker". | Keep if the PMC source is accepted; otherwise "Nimodipine and isradipine are named L-type; verapamil and amlodipine are calcium channel blockers."
familyRule; tags[4] | WEAK | "The **calcium channel blockers** are heart drugs without proven mood effects." / "Heart and blood pressure drugs" | Nimodipine is neither: entry "Calcium channel blocker for subarachnoid haemorrhage". | "The **calcium channel blockers** are cardiovascular drugs without proven mood effects." / tag "Cardiovascular drugs"
special.cols.older.shared | WEAK | "Check kidney function and watch for sedation and falls. The rows show what each entry says about dose." | "falls" is general knowledge with no source drug; several rows are not about dose (carbamazepine, pregabalin, tiagabine). | "Check kidney function and watch for sedation and falls. The rows show what each entry says about older adults."
special.cols.liver phenytoin | OMISSION | "Toxicity may appear early; monitor unbound levels" | Entry: "Never restart after phenytoin liver injury." | "Toxicity may appear early; monitor unbound levels. Never restart after phenytoin liver injury"

## Questions and cases
ms-case-02 | WEAK | "A 35-year-old woman once had a severe drug rash." | Keyed answer is valproate, for a woman who could become pregnant; a resident may remember "rash history, woman, give valproate". | "A 35-year-old man once had a severe drug rash. Looking only at serious rash, which of these four is rated lowest?"
ms-case-08 | WEAK | option "Nimodipine"; why "**Nimodipine** is rated none or minimal for sedation. It is not a proven mood stabiliser." | Offers a subarachnoid haemorrhage drug as the choice for a psychiatric patient. | Replace option 0 with Lamotrigine (drug lamotrigine, rated L; others M); why "**Lamotrigine** is rated low for sedation."; from: lamotrigine, gabapentin, valproate, topiramate.
ms-q-04 | WEAK | "His lithium is cleared by the liver" | Not an answer to "What is expected?", so it is discarded at once. | "His lithium level falls then rises"; whyNot "NSAIDs raise the level."
ms-q-06 | WEAK | why "NICE gives a lower target of 0.6 to 0.8 mmol/L. Local practice decides." | Does not say why the key is right. | "Current labels give 0.8 to 1.0 mEq/L for maintenance. NICE gives a lower target of 0.6 to 0.8 mmol/L; local practice decides."
ms-q-07 | WEAK | "Toxicity is ruled out" / "The level must be wrong" / "Symptoms can be ignored" / "Toxicity is still possible" | Key is obvious; distractors are not credible. "What do the sources say?" is not a clinical stem. | Stem "...her level is within the usual range. What is the best interpretation?" Options: "Toxicity is excluded by the level" / "Recheck only at the next routine visit" / "Raise the dose, as the level allows" / "Toxicity is still possible: assess now". whyNot: "Toxicity can occur at a normal level." / "Symptoms need attention now." / "A dose rise could worsen toxicity." / ""
ms-q-08 | WEAK | option "A diuretic of the usual kind"; whyNot "The lithium entry lists diuretics as raising levels." | Meaningless phrase; acetazolamide (the key) is itself a diuretic, so name the class. | "A thiazide diuretic"; whyNot "Thiazide and most other diuretics raise lithium levels."
ms-q-09 | WEAK | why "Kidney function, sodium, thyroid and calcium are all followed." | Does not explain the key. | "Lithium can cause nephrogenic diabetes insipidus, which shows as polyuria and thirst. Check kidney function and sodium."
ms-q-11 | WEAK | option "25 mg every other day" | Only option that is not "every day", so it stands out. | Change option 1 to "50 mg every other day"; whyNot "No group in the table starts with this."
ms-q-14 | WEAK | stem "Which of these can cause new seizures in people without epilepsy?"; whyNot "Its entry warns of seizures on abrupt withdrawal." | Gabapentin withdrawal seizures (in its entry: "Withdrawal after abrupt stop, including seizures") make gabapentin arguable, as many users have no epilepsy. | "Which of these carries a warning for new seizures in people without epilepsy while they are taking it?" whyNot: "Gabapentin: seizures are a withdrawal risk." / "Zonisamide: seizures are a risk if stopped suddenly." / "" / "Levetiracetam: it can worsen existing seizures."
ms-q-15 | STYLE | whyNot "No such finding is in the entry." (twice) | Teaches nothing. | "Pooled small trials were no better than placebo."
ms-q-16 | WEAK | why "Recognise it early and follow your hospital protocol."; whyNot "The entry does not name it." | Neither explains anything. | why "There is no antidote; haemodialysis is preferred for severe toxicity. Follow your hospital protocol." whyNot (outside knowledge) "Activated charcoal does not bind lithium."
ms-mon-3; ms-q-05 whyNot[0] | STYLE | "Which test does the entry name for this?" / "The entry does not ask for this." | Data-facing wording. | "Which test should be checked?" / "Not the test needed before carbamazepine."
mnemonics ms-mn-2 | STYLE | "Lithium: what to keep checking besides the level" | Reads as the whole list; sodium, pregnancy and weight are also monitored. | "Lithium: three organ checks besides the level"

## Spelling
all "estrogen" (tracks.lamotrigine step 3, pairs[5].b, ms-q-12, ms-int-3) | STYLE | "estrogen-containing" | British spelling required. | "oestrogen-containing"
(No em dash, no textbook name, and all ids start with ms-.)

## Omissions (in the entries, missing from the lesson), in order
new ms-mk (bipolar labels) | OMISSION | none | The lesson never says which drugs are labelled for mania or maintenance. Lithium: "bipolar I disorder ... acute manic or mixed episodes and maintenance, age 7 and over"; valproate: mania, "efficacy shown only in 3-week trials"; carbamazepine: "Equetro ... acute manic or mixed episodes"; "No bipolar indication" on Tegretol. | "US bipolar I labels: {{lithium}}, mania and maintenance from age 7; {{valproate}}, mania (3-week trials only); carbamazepine, only the {{Equetro}} capsule, for manic or mixed episodes in adults; {{lamotrigine}}, maintenance in adults."
new ms-mk (oxcarbazepine) | OMISSION | none | Oxcarbazepine sits with the anticonvulsant mood stabilisers and is never said to lack evidence. Entry: "Bipolar mania: not supported"; summary "Evidence for bipolar mania is inadequate." | "{{Oxcarbazepine}} has no psychiatric label and its evidence in bipolar mania is {{inadequate}}."
ms-mk-05 | OMISSION | none | Valproate contraindications: "hepatic disease ... known POLG mitochondrial disorders (and suspected ones in children under 2); urea cycle disorders". | Append "Contraindicated in {{liver disease}}, known POLG mitochondrial disorders (or suspected under age 2) and {{urea cycle disorders}}."
new ms-mk (guideline) | OMISSION | none | CANMAT/ISBD first-line: lithium (bipolar I depression and maintenance), lamotrigine (bipolar I depression and maintenance), divalproex (acute mania and maintenance). Abstract-level source in the entries. | "CANMAT/ISBD 2018 first-line: lithium for bipolar depression and maintenance; lamotrigine for bipolar I depression and maintenance; divalproex for acute mania and maintenance."
ms-mk-04 or tracks.lithium | OMISSION | none | "Brugada syndrome: avoid if present or suspected". | "Avoid lithium if Brugada syndrome is present or suspected."
tracks.pregnancy step "Lithium in pregnancy" | OMISSION | "Monitor levels. Consider **fetal echocardiography**..." | "Decrease or stop 2 to 3 days before delivery"; "Breastfeeding is not recommended." | Append "Decrease or stop 2 to 3 days before delivery; breastfeeding is not recommended."
interactions.pairs (new) | OMISSION | none | Verapamil: "Beta-blockers: added bradycardia, heart block"; contraindicated with severe LV dysfunction and second or third degree AV block without pacemaker. | a "Verapamil", b "beta-blockers", "Added **bradycardia and heart block**.", dir risk.
interactions.pairs (new) | OMISSION | none | Cannabidiol: "Valproate: more liver enzyme rises"; "Clobazam: ... rises about 3-fold". | a "Cannabidiol", b "valproate or clobazam", "More **liver enzyme rises** with valproate; clobazam's active metabolite rises about **3-fold**.", dir risk.
ms-mk-08 or tracks.cbz | OMISSION | none | Oxcarbazepine: "25 to 30% cross-hypersensitivity with carbamazepine"; eslicarbazepine: "Do not combine with oxcarbazepine." | "Oxcarbazepine has {{25 to 30%}} cross-hypersensitivity with carbamazepine; do not combine it with eslicarbazepine."
ms-mk-09 or new | OMISSION | none | Phenytoin saturable kinetics: "small dose increases can raise levels out of proportion"; "nystagmus near 20, ataxia near 30, slurred speech and lethargy above 40 mcg/mL". | "Phenytoin kinetics are {{saturable}}: small dose rises can raise levels sharply. Toxicity guide: nystagmus near 20, ataxia near 30, lethargy above 40 mcg/mL."

## Items checked
| Part | Checked | No problem |
|---|---|---|
| boxed (shared, 6 exceptions, none list) | 8 | 8 |
| mustKnow | 10 | 6 |
| tags | 5 | 4 |
| familyRule | 1 | 0 |
| receptor rows | 5 | 2 |
| test questions | 23 | 14 |
| monitoring steps (32) and notes (4) | 36 | 32 |
| monitoring questions | 6 | 5 |
| interaction pairs | 14 | 10 |
| interaction questions | 6 | 5 |
| cases | 8 | 6 |
| mnemonics | 6 | 5 |
| special rows (18 in each of 5 columns, all present) | 90 | 89 |
| special shared lines | 3 | 2 |

(Spelling-only findings are not deducted. Profile levels for every comparison question and case match the entries. Boxed and no-box lists equal the entries' arrays; suicidality is listed for all 13 anticonvulsants. Empty whyNot lines on monitoring and interaction questions match the other lessons.)

## Verdicts on lesson-notes.md
(a)
- "Human registry or cohort figures given" heading: placement accepted; rename to "Human registry or cohort data", since levetiracetam and gabapentin give no figures.
- Lithium under "Fetal harm reported in people": agree; the "probably small" hedge is kept.
- Liver column (carbamazepine, tiagabine under lower dose; pregabalin under no guidance): agree.
- Carbamazepine + MAOI dir: change to "no" (the app supports it).
- Must-know 9 "US-labelled psychiatric use": correct against all nine approved-indication lists. Pregabalin's UK anxiety licence is outside the "US" claim.
- CANMAT not taught: add it (see omissions).
(b)
- No early lithium toxicity signs in the entry: confirmed; a real gap to fix in the entry.
- Topiramate, gabapentin, pregabalin without mood statements: confirmed; the lesson rightly makes no negative claim.
- Oxcarbazepine "Inducers" list includes valproate and verapamil: confirmed entry wording flaw; the lesson does not repeat it.
- Pregabalin hepatic line: confirmed; lesson handling is right.
- Cannabidiol rash N: not used by any question or case, so no lesson effect.
(c)
- "Shared by most:" carrying the suicidality line: acceptable; true (13 of 18) and it says it is not boxed.
- Leaving out SV2A, GSK-3/inositol and valproate GABA rows: agree. Alpha-2-delta has the same "blocked" problem as SV2A (see above).
- Receptor rows with dim null: agree.
- --live / --force --keep: a build matter, not checked.
