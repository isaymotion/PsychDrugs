# Task: draft the side-effect page "EPS and akathisia" for the PsychDrugs app

PsychDrugs is a study aid for psychiatry residents, students and nurses (Philippines first). Its Learn section has one page per side effect. You draft the page with id `eps`.
Write ONE file: `/tmp/eps/tools/learn/effects/eps.json`, and notes in `/tmp/eps/writer-notes.md`. Do not edit any other file. No git.

Read first, in this order:
1. `/tmp/eps/qt.json` (a finished page: your model for tone and shape) and `/tmp/eps/tools/learn/effects/nms.json` (a finished page that uses `groups`, `contrast` and `secTitles`).
2. `/tmp/eps/guide-sections.json`: the app's own REVIEWED study-guide sections on these topics (dystonia, parkinsonism, akathisia, the drugs used, scales, older adults, stopping). They were checked against their sources. Your page must agree with them. You may restate a fact from a section and cite that section's sources (label and url copied from `sources`).
3. The reviewed drug entries. Helper (always with the env var): `PD_APP=/tmp/eps/app node /tmp/mn/show.js <drug id> [field]` prints an entry; `PD_APP=/tmp/eps/app node /tmp/mn/show.js grep '<regex>'` finds entries by text. `/tmp/eps/hits.json` lists the ids whose text mentions these terms (`mention`) and every usable id (`usable`).
4. `/tmp/eps/existing-questions.txt`: lesson questions that already exist. Do not repeat one.

## Shape of the file
{
 "title": "EPS and akathisia",
 "lead": "one or two sentences, **bold** for the key words",
 "numbers": [ {"label":"short", "text":"the figure with its hedge and whose figure it is", "drugs":["ids, may be empty"], "sources":[{"label","url"}]} ],   // 5 to 7 "numbers to know": onset times, rates, thresholds
 "groups": [ {"label":"...", "ids":["..."], "note":"optional short line"} ],   // see below
 "contrast": {"caption":"Tell them apart", "head":["", "When it starts", "What you see"], "rows":[["Acute dystonia","...","..."], ["Akathisia","...","..."], ["Parkinsonism","...","..."], ["Tardive dyskinesia","...","..."]]},   // exactly 3 columns, these 4 rows, short cells
 "secTitles": {"todo":"What to do first"},
 "sections": {"recognise":[...], "why":[...], "risk":[...], "monitor":[...], "todo":[...], "emergency":[...]},   // 5 to 7 short lines each; `**bold**` sparingly
 "sectionSources": [ {"label","url"} ],   // every source used for the sections
 "questions": [ 8 items: {"id":"eps-q-01", "pool":"any", "mk":null, "topic":"EPS: recognise", "kind":"fact" or "case", "stem":"...", "options":[{"t":"..."} x4], "answer":0-3, "why":"...", "whyNot":["" for the right one, one true line for each wrong option saying what it IS true of], "sources":[{"label","url"}]} ]
}
Questions: options alike in length and form; the right answer is the single longest option in at most 2 of the 8; spread the answer positions (no position more than 3 times); no "all of the above"; at least 4 of the 8 are short cases worded as study questions (never advice for a real patient). Topics to spread over: telling the three apart, akathisia mistaken for agitation, laryngeal dystonia, who is at risk, drug-induced parkinsonism against Parkinson disease, what anticholinergics do not help, what to check.

## The page shows the antipsychotics by their EPS level automatically
The app draws, above your groups, the list of antipsychotics rated High and Moderate for EPS (from each entry's `profile.eps`). Do NOT repeat that list. Your `groups` add what the levels cannot show. Use only ids from `usable`, and only where the drug's OWN entry text supports the membership (quote the entry line in your notes):
- "Akathisia even where other EPS is low": drugs whose entries report akathisia as common or give a rate although `profile.eps` is L or N (look at aripiprazole, brexpiprazole, cariprazine, lurasidone, asenapine, lumateperone, iloperidone and others with grep).
- "Other dopamine blockers and depleters": non-antipsychotic entries that state EPS, dystonia, parkinsonism or akathisia (for example promethazine, amoxapine, tetrabenazine, deutetrabenazine, valbenazine; check each). Metoclopramide has no page: name it in the `note` only if an open source you opened supports it.
- "Antidepressants and other drugs": entries that state akathisia, tremor of this kind or EPS (grep; include only clear statements).
- "Used for acute dystonia and parkinsonism": benztropine, trihexyphenidyl, biperiden, diphenhydramine, amantadine, as their entries say.
- "Used for akathisia": propranolol and others whose entry says so; the note must say the evidence is disputed or weak where the entry or guide says so.
Give each group a one-line `note` where a hedge is needed.

## What the page must cover
- recognise: acute dystonia (sustained, often painful spasm: neck, jaw, tongue, eyes rolling up = oculogyric crisis, back arching; laryngeal dystonia with stridor or choking), akathisia (inner restlessness plus an urge to move: pacing, cannot sit, shifting legs; easily mistaken for agitation, anxiety or worsening psychosis, which leads to a dose rise that makes it worse), parkinsonism (slowness, rigidity, tremor, mask-like face, shuffling, drooling; mistaken for negative symptoms or depression), and one line that tardive dyskinesia is the late form with its own page.
- why: D2 blockade in the nigrostriatal pathway; the occupancy threshold as the guide and Library state it, attributed; why partial agonists and fast-off or serotonin-blocking drugs differ, only as the guide says; say that the dopamine and acetylcholine "balance" is a model.
- risk: per syndrome, only as a source states (dystonia: young, male, high-potency drug, injected or first doses, cocaine if sourced; parkinsonism: older age, women, dementia, HIV if sourced; akathisia: dose and speed of dose rise); Lewy body dementia and Parkinson disease (severe sensitivity).
- monitor: examine before starting and at each dose change; the rating scales by name as the guide gives them (for example AIMS for tardive dyskinesia, a named akathisia scale, a named parkinsonism scale: only those the guide or an opened source names); ask directly about inner restlessness; ask about suicidal thoughts in distressing akathisia if a source supports the link; watch swallowing and falls.
- todo ("What to do first"): check it is drug-induced and which drug and when it changed; review the dose (lower, slower) or switch to a drug with a lower EPS level; the medicines named for each syndrome (NAMES ONLY, as the entries and guide say), with the limits: anticholinergics help dystonia and parkinsonism but do little for akathisia and nothing good for tardive dyskinesia; anticholinergics are not for routine prevention in everyone and are reviewed after some months as the guide says; the Beers caution in older adults; do not add a second problem (confusion, constipation, urinary retention).
- emergency: **laryngeal dystonia** (stridor, cannot speak or swallow, blue): airway first, emergency help, the injected anticholinergic or antihistamine by NAME only; oculogyric crisis and severe dystonia need same-hour treatment by injection; severe akathisia with suicidal thoughts or aggression is urgent; rigidity with fever, confusion or unstable pulse and pressure is NMS until proven otherwise (point to the NMS page in words); sudden stop of an anticholinergic or a dopamine drug can worsen things, only as sourced. The LAST line must be: "Laryngeal dystonia is a medical emergency: call for senior help and follow your hospital's protocol."

## Rules
- Facts come from (a) the reviewed entries, (b) the guide sections file, or (c) an OPEN page you opened in this session. A fact from an entry: put the drug id in the number's `drugs` or name the drug in brackets in the line, and copy its label source from the entry's `sources`. A fact from the guide: cite the section's sources.
- Fetch rule for (c): a WebFetch goes through ONLY for a URL returned word for word by one of YOUR OWN WebSearch calls, copied character for character (no www or http variant, no deeper link, no PDF behind a redirect). A URL copied from a file stalls on a permission prompt nobody can answer. Never retry a stalled URL, never get around a bot check. Ask WebFetch for exact wording and figures. Good open sources: PMC reviews, DailyMed labels, StatPearls if it opens, NICE, BAP guidelines if open.
- Keep `/tmp/eps/writer-facts.md` as you go: each outside fact with its URL. Save the page file early and often.
- Own plain words, short sentences a tired first-year can follow, British spelling, no em dashes, never name a textbook (no Kaplan, Sadock, Stahl, Maudsley), never the word "synopsis". Do not print published mnemonics.
- **No doses anywhere** (no mg, no mL, no rates): the builder rejects them. Name the medicines only.
- A line must never read as "safe" or "wait and see". Say what to do.
- Numbers exactly as the source gives them, with its hedge and whose figure it is. Where sources differ, give both.
- Levels in the app compare drugs within one class only: never rank drugs of different classes.
- Validate before you finish: `cd /tmp/eps/app && node /tmp/eps/tools/learn/build_effects.js --check` must print CHECK PASSED (fix what it reports for `eps`).

Notes file: what rests on an abstract or one uncertain reading; what you left out for lack of an open source; the entry line behind each group member; anything in the entries that looks wrong or missing for these topics (do not fix entries).
Final message: the counts (numbers, group drugs, lines, questions, sources) and the three weakest points.
