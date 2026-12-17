# PsychDrugs dev-tools (not published)
- HANDOFF.md: start here.
- audit/audit.js: `node audit/audit.js <PsychStudy>/drugs/data.js audit.json` (per-drug field gaps).
- audit/make_gap_sheet.py: `python3 audit/make_gap_sheet.py audit.json` writes "PsychDrugs data gaps.xlsx" (needs openpyxl).
- qa/smoke.py: serve the app on port 8765, then `python3 qa/smoke.py <out dir>` (needs playwright + chromium).
Check out as a worktree beside the app: `git -C PsychDrugs worktree add ../pd-dev dev-tools`.
- qa/shot.py: `python3 ../pd-dev/qa/shot.py <drug-id> out.png` (phone screenshot of one drug page, all sections open).
- tools/build_batch.js: write each drug as `<work dir>/<id>.js` (`module.exports = {…}`), then from PsychDrugs/: `node ../pd-dev/tools/build_batch.js <work dir> build/batches/batchNN.json <ids…>` (checks ind/profile/group keys), then `node tools/merge_batch.js build/batches/batchNN.json`.
- tools/icons_from_art.py: `python3 tools/icons_from_art.py <art.png> ../PsychDrugs` rebuilds every icon and splash from Isay's square art.
- research/batchNN/: per-drug label fact sheets (subagent output) + BRIEF.md (the subagent prompt). The review record for each batch.
- tools/bump_version.py: version bump in app-meta.js, sw.js, package.json, README + new What's new entry (uses today's date).
- tools/numcheck.js: `node numcheck.js <entry.js> <facts.md>` lists numbers in an entry that are not in its fact sheet.
- tools/patch.js: `node patch.js <entry.js> '<js that mutates e>'` edits an entry module safely and rewrites it as JSON.
- tools/show_entry.js / show_entry_full.js: print an entry for review.
- qa/boxed_shot.py: screenshot of a drug page at its boxed warning.
- research/BRIEF-v2.md (fact-sheet brief, any class), research/ENTRY-BRIEF.md (entry-writing brief; paths assume /home/claude/facts and /home/claude/bNN).
