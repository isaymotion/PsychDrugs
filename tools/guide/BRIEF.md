# Study guide drafting brief (PsychDrugs)

You write ONE study guide chapter for psychiatry residents, as a data file for the PsychDrugs app.
The model to copy in shape, tone and depth is `/home/claude/pd-dev/tools/guide/antipsychotics.js`. Read it all first.

## What you are given
- `/tmp/guide/<lesson id>/entries.json`: the reviewed drug entries (the app's own text, already checked). Main source of drug facts.
- `/tmp/guide/<lesson id>/lesson.json`: the reviewed lesson (boxed card, must-know points, receptors, monitoring tracks, interactions, special groups, cases, mnemonics). The guide draws these in by itself through the automatic blocks below, so do not retype them.
- `/tmp/guide/library-sources.json`: source keys that already exist (`key: [label, url]`). Reuse a key when it fits.
- Your task message: the lesson id and the outline (section ids, titles, what each must cover).

## Output (three files)
1. `/home/claude/pd-dev/tools/guide/<lesson id>.js`: same helpers and shape as the model (`p, h, li, defs, call, tb, flow, cs, S`). Use `S(` for every section, never `N(`. `cls` is the lesson id. Include `intro` (2 or 3 sentences) and 5 `objectives`.
2. `/home/claude/pd-dev/tools/guide/<lesson id>.src.json`: `{ "key": ["Label: short description", "https://..."] }` for every NEW source key you use. Keys: short, lower case, letters and digits, prefixed so they cannot clash (given in your task).
3. `/tmp/guide/<lesson id>/notes.md`: (a) every statement that rests on an abstract only, or on one reading you are not sure of; (b) topics you left out because no open source could be opened; (c) possible errors or gaps you noticed in the drug entries (do NOT fix entries); (d) anything where sources disagree.

Check your work with (run from the app folder, repeat until it prints OK):
`cd /home/claude/psychdrugs && node ../pd-dev/tools/guide/build_guides.js --check <lesson id>`
Do not run the builder without `--check`. Do not edit any file other than your three. Do not use git.

## Content rules (fixed, from the owner)
- **Own words only. No textbook text, and never name Kaplan, Sadock or Stahl.** Do not reproduce wording from any source; state facts plainly in new sentences.
- **Every fact has a source.** A fact found in the entries: put the drug id in the section's `from` list. Anything else (mechanism models, guidelines, criteria, numbers, management steps): cite an OPEN source you actually opened with WebFetch in this session, and put its key in `src`. Prefer: PMC full texts, DailyMed and FDA labels, NICE, CANMAT, APA, WHO, MHRA, Cochrane, national poison-centre or toxicology pages, StatPearls. NCBI Bookshelf and PubMed pages often fail with a bot check: then use a key from `library-sources.json` only for the general fact it was already used for, or find a PMC page. Never cite a page you could not open. Never invent a URL.
- If you cannot source a point, leave it out and list it in notes.md (b).
- Numbers exactly as the source gives them, with its hedge ("about", "up to"). No arithmetic of your own.
- Label models as models (for example why response is delayed).
- Where labels differ by country, say which label (US label unless the entry says otherwise).
- Study aid, not a prescribing tool: no patient-specific advice. In emergencies (overdose, serotonin syndrome, hypertensive crisis) give recognition and principles, name the standard treatments, but **no treatment doses**; always include "call for senior help, follow the hospital protocol or poison centre".
- Drug links: `[[id]]`, or `[[^id]]` for a capital first letter. Only ids in entries.json, and antipsychotic or other ids only if you have checked they exist as reviewed entries (the checker rejects unknown ids). Name other drugs in plain text.
- Do not write profile text for historical entries (`historical: true`); you may mention them in one line as history.
- Entries with `nonus: true` are in use outside the US: include them; the app tags them.

## Style
- Short plain sentences a tired first-year resident can follow. British spelling (haematology, oedema, anaemia), "QT", "ECG". No em dashes (the checker rejects them); use commas, colons or full stops.
- `**bold**` for the few words to remember. No headings inside paragraphs.
- Each section: 60 to 350 words of your own text, usually 1 or 2 paragraphs plus ONE table, list, flow or definition list, and often one callout (`key`, `pearl`, `exam`, `caution`, `emergency`). 4 to 8 short cases (`cs(text, point)`) across the chapter, worded as study questions, never as advice for a real patient.
- Section titles like the model: plain and specific ("Hyponatraemia: who and when", not "Electrolytes").
- 25 to 35 sections in 5 parts, about 4,500 to 6,500 words of written text, unless the task message gives another size (a whole class can need 40 or more sections).

## Automatic blocks (drawn by the app from reviewed data; give them a short lead-in paragraph)
- `{type:'families'}`: table of groups and drugs in this lesson.
- `{type:'grid',caption:'...'}`: the side-effect level grid.
- `{type:'drugs',group:'<group id>',not:[ids]}` or `{type:'drugs',ids:[...]}`: fold-out profile for each drug (mechanism, uses, boxed, dose, key points). Use `ids` to split a big group into sensible sets.
- `{type:'boxed'}`, `{type:'receptors',caption:'...'}`, `{type:'interactions',caption:'...'}`, `{type:'special'}`, `{type:'mustknow'}`, `{type:'mnemonics'}`.
- `{type:'monitoring',tracks:[ids]}`: the track ids are in lesson.json `monitoring.tracks[].id`. Use each track once, in the section where it belongs.
Do not use `pathways`, `depots` or `short` (antipsychotics only).

## Before you finish
Re-read every section against its sources once more. Check each table cell. Run the checker. Then write notes.md.
Your final message: number of sections, number of new sources, and the three most important points from notes.md.


## Opening web pages (writers and checkers)
A WebFetch by a sub-agent goes through only for a URL that one of ITS OWN WebSearch calls returned, word for word. A URL copied from entries.json, a `.src.json` file, another page or a redirect notice stops on a permission prompt that nobody can answer, and the agent hangs. So search first (page title or key words), fetch only what the search returned, never retry a URL that stalled, and list a page you could not open instead of guessing.
