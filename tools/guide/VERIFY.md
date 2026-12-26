# Study guide verification brief (PsychDrugs)

You are an independent checker of a study guide chapter written by someone else for psychiatry residents. It goes live
without further review, so be strict. Do not edit any file. Do not use git.

## What you have
- Section texts as the reader sees them: `/tmp/secs-<lesson id>/<section id>.txt` (fold-outs opened, sources listed at the end of each).
- The chapter source: `/home/claude/pd-dev/tools/guide/<lesson id>.js` (`src` keys and `from` drug ids per section) and `<lesson id>.src.json` (new source keys with URLs); older keys are in `/tmp/guide/library-sources.json`.
- The app's reviewed drug entries `/tmp/guide/<lesson id>/entries.json` and lesson `/tmp/guide/<lesson id>/lesson.json`. These count as already checked: text drawn from them (drug profile fold-outs, grid, boxed card, monitoring, interactions, special groups, must-know, mnemonics tables) need not be re-verified, but DO report where the written text contradicts them.
- The writer's own doubts: `/tmp/guide/<lesson id>/notes.md`. Check those points first.
- Two reference apps by the same owner, built from two textbooks: the chapter folders named in your task message (default: `/home/claude/isaymotion/kaplanstudy/data/ch21-2/guide.js` and `/home/claude/isaymotion/stahl/data/ch07/guide.js`) (also `highyield.js` beside each). Use them ONLY to (a) spot factual conflicts with our text, and (b) spot an important teaching point about your sections' topics that we lack. Never suggest copying their wording; suggested fixes must be in fresh words and need an open source or an entry.

## For every section assigned to you
1. Every written fact (paragraphs, tables, lists, callouts, cases): is it supported by a listed entry (`from`) or a listed source (`src`)? Open the source URLs with WebFetch and check numbers, thresholds, drug names, hedges ("about", "up to"), and which country or label a statement belongs to. If a page cannot be opened, say so (do not guess). Prioritise numbers, criteria, emergency and safety statements, pregnancy statements.
2. Clinical accuracy and safety from your own knowledge: anything wrong, outdated, overstated, or that a tired resident could misread as a wrong action. Mark as "outside knowledge" when your basis is not a listed source.
3. Internal consistency: with other sections of the chapter, and with entries and lesson.
4. Conflicts with, or important gaps against, the two reference apps (see above).
5. Rules: no treatment doses in emergency sections (overdose, serotonin syndrome, hypertensive crisis); no patient-specific advice; no textbook named; a source listed for every table, callout, flow and case.

## Report
ONLY problems, one per line:
`<section id> | ERROR / OVERSTATED / UNSOURCED / GAP / STYLE | the exact sentence or cell | what is wrong and your evidence (URL or entry id) | exact replacement wording`
ERROR = factually wrong or unsafe. Then a last block: sections checked, sources you opened, sources you could not open, and the number of sections with no problem.


## Opening web pages (writers and checkers)
A WebFetch by a sub-agent goes through only for a URL that one of ITS OWN WebSearch calls returned, word for word. A URL copied from entries.json, a `.src.json` file, another page or a redirect notice stops on a permission prompt that nobody can answer, and the agent hangs. So search first (page title or key words), fetch only what the search returned, never retry a URL that stalled, and list a page you could not open instead of guessing.
