# The 53 PsychStudy-only entries: page layouts and grouping (APPROVED by Isay 2026-12-26, all three questions yes; code on main since 0.9.5)
Isay chose path B on 2026-12-26. Code: branch `layout-53` (js/drugs.js, css/drugs.css; not on main). Sample data: `layout-53/make_samples.js <copy>/data/drugs.js` (cocaine, ulotaront; samples only, never merge as they are).
Keys: `kind:"substance"` + `sub{danger,care,body,mind,wd{pattern,time,care},psych,treat,test,legal{ph,us,medical}}`; `kind:"trial"` + `trial{stage,target,maker,asof,studies[{name,result met|missed|running,who,text}],safety,why}`. All usual keys stay, empty. No amounts or ways of use on substance pages.
## Groups (US status of the first four groups is from general knowledge: confirm each while drafting)
- Usual page, US drugs (23): cannabidiol, cyclobenzaprine, dantrolene, doxylamine, dronabinol, eslicarbazepine, lidocaine, morphine, fentanyl, nabilone, nicotine, ondansetron, quinidine, rasagiline, riluzole, safinamide, tetrabenazine, thyroid hormones, dextromethorphan, caffeine, reserpine, **centanafadine** (Simtriyo, FDA 24 Jul 2026), **oveporexton** (Orzeyful, FDA 5 Aug 2026; Schedule IV rule 12 Nov 2026)
- Usual page + "Not sold in the US" tag (13): blonanserin, cyamemazine, dothiepin, lofepramine, mianserin, nabiximols, perospirone, reboxetine, sertindole, sulpiride, tianeptine, zopiclone, zotepine
- Historical layout (4): aducanumab, iproniazid, mazindol, pipothiazine
- Substance page (9): alcohol, cannabis, cocaine, LSD, MDMA, MDPV, mescaline, phencyclidine, psilocybin (COMP360 NDA accepted 23 Dec 2026, date 4 Jul 2027; LSD form DT120 had positive phase 3 results in 2026: recheck both)
- In-trials page (3): dextromethadone, roluperidone, ulotaront
- Leave out (1): allopregnanolone = brexanolone, already in the app; make it a search word there
## Questions put to Isay
1. Both layouts OK? 2. Leave allopregnanolone out? 3. Substances as their own class? Proposed yes to all.
## Order once approved
Batch 23: centanafadine, oveporexton and 8 other US drugs; then the rest of the usual pages; substances and trials last.

Batch 23 (0.10.2): centanafadine, oveporexton, nicotine, tetrabenazine, dantrolene, ondansetron, dronabinol, nabilone (historical, not usual), cannabidiol, eslicarbazepine.

Batch 24 (0.12.1): the last 13 US drugs: rasagiline, safinamide, reserpine (historical), doxylamine, morphine, fentanyl, caffeine, levothyroxine (= "thyroid hormones"), lidocaine, cyclobenzaprine, riluzole, dextromethorphan-quinidine (holds quinidine as a search word), dextromethorphan. New class `othermed`. US group finished.

Batch 25 (0.12.5): the 13 not sold in the US, with the tag (entry key `nonus {where, label}`; also set on amisulpride, agomelatine, levomepromazine, moclobemide, flupenthixol, zuclopenthixol). Next: 4 historical, then substances and in-trials.

Batch 26 (0.12.7): aducanumab and iproniazid (historical), mazindol (nonus, Japan) and pipothiazine (nonus, France). Next: 9 substances, then 3 in trials.

Batch 27 (0.12.11): the 9 substances, class `substances` (groups alc, can, stim, hal, diss). Rules BATCH-27-NOTES.md, brief BRIEF-SUBSTANCE.md. Next: 3 in trials (dextromethadone, roluperidone, ulotaront).

Batch 28 (0.12.14): the 3 in trials, added as reviewed. dextromethadone = antidepressants › rapid; roluperidone and ulotaront = antipsychotics › new (Isay, 2026-12-26). Rules BATCH-28-NOTES.md, brief BRIEF-TRIAL.md. **The 53 are finished.**
