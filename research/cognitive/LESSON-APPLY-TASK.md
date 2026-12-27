Apply the checker's findings to the draft lesson builder `/home/claude/pd-dev/tools/learn/pass3_cognitive.js` (PsychDrugs study app, lesson "Cognitive enhancers and anti-amyloid drugs").
Read: `/home/claude/pd-dev/research/cognitive/lesson-check.md` (18 findings, each with proposed wording), `/home/claude/pd-dev/research/cognitive/LESSON-TASK.md` (the rules of the lesson), the builder, and for each finding the entry it quotes (`PD_APP=/tmp/cog/app node /tmp/mn/show.js <drug id> [field]`; entries in /tmp/cog/entries.json). No web, no git. Edit ONLY the builder; write `/home/claude/pd-dev/research/cognitive/lesson-applied.md`.

Decisions by the reviewer (Claude): APPLY ALL 18 findings, using the proposed wording unless the entry shows the proposal itself is inaccurate (then follow the entry and say so). In particular:
- Must-know points stay readable: keep 5 to 8 `{{hidden}}` words each and at most about 85 words; when an addition makes a point too long, cut the least important non-safety phrase, never a safety one. 
- Interaction pairs: for the pair on muscle relaxants follow the entries exactly: say "succinylcholine-type muscle relaxants" where the entry says so and do not claim more than the entries do.
- Cases: drop the patient from every case stem ("Looking only at ... in the app's profiles, which of these four ..."); keep the K helper and its gap check. 
- Keep ALL ids (must-know, question, track, case, mnemonic ids) unchanged; keep counts 5 pre / 10 post / 8 retest and every computed `same(...)` check; add a check for any new drug list you state.
- British spelling, no em dashes, no textbook names, numbers exactly as the entries give them.
Then run until it prints ok: `cd /tmp/cog/app && node /home/claude/pd-dev/tools/learn/pass3_cognitive.js --force --keep` (never run it in /home/claude/psychdrugs).
lesson-applied.md: one line per finding: applied as proposed / applied with other wording (give it) / not applied (why). Final message: the ok line and the list of findings not applied as proposed.
