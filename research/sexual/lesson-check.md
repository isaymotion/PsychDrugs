# Independent check: lesson "Drugs for sexual disorders"

Checked against the 8 entries in /tmp/sx/entries.json only. No wrong key, wrong number or wrong drug was found (ERROR: 0).

## Findings (item | class | what | proposed wording)

### Most important

monitoring.priap step "During" (also sx-mk-07) | GAP | Says only "watch more closely with hypertension, heart disease or MAOI use". phenylephrine interactions: "Contraindications for priapism (EAU): past stroke or other cerebrovascular disease, and malignant, poorly controlled or significant hypertension"; "EAU advises against the combination" (MAOIs). The line can read as "safe with monitoring". | Add a step before "Treat": when "Check first", what "**Past stroke** or cerebrovascular disease, and **malignant, poorly controlled or significant hypertension**: the European (EAU) guideline lists these as contraindications (for past stroke, AUA/SMSNA advises close monitoring). **MAOI** use: EAU advises against." In "During": "**Blood pressure and heart rate**; heart disease also needs closer watch".
monitoring.pdeon step "Erection over 4 hours" | GAP | "**Emergency**: urgent urology care" has no call for senior help or protocol, unlike the other emergency lines (task rule; phenylephrine summary "Priapism over 4 hours is an emergency: call urology"). | "**Emergency**: urgent urology care; call for senior help and follow the hospital protocol"
sx-mk-06 | GAP | "needs urgent care" and "stop and seek care at once" carry no senior help or protocol line. | Add: "For a lasting erection, call urology and senior help and follow the hospital protocol."
sx-mk-09 | OVERSTATED | Title "Low sexual desire in women" and "a daily bedtime tablet for women under 65" drop the labelled condition. flibanserin indications: "Acquired, generalised HSDD in women under 65, not explained by a medical or psychiatric condition, relationship problems, or effects of a medicine or drug". Nothing in the lesson says this, which matters for psychiatry. | "**Flibanserin**: a {{daily}} bedtime tablet for acquired, generalised hypoactive sexual desire disorder in women under {{65}}, not explained by a medical or psychiatric condition, relationship problems or a medicine or drug."
sx-mk-09 | GAP | Omits boxed "Contraindicated in hepatic impairment" (flibanserin) and "Contraindicated: uncontrolled hypertension or known cardiovascular disease" (bremelanotide). Keep the hidden-word count at 8 or fewer. | Flibanserin: "... CYP3A4 inhibitors (moderate or strong) and liver impairment are contraindications." Bremelanotide: "... contraindicated with uncontrolled hypertension or known cardiovascular disease; avoid with oral naltrexone ..."
interactions pair "Sildenafil + ritonavir" (also sx-mk-04) | GAP | "25 mg, no more than 25 mg in 48 hours" is the Viagra rule but is not labelled so. sildenafil interactions: "Other strong CYP3A inhibitors: start Viagra low; **not recommended with Revatio**". | Pair: "Exposure **rises 11-fold**. Viagra: at most 25 mg in 48 hours. Revatio: strong CYP3A inhibitors are **not recommended**." mk-04: "with ritonavir, Viagra at most {{25 mg in 48 hours}} (Revatio: not recommended with strong inhibitors)".
sx-mk-08 | GAP | Speaks of yohimbine added to fluoxetine but not of the interaction. yohimbine interactions: "SSRIs and SNRIs ... Drugs.com lists the combination as usually not recommended". | "**Yohimbine** added to fluoxetine in women was {{no better than placebo}} in one trial, and Drugs.com lists it with SSRIs and SNRIs as usually not recommended."

### Boxed card, must-know, family rule, receptors

sx-mk-03 (also sx-q-08 why) | OVERSTATED | "Avanafil: as early as about 15 minutes". This is the start dose; avanafil titration: "lower to 50 mg (about 30 minutes before sex)". | mk-03: "Avanafil: as early as about {{15 minutes}} before sex (50 mg: about 30 minutes)." q-08 why: "At the 100 mg starting dose; at 50 mg it is about 30 minutes."
sx-mk-04 | OVERSTATED | "with tadalafil for BPH, do not combine". tadalafil interactions: "BPH: not recommended together". | "(daily tadalafil for BPH: not recommended together)"
sx-mk-05 | STYLE | "the entries say" is app-internal and textbook-like. | "Depending on the drug, use is not recommended, or needs caution, with ..."
sx-mk-06 | GAP | "Caution with sickle cell ... is listed for avanafil, tadalafil and vardenafil" can read as "sildenafil is fine". sildenafil monitoring has only "Vision, hearing and prolonged erections". | Add: "The sildenafil entry does not list these yet; that does not show they do not apply."
sx-mk-06 and monitoring.pdeon, mn-2 (hearing action) | OVERSTATED | "stop and seek care" for hearing: all four entries say only "Sudden hearing loss" with no action. This is safe, conservative wording and should stay. | Keep; add the same action to the four entries' effects.serious after checking the labels.
sx-mk-10 | GAP | Omits yohimbine special.renal "Contraindicated in kidney disease". | Add: "Contraindicated in kidney disease."
familyRule | OVERSTATED | "PDE-5 inhibitors ... are for erections"; sildenafil and tadalafil also have PAH products, and Cialis BPH. | "**PDE-5 inhibitors** (the \"-afil\" drugs) are the erection drugs (some also treat lung or prostate conditions): never with nitrates ..."
receptors 5-HT1A and 5-HT2A | STYLE | "Part of the action in low desire" is unclear. flibanserin mechanism: "how this improves desire is not known". | "One of flibanserin's actions; how it improves desire is not known"

### Questions (test)

sx-q-02 | STYLE | why "It is labelled for premenopausal women." does not name the condition (bremelanotide indications). | "A subcutaneous autoinjector, labelled for acquired, generalised hypoactive sexual desire disorder in premenopausal women."
sx-q-03 | STYLE | why "It is now met mostly as a supplement." does not explain the key. yohimbine indications: "None (no FDA-approved indication)". | "Yohimbine has no FDA-approved indication; it is now met mostly as a supplement."
sx-q-04 | STYLE | Stem "An erection lasting longer than what needs urgent care?" is awkward; why "This is priapism." is thin. | Stem: "Beyond what length does an erection need urgent care?" why: "Over 4 hours is priapism: urgent care."
sx-q-05 | STYLE | The key is the only option that is not about a receptor, so its form gives it away. | Options: "Raises noradrenaline release" / "Slows cGMP breakdown" / "Constricts penile vessels" / "Activates melanocortin receptors". whyNot 1: "That is yohimbine." whyNot 3: "That is phenylephrine." (from: add phenylephrine, drop flibanserin)
sx-q-06 | STYLE | why "Cialis 5 mg daily covers it." is unclear. | "Cialis is labelled for BPH (5 mg daily)."
sx-q-09 | GAP | whyNot "Its entry gives no QT warning." (three times) can read as "safe in long QT". | "Its entry gives no QT warning, which does not by itself show it is safe for the heart."
sx-q-09 | STYLE | Stem "Which drug does its entry say to avoid for this reason?" is garbled. | "A man has congenital long QT. For which drug does the entry say to avoid it for this reason?"
sx-q-10 | OVERSTATED | why "The windows differ between the four drugs." For heart attack only tadalafil differs (90 days; the other three 6 months). | "Tadalafil: 90 days. The other three entries use 6 months."
sx-q-11 | STYLE | All three distractors are implausible, so the key is obvious. | Optional: replace "Take it with food" with "Stop only if painful", whyNot: "The entry says to stop and seek care; it sets no condition about pain."
sx-q-12 | STYLE | whyNot "Over 4 hours is an emergency today." is odd; decongestant line misses the entry's plain statement "oral products do not treat priapism" (phenylephrine forms). | whyNot 2: "Over 4 hours is an emergency now." whyNot 4: "Oral products do not treat priapism."
sx-q-17 | STYLE | whyNot for sildenafil "The entry describes no such warning." differs from the other two for no reason. | "The entry describes no dissolving tablet."
sx-q-18 | STYLE | Option "Be stable on blocker" is telegraphic. | "Stable blocker first"
sx-q-21 | STYLE | Option "Raised QT interval". | "Longer QT interval"
sx-q-23 | STYLE | whyNot "A past stroke calls for more care, not preference." has no clear meaning. | "It is first-line for priapism in general, but after a stroke EAU says do not give."

### Monitoring tracks and questions

monitoring.pdebefore step "Eyes and penis" | GAP | The list also holds blood disorders, and sildenafil's entry has none of these cautions (see mk-06). | when "Eyes, penis, blood"; add "(the sildenafil entry does not list these; that does not show they do not apply)".
monitoring.flib step "Before starting" | GAP | "liver disease, full medicine list" without the outcome. flibanserin boxed: "Contraindicated in hepatic impairment", "Contraindicated with moderate or strong CYP3A4 inhibitors". | "**Alcohol use**; **liver impairment** (contraindicated); full medicine list: **moderate or strong CYP3A4 inhibitors** are contraindicated (check antifungals, antibiotics, supplements, grapefruit juice)"
monitoring.brem | GAP | Omits monitoring "Nausea (worst with the first dose, 21%, then about 3% a dose)". | Add step: when "Nausea", what "Worst with the first dose (21%), then about 3% a dose"
monitoring.yoh step "History" | GAP | Kidney disease is listed with history items; special.renal: "Contraindicated in kidney disease". | "**Panic disorder, bipolar disorder**, hypertension, heart disease; **kidney disease** (contraindicated)"
monitoring.yoh step "Medicines" | STYLE | A bare list mixes different effects; paroxetine sits apart from "SSRIs" with no reason. | "**MAOIs** (do not combine); SSRIs, SNRIs (usually not recommended); tricyclics, atomoxetine (blood pressure); clonidine, guanfacine, guanabenz (opposed); paroxetine (raises yohimbine levels)"
monitoring.yoh step "Overdose" | STYLE | "Fast heart"; "follow the hospital protocol or poison centre" is ungrammatical. | "Fast heart rate, ... **No antidote**: supportive care. Call for senior help, follow the hospital protocol and contact the poison centre" (poison centre is not in the entry; a safe addition)
monitoring.priap step "Treat" | STYLE | Reads as a plain treatment instruction and omits "off-label" (phenylephrine indications). | "In the guideline pathway, urology or the emergency team: **aspiration** and **intracavernosal phenylephrine** (off-label); follow the hospital protocol"
monitoring.priap step "Not settling" | STYLE | "Surgical shunt" drops the condition. dose notes: "If injections plus aspiration fail over 1 hour or more, move to a surgical shunt. Consider surgery earlier if over 36 hours." | "If injections plus aspiration fail over 1 hour or more: **surgical shunt** (earlier surgery considered if over 36 hours)"
sx-mon-1 | STYLE | Two distractors end in "only", which marks them as wrong. | "Bladder stones" / "Liver cirrhosis"

### Interactions

pair "Any PDE-5 + another PDE-5 inhibitor or erection treatment" | OVERSTATED | sildenafil and tadalafil say only "Do not combine with another PDE5 inhibitor"; "erection treatments" is stated for avanafil and vardenafil. | b: "another PDE-5 inhibitor (avanafil, vardenafil: or any other erection treatment)"
pairs, flibanserin | GAP | Two psychiatric interactions are absent: "CYP3A4 inducers (carbamazepine, phenytoin, rifampin, St John's wort): not recommended" and "Weak CYP3A4 inhibitors (oral contraceptives, fluoxetine, cimetidine, ginkgo): several together can add up". The lead does say drug pages list more. | Add: a "Flibanserin", b "carbamazepine, phenytoin, rifampin or St John's wort", text "**Not recommended** (CYP3A4 inducers).", dir "down".

### Special columns

kidney: tadalafil | GAP | In the second row, although special.renal says "Adcirca: ... under 30 or dialysis, avoid"; the liver column puts the same kind of wording in the top row. The cell also drops dialysis. | Move to the top row: "Under 30 or dialysis: Adcirca avoid, daily Cialis not recommended; otherwise reduce by CrCl"
pregnancy: tadalafil | STYLE | Opsynvi contraindication gives no reason and sits under "no drug-linked risk shown". | "PAH data; Cialis is not for women; **but Opsynvi (with macitentan) is contraindicated (fetal harm)**"

### Cases and mnemonics

cases (page text in js/learn.js) | STYLE | With one case the page reads "1 short cases. Each asks about one side effect only." and offers "Start 6 cases"; the one case is about monitoring burden, not a side effect. | Hide the cases part for this class, or "1 short case. It asks about one profile rating." with a single "Start" button.
sx-mn-2 note | GAP | "Chest pain or fainting is also an emergency." gives no action. | "Not the full list. Chest pain or fainting is also an emergency. Call for senior help and follow the hospital protocol."
sx-mn-4 letter D | STYLE | "wait 2 hours after 1 to 2" has no unit. | "Drink rules: wait 2 hours after 1 to 2 standard drinks; skip the dose after 3 or more; none after the dose until the next day"
sx-mn-6 note | GAP | "Pairs to avoid: MAOIs" may suggest MAOIs are the only one. | "Not the full list. SSRIs and SNRIs (usually not recommended), tricyclics, mania, seizures and kidney disease also matter."

## The drafter's four points

1. One profile case: agree. Only "monitoring burden" and "side effects" have H and L levels. Burden: one H (phenylephrine) against four L, so any further case repeats it. Side effects: one L (avanafil) and two H (bremelanotide, yohimbine), so neither direction gives three wrong options two levels away. Cardiac and interactions have only M and H.
2. Sexual stimulation: confirmed by grep. No entry contains "sexual stimulation" or "arousal" ("stimulat" matches only guanylate cyclase stimulators). Leaving it out is right; "desire" appears only for bremelanotide and flibanserin.
3. Hearing: safe standard wording; keep it, and add it to the four entries.
4. Opsynvi: matches the note ("It carries a boxed warning for fetal harm") and special.pregnancy ("contraindicated in pregnancy (fetal harm; REMS)"). Correct.

## Drafter's notes, section (c) (entries)

1. Agree. mechanism: "slows cGMP breakdown, strengthening nitric oxide-driven smooth muscle relaxation"; nothing on stimulation or desire in the four PDE-5 entries.
2. Agree. sildenafil monitoring ends at "Vision, hearing and prolonged erections". This is the most important entry gap.
3. Agree. "Sudden hearing loss" has no action, unlike "Sudden vision loss (possible NAION): stop and seek care".
4. Agree in part. tadalafil boxed is [] while notes say Opsynvi "carries a boxed warning for fetal harm". The box belongs to the combination, so naming it in summary or boxed with the product name would both work.
5. Agree. "in heart or kidney patients with past gastric or duodenal ulcer; do not use in kidney disease" reads as garbled and self-contradictory.
6. Agree. "Strong CYP2C19 inhibitors ... examples include proton pump inhibitors, SSRIs, benzodiazepines and antifungals" reads as if whole classes are strong inhibitors. Check the label.
7. Agree. The three boxed strings never say hypotension or syncope; summary does.
8. Agree that only "BP below 90/50" is given, with "uncontrolled ... blood pressure". Probably a label difference, not an error.
9. Agree it is worth a second look: cardiac M and interact M against "Hypertensive crisis", "Heart attack and intracranial bleeding".
10. Agree. "no improvement in 28% vs 73% on placebo" is easy to misread; suggest "28% did not improve, against 73% on placebo".
11. Agree. sildenafil says "Heart caution" where the other three say "not recommended". mk-05 handles this correctly.

## Other checks

- Emergency lines carry no treatment doses (nitrate waits are intervals, not doses). The missing senior help or protocol lines are listed above.
- Sex and gender wording is clinical and respectful and follows the labelled populations; no problem found.
- No em dashes or American spellings found in the lesson text.
- Treatment-recommendation wording: only the priapism "Treat" step (above).

## Items checked: 160

2 boxed-card parts, 10 must-know points, 7 tags, 1 family rule, 6 receptor rows, 23 test questions, 34 monitoring steps, 6 monitoring questions, 18 interaction pairs, 6 interaction questions, 40 special-column cells (5 columns x 8 drugs), 1 case, 6 mnemonics.

## Items with no problem

- Boxed card: shared text and flibanserin exception (and the list of 7 without a box).
- sx-mk-01, sx-mk-02. sx-mk-07 apart from the contraindications noted under monitoring.priap.
- All 7 tags.
- Receptor rows: PDE5, alpha-1, alpha-2, melanocortin.
- sx-q-01, 07, 13, 14, 15, 16, 19, 20, 22.
- Monitoring: pdebefore steps other than "Eyes and penis"; pdeon vision, hearing (see point 3), chest pain, fainting; flib steps other than "Before starting"; brem listed steps; yoh "Ask" and "Follow"; priap "Over 4 hours", "Confirm", "Afterwards".
- sx-mon-2 to sx-mon-6 (distractors in mon-4 and mon-5 are easy but not wrong).
- Pairs: nitrates, riociguat, alpha-blockers, avanafil CYP3A4, tadalafil CYP3A4, both vardenafil pairs, all four listed flibanserin pairs, bremelanotide, phenylephrine, all three yohimbine pairs.
- sx-int-1 to sx-int-6.
- Special columns: liver, older adults and under 18 in full (all 8 headings match the entries); kidney except tadalafil; pregnancy headings for all 8.
- sx-case-01 (key and "why not" lines correct).
- sx-mn-1, sx-mn-3, sx-mn-5 (letters, facts and notes).
