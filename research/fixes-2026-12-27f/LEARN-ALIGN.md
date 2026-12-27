# Learn content aligned with the corrected drug pages

Paths are under /tmp/fix30/pd-dev/tools. Built files in /tmp/fix30/app/data (learn.js, guide.js, cards.js, mnemonics.js) were rebuilt; all builders ended without errors. Card builder warnings are in other decks and none is on an edited card.

## learn/pass3_cognitive.js (30 text changes, 5 builder checks)
- boxed exception: "Rules differ outside the US: see the study guide" -> states the EU ApoE4 and anticoagulant rules, both now on the pages
- cg-mk-03: added that UK labels warn of added slowing with donepezil and galantamine too
- cg-mk-04: NSAIDs "donepezil and the fixed capsule" -> "especially with NSAIDs or a past ulcer" (galantamine and rivastigmine pages now say it)
- cg-mk-05: "donepezil label also lists QTc prolongation" -> warning for QT prolongation and torsade; ECG if QT risk
- cg-mk-06: rash "stop and review" -> stop at first sign unless clearly not from the drug
- cg-mk-08: added UK lower memantine dose at CrCl 30 to 49
- cg-mk-10: pointer to the study guide -> the EU differences themselves
- monitoring chei, before starting: beta-blockers "(rivastigmine)" -> beta-blockers and other heart-slowing drugs; QT risk and QT drugs (donepezil, galantamine)
- monitoring chei, at each review: removed "(combination entry)" from the ECG line
- monitoring chei, galantamine rash: "Stop and review" -> page rule, including no restart after a serious reaction
- monitoring patch, overdose: "label rule: no new patch for 24 hours" -> at least 24 hours, even if well
- monitoring mem: new row CrCl 30 to 49 (US and UK)
- monitoring mem: new row CrCl under 5 or dialysis, senior advice
- monitoring abstart, gene test: added EU, not with two ApoE4 copies
- monitoring abstart, medicines: pointer -> EU, do not start on an anticoagulant
- monitoring abstart, trial exclusions: added that the EU contraindicates several of these MRI findings
- monitoring aria, symptoms: added dizziness, nausea, gait difficulty; seizure or status is an emergency
- monitoring aria, "Outside the US" row -> "EU rules: MRI" row with the timings
- monitoring aria: new row "EU rules: stopping" (keeps a study guide pointer only for stopping after ARIA, which the guide has and the pages do not)
- interactions lead: "full list ... more heart-rhythm pairs in the study guide" -> "Every drug page has its own list"
- interaction NSAID pair: donepezil and fixed capsule -> all cholinesterase inhibitors
- interaction pair added: donepezil, galantamine, fixed capsule with beta-blockers (galantamine also digoxin, calcium channel blockers, amiodarone)
- interaction pair added: donepezil, fixed capsule, galantamine with torsade-causing drugs
- interaction antibody pair: pointer -> EU anticoagulant contraindication and thrombolytic wording
- cg-int-6: stem "US label (the entry)" -> "US label"; why pointer -> EU contraindication
- special kidney, memantine: added UK rule at 30 to 49
- receptor row (cholinesterase): added that rivastigmine also blocks butyrylcholinesterase
- cg-q-19: memantine whyNot no longer says its serious items are only seizures, urine pH and hypersensitivity (the page now lists SJS); why uses the page rash rule
- cg-mn-5 note: pointer -> the EU differences
- cg-case-05 (replaced in place): "highest liver risk: galantamine" -> "lowest bradycardia or syncope: lecanemab". The fixed capsule is now liver L, so no four-drug liver question can meet the two-level gap rule
- builder checks updated to the new pages: piperidine, beta-blockers, NSAIDs, QT, memantine kidney-limit wording

## guide/cognitive.js (7)
- memantine section: added UK rule at CrCl 30 to 49
- cholinergic section: rhabdomyolysis "on the capsule label" -> listed with NMS (donepezil page has it)
- patch emergency: "24-hour rule is for overdose without symptoms" -> holds even if well; with symptoms it is an emergency
- sleep table: suvorexant and lemborexant shared "28 minutes" row -> suvorexant row (285 people)
- sleep table: new lemborexant row (63 people, no significant gain, not approved)
- sleep callout: "orexin blockers" -> suvorexant
- special groups, kidneys: added UK rule at 30 to 49

## cards/cognitive.json (1)
- cg-c-sleep-dementia-4 why: no longer credits lemborexant with the 28 minutes

## mnemonics/cognitive.json (1)
- mncg-6 note: added dizziness, nausea, gait difficulty from the lecanemab page

## learn/pass3_stimulants.js (2)
- monitoring stop, methylphenidate: "No taper is stated" -> no schedule, but withdrawal after long use
- special under 18, modafinil: "Not approved" -> "Not approved; serious rash seen in children"

## guide/stimulants.js (1)
- stopping section: added that methylphenidate can cause withdrawal after long use

## cards/stimulants.json (1)
- st-c-stopping-4 whyNot: "No taper is stated" -> no taper schedule is given

## Looked at, no change needed
- All 65 patches and the 13 drug entries.
- Lecanemab ARIA-H (17% / 14%): no lesson, guide, card or mnemonic line quotes an ARIA-H rate. Donanemab: the guide already gives 24% (first schedule), 16% infusion reactions and 9%.
- guide/cognitive.src.json, cognitive guide heart, overdose, interactions table, grid and aria sections; other cognitive cards; mnemonics/extra.json, classics.json (SLUDGE note), across.json.
- learn/pass3_hypnotics.js, guide/hypnotics.js, cards/hypnotics.json: the dementia lines are still true and none says a page lacks the trials.
- learn/effects/lithium.json (dialysis and rebound lines agree with the new page) and clozapine-fever.json.
- learn/pass3_mood.js, guide/mood-stabilizers.js, guide/antipsychotics.js, antipsychotic lesson, mood and antipsychotic cards: no line says the lithium or clozapine page lacks something.
- mnemonics/stimulants.json; Ritalin lines in guide/stimulants.js.

## Unsure
1. cg-case-05 now tests heart rate instead of liver. Its id is kept, so any saved answer for it belongs to the old question. Alternative: allow a one-level gap for a liver question.
2. clozapine-fever.json says "Pneumonia is strongly linked with clozapine"; the page says "linked ... in observational and reporting data". Left as is, since it does not contradict the page.
3. guide/cognitive.js chei-how says "The US label calls rivastigmine simply reversible" while the page now says slowly reversible. It is a statement about the label, so left.
4. The old guide sleep row said "two trials, 323 people ... 16 minutes less awake", apparently from the Cochrane review. The new suvorexant row drops "16 minutes less awake" because the page does not give it and I could not check which trials it pooled.
5. EU stopping-after-ARIA rules are in the guide but not on the antibody pages (hence the one remaining study guide pointer).
