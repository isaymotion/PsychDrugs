# PsychDrugs

Psychiatric drug reviewer for residents and students: one page per drug (dosing, special populations, side effects with level bars, monitoring, interactions, kinetics, recent changes, sources), filters by class, indication and side-effect profile, a spaced-repetition drug deck, Compare 2 to 4 drugs, and a printable monitoring sheet. Works offline. Web (GitHub Pages) and iOS/Android apps (Capacitor) from the same files.

**Live site:** https://isaymotion.github.io/PsychDrugs/ · **Store steps:** [STORE.md](STORE.md)

Version 0.12.19 (December 2026). App created by Isabella Navarro, MD. Latest version December 2026. isaymotion@gmail.com

## Content and review

Entries are written from current US FDA prescribing information (DailyMed) and current guidelines, each with its sources and a review date. Textbooks are for further reading only; their text is not reproduced.

Each drug in `data/drugs.js` has a `status`:

| status | meaning | ships to stores |
|---|---|---|
| `seed` | development copy imported from PsychStudy (`tools/seed_from_psychstudy.js`) | no |
| `draft` | rewritten from labeling, awaiting clinical review | no |
| `reviewed` | checked by Dr. Navarro against the listed sources, with a date | yes |

`npm run check:release` lists what is not ready; `npm run build:release` ships only reviewed drugs and fails on anything incomplete.

## Files

```
index.html, css/, js/app.js     isaymotion shell (menu, search, theme, text size, backup, What's new)
js/drugs.js, css/drugs.css      drug screens: list, drug page, compare, deck, monitoring sheet
js/learn.js, css/learn.css, data/learn.js   Learn: class lessons, comparison grid, side-effect pages, question engine
js/library.js, js/diagrams.js, css/library.css, data/library.js, data/library-more.js + js/libmerge.js (expansion)   Library: transmitters, targets, cheat sheets, drawings, circuits, NbN, checklists (data built by learn-tools branch, tools/library)
js/tour.js, data/howto.js        How to Use guide and guided tour
js/native.js                    haptics, share and daily reminder inside the native apps (no-op on the web)
data/drugs.js                   window.PD: classes and drugs
data/app-meta.js, changelog.js, hospital.js, strings.js
privacy.html                    privacy policy (linked from both stores)
sw.js, js/offline.js, offline-files.json   offline cache for the web version (prefix psychdrugs-)
tools/                          seed, release check, www build
package.json, capacitor.config.json, build/assets/  native build (see STORE.md)
```

Storage prefix `pd:v1:` (PsychStudy uses `p:v1:`; both live on isaymotion.github.io).

- **How to Use** (menu > How to Use): short guides to each part of the app, with a guided tour on the real screens. The words and steps are in `data/howto.js`; `js/tour.js` is the shared engine and is the same file in every app.

## Publishing the web version

Upload to the root of the `PsychDrugs` repository, then Settings → Pages → Deploy from branch `main`, folder `/ (root)`. On every publish bump `VERSION` in `sw.js`, `APP_META.version`, `package.json` and add a What's new entry, then run `make_offline_list.py`.

An independent study aid. Not a substitute for prescribing information or clinical judgment.
