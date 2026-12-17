# PsychDrugs dev-tools (not published)
- HANDOFF.md: start here.
- audit/audit.js: `node audit/audit.js <PsychStudy>/drugs/data.js audit.json` (per-drug field gaps).
- audit/make_gap_sheet.py: `python3 audit/make_gap_sheet.py audit.json` writes "PsychDrugs data gaps.xlsx" (needs openpyxl).
- qa/smoke.py: serve the app on port 8765, then `python3 qa/smoke.py <out dir>` (needs playwright + chromium).
Check out as a worktree beside the app: `git -C PsychDrugs worktree add ../pd-dev dev-tools`.
