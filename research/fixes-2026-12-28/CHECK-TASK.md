You are the independent checker of small corrections to reviewed drug pages of the PsychDrugs app (a study aid for psychiatry residents and nurses). Do NOT edit any repo file, do NOT use git. Write only /tmp/fix40/CHECK.md (save it as you go).

Read: /tmp/fix40/ALL.json (patches with indices from 0: {id, path, op, old, new, why, evidence[]}; one writer), /tmp/fix40/entries.json (current entries, whole), /tmp/fix40/TASK.md (the writers' rules), /tmp/fix40/A-task.md and A.md.

For EVERY patch whose `new` states a fact, open the source again yourself and compare numbers, hedges, drug names and direction of effect. Fetch rule: a WebFetch goes through ONLY for a URL returned word for word by one of YOUR OWN WebSearch calls; never fetch a URL copied from a file (it stalls); never retry a stalled URL; do not get around bot checks. If you cannot open the cited page, open an equivalent (same label on DailyMed, FDA, drugs.com/pro; the same guideline in another open copy) and say which. WebFetch returns a model's reading: ask for the exact wording of the passage.

Check in particular:
1. SSRI akathisia items: for EACH drug, does that drug's own current label (US on DailyMed, or UK on medicines.org.uk where the item says "UK label") really say it? Is the timing ("first weeks") and the "dose rise can be detrimental" wording attributed to the label that says it? Is any rate right? Are the six pages alike in form? Is a drug patched whose label you could not confirm?
2. Valproate parkinsonism: where does the current Depakote label list it; is "reversible" hedged as the source hedges it; does the item keep the rule not to stop valproate suddenly? Lithium: is the claim supported by the label or review cited (which words: cogwheel rigidity, extrapyramidal symptoms, parkinsonism)? Does it end with the action (check a level)?
3. Mirtazapine in akathisia: trial names, numbers, dose studied, length, the result and its hedge; marked off-label; does any wording read as a recommendation?
4. Akathisia figures for lumateperone, quetiapine, olanzapine: open each label table again; every percentage against placebo and which trials; nothing reads as "does not cause akathisia"; the olanzapine item still names asthenia and tremor.
Also read every new text as a tired resident would: anything that could be misread as "safe", a missing action, a contradiction with another field of the same entry (read the whole entry), an emergency treatment dose (none allowed in NEW text), meta text, em dashes, American spelling where the entry uses British, list items over about 60 words (propose a shorter version that keeps the safety points).

Output /tmp/fix40/CHECK.md: first one line per finding:
`#<index> <drug> | <path> | ERROR / WEAK / STYLE | what is wrong, with what you opened | proposed exact replacement text`
then "Patches with no problem" (indices), "Unused source patches", "Extra patches proposed" (JSON objects in the same shape, with evidence), "Sources opened", "Sources not opened". Be strict but do not invent problems. Final message: counts of ERROR, WEAK, STYLE and the three most important findings.
