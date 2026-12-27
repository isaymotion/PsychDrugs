# Side-effect drugs chapter: state left by the second chat (branch learn-tools-b), 27 December 2026, about 17:10

Isay decided the OTHER chat continues the thread. This branch is not merged anywhere. Take from it what is useful; do not merge it blindly into learn-tools (both branches changed GUIDE-APPLY-TASK.md and tools/mnemonics/extra.json).

Finished here and checked (private copy /tmp/se/app, now gone with the container: rebuild from the tools):
- Lesson `tools/learn/pass3_sideeffect.js`: ok 26 drugs, 45 questions; independent check applied (research/sideeffect/lesson-check.md, lesson-applied.md); later: must-know 1 akathisia line reworded, safinamide pair lists the opioids, new pair phentermine-topiramate + valproate, se-mn-3 note and se-mn-5 K line and title corrected.
- Guide `tools/guide/sideeffect.js` + `.src.json`: 55 sections, about 14,150 words after corrections. Six checkers (guide-checks/A.md to F.md, 142 findings: 25 marked error), ALL applied under GUIDE-APPLY-TASK.md (guide-checks/APPLIED.md: 88 as proposed, 53 reworded, 1 automatic block). `--check sideeffect` OK. Claude read the emergency sections before and after (stopped dopaminergic drug: restart it; NMS onset; malignant catatonia: no antipsychotic).
- Mnemonics `tools/mnemonics/sideeffect.json` (mnse-1 to 9), checked (mnemonics-check.md: 15 items, 8 FIX, no error), all fixes applied; `extra.json` has se-mn-1 to 6.
- Antipsychotics guide (`tools/guide/antipsychotics.js`, table "Wait before restarting"): the 2 weeks (oral) and 6 weeks (depot) after NMS now say they count from full recovery, not from the last dose. Not yet built into the app.
- Flashcards: six drafts in research/sideeffect/card-checks/drafts/A.json to F.json, 212 cards, each CHECK PASSED alone. NOT yet checked by the three independent checkers, not merged into tools/cards/sideeffect.json.

Still to do for the chapter: three card checkers (tools/cards/VERIFY.md) and merge; then in the real app `pass3_sideeffect.js --live`, `build_guides.js --live`, `build_cards.js --live`, `build_mnemonics.js`, all tests, version bump, release.

Section-text points raised by the card drafters (not yet acted on):
- `bowel`: "If clozapine has been held for even a day, do not restart at the old dose": compare with the clozapine page (label: re-titrate after 2 or more days missed).
- `saliva`: atropine drops are listed among drugs that beat placebo, then "did not beat placebo at night"; ipratropium offered though its trial was negative: make the two statements sit together clearly.
- `akathisia-drugs`: vitamin B6 "named best in 2024" beside "no drug clearly beat another".
- `physostigmine`: "never approved by the FDA" beside "US label": add a few words (marketed unapproved product); "stop if the heart rate falls below 70" has no named source.
- `hot-and-stiff` table: pupils and mouth cells lack the caveat that olanzapine can give small pupils and clozapine drooling.
- `stopping`: the emergency box's "the stopped drug usually has to be restarted" also covers trihexyphenidyl: confirm that is meant.
- `weight-others`: "Weigh that before you weigh the patient. Check a lithium level." reads oddly; two "which is best" statements from different analyses.
- `pregnancy`: breastfeeding cell "Contraindicated (injection; cyproheptadine)" is terse. `what`: table titled "Seven groups" has eight rows.

Drug-page points found here (the other chat has Isay's yes for most): naltrexone-er special.hepatic (patch ready: research/fixes-2026-12-27h/HOLD-naltrexone-er.json); benztropine physostigmine overdose dose and 8 mg against 6 mg maximum; hydroxyzine maximum (EMA 2015); Beers lines; trihexyphenidyl misuse; valbenazine with another VMAT2 inhibitor or reserpine, and angioedema; biperiden 16 mg against 12 mg; cyproheptadine elderly wording; tetrabenazine 3-fold and 9-fold; bromocriptine stopping line; doxylamine pk notes. Lists: research/sideeffect/lesson-notes.md (c), lesson-check.md, writer-notes.md, guide-checks/APPLIED.md "For the drug pages".
