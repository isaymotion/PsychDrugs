# Learn alignment with the 0.12.35 drug-page corrections (FINAL.json plus the doxylamine hand moves)

Run in /tmp/se/app. No git, no web. tools/guide/sideeffect.js was not edited.

## tools/learn/pass3_sideeffect.js

Must-know points
- se-mk-02 (anticholinergics, now 89 words, 7 hidden). Old: "Dry mouth, blurred vision, retention, {{ileus}}, confusion, fast pulse and {{heat stroke}}; more with other anticholinergics (clozapine counts) and in older adults. ... Physostigmine reverses anticholinergic {{delirium}} but was never FDA-approved and supply is unreliable. ..." New: blurred vision, fast pulse and "supply is unreliable" cut; added "Beers 2023: avoid benztropine and trihexyphenidyl in older adults. Both can be {{misused}}."; physostigmine sentences merged with the same safety content.
- se-mk-03 (antihistamines, 71 words, 8 hidden). Old: "Doxylamine: {{avoid}} in older adults (Beers 2023). Diphenhydramine is strongly {{anticholinergic}} (entry: avoid in older adults); ..." New: "Beers 2023: {{avoid}} doxylamine, diphenhydramine, hydroxyzine and cyproheptadine in older adults. ..." plus "EU and UK: at most {{100 mg}} a day in adults; older people avoid, or at most 50 mg if unavoidable." Drug list adds cyproheptadine; sources add hydroxyzine EMA and Beers.
- se-mk-05: "a state like NMS can follow." -> "fever and rigidity like NMS can follow, an emergency; call for senior help and follow the hospital protocol."
- se-mk-07: "Valbenazine: avoid MAOIs." -> "Valbenazine: avoid MAOIs; do not combine it with tetrabenazine or deutetrabenazine (their labels name it) or with reserpine."

Special groups
- Older: benztropine ("Small doses only"), trihexyphenidyl ("Start low; cognition") and hydroxyzine ("Start low; confusion") moved to "Avoid, or listed as a contraindication". New texts: "Beers 2023: avoid; if used, small doses only"; "Beers 2023: avoid; sensitivity rises over 60"; "Beers 2023, EU and UK: avoid; if unavoidable, at most 50 mg a day". diphenhydramine "Avoid: sedating and anticholinergic" -> "Beers 2023: avoid by mouth". cyproheptadine "Label lists elderly or debilitated as a contraindication" -> "US label: contraindicated in elderly, debilitated patients; Beers 2023: avoid".
- Kidney: doxylamine "Not studied or no specific advice" -> "Caution or monitoring; no dose given" ("Use with caution: not studied"). Liver: doxylamine -> "Caution or monitoring" (same text).

Tags, monitoring, interactions, mnemonics
- Tag "Do not stop suddenly or cut fast" (STOP list): added bromocriptine.
- Track "da", Stopping: added "taper bromocriptine where possible. Fever, rigidity or confusion: senior help and the hospital protocol".
- Track "vmat", Before: "MAOI and reserpine use" -> "MAOI, reserpine and other VMAT2 inhibitor use".
- Pair hydroxyzine + QT drugs: added "; EU and UK: **contraindicated**".
- Pair deutetrabenazine or tetrabenazine + CYP2D6 inhibitors: "**50 mg** (tetrabenazine)" -> "**50 mg**, 25 mg a dose (tetrabenazine)".
- New pair valbenazine + tetrabenazine or deutetrabenazine: "**Contraindicated** (their US labels name valbenazine)."
- New pair valbenazine + reserpine: "**Do not combine**: the Ingrezza label is silent; the Xenazine and Austedo labels contraindicate it and require 20 days after stopping reserpine."
- se-mn-3 note: "pramipexole or ropinirole" -> "pramipexole, ropinirole or bromocriptine".

Checks
- "do not stop" check now matches "rather than stop suddenly" and ignores benztropine's "Do not stop abruptly after misuse" (conditional, so benztropine is not tagged).
- New checks: older-adults avoid list against the entries; anticholinergic misuse list; valbenazine with tetrabenazine/deutetrabenazine and reserpine; doxylamine kidney and liver caution; hydroxyzine EU/UK contraindication and 100 mg; bromocriptine taper.

## Other files

| File | Item | Old | New |
|---|---|---|---|
| tools/learn/pass3_substance.js | special, liver, naltrexone-er | under "No dose change stated": "A or B; stop if acute hepatitis; guidelines: not in liver failure" | under "Avoided or not recommended for some products or stages": "Not in acute hepatitis or liver failure; avoid in decompensated cirrhosis; unchanged levels in Child-Pugh A or B are not proof of safety" |
| tools/learn/effects/nms.json | group "When stopped or cut suddenly" | 7 drugs | adds bromocriptine |
| tools/guide/anxiolytics.js | beta-blocker table, propranolol | "...6 of 7 small placebo-controlled trials were positive." | adds ", but the evidence is disputed" |
| tools/guide/anxiolytics.js | movement table, akathisia | "Another review gives a response of only about 30%" | adds ". **Disputed:** Cochrane 2004 (beta-blockers, 3 small trials, 51 people) found too little data" |
| tools/cards/anxiolytics.json | ax-c-beta-1 why | "...trials were positive." | adds ", though the evidence is disputed" |
| tools/mnemonics/sideeffect.json | mnse-2 note | "...should not be given to nursing mothers." | adds "EU and UK also contraindicate it with any QT risk factor." |
| tools/mnemonics/sideeffect.json | mnse-9 point 4 | "Valbenazine: avoid MAOIs; 40 mg in ..." | "Valbenazine: avoid MAOIs; not with reserpine or a tetrabenazine; 40 mg in ..." |

## Deliberately not added
- "Clozapine with an anticholinergic: constipation can kill": none of the 26 entries says this as one statement (ondansetron: clozapine can cause fatal obstruction; doxylamine: clozapine adds anticholinergic constipation).
- "The dopaminergic drug usually has to be restarted on senior advice": not in the amantadine, carbidopa-levodopa, pramipexole, ropinirole or bromocriptine entries, so se-mk-05 gives only the emergency and senior-help line. tools/guide/sideeffect.js and the NMS page do say restart; the main session may wish to confirm their source.

## Looked at and left unchanged
- Physostigmine track "stop if the heart rate falls below 70": the physostigmine entry says it (dose notes, Utah protocol, adults and children).
- sideeffect questions, receptors, cases, se-mk-01, 04, 06, 08 to 10, other mnemonics: nothing made wrong. se-mk-04's cyproheptadine contraindications say "include", still true. No benztropine or biperiden maximum is quoted anywhere.
- tools/guide/antipsychotics.js and its cards: benztropine 1 to 2 mg IM, akathisia options, VMAT2 and NMS lines agree; no physostigmine dose, biperiden or trihexyphenidyl maximum, or tetrabenazine fold figures.
- tools/guide/cognitive.js and cards: only drug lists and anticholinergic burden; agree.
- tools/guide/hypnotics.js, cards and lesson: doxylamine, diphenhydramine and hydroxyzine lines (guideline ratings, not for insomnia, Beers avoid) agree.
- tools/guide/anxiolytics.js other hydroxyzine lines and cards: no dose or age claim. "Propranolol has most of the trials" lines and lesson M8 (used off-label) remain true.
- tools/guide/substance.js, substance cards and mnemonics: liver lines name oral naltrexone or say acute hepatitis or liver failure; su-mk-05 already covers both.
- tools/guide/sexual.js, ssri-snri, stimulants, tca-maoi guides and cards, serotonin page: cyproheptadine lines (off-label antidote, may undo antidepressant) agree.
- tools/learn/effects/nms.json other bromocriptine lines: off-label specialist option, still true (early-stopping relapse is on the drug page). clozapine-fever.json: benztropine and diphenhydramine only as constipating drugs.
- Mood-stabilizers naltrexone lines: no liver claim. mnemonics/extra.json: nothing contradicted.

## Builder results
- pass3_sideeffect.js --force --keep: `ok 26 drugs, 45 questions`
- pass3_substance.js --force --keep: `ok 19 drugs, 44 questions`
- build_effects.js --check: `CHECK PASSED`; then run without --live in /tmp/se/app (only the NMS group changed in data/learn.js)
- build_guides.js --check anxiolytics: `OK anxiolytics 49 sections`
- build_cards.js --check anxiolytics.json: `CHECK PASSED` (203 cards)
- build_mnemonics.js --check sideeffect.json: `OK: 9 items`

Not done here: the anxiolytics guide and cards were checked only, not written into /tmp/se/app/data; build them in the real app with the usual --live run.
