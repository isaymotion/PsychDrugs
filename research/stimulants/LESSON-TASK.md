# Task: draft the Learn lesson "Stimulants and wake-promoting drugs" for the PsychDrugs app

PsychDrugs is a study aid for psychiatry residents, students and nurses. You write ONE new file:
`/home/claude/pd-dev/tools/learn/pass3_stimulants.js`, modelled line by line on
`/home/claude/pd-dev/tools/learn/pass3_hypnotics.js` (read it whole first; also skim `pass3_anxiolytics.js` for a class with more drugs).
Do not edit any other file in /home/claude/pd-dev or /home/claude/psychdrugs. Do not use git. No web access is needed or allowed:
**every fact must come from the 20 reviewed entries** in `/tmp/stim/entries.json` (class `stimulants`; groups mph, amph, wake, nonstim, anorectic).
Helper: `node /tmp/mn/show.js <drug id> [field]` prints an entry; `node /tmp/mn/show.js list stimulants` lists the drugs with levels.

Test by running, from `/tmp/stim/app` (a private copy of the app; never run the builder in /home/claude/psychdrugs):
`cd /tmp/stim/app && node /home/claude/pd-dev/tools/learn/pass3_stimulants.js` until it prints `ok 20 drugs, N questions`.

## What the lesson holds (same shapes and counts as the hypnotics builder)
- ID `stimulants`, title TP `Stimulants and wake-promoting drugs`, id prefix `st-` (`st-mk-01`, `st-q-01`, `st-case-01`, `st-mn-1`, and the part-question prefixes of the model with `st` in place of `hy`).
- `boxed` card: which entries carry a US boxed warning and what each says (with a computed check `same('boxed', ...)`), which have none. Use `sharedLabel` honestly (a shared box only if every boxed entry says the same thing).
- 10 must-know points with `{{hidden}}` key words (5 to 8 per point), each from named entries. Cover at least: the stimulant boxed warning on abuse, misuse and addiction; heart and blood pressure cautions and what labels ask before starting; psychiatric effects (psychosis, mania, tics, aggression) as the entries state; growth and appetite in children; MAOI contraindication and serotonin syndrome lines; methylphenidate versus amphetamine differences the entries state (including the prodrugs lisdexamfetamine and serdexmethylphenidate); atomoxetine (boxed suicidality, liver, CYP2D6); viloxazine and centanafadine; the alpha-2 agonists (clonidine ER, guanfacine ER: blood pressure, sedation, do not stop abruptly); modafinil and armodafinil (rash, contraception interaction); solriamfetol, pitolisant, oveporexton; caffeine; the anorectics. Choose the 10 that matter most. Mazindol is not sold in the US (`nonus`).
- 23 test questions: 5 `pre`, 10 `post` (every must-know point has at least one post question via `mk`), 8 `retest`. Four options, one right, a "why not" line for each wrong option that says what it IS true of. Options alike in length and form; the right answer must not be the longest option in more than about 30% of questions.
- Parts with their own questions as in the model: `monitoring` (about 6 to 8 tracks, for example stimulants, atomoxetine, alpha-2 agonists, wake agents, growth in children, stopping, anorectics; a track may carry `head:[a,b]`), `interactions` (about 16 to 20 pairs), `special` (5 columns: kidney, liver, older adults, under 18, pregnancy; EVERY one of the 20 drugs appears exactly once per column; the heading follows the entry's own wording: a "benefit outweighs risk" line decides the heading, "safety not established" alone goes under too few data), `cases` (profile cases with a two-level gap, built with the K helper; dims abuse, appetite, insomnia, cardio, interact), `mnemonics` (6 NEW ones written by you from the entries, kind `app`; the phrase's capital letters must match the letters, each line starts with its letter; no book or published mnemonics; nothing that equals a phrase already in data/learn.js or data/mnemonics.js: check with `node /tmp/mn/show.js grep`-style reading of those files), `receptors` rows (only targets the entries state; `rxActs:true`).
- `tags`, `familyRule`, and the computed checks at the end (`same(...)` claims: group membership, counts, boxed list, and every claim that depends on profile levels such as "rated none for misuse"). Add a check for every list of drugs you state.
- Keep the `--live`, `--force`, `--keep` handling and the banned-text check exactly as in the model.

## Rules
- Own plain words, short sentences, British spelling as in the entries, no em dashes, no textbook names. Numbers exactly as the entry gives them, with its hedge.
- Study aid: questions ask what a label or entry says, never "what would you prescribe". Profile cases are worded as study questions.
- Do not invent a fact to fill a gap. If the entries do not support a part (for example no two-level gap on a dimension), leave that item out and say so.
- Safety wording must be complete: never leave a line that reads as "safe".

## Also write `/home/claude/pd-dev/research/stimulants/lesson-notes.md`
Sections: (a) points you were unsure of; (b) judgement calls in the special columns; (c) possible errors, gaps or contradictions you noticed in the ENTRIES (not changed; be specific: drug, field, quote); (d) for each of your 6 mnemonics a suggested topic (one of boxed, emergency, sidefx, interactions, monitoring, names, use, special, science, symptoms) and a one-sentence fact.

Final message: the `ok` line, counts per part, and section (c) in short.
