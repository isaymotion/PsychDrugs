You bring the Learn content of the PsychDrugs app (a study aid for psychiatry residents) in line with drug pages that were corrected today. Work ONLY in the private copies /tmp/fix30/app (the app) and /tmp/fix30/pd-dev (the builders). Do NOT touch /home/claude, do NOT use git, do NOT use the web (every fact you need is in the corrected entries).

What changed: /tmp/fix30/FINAL.json (65 patches {id, path, op, old, new}; already applied to /tmp/fix30/app/data/drugs.js). Drugs: donepezil, galantamine, rivastigmine, memantine, memantine-donepezil, lecanemab, donanemab, suvorexant, lemborexant, clozapine, lithium, modafinil, methylphenidate. Read every patch first. Lookup helper: `cd /tmp/fix30/app && PD_APP=/tmp/fix30/app node /tmp/mn/show.js <drug id> [field]` (also `list`, `lesson`, `grep <word>`).

Source files to check and, only where needed, edit (in /tmp/fix30/pd-dev/tools):
- learn/pass3_cognitive.js (lesson: must-know, questions, monitoring tracks, interaction pairs, special columns, cases, receptor rows, lesson mnemonics, builder checks), guide/cognitive.js (+ guide/cognitive.src.json), cards/cognitive.json, mnemonics/cognitive.json, mnemonics/extra.json, mnemonics/classics.json (SLUDGE note)
- learn/pass3_hypnotics.js, guide/hypnotics.js, cards/hypnotics.json (only for the suvorexant and lemborexant Alzheimer trial lines: the cognitive guide's sleep section may say the pages have nothing on them)
- learn/pass3_stimulants.js, guide/stimulants.js, cards/stimulants.json, mnemonics/stimulants.json (only for modafinil in children and the Ritalin lines)
- learn/effects/lithium.json, learn/effects/clozapine-fever.json, learn/pass3_mood.js, guide/mood-stabilizers.js, guide/antipsychotics.js (only where a line says the lithium or clozapine page lacks something, or disagrees with the new page text)

What to look for:
1. Any sentence that says or implies a drug page lacks, omits or disagrees on something that the page now has (for example "the page does not give", "not on the drug page", "the entries do not state", pointers such as "Rules differ outside the US: see the study guide", correcting lines beside automatic blocks). Reword or remove so it is true now.
2. Any figure or rule that now differs from the page: lecanemab ARIA-H (page now 17% vs 9% for all ARIA-H, microhaemorrhage alone 14% vs 8%), donanemab ARIA-E and infusion reactions (two titrations), memantine kidney rule (US and UK), memantine-donepezil liver level N to L (grid, cases, "which profile" questions and any list of levels: the builders compute from the entries, but authored text may name levels), donepezil QT and torsade, overdose lines (no antidote dose anywhere; naming atropine without a dose is fine), beta-blocker and NSAID lines for donepezil and galantamine, galantamine skin reactions, contraindications, EU rules for the antibodies, rivastigmine both enzymes.
3. Teaching that should now exist because the page has it and the lesson teaches that topic already (for example a monitoring track row for ECG with donepezil when there is QT risk; an interaction pair for cholinesterase inhibitors with beta-blockers if only rivastigmine was named). Add only short rows in the existing shape, with `from` drug ids as the neighbours have. Do not add new questions, cards or mnemonics unless an existing one became wrong (then fix it in place, keeping its id).
Rules for text: own words, plain short sentences, British spelling as around it, no em dashes, no textbook names, no treatment doses for emergencies, do not weaken any safety line, keep ids and statuses.

Rebuild and test in the private copy (run from /tmp/fix30/app; never without the flags shown):
- node ../pd-dev/tools/learn/pass3_cognitive.js --force --keep (same flags for another pass3 builder only if you edited it)
- node ../pd-dev/tools/guide/build_guides.js
- node ../pd-dev/tools/cards/build_cards.js
- node ../pd-dev/tools/mnemonics/build_mnemonics.js
- node ../pd-dev/tools/learn/build_effects.js (only if you edited an effects file)
Read each builder's header comment first for its options; every builder must end without errors. If a builder check fails because a page level changed (for example a case that relied on memantine-donepezil liver N), fix the authored item so it is correct with the new level.

Output: /tmp/fix30/LEARN-ALIGN.md in this shape: per file, one line per change ("id or section: old -> new, why"), then "Looked at, no change needed" (what you read), then "Unsure" (anything you want the reviewer to decide). Final message: number of changes per file and the Unsure list.
