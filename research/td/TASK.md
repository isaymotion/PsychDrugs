# Task: draft the side-effect page "Tardive dyskinesia" for the PsychDrugs app

PsychDrugs is a study aid for psychiatry residents, students and nurses (Philippines first). Its Learn section has one page per side effect. You draft the page with id `td`.
Write ONE file: `/tmp/td/tools/learn/effects/td.json`, and notes in `/tmp/td/writer-notes.md`. Do not edit any other file. No git.

Read first, in this order:
1. `/tmp/td/qt.json` (a finished page: your model for tone and shape) and `/tmp/td/tools/learn/effects/eps.json` (the newest finished page: it uses `groups`, `contrast` and `secTitles` exactly as you will; its fourth table row and its lines on tardive dyskinesia must not be contradicted).
2. `/tmp/td/guide-sections.json`: the app's own REVIEWED study-guide sections on these topics (tardive dyskinesia in the antipsychotics guide and in the side-effect drugs guide, the first steps, VMAT2 inhibitors and their safety, rating scales, the map of movement problems, other tremors, stopping and switching). They were checked against their sources. Your page must agree with them. You may restate a fact from a section and cite that section's sources (label and url copied from `sources`).
3. `/tmp/td/lesson-monitoring.json`: reviewed monitoring tracks of the lessons that mention these topics. Agree with them.
4. The reviewed drug entries. Helper (always with the env var): `PD_APP=/tmp/td/app node /tmp/mn/show.js <drug id> [field]` prints an entry; `PD_APP=/tmp/td/app node /tmp/mn/show.js grep '<regex>'` finds entries by text. `/tmp/td/hits.json` lists the ids whose text mentions these terms (`mention`) and every usable id (`usable`).
5. `/tmp/td/existing-questions.txt`: lesson questions that already exist. Do not repeat one.

## Shape of the file
{
 "title": "Tardive dyskinesia",
 "lead": "one or two sentences, **bold** for the key words",
 "numbers": [ {"label":"short", "text":"the figure with its hedge and whose figure it is", "drugs":["ids, may be empty"], "sources":[{"label","url"}]} ],   // 6 or 7 "numbers to know": how long on a drug before it counts, yearly risk and prevalence with first- and second-generation drugs, older adults, AIMS interval, how much the approved drugs helped in their trials, how often it goes away
 "groups": [ {"label":"...", "ids":["..."], "note":"optional short line"} ],   // see below
 "contrast": {"caption":"Tell them apart", "head":["", "When it starts", "What you see"], "rows":[["Tardive dyskinesia","...","..."], ["Withdrawal dyskinesia","...","..."], ["Tardive dystonia","...","..."], ["Acute dystonia","...","..."], ["Parkinsonian tremor","...","..."]]},   // exactly 3 columns, these 5 rows, short cells (a phone is 320 px wide)
 "secTitles": {"todo":"What to do first"},
 "sections": {"recognise":[...], "why":[...], "risk":[...], "monitor":[...], "todo":[...], "emergency":[...]},   // 5 to 7 short lines each; `**bold**` sparingly
 "sectionSources": [ {"label","url"} ],   // every source used for the sections and the table
 "questions": [ 8 items: {"id":"td-q-01", "pool":"any", "mk":null, "topic":"TD: recognise", "kind":"fact" or "case", "stem":"...", "options":[{"t":"..."} x4], "answer":0-3, "why":"...", "whyNot":["" for the right one, one true line for each wrong option saying what it IS true of], "sources":[{"label","url"}]} ]
}
Questions: options alike in length and form; the right answer is the single longest option in at most 2 of the 8; spread the answer positions (no position more than 3 times); no "all of the above"; at least 4 of the 8 are short cases worded as study questions (never advice for a real patient). Topics to spread over: telling tardive dyskinesia from the acute problems, movements that appear when a dose is lowered or a drug stopped, why an anticholinergic is the wrong answer, who is at highest risk, what the AIMS is for and how often, the first step when it appears, what must be asked before and during a VMAT2 inhibitor (depression, suicidal thoughts, QT, CYP2D6 only as the entries say), a non-psychiatric dopamine blocker as the cause.

## Which drugs: groups only (no automatic list on this page)
Use only ids from `usable`, and only where the drug's OWN entry text supports the membership (quote the entry line in your notes):
- "Every dopamine-blocking antipsychotic can cause it": NO ids, only a `note`: the warning is on every antipsychotic label; risk rises with dose and time and is higher with first-generation drugs (figures in the numbers), lowest reported with clozapine only as the clozapine entry or the guide says. Do not rank single drugs.
- "Other dopamine blockers": non-antipsychotic entries that state tardive dyskinesia (look at prochlorperazine, promethazine, amoxapine and others with grep). Metoclopramide has no page: name it in the `note` only if an entry, the guide or an open source you opened supports it (its US label has a boxed warning: check before saying so).
- "Approved for tardive dyskinesia": valbenazine, deutetrabenazine, as their entries say (which country's approval).
- "Used off-label, weaker evidence": tetrabenazine, and others ONLY as their entries or the guide say (for example clonazepam, ginkgo, amantadine: check each entry and the guide; the note gives the hedge).
- "Do not help, or can make it worse": the anticholinergics (benztropine, trihexyphenidyl, biperiden) as their entries or the guide say.
Give each group a one-line `note` where a hedge is needed. Never rank drugs of different classes against each other.

## What the page must cover
- recognise: involuntary, repetitive, purposeless movements: lips, tongue, jaw and face first (lip smacking, puckering, chewing, tongue darting, grimacing, blinking), then fingers ("piano playing"), limbs, trunk, and breathing or swallowing muscles; the person is often not aware; worse with stress, gone in sleep, if a source says so; it appears after months or years, or when the dose is lowered or the drug stopped; tardive dystonia and tardive akathisia exist as late forms if the guide or a source says so; edentulous (toothless) mouth movements and other causes of chorea are the look-alikes, only as sourced.
- why: long D2 blockade; receptor supersensitivity is a MODEL and say so, as the guide does; other models only if the guide names them; why VMAT2 inhibitors help (less dopamine packed into vesicles) as the guide says.
- risk: older age, women (as sourced), longer and higher exposure, first-generation drugs, earlier acute EPS, diabetes, mood disorders, alcohol or substance use, intellectual disability or brain damage: ONLY those a source or the guide states, each with whose list it is.
- monitor: examine for abnormal movements before starting and regularly; the AIMS by name with the interval the guide gives and whose rule it is (where APA and other sources differ, give both); look at the tongue at rest in the mouth, hands in the lap, walking; activation manoeuvres if a source says so; ask family or staff; record the score.
- todo ("What to do first"): confirm it (timing, drug history including anti-nausea drugs), rate it with the AIMS, tell the patient and family; review whether the antipsychotic is still needed and at what dose, and weigh a change against the risk of relapse (a senior decision; stopping suddenly can bring relapse and can make movements worse at first); stop or taper an anticholinergic only as the guide says (slowly); a switch (clozapine or quetiapine only as the guide says, with its evidence hedge); the two approved medicines by NAME ONLY with what must be checked first as their entries say (depression and suicidal thoughts, QT, liver, CYP2D6 inhibitors, not with MAOIs or another VMAT2 inhibitor or reserpine); what has weak or no evidence, as the guide says (vitamin E and others only if the guide or a source covers them); it may not go away, so prevention and early detection matter.
- emergency: tardive dyskinesia itself is seldom an emergency, but: movements of the **breathing or swallowing muscles** (irregular breathing, grunting, choking, aspiration, weight loss) need urgent senior review; **stridor or a throat spasm** is treated as laryngeal dystonia (point to the EPS page in words); new **depression or suicidal thoughts** on a VMAT2 inhibitor: urgent review, as the entries say (tetrabenazine and deutetrabenazine carry a boxed warning in Huntington disease: say exactly what the entries say); **rigidity with fever or confusion** is NMS until proven otherwise (it is on the VMAT2 inhibitor labels if the entries say so; point to the NMS page); fainting or palpitations on a VMAT2 inhibitor with another QT-prolonging drug: ECG, as the entries say. The LAST line must be: "Trouble breathing or swallowing is an emergency: call for senior help and follow your hospital's protocol."

## Rules
- Facts come from (a) the reviewed entries, (b) the guide sections file or the lesson monitoring file, or (c) an OPEN page you opened in this session. A fact from an entry: put the drug id in the number's `drugs` or name the drug in brackets in the line, and copy its label source from the entry's `sources`. A fact from the guide: cite the section's sources.
- Fetch rule for (c): a WebFetch goes through ONLY for a URL returned word for word by one of YOUR OWN WebSearch calls, copied character for character (no www or http variant, no deeper link, no PDF behind a redirect). A URL copied from a file stalls on a permission prompt nobody can answer. Never retry a stalled URL, never get around a bot check. Ask WebFetch for exact wording and figures. Good open sources: PMC reviews (Carbon 2017 and 2018 meta-analyses if open), DailyMed labels, the APA 2020 schizophrenia guideline open copy, the AAN 2013 guideline summary, StatPearls if it opens, NICE.
- Keep `/tmp/td/writer-facts.md` as you go: each outside fact with its URL. Save the page file early and often.
- Own plain words, short sentences a tired first-year can follow, British spelling, no em dashes, never name a textbook (no Kaplan, Sadock, Stahl, Maudsley), never the word "synopsis". Do not print published mnemonics.
- **No doses anywhere** (no mg, no mL): the builder rejects them. Name the medicines only.
- A line must never read as "safe" or "wait and see". Say what to do.
- Numbers exactly as the source gives them, with its hedge and whose figure it is. Where sources differ, give both.
- Levels in the app compare drugs within one class only: never rank drugs of different classes.
- Validate before you finish: `cd /tmp/td/app && node /tmp/td/tools/learn/build_effects.js --check` must print CHECK PASSED (fix what it reports for `td`).

Notes file: what rests on an abstract or one uncertain reading; what you left out for lack of an open source; the entry line behind each group member; anything in the entries that looks wrong or missing for these topics (do not fix entries).
Final message: the counts (numbers, group drugs, lines, questions, sources) and the three weakest points.
