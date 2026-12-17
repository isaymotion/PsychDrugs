# PsychDrugs handoff (updated 2026-12-17, 0.1.7)

## 1. Project and audience
- **PsychDrugs**: a paid psychiatric drug reviewer for iOS (App Store) and Android (Google Play), plus a free web version. Owner: Ma. Isabella P. Navarro, MD (Isay), incoming psychiatry first year, MMWGH, Mariveles, Bataan. Users: psychiatry residents, students and nurses (Philippines first).
- Spun off from the **Drugs: Kaplan + Stahl** section of her PsychStudy app (repo `isaymotion/PsychStudy`, `#/drugs`, PsychStudy 1.9.0).
- Repo: `isaymotion/PsychDrugs` (Git URLs work in lowercase too). `main` = app. `dev-tools` = this doc and helper scripts (never published).
- Web: https://isaymotion.github.io/PsychDrugs/ once Isay turns on Pages (Settings → Pages → main, / root). Privacy URL for both stores: …/PsychDrugs/privacy.html
- Live version: **0.1.7** (commit ae6c6ec): batch 09 drafts (biperiden, dexmedetomidine, droperidol, levomepromazine, thiamine), PNF links for biperiden and thiamine. 0.1.6 (834d6c4): Philippine Formulary feature. 0.1.5 (e1df161): batches 02–08 drafted (59 drafts awaiting review), batch 01 reviewed. 0.1.4 (65181b3) = batch 02 + boxed-warning layout fix.
- Project doc `claude/PsychDrugs store roadmap.md` holds the decisions and store plan. Gap tracker: Claude Sheet "PsychDrugs data gaps" https://claude.ai/artifact/J3psaQ6g9d1rfLdmMCj56i (255 audited drugs × 19 fields + 5 batch-09 rows, 74 v1 core rows flagged, Status dropdown; Summary tab).

## 2. Fixed rules
- **Content is rewritten independently** from US FDA labeling (DailyMed) and current guidelines (APA, NICE, CANMAT, WFSBP, Philippine FDA for local brands). Textbooks (Kaplan & Sadock, Stahl) are never quoted or closely paraphrased and never named in entries; at most "further reading" on the Sources page. No "Kaplan/Stahl" in app name, listing, screenshots.
- Each drug has `status`: `seed` (PsychStudy copy, dev only) → `draft` (rewritten by Claude, with sources) → `reviewed` (Isay checked it; date set). **Only Isay sets `reviewed`.** Store builds ship reviewed drugs only.
- Claude keeps clinical content decisions and final review; use subagents (Sonnet) for mechanical work (her standing preference).
- Attribution, exact: `App created by Isabella Navarro, MD. Latest version <Month YYYY>. isaymotion@gmail.com`
- Storage prefix `pd:v1:` (PsychStudy uses `p:v1:`, same origin). Cache prefix `psychdrugs-`. Bundle ID `io.github.isaymotion.psychdrugs`.
- Design: isaymotion app design system (skill `isaymotion-app-design`), **hue 244 since 0.1.3** (top bar #211C6E navy-purple, dark #0F0E20; Isay chose navy-purple to match the icon; hue 233 = exact icon navy was rejected because palette.py flags it as within 2° of Kaplan's indigo 235). Was hue 200 (#1C536E) before; theme-color, manifest, capacitor.config.json and STORE.md updated too. Icon = Isay's pixel-art bottle, updated 0.1.2: green STUDY bottle with PSYCH DRUGS banner (source `build/assets/icon-only.png`; maskable/splash background navy #252E71). Regenerate the whole set from her art with `python3 ../pd-dev/tools/icons_from_art.py <art.png> PsychDrugs` (fills the black outer corners: frame blue for full-bleed icons, transparent/navy for maskable, foreground and splash; FASTOCTREE quantize keeps the purple beads).
- Decisions: Education category (secondary Medical), paid / Pro unlock later, Isay has a Mac with Xcode and both developer accounts (Apple, Google). Positioning: study and review aid, not a prescribing tool; first-launch safety note must stay.

## 3. Architecture and data
```
index.html css/app.css js/app.js       shell (starter from the design skill)
js/drugs.js css/drugs.css              drug screens: #/drugs, #/drugs/d/<id>, /compare/<a,b>, /deck[/scope], /monitor
js/native.js                           Capacitor haptics, share, daily reminder (no-op on web)
js/ph.js data/ph-formulary.js          Philippine formulary layer (window.PDPH / window.PH_FORMULARY): #/ph page, PNF line on drug pages, In the PNF + MAP-MH chips, MAP-MH badge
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
Class ids (from PsychStudy): antipsychotics, antidepressants, mood-stabilizers, anxiolytics, hypnotics, stimulants, cognitive, substance, sideeffect, sexual, supplement. Each class has `groups` (e.g. antipsychotics: fga-high, fga-mid, fga-low, sga, new), `profile` dims and `lowFilters`, `indications` map.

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
   Faster flow used for batches 03–08: research agents write fact sheets from `pd-dev/research/BRIEF-v2.md` (any class), then Sonnet entry-writer agents turn fact sheets into entries from `pd-dev/research/ENTRY-BRIEF.md`; Claude reviews each entry (`node ../pd-dev/tools/numcheck.js <entry.js> <facts.md>` flags any number not in the fact sheet; `node ../pd-dev/tools/patch.js <entry.js> '<js mutating e>'` edits safely), then independent checker agents verify safety-critical numbers against the live label URLs before merge.
3. Write each entry as `/home/claude/bNN/<id>.js` (`module.exports = {…}`), assemble and check with `node ../pd-dev/tools/build_batch.js /home/claude/bNN build/batches/batchNN.json <ids…>` (commit the JSON, it is the review record), then `node tools/merge_batch.js build/batches/batchNN.json`. Save the subagent fact sheets to `pd-dev/research/batchNN/`.
4. Run the smoke test (Commands) and look at one drug page: `python3 ../pd-dev/qa/shot.py <id> /tmp/x.png`, then Read the PNG.
5. Bump version (patch): `data/app-meta.js`, `sw.js` VERSION, `package.json`, README line; add a What's new entry (`type: 'content'`); run `make_offline_list.py .` and `check_sw.py .`.
6. Commit "0.1.N: batch NN drafts (<drugs>)" and push; confirm with `git ls-remote origin main`.
7. Update the Sheet Status column (In progress / Done) for those rows; update this doc's status table and next step (dev-tools + project `claude/handoff.md`).
8. Tell Isay which drugs to review. When she approves, set `status:"reviewed"`, `reviewed:"YYYY-MM-DD"` (merge again) and bump version.
Also fix the same gaps in PsychStudy's Drugs section when she asks (its data is generated by `build/build_drugs.js` on PsychStudy's dev-tools branch from the kaplan/ and stahl/ data; book-tagged fields stay book-sourced there; non-book facts go in `updates` with sources).

## 5. Commands
```
git clone https://github.com/isaymotion/psychdrugs PsychDrugs
git -C PsychDrugs worktree add ../pd-dev dev-tools      # this doc + audit/ qa/ tools/ research/ (see its README)
S=<path to isaymotion-app-design skill>
python3 $S/scripts/check_design.py PsychDrugs --browser   # PASS — design contract met (delete _qa/ after)
python3 $S/scripts/check_sw.py PsychDrugs                 # PASS ok
python3 $S/scripts/make_offline_list.py PsychDrugs        # after every version bump
cd PsychDrugs && (python3 -m http.server 8765 &) && python3 ../pd-dev/qa/smoke.py /tmp/qa   # prints each route, "errors []"
node tools/check_release.js data/drugs.js                 # lists drugs not ready (exit 1 until reviewed)
python3 ../pd-dev/tools/bump_version.py 0.1.5 0.1.6 "<title>" "<what's new text>"   # version bump + What's new
node ../pd-dev/tools/show_entry.js <entry.js>             # review print; numcheck.js / patch.js see §4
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
| Drugs in data | 205 (131 seed, 64 draft, 10 reviewed); amisulpride (0.1.4), varenicline (0.1.5) and the 5 batch-09 drugs (0.1.7) added. New anxiolytics group `a2` ("α2-adrenergic agonist sedative", short "α2 agonist") for dexmedetomidine (0.1.7). New substance-class group `smoking` ("Smoking cessation") and indication key `smoking` for varenicline |
| Drafts rewritten from labels | 64 awaiting Isay's review: batch 09 (0.1.7) biperiden, dexmedetomidine, droperidol, levomepromazine, thiamine (record `pd-dev/research/batch09`, `build/batches/batch09.json`); and the earlier 59, every one with linked label sources: batch 02 (0.1.4) asenapine, brexpiprazole, cariprazine, chlorpromazine, lurasidone, ziprasidone, amisulpride; batches 03–08 (0.1.5) the other 52 v1 core drugs (list in Sheet, Status "In progress"). Research record: `pd-dev/research/batch02`–`batch08`; review records `build/batches/batch02.json`–`batch08.json` |
| Reviewed | 10 (all of batch 01, Isay, 2026-12-17; shipped in 0.1.3). Each shows its linked sources and "Last reviewed" date on the drug page |
| v1 core list | 74 Sheet rows: rows 2–70 (69) plus the 5 batch-09 drugs appended at rows 257–261 (they were not in PsychStudy, so not in the audit). 10 reviewed (Done), 64 drafted (In progress). **Every v1 core drug is now in the app.** |
| Independent check (0.1.5) | Separate agents checked 24 high-risk drafts against live labels; fixes applied (missing contraindications for imipramine, carbamazepine, valproate, methadone, midazolam, ziprasidone, chlorpromazine, amisulpride, rivastigmine, asenapine; methadone day-1 50 mg cap wording; paroxetine QT/CYP2D6 class contraindication; cariprazine CYP3A4 starts) |
| Philippine formulary feature | **done (0.1.6)**: `#/ph` page (47 PNF psychiatric items in 8 use groups, 45 linked to app drugs since 0.1.7, 2 greyed: bromazepam, nicotine), PNF line + MAP-MH badge on drug pages and list rows, "In the PNF" and "MAP-MH" chips on `#/drugs`, menu + home tile + search. MAP-MH = 19 medicines from the AO 2021-0012 requisition list (Form 1). Record: `pd-dev/research/ph-formulary/README.md` |
| GitHub Pages on | not yet (Isay) |
| Pro unlock / IAP | not started |

Key gaps (from audit, whole PsychStudy section): 59 Stahl-only drugs have no dosing; Kaplan drugs missing start 22, range 12, max 47, half-life 65; special populations missing for about 200; no LAI initiation/loading or oral-overlap schedules; 78 Kaplan drugs without post-publication updates.

## 7. Next step
All 57 former seeds plus amisulpride and varenicline are drafted (0.1.4, 0.1.5). Isay's earlier message called the 57 "reviewed", but they were textbook-derived seeds, so she chose (2026-12-17) to have all 57 rewritten as sourced drafts first; **they still need her review**. When she approves a set: `status:"reviewed"`, `reviewed:"YYYY-MM-DD"` in its batch JSON, merge, bump version, Sheet row → Done.
Points for her review: profile levels (N/L/M/H) are judgement calls; hydroxyzine has no class `ind` key that fits (ind []); lithium shows label targets (0.8–1.2 / 0.8–1.0 mEq/L) with the NICE 0.6–0.8 mmol/L target as a separate note; bupropion XL max set to 300 mg (label §5.3) with the 450 mg wording noted; trazodone half-life from a Canadian monograph (labelled); agomelatine and melatonin from UK SmPCs; PH brands confirmed only for Latuda and Spravato.
**Philippine Formulary (0.1.6) is done.** Data in `data/ph-formulary.js` (edit by hand; schema in its header comment; `id` = app drug id or null, `pnf`, `mapmh`, `src` = source indexes, `notes` = page footnotes). When a drug is added to the app, set its `id` there so the page links it (done for biperiden and thiamine in 0.1.7). Open points for Isay: (1) spot-check forms against the PNF PDF (WebFetch gives summaries, not raw text; page refs varied ±1); (2) PNF symbol (1) legend was read ambiguously, shown as "specialist use (PNF note 1)"; (3) amitriptyline, lorazepam, imipramine, mirtazapine, paroxetine, trihexyphenidyl, benztropine are confirmed absent from the 8th-ed. list (two reads); (4) the live ePNF (pnf.doh.gov.ph, PA 2025-0060, as of 19 Sep 2025) could not be read, so additions after Jan 2025 are unverified; (5) HTA Council preliminary recommendation (Apr 2026) on paroxetine and vortioxetine not yet final, mentioned on the page only.
**Batch 09 (0.1.7) is done**: all 5 drafted and merged; the v1 core list is complete in the app. Points for her review of batch 09: biperiden has no US label (Swedish 2018 + Irish Retard 2020 SmPCs, MSF guidance; no taper advice in sources; ind includes akathisia from the Irish Retard SmPC; PH brand Aketon 2 mg tablet confirmed on the PH FDA portal); levomepromazine from UK Nozinan SmPCs (Apr 2026) + Scottish palliative guideline for antiemetic/agitation doses (no psychiatric rapid-tranquillisation source found); dexmedetomidine placed in anxiolytics (new group `a2`) so it appears under the Acute agitation filter, Igalmi facts from the 11/2026 PI copy on Drugs.com (DailyMed page not reachable) incl. the at-home regimen (120 mcg, ≥12 h apart, not ≥65 or hepatic impairment; approved 16 Nov 2026, Teva); droperidol label is the 2023 American Regent generic, agitation sourced only to the Taylor 2017 RCT (no guideline dose), half-life not in the label; thiamine filed under substance › alcohol with ind `aud` (no Wernicke key exists), doses attributed per source (US label, UK 125 mg/mL SmPC, EFNS, NICE CG100 without numbers). Profile levels for weight/prolactin/ach (droperidol, levomepromazine) are judgement calls with no label data.
**Next**: Isay's review of the 64 drafts whenever she sends approvals; Pages on, Pro unlock, native builds.
Briefs: `pd-dev/research/BRIEF-v2.md` (fact sheets, any class) and `ENTRY-BRIEF.md` (entry writing).

## 8. Pitfalls
- philhealth.gov.ph and law.upd.edu.ph are blocked for the shell (proxy 403); WebFetch works. The AO 2021-0012 PDF is a scan: its MAP-MH requisition list is past character 100000 (use WebFetch `offset: 100000`).
- WebFetch returns a small model's summary of each label, not raw text, and long labels truncate at 100k characters: verify key tables (LAI conversions, ANC thresholds, missed-dose rules) with a targeted WebFetch prompt asking for verbatim text before writing them.
- css/drugs.css had a leftover `.dupd` pill rule (from PsychStudy) that overrode the Recent-changes box; removed in 0.1.3. Don't reuse `.dupd` for anything else.
- `merge_batch.js` does not check `ind` and `profile` keys against the class; `tools/build_batch.js` (dev-tools) does. Class indication keys are e.g. `schizophrenia`, not `scz`.
- Shell network is allowlisted: use WebFetch/WebSearch for DailyMed, not curl.
- `new_app.py` defaulted the storage prefix to `p:v1:` (PsychStudy's); already changed to `pd:v1:`. Check on any re-scaffold.
- The first-launch gate blocks Playwright clicks; it skips when `navigator.webdriver` is true. Keep that line.
- `make_offline_list.py` includes any folder not in its skip list: keep native asset sources in `build/`.
- Pushed PNG icons are quantized to 256 colours to keep the offline cache small (0.8 MB total).
- `gh` CLI token in the container is invalid; git push over HTTPS works after `add_repo` with push access.
- Sheets edits go through the Claude Docs connector (`update` with workbook engine); the Sheet node id came from its creation result: d1d66bb4-f50b. Status col F, notes col G, rows 2–70 = v1 core, plus rows 257–261 = batch 09 (v1 core, appended in 0.1.7). Read cells with payload `{"kind":"readCells","sheet":"Drug gaps","range":…}` and container `{"kind":"project","id":"8a1058d0-28cb-4f99-adcd-d5df488e609b"}`. Write only the rows you change (null clears a cell).
- css/drugs.css had a stray `.dbox` checkbox rule that squeezed every boxed warning into a 38 px column (live since 0.1.0); removed in 0.1.4. `.dbox` is the boxed-warning callout only.
- Sub-agents share the account usage limit; on a 5-hour limit they stop without output. Resume each with SendMessage after the reset rather than restarting.
- Entry writers tended to add meta text ("not captured", "labels reviewed", "not verified this pass") and content-free "label revised" notes; grep for these before merging. Notes `year` must be a string.
- Remote moved to `https://github.com/isaymotion/PsychDrugs.git` (old lowercase URL still redirects).
- DailyMed search pages (search.cfm) are not fetchable without a user prompt; reach a label through a WebSearch result link instead. Igalmi's DailyMed page could not be found this way (0.1.7 used the Drugs.com PI copy).
- New drugs with no seed: tell the entry writer the cls/group/ind keys explicitly; a new class group is added by editing `classes` in data/drugs.js once (merge_batch keeps it).

## 9. Files to re-attach
None needed for batches (sources are online). PsychStudy is public (clone it to rebuild the gap audit). Re-attach the icon only if it changes.
