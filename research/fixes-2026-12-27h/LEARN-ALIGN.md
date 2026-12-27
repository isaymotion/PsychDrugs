# Learn alignment with the corrected drug pages

All four builders were run in /tmp/fix34/app and ended without errors. Statuses and review dates are unchanged, and no ids were added to or removed from questions, cards or mnemonics. In the built data only the substance lesson, guide and deck differ, plus the ACG source label and the mnsu-2 note.

## tools/learn/pass3_substance.js (22 changes)
- su-mk-02: "guidelines start lower when tolerance is low or lost: see the study guide" -> "use less when tolerance is likely low; guideline figures are in the study guide", the page now says this itself.
- su-mk-03: added "generally at least 24 hours after the last dose; hours alone do not make it safe" for long-acting opioids, now on the pages.
- su-mk-05: added "Do not use it in acute hepatitis or liver failure", now on the naltrexone page.
- receptors: new row "Nicotinic acetylcholine receptor (agonist)" for nicotine, now in its mechanism.
- monitoring mtd, Before starting: added current use and tolerance, withdrawal present, no sedation or intoxication.
- monitoring mtd, Day 1: "lower if tolerance is low or lost (see the study guide)" -> "use less if tolerance is likely low (may be lost after more than 5 days without opioids)".
- monitoring mtd, Start and titration: added that breathing depression comes later and lasts longer than pain relief.
- monitoring bup, Before the first dose: added the 24-hour minimum for long-acting opioids.
- monitoring inj, Buprenorphine before: added "if new to buprenorphine, only in objective withdrawal".
- monitoring ntx, Liver: added "Not in acute hepatitis or liver failure".
- monitoring dis, Before starting: added coronary occlusion.
- monitoring dis, Daily life: "cough syrups, tonics" -> the full hidden-alcohol list.
- interactions, methadone with inhibitors: removed the "Stopping a CYP3A4... inducer" sentence (moved to the next row), added the breathing warning.
- interactions: new row, methadone with rifampicin, carbamazepine, phenytoin, phenobarbital, St John's wort.
- interactions: new row, methadone with antivirals (levels can fall).
- interactions, disulfiram contraindications: added hidden sources and "current or recent" metronidazole.
- interactions: new row, varenicline with alcohol.
- special liver, naltrexone: moved from "Caution" to "Avoided or not recommended for some products or stages", with the page's rule.
- special liver, naltrexone-er: added "guidelines: not in liver failure".
- special children, buprenorphine: empty cell -> sublingual labels, ASAM 2020 mentions age 16, check the label and get specialist advice.
- su-case-04: distractor buprenorphine (now moderate sedation) -> disulfiram (low). Same id and right answer.
- su-mn-4 note: added coronary occlusion.

## tools/guide/substance.js (8 changes)
- liver table, naltrexone: ACG 2023 -> ACG 2024, as on the page.
- methadone list: "Stopping carbamazepine also raises it" -> "Stopping an inducer such as carbamazepine also raises it, and can be fatal".
- methadone list: added the antivirals to the drugs that lower the level.
- grid bullet: "sublingual buprenorphine" rated high for interactions -> "the buprenorphines".
- grid caution: "Two buprenorphine products differ by a step in some columns" -> only the injection's misuse rating differs.
- receptors paragraph: removed the nicotine sentence, since the table now has the row ("Three things" -> "Two things").
- depots table, Liver: added that guidelines advise against naltrexone in acute hepatitis or liver failure.
- young-old table, buprenorphine: added "check the label and get specialist advice".

## tools/guide/substance.src.json (1 change)
- suacg label: ACG 2023 -> ACG 2024.

## tools/cards/substance.json (1 change)
- su-c-liver-4 stem: ACG 2023 -> ACG 2024.

## tools/mnemonics/substance.json (1 change)
- mnsu-2 note: "cough syrups and tonics" -> sauces, vinegars, cough mixtures, tonics and lotions.

## Looked at, no change needed
- mnemonics/extra.json (all su- entries).
- guide/anxiolytics.js and guide/other-ad.js (searched for the nine drug names; the lines found say nothing about page gaps or changed facts).
- Lesson: boxed block and tags, family rule, the 23 pre, post and retest questions, monitoring and interaction questions, cases other than su-case-04.
- Guide: disulfiram, "over 50" (not mentioned anywhere in Learn), methadone, buprenorphine, liver-test intervals, varenicline and alcohol, opioid withdrawal, precipitated withdrawal, before-first-dose, pregnancy sections.
- Cards: all substance cards read; none names a profile level or says a page lacks something.

## Unsure
1. Guide depots: "The Brixadi label asks for them periodically and gives no interval" now repeats the monitoring block above it. Still true, so left.
2. Guide methadone: "Before any dose, check current opioid use and tolerance..." now partly repeats the checklist. Still true, so left.
3. Special liver: naltrexone-er stays under "No dose change stated", following its page's hepatic line. Moving it beside the tablets would also be defensible.
4. ACG year: the guideline is often cited as 2023 (online) and 2024 (journal). I followed the page (2024).
