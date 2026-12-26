# Batch 24 rules (read BRIEF-v2.md, ENTRY-BRIEF.md, BATCH-21-NOTES.md and BATCH-23-NOTES.md first; this file wins if they differ)
The last 13 US drugs of the 53. There is NO seed: use the keys below. App folder: /home/claude/PsychDrugs (read-only for agents). Models: build/batches/batch23.json, batch21.json, batch15.json (tramadol, carbidopa-levodopa, liothyronine).
- Fact sheets /home/claude/facts/<id>.md; entries /home/claude/b24/<id>.js. Save each drug as soon as it is done, before starting the next.
- WebFetch ONLY URLs that your own WebSearch returned (exactly as returned). Never edit or build a URL; if a fetch is refused or redirects, move on. Do not get around bot checks.
- US status first, with a URL. No marketed US product left = `historical` key (model: nabilone in batch23.json). Conflicting evidence = normal entry, report the conflict.
- Off-label uses need a positive source; if trials were negative or mixed, say so in one line and leave the `ind` key out. An empty `ind` is fine.
- No meta text in entries ("not captured", "not verified", "fact sheet", "label reviewed"). No textbook names, no word "synopsis". `year` is a string. Source labels are words, never a raw URL.
- Overdose: signs and management only, never toxic or lethal amounts. Misuse: warning signs and risks only, never amounts or methods.
- Psychiatry matters most: suicidality, psychosis, mania, sedation, serotonin syndrome, MAOI rules, misuse, QT, and interactions with SSRIs, fluvoxamine, clozapine, lithium, valproate, carbamazepine, benzodiazepines, when sourced.

| id | name | cls | group | ind keys to consider |
|---|---|---|---|---|
| rasagiline | Rasagiline | sideeffect | da | none (Parkinson disease is not in the class map) |
| safinamide | Safinamide | sideeffect | da | none |
| reserpine | Reserpine | sideeffect | vmat2 | none unless a guideline supports td |
| doxylamine | Doxylamine | sideeffect | ah | sleep; nausea (doxylamine-pyridoxine, pregnancy) |
| morphine | Morphine | substance | agonist | pain |
| fentanyl | Fentanyl | substance | agonist | pain |
| caffeine | Caffeine | stimulants | wake | none unless sourced |
| levothyroxine | Levothyroxine | antidepressants | augment | mdd-adj only if a guideline supports T4 |
| lidocaine | Lidocaine | othermed (new) | pain | pain |
| cyclobenzaprine | Cyclobenzaprine | othermed | pain | fibro (Tonmya), spasm |
| riluzole | Riluzole | othermed | neuro | als; ocd only if positive |
| dextromethorphan-quinidine | Dextromethorphan–quinidine | othermed | neuro | pba |
| dextromethorphan | Dextromethorphan | othermed | cough | cough |

Add `also` (array of extra search words): levothyroxine ["thyroid hormones","T4"], dextromethorphan-quinidine ["quinidine"], dextromethorphan ["DXM"], lidocaine ["lignocaine"].

Specific checks
- rasagiline, safinamide: MAO-B inhibitors. Contraindicated drugs exactly as on the label (opioids, dextromethorphan, other MAOIs, SNRIs and TCAs for safinamide...), washout days, what the label says about SSRIs/other antidepressants (it differs between the two), CYP1A2 inhibitor dose cap (rasagiline, e.g. ciprofloxacin; fluvoxamine only if sourced), hepatic limits, tyramine wording, impulse control, psychosis (and dopamine-blocking antipsychotics), sleep attacks, abrupt withdrawal/NMS-like picture. No depression claim without a positive source.
- reserpine: is any US product still sold in 2026? Depression and suicidality warning wording, contraindications (depression history, ECT, peptic ulcer), MAOI rule, ECT interval. TD: APA 2020 position. Modern reviews on whether it truly causes depression: state both sides, sourced.
- doxylamine: OTC sleep aid label (dose, age, 2-week limit) versus prescription doxylamine-pyridoxine (Diclegis, Bonjesta) kept apart; MAOI contraindication; AASM guideline position on OTC antihistamines; Beers; anticholinergic load with clozapine/TCAs; dependence or overdose signs (seizure, rhabdomyolysis) without amounts.
- morphine, fentanyl: current labels including the 2025 FDA opioid safety labelling changes. Boxed warnings; benzodiazepine co-use; MAOI rule (both); serotonin syndrome; CYP3A4 (fentanyl); opioid-tolerant-only products; naloxone co-prescribing. Say REMS status. Keep dose to labelled starting doses per product, products clearly apart (micrograms versus milligrams explicit every time), state that formulations are not interchangeable and give no home-made conversion ratios. Fentanyl: TIRF discontinuations (Actiq, Fentora, others) status 2026; illicit fentanyl: overdose recognition, naloxone (repeat doses may be needed), precipitated withdrawal when starting buprenorphine, urine test (standard opiate screens miss fentanyl).
- caffeine: OTC alertness tablet monograph/label; caffeine citrate injection/oral (apnoea of prematurity) apart. FDA/EFSA advice on daily intake for healthy adults and in pregnancy. Psychiatric effects (anxiety, panic, insomnia, rare psychosis/mania), DSM caffeine intoxication and withdrawal in one line each. Interactions: CYP1A2: clozapine levels rise with caffeine and fall when it is stopped; fluvoxamine slows caffeine clearance; lithium levels rise when caffeine is stopped. Use before ECT only if sourced.
- levothyroxine: boxed warning (not for obesity/weight loss), adult and elderly/cardiac start doses, absorption and timing, monitoring TSH interval, lithium hypothyroidism, carbamazepine/phenytoin/SSRI (sertraline) labelled interactions, TCA interaction, ketamine. High-dose T4 in rapid-cycling or bipolar depression: evidence quality, trial result; CANMAT/other guideline position on T3 versus T4. Brands current in US; PH brands only if confirmed.
- lidocaine: patch 5% (Lidoderm) and 1.8% (ZTlido) not mg-for-mg; labelled for post-herpetic neuralgia; neuropathic pain guideline position (NeuPSIG 2025 update, NICE). Injection as local anaesthetic: mention only, max doses only with source. IV lidocaine: antiarrhythmic, state separately. CNS toxicity includes psychiatric symptoms; CYP1A2/3A4 (fluvoxamine) and beta-blocker interactions; methaemoglobinaemia. Burn cream/teething warning.
- cyclobenzaprine: tablets (5, 7.5, 10 mg), ER capsule (Amrix), sublingual Tonmya (fibromyalgia, Aug 2025) kept apart with their own doses and hepatic rules; TCA relation; MAOI 14 days; contraindications (arrhythmia, heart block, heart failure, recent MI, hyperthyroidism); serotonin syndrome; urine TCA screen false positive only if sourced; elderly/Beers.
- riluzole: tablets, Tiglutik, Exservan status 2026; dose; ALT/neutropenia/ILD; CYP1A2 (fluvoxamine, smoking if labelled); food. Psychiatric evidence: OCD, depression, anxiety trials, troriluzole (BHV-4157) OCD result: state negative results plainly.
- dextromethorphan-quinidine (Nuedexta): PBA; 20/10 mg; start and target; all contraindications (quinine/quinidine/mefloquine, MAOI 14 days, QT, complete AV block, heart failure, drugs that prolong QT and are metabolised by CYP2D6: thioridazine, pimozide); ECG advice; CYP2D6 substrates (TCAs, aripiprazole, atomoxetine if labelled); hepatotoxicity, thrombocytopenia/lupus-like; generic status 2026; AD agitation evidence (2015 phase 2) and deuterated version outcome. One line on quinidine alone (antiarrhythmic; status in the US).
- dextromethorphan: OTC cough; adult label dose for immediate and 12-hour liquid; child age limits as on US labels; MAOI 14 days; serotonin syndrome with SSRIs; CYP2D6 poor metabolisers and inhibitors (paroxetine, fluoxetine, bupropion); misuse recognition (dissociation, psychosis, products combined with paracetamol/antihistamine), urine PCP false positive only if sourced; age-of-sale laws only if sourced. PH: classification only if sourced from PH FDA/DDB.

Checks, from /home/claude/PsychDrugs: `node ../pd-dev/tools/build_batch.js /home/claude/b24 /tmp/check-<yourletter>.json <ids>` and `node ../pd-dev/tools/numcheck.js <entry.js> <facts.md>` per entry.
Final reply, short: per drug, US status in one line with URL, `ind` keys dropped and why, anything [UNVERIFIED], judgement calls.
