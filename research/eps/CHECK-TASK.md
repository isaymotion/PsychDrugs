You are the independent checker of a new SIDE-EFFECT page ("EPS and akathisia", file /tmp/eps/tools/learn/effects/eps.json; writer notes /tmp/eps/writer-notes.md and /tmp/eps/writer-facts.md) of the PsychDrugs app (study aid for psychiatry residents, students and nurses). These pages are read in a hurry, so an error here matters more than anywhere else in the app. Do NOT edit the page files or any repository file. No git. Write only your report (path in your task).

Read /tmp/eps/TASK.md (the writers' rules and what each page must cover), then the page files named in your task and the writer's notes. Entry lookups: `PD_APP=/tmp/eps/app node /tmp/mn/show.js <drug id> [field]`, `PD_APP=/tmp/eps/app node /tmp/mn/show.js grep '<regex>'`.

Check EVERY number, group, contrast-table cell, section line and question:
1. Lines marked with a drug in brackets, numbers with `drugs`, and every id in `groups`: does the reviewed entry of that drug really say this (same figure, same hedge, same direction)? For groups: does each listed drug's own entry support its membership, and is an obvious app drug missing (use grep)?
2. Every other fact: open the cited source again yourself and compare. Fetch rule: a WebFetch goes through ONLY for a URL returned word for word by one of YOUR OWN WebSearch calls; never fetch a URL copied from a file (it stalls); never retry a stalled URL; do not get around bot checks. If the cited page will not open, open an equivalent open source and say which. Ask WebFetch for exact wording and figures. Key items: diagnostic criteria (Hunter rules; NMS features and timing), thresholds (ANC, temperature, troponin and CRP, lithium levels, EXTRIP criteria word by word, washout days), time courses, "what to avoid" lines (diuretics, charcoal, antipyretics, physical restraint, which drugs are named for treatment).
3. Questions: is the keyed answer right and the ONLY right one? Is each "why not" line true? Does any option give the answer away by length or form? Is any stem worded as advice for a real patient rather than a study question?
4. Safety reading as a tired first-year at 3 am: any line that could be read as "safe", "wait", or "not urgent" when it is not; a missing first action; a treatment DOSE (none allowed: no mg, mL, rates); a line that contradicts another line or the entry; a missing "call for senior help and follow the hospital protocol or poison centre" at the end of the emergency section; anything said more firmly than its source (case report or teaching page presented as fact: propose a hedge and attribution).
5. House rules: own plain words, British spelling, no em dashes, no textbook names (Kaplan, Sadock, Stahl, Maudsley), no published mnemonic printed, no "synopsis". Lines over about 40 words: propose a shorter one that keeps the safety point.
6. Gaps: an important recognition sign, cause, differential or first step that the task asked for and the page lacks; say exactly what to add and from which source (entry field or URL you opened).

Report: one line per finding:
`<page> | <where: number label / group / section and first words / question id> | ERROR / OVERSTATED / GAP / STYLE | what is wrong, with what you opened or the entry field | proposed exact replacement text`
Then: "Items with no problem" (counts per page), "Sources opened", "Sources not opened". Be strict but do not invent problems. Final message: counts per class and the five most important findings.

Extra for this page:
- The app's own reviewed study-guide sections are in /tmp/eps/guide-sections.json. The page must AGREE with them: report any line that contradicts a guide section (name the section id). A fact restated from a guide section still needs its source opened by you where you can.
- Key items here: onset times and rates for dystonia, akathisia and parkinsonism; the D2 occupancy threshold and whose figure it is; risk factors per syndrome; scale names; what is used for each syndrome (names only) and its limits (anticholinergics do little for akathisia, can worsen tardive dyskinesia, Beers caution in older adults); the laryngeal dystonia first actions; the NMS pointer.
- The app shows the antipsychotics rated High and Moderate for EPS automatically above the groups; the groups must not repeat that list and must not rank drugs of different classes against each other.
- The last line of the emergency section must name senior help and the hospital protocol.
- Existing lesson questions are in /tmp/eps/existing-questions.txt: report a new question that repeats one.
Report path: given in your task message.
