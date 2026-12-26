# Batch 25 rules (read BRIEF-v2.md, ENTRY-BRIEF.md, BATCH-21-NOTES.md, BATCH-23-NOTES.md and BATCH-24-NOTES.md first; this file wins if they differ)
The 13 drugs in use elsewhere but not sold in the US. There is NO seed: use the keys below. App folder /home/claude/PsychDrugs (read-only for agents). Models: `amisulpride`, `moclobemide`, `zuclopenthixol`, `levomepromazine` in data/drugs.js (UK-based entries), build/batches/batch24.json for style.
- Fact sheets /home/claude/facts/<id>.md; entries /home/claude/b25/<id>.js. Save each drug as soon as it is done.
- WebFetch ONLY URLs your own WebSearch returned, exactly as returned. If refused, blocked or redirected, move on. Never get around a bot check.
- **Status first, with URLs:** never FDA-approved / not sold in the US; where it IS licensed and sold in 2026; withdrawals (country, year, reason). Add key `nonus: {"where":"countries where it is sold now","label":"which country's product information the doses come from"}`. If it is no longer sold anywhere, use `historical` instead and report it.
- **Source order for doses:** UK SmPC (emc); else EMA/HMA or national SmPC (Ireland, France ANSM/BDPM, Germany, Nordic, Spain CIMA); else Australian TGA PI, NZ Medsafe datasheet, Canadian monograph; for Japan PMDA/KEGG/interview form or the company's English label; Korea; India only as a last resort. Say in the entry which country each dose comes from. Boxed: only if the source label has one (US-style boxed warnings do not exist elsewhere): normally `boxed: []`, with the main warnings in effects.serious.
- brands: `us: []`. `ph`: search once or twice ("<drug> Philippines FDA registration", MIMS Philippines): list a brand only with a source URL (verification.fda.gov.ph, or MIMS Philippines, labelled as such) and say so in the report. Name the main foreign brands in `forms` or `summary`, not in brands.us.
- Off-label uses need a positive source; negative or mixed evidence is stated in one line without an `ind` key.
- Overdose: signs and management only, no toxic or lethal amounts. Misuse: warning signs only, never amounts or methods.
- No meta text ("not captured", "not verified", "fact sheet"), no textbook names, no word "synopsis"; `year` is a string; source labels are words, never raw URLs.

| id | name | cls | group | ind keys to consider |
|---|---|---|---|---|
| blonanserin | Blonanserin | antipsychotics | sga | schizophrenia |
| perospirone | Perospirone | antipsychotics | sga | schizophrenia |
| sertindole | Sertindole | antipsychotics | sga | schizophrenia |
| zotepine | Zotepine | antipsychotics | sga | schizophrenia; mania only if positive |
| sulpiride | Sulpiride | antipsychotics | fga-low | schizophrenia |
| cyamemazine | Cyamemazine | antipsychotics | fga-low | schizophrenia only if labelled for psychosis |
| dothiepin | Dosulepin (dothiepin) | antidepressants | tca | mdd |
| lofepramine | Lofepramine | antidepressants | tca | mdd |
| mianserin | Mianserin | antidepressants | atypical | mdd |
| reboxetine | Reboxetine | antidepressants | atypical | mdd |
| tianeptine | Tianeptine | antidepressants | atypical | mdd |
| zopiclone | Zopiclone | hypnotics | z | onset, maint |
| nabiximols | Nabiximols | othermed | neuro | spasticity |

`also`: dothiepin ["dosulepin","Prothiaden"], nabiximols ["Sativex","THC:CBD"], lofepramine ["Gamanil"], zopiclone ["Imovane","Zimovane"], sulpiride ["Dolmatil"], cyamemazine ["Tercian"], tianeptine ["Stablon","Coaxil"], reboxetine ["Edronax"], perospirone ["Lullan"], blonanserin ["Lonasen"], zotepine ["Lodopin"], sertindole ["Serdolect"].

Specific checks
- blonanserin: Japan, Korea (China?); tablet and once-daily patch doses; food effect; contraindicated strong CYP3A4 inhibitors (list), adrenaline; paediatric Japan approval; prolactin, akathisia.
- perospirone: Japan only; three times daily after meals; CYP3A4; adrenaline.
- sertindole: QT: exact ECG schedule, restrictions (second line, after another antipsychotic), contraindications, 1998 suspension and later return, SCoP study result, CYP2D6/3A4, titration and maintenance, missed doses/re-titration; countries where still sold in 2026.
- zotepine: seizures (dose related), QT, uricosuric effect; UK/German withdrawal; where still sold; max dose; combination with other antipsychotics.
- sulpiride: UK SmPC split of positive and negative symptom doses; renal dosing; prolactin; phaeochromocytoma, porphyria, levodopa; sucralfate/antacids; Cochrane evidence; clozapine augmentation evidence; Tourette evidence (guideline).
- cyamemazine: France: exact licensed uses (short-term anxiety when others fail; psychosis; depression with severe anxiety add-on; children's behaviour), doses, max, QT, contraindicated drugs; benzodiazepine-withdrawal evidence.
- dosulepin: MHRA/NICE advice not to prescribe for new patients, cardiac and overdose toxicity, 2026 UK availability; dose; stopping. Say this prominently.
- lofepramine: NICE position on relative overdose safety, dose, liver, contraindications.
- mianserin: blood dyscrasia (counts, timing, older people), where still sold, UK status; dose; no strong anticholinergic effect; tamoxifen interaction claim only if sourced.
- reboxetine: 2010 IQWiG/BMJ meta-analysis negative evidence, EMA/MHRA review outcome, FDA non-approval; dose, renal/hepatic; urinary retention; CYP3A4; ADHD evidence.
- tianeptine: licensed in France and others; **FDA warnings on illegal "gas station" products (Neptune's Fix, Zaza)** with dates and any 2025-2026 scheduling; μ-opioid agonism; dependence and withdrawal; naloxone in overdose only if sourced; dose and renal/elderly reduction; French prescription rules. PH status if sourced.
- zopiclone: UK SmPC doses, 2 to 4 week limit, elderly/hepatic/renal, complex sleep behaviours, next-day driving (Health Canada 3.75 mg start), dependence, CYP3A4, clozapine/other CNS depressants, schedule (UK class C); relation to eszopiclone; NICE position versus CBT-I and daridorexant.
- nabiximols: licensed countries, 2026 status, spray titration and max per day, 4-week trial rule, contraindications (psychosis history), psychiatric effects, driving, CYP3A4/2C9; cannabis dependence evidence (state quality); NICE NG144 position; US trial outcome (missed).
- Interactions with clozapine, lithium, SSRIs, fluvoxamine, valproate, carbamazepine, MAOIs when sourced.

Checks, from /home/claude/PsychDrugs: `node ../pd-dev/tools/build_batch.js /home/claude/b25 /tmp/check25-<yourletter>.json <ids>` and `node ../pd-dev/tools/numcheck.js <entry.js> <facts.md>` per entry.
Final reply, short: per drug, status in one line with URL, `ind` keys dropped and why, anything [UNVERIFIED], judgement calls.
