# Checker findings applied to tools/learn/pass3_supplement.js (27 December 2026)

One line per finding, in the order of lesson-check.md.

## ERROR
- monitoring mf, "NAC, before": applied as proposed (kept inside the track step).
- sp-int-6 stem: applied as proposed.
- sp-mk-05 kava sentence: applied as proposed, with "usually" kept.

## OVERSTATED
- sp-case-06: replaced as the checker proposed: lowest drug interactions, valerian against kava, kratom, St. John's wort; why "Valerian is rated low for drug interactions. Low is not none: it adds to sedatives."
- sp-case-09: replaced: lowest liver, St. John's wort against valerian, kava, kratom; checker's why.
- sp-case-11: replaced: lowest sedation, omega-3 against kava, kratom, valerian; why "Omega-3 fatty acids are rated none or minimal for sedation. Its entry identifies no concern."
- cases "why not" lines: applied with the checker's wording for "none or minimal" (no data / not reported / St. John's wort liver). Low-rated wrong options, which the checker did not word: "Rated low, but its entry has no adequate data: unknown, not safe." (ginseng serotonin); "Rated low: rare liver injury is reported. Low is not safe." (ginseng liver); "Rated low, but liver injury has been reported." (huperzine A); "Rated low, but its entry notes serotonergic actions: low is not safe." (kratom); "Rated low; low is not none." (interaction cases). The builder now fails if a rated none/low wrong option has no worded line.
- familyRule: applied as proposed.
- special lactation, omega-3: applied as proposed.
- receptors glutamate row: deleted (5 rows left).
- sp-mk-02 "fall or may fall": applied as proposed.
- sp-mk-04: applied as proposed.
- sp-mk-08: applied as proposed.
- sp-mk-07: applied with other wording to stay under 85 words: "mostly with 7-OH products, high use or other depressants"; US line with "leaf and mitragynine are not federally scheduled, and state laws differ". The Philippine line is a new step in the kratom track ("Not on the Dangerous Drugs Board list of 20 July 2026, which does not mean it is legal or safe").
- monitoring kratom, "Withdrawal": applied as proposed.

## GAP
- sp-mk-03: applied as proposed; the kratom entry states "serotonergic actions", so that sentence stays; subject of the emergency line is now "Serotonin syndrome"; the eight extra drugs are in `drugs`.
- interactions, apixaban or rivaroxaban: pair added (dir no); "Apixaban: avoid." in sp-mk-02.
- interactions, raltitrexed or capecitabine pair added (dir no); lamotrigine added to the antiseizure pair.
- interactions, carbidopa (dir up), beta-blockers with huperzine A (dir risk), carbamazepine with N-acetylcysteine (dir down): pairs added. 29 pairs.
- "other affected cancer drugs": applied in sp-mk-02 and the contraindicated pair.
- sp-mk-05: applied with other wording: stop rule first ("stop at once; do not restart kava after injury"), then senior help and protocol or poison centre; 5-HTP, ginkgo, L-methylfolate, SAMe "no adequate data, so unknown"; drugs added. 81 words.
- sp-mk-06: applied with other wording: omega-3 "ask about surgery plans"; "tell the surgeon" for NAC, "tell the anaesthetist; UK advice: stop 10 days before surgery" for St. John's wort; none for ginseng. The bleed track's "Tell the surgeon about omega-3 too" is now "Ask about surgery plans with omega-3".
- monitoring sjw, "Before" and "Starting": applied as proposed.
- monitoring chol: applied as proposed (supportive care added; new "Cautions" step).
- monitoring liver: applied as proposed (step "Also"; ginseng and huperzine A added to `from`).
- emergency lines: acetylcysteine infusion reaction step added in mf, with "discuss with a poison centre rather than withholding the antidote"; ginkgo seed step added in bleed; mania line in sp-mk-04 ends "call for senior help and follow the hospital protocol or poison centre advice". All track ids unchanged.
- boxed card: ginseng, valerian, N-acetylcysteine lines added; sources and the computed check updated (all 12).
- sp-q-08 why-not: applied as proposed (all three lines worded alike).
- sp-q-09 why-not: applied; omega-3 "either way: unknown, not ruled out".
- sp-q-14 why-not: applied as proposed (all three lines).
- sp-mn-3 letter B: applied as proposed.
- special liver, huperzine A: applied as proposed.
- special older, L-methylfolate, valerian, kava: applied as proposed.
- special lactation, N-acetylcysteine: applied as proposed.
- special under 18: omega-3 moved to "Not established or too few data"; N-acetylcysteine detail adds "safety is not settled by this: read the entry".

## STYLE
- boxed card: applied (label already as proposed; shared text now begins with the "not boxed warnings" sentence).
- sp-q-02 why-not: applied as proposed.
- sp-q-07 why: applied as proposed.
- sp-q-08 why: applied as proposed.
- sp-q-10 options: applied as proposed.
- sp-q-17 options: applied as proposed.
- sp-q-19 options: applied as proposed (`from` is now kratom only).
- sp-mon-4: applied as proposed.
- sp-mon-6: applied as proposed.
- sp-case-10 and other "are rated": applied.
- sp-mn-6 letter R: applied as proposed.

## Other
- omega-3 approvals (lesson notes (c)): sp-mk-01 and the sp-q-06 why now follow `indications.approved`, including icosapent ethyl's cardiovascular use.
- Case note: now "A low rating is not the same as safe: it can mean that little is known." It never claimed a number of possible cases. The "12 possible and used" line is in lesson-notes.md, which was not edited (only the builder and this file may be). The checker counts 40 possible by the two-level rule, 21 of them not resting on missing data; the lesson uses 12.

## Result
ok 12 drugs, 47 questions
Counts: 10 must-know; 23 test questions (5 pre, 10 post, 8 retest); monitoring 8 tracks, 6 questions; interactions 29 pairs, 6 questions; special 6 columns; 12 cases; 6 mnemonics; 5 receptor rows; boxed card 12 warnings. Status draft.
