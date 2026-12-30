# Task: draft the side-effect page "Low sodium" for the PsychDrugs app

PsychDrugs is a study aid for psychiatry residents, students and nurses (Philippines first). Its Learn section has one page per side effect. You draft the page with id `sodium`.
Write ONE file: `/tmp/sodium/tools/learn/effects/sodium.json`, and notes in `/tmp/sodium/writer-notes.md`. Do not edit any other file. No git.

Read first, in this order:
1. `/tmp/sodium/qt.json` (a finished page: your model for tone and shape) and `/tmp/sodium/eps.json`, `/tmp/sodium/weight.json`, `/tmp/sodium/td.json` (the newest finished pages: they use `groups`, `contrast` and `secTitles` exactly as you will).
2. `/tmp/sodium/guide-sections.json`: the app's own REVIEWED study-guide sections on these topics. They were checked against their sources. Your page must agree with them. You may restate a fact from a section and cite that section's sources (label and url copied from `sources`).
3. `/tmp/sodium/lesson-monitoring.json`: reviewed monitoring tracks of the lessons that mention the topic (large: search it, do not read it whole). Agree with them.
4. The reviewed drug entries. Helper (always with the env var): `PD_APP=/tmp/sodium/app node /tmp/mn/show.js <drug id> [field]` prints an entry; `PD_APP=/tmp/sodium/app node /tmp/mn/show.js grep '<regex>'` finds entries by text. `/tmp/sodium/hits.json` lists the ids whose text mentions these terms (`mention`, with the profile levels) and every usable id (`usable`).
5. `/tmp/sodium/existing-questions.txt`: lesson questions that already exist. Do not repeat one.

## Shape of the file
{
 "title": "Low sodium",
 "lead": "one or two sentences, **bold** for the key words",
 "numbers": [ {"label":"short", "text":"the figure with its hedge and whose figure it is", "drugs":["ids, may be empty"], "sources":[{"label","url"}]} ],   // 6 or 7 "numbers to know"
 "groups": [ {"label":"...", "ids":["..."], "note":"optional short line"} ],   // see below
 "contrast": {"caption":"...", "chip":"short jump label", "head":[...], "rows":[[...]], "note":"optional line under the table"},   // see below; VERY short cells (a phone is 320 px wide)
 "secTitles": {"todo":"What to do first"},
 "sections": {"recognise":[...], "why":[...], "risk":[...], "monitor":[...], "todo":[...], "emergency":[...]},   // 5 to 7 short lines each; `**bold**` sparingly
 "sectionSources": [ {"label","url"} ],   // every source used for the sections and the table
 "questions": [ 8 items: {"id":"sodium-q-01", "pool":"any", "mk":null, "topic":"Low sodium: recognise", "kind":"fact" or "case", "stem":"...", "options":[{"t":"..."} x4], "answer":0-3, "why":"...", "whyNot":["" for the right one, one true line for each wrong option saying what it IS true of], "sources":[{"label","url"}]} ]
}
Questions: options alike in length and form; the right answer is the single longest option in at most 2 of the 8; spread the answer positions (no position more than 3 times); no "all of the above"; at least 4 of the 8 are short cases worded as study questions (never advice for a real patient).

## Which drugs: no levels exist for this effect
No class has a sodium level, so the page names its drugs only through your `groups`. Use only ids from `usable`, and only where the drug's OWN entry text supports the membership (quote the entry line in your notes; `/tmp/sodium/hits.json` lists every entry that mentions sodium, hyponatraemia, SIADH or polydipsia, but many of those mentions are about something else, for example sodium oxybate's salt load or lithium and salt: read each one):
- "Antidepressants": every usable antidepressant whose entry names hyponatraemia or SIADH. Note: which groups carry the label warning, and that the risk is not equal across them only as the guide section says.
- "Antiseizure drugs used as mood stabilizers": carbamazepine, oxcarbazepine, eslicarbazepine and any other whose entry says so, with the entry's own figures in a `numbers` item, not here.
- "Antipsychotics and others": any other usable entry that names hyponatraemia or SIADH (check the antipsychotics, desmopressin-like effects, the opioids, MAOIs, the cholinesterase inhibitors, the Z drugs and so on by grep). Note: with antipsychotics also think of heavy water drinking (only as an opened source says).
- "The opposite problem: high sodium": lithium (nephrogenic diabetes insipidus, as its entry says) and any other entry that says so. Note: do not confuse the two; lithium levels RISE when sodium is lost (as the lithium entry says).
Give each group a one-line `note` where a hedge is needed. Never rank drugs of different classes against each other. Non-psychiatric drugs that add to the risk (thiazide and other diuretics and so on) are named in the risk section by kind, from an opened source or an entry's interaction line.

## The table
"contrast": {"caption":"Tell the causes apart", "chip":"Tell them apart", "head":["Cause","Urine","Clue"], "rows":[["Drug-related SIADH",...],["Heavy water drinking",...],["Diuretic or fluid loss",...],["Not real: high glucose or lipids",...]]}: exactly 3 columns and these 4 rows, very short cells, each supported by an opened source (European 2014 hyponatraemia guideline if an open copy opens, a PMC review, StatPearls). The `note` under the table says that the sorting needs paired blood and urine tests and belongs to the medical team.

## What the page must cover
Question topics to spread over: who is at highest risk and when after starting, a vague early picture in an older adult (falls, confusion, tiredness) taken for depression getting worse, what is checked first, oxcarbazepine against carbamazepine as the entries give it, a patient with schizophrenia drinking large amounts of water, why fast correction is dangerous, lithium and sodium loss, what happens to the causing drug (study wording; senior decision).
- recognise: often no symptoms when mild and slow; early: headache, nausea, tiredness, poor concentration, unsteadiness, falls, muscle cramps; then confusion, drowsiness, vomiting; severe or fast: seizures, coma, breathing arrest. In an older adult new confusion or a fall soon after a new antidepressant: check sodium. The thresholds (mild, moderate, profound) go in a `numbers` item with whose definition it is.
- why: SIADH (water is held back, sodium is diluted) as the guide says and what is a model; carbamazepine and oxcarbazepine as their entries say; primary (psychogenic) polydipsia and water intoxication in long-term psychotic illness only as an opened source says; other medicines and illnesses that add (by kind).
- risk: older age, female sex, low body weight, diuretics (thiazides above all), low sodium before, heart, kidney or liver failure, the first weeks after starting or raising the dose, summer heat and heavy fluid intake, several such drugs together: each only as the guide section, an entry or an opened source says, with figures where they give them.
- monitor: baseline sodium in people at risk and a recheck in the first weeks only as the guide section or a named guideline words it (give whose advice; where the labels give no schedule, say so); carbamazepine and oxcarbazepine as their entries ask; ask about confusion, falls, headache, cramps; for heavy drinkers of water: weight changes through the day only if an opened source says so.
- todo ("What to do first"): check sodium the same day when the picture fits; if low, tell the doctor in charge, repeat it and send paired serum and urine tests as the medical team asks; review every drug that can cause it, including the newest one and the diuretic; the causing drug is usually stopped or changed, a decision for the prescriber and a senior (do not stop a seizure medicine suddenly); fluid restriction is a medical decision; which antidepressants are named as lower risk ONLY as the guide section says, with its hedge; recheck after any change; warn that it can return with another drug of the same kind if a source says so.
- emergency: **seizure, marked confusion, drowsiness or coma, repeated vomiting, breathing trouble, or sodium below the level a source gives for profound**: emergency transfer or the medical team at once, protect the airway, check glucose too; the sodium must be raised by specialists and SLOWLY, because raising it too fast can cause osmotic demyelination (give the limit in mmol/L per 24 hours only as an opened guideline gives it, attributed; NO saline volumes or rates); after water intoxication the sodium can rise fast by itself, so it still needs monitored care; lithium toxicity when sodium is lost only as the lithium entry says. The LAST line must be: "Low sodium with a seizure, confusion or drowsiness is a medical emergency: call for senior help and follow your hospital's protocol."
Spelling: "hyponatraemia"; the page title and everyday wording say "low sodium".
## Rules
- Facts come from (a) the reviewed entries, (b) the guide sections file or the lesson monitoring file, or (c) an OPEN page you opened in this session. A fact from an entry: put the drug id in the number's `drugs` or name the drug in brackets in the line, and copy its label source from the entry's `sources`. A fact from the guide: cite the section's sources.
- Fetch rule for (c): a WebFetch goes through ONLY for a URL returned word for word by one of YOUR OWN WebSearch calls, copied character for character (no www or http variant, no deeper link, no PDF behind a redirect). A URL copied from a file stalls on a permission prompt nobody can answer. Never retry a stalled URL, never get around a bot check. Ask WebFetch for exact wording and figures. Good open sources: PMC reviews, DailyMed labels, NICE, WHO, StatPearls if it opens.
- Keep `/tmp/sodium/writer-facts.md` as you go: each outside fact with its URL. Save the page file early and often.
- Own plain words, short sentences a tired first-year can follow, British spelling, no em dashes, never name a textbook (no Kaplan, Sadock, Stahl, Maudsley), never the word "synopsis". Do not print published mnemonics.
- **No doses anywhere** (no mg, no mL of a medicine): the builder rejects them. Name the medicines only. Laboratory thresholds in mg/dL or mmol/L are allowed and wanted.
- A line must never read as "safe" or "wait and see". Say what to do.
- Numbers exactly as the source gives them, with its hedge and whose figure it is. Where sources differ, give both.
- Levels in the app compare drugs within one class only: never rank drugs of different classes.
- Validate before you finish: `cd /tmp/sodium/app && node /tmp/sodium/tools/learn/build_effects.js --check` must print CHECK PASSED (fix what it reports for `sodium`).

Notes file: what rests on an abstract or one uncertain reading; what you left out for lack of an open source; the entry line behind each group member; anything in the entries that looks wrong or missing for these topics (do not fix entries).
Final message: the counts (numbers, group drugs, lines, questions, sources) and the three weakest points.
