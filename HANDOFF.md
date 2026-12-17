# PsychDrugs handoff (updated 2026-12-17)

## 1. Project and audience
- **PsychDrugs**: a paid psychiatric drug reviewer for iOS (App Store) and Android (Google Play), plus a free web version. Owner: Ma. Isabella P. Navarro, MD (Isay), incoming psychiatry first year, MMWGH, Mariveles, Bataan. Users: psychiatry residents, students and nurses (Philippines first).
- Spun off from the **Drugs: Kaplan + Stahl** section of her PsychStudy app (repo `isaymotion/PsychStudy`, `#/drugs`, PsychStudy 1.9.0).
- Repo: `isaymotion/PsychDrugs` (Git URLs work in lowercase too). `main` = app. `dev-tools` = this doc and helper scripts (never published).
- Web: https://isaymotion.github.io/PsychDrugs/ once Isay turns on Pages (Settings → Pages → main, / root). Privacy URL for both stores: …/PsychDrugs/privacy.html
- Live version: **0.1.2** (commit 05206ca): batch 01 drafts + updated icon.
- Project doc `claude/PsychDrugs store roadmap.md` holds the decisions and store plan. Gap tracker: Claude Sheet "PsychDrugs data gaps" https://claude.ai/artifact/J3psaQ6g9d1rfLdmMCj56i (255 drugs × 19 fields, 70 v1 core drugs flagged, Status dropdown; Summary tab).

## 2. Fixed rules
- **Content is rewritten independently** from US FDA labeling (DailyMed) and current guidelines (APA, NICE, CANMAT, WFSBP, Philippine FDA for local brands). Textbooks (Kaplan & Sadock, Stahl) are never quoted or closely paraphrased and never named in entries; at most "further reading" on the Sources page. No "Kaplan/Stahl" in app name, listing, screenshots.
- Each drug has `status`: `seed` (PsychStudy copy, dev only) → `draft` (rewritten by Claude, with sources) → `reviewed` (Isay checked it; date set). **Only Isay sets `reviewed`.** Store builds ship reviewed drugs only.
- Claude keeps clinical content decisions and final review; use subagents (Sonnet) for mechanical work (her standing preference).
- Attribution, exact: `App created by Isabella Navarro, MD. Latest version <Month YYYY>. isaymotion@gmail.com`
- Storage prefix `pd:v1:` (PsychStudy uses `p:v1:`, same origin). Cache prefix `psychdrugs-`. Bundle ID `io.github.isaymotion.psychdrugs`.
- Design: isaymotion app design system (skill `isaymotion-app-design`), hue 200 (top bar #1C536E). Icon = Isay's pixel-art bottle, updated 0.1.2: green STUDY bottle with PSYCH DRUGS banner (source `build/assets/icon-only.png`; maskable/splash background navy #252E71). Regenerate the whole set from her art with `python3 ../pd-dev/tools/icons_from_art.py <art.png> PsychDrugs` (fills the black outer corners: frame blue for full-bleed icons, transparent/navy for maskable, foreground and splash; FASTOCTREE quantize keeps the purple beads).
- Decisions: Education category (secondary Medical), paid / Pro unlock later, Isay has a Mac with Xcode and both developer accounts (Apple, Google). Positioning: study and review aid, not a prescribing tool; first-launch safety note must stay.

## 3. Architecture and data
```
index.html css/app.css js/app.js       shell (starter from the design skill)
js/drugs.js css/drugs.css              drug screens: #/drugs, #/drugs/d/<id>, /compare/<a,b>, /deck[/scope], /monitor
js/native.js                           Capacitor haptics, share, daily reminder (no-op on web)
data/drugs.js                          window.PD = {built, classes:[…], drugs:[…]}  (one-line JSON)
data/app-meta.js changelog.js hospital.js strings.js
sw.js js/offline.js offline-files.json web offline cache
tools/seed_from_psychstudy.js          PSD → PD seed (status seed)
tools/merge_batch.js                   merge a JSON array of entries into data/drugs.js (validates)
tools/check_release.js                 release gate
tools/build_www.js                     www/ for Capacitor (--release = reviewed only)
build/assets/                          icon-only, icon-foreground, icon-background, splash(-dark) for @capacitor/assets
package.json capacitor.config.json STORE.md privacy.html
```
Class ids (from PsychStudy): antipsychotics, antidepressants, mood-stabilizers, anxiolytics, hypnotics, stimulants, cognitive, substance, sideeffect, sexual, supplement. Each class has `groups` (e.g. antipsychotics: fga, sga, …), `profile` dims and `lowFilters`, `indications` map.

Drug entry (all keys required by merge_batch.js):
```json
{"id":"paliperidone","name":"Paliperidone","cls":"antipsychotics","group":"sga","status":"draft","reviewed":null,
 "brands":{"us":["Invega","Invega Sustenna"],"ph":[]},
 "summary":"One line.","mechanism":"…","ind":["schizophrenia"],
 "indications":{"approved":["Schizophrenia"],"other":[]},
 "boxed":["Increased mortality in elderly patients with dementia-related psychosis."],
 "forms":"ER tablets 1.5, 3, 6, 9 mg; …",
 "dose":{"start":"…","titration":"…","range":"…","max":"…","notes":["…"]},
 "lai":{"product":"…","start":"…","maintenance":"…","overlap":"…","missed":"…"},
 "special":{"pregnancy":"…","lactation":"…","renal":"…","hepatic":"…","elderly":"…","pediatric":"…"},
 "effects":{"common":["…"],"serious":["…"]},
 "profile":{"weight":"M","eps":"M","prolactin":"H","sedation":"L"},
 "monitoring":["…"],"interactions":["…"],
 "pk":{"half":"…","notes":["…"]},
 "notes":[{"year":"2025","title":"…","text":"…","source":"…"}],
 "sources":[{"label":"Invega Sustenna prescribing information (DailyMed)","url":"https://dailymed.nlm.nih.gov/…","date":"2026-12"}]}
```
Profile levels: N none/minimal, L low, M moderate, H high, using the class's profile keys. `**bold**` allowed in text. `lai` null when not applicable. The deck builds cards automatically from mechanism, dose, serious effects, monitoring and summary.

## 4. Per-batch recipe (about 10 drugs)
1. Pick the batch from the v1 core list (Sheet, "v1 core" = Yes). Read the seed entries in data/drugs.js for structure only.
2. For each drug, WebFetch the DailyMed label (search "DailyMed <drug>" first; shell curl is blocked) and the relevant guideline; write the entry in your own words; every number traceable to a source; add a `sources` item per page used. PH brands: only from a source (PH FDA verification portal or PNF); else leave `ph: []`.
3. Save as `build/batches/batchNN.json` (commit it, it is the review record), run `node tools/merge_batch.js build/batches/batchNN.json`.
4. Run the smoke test (Commands) and look at one drug page screenshot.
5. Bump version (patch): `data/app-meta.js`, `sw.js` VERSION, `package.json`, README line; add a What's new entry (`type: 'content'`); run `make_offline_list.py .` and `check_sw.py .`.
6. Commit "0.1.N: batch NN drafts (<drugs>)" and push; confirm with `git ls-remote origin main`.
7. Update the Sheet Status column (In progress / Done) for those rows; update this doc's status table and next step (dev-tools + project `claude/handoff.md`).
8. Tell Isay which drugs to review. When she approves, set `status:"reviewed"`, `reviewed:"YYYY-MM-DD"` (merge again) and bump version.
Also fix the same gaps in PsychStudy's Drugs section when she asks (its data is generated by `build/build_drugs.js` on PsychStudy's dev-tools branch from the kaplan/ and stahl/ data; book-tagged fields stay book-sourced there; non-book facts go in `updates` with sources).

## 5. Commands
```
git clone https://github.com/isaymotion/psychdrugs PsychDrugs
git -C PsychDrugs worktree add ../pd-dev dev-tools      # this doc + audit/ + qa/
S=<path to isaymotion-app-design skill>
python3 $S/scripts/check_design.py PsychDrugs --browser   # PASS — design contract met (delete _qa/ after)
python3 $S/scripts/check_sw.py PsychDrugs                 # PASS ok
python3 $S/scripts/make_offline_list.py PsychDrugs        # after every version bump
cd PsychDrugs && (python3 -m http.server 8765 &) && python3 ../pd-dev/qa/smoke.py /tmp/qa   # prints each route, "errors []"
node tools/check_release.js data/drugs.js                 # lists drugs not ready (exit 1 until reviewed)
node tools/build_www.js [--release]
# Gap sheet rebuild: node ../pd-dev/audit/audit.js <PsychStudy>/drugs/data.js audit.json && python3 ../pd-dev/audit/make_gap_sheet.py audit.json
```
Capacitor 9.2 needs Node 24+ (container has older Node; native builds happen on Isay's Mac, steps in STORE.md).

## 6. Status
| Item | State |
|---|---|
| App shell, drug screens, deck, compare, monitoring sheet, safety gate, privacy page | done (0.1.0) |
| Icon (Isay's pixel-art bottle), splash sources | done (0.1.1); replaced with STUDY / PSYCH DRUGS version (0.1.2) |
| Capacitor config, release gate, STORE.md | done; ios/ and android/ not yet added (on her Mac) |
| Drugs in data | 198 (188 seed, 10 draft); flupenthixol and zuclopenthixol added in batch 01 |
| Drafts rewritten from labels | 10 (batch 01, 0.1.2): haloperidol, fluphenazine, flupenthixol, zuclopenthixol, risperidone, paliperidone, aripiprazole, olanzapine, clozapine, quetiapine. Sheet rows set to In progress |
| Reviewed | 0 |
| v1 core list | 70 drugs (Sheet). Missing from data entirely: biperiden, dexmedetomidine, droperidol, levomepromazine, thiamine |
| GitHub Pages on | not yet (Isay) |
| Pro unlock / IAP | not started |

Key gaps (from audit, whole PsychStudy section): 59 Stahl-only drugs have no dosing; Kaplan drugs missing start 22, range 12, max 47, half-life 65; special populations missing for about 200; no LAI initiation/loading or oral-overlap schedules; 78 Kaplan drugs without post-publication updates.

## 7. Next step
**Isay reviews batch 01** (10 drafts above). Points to check first:
- Clozapine: June 2025 label changes (REMS ended 13 Jun 2025; restart rule 1 day missed → 40–50%, 2 days → ~25%, longer → 12.5 mg). Troponin/CRP weekly × 4 is stated as local practice, not label: keep or drop?
- Flupenthixol/zuclopenthixol from UK SmPCs (EMC); flupenthixol `ph: ["Fluanxol Depot"]` from the PH FDA list (DR-XY3945, valid to 30 Jul 2026, renewal unverified). Zuclopenthixol group set to fga-mid. Fluanxol low-dose depression use mentioned as UK-only.
- Risperidone: Uzedy bipolar I maintenance (Oct 2025) from a news report; the current Uzedy label (bipolar doses) was not read. Risvan US marketing status unknown.
- Paliperidone: Erzofri label taken from Luye's site (DailyMed copy not read); its missed-dose table was partly garbled, so only the Sustenna/Trinza/Hafyera missed-dose rules are given.
- Haloperidol/fluphenazine: old non-PLR labels have no kinetics, renal or missed-dose sections; oral PK and fluphenazine kinetics come from AHFS (drugs.com monograph), cited.
- Aripiprazole: PH brand Abilify Maintena from a PH FDA-hosted PI. Oral titration "no sooner than every 2 weeks" and adolescent steps are from Claude's knowledge of the label, not the fetched text: verify.
- Olanzapine Relprevv Table 1 verified directly. Profiles set: olanzapine sedation H, prolactin M, ach M (seed had ach H).
When she approves: set `status:"reviewed"`, `reviewed:"YYYY-MM-DD"` per drug in `build/batches/batch01.json`, merge, bump to 0.1.N, Sheet → Done.

Then **batch 02** = remaining antipsychotics: chlorpromazine, ziprasidone, lurasidone, amisulpride (UK SmPC), brexpiprazole, cariprazine, asenapine. Then the 5 v1 core drugs missing from data (biperiden, dexmedetomidine, droperidol, levomepromazine, thiamine). Next version 0.1.3; next What's new entry goes first in data/changelog.js.
Research record: label fact sheets per drug in `pd-dev/research/batchNN/` (written by Sonnet subagents from WebFetch; brief in `research/batch01/BRIEF.md`). Reuse that brief for batch 02.
Open question for Isay: change the app's top-bar colour to the icon's navy-purple, or keep the blue.

## 8. Pitfalls
- WebFetch returns a small model's summary of each label, not raw text, and long labels truncate at 100k characters: verify key tables (LAI conversions, ANC thresholds, missed-dose rules) with a targeted WebFetch prompt asking for verbatim text before writing them.
- `merge_batch.js` does not check `ind` and `profile` keys against the class; batch 01 checked them with a one-off node snippet (class indication keys are e.g. `schizophrenia`, not `scz` as in the example above).
- Shell network is allowlisted: use WebFetch/WebSearch for DailyMed, not curl.
- `new_app.py` defaulted the storage prefix to `p:v1:` (PsychStudy's); already changed to `pd:v1:`. Check on any re-scaffold.
- The first-launch gate blocks Playwright clicks; it skips when `navigator.webdriver` is true. Keep that line.
- `make_offline_list.py` includes any folder not in its skip list: keep native asset sources in `build/`.
- Pushed PNG icons are quantized to 256 colours to keep the offline cache small (0.8 MB total).
- `gh` CLI token in the container is invalid; git push over HTTPS works after `add_repo` with push access.
- Sheets edits go through the Claude Docs connector (`update` with workbook engine); the Sheet node id came from its creation result: d1d66bb4-f50b.

## 9. Files to re-attach
None needed for batches (sources are online). PsychStudy is public (clone it to rebuild the gap audit). Re-attach the icon only if it changes.
