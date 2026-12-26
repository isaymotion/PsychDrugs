# PsychDrugs Library expansion: writer brief
Audience: psychiatry residents and nurses in the Philippines, reading on a phone. Plain English, short sentences, US drug names. Be accurate before being complete.

## Hard rules
1. OPEN SOURCES ONLY, in your own words. Best: PMC reviews, NCBI Bookshelf/StatPearls, IUPHAR/BPS Guide to Pharmacology, FDA labels (DailyMed), guidelines, journal pages with a readable abstract. NEVER use, cite or paraphrase textbooks by Stahl or Kaplan & Sadock, sites that reproduce them, or articles authored by S. M. Stahl. Never open the folder /home/claude/isaymotion (another app, off limits). Do not write in the style of or from memory of those books.
2. WebFetch only URLs returned by your own WebSearch (never self-built or edited URLs; they hang on a permission prompt). If a page is blocked or shows a bot check, leave it and use another. A search-result extract may support a fact if the extract itself states it.
3. EVERY fact needs a source that really states it. If you cannot support a fact, leave it out. Do not fill gaps from memory. Do not invent URLs, titles or numbers.
4. No sentence may follow a source sentence closely. Write fresh.
5. Mark theory as theory ("is proposed", "one model"). Say when a drug is investigational, failed, or not approved. No dosing advice.
6. Economise: one review usually covers several items. Aim for about 25 web calls or fewer in total. Save after every few items: write the output file early and extend it.
7. No em dashes. No words like "crucial", "pivotal". Use 5-HT1A style (hyphen), "alpha-2", "GABA-A", "noradrenaline" only as an aka. Text may use **bold** sparingly.

## Output: one JSON file, path given in your task
{"sources": {"<key>": ["Short label: author year or site, topic", "https://..."]}, "items": [ ... ]}
Source keys must start with your prefix (given in the task) so files can be merged.
A FACT is {"t": "one sentence, at most 28 words", "s": ["key", ...], "ev": "very short note, in your own words, of what the source says (for the checker; not shown)"}.

### item kind "target" (new target)
{"kind":"target","id":"<given>","name":"...","fam":"Transporters|Receptors|Ion channels|Enzymes|Liver enzymes|Signals and other targets","nt":"<transmitter id or null>","sum":"1 to 2 short sentences: what it is and does","loc":"where it is found, or null","signal":"how it works (Gs, Gi, Gq, channel, reaction), or null","stim":["effects when stimulated"],"block":["effects when blocked/inhibited"],"facts":[3 to 5 FACTs, clinical relevance first],"drugs":{"<app drug id>":"Blocks|Agonist|Partial agonist|Inhibits|..."},"others":["drugs or substances NOT in the app, with action, e.g. riluzole (lowers release)"],"s":["source keys supporting sum, loc, signal, stim, block, drugs, others"]}
stim or block may be [] when nothing useful is known. "drugs" keys must be ids in /home/claude/lib/in/drug-ids.txt.
### item kind "more" (deeper text for a target or transmitter already in the app; do not repeat or contradict its current text, shown in in/current.json)
target: {"kind":"more","of":"target","id":"...","loc":"...","signal":"...","facts":[3 to 5 FACTs],"others":[...],"s":[...]}
transmitter: {"kind":"more","of":"nt","id":"...","paths":[{"n":"pathway name","r":"what it does, short","s":[keys]}],"receptors":[{"n":"subtype","r":"main role, short","s":[keys]}],"facts":[4 to 7 FACTs],"s":[...]}
### item kind "nt" (new transmitter)
{"kind":"nt","id":"...","name":"...","abbr":"...","aka":"or omit","sum":"...","make":"how it is made","end":"how its signal ends","rec":"receptors","clinic":["2 to 4 short clinical points"],"targets":[target ids],"paths":[],"receptors":[],"facts":[3 to 6 FACTs],"s":[...]}
### item kind "circuit"
{"kind":"circuit","id":"<given>","group":"<disorder given>","sym":"symptom in plain words, at most 12 words","cir":"brain regions or pathway","idea":"what is thought to go wrong, 1 to 2 sentences, hedged","nts":["transmitter ids"],"aim":"what drugs aim for, 1 to 2 sentences; say if evidence is weak or no drug works reliably","targets":["target ids"],"s":[keys that support cir + idea + aim],"ev":"short note for the checker"}
Transmitter ids and target ids: in/ids.txt.

Before finishing run: node /home/claude/lib/validate.js <your file>   and fix every error.
Final reply: under 120 words. List only items you left out or are unsure of, and why. Do not paste the JSON.
