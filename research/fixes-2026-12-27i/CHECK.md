# Independent check of /tmp/fix35/ALL.json (checked 2026-12-27)

No ERROR found (no wrong number, drug name or direction of effect). #39 is dropped by the reviewer and is not assessed.

## Findings

#0 naltrexone-er | special.hepatic | WEAK | "(any Child-Pugh class)" is not in the ACG copy opened (PMC11040545: may be used in compensated cirrhosis, avoid in decompensated cirrhosis or liver failure; Child-Pugh not seen in the part returned). APA 1C and Vivitrol 8.7 / 5.4 (05/2026) match. | "**Do not use in acute hepatitis or liver failure** (APA 2018). ACG 2024: **avoid in decompensated cirrhosis** or liver failure; may be used in compensated cirrhosis. Stop if acute hepatitis appears. Label: kinetics unchanged in Child-Pugh A or B, not proof of safety; severe not studied."

#3 benztropine | effects.serious | WEAK | Chartwell label (c002005d) overdose signs also include delirium, shock, raised BP, hot dry flushed skin, muscle weakness, ataxia and dry mouth; delirium, shock and hot dry skin matter and are missing. "after ECG" could pass any ECG done. No dose present; reads as an emergency. Missouri and Utah cautions (tricyclic, wide QRS, ECG, monitor) match. | "**Anticholinergic overdose:** delirium, hallucinations, fits, coma, large pupils, hot dry skin, fever, fast pulse, retention, shock, respiratory arrest. **Call for senior help; follow hospital protocol or poison centre.** Support airway, breathing, circulation; cool. Physostigmine (label antidote): only with senior or poison centre, 12-lead ECG first, cardiac monitor, check contraindications; **never if tricyclic overdose or wide QRS possible**."

#7 benztropine | effects.serious | STYLE | The review (PMC8962297) counts reports, not risk (trihexyphenidyl 25, benztropine 4 articles); "less often than" can be read as a measured lower risk. | "**Misuse** for euphoria or hallucinations is reported, though far fewer reports than for trihexyphenidyl. Watch for requests for more drug or higher doses. Do not stop abruptly after misuse; withdraw gradually with senior advice."

#14 trihexyphenidyl | effects.serious | WEAK | "mostly in people with schizophrenia" overstates: the review says schizophrenia was the most frequently recorded diagnosis, among case reports and series. | "**Misuse** for euphoria or hallucinations is reported, more than for other anticholinergics; schizophrenia is the commonest diagnosis in reports, often with other substance use. Watch for requests for higher doses or exaggerated stiffness. Do not stop abruptly; withdraw gradually with senior advice."

#17 biperiden | dose.max | WEAK | 16 mg is correct, and there IS a regulator copy: Irish HPRA SmPC "Akineton 2 mg tablets" PA1253/001/001, December 2020 (maximum 16 mg, 8 tablets, daily). Use it instead of the undated e-lactancia copy (which also says 16 mg; so does the Drugs.com monograph). Prolonged-release 12 mg confirmed (PA1253/002/001). MSF figure and "Swedish SmPC states no maximum" not reopened. | "**Tablets: 16 mg a day** (Irish SmPC, Akineton 2 mg). Prolonged-release: 12 mg a day (Irish SmPC). MSF guidance, more cautious: 12 mg a day. The Swedish SmPC states no maximum for tablets or injection."

#18 biperiden | sources | WEAK | Replace the weak source (see #17). | {"label":"Akineton 2 mg tablets, Irish HPRA SmPC (PA1253/001/001, December 2020)","url":"https://assets.hpra.ie/products/Human/25753/Licence_PA1253-001-001_17122020173233.pdf","date":"2026-12"}

#21 hydroxyzine | interactions | WEAK | EMA and MHRA say "cardiovascular disease"; "heart disease" is narrower. | "**Contraindicated (EU, UK):** known QT prolongation (congenital or acquired) or any risk factor for it: cardiovascular disease, low potassium or magnesium, family history of sudden cardiac death, marked bradycardia, or another QT-prolonging drug."

#24 diphenhydramine | special.elderly | WEAK | The label use is "when oral therapy is not possible, in elderly patients unable to tolerate more potent agents" (entry indications.approved; label not reopened). Dropping the first condition widens the use. Beers wording, exception, strength and quality confirmed. | "People about 60 and older are more prone to dizziness, sedation and hypotension. **Beers Criteria 2023: avoid** oral diphenhydramine (strongly anticholinergic, cleared more slowly); use for acute severe allergic reaction may be appropriate (strong, moderate-quality evidence). The injection label still names parkinsonism in older people when oral treatment is impossible and stronger drugs are not tolerated; watch for confusion, falls, retention."

#26 doxylamine | special.renal | STYLE | Acceptable in this entry (it covers the combination product), but clumsy. Irish SmPC and Diclegis confirmed: no studies; the accumulation is theoretical/potential. Keep, shorter. | "**Use with caution:** not studied; metabolites could build up, and the dose may need adjusting (Irish SmPC, doxylamine–pyridoxine)."

#27 doxylamine | special.hepatic | STYLE | Same. | "**Use with caution:** not studied; metabolism could be slower, and the dose may need adjusting (Irish SmPC, doxylamine–pyridoxine)."

#29 valbenazine | interactions | WEAK | Ingrezza 04/2026 confirmed: contraindication is hypersensitivity only; section 7.1 lists MAOIs, strong CYP3A4 inhibitors and inducers, strong CYP2D6 inhibitors, digoxin; reserpine, tetrabenazine and deutetrabenazine are not named. But the Xenazine label contraindicates valbenazine by name, and so does Austedo, so for those two it is not a "borrowed" rule; only reserpine is. | "**Contraindicated with tetrabenazine or deutetrabenazine** (their US labels name valbenazine). **Do not combine with reserpine:** the Ingrezza label is silent; the Xenazine and Austedo labels contraindicate it and require 20 days after stopping reserpine."

#32 tetrabenazine | interactions | STYLE | Fold values and 50 mg/day confirmed (label 12.3 and 7.1; AUC). Label also caps the single dose at 25 mg; dose.notes has it, this item does not. | "**Strong CYP2D6 inhibitors** (fluoxetine, paroxetine, quinidine) raise the active metabolites (paroxetine study, AUC: **alpha-HTBZ about 3-fold, beta-HTBZ about 9-fold**): cap at 50 mg/day, 25 mg per dose."

#33 bromocriptine | dose.notes | WEAK | Label (6/2026, 5.10, 5.11) says discontinue gradually "whenever possible"; the hedge is gone, and the entry also says to stop at pregnancy diagnosis and for new valve disease or fibrosis. The label's NMS-like complex is described for antiparkinsonian withdrawal. Confusion should trigger the action too. | "**Taper rather than stop suddenly, where possible.** Rapid reduction or stopping can cause a picture like neuroleptic malignant syndrome (**fever, rigidity, altered consciousness**, autonomic instability) or withdrawal symptoms such as apathy. If fever, rigidity or confusion appears, call for senior help at once and follow the hospital protocol."

#34 bromocriptine | dose.notes | WEAK | Which review says what: PMC6386430 "at least 10 days followed by slow taper to minimize relapse"; Berman (PMC3726098) at least 10 days (oral), 2 to 3 weeks (depot), nothing on stopping early; EMCrit 10 days AFTER resolution, to avoid recurrence. "at least 10 days" alone lets a resident stop on day 10 with signs still present. | "**In NMS it is only an add-on:** always stop the antipsychotic and give supportive care; never use it instead. Call for senior help. **Stopping early risks relapse:** reviews continue at least 10 days (some count from recovery; 2 to 3 weeks after a depot), then taper slowly."

#43 propranolol | indications.other | WEAK | Cochrane: 3 RCTs, 51 people, beta-blockers (one of the three was ICI 118,551, not propranolol), insufficient data; search November 2003. The 2024 NMA (PMC10921255) FOUND propranolol better than placebo (SMD -0.78) but sensitivity analyses did not confirm it; "fragile" is not its word and hides that a benefit was found. | "Antipsychotic-induced akathisia: 20 to 120 mg a day; 6 of 7 placebo-controlled trials (194 patients, 2 to 12 days) showed improvement (Thippaiah et al., 2021). **Evidence is disputed:** Cochrane 2004 (beta-blockers, 3 small trials, 51 people) found too little data; a 2024 network meta-analysis found benefit that did not hold up in sensitivity analyses."

## Patches with no problem
1, 2, 4, 5, 6, 8, 9, 10, 11, 12, 13, 15, 16, 19, 20 (replace with the extra patch below if accepted), 22, 23, 25, 28, 30, 31, 35, 36, 37, 38, 40, 44, 45.

Notes on these:
- #4, #5: dose object after patching agrees (start, titration 2 mg x 3 = 6, range, max 6 mg). The 6 mg maximum is in the general opening of Dosage and Administration, not the EPS paragraph; applying it to EPS is reasonable.
- #6, #13: Beers 2023 wording confirmed (benztropine oral and trihexyphenidyl; Avoid; moderate quality; strong).
- #19: EMA and MHRA confirmed (100 mg adults; older people avoid, else 50 mg; 2 mg/kg up to 40 kg). "US labels state no maximum" not reopened.
- #37, #38: DailyMed list confirmed. Drugs.com wording is "Elderly, debilitated patients"; the DailyMed reading gave "Elderly or debilitated patients".

## Unused source patches (drop)
- #41 (Mol Psychiatry 2023 sialorrhoea) and #42 (FDA clozapine constipation): used only by #39.
- #40 stays (used by #37).

## Extra patches proposed

X1, hydroxyzine elderly with Beers (use INSTEAD of #20):
```json
{"id":"hydroxyzine","path":"special.elderly","op":"replace","old":"Start low and monitor for confusion and over-sedation.","new":"Start low and monitor for confusion and over-sedation. **EU and UK: avoid** (slower elimination, more anticholinergic and other adverse effects); if unavoidable, at most 50 mg a day. Beers Criteria 2023: avoid (first-generation antihistamine, strongly anticholinergic).","why":"EU/UK limit and Beers 2023","evidence":[{"url":"https://health.hawaii.gov/docd/files/2024/08/AGS-Beers-Criteria-2023.pdf","says":"Hydroxyzine is in the first-generation antihistamine row: highly anticholinergic; Avoid; moderate quality; strong."},{"url":"https://www.ema.europa.eu/en/news/new-restrictions-minimise-risks-effects-heart-rhythm-hydroxyzine-containing-medicines","says":"Elderly use not recommended; if unavoidable maximum 50 mg a day."}]}
```
X2:
```json
{"id":"hydroxyzine","path":"sources","op":"append","new":{"label":"AGS Beers Criteria 2023 (full article, open copy)","url":"https://health.hawaii.gov/docd/files/2024/08/AGS-Beers-Criteria-2023.pdf","date":"2026-12"},"why":"Source for Beers line","evidence":[{"url":"https://health.hawaii.gov/docd/files/2024/08/AGS-Beers-Criteria-2023.pdf","says":"First-generation antihistamine row includes hydroxyzine."}]}
```
X3, biperiden children (the Irish tablet SmPC adopted in #17 does give a child dose; the current text cites only the prolonged-release one):
```json
{"id":"biperiden","path":"special.pediatric","op":"replace","old":"No dosing in the Swedish SmPC. Irish SmPC: safety in children and adolescents not established.","new":"No dosing in the Swedish SmPC. The Irish tablet SmPC gives a dose for drug-induced movement disorders at 3 to 15 years (limited experience, mainly short-term). Prolonged-release: safety in children and adolescents not established.","why":"Agree with the tablet SmPC now cited","evidence":[{"url":"https://assets.hpra.ie/products/Human/25753/Licence_PA1253-001-001_17122020173233.pdf","says":"Experience in children limited, mainly short-term treatment of drug-induced dystonia; ages 3 to 15: 1 to 2 mg one to three times daily."},{"url":"https://assets.hpra.ie/products/Human/25754/Licence_PA1253-002-001_17122020173233.pdf","says":"Akineton Retard: safety and efficacy in children and adolescents not established."}]}
```
X4, optional, hydroxyzine dose.start (the 200 to 400 mg a day adult figure is read without opening dose.max):
```json
{"id":"hydroxyzine","path":"dose.start","op":"replace","old":"Anxiety, adults: 50 to 100 mg four times a day.","new":"Anxiety, adults (US label; **above the EU and UK limit of 100 mg a day**): 50 to 100 mg four times a day.","why":"Flag at the point of reading","evidence":[{"url":"https://www.ema.europa.eu/en/news/new-restrictions-minimise-risks-effects-heart-rhythm-hydroxyzine-containing-medicines","says":"Adults: total daily dose not above 100 mg."}]}
```
dose.range (under 6 years, 50 mg a day) can also exceed 2 mg/kg below 25 kg; only dose.max says so.

## Existing emergency doses

(a) diphenhydramine dose.notes, current item:
"**Acute dystonia**: response in 10 to 30 minutes. Then give oral doses every 6 hours for 1 to 2 days to prevent recurrence (StatPearls). Second-line: lorazepam IV or IM 0.05 to 0.10 mg/kg, or diazepam IV 0.1 mg/kg."
```json
{"id":"diphenhydramine","path":"dose.notes","op":"replace","old":"**Acute dystonia**: response in 10 to 30 minutes. Then give oral doses every 6 hours for 1 to 2 days to prevent recurrence (StatPearls). Second-line: lorazepam IV or IM 0.05 to 0.10 mg/kg, or diazepam IV 0.1 mg/kg.","new":"**Acute dystonia**: response in 10 to 30 minutes. Then give oral doses every 6 hours for 1 to 2 days to prevent recurrence (StatPearls). Second-line: lorazepam or diazepam, with senior advice; watch breathing and sedation.","why":"Remove rescue-drug doses","evidence":[]}
```

(b) cyproheptadine dose.notes, current item:
"**Serotonin syndrome (off-label):** 12 mg, then 2 mg every 2 hours until symptoms settle, up to 32 mg in 24 hours; one series then used 8 mg every 6 hours."
The entry does list sources for it (retrospective series PMC11142004; case and dosing review PMC6413434); I did not reopen them. It is still an antidote dose for an emergency, so I recommend removing the figures:
```json
{"id":"cyproheptadine","path":"dose.notes","op":"replace","old":"**Serotonin syndrome (off-label):** 12 mg, then 2 mg every 2 hours until symptoms settle, up to 32 mg in 24 hours; one series then used 8 mg every 6 hours.","new":"**Serotonin syndrome (off-label):** an emergency. **Stop all serotonergic drugs, call for senior help and follow the hospital protocol or poison centre.** Supportive care comes first; cyproheptadine is only an add-on (efficacy not proven), and the senior or poison centre decides the dose.","why":"Remove emergency antidote dose","evidence":[]}
```

Also seen, not asked: bromocriptine dose.notes keeps an off-label NMS start and maximum dose (a dose of the page's own drug in an emergency). Reviewer to decide.

## Sources opened (WebFetch, a model's reading; several are stored copies)
- DailyMed benztropine tablets 53b134eb and c002005d (Chartwell, updated 9 December 2025, label rev 08/2022)
- AGS Beers 2023, Hawaii copy (first 100,000 characters, which held both rows); USC pocket card
- PMC8962297 (misuse review; first 100,000 characters)
- Irish HPRA: Akineton 2 mg SPC (25753), Akineton Retard (25754), parallel-import licence (32213), product page 25753; e-lactancia Desma copy; Drugs.com biperiden monograph
- EMA hydroxyzine news page; gov.uk Drug Safety Update (hydroxyzine)
- Missouri Poison Center (perils of physostigmine); Utah Poison Control Center (February 2024)
- Ingrezza PI (04/2026); Drugs.com Xenazine; DailyMed Austedo (contraindications)
- Parlodel label 6/2026 (FDA); PMC6386430; PMC3726098; EMCrit (read on the mirror cmefix.emcrit.org/ibcc/nms/)
- DailyMed cyproheptadine 9c0b47c0; Drugs.com cyproheptadine
- PMC6599862; PMC10921255
- HPRA doxylamine/pyridoxine SmPC (PA22998/001/001, 2026); Diclegis FDA label
- APA AUD guideline page; PMC11040545 (first 100,000 characters); Vivitrol PI (05/2026)

## Sources not opened
- FDA Ingrezza 2/2025 label (#29 evidence): not reopened; the 04/2026 label was.
- Sources used only by dropped #39 (Mol Psychiatry 2023, FDA clozapine communication).
- MSF biperiden page, Swedish Akineton SmPC, US hydroxyzine labels, diphenhydramine injection label, StatPearls, cyproheptadine serotonin syndrome papers: existing entry facts, not reopened.
- No bot-check page was met in this check.
