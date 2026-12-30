# Task: draft the side-effect page "Anticholinergic burden" for the PsychDrugs app

PsychDrugs is a study aid for psychiatry residents, students and nurses (Philippines first). Its Learn section has one page per side effect. You draft the page with id `ach`.
Write ONE file: `/tmp/ach/tools/learn/effects/ach.json`, and notes in `/tmp/ach/writer-notes.md`. Do not edit any other file. No git.

Read first, in this order:
1. `/tmp/ach/qt.json` (a finished page: your model for tone and shape) and `/tmp/ach/eps.json`, `/tmp/ach/weight.json`, `/tmp/ach/td.json` (the newest finished pages: they use `groups`, `contrast` and `secTitles` exactly as you will).
2. `/tmp/ach/guide-sections.json`: the app's own REVIEWED study-guide sections on these topics. They were checked against their sources. Your page must agree with them. You may restate a fact from a section and cite that section's sources (label and url copied from `sources`).
3. `/tmp/ach/lesson-monitoring.json`: reviewed monitoring tracks of the lessons that mention the topic (large: search it, do not read it whole). Agree with them.
4. The reviewed drug entries. Helper (always with the env var): `PD_APP=/tmp/ach/app node /tmp/mn/show.js <drug id> [field]` prints an entry; `PD_APP=/tmp/ach/app node /tmp/mn/show.js grep '<regex>'` finds entries by text. `/tmp/ach/hits.json` lists the ids whose text mentions these terms (`mention`, with the profile levels) and every usable id (`usable`).
5. `/tmp/ach/existing-questions.txt`: lesson questions that already exist. Do not repeat one.

## Shape of the file
{
 "title": "Anticholinergic burden",
 "lead": "one or two sentences, **bold** for the key words",
 "numbers": [ {"label":"short", "text":"the figure with its hedge and whose figure it is", "drugs":["ids, may be empty"], "sources":[{"label","url"}]} ],   // 6 or 7 "numbers to know"
 "groups": [ {"label":"...", "ids":["..."], "note":"optional short line"} ],   // see below
 "contrast": {"caption":"...", "chip":"short jump label", "head":[...], "rows":[[...]], "note":"optional line under the table"},   // see below; VERY short cells (a phone is 320 px wide)
 "secTitles": {"todo":"What to do first"},
 "sections": {"recognise":[...], "why":[...], "risk":[...], "monitor":[...], "todo":[...], "emergency":[...]},   // 5 to 7 short lines each; `**bold**` sparingly
 "sectionSources": [ {"label","url"} ],   // every source used for the sections and the table
 "questions": [ 8 items: {"id":"ach-q-01", "pool":"any", "mk":null, "topic":"Anticholinergic burden: recognise", "kind":"fact" or "case", "stem":"...", "options":[{"t":"..."} x4], "answer":0-3, "why":"...", "whyNot":["" for the right one, one true line for each wrong option saying what it IS true of], "sources":[{"label","url"}]} ]
}
Questions: options alike in length and form; the right answer is the single longest option in at most 2 of the 8; spread the answer positions (no position more than 3 times); no "all of the above"; at least 4 of the 8 are short cases worded as study questions (never advice for a real patient).

## The page shows drugs by their anticholinergic level automatically
The app draws, above your groups, the drugs rated High and Moderate in the classes that have an anticholinergic level: antidepressants and antipsychotics (`profile.ach`) and the side-effect drugs class (`profile.anticholinergic`). Do NOT repeat those lists and do not contradict them. Your `groups` add what the levels cannot show. Use only ids from `usable`, and only where the drug's OWN entry text supports the membership (quote the entry line in your notes):
- "Anticholinergic drugs in classes without a level": entries of other classes that state anticholinergic effects or an anticholinergic warning (look at hydroxyzine, diphenhydramine, doxylamine, promethazine, cyproheptadine, cyclobenzaprine, carbamazepine, the opioids for constipation and retention only if the entry says so, and others found by grep; include only clear statements).
- "Constipation that can kill": clozapine first, and any other entry that carries a warning on ileus, bowel obstruction or severe constipation. Note: this is its own emergency (see the emergency section).
- "Work the other way (cholinergic)": the cholinesterase inhibitors and any other entry that says an anticholinergic opposes it or should not be combined with it. Note in few words: giving both at once cancels the benefit (only as the guide or an entry says).
- "Used for anticholinergic problems": only what the entries or guide sections say (physostigmine for anticholinergic delirium with its limits; what the guide names for dry mouth, drooling or constipation ONLY if it is an app drug). The note gives the hedge.
Give each group a one-line `note` where a hedge is needed. Never rank drugs of different classes against each other.

## The table
"contrast": {"caption":"From dry mouth to delirium", "chip":"Body by body", "head":["Where","What you see","Danger sign"], "rows":[["Mouth and gut",...],["Bladder",...],["Eyes",...],["Heart",...],["Skin and heat",...],["Brain",...]]}: exactly 3 columns and these 6 rows, very short cells. Every cell must be supported by a guide section, an entry or an opened source (sources go in sectionSources).

## What the page must cover
Question topics to spread over: adding up the whole chart (two or three "mild" drugs make a heavy load), an older adult with new confusion after a drug was added, clozapine and constipation, a cholinesterase inhibitor given with an anticholinergic, urinary retention or angle closure as a danger sign, telling anticholinergic delirium from another hot or confused state (only as the guide's `hot-and-stiff` section does: dry skin, big pupils, no rigidity), what is reviewed first when an anticholinergic was given for EPS, physostigmine's place and limits (names only).
- recognise: the peripheral signs (dry mouth, blurred near vision, big pupils, constipation, slow or no urine, fast pulse, dry flushed skin, less sweating and overheating) and the central ones (poor memory and attention, confusion, agitation, visual hallucinations, delirium); mild load shows as forgetfulness or falls in an older person and is easily mistaken for dementia or for the illness; dental decay with long dry mouth only as a source says.
- why: block of muscarinic receptors (which subtype does what only as the guide's Library-based sections or an opened source say); the load ADDS UP across drugs, including medicines from other doctors and from the pharmacy counter (antihistamines, bladder drugs, some gut and travel-sickness drugs: by kind, named only if an opened source names them); burden scales (name the Anticholinergic Cognitive Burden scale and what its scores mean only as an opened source gives them; say that scales disagree with each other if a source says so).
- risk: older adults, dementia and Parkinson disease, delirium before, enlarged prostate, narrow angles, constipation and bowel disease, hot weather and exertion (heat stroke: matters in the Philippines), children (paradoxical excitation only as an entry says), several such drugs at once, clozapine. Beers Criteria 2023 only as the guide or entries cite it.
- monitor: ask at every visit about bowels (clozapine: the guide's own rule), urine, mouth, vision; review the WHOLE drug list including over-the-counter ones; cognition in older adults; whether an anticholinergic started for EPS is still needed (the guide's review rule, with its source); teeth.
- todo ("What to do first"): look for the newest drug and the heaviest one; lower or stop the least needed with the prescriber (never stop clozapine or another antipsychotic suddenly for this: senior decision); switch within the class to a lower level only as a decision weighed against relapse; simple measures for dry mouth and constipation by kind, laxatives by NAME ONLY as the guide's bowel section gives them; do not add a cholinergic drug to fight a side effect unless the guide says so; avoid giving an anticholinergic "just in case" with every antipsychotic (as the guide says and whose advice it is).
- emergency: **anticholinergic delirium or toxicity** (hot, dry, flushed, big pupils, fast pulse, agitated, picking at the air, retention, seizures in overdose): stop the cause, cool, check bladder, ECG, glucose, and think of overdose (tricyclics: wide QRS) as the guide says; physostigmine only as the guide says (specialist or poison-centre decision; not with a wide QRS or tricyclic overdose if the guide says so); **bowel obstruction or ileus** (no stool, swollen belly, vomiting, pain: clozapine especially) is a surgical emergency; **acute urinary retention**; **acute angle closure** (painful red eye, haloes, vomiting); **heat stroke**. The LAST line must be: "Anticholinergic delirium, a blocked bowel, a bladder that will not empty and a painful red eye are emergencies: call for senior help and follow your hospital's protocol."
## Rules
- Facts come from (a) the reviewed entries, (b) the guide sections file or the lesson monitoring file, or (c) an OPEN page you opened in this session. A fact from an entry: put the drug id in the number's `drugs` or name the drug in brackets in the line, and copy its label source from the entry's `sources`. A fact from the guide: cite the section's sources.
- Fetch rule for (c): a WebFetch goes through ONLY for a URL returned word for word by one of YOUR OWN WebSearch calls, copied character for character (no www or http variant, no deeper link, no PDF behind a redirect). A URL copied from a file stalls on a permission prompt nobody can answer. Never retry a stalled URL, never get around a bot check. Ask WebFetch for exact wording and figures. Good open sources: PMC reviews, DailyMed labels, NICE, WHO, StatPearls if it opens.
- Keep `/tmp/ach/writer-facts.md` as you go: each outside fact with its URL. Save the page file early and often.
- Own plain words, short sentences a tired first-year can follow, British spelling, no em dashes, never name a textbook (no Kaplan, Sadock, Stahl, Maudsley), never the word "synopsis". Do not print published mnemonics.
- **No doses anywhere** (no mg, no mL of a medicine): the builder rejects them. Name the medicines only. Laboratory thresholds in mg/dL or mmol/L are allowed and wanted.
- A line must never read as "safe" or "wait and see". Say what to do.
- Numbers exactly as the source gives them, with its hedge and whose figure it is. Where sources differ, give both.
- Levels in the app compare drugs within one class only: never rank drugs of different classes.
- Validate before you finish: `cd /tmp/ach/app && node /tmp/ach/tools/learn/build_effects.js --check` must print CHECK PASSED (fix what it reports for `ach`).

Notes file: what rests on an abstract or one uncertain reading; what you left out for lack of an open source; the entry line behind each group member; anything in the entries that looks wrong or missing for these topics (do not fix entries).
Final message: the counts (numbers, group drugs, lines, questions, sources) and the three weakest points.
