You bring the Learn content of the PsychDrugs app (a study aid for psychiatry residents) in line with drug pages that were corrected today. Work ONLY in the private copies /tmp/fix34/app (the app) and /tmp/fix34/pd-dev (the builders). Do NOT touch /home/claude, do NOT use git, do NOT use the web (every fact you need is in the corrected entries).

What changed: /tmp/fix34/FINAL.json (46 patches {id, path, op, old, new}; already applied to /tmp/fix34/app/data/drugs.js). Drugs: disulfiram, naltrexone, naltrexone-er, varenicline, nicotine, buprenorphine, buprenorphine-er, buprenorphine-naloxone, methadone. Read every patch first. Lookup helper: `cd /tmp/fix34/app && PD_APP=/tmp/fix34/app node /tmp/mn/show.js <drug id> [field]` (also `list`, `lesson`, `grep <word>`).

Source files to check and, only where needed, edit (in /tmp/fix34/pd-dev/tools):
- learn/pass3_substance.js (lesson: must-know, questions, monitoring tracks, interaction pairs, special columns, cases, receptor rows, lesson mnemonics, builder checks), guide/substance.js (+ guide/substance.src.json), cards/substance.json, mnemonics/substance.json, mnemonics/extra.json
- guide/anxiolytics.js and guide/other-ad.js only if a line there speaks of these nine pages.

What to look for:
1. **Profile levels changed:** buprenorphine sedation L to M; buprenorphine-er sedation L to M and interact M to H; buprenorphine-naloxone interact M to H. The builders compute grids from the entries, but authored items may name levels or rely on them: profile cases (K helper: a case needs a two-level gap and ONE right answer), "which profile fits" questions, `same(...)` checks, cards and mnemonics that say "rated low for sedation" and the like. Fix each authored item so it is correct with the new levels, keeping its id (replace a case under the same id if no honest version remains, as was done for cg-case-05).
2. Any sentence that says or implies a drug page lacks, omits or disagrees on something the page now has (for example "the entries do not list withdrawal signs", "the page does not name", "see the study guide" pointers that exist only because the page was silent, correcting lines beside automatic blocks). Reword or remove so it is true now. Known candidates: disulfiram coronary occlusion and hidden alcohol list, the "over 50" test line, naltrexone 2013 boxed-warning removal and liver advice (APA 2018, ACG 2024), varenicline and alcohol, nicotine receptor, buprenorphine liver-test intervals (Sublocade monthly, Brixadi periodically), the buprenorphine boxed list, under-18 wording, hours before the first dose after methadone, precipitated withdrawal on the injection page, methadone named inhibitors, inducers and antivirals, the before-first-dose check, delayed peak of breathing depression, opioid withdrawal signs.
3. Any figure or rule in Learn that now differs from the page.
4. Teaching that should now exist because the page has it and the lesson teaches that topic already (for example an interaction pair for methadone with carbamazepine or other inducers if only a general line existed; the antiviral line; a receptor row for nicotine at nicotinic acetylcholine receptors, since `rxActs:true` rows may only name targets the entries state). Add only short rows in the existing shape, with `from` drug ids as the neighbours have. Do not add new questions, cards or mnemonics unless an existing one became wrong (then fix it in place, keeping its id).
Rules for text: own words, plain short sentences, British spelling as around it, no em dashes, no textbook names, no treatment doses for emergencies, do not weaken any safety line, keep ids and statuses.

Rebuild and test in the private copy (run from /tmp/fix34/app; never without the flags shown):
- node ../pd-dev/tools/learn/pass3_substance.js --force --keep
- node ../pd-dev/tools/guide/build_guides.js
- node ../pd-dev/tools/cards/build_cards.js
- node ../pd-dev/tools/mnemonics/build_mnemonics.js
Read each builder's header comment first for its options; every builder must end without errors. Run all four even if you edited nothing for one of them (levels changed).

Output: /tmp/fix34/LEARN-ALIGN.md in this shape: per file, one line per change ("id or section: old -> new, why"), then "Looked at, no change needed" (what you read), then "Unsure" (anything you want the reviewer to decide). Final message: number of changes per file and the Unsure list.
