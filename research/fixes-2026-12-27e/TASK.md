You prepare small, verified corrections to reviewed drug pages of the PsychDrugs app (a study aid for psychiatry residents). The owner has approved these corrections in principle; nothing is merged until a second agent has checked your work. Do NOT edit any repo file. Do NOT use git.

Read first: `/tmp/fix28/entries.json` (current entries of the drugs concerned; fields summary, mechanism, indications{approved,other}, boxed, forms, dose{start,titration,range,max,notes[]}, special{pregnancy,lactation,renal,hepatic,elderly,pediatric}, effects{common,serious}, monitoring[], interactions[], pk, notes[{year,title,text,source}], sources[{label,url,date}]) and `/home/claude/pd-dev/research/ENTRY-BRIEF.md` (house style).

Rules
- Change as little as possible. Own words, plain short sentences, no textbook named, never the word "synopsis", no meta text ("not verified", "label reviewed"). `**bold**` only for the key words. Numbers exactly as the source gives them, with its hedge.
- Every NEW fact must come from a page you opened in this session. Fetch rule: a WebFetch goes through ONLY for a URL returned verbatim by one of YOUR OWN WebSearch calls; a URL copied from a file stalls on a permission prompt nobody can answer. Search first (for example "DailyMed lithium carbonate capsules prescribing information"), fetch only what the search returned, never retry a URL that stalled. WebFetch returns a model's reading: ask it for the exact wording of the passage you need. If you cannot open a source for a fact, do not propose that change: list it under "not done".
- Prefer the US label on DailyMed (or FDA pages), then MHRA / EMA / NICE / CANMAT (PMC) / Cochrane / PMC reviews.
- Study aid, not a prescribing tool.

Output: one JSON file at the path in your task, an array of patches:
{"id":"<drug id>","path":"<field>","op":"replace"|"append","old":"<exact current string, for replace>","new":"<new string, or for notes an object {year,title,text,source}; for sources an object {label,url,date:\"2026-12\"}>","why":"<one line>","evidence":[{"url":"...","says":"<close paraphrase or short quote of what the page says, with the figures>"}]}
`path` examples: "summary", "special.pediatric", "indications.approved" (array: replace needs old = the exact array item; append adds an item), "indications.other", "effects.serious", "monitoring", "interactions", "dose.notes", "notes", "sources", "brands.us". Add a `sources` append patch for every new page you rely on.
Also write `<same name>.md`: what you could not verify or did not do, and anything else in these entries that looks wrong.
Final message: number of patches per drug and the "not done" list.

Extra for this round
- A side-effect level can be patched: path "profile.<dimension>", op "replace", old and new one of "N","L","M","H". Levels compare drugs INSIDE the app's class "Stimulants and ADHD drugs" (dimensions: abuse = misuse potential, appetite = appetite loss, insomnia, cardio = heart rate and blood pressure rise, interact = interaction burden); the levels of all 20 drugs are in entries.json. Give your reasoning and the evidence; the reviewer decides.
- Use only your own file names under /tmp/fix28/ (prefix them with your letter). Save your JSON after each drug, so nothing is lost if you are interrupted.
- Do not get around a bot check or CAPTCHA page; list the page as not opened.
- Spelling in new text is British (apnoea, haemodialysis), as in the entries. No em dashes.
- A safety line must be complete for a tired resident: say what to do, and never leave a line that could be read as "safe".
