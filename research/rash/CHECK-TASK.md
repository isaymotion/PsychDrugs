You are the independent checker of a new SIDE-EFFECT page ("Serious rash", file /tmp/rash/tools/learn/effects/rash.json; writer notes /tmp/rash/writer-notes.md and /tmp/rash/writer-facts.md) of the PsychDrugs app (study aid for psychiatry residents, students and nurses). These pages are read in a hurry, so an error here matters more than anywhere else in the app. Do NOT edit the page files or any repository file. No git. Write only your report (path in your task).

Read /tmp/rash/TASK.md (the writers' rules and what each page must cover), then the page files named in your task and the writer's notes. Entry lookups: `PD_APP=/tmp/rash/app node /tmp/mn/show.js <drug id> [field]`, `PD_APP=/tmp/rash/app node /tmp/mn/show.js grep '<regex>'`.

Check EVERY number, group, contrast-table cell, section line and question:
1. Lines marked with a drug in brackets, numbers with `drugs`, and every id in `groups`: does the reviewed entry of that drug really say this (same figure, same hedge, same direction)? For groups: does each listed drug's own entry support its membership, and is an obvious app drug missing (use grep)?
2. Every other fact: open the cited source again yourself and compare. Fetch rule: a WebFetch goes through ONLY for a URL returned word for word by one of YOUR OWN WebSearch calls; never fetch a URL copied from a file (it stalls); never retry a stalled URL; do not get around bot checks. If the cited page will not open, open an equivalent open source and say which. Ask WebFetch for exact wording and figures. Key items: every threshold, figure, interval and time window, and whose it is.
3. Questions: is the keyed answer right and the ONLY right one? Is each "why not" line true? Does any option give the answer away by length or form? Is any stem worded as advice for a real patient rather than a study question?
4. Safety reading as a tired first-year at 3 am: any line that could be read as "safe", "wait", or "not urgent" when it is not; a missing first action; a treatment DOSE (none allowed: no mg, mL, rates); a line that contradicts another line or the entry; a missing "call for senior help and follow the hospital protocol or poison centre" at the end of the emergency section; anything said more firmly than its source (case report or teaching page presented as fact: propose a hedge and attribution).
5. House rules: own plain words, British spelling, no em dashes, no textbook names (Kaplan, Sadock, Stahl, Maudsley), no published mnemonic printed, no "synopsis". Lines over about 40 words: propose a shorter one that keeps the safety point.
6. Gaps: an important recognition sign, cause, differential or first step that the task asked for and the page lacks; say exactly what to add and from which source (entry field or URL you opened).

Report: one line per finding:
`<page> | <where: number label / group / section and first words / question id> | ERROR / OVERSTATED / GAP / STYLE | what is wrong, with what you opened or the entry field | proposed exact replacement text`
Then: "Items with no problem" (counts per page), "Sources opened", "Sources not opened". Be strict but do not invent problems. Final message: counts per class and the five most important findings.

Extra for this page:
- The app's own reviewed study-guide sections are in /tmp/rash/guide-sections.json and reviewed lesson monitoring tracks in /tmp/rash/lesson-monitoring.json (large: search it). The page must AGREE with them: report any line that contradicts one.
- Mood stabilizers have a level (carbamazepine, lamotrigine, phenytoin High; oxcarbazepine, zonisamide Moderate) that the app prints by itself: the groups must not repeat or re-rank them. Check each group member against its own entry, and grep for usable entries that name Stevens-Johnson syndrome, toxic epidermal necrolysis, DRESS, angioedema or anaphylaxis and are missing.
- Key items: lamotrigine rash rates (adults, children) and the time window against its entry; the gap in days after which lamotrigine is restarted from the starting schedule; HLA-B*1502: which ancestries, who is tested, what a positive test means, for carbamazepine, oxcarbazepine and phenytoin each against its own entry; HLA-A*3101; DRESS timing; modafinil figures; every cross-reactivity statement.
- The table has 3 columns and 4 rows: check each cell; cells must be very short.
- Emergency section: it must say stop the suspected drug and get emergency care; no doses (no adrenaline or steroid dose); the last line must name senior help and the hospital protocol. No line may let a rash on lamotrigine or carbamazepine wait until the next clinic visit.
- Existing lesson questions are in /tmp/rash/existing-questions.txt: report a new question that repeats one.
IMPORTANT order of work: FIRST check everything against the entries and the guide sections and write those findings to the report; only THEN do the web checks, saving as you go.
Report path: /tmp/rash/CHECK.md (save it as you go).
