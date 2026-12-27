# Lesson "Drugs for sexual disorders": drafter's notes

Built by tools/learn/pass3_sexual.js in /tmp/sx/app (status draft; nothing run with --live). Only the 8 entries were used.

## (a) Points I was unsure of

1. Sexual stimulation and desire: the task asked for "they need sexual stimulation; they do not raise desire". None of the four PDE-5 entries says either, so the lesson says neither. Add to the entries first if wanted.
2. Sudden hearing loss: the entries list it as serious but give no action. The lesson says "stop and seek care" for hearing as well as vision, as the task asked. Please confirm.
3. "Poppers": not used. The entries say "recreational nitrites" (monitoring line), and the lesson uses that.
4. Chest pain after a PDE-5 inhibitor: no entry has a chest pain line. The first actions (say which drug and when; nitrates contraindicated; senior help; hospital protocol) are built from the interaction lines and the task's emergency rule.
5. Fainting or very low blood pressure as "urgent review" (PDE-5 and flibanserin tracks) is likewise my first-action wording.
6. Profile cases: only 1 (6 not possible). cardiac and interact have only M and H (one level apart). ae has one L drug and two H drugs, so no set of three wrong options gives a two-level gap. burden gives only "highest = phenylephrine" against three of the four L drugs; further versions would repeat the same question. The app's cases page will read "1 short cases" and its button "Start 6 cases"; consider dropping the cases part for this class, or fixing the wording in js/learn.js.
7. Boxed card: Opsynvi (macitentan with tadalafil) carries a boxed warning according to the tadalafil entry's note, although tadalafil's `boxed` is empty. I added one sentence so "1 of the 8" does not mislead.
8. Heart cut-offs are not listed drug by drug in the must-know point because they differ; it sends the reader to the drug page.

## (b) Judgement calls in the special columns

- Kidney: sildenafil sits under "lower dose, or a product or use not recommended" (Viagra lower start; Revatio no change). Phenylephrine uses the IV label line, not a penile-injection line. Flibanserin "little effect on levels" under "no important effect stated".
- Liver: tadalafil is in the top row because severe (C) is "not recommended or avoid". Phenylephrine "larger doses may be needed" is shortened to "weaker response" (no dosing advice in the lesson).
- Older adults: bremelanotide "Not established" goes under too few data. Avanafil and tadalafil under "no dose change for age stated".
- Under 18: sildenafil has its own row (Revatio from age 1; Viagra not indicated). The row is not an endorsement; the long-term death signal is kept in the cell.
- Pregnancy: no entry uses a "benefit outweighs risk" line. Yohimbine ("avoid") and bremelanotide ("stop if pregnancy is suspected") under "Avoid or stop". Sildenafil, tadalafil and phenylephrine under "limited data; no drug-linked risk shown". Flibanserin under too few human data.

## (c) Possible errors, gaps or contradictions in the entries (not changed)

1. avanafil, sildenafil, tadalafil, vardenafil, `mechanism` / `dose`: nothing says sexual stimulation is needed or that desire is not raised.
2. sildenafil `monitoring`: "Vision, hearing and prolonged erections" only. The other three add "**caution** with sickle cell disease, myeloma, leukaemia, penile deformity, or past NAION. Not recommended in retinitis pigmentosa". Sildenafil has none of these cautions anywhere.
3. avanafil, sildenafil, tadalafil, vardenafil `effects.serious`: "Sudden hearing loss" has no action, unlike "**Sudden vision loss** (possible NAION): stop and seek care".
4. tadalafil `boxed`: [] while `notes` says Opsynvi "carries a boxed warning for fetal harm" and `brands` includes Opsynvi.
5. yohimbine `dose.notes`: "avoid in older people, in people with a psychiatric diagnosis, and in heart or kidney patients with past gastric or duodenal ulcer; do not use in kidney disease." The "heart or kidney patients with past ... ulcer" grouping reads as garbled; check the source.
6. flibanserin `interactions`: "Strong CYP2C19 inhibitors may raise levels; the label's examples include proton pump inhibitors, SSRIs, benzodiazepines and antifungals." Those whole classes are not strong CYP2C19 inhibitors; if this is the label's wording, the entry might say so more carefully.
7. flibanserin `boxed`: the three strings never name the harm (hypotension and syncope); only `summary` does.
8. tadalafil `interactions`, heart line: a lower blood pressure limit only ("BP below 90/50"), with "uncontrolled ... blood pressure"; no upper figure. Avanafil gives above 170/100 while sildenafil and vardenafil give above 170/110 (probably true label differences).
9. phenylephrine `profile`: cardiac M and interact M, although the entry lists hypertensive crisis, heart attack and intracranial bleeding, and several pressor interactions. Worth a second look.
10. sildenafil `indications.other`: "Women (8-week RCT): no improvement in 28% vs 73% on placebo" is easy to misread as a 28% improvement rate.
11. sildenafil `interactions`: the heart line says "Heart caution" where the other three say "not recommended" (probably label wording).

## (d) Mnemonics: suggested topic and one-sentence fact

| id | phrase | topic | fact |
|---|---|---|---|
| sx-mn-1 | Heart, Eyes, Pills | monitoring | Before a PDE-5 inhibitor, check fitness for sexual activity, past NAION or retinal disease, and medicines such as nitrates, riociguat, alpha-blockers and CYP3A4 inhibitors. |
| sx-mn-2 | See, Hear, Clock | emergency | Sudden loss of sight or hearing, or an erection over 4 hours, needs care at once. |
| sx-mn-3 | Short, Long, Unknown | interactions | In a life-threatening emergency the nitrate wait is at least 12 hours after avanafil and 48 hours after tadalafil, with no safe interval established for sildenafil or vardenafil. |
| sx-mn-4 | Drink, Inhibitor, Liver | boxed | Flibanserin's box covers alcohol timing, moderate or strong CYP3A4 inhibitors and liver impairment. |
| sx-mn-5 | Queasy, Pressed, Patchy | sidefx | Bremelanotide commonly causes nausea, briefly raises blood pressure and can darken the skin. |
| sx-mn-6 | Jumpy Pulse, Mystery Pills | sidefx | Yohimbine can cause anxiety and panic and raise blood pressure, and supplement content is unreliable. |
