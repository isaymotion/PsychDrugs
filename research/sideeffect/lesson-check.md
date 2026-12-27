# Lesson check: sideeffect (draft learn.js against the 26 entries)

## Findings
Format: item | class | what, with the entry field | proposed exact wording

tags "Do not stop suddenly or cut fast" | ERROR | phentermine-topiramate missing. dose.notes "Stopping 15/92 mg: take every other day for at least 1 week first (seizure risk)"; effects.serious "Seizures on abrupt withdrawal". Bromocriptine rightly left out | add "phentermine-topiramate" to the tag's drugs
se-mk-02 (last sentence) | ERROR | "Call for senior help or the poison centre" makes senior help optional and drops the hospital protocol (task rule for emergency lines) | "Call for senior help and follow the hospital protocol or poison centre."
se-mk-05 | GAP | only levodopa is flagged for psychotic disorder, which reads as if the others are fine. rasagiline interactions "A major psychotic disorder should ordinarily not be treated with rasagiline"; safinamide "Generally avoid safinamide in a major psychotic disorder"; bromocriptine "not recommended in severe psychotic disorders" | "**Levodopa** and **safinamide** are generally avoided in major {{psychotic}} disorder, **rasagiline** should ordinarily not be used, and bromocriptine is not recommended in severe psychotic disorders."
interactions pairs (missing: VMAT2 with CYP2D6 inhibitors) | GAP | valbenazine's pair is there, the other two are not. deutetrabenazine "Strong CYP2D6 inhibitors (paroxetine, fluoxetine, bupropion, quinidine) ... max 36 mg/day"; tetrabenazine "(fluoxetine, paroxetine, quinidine) ... cap at 50 mg/day" | a: "Deutetrabenazine or tetrabenazine", b: "strong CYP2D6 inhibitors such as fluoxetine or paroxetine", text: "Metabolite levels **rise**: daily limit **36 mg** (deutetrabenazine) or **50 mg** (tetrabenazine).", dir up
interactions pairs (missing: VMAT2 with antipsychotics) | GAP | deutetrabenazine and tetrabenazine interactions: "Antipsychotics and other dopamine blockers: more parkinsonism, akathisia ... NMS"; the commonest pairing in psychiatry | a: "Deutetrabenazine or tetrabenazine", b: "antipsychotics and other dopamine blockers", text: "More **parkinsonism, akathisia and NMS**.", dir risk
interactions Safinamide pair | GAP | list omits "tetracyclic and trazodone-type antidepressants", cyclobenzaprine and St John's wort (safinamide interactions "Contraindicated: ... SNRIs; tricyclic, tetracyclic and trazodone-type antidepressants; cyclobenzaprine; St John's wort") | b: "SNRIs, tricyclic, tetracyclic and trazodone-type antidepressants, St John's wort, cyclobenzaprine, methylphenidate, amphetamine, dextromethorphan, certain opioids, MAOIs"
se-mk-06 | GAP | "SSRIs are allowed at the lowest dose" reads as safe. safinamide: "use the lowest effective dose and watch for serotonin syndrome" | "SSRIs are not contraindicated: lowest effective dose, and watch for {{serotonin syndrome}}."  (keep the existing five hidden words; this one is optional to hide)
se-mk-06, Rasagiline pair, se-int-4 why | OVERSTATED | "wait 5 weeks after fluoxetine" gives a minimum as the wait. rasagiline: "wait at least 5 weeks" | mk: "wait at least {{5 weeks}} after fluoxetine"; pair: "at least 5 weeks after fluoxetine"; why: "The gap after fluoxetine is at least 5 weeks."
se-mk-07 | GAP | liver contraindication absent (deutetrabenazine and tetrabenazine special.hepatic "Contraindicated"), and valbenazine's MAOI line is missing so it reads as unaffected ("MAOIs: avoid, including within 14 days") | add: "Both are contraindicated in {{liver impairment}}. Valbenazine: avoid MAOIs."
se-mk-09 | GAP | semaglutide contraindication missing here: "Contraindicated with ... medullary thyroid carcinoma or MEN 2"; phentermine-topiramate mood risk missing: summary "Watch mood, suicidality and bicarbonate" | "**Semaglutide**: boxed for {{thyroid}} C-cell tumours (not with medullary thyroid carcinoma or MEN 2); ..." and "**Phentermine-topiramate**: contraindicated in {{pregnancy}}, under a {{REMS}}; watch mood and suicidal thoughts."
se-mk-10 | GAP | dronabinol effects.serious "avoid with a psychiatric history; if it cannot be avoided, monitor closely" is the key psychiatric line | "**Dronabinol** can worsen {{mania}}, depression or schizophrenia: its entry says to avoid it with a psychiatric history, or monitor closely."
se-mk-03 | GAP | only doxylamine is marked avoid in older adults; diphenhydramine summary says "avoid in elderly". Hydroxyzine's QT contraindication is absent (dose.notes "Contraindicated with prolonged QT interval") | "Diphenhydramine is strongly {{anticholinergic}} (entry: avoid in older adults); ..." and "Hydroxyzine can prolong the {{QT interval}}; it is contraindicated with a prolonged QT and in {{early pregnancy}}."
se-mk-03 | OVERSTATED | "Hydroxyzine prolongs the QT interval"; summary: "it can prolong the QT interval" | "can prolong" (as above)
se-mk-04 | GAP | "MAOIs and breastfeeding are contraindications" reads as the full list. special.elderly "Label lists elderly or debilitated patients as a contraindication"; interactions also angle-closure glaucoma, retention causes | "Contraindications include {{MAOIs}}, breastfeeding, angle-closure glaucoma and, on the label, elderly or debilitated patients."
se-mk-02 | OVERSTATED | "more ... with glaucoma or prostate trouble": the entries make these contraindications or cautions, not causes of more effect (biperiden, trihexyphenidyl "Contraindicated ... narrow-angle glaucoma") | "...; more with other anticholinergics (clozapine counts) and in older adults. Narrow-angle {{glaucoma}} is a contraindication for biperiden and trihexyphenidyl, and benztropine is contraindicated under 3 years."
se-mk-02 | GAP | "ECG first, atropine at the bedside" lacks the slow injection and monitor (physostigmine summary "Give slowly, on a cardiac monitor, with atropine at the bedside") | "ECG first, give slowly on a cardiac monitor, atropine at the bedside, ..."
monitoring track phys, "During" | GAP | no slow-injection or heart-rate stop line: dose.notes "stop if heart rate falls below 70" (a safety limit, not a dose) | "**Give slowly** on a cardiac monitor, airway support, **atropine** at the bedside; heart rate, secretions and seizures; **stop** if the heart rate falls below 70"
monitoring track nms | GAP | emergency track with no help line; no treatment dose present | add step when "Emergency", what: "Call for senior help and follow the hospital protocol"
monitoring track nms, "Calcium channel blockers" | STYLE | entry: collapse "with IV dantrolene. Do not give them together in malignant hyperthermia"; current wording reads as if the collapse is only a malignant hyperthermia matter | "**Collapse and high potassium** can occur with IV dantrolene; do not give together in malignant hyperthermia"
monitoring track ah | GAP | cyproheptadine monitoring "Serotonin syndrome: temperature, heart rate, blood pressure, clonus and mental state" is absent | step when "In serotonin syndrome", what: "Temperature, heart rate, blood pressure, clonus and mental state; call for senior help and follow the hospital protocol or poison centre"
monitoring track wt, Phentermine-topiramate | GAP | "Pregnancy test monthly"; entry "Pregnancy test before starting and monthly"; "mood" is "Depression and suicidal thoughts; stop if they appear" | "**Pregnancy test** before starting and monthly, bicarbonate, creatinine, potassium, **depression and suicidal thoughts**, heart rate, eyes"
monitoring track da | GAP | pramipexole monitoring "Kidney function" (special.renal "Kidney function sets the dose") is absent | add step when "Pramipexole", what: "**Kidney function**"
monitoring track da, "Ask at every visit" | OVERSTATED | entries say "Ask directly", no frequency | when: "Ask directly"
se-mon-1 why | STYLE | "Stop and get senior help" is a treatment instruction; "stop" is not in the entry and does not say what to stop | "Paralytic ileus is a serious effect of benztropine. Get senior help at once and follow the hospital protocol."
familyRule | STYLE | "Match the drug to the problem: anticholinergics and diphenhydramine for dystonia..." is worded as a treatment recommendation; same for se-mk-01 title | start: "**Which drug belongs to which problem in the entries**: ..."; mk-01 title: "Movement problems and the drugs named for them"
se-q-04 options | STYLE | the key is the only bare drug name; the three others are padded ("Levodopa therapy", "Paracetamol use", "Metformin therapy"), which gives it away | "Levodopa", "Paracetamol", "Metformin"
se-q-17 options | STYLE | the key "NMS" is the only abbreviation and much the shortest | "Neuroleptic malignant syndrome"
se-q-05 and se-q-18 options | STYLE | "Phentermine-topiramate" alone has no "drug" id, so it gets no drug link | add "drug": "phentermine-topiramate"
se-q-05 stem, se-mk-09 title | STYLE | "weight-gain drug" / "Drugs for weight gain" can read as drugs that cause gain | "Which drug used against weight gain ..."; "Drugs against weight gain"
receptors, muscarinic note | GAP | note implies only diphenhydramine shares the action; doxylamine, promethazine and cyproheptadine are profile anticholinergic H | "Benztropine, biperiden and trihexyphenidyl. Diphenhydramine, doxylamine, promethazine and cyproheptadine share this action strongly."
special liver, metformin cell | STYLE | cell "Lactic acidosis" loses the statement; special.hepatic "Not recommended (lactic acidosis)" and the row title says "at some stages" | "Not recommended: lactic acidosis"
citations (pass3 src() takes only sources[0]) | ERROR | se-mk-02 and the cholinesterase receptor row cite only the Philippine formulary for asystole, ECG, tricyclic and supply facts; se-mk-03 cites Unisom Drug Facts for "Beers 2023"; se-mk-01 cites the Swedish SmPC for the Irish prolonged-release akathisia line | add with sx(): physostigmine "Physostigmine salicylate label, Akorn" and "Missouri Poison Center" (supply: "ASHP shortage detail"); doxylamine "AGS Beers Criteria 2023"; biperiden "Akineton Retard 4 mg"; also check the cyproheptadine network meta-analysis source is attached to se-mk-01

House pattern, not counted: answers in se-q-01..23 and the mon/int sets run B, C, D, A in order (the same in other chapters) and the authored order is what the app shows; consider reordering across all chapters. Blank whyNot on monitoring and interaction questions is also house pattern.

## The drafter's two additions
1. "Laryngeal dystonia is an emergency" (se-mk-01): safe standard wording, carries no dose, should stay. No entry names laryngeal dystonia, so it rests on general knowledge; say so in the record.
2. "never replace stopping the offending drug and supportive care" applied to bromocriptine: safe, should stay. Only dantrolene's indications.other says it. Because se-mk-05 says an NMS-like state follows stopping dopaminergic drugs, "offending drug" can confuse; prefer the entry's words: "Both are {{off-label}} and go on top of {{stopping}} the antipsychotic and giving supportive care; they never replace it."

No treatment dose appears in any emergency or overdose line of the lesson.

## lesson-notes.md section (c)
1. benztropine physostigmine dose: AGREE. effects.serious "1 to 2 mg SC or IV, repeated after 2 hours"; physostigmine entry has "2 mg IM or slow IV, never faster than 1 mg per minute" and no SC route. An overdose dose without cautions on a page. Highest-priority entry fix (needs Isay's yes).
2. benztropine titration: AGREE. dose.start "1 to 4 mg once or twice a day" (up to 8 mg) against dose.max "6 mg a day".
3. biperiden: AGREE it needs a clearer line, not a contradiction. range allows 4 mg four times a day (16 mg); max "Not stated for tablets or injection in the Swedish SmPC; MSF guidance gives 12 mg a day".
4. diphenhydramine: PARTLY. Summary "avoid in elderly" is stronger than special.elderly "more prone"; the labelled antiparkinsonism use "in elderly patients unable to tolerate more potent agents" is a label quote, not an error.
5. cyproheptadine: PARTLY. "contraindication; if used, start low" is awkward and worth rewording; interactions "Other contraindications" omits elderly and nursing (both stated elsewhere in the entry).
6. doxylamine pk.notes: PARTLY. The "Sleep guideline: AASM 2017" line is misplaced; "Overdose:" in pk.notes is also how rasagiline, safinamide, tetrabenazine, dronabinol and ondansetron do it. No renal or hepatic text: agree.
7. valbenazine and a second VMAT2 inhibitor: AGREE worth checking the label; its interactions name neither. The deutetrabenazine and tetrabenazine entries do list valbenazine.
8. tetrabenazine: AGREE. "about 3-fold and 9-fold" names no metabolite.
9. bromocriptine: AGREE. No stopping line, and indications.other is only "Neuroleptic malignant syndrome (off-label)".
10. trihexyphenidyl misuse: AGREE it is absent.
11. hydroxyzine: AGREE as far as the entry shows ("No maximum stated on the labels" with "50 to 100 mg four times a day"); the lower UK/EU cap is not in any entry and was not verified here.

## Items checked
Boxed card: shared text, 6 exception blocks, none-list (19). Tags: 6. familyRule: 1. Receptor rows: 16. Must-know: 10. Questions: 23. Monitoring: 10 tracks, 6 questions. Interactions: 26 pairs, 6 questions. Special: 5 columns x 26 drugs = 130 cells (every drug once per column, checked by script). Profile cases: 10 (keys and every "Rated ..." line checked by script against profiles; one top or bottom drug each). Mnemonics: 6.

## No problem found
- Boxed card: all 7 boxed drugs and the 19 without are right; wording matches (dantrolene, promethazine, metformin, semaglutide blocks are shortened but not wrong).
- Tags: boxed, high anticholinergic, labelled for TD, VMAT2, MAO-B.
- Receptor rows: all but the muscarinic note (and the cholinesterase citation).
- Must-know 8 (apart from the wording preference above).
- Questions: se-q-01, 02, 03, 06 to 16, 18 (content), 19 to 23: one right answer, why-not lines true.
- se-mon-2 to 6; se-int-1, 2, 3, 5, 6.
- Monitoring tracks achol, aman, maob, vmat, nau.
- Interaction pairs not named above.
- Special columns kidney, older, under 18, pregnancy: all 104 cells match the entries' wording; liver all but the metformin cell wording.
- Cases se-case-01 to 10.
- Mnemonics se-mn-1 to 6: letters, facts and "Not the full list" notes are accurate.
- No em dash or American spelling found in lesson text.
