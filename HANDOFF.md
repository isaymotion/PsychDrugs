# PsychDrugs handoff (updated 2026-12-23, 0.3.4)

## 1. Project and audience
- **PsychDrugs**: a paid psychiatric drug reviewer for iOS (App Store) and Android (Google Play), plus a free web version. Owner: Ma. Isabella P. Navarro, MD (Isay), incoming psychiatry first year, MMWGH, Mariveles, Bataan. Users: psychiatry residents, students and nurses (Philippines first).
- Spun off from the **Drugs: Kaplan + Stahl** section of her PsychStudy app (repo `isaymotion/PsychStudy`, `#/drugs`, PsychStudy 1.9.0).
- Repo: `isaymotion/PsychDrugs` (Git URLs work in lowercase too). `main` = app. `dev-tools` = this doc and helper scripts (never published).
- Web: https://isaymotion.github.io/PsychDrugs/ (Pages is on; checked 2026-12-23, serving 0.2.1). Privacy URL for both stores: …/PsychDrugs/privacy.html
- Live version: **0.3.4** (0f7b64f): batch 17 drafts (10 drugs) added, awaiting review. 0.3.3 (66aff7b): batch 16 marked reviewed (Isay, 2026-12-23). 0.3.2 (5d69d61): batch 16 drafts added. 0.3.1 (2473cb3): batch 15 marked reviewed (Isay, 2026-12-23); buprenorphine entry fixed with her yes (no fixed maximum, target-dose wording removed). 0.3.0 (b56f716): batch 15 drafts added; PNF forms extended for tramadol (injection) and levodopa–carbidopa (ER 200/50). 0.2.9 (c0a8675): batches 11, 13, 14 marked reviewed (Isay, 2026-12-23). Earlier: **0.2.8** (df94d93): small additions to six drafts (Lyrica CR, Cycloset, moclobemide schizophrenia warning, filter keys for gabapentin, clonidine, buprenorphine-naloxone). Earlier: **0.2.7** (commit 1bc982f): PNF line fixed for 9 general medicines (`PH_FORMULARY.general` in data/ph-formulary.js; when adding a non-psychiatric drug, check the PNF and add it there). 0.2.6 (4df74a4): batches 13 and 14 drafts added, awaiting review. 0.2.5 (564ba5e): batch 11 drafts added, awaiting review. 0.2.4 (88036d4, from another chat): batches 10 and 12 marked reviewed (Isay, 2026-12-23), sideeffect group `vmat2` and indication `td` added. 0.2.3 (cbbdf16): batch 12 drafts added, awaiting review. 0.2.2 (565f1b2): batch 10 drafts (10 antipsychotics) added, awaiting review. 0.2.1 (175864e): Isay reviewed all 64 remaining drafts (batches 02–09) on 2026-12-23, so **all 74 v1 core drugs are reviewed** and `build_www.js --release` ships 74. 0.1.8–0.2.0 (d2aae0e, 4c3529c, 4ab41de) were shell fixes from another chat: iOS 26+ top-bar blur in the Home Screen app, less space above the top bar on existing iPhone installs, full screen from the sidebar button. 0.1.7 (ae6c6ec): batch 09 drafts (biperiden, dexmedetomidine, droperidol, levomepromazine, thiamine), PNF links for biperiden and thiamine. 0.1.6 (834d6c4): Philippine Formulary feature. 0.1.5 (e1df161): batches 02–08 drafted (59 drafts awaiting review), batch 01 reviewed. 0.1.4 (65181b3) = batch 02 + boxed-warning layout fix.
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
| Drugs in data | 207 (53 seed, 10 draft, 144 reviewed); amisulpride (0.1.4), varenicline (0.1.5) and the 5 batch-09 drugs (0.1.7) added. New anxiolytics group `a2` ("α2-adrenergic agonist sedative", short "α2 agonist") for dexmedetomidine (0.1.7). New substance-class group `smoking` ("Smoking cessation") and indication key `smoking` for varenicline |
| Drafts rewritten from labels | **batch 17 (0.3.4) awaits Isay's review**; batch 16 reviewed (0.3.3); batch 15 reviewed (0.3.1); batches 11, 13, 14 reviewed (0.2.9); batches 10 and 12 reviewed (0.2.4); earlier ones all reviewed. Batch 02 (0.1.4), batches 03–08 (0.1.5) and batch 09 (0.1.7), every one with linked label sources. Research record: `pd-dev/research/batch02`–`batch09`; review records `build/batches/batch02.json`–`batch09.json` (status reviewed, date 2026-12-23) |
| Reviewed | 74 = every v1 core drug: batch 01 (10, Isay, 2026-12-17, shipped 0.1.3) and batches 02–09 (64, Isay, 2026-12-23, shipped 0.2.1). Each shows its linked sources and "Last reviewed" date on the drug page |
| v1 core list | 74 Sheet rows: rows 2–70 (69) plus the 5 batch-09 drugs appended at rows 257–261 (they were not in PsychStudy, so not in the audit). All 74 reviewed, Status Done, notes col G "Reviewed <date> (<version>)" (Sheet revision 9). **Every v1 core drug is in the app and reviewed.** |
| Independent check (0.1.5) | Separate agents checked 24 high-risk drafts against live labels; fixes applied (missing contraindications for imipramine, carbamazepine, valproate, methadone, midazolam, ziprasidone, chlorpromazine, amisulpride, rivastigmine, asenapine; methadone day-1 50 mg cap wording; paroxetine QT/CYP2D6 class contraindication; cariprazine CYP3A4 starts) |
| Philippine formulary feature | **done (0.1.6)**: `#/ph` page (47 PNF psychiatric items in 8 use groups, 45 linked to app drugs since 0.1.7, 2 greyed: bromazepam, nicotine), PNF line + MAP-MH badge on drug pages and list rows, "In the PNF" and "MAP-MH" chips on `#/drugs`, menu + home tile + search. MAP-MH = 19 medicines from the AO 2021-0012 requisition list (Form 1). Record: `pd-dev/research/ph-formulary/README.md` |
| GitHub Pages on | **yes**; app and privacy.html load (checked 2026-12-23) |
| Release build dry run (2026-12-23) | `build_www.js --release` ships 74, gate passes, smoke test passes on `www/` (its one error, sw.js 404, is expected: the service worker is left out on purpose). PNF page links 35 drugs there, none dead. No textbook name is visible in the app. Optional tidy-up: the bundle still holds hidden ones (the switched-off `APP_LINKS` list in data/app-meta.js, `SHOW_OTHER_APPS = false`, and code comments in css/ and js/) that build_www.js could strip |
| Pro unlock / IAP | not started |

Key gaps (from audit, whole PsychStudy section): 59 Stahl-only drugs have no dosing; Kaplan drugs missing start 22, range 12, max 47, half-life 65; special populations missing for about 200; no LAI initiation/loading or oral-overlap schedules; 78 Kaplan drugs without post-publication updates.

## 7. Next step
**Review done (0.2.1)**: Isay reviewed all 64 drafts (batches 02–09) on 2026-12-23 with no changes requested; they are `status:"reviewed"`, `reviewed:"2026-12-23"` in their batch JSONs and data/drugs.js. The review points listed for her (profile levels as judgement calls, hydroxyzine `ind` [], lithium label vs NICE targets, bupropion XL 300 mg max, trazodone half-life from a Canadian monograph, agomelatine/melatonin/levomepromazine from UK SmPCs, biperiden from Swedish/Irish SmPCs, dexmedetomidine in group `a2` with Igalmi facts from the Drugs.com PI copy, droperidol agitation from the Taylor 2017 RCT, thiamine under substance › alcohol with ind `aud`, PH brands confirmed only for Latuda, Spravato and Aketon) are accepted as shown.
**Isay decided 2026-12-23: every PsychStudy drug goes in the app.** Next 50 in batches of 10 (batches 10-14), then the rest in future updates; lists in `pd-dev/research/EXPANSION-PLAN.md`. Seeds stay out of store builds until rewritten and reviewed. One Sonnet agent now does fact sheet + entry for 3-4 drugs, Claude reviews, a separate checker agent verifies against live labels.
**Batch 15 (0.3.0), drafted and reviewed 2026-12-23 (0.3.1)**: phenytoin, levetiracetam, tramadol, carbidopa-levodopa, promethazine, metoprolol, liothyronine, sildenafil, armodafinil, semaglutide. Fact sheets in `research/batch15/`; two checker agents compared every entry with live labels and fixes were applied. Points shown to Isay and accepted: (a) metoprolol has no boxed warning in the entry (absent from the current labels checked; abrupt-stop warning kept in dosing); (b) carbidopa-levodopa has no `ind` filter key because drug-induced parkinsonism is not a labelled use; (c) metoprolol lost `social` and tramadol lost `depression` (no adequate source); (d) semaglutide: Rybelsus kept as a brand although its 3/7/14 mg tablets are no longer distributed in the US; NAION warning Nov 2026; (e) semaglutide with clozapine: thin evidence for the bowel caution; (f) PNF: promethazine, liothyronine, sildenafil, armodafinil, semaglutide not listed (2022 EML). 
**Batch 17 (0.3.4), drafted 2026-12-23, awaits review**: tadalafil, vardenafil, avanafil, pramipexole, ropinirole, cyproheptadine, orlistat, zonisamide, amlodipine, solriamfetol. Fact sheets in `research/batch17/` (the checker fixes made after them are in the entries and their sources, not in the sheets). Every entry was compared with labels by an independent checker and fixed. Points for Isay: (a) ropinirole has empty `ind` (depression = 8-patient chart review, SSRI sexual dysfunction = one weak study; both said in the entry); (b) cyproheptadine keeps only `sexual`; akathisia key left out (network meta-analysis does not recommend it); serotonin syndrome is in the text, no filter key exists; (c) pramipexole keeps `dep` on PAX-D 2025 and CANMAT third-line; (d) amlodipine has empty `ind` (no bipolar trial; observational schizophrenia data only); Launders 2026 (PMC13683932, dihydropyridines in severe mental illness) could not be opened, read it if possible; (e) solriamfetol keeps `adhd` on a 60-adult pilot plus a company-reported phase 3, no FDA filing found; EU-only heart contraindications are labelled as EU; (f) orlistat: UK label warning on antidepressants, antipsychotics, lithium and benzodiazepines included; US pregnancy contraindication removed 9/2026; (g) zonisamide keeps `weightloss`; its mania trial was negative; (h) PH brands from the PH FDA product list, validity dates not shown: Lesofat (orlistat, OTC), Amlosyl and Besylon (amlodipine; many other generics exist, plain Norvasc not confirmed); (i) PNF: only amlodipine is listed. **Suggested batch 18**: amoxapine, maprotiline, protriptyline, trimipramine, nefazodone, isocarboxazid, milnacipran, gepirone ER, pitolisant, tasimelteon (53 seeds left).
**Batch 16 (0.3.2), drafted and reviewed 2026-12-23 (0.3.3)**: dexmethylphenidate, dextroamphetamine, daridorexant, zaleplon, buprenorphine-er, nalmefene, lofexidine, guanfacine, verapamil, atenolol. Fact sheets in `research/batch16/`; every entry compared with labels by two checkers and fixed. Points for Isay: (a) verapamil and atenolol have empty `ind` (mania and social anxiety evidence is negative; said in the entry); (b) dextroamphetamine keeps `depression` on a 2008 Cochrane review, weak, monotherapy only; (c) zaleplon lost the middle-of-the-night key (not labelled); (d) atenolol boxed warning on abrupt stopping appears on some current labels, not all; (e) verapamil–quetiapine rests on the Drugs.com checker; (f) daridorexant: DEA proposed Schedule V in Aug 2026, not final; (g) PNF: only verapamil and atenolol are listed. All accepted by Isay.
**Batches 11, 13 and 14 were approved by Isay on 2026-12-23 (0.2.9)**; the paragraph below is history except for open points (1) to (3).
**The next 50 (batches 10-14) are all written, checked and live.** Batches 10 and 12 were marked reviewed (0.2.4) on Isay's message of 2026-12-23, "all new batches reviewed": those were the only new drafts visible in the app then. Batch 11 went live minutes later and 13-14 after that, so they stay drafts until she confirms them. Cross-check: batch 14 and the three opioid entries of batch 13 were drafted twice independently and compared; doses, limits and contraindications agreed (second fact sheets in `research/crosscheck-2026-12-23/`; MAOI label checks in `research/batch11/checks/`). **Open for Isay:** (1) done in 0.3.1; (2) free/Pro split: **Isay will decide when the content is complete**, do not ask again before then; (3) decided 2026-12-23: **the web version keeps showing the seeds** (do not hide them; store builds still ship reviewed only). Batch 17 awaits review. Isay asked on 2026-12-23 to look through the 73 seeds (list given in chat): she named none to drop or move up. Proposed to her, not yet answered: short "historical" entries for drugs no longer marketed in the US (mesoridazine, chlorprothixene, tacrine, chloral hydrate, brexanolone; confirm each status first).
**How batches 15 to 17 were run (repeat for 18)**: three Sonnet agents (3–4 drugs each) did fact sheet + entry from BRIEF-v2.md and ENTRY-BRIEF.md into /home/claude/facts and /home/claude/bNN; Claude reviewed; two Sonnet checkers compared entries with live labels without seeing the fact sheets; fixes, then merge. By-eye check for her: severe symptomatic ARIA-H cell in the Leqembi and Kisunla label tables. Remaining after this: 53 seeds, then 53 PsychStudy-only entries (list in EXPANSION-PLAN.md; the drugs of abuse and investigational ones need a different page layout approved first). Two chats pushed to main on the same day: always `git fetch` before merging and work on this in one chat only.
**Philippine Formulary (0.1.6) is done.** Data in `data/ph-formulary.js` (edit by hand; schema in its header comment; `id` = app drug id or null, `pnf`, `mapmh`, `src` = source indexes, `notes` = page footnotes). When a drug is added to the app, set its `id` there so the page links it (done for biperiden and thiamine in 0.1.7). Open points for Isay: (1) spot-check forms against the PNF PDF (WebFetch gives summaries, not raw text; page refs varied ±1); (2) PNF symbol (1) legend was read ambiguously, shown as "specialist use (PNF note 1)"; (3) amitriptyline, lorazepam, imipramine, mirtazapine, paroxetine, trihexyphenidyl, benztropine are confirmed absent from the 8th-ed. list (two reads); (4) the live ePNF (pnf.doh.gov.ph, PA 2025-0060, as of 19 Sep 2025) could not be read, so additions after Jan 2025 are unverified; (5) HTA Council preliminary recommendation (Apr 2026) on paroxetine and vortioxetine not yet final, mentioned on the page only.
**Batch 09 (0.1.7)**: drafted 2026-12-17, reviewed 2026-12-23 (0.2.1).
**Next**: the store path. (0) Isay's review of batch 17, then the remaining 53 seeds in batches of 10; (1) GitHub Pages: done; (2) Pro unlock / IAP design (not started); (3) native builds on her Mac (`node tools/build_www.js --release`, then the STORE.md steps: add ios/ and android/, @capacitor/assets, Xcode / Android Studio); (4) store listings and screenshots (no Kaplan/Stahl anywhere). Optional: the PNF open points above; rewriting more seeds beyond v1 core.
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
- Tell research agents to WebFetch only URLs returned by their own WebSearch and to save each drug as it is done: a self-built URL stops the agent on a permission prompt (batch 17 lost 30 minutes). If one hangs, TaskStop it and resume it with SendMessage.
- Entry writers tended to add meta text ("not captured", "labels reviewed", "not verified this pass") and content-free "label revised" notes; grep for these before merging. Notes `year` must be a string.
- Remote moved to `https://github.com/isaymotion/PsychDrugs.git` (old lowercase URL still redirects).
- DailyMed search pages (search.cfm) are not fetchable without a user prompt; reach a label through a WebSearch result link instead. Igalmi's DailyMed page could not be found this way (0.1.7 used the Drugs.com PI copy).
- The PNF EML PDF is about 95,000 characters: WebSearch for it first (a direct WebFetch can time out on a permission prompt), then fetch from offset 0 for A–K and offset 55000 for K–Z.
- New drugs with no seed: tell the entry writer the cls/group/ind keys explicitly; a new class group is added by editing `classes` in data/drugs.js once (merge_batch keeps it).

## 9. Files to re-attach
None needed for batches (sources are online). PsychStudy is public (clone it to rebuild the gap audit). Re-attach the icon only if it changes.
