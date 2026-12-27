# Task: draft the Learn lesson "Other medicines met in psychiatry" for the PsychDrugs app

PsychDrugs is a study aid for psychiatry residents, students and nurses. You write ONE new file:
`/home/claude/pd-dev/tools/learn/pass3_othermed.js`, modelled line by line on
`/home/claude/pd-dev/tools/learn/pass3_sexual.js` (the newest builder and the model for a small class: 8 drugs in 3 groups; read it whole first) and `pass3_cognitive.js` (7 drugs in 3 groups).
Do not edit any other file in /home/claude/pd-dev or /home/claude/psychdrugs. Do not use git. No web access is needed or allowed:
**every fact must come from the 6 reviewed entries** in `/tmp/om/entries.json` (class `othermed`; groups:
pain = cyclobenzaprine, lidocaine;
neuro = dextromethorphan-quinidine, nabiximols, riluzole;
cough = dextromethorphan).
Nabiximols carries `nonus` (not sold in the US): keep it, and say so where it matters.
Helper: `PD_APP=/tmp/om/app node /tmp/mn/show.js <drug id> [field]` prints an entry; `PD_APP=/tmp/om/app node /tmp/mn/show.js list othermed` lists the drugs with levels.

Test by running, from `/tmp/om/app` (a private copy of the app; never run the builder in /home/claude/psychdrugs):
`cd /tmp/om/app && node /home/claude/pd-dev/tools/learn/pass3_othermed.js` until it prints `ok 6 drugs, N questions`.

## What the lesson holds (same shapes and counts as the model builders)
- ID `othermed`, title TP `Other medicines met in psychiatry`, id prefix `om-` (`om-mk-01`, `om-q-01`, `om-case-01`, `om-mn-1`, and the part-question prefixes of the model with `om` in place of `sx`). Whole class: no `cls`, `groups`, `label`, `drillAlso`, no depots part; `rxActs:true`.
- `boxed` card: read each entry's `boxed`. If none of the six has a boxed warning, say so honestly (`sharedLabel` such as "No boxed warnings") and use the card for the warnings that matter although unboxed, each as its entry words it (computed check `same('boxed', ...)` on the list of drugs with and without a box).
- 10 must-know points with `{{hidden}}` key words (5 to 8 per point), each from named entries. Choose the 10 that matter most to a psychiatry resident; cover at least:
  1. why these six are in a psychiatry app at all: each one interacts with psychiatric drugs or causes psychiatric symptoms (one phrase per drug, from its summary);
  2. cyclobenzaprine is built like a tricyclic: MAOI rule, serotonin syndrome, anticholinergic effects, sedation, heart cautions, short-term use, older adults, as the entry states;
  3. dextromethorphan and MAOIs, and serotonin syndrome with serotonergic drugs (which the entries name);
  4. dextromethorphan misuse: what it looks like (as the entry says: can look like psychosis), what else is in the bottle if the entry says so, urine screen if stated;
  5. CYP2D6: dextromethorphan is a CYP2D6 substrate; quinidine blocks CYP2D6 (about 20-fold), which is the point of the combination, and what that does to OTHER drugs the patient takes (the entry's list: desipramine, paroxetine and so on, exactly as stated);
  6. dextromethorphan-quinidine: pseudobulbar affect, QT and heart checks before the first dose, contraindications as the entry lists them;
  7. the three dextromethorphan products are not interchangeable (cough syrup; with quinidine for pseudobulbar affect; with bupropion, a different page, for depression) only as far as the entries state it;
  8. lidocaine: patch rules (12 hours on), systemic toxicity signs (confusion, psychosis, seizures), the FDA warning on strong numbing creams, and what raises levels if stated;
  9. riluzole: ALS only; liver tests on the schedule the entry gives; neutropenia, lung disease and pancreatitis as stated; CYP1A2 (smoking, fluvoxamine if stated); not proven for OCD or depression;
  10. nabiximols: THC plus CBD, not sold in the US, psychiatric effects, contraindicated with a personal or family history of psychosis, driving, pregnancy and contraception as the entry states.
  You may merge or split these to reach exactly 10. Keep each point short (under about 85 words).
- 23 test questions: 5 `pre`, 10 `post` (every must-know point has at least one post question via `mk`), 8 `retest`. Four options, one right, a "why not" line for each wrong option that says what it IS true of. Options alike in length and form; the right answer must not be the longest option in more than about 30% of questions. With 6 drugs, do not ask the same fact twice in different words; ask about different fields (dose limits, timing rules, monitoring, interactions, special groups, evidence).
- Parts with their own questions as in the model: `monitoring` (about 5 or 6 tracks, for example `cyclo` cyclobenzaprine before and during; `dxm` before recommending or when a patient takes a cough medicine; `dxq` before and during dextromethorphan-quinidine with `head:[a,b]` if useful; `lido` lidocaine patch and toxicity signs; `ril` riluzole blood tests; `nab` nabiximols; a track may carry `head:[a,b]`), `interactions` (about 12 to 18 pairs; only pairs the entries state), `special` (5 columns: kidney, liver, older adults, under 18, pregnancy; EVERY one of the 6 drugs appears exactly once per column; the heading follows the entry's own wording: a "benefit outweighs risk" line decides the heading, "safety not established" alone goes under too few data), `cases` (profile cases with a two-level gap, built with the K helper; dims sedation, psych, cardiac, abuse, interact; as many as the levels honestly allow; if fewer than 6 are possible say so in the notes), `mnemonics` (6 NEW ones written by you from the entries, kind `app`; the phrase's capital letters must match the letters, each line starts with its letter; no book or published mnemonics; nothing that equals a phrase already in data/learn.js or data/mnemonics.js of /tmp/om/app: check with grep), `receptors` rows (only targets the entries state: sodium channels, NMDA, sigma-1, CYP2D6 for quinidine is an enzyme and may be a row only if the model allows enzymes; CB1/CB2 only if the nabiximols entry states them; `rxActs:true`).
- `tags`, `familyRule`, and the computed checks at the end (`same(...)` claims: group membership, counts, boxed list, and every claim that depends on profile levels). Add a check for every list of drugs you state.
- Keep the `--live`, `--force`, `--keep` handling and the banned-text check exactly as in the model.

## Rules
- Own plain words, short sentences, British spelling as in the entries, no em dashes, no textbook names. Numbers exactly as the entry gives them, with its hedge.
- Study aid: questions ask what a label or entry says, never "what would you prescribe". Profile cases are worded as study questions and name no patient ("Looking only at ... in the app's profiles, which of these four ...").
- Labelled ordinary doses and limits that the entries give may be stated. **Emergency lines carry no treatment doses** (serotonin syndrome, local anaesthetic toxicity, overdose of cyclobenzaprine or dextromethorphan, torsade de pointes, acute psychosis on a cannabinoid): signs, first actions and the standard treatments by name only if the entry names them, then "call for senior help and follow the hospital protocol or poison centre".
- Do not invent a fact to fill a gap. If the entries do not support a part, leave that item out and say so. Drugs of other classes (MAOIs, SSRIs, bupropion, tricyclics, thioridazine, fluvoxamine) may be named only where one of the 6 entries names them.
- Safety wording must be complete: never leave a line that reads as "safe".

## Also write `/home/claude/pd-dev/research/othermed/lesson-notes.md`
Sections: (a) points you were unsure of; (b) judgement calls in the special columns; (c) possible errors, gaps or contradictions you noticed in the ENTRIES (not changed; be specific: drug, field, quote); (d) for each of your 6 mnemonics a suggested topic (one of boxed, emergency, sidefx, interactions, monitoring, names, use, special, science, symptoms) and a one-sentence fact.

Final message: the `ok` line, counts per part, and section (c) in short.
