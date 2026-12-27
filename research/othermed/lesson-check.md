# Independent check: lesson "Other medicines met in psychiatry" (draft in /tmp/om/app/data/learn.js)

No wrong answer key, wrong dose number or second right answer was found. Emergency lines carry no treatment doses.
Format: item | class | what (entry field quoted) | proposed exact wording.

## Findings

### Boxed card, must-know, tags, family rule, receptors
om-mk-09 | GAP | The card says "look for interstitial lung disease" and "check for pancreatitis" with no stop. Entry monitoring: "stop at once if it develops", "stop if suspected", "**Stop** for signs of liver dysfunction". | "Liver tests before, {{monthly}} for 3 months, then periodically; do not use if transaminases are above {{5 times}} the upper limit; stop for signs of liver dysfunction. Fever: check {{neutrophils}}. New cough or breathlessness: look for {{interstitial lung disease}} and stop at once if it develops. Abdominal pain: check for {{pancreatitis}}; stop if suspected. {{Fluvoxamine}} may raise levels; smokers clear it faster."
om-mk-10 | GAP | Suicidal thoughts are missing from the nabiximols card. Entry effects.serious: "Suicidal thoughts (a causal link could not be ruled out)"; monitoring: "Mood, psychotic symptoms and suicidality". | Add after the stop sentence: "Watch mood and suicidal thoughts."
om-mk-10 | OVERSTATED | "severe personality or other significant psychiatric disorder" drops the entry's exception "(other than depression due to the underlying illness)". The wording is also broken. | "Contraindicated with a personal or family history of {{psychosis}}, severe personality disorder or other significant psychiatric disorder (other than depression due to the underlying illness), and in {{breastfeeding}}."
om-mk-08 | GAP | Methaemoglobinaemia is not on the card. Entry effects.serious: "**Methaemoglobinaemia** (blue or grey skin)". | Add: "Blue or grey skin: think of methaemoglobinaemia, call for senior help."
om-mk-08 | STYLE | "above {{4%}}" does not say 4% of what, and sits beside a 5% patch. Entry notes: "over-the-counter skin pain products with more than 4% lidocaine". | "FDA: avoid over-the-counter skin pain products with more than {{4%}} lidocaine (this warning is not about the labelled 5% patch)."
om-mk-06 | GAP | "Contraindicated: MAOIs" omits the gap. Entry: "**Contraindicated: MAOIs** (and within 14 days of one)". | "Contraindicated: MAOIs, and within 14 days of one; ..."
om-mk-06 | STYLE | "past reactions to them" is looser than the entry ("a past low platelet count, hepatitis, bone marrow depression or lupus-like reaction to any of them"). "QT-prolonging CYP2D6 drugs" is unclear. | "quinidine, quinine or mefloquine, or a past low platelet count, hepatitis, bone marrow depression or lupus-like reaction to any of them; {{thioridazine}}, {{pimozide}} and other drugs that prolong QT and are cleared by CYP2D6"
om-mk-05 | ERROR | Source list is wrong: "turned into dextrorphan by CYP2D6" comes only from dextromethorphan `mechanism`, but `drugs` and `sources` name only dextromethorphan-quinidine. The fact itself is right. | drugs: ["dextromethorphan","dextromethorphan-quinidine"], with the dextromethorphan source added.
om-mk-05 | GAP | "no more than 40 mg a day" and "35 mg" drop the start advice. Entry: "Start much lower", "Consider a lower start". | "**Desipramine** rose about {{8-fold}} (higher-dose combination): start much lower, no more than 40 mg a day. **Paroxetine** rose about {{1.7 to 2.3-fold}}: consider a lower start, no more than 35 mg a day."
om-mk-05 | STYLE | "Aripiprazole: half the usual dose" reads as the app's own instruction. Entry: "its label advises **half the usual dose**". | "**Aripiprazole**: its label advises {{half}} the usual dose (no halving when it is an add-on for major depression)."
om-mk-04 | GAP | The urine screen line drops "confirm" (entry: "can cause a **false-positive phencyclidine (PCP)** result; confirm"). "pseudoephedrine (blood pressure)" does not say raised. | "pseudoephedrine (raised blood pressure). A urine drug screen can be {{falsely positive}} for PCP, so confirm it."
om-mk-07 | GAP | Auvelity is given one use only, so a reader could think it is its only one. The app's own dextromethorphan-bupropion page also lists major depression (read only to judge wording; not one of the six entries). | "**With bupropion** (Auvelity, which has its own page): FDA approved for agitation in {{Alzheimer}} dementia, among the uses on that page; dextromethorphan-quinidine is {{not approved}} for that." If the drafter may cite that page, name major depression instead.
om-mk-07 | STYLE | "Do not treat one as another" is supported but vague (see drafter point 3). | "Check which product it is: each has its own use, dose and cautions."
om-mk-01 | OVERSTATED | "Lidocaine: too much causes ..." Entry summary: "Too much lidocaine **can** cause confusion, psychosis and seizures". | "**Lidocaine**: too much can cause confusion, psychosis and {{seizures}}."
om-mk-01 | STYLE | "blocks CYP2D6, changing other drugs" is unclear. | "its quinidine blocks {{CYP2D6}}, so some other drugs rise or work less well."
familyRule | STYLE | "lidocaine (too much reaches the brain)" is garbled and can read as if the drug always reaches the brain too much. Entry effects: "**CNS toxicity** (high levels)". | "lidocaine (at high levels it can cause confusion, psychosis and seizures)"
all emergency lines | STYLE | "follow the hospital protocol or poison centre" is not a grammatical instruction. | "call for senior help and follow the hospital protocol or poison centre advice"

### Test questions
om-q-06 | OVERSTATED | why: "The pilot trials in OCD and bipolar depression were negative on the main outcome." Only the OCD pilot is said to be "**negative on its main outcome**"; the bipolar pilot "was negative". | "The OCD pilot was negative on its main outcome, and a small bipolar depression pilot was negative."
om-q-13 | OVERSTATED | Keyed option "OTC creams above 4%" narrows the warning to creams and drops lidocaine. Entry: "over-the-counter skin pain products with more than 4% lidocaine". | Options: "Cutting a patch down", "OTC lidocaine over 4%", "Using three patches", "Patches in old age".
om-q-13 | STYLE | The comma in why "Also do not apply them heavily, over large or broken skin" muddles it. | "Also do not apply them heavily over large or broken skin, and do not wrap the area."
om-q-05 | ERROR | `from` is wrong: whyNot "6 to 8 hours is the gap between dextromethorphan 15 mg capsules" needs the dextromethorphan entry. The text is true. | from: ["lidocaine","dextromethorphan"]
om-q-07 | ERROR | `from` is wrong: whyNot for "7 days" is a dextromethorphan-quinidine fact. The text is true. | from: ["cyclobenzaprine","nabiximols","dextromethorphan-quinidine"]
om-q-10 | STYLE | "what is the most desipramine a day in the entry?" is unclear. | "With dextromethorphan–quinidine, what daily maximum does the entry give for desipramine?"
om-q-09 | STYLE | "gives these listed signs" is awkward. | "Misuse of which drug is listed with these signs?"
om-q-15 | GAP | why ends "follow the hospital protocol", without the poison centre; nothing says the spray is not sold in the US. | stem: "A patient abroad on nabiximols (not sold in the US) develops paranoia and delusions. What does the entry say to do?" why end: "Call for senior help and follow the hospital protocol or poison centre advice."
om-q-17 | STYLE | whyNot "Several states ban sales to under-18s." does not say which country or that it is not the use limit. | "That is a sales ban in several US states, not the labelled use limit."
om-q-20 | STYLE | whyNot "The note on it says it does not remove quinidine." has no clear "it". | "The dextromethorphan–quinidine overdose note says dialysis does not remove quinidine."
om-q-22 | STYLE | The stem does not show that the product is not sold in the US (minor; the card and tag say it). | "At the 4-week review of nabiximols (not sold in the US), ..."

### Monitoring tracks
monitoring cyclo / Overdose | GAP | "Call for senior help and a poison centre" omits the hospital protocol; "(and before any physostigmine)" is hard to parse. | "Call for senior help and follow the hospital protocol; call a poison centre, and do so before any physostigmine."
monitoring cyclo / Liver | GAP | "Rules differ ... read the drug page" gives no rule. Entry hepatic: ER "not recommended at any degree"; tablets and Tonmya "not recommended if moderate or severe". | "ER capsule: not with any liver impairment. Tablets and Tonmya: not if moderate or severe; lower dose if mild (details on the drug page)"
monitoring cyclo / Before starting | GAP | Older adults are absent from the track. Entry: "**Beers Criteria: generally avoid.**" | Add step Age: "Older adults: generally avoid (Beers Criteria)"
monitoring dxm / Ask | GAP | CNS depressants are not asked about. Entry: "Dangerous with alcohol or other CNS depressants; deaths reported". | "**MAOIs** (do not use with one, or within 2 weeks of stopping), **antidepressants**, alcohol, benzodiazepines and opioids, other cold products (same ingredient twice)"
monitoring dxm / Overdose | STYLE | "Named:" is unclear and the benzodiazepine indication is dropped. Entry: "Benzodiazepines for agitation or serotonin syndrome". | "... The entry names: supportive care; benzodiazepines for agitation or serotonin syndrome; cyproheptadine if needed; cooling and fluids; ..."
monitoring dxq / Before the first dose | GAP | MAOIs are not named. Entry dose note: "**14 days** between this drug and an MAOI, in either direction". | "**Rule out the heart contraindications**; check the full drug list (no MAOI within 14 days); correct **potassium and magnesium**"
monitoring dxq / During | GAP | Serotonin syndrome and myasthenia gravis appear nowhere in the track, and myasthenia nowhere in the lesson. Entry: "**Serotonin syndrome** with SSRIs or tricyclics", "Worsening of myasthenia gravis". | "**Potassium and magnesium**; dizziness and falls; serotonin syndrome with SSRIs or tricyclics; worsening of myasthenia gravis"
monitoring dxq / Fainting or palpitations | GAP | Torsades line has no poison centre. | "**Stop**; call for senior help and follow the hospital protocol or poison centre advice"
monitoring lido / Blue or grey skin | GAP | Entry: "treat methaemoglobinaemia; call a poison centre"; the step drops the poison centre. | "**Methaemoglobinaemia**: call for senior help and follow the hospital protocol or poison centre advice"
monitoring ril / when label | STYLE | "First 3 months, then" reads as cut off. | "First 3 months and after"
monitoring nab / Psychosis | GAP | Acute psychosis on a cannabinoid: no poison centre. | "Stop for psychotic effects; **urgent review**, call for senior help and follow the hospital protocol or poison centre advice"

### Monitoring and interaction questions
om-mon-2 | STYLE | "A cough treated with dextromethorphan should see a doctor": a cough cannot see a doctor. | "Someone taking dextromethorphan should see a doctor if the cough lasts longer than what?"
om-mon-3 | STYLE | Only the keyed option is a range ("At 3 to 4 hours"), which gives it away. | "At 30 to 60 minutes", "At 20 to 24 hours", "At 6 to 7 days", "At 3 to 4 hours"
om-mon-4 | GAP | why omits the poison centre (entry: "call a poison centre"). | "Call for senior help and follow the hospital protocol or poison centre advice."
om-mon-6 | GAP | Keyed "Once effects are known" alone reads as safe even when affected. Entry: "not until effects are known, and not if drowsy or otherwise affected". | option: "If known and unaffected"
om-int-1 | STYLE | "What does the aripiprazole advice say?" is unclear. | "What does the entry say the aripiprazole label advises?"

### Interaction pairs
pair Dextromethorphan–quinidine + QT drugs / CYP3A4 inhibitors | STYLE | "Those also cleared by CYP2D6 are contraindicated" can be read to include CYP3A4 inhibitors. | "QT-prolonging drugs that are also cleared by CYP2D6 are contraindicated."
pair Dextromethorphan–quinidine + desipramine or paroxetine | GAP | Start advice dropped ("Start much lower", "Consider a lower start"). | "Desipramine about 8-fold (higher-dose combination): start much lower, at most 40 mg a day. Paroxetine about 1.7 to 2.3-fold: consider a lower start, at most 35 mg a day."
pair Dextromethorphan–quinidine + aripiprazole | STYLE | "Half the usual aripiprazole dose" reads as a recommendation. | "The aripiprazole label advises **half the usual dose** (not when it is an add-on for major depression)."
pair Dextromethorphan + fluoxetine, paroxetine or bupropion | STYLE | "The bupropion pairing is used on purpose in Auvelity" could read as safe to combine. | "The fixed Auvelity product uses the bupropion effect on purpose; that does not make adding a cough product safe."  If that last clause is judged beyond the entry, use: "Auvelity, a fixed product, uses this effect on purpose."
interactions, missing pair | GAP | Entry riluzole: "Other **liver-toxic drugs**: added risk of liver injury." | a "Riluzole", b "other liver-toxic drugs", "**Added risk of liver injury**.", dir risk
interactions, missing pair | GAP | Entry lidocaine: "Nitrates, sulfonamides and other oxidising drugs: more methaemoglobinaemia." | a "Lidocaine", b "nitrates, sulfonamides and other oxidising drugs", "More **methaemoglobinaemia**.", dir risk
interactions lead | GAP | Nabiximols pairs do not say it is not sold in the US. | "The pairs worth knowing by heart. Each drug page lists more. Nabiximols is not sold in the US."

### Special columns (headings for all 30 cells match the entries; points below)
special (all columns) | GAP | Nabiximols rows ("Not recommended under 18", "lower doses may be needed") do not say it is not sold in the US, so they can read as US labelling. | Start its row text "Not sold in the US. " in each column.
special pregnancy / cyclobenzaprine | GAP | Contraception advice dropped, and "older tablets: no adequate human studies" drops "reports no harm in animals" while sitting under an animal-harm heading. | "Tonmya: possible neural tube defects, use contraception during treatment and 2 weeks after; older tablets: no harm in animals, no adequate human studies"
special liver / riluzole | STYLE | The row is under "do not use" because of a transaminase threshold (dose.notes), while special.hepatic gives only levels. The heading is literally true; show both clearly. | "Levels about 1.7 times higher in mild and 3 times in moderate impairment, severe not studied; do not use if transaminases are above 5 times the upper limit"
special (breastfeeding) | GAP | Column missing although the sexual lesson has one. | See section A below.

### Mnemonics
om-mn-2 (letter C) | OVERSTATED | "Contraindicated with MAOIs": the dextromethorphan entry says "**do not use**", not contraindicated. | ["C","Check for MAOIs: do not use with one, or within 2 weeks of stopping it"]
om-mn-3 (letter D) | GAP | MAOIs listed without the 14 days. | "Drugs: MAOIs (also within 14 days), thioridazine, pimozide, quinidine, quinine, mefloquine; then the rest of the list for CYP2D6, CYP3A4 and QT"
om-mn-4 (note) | GAP | Note does not say the list is partial; methaemoglobinaemia is absent. | "Not the full list: methaemoglobinaemia too. Toxicity can go on to seizures and breathing arrest: call for senior help and follow the hospital protocol or poison centre advice."
om-mn-5 (letters and note) | GAP | No stop actions (entry: "**stop at once** if it develops", "stop if suspected"); note "Anaphylaxis is also listed." does not say the list is partial. | L2: "Lungs: new cough or breathlessness; stop at once if it is interstitial lung disease". P: "Pancreas: abdominal pain, nausea or vomiting; stop if pancreatitis is suspected". note: "Not the full list. Anaphylaxis is also listed."
om-mn-1 (note) | STYLE | "older adults generally avoid" reads as if they avoid something. | "... also contraindications. In older adults, generally avoid it."
om-mn-6 (letter W and phrase) | STYLE | "Wheels" in a mnemonic about people with multiple sclerosis can be read as wheelchairs. | phrase "Minds, Babies, Driving"; ["D","Driving: not until effects are known, or if drowsy or otherwise affected"]

## A. Breastfeeding column (special.lactation), for all six
Label "Breastfeeding"; shared: "Read the full entry before drawing any conclusion. The rows group what each one says."
- nabiximols: heading "Contraindicated"; "Not sold in the US. Contraindicated." (entry: "**Contraindicated.**")
- cyclobenzaprine: heading "In milk: use caution"; "Low amounts pass into milk (Tonmya label)"
- lidocaine: heading "In milk: use caution"; "Passes into breast milk"
- dextromethorphan: heading "Ask a health professional first"; "" (entry: "The label says to ask a health professional first.")
- dextromethorphan-quinidine: heading "In milk, or limited or no human milk data"; "Quinidine passes into milk; not known for dextromethorphan"
- riluzole: heading "In milk, or limited or no human milk data"; "No human data; found in rat milk"

## B. Cases
Agree: only two honest cases. Levels: sedation has one H (cyclobenzaprine) and four L; interactions has one L (lidocaine) against three H. Psychiatric, cardiac and misuse ratings, and the other direction of sedation and interactions, never give one right answer with three others two levels away. Both cases are correctly keyed. Riluzole could stand in as a distractor in case 01, but that is not a new case.

## C. Dextromethorphan wording (drafter point 3)
"Do not treat one as another" does not overstate: the entries show different uses, doses and contraindications. It is vague; see om-mk-07. Leaving depression out is faithful to the six entries but can mislead beside "Auvelity"; see om-mk-07.

## D. Drafter's notes section (c), entry points
1. Agree. cyclobenzaprine pk.notes holds "Also contraindicated: recovery after a heart attack, arrhythmias, heart block ... **hyperthyroidism**", while interactions has only "**MAOIs: contraindicated**" and monitoring "Heart history before starting". Move to a visible field.
2. Partly agree. pediatric "Tablets not established under 15" against indications.approved with no age. Incomplete rather than contradictory; add the age to the indication after checking the label.
3. Agree it can confuse. notes: "Avoid over-the-counter skin pain products with more than 4% lidocaine" beside "5% patch". Say in the entry that this does not refer to the labelled patch, after checking the source.
4. Partly agree. profile psych "L", cardiac "L" against "**hallucinations, psychosis**" and "heart block (mainly IV)". Reasonable if the rating is for the patch; say so.
5. Disagree that it is an error. "**Propranolol** and other beta-blockers raise levels (propranolol cut clearance by 41% to 47%)" attributes the figure to propranolol.
6. Agree. "do not use**, or within 2 weeks of stopping one" and "never with or within 14 days of an MAOI"; neither plainly gives the gap before starting an MAOI. Check the label.
7. Partly agree. psych "L" against "**misuse that can look like psychosis**"; abuse is "M". Consider whether psych should reflect misuse.
8. Agree, a real gap: no dextromethorphan-quinidine interaction line covers over-the-counter dextromethorphan. Check the label before adding.
9. Agree. "**Strong CYP2D6 inhibition** raises levels of drugs cleared by this enzyme" should begin "This drug's quinidine strongly inhibits CYP2D6".
10. Agree on the heart point: "avoid in serious heart disease" sits in effects.serious, not in "**Contraindicated conditions**", and cardiac is "L". Misuse "L" with "Misuse, especially with a substance use history" is a judgement, not a contradiction.
11. Agree. riluzole special.renal is "".
12. Agree. monitoring says only "Fever: check the neutrophil count"; no action for a low count. Check the label.

## E. Other checks
- Emergency lines: no treatment doses in serotonin syndrome, local anaesthetic toxicity, overdose, torsades or cannabinoid psychosis lines. The missing poison centre or hospital protocol wording is listed above.
- Nabiximols "not sold in the US": present in the boxed card, mk-01, mk-10, tag, family rule, monitoring track title, q-03, q-04 and mn-6. Missing where listed above (special columns, interactions, q-15, q-22).
- Respect: wording about misuse, ALS and multiple sclerosis is respectful; only "Wheels" (om-mn-6).
- Treatment recommendation wording: only the aripiprazole lines (om-mk-05, interaction pair).
- Style: no em dash and no American spelling found.

## Items checked: 155
Boxed card (shared + 6 rows), 10 must-know, 6 tags, family rule, 5 receptor rows, 23 test questions, 35 monitoring steps, 6 monitoring questions, 18 interaction pairs, 6 interaction questions, 30 special cells, 2 cases, 6 mnemonics.

## Items with no problem
- Boxed card: shared text and all six rows.
- Must-know: om-mk-02, om-mk-03 (apart from the general emergency grammar point).
- All 6 tags; all 5 receptor rows.
- Questions: om-q-01, 02, 03, 04, 08, 11, 12, 14, 16, 18, 19, 21, 23.
- Monitoring steps: cyclo Medicines, Pregnancy, During, Review; dxm Age, Cough, Unexplained psychosis; dxq QT risk, Bruising, From time to time; lido Each review, Used patches, New confusion, Suspected toxicity, IV use; ril all five (apart from the "when" label); nab Before starting, Contraception, During, Driving, At 4 weeks.
- Monitoring questions: om-mon-1, 5. Interaction questions: om-int-2 to 6.
- Interaction pairs: the three cyclobenzaprine pairs; dextromethorphan with MAOIs and with depressants; dextromethorphan-quinidine with MAOIs and with thioridazine group; both other lidocaine pairs; both riluzole pairs; all three nabiximols pairs (apart from the US note in the lead).
- Special cells: all except nabiximols (US note), cyclobenzaprine pregnancy and riluzole liver.
- Cases: om-case-01, om-case-02.
