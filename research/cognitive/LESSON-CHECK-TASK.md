You are the independent checker of a new Learn lesson for the PsychDrugs app (study aid for psychiatry residents and nurses): "Cognitive enhancers and anti-amyloid drugs". Do NOT edit any file except your report. Do NOT use git or the web.

The lesson is built by /home/claude/pd-dev/tools/learn/pass3_cognitive.js and is already written, as a draft, into /tmp/cog/app/data/learn.js (window.PD_LEARN.classes.cognitive). Dump it to read it:
`cd /tmp/cog/app && node -e 'global.window={};require("./data/learn.js");console.log(JSON.stringify(window.PD_LEARN.classes.cognitive,null,1))' > /tmp/cog/lesson.json`
The ONLY allowed source of facts is the 7 usable reviewed entries (tacrine and aducanumab are historical and must not be used) in /tmp/cog/entries.json (helper: `PD_APP=/tmp/cog/app node /tmp/mn/show.js <drug id> [field]`, `PD_APP=/tmp/cog/app node /tmp/mn/show.js grep '<regex>' cognitive`).

Check EVERY item against the entries named in its `from` / `drugs` list, one by one:
- boxed card (which drugs, wording), the 10 must-know points (every hidden word and number), tags, familyRule, receptor rows;
- all questions (test, monitoring, interactions, cases): is the keyed answer right and the ONLY right one among the four? is each "why not" line true of that option according to its entry? any option that gives the answer away by length or form?
- monitoring tracks (every step), interaction pairs (direction, size, action), all 5 special columns (each of the 7 drugs: does its heading match the entry's own wording? "benefit outweighs risk" decides; "not established" alone goes under too few data);
- the 6 mnemonics (letters, facts, honesty of the note).
Classify each finding: ERROR (wrong fact, wrong key, wrong number, wrong drug), OVERSTATED (says more than the entry, or "all" where some), GAP (a safety point in the entries that the lesson should not omit where it speaks of that topic, or a line that could read as "safe"), STYLE (unclear, em dash, American spelling, textbook-like). Also flag anything worded as a treatment recommendation rather than a study question.

Write /home/claude/pd-dev/research/cognitive/lesson-check.md: one line per finding: `<item id or part> | ERROR/OVERSTATED/GAP/STYLE | what, with the entry field quoted | proposed exact wording`. Then the number of items checked and a list of items with no problem. Final message: counts per class and the five most important findings.
