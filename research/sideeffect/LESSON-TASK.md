# Task: draft the Learn lesson "Drugs for psychotropic side effects" for the PsychDrugs app

PsychDrugs is a study aid for psychiatry residents, students and nurses. You write ONE new file:
`/home/claude/pd-dev/tools/learn/pass3_sideeffect.js`, modelled line by line on
`/home/claude/pd-dev/tools/learn/pass3_substance.js` and `pass3_stimulants.js` (read both whole first; they are the models for a class of about 20 drugs in 5 groups).
Do not edit any other file in /home/claude/pd-dev or /home/claude/psychdrugs. Do not use git. No web access is needed or allowed:
**every fact must come from the 26 reviewed entries** in `/tmp/se/entries.json` (class `sideeffect`; groups:
achol = benztropine, biperiden, trihexyphenidyl, physostigmine;
ah = cyproheptadine, diphenhydramine, doxylamine, hydroxyzine, promethazine;
da = amantadine, bromocriptine, carbidopa-levodopa, pramipexole, rasagiline, ropinirole, safinamide;
vmat2 = deutetrabenazine, tetrabenazine, valbenazine;
nms = dantrolene; nausea = dronabinol, ondansetron; wt = metformin, orlistat, phentermine-topiramate, semaglutide).
Nabilone and reserpine are historical and are left out by the filter: do not teach them.
Helper: `PD_APP=/tmp/se/app node /tmp/mn/show.js <drug id> [field]` prints an entry; `PD_APP=/tmp/se/app node /tmp/mn/show.js list sideeffect` lists the drugs with levels.

Test by running, from `/tmp/se/app` (a private copy of the app; never run the builder in /home/claude/psychdrugs):
`cd /tmp/se/app && node /home/claude/pd-dev/tools/learn/pass3_sideeffect.js` until it prints `ok 26 drugs, N questions`.

## What the lesson holds (same shapes and counts as the model builders)
- ID `sideeffect`, title TP `Drugs for psychotropic side effects`, id prefix `se-` (`se-mk-01`, `se-q-01`, `se-case-01`, `se-mn-1`, and the part-question prefixes of the model with `se` in place of `su`). Whole class: no `cls`, `groups`, `label`, `drillAlso`, no depots part; `rxActs:true`.
- `boxed` card: which entries carry a US boxed warning and what each says (with a computed check `same('boxed', ...)`), which have none. Use `sharedLabel` honestly (the boxes here are unrelated: the three VMAT2 inhibitors, dantrolene, promethazine, metformin, semaglutide; read each entry's `boxed` and word it truly, for example valbenazine's box may concern Huntington disease only).
- 10 must-know points with `{{hidden}}` key words (5 to 8 per point), each from named entries. Choose the 10 that matter most; cover at least:
  1. which drug group answers which movement side effect, as the entries state it (acute dystonia: injected anticholinergic or diphenhydramine; parkinsonism: anticholinergic or amantadine; akathisia: what the entries say works and does not; tardive dyskinesia: VMAT2 inhibitors, and that anticholinergics do not help it or can worsen it if an entry says so);
  2. anticholinergic effects and toxicity (dry mouth, blurred vision, constipation and ileus, urinary retention, confusion and delirium, fast heart rate, overheating), who is at risk (older adults, dementia, glaucoma, prostate, clozapine and other anticholinergic drugs), misuse of trihexyphenidyl if its entry says so, and not stopping abruptly if stated;
  3. physostigmine for anticholinergic delirium: what it is, the dangers the entry states (slow pulse, seizures, asystole with tricyclic overdose or wide QRS), and its supply status;
  4. sedating antihistamines: anticholinergic burden, older adults (Beers if stated), hydroxyzine and QT, promethazine's two boxed warnings (tissue injury by injection, never under 2 years), diphenhydramine in overdose;
  5. cyproheptadine: serotonin syndrome use and its limits, and that it can blunt serotonergic antidepressants if the entry says so;
  6. dopaminergic drugs: psychosis, hallucinations, impulse control disorders, sudden sleep, orthostatic hypotension; never stop abruptly (a state like NMS); amantadine kidney dosing and its psychiatric effects; bromocriptine as an ergot (valves, fibrosis, hypertension after childbirth as the entry states);
  7. MAO-B inhibitors (rasagiline, safinamide): which psychiatric drugs are contraindicated or need a gap, tyramine wording as the entries give it;
  8. VMAT2 inhibitors: the boxed depression and suicidality warning and which label it applies to, QT, parkinsonism, sleepiness, CYP2D6 (dose limits as the entries give them), the MAOI and reserpine rules, never two VMAT2 inhibitors together;
  9. NMS drugs: dantrolene (liver box for the capsules, weakness, the calcium channel blocker caution if stated, evidence level as the entry words it) and bromocriptine, both only beside stopping the offending drug and supportive care;
  10. weight and nausea drugs: metformin (eGFR check, lactic acidosis box, B12), semaglutide (thyroid C-cell box, pancreatitis, gallbladder, slower stomach emptying and what that means for oral drugs or anaesthesia if stated), phentermine-topiramate (pregnancy, REMS), orlistat (interactions with psychotropics as the entry states), ondansetron (QT, serotonin syndrome, constipation with clozapine), dronabinol (psychiatric effects, the alcohol-containing solution and disulfiram or metronidazole if stated).
  You may merge or split these to reach exactly 10. Keep each point short.
- 23 test questions: 5 `pre`, 10 `post` (every must-know point has at least one post question via `mk`), 8 `retest`. Four options, one right, a "why not" line for each wrong option that says what it IS true of. Options alike in length and form; the right answer must not be the longest option in more than about 30% of questions.
- Parts with their own questions as in the model: `monitoring` (about 8 tracks, for example anticholinergics, antihistamines, dopamine agonists and levodopa, amantadine, MAO-B inhibitors, VMAT2 inhibitors, NMS drugs, weight drugs, antiemetics; a track may carry `head:[a,b]`), `interactions` (about 20 to 26 pairs; only pairs the entries state), `special` (5 columns: kidney, liver, older adults, under 18, pregnancy; EVERY one of the 26 drugs appears exactly once per column; the heading follows the entry's own wording: a "benefit outweighs risk" line decides the heading, "safety not established" alone goes under too few data), `cases` (profile cases with a two-level gap, built with the K helper; dims anticholinergic, sedation, cardiac, psych, interact; make as many as the levels honestly allow, at least 6), `mnemonics` (6 NEW ones written by you from the entries, kind `app`; the phrase's capital letters must match the letters, each line starts with its letter; no book or published mnemonics, so NOT "red as a beet, dry as a bone ..." (already on the Mnemonics page as a classic), not SLUDGE, not FEVER; nothing that equals a phrase already in data/learn.js or data/mnemonics.js of /tmp/se/app: check by reading those files), `receptors` rows (only targets the entries state; `rxActs:true`).
- `tags`, `familyRule`, and the computed checks at the end (`same(...)` claims: group membership, counts, boxed list, and every claim that depends on profile levels such as "rated high for anticholinergic burden"). Add a check for every list of drugs you state.
- Keep the `--live`, `--force`, `--keep` handling and the banned-text check exactly as in the model.

## Rules
- Own plain words, short sentences, British spelling as in the entries, no em dashes, no textbook names. Numbers exactly as the entry gives them, with its hedge.
- Study aid: questions ask what a label or entry says, never "what would you prescribe". Profile cases are worded as study questions and name no patient ("Looking only at ... in the app's profiles, which of these four ...").
- Labelled ordinary doses and limits that the entries give may be stated. **Emergency and overdose lines carry no treatment doses** (acute laryngeal dystonia, NMS, serotonin syndrome, anticholinergic delirium, malignant hyperthermia, overdose): signs, first actions and the standard treatments by name, then "call for senior help and follow the hospital protocol or poison centre". The dantrolene and physostigmine entries give doses on their pages; the lesson does not repeat them.
- Do not invent a fact to fill a gap. If the entries do not support a part (for example no two-level gap on a dimension), leave that item out and say so. Propranolol, benzodiazepines, mirtazapine and other drugs of other classes may be named only where one of the 26 entries names them.
- Safety wording must be complete: never leave a line that reads as "safe".

## Also write `/home/claude/pd-dev/research/sideeffect/lesson-notes.md`
Sections: (a) points you were unsure of; (b) judgement calls in the special columns; (c) possible errors, gaps or contradictions you noticed in the ENTRIES (not changed; be specific: drug, field, quote); (d) for each of your 6 mnemonics a suggested topic (one of boxed, emergency, sidefx, interactions, monitoring, names, use, special, science, symptoms) and a one-sentence fact.

Final message: the `ok` line, counts per part, and section (c) in short.
