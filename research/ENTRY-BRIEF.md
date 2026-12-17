# Task: write PsychDrugs drug entries from label fact sheets

You turn label fact sheets into app entries. A psychiatrist (Claude main session) will review every entry before merge.

## Inputs
- Fact sheets: /home/claude/facts/<id>.md (written from current labels; each lists its source URLs).
- The current seed entry for the drug, for structure only (class, group, ind keys): run from /home/claude/PsychDrugs
  `node -e 'global.window={};require("./data/drugs.js");console.log(JSON.stringify(window.PD.drugs.find(d=>d.id=="<id>"),null,1))'`
  NEVER copy wording from the seed: seed text came from textbooks and must not appear. Use it only for id, name, cls, group.
- Models of finished entries (copy the style, depth and field use): /home/claude/PsychDrugs/build/batches/batch02.json and batch01.json.
- Class keys (ind keys, profile keys, groups): run
  `node -e 'global.window={};require("./data/drugs.js");const c=window.PD.classes.find(c=>c.id=="<cls>");console.log(JSON.stringify({groups:c.groups.map(g=>g.id),profile:c.profile,ind:Object.keys(c.indications)}))'`

## Output
One file per drug: /home/claude/bNN/<id>.js containing `module.exports = {…};` with ALL keys:
id, name, cls, group, status:"draft", reviewed:null, brands{us,ph}, summary, mechanism, ind, indications{approved,other}, boxed, forms, dose{start,titration,range,max,notes[]}, lai (null unless a long-acting injection/depot exists: then {product,start,maintenance,overlap,missed}), special{pregnancy,lactation,renal,hepatic,elderly,pediatric}, effects{common[],serious[]}, profile{<class profile keys>: N|L|M|H}, monitoring[], interactions[], pk{half,notes[]}, notes[] ({year,title,text,source} for notable 2023–2026 changes only), sources[] ({label,url,date:"2026-12"}).

## Rules
- Write every sentence in your own words, plain and concise, for residents and nurses. Short clauses, numbers exact. `**bold**` for the one or two things a resident must not miss per field.
- Every number must come from the fact sheet. If the fact sheet marks something [UNVERIFIED] or lacks it, leave it out (or say "not established"). Do not add facts from memory.
- `indications.approved`: labelled uses with ages. `indications.other`: off-label psychiatric uses ONLY if the fact sheet gives a source URL for them; add that URL to `sources`.
- `ind`: only keys that exist in the class indications map; include approved uses and sourced off-label uses.
- `profile`: use every profile key of the class, levels N/L/M/H, judged from the label adverse-reaction data (relative to the class).
- `brands.ph`: only if the fact sheet confirms a Philippine registration with a URL (then add that URL to sources); else [].
- `sources`: every URL you relied on, with a clear label incl. product and revision date. At least one official label (DailyMed/FDA/EMC).
- Never mention Kaplan, Sadock, Stahl or any textbook.
- British/US spelling: match batch02 (mixed is fine; prefer "behaviour", "anaemia" as batch02 does).
- After writing, from /home/claude/PsychDrugs run: `node ../pd-dev/tools/build_batch.js /home/claude/bNN /tmp/check-bNN.json <ids…>` and fix any errors it reports. Do NOT run merge_batch.js and do not commit.
- Reply with the file list and, per drug, anything you left out because the fact sheet was unclear.
