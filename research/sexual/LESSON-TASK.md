# Task: draft the Learn lesson "Drugs for sexual disorders" for the PsychDrugs app

PsychDrugs is a study aid for psychiatry residents, students and nurses. You write ONE new file:
`/home/claude/pd-dev/tools/learn/pass3_sexual.js`, modelled line by line on
`/home/claude/pd-dev/tools/learn/pass3_cognitive.js` (the model for a small class: 7 drugs in 3 groups) and `pass3_sideeffect.js` (the newest builder; read both whole first).
Do not edit any other file in /home/claude/pd-dev or /home/claude/psychdrugs. Do not use git. No web access is needed or allowed:
**every fact must come from the 8 reviewed entries** in `/tmp/sx/entries.json` (class `sexual`; groups:
pde5 = avanafil, sildenafil, tadalafil, vardenafil;
other = phenylephrine, yohimbine;
desire = bremelanotide, flibanserin).
Helper: `PD_APP=/tmp/sx/app node /tmp/mn/show.js <drug id> [field]` prints an entry; `PD_APP=/tmp/sx/app node /tmp/mn/show.js list sexual` lists the drugs with levels.

Test by running, from `/tmp/sx/app` (a private copy of the app; never run the builder in /home/claude/psychdrugs or in /tmp/se/app):
`cd /tmp/sx/app && node /home/claude/pd-dev/tools/learn/pass3_sexual.js` until it prints `ok 8 drugs, N questions`.

## What the lesson holds (same shapes and counts as the model builders)
- ID `sexual`, title TP `Drugs for sexual disorders`, id prefix `sx-` (`sx-mk-01`, `sx-q-01`, `sx-case-01`, `sx-mn-1`, and the part-question prefixes of the model with `sx` in place of `cg`). Whole class: no `cls`, `groups`, `label`, `drillAlso`, no depots part; `rxActs:true`.
- `boxed` card: which entries carry a US boxed warning and what each says (computed check `same('boxed', ...)`), which have none. Word `sharedLabel` honestly (probably "No shared box"; read each entry's `boxed`, and for flibanserin say exactly what the entry says about the box and the REMS today).
- 10 must-know points with `{{hidden}}` key words (5 to 8 per point), each from named entries. Choose the 10 that matter most; cover at least:
  1. how PDE-5 inhibitors work as the entries state it (they need sexual stimulation; they do not raise desire);
  2. nitrates and riociguat (and nitrites, "poppers", if an entry says so): contraindicated, and the waiting times after each drug before a nitrate can be given in an emergency, exactly as each entry gives them;
  3. what sets the four PDE-5 inhibitors apart (onset, duration, food, daily dosing, other approved uses: BPH, pulmonary hypertension), as the entries give it;
  4. alpha-blockers, blood pressure, and CYP3A4 inhibitors (dose limits as the entries give them); vardenafil and QT if stated;
  5. rare but serious: priapism (an erection lasting over 4 hours is an emergency), sudden loss of vision (NAION), sudden hearing loss: stop and seek help at once;
  6. the cardiovascular check before prescribing: who should not have sex or the drug, as the entries word it;
  7. antidepressant and antipsychotic sexual side effects: what the entries say the evidence is for sildenafil and the others (men, women), and that this use is off-label;
  8. priapism as an emergency: psychiatric drugs that cause it if the entries name them (trazodone and others), intracavernosal phenylephrine is given by urology or the emergency team with monitoring; NO doses;
  9. low sexual desire in women: flibanserin (daily, at bedtime; alcohol; CYP3A4 inhibitors contraindicated; sedation, hypotension, syncope; who it is approved for now) against bremelanotide (as needed, injection; nausea; a transient rise in blood pressure; skin darkening; naltrexone);
  10. yohimbine: what it is, its weak evidence, and its psychiatric and cardiovascular effects (anxiety, panic, raised blood pressure, mania or psychosis if stated), and supplement quality if stated.
  You may merge or split these to reach exactly 10. Keep each point short.
- 23 test questions: 5 `pre`, 10 `post` (every must-know point has at least one post question via `mk`), 8 `retest`. Four options, one right, a "why not" line for each wrong option that says what it IS true of. Options alike in length and form; the right answer must not be the longest option in more than about 30% of questions. With 8 drugs, do not ask the same fact twice in different words.
- Parts with their own questions as in the model: `monitoring` (about 5 or 6 tracks, for example before a PDE-5 inhibitor, during PDE-5 treatment and warning signs, flibanserin, bremelanotide, yohimbine, priapism pathway; a track may carry `head:[a,b]`), `interactions` (about 12 to 18 pairs; only pairs the entries state), `special` (5 columns: kidney, liver, older adults, under 18, pregnancy; EVERY one of the 8 drugs appears exactly once per column; the heading follows the entry's own wording: a "benefit outweighs risk" line decides the heading, "safety not established" alone goes under too few data), `cases` (profile cases with a two-level gap, built with the K helper; dims cardiac, interact, ae, burden; as many as the levels honestly allow; if fewer than 6 are possible say so in the notes), `mnemonics` (6 NEW ones written by you from the entries, kind `app`; the phrase's capital letters must match the letters, each line starts with its letter; no book or published mnemonics; nothing that equals a phrase already in data/learn.js or data/mnemonics.js of /tmp/sx/app: check by reading those files), `receptors` rows (only targets the entries state; `rxActs:true`).
- `tags`, `familyRule`, and the computed checks at the end (`same(...)` claims: group membership, counts, boxed list, and every claim that depends on profile levels). Add a check for every list of drugs you state.
- Keep the `--live`, `--force`, `--keep` handling and the banned-text check exactly as in the model.

## Rules
- Own plain words, short sentences, British spelling as in the entries, no em dashes, no textbook names. Numbers exactly as the entry gives them, with its hedge.
- Study aid: questions ask what a label or entry says, never "what would you prescribe". Profile cases are worded as study questions and name no patient ("Looking only at ... in the app's profiles, which of these four ...").
- Labelled ordinary doses and limits that the entries give may be stated. **Emergency lines carry no treatment doses** (priapism, chest pain after a PDE-5 inhibitor, severe hypotension or syncope, overdose): signs, first actions and the standard treatments by name, then "call for senior help and follow the hospital protocol". The phenylephrine entry gives doses on its page; the lesson does not repeat them.
- Respectful, clinical wording about sex, gender and sexual orientation. Say "men" and "women" only where the label or trial did; otherwise "people" or "patients".
- Do not invent a fact to fill a gap. If the entries do not support a part, leave that item out and say so. Drugs of other classes (trazodone, bupropion, nitrates, alpha-blockers, naltrexone) may be named only where one of the 8 entries names them.
- Safety wording must be complete: never leave a line that reads as "safe".

## Also write `/home/claude/pd-dev/research/sexual/lesson-notes.md`
Sections: (a) points you were unsure of; (b) judgement calls in the special columns; (c) possible errors, gaps or contradictions you noticed in the ENTRIES (not changed; be specific: drug, field, quote); (d) for each of your 6 mnemonics a suggested topic (one of boxed, emergency, sidefx, interactions, monitoring, names, use, special, science, symptoms) and a one-sentence fact.

Final message: the `ok` line, counts per part, and section (c) in short.
