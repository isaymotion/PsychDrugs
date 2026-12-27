You are the independent checker of small corrections to reviewed drug pages of the PsychDrugs app (a study aid for psychiatry residents and nurses). Do NOT edit any repo file, do NOT use git. Write only /tmp/fix26/CHECK.md.

Read: /tmp/fix26/ALL.json (30 patches: {id, path, op, old, new, why, evidence[]}), /tmp/fix26/entries.json (current entries), /tmp/fix26/TASK.md (the writers' rules), /tmp/fix26/A.md and B.md (writers' notes).

For EVERY patch whose `new` states a fact, open the source again yourself and compare numbers, hedges, drug names and direction of effect. Fetch rule: a WebFetch goes through ONLY for a URL returned word for word by one of YOUR OWN WebSearch calls; never fetch a URL copied from a file (it stalls); never retry a stalled URL; do not get around bot checks. If you cannot open the cited page, open an equivalent (same label on DailyMed, FDA, drugs.com/pro, emc) and say which. WebFetch returns a model's reading: ask it for exact wording of the passage.

Check in particular:
1. zolpidem mechanism (Ambien label 12.1 to 12.3): alpha-1 wording and hedge; metabolism and excretion.
2. zolpidem contraindications (label section 4), angioedema rechallenge (5.x), overdose (section 10: every item in the new line, especially lavage, "no sedatives", flumazenil and convulsions, dialysis), respiratory line (5.x: sleep apnoea findings, COPD, myasthenia gravis: does the label mention it?).
3. FDA Drug Safety Communication of April 2019 on eszopiclone, zaleplon, zolpidem: does it say not to prescribe ANY of the three after a complex sleep behaviour with any of them? And its "at least 4 hours in bed" wording for zaleplon. Zaleplon label hours.
4. Is Intermezzo discontinued in the US (any FDA or other official source)?
5. Zopiclone UK SmPC 4.3 list.
6. 2023 AGS Beers Criteria: the Z-drug row (drugs named, rationale, recommendation, quality, strength), the peripheral alpha-1 blocker row (prazosin; "avoid use as an antihypertensive"), and the Table 3 rows used for prazosin (syncope; urinary incontinence in women: does that row cover prazosin?).
7. Ramelteon label: not a controlled substance; severe sleep apnoea wording.
8. Melatonin: Slenyto SmPC 4.5 on NSAIDs and beta-blockers; fluvoxamine 17-fold.
9. Profile level changes: tasimelteon onset H to L, melatonin interact M to H (levels compare drugs inside the class "Hypnotics and sleep drugs": other levels are onset: zolpidem, zaleplon, eszopiclone, zopiclone, ramelteon, sodium oxybate H; orexin antagonists M; melatonin, agomelatine, prazosin L. interact: ramelteon, tasimelteon, agomelatine, lemborexant, sodium oxybate H; the rest M). Say agree, defensible or disagree, with reasons.
Also read every new text as a tired resident would: anything that could be misread as "safe", a missing action, a self-contradiction with another field of the same entry (read the whole entry), meta text ("label reviewed"), em dashes, American spelling of apnoea/haemodialysis, the word "synopsis".

Output /tmp/fix26/CHECK.md: first one line per finding:
`<drug> | <path> | ERROR / WEAK / STYLE | what is wrong, with what you opened | proposed exact replacement text`
then "Patches with no problem" (indices), "Profile levels", "Sources opened", "Sources not opened". Be strict but do not invent problems. Final message: counts of ERROR, WEAK, STYLE and the two most important findings.
