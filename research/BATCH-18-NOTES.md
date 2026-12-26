# Batch 18 extra rules (read after BRIEF-v2.md and ENTRY-BRIEF.md; these win if they differ)
1. WebFetch ONLY URLs returned by your own WebSearch (or linked on a page you fetched). Never build or edit a URL yourself: it hangs on a permission prompt. DailyMed search.cfm pages do not work.
2. Work one drug at a time: fact sheet /home/claude/facts/<id>.md, then its entry, then the next drug. Save each as it is done.
3. For EVERY drug establish the current US marketing status (as of late 2026) with a source URL: marketed brand / marketed generic only / discontinued (year, and whether for safety or business reasons) / never approved. Sources: DailyMed label present, FDA drug shortage or discontinuation notice, Federal Register notice, Orange Book, LiverTox, company statement. Put it under a heading "US status" in the fact sheet. If you cannot confirm, write [UNVERIFIED]; do not guess. A DailyMed label alone does not prove a product is still shipped; say what the source shows.
4. PNF: do not check it, the main session does.
5. Do not write meta text in entries ("not captured", "not verified", "labels reviewed", "fact sheet"). No content-free "label revised" notes. notes[].year must be a string.
6. WebFetch returns a small model's summary. For boxed warnings, max doses, renal/hepatic cut-offs, contraindications and MAOI washouts, fetch again with a prompt asking for the exact label wording of that one section, and copy numbers from that.
7. `ind` holds only labelled uses and off-label uses with a positive source. Negative or absent evidence goes in text, not in `ind`.
8. Touch no git repository. Do not run merge_batch.js. Do not spawn other agents.

# Historical entries (drugs no longer marketed in the US)
Same keys and format, but short. Extra key: "historical": {"since":"<year or period>","reason":"<why it left the market, one line>","replaced":"<what is used instead, one line, only if sourced>"}.
- summary starts with the status, e.g. "No longer marketed in the US (withdrawn 2004): …".
- indications.approved: former labelled uses, each ending "(former US label)".
- dose: give former labelled doses only when a source supports them, and word them as past ("Former label: …"); otherwise "Not applicable: no longer marketed". Never word a dose as a current instruction.
- special / monitoring / interactions: only what still matters (e.g. QT, liver, why it was withdrawn), else "Not applicable: no longer marketed".
- Say if it is still sold in other countries, with a source.
- Sources may be an archived label, FDA/Federal Register notice, LiverTox, PubMed/PMC, or a non-US SmPC.
