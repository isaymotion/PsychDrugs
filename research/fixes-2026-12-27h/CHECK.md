# Check of the 44 patches (ALL.json)

## Findings

#36 methadone | interactions | ERROR | "ritonavir" is listed as raising methadone levels. DailyMed methadone tablets (eddf7077 section 7, and ec41ab86) names ritonavir among inhibitor examples but ALSO among antiretrovirals that give increased clearance or LOWER plasma levels (ritonavir, ritonavir-boosted combinations, efavirenz, nevirapine, abacavir and others). A resident would lower the dose when withdrawal is the risk. Remove ritonavir here and add the extra antiretroviral item below. | **Inhibitors** of CYP3A4, 2B6, 2C19, 2C9 or 2D6 (e.g. fluvoxamine, sertraline, erythromycin, ketoconazole, fluconazole) raise methadone levels. Starting one: consider a lower dose and **watch breathing and sedation**; overdose can be fatal. Stopping one: watch for withdrawal.

#40 methadone | monitoring | WEAK | Last sentence speaks of buprenorphine on the methadone page. Chills are missing; DailyMed methadone 2.6 names them. | **Opioid withdrawal signs:** restlessness, anxiety or irritability, yawning, sweating, chills, runny nose and watery eyes, wide pupils, gooseflesh, tremor, muscle and bone aches, stomach cramps, nausea, vomiting, diarrhoea, fast pulse. Look for them before the first methadone dose, after missed doses or a dose cut, and when an inducer is started or an inhibitor stopped.

#24 buprenorphine | monitoring | WEAK | Chills missing (methadone label 2.6; COWS counts chills under sweating). "Look for them before a first buprenorphine dose" could let one or two mild signs pass as enough; the buprenorphine label (DailyMed b60d514d) asks for objective, clear signs of moderate withdrawal. | **Opioid withdrawal signs:** restlessness, anxiety or irritability, yawning, sweating, chills, runny nose and watery eyes, wide pupils, gooseflesh, tremor, muscle and bone aches, stomach cramps, nausea, vomiting, diarrhoea, fast pulse. A first buprenorphine dose needs objective, moderate withdrawal; a few mild signs are not enough. Check also after missed doses or fast cuts.

#33 buprenorphine-naloxone | monitoring | WEAK | Same as #24. | same text as proposed for #24

#23 buprenorphine | dose.notes | WEAK | Label (b60d514d 2.3) requires objective signs of MODERATE withdrawal, for short-acting and long-acting; "moderate" is dropped, although dose.start has it. Hours, 30 mg and hedges are correct. | **First dose (buprenorphine-alone label):** wait for objective moderate withdrawal. Short-acting opioids: not less than 4 hours since last use (combination labels: 6 hours). Methadone or other long-acting: generally not less than 24 hours. Precipitated withdrawal is more likely above 30 mg of methadone a day or soon after the last methadone dose. Hours alone do not make it safe.

#32 buprenorphine-naloxone | dose.notes | WEAK | Same: "moderate" dropped. | **Coming off methadone or another long-acting opioid (induce with buprenorphine alone):** wait for objective moderate withdrawal, generally not less than 24 hours since the last dose. Precipitated withdrawal is more likely above 30 mg of methadone a day or soon after the last methadone dose. Hours alone do not make it safe.

#21 buprenorphine | special.pediatric | WEAK | The ASAM sentence is quoted correctly ("approved by the FDA for the treatment of patients aged 16 years and older", Part 3). The generic label I opened (b60d514d) states no age 16 anywhere read, only "not established in pediatric patients"; Suboxone and Zubsolv 2025 8.4 say the same. "FDA-approved from age 16 (not below)" reads as a present approval. | Current US sublingual labels (buprenorphine, Suboxone, Zubsolv): **safety and effectiveness not established in children**. The 2020 ASAM guideline describes buprenorphine as FDA-approved from age 16 and says medication may be considered for adolescents; do not rely on that age without checking the current label and getting specialist advice. Sublocade and Brixadi: adults.

#6 naltrexone | special.hepatic | WEAK | Facts check out (APA 1C statement word for word; ACG narrative and conditional recommendation; 5-fold/10-fold; Vivitrol 05/2026 8.7). But "kinetics unchanged in Child-Pugh A or B" sits beside "avoid in decompensated", and a Child-Pugh B patient can be decompensated. "(not proof of safety)" is a fair reading but does not say which rule wins. Do not add the other view: PMC12149331 is a J Hosp Med commentary ("do not avoid" in Child-Pugh A and B; data lacking for C), not a guideline, and A.md overstates it as supporting use in decompensated disease. | **Do not use in acute hepatitis or liver failure** (APA 2018). ACG 2024: **avoid in decompensated cirrhosis** (any Child-Pugh class) or liver failure; may be used in compensated cirrhosis. Stop if acute hepatitis appears. Tablet exposure rises about 5-fold in compensated and 10-fold in decompensated cirrhosis. Vivitrol: kinetics unchanged in Child-Pugh A or B, not proof of safety; severe not studied.

#5 naltrexone | notes | WEAK | Removal in 2013 is supported for both forms (Stoddard and Zummo letter: both; FDA 2013 Vivitrol label: "Boxed Warning Removed 7/2013"). The same 2013 label also removed the acute hepatitis or liver failure contraindication, so "removed" can be read as permission. | {"year":"2013","title":"Liver boxed warning removed","text":"The FDA boxed warning on liver injury was removed from oral and injectable naltrexone in 2013. **The liver warning remains:** stop if symptoms or signs of acute hepatitis appear, and tell the patient to report them at once. Guidelines still advise against it in acute hepatitis or liver failure.","source":"Stoddard and Zummo, J Clin Psychiatry 2015;76(12):1695; Vivitrol label, July 2013"}

#11 naltrexone-er | notes | WEAK | Claims removal for injectable AND oral but cites only the Vivitrol label, which cannot support the oral part. Same liver-disease caveat as #5. | {"year":"2013","title":"Liver boxed warning removed","text":"The FDA boxed warning on liver injury was removed from injectable and oral naltrexone in 2013. **The liver warning remains:** stop if symptoms or signs of acute hepatitis appear, and tell the patient to report them at once. Guidelines still advise against it in acute hepatitis or liver failure.","source":"Vivitrol label, July 2013; Stoddard and Zummo, J Clin Psychiatry 2015;76(12):1695"}

#38 methadone | monitoring | WEAK | Figures and label conditions are right (0955ea4a / ec41ab86: supervised, no sedation or intoxication, withdrawal symptoms, more than 5 days, not by previous episodes or dollars). "Early deaths follow build-up of the drug" is garbled. | **Before the first dose:** confirm current opioid use and tolerance. Give it supervised, only with withdrawal symptoms and no sedation or intoxication. Use less if tolerance is likely low (may be lost after more than 5 days without opioids). Do not dose by past treatment episodes or money spent. Deaths early in treatment have come from the drug building up.

#39 methadone | effects.serious | WEAK | Peak timing is right (label: occurs later and persists longer, particularly during the initial dosing period). Action is incomplete for a toxic patient: nothing about holding the next dose, breathing support or long observation. No dose needed. | **Breathing depression peaks later, and lasts longer, than pain relief**, especially in the first days. The drug builds up, so a dose that seemed safe can become toxic. Drowsiness, nodding or slow breathing: assess at once, hold further doses, support breathing, call for senior help and follow the hospital protocol or poison centre. Naloxone wears off first.

#19 buprenorphine | boxed | STYLE | After #18 and #19 the three items together still say all that both boxes say (IV harm or death, mass or gel, occlusion, tissue damage, emboli, REMS, to provider only). Item 2 alone no longer says these follow IV use. | If injected IV, Sublocade forms a solid mass and Brixadi a liquid crystalline gel. Occlusion, local tissue damage and thromboembolic events (including pulmonary emboli) can result.

#20 buprenorphine | dose.notes | STYLE | Correct (no box seen on Suboxone, Zubsolv 2025 or generic text read). It names the dangers but no action. | **Sublingual tablets, film and Zubsolv have no boxed warning.** This does not make them low risk: breathing depression (especially with benzodiazepines, alcohol or other sedatives) and accidental use by a child can kill. Advise locked storage and offer naloxone.

## Patches with no problem
0, 1, 2, 3, 4, 7, 8, 9, 10, 12, 13, 14, 15, 16, 17, 18, 22, 25, 26, 27, 28, 29, 30, 31, 34, 35, 37, 41, 42, 43

Notes on them:
- #0 to #3: contraindications match (including coronary occlusion, "recently received", psychoses, thiuram derivatives); disguised alcohol list matches ("tonics" comes from the contraindication line); test never over 50, hospital or comparable supervision, oxygen. #0 replaces the first item, so it stays first.
- #13/#14: match Chantix 5.3 (revised 6/2025). Section 17 was not in the part read.
- #17: Sublocade 12/2025 monthly, especially 300 mg; Brixadi 12/2025 periodic.
- #22: about 6 times (rats) and 0.3 times (rabbits), embryofetal death.
- #28: Sublocade 12/2025 5.12: at least 6 h and 24 h; 2.3 single transmucosal dose (e.g. 4 mg) and 1 hour. Brixadi 12/2025: 4 mg test dose; neither studied as the first buprenorphine product.
- #37: inducer list and direction match.

## Profile levels
- Sedation M for all three buprenorphine entries (#29, #43; combination already M): agree. Sublocade somnolence 4.9%/2% and sedation 3.4%/1.5% against 0% placebo; same band as methadone M, above naltrexone L.
- Interact H for all three (#30, #31; buprenorphine already H): agree. Fatal sedative interaction, CYP3A4, serotonergic, MAOI; methadone H also carries QT and more CYP routes. If H is meant only for methadone and disulfiram, make all three M instead; H is the safer display.
- Outside the patches: naltrexone interact L sits oddly with its contraindication with all opioid analgesics. Owner's call, not patched.

## Extra patches proposed

```json
[
 {"id":"methadone","path":"interactions","op":"append",
  "new":"**Antivirals can lower methadone levels:** abacavir, efavirenz, nevirapine, nelfinavir, telaprevir, amprenavir and ritonavir, including ritonavir-boosted darunavir, lopinavir, saquinavir or tipranavir. Watch for withdrawal when one is started; the dose may need adjusting. Do not assume a protease inhibitor raises levels.",
  "why":"Label lists these as lowering levels; ritonavir would otherwise read as raising them",
  "evidence":[{"url":"https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=eddf7077-02fb-4771-9823-31984f4ff2bb","says":"Antiretrovirals abacavir, amprenavir, darunavir+ritonavir, efavirenz, nelfinavir, nevirapine, ritonavir, telaprevir, lopinavir+ritonavir, saquinavir+ritonavir, tipranavir+ritonavir: increased clearance or decreased methadone levels"},
              {"url":"https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=ec41ab86-a948-44e4-b21c-c65a22cdf294","says":"Monitor for withdrawal and adjust methadone dose"}]},
 {"id":"naltrexone-er","path":"special.hepatic","op":"replace",
  "old":"No change for Child-Pugh A or B; severe impairment not studied. Stop if acute hepatitis appears.",
  "new":"**Do not use in acute hepatitis or liver failure** (APA 2018). ACG 2024: **avoid in decompensated cirrhosis** (any Child-Pugh class) or liver failure; may be used in compensated cirrhosis. Stop if acute hepatitis appears. Label: kinetics unchanged in Child-Pugh A or B, not proof of safety; severe not studied.",
  "why":"Same gap as the tablet entry; 'No change for Child-Pugh A or B' reads as safe. Needs the owner's yes",
  "evidence":[{"url":"https://psychiatryonline.org/doi/10.1176/appi.books.9781615371969.alcohol03","says":"APA recommends (1C) that naltrexone not be used by patients who have acute hepatitis or hepatic failure"},
              {"url":"https://pmc.ncbi.nlm.nih.gov/articles/PMC11040545","says":"May be used in compensated cirrhosis but should be avoided in decompensated cirrhosis or liver failure"},
              {"url":"https://labeling.alkermes.com/uspi_vivitrol.pdf","says":"8.7: pharmacokinetics not altered in Child-Pugh A and B; severe not evaluated; 5.4 discontinue for acute hepatitis"}]},
 {"id":"naltrexone-er","path":"sources","op":"append","new":{"label":"APA Practice Guideline for Alcohol Use Disorder, 2018","url":"https://psychiatryonline.org/doi/10.1176/appi.books.9781615371969.alcohol03","date":"2026-12"},"why":"Source for hepatic text","evidence":[{"url":"https://psychiatryonline.org/doi/10.1176/appi.books.9781615371969.alcohol03","says":"1C statement on acute hepatitis or hepatic failure"}]},
 {"id":"naltrexone-er","path":"sources","op":"append","new":{"label":"ACG Clinical Guideline: Alcohol-Associated Liver Disease, Am J Gastroenterol 2024 (PMC)","url":"https://pmc.ncbi.nlm.nih.gov/articles/PMC11040545","date":"2026-12"},"why":"Source for hepatic text","evidence":[{"url":"https://pmc.ncbi.nlm.nih.gov/articles/PMC11040545","says":"Avoid in decompensated cirrhosis or liver failure"}]},
 {"id":"naltrexone-er","path":"sources","op":"append","new":{"label":"Stoddard and Zummo, removal of boxed warning for naltrexone hepatotoxicity, J Clin Psychiatry 2015","url":"https://www.psychiatrist.com/jcp/oral-long-acting-injectable-naltrexone-removal-boxed/","date":"2026-12"},"why":"Supports the oral part of the 2013 note","evidence":[{"url":"https://www.psychiatrist.com/jcp/oral-long-acting-injectable-naltrexone-removal-boxed","says":"Both oral and injectable prescribing information revised in 2013; boxed warning removed"}]}
]
```

## Sources opened (each found by my own search)
- DailyMed disulfiram 40f5497f (updated 20 Aug 2024)
- DailyMed naltrexone tablets 3cbd0cad (revised 05/2026)
- Stoddard and Zummo letter, psychiatrist.com
- FDA Vivitrol label 2013 (021897s020s023); Alkermes Vivitrol 05/2026
- APA guideline statement page; ACG guideline PMC11040545 (first 100,000 characters only); PMC12149331
- Chantix, labeling.pfizer.com id=557 (6/2025; first 100,000 characters)
- PMC3312005 (nicotine)
- Sublocade 12/2025 (indivior.com Sublocade_PI.pdf and FDA 209819s037); Brixadi 12/2025 (brixadi.com)
- DailyMed buprenorphine tablets b60d514d (Rev 02/2026), used in place of 22412030
- FDA Suboxone film 2025 (022410s056); FDA Zubsolv 2025 (204242s031)
- ASAM 2020 update, Part 3 (Rutgers copy)
- DailyMed methadone tablets eddf7077 and ec41ab86; methadone concentrate 0955ea4a (1/2026), used in place of 14f7b1d8
- COWS (nida.nih.gov); Manitoba CPSM methadone induction recommendations

## Sources not opened
- DailyMed 22412030 (buprenorphine) and 14f7b1d8 (methadone): not searched up; equivalents used.
- ACG on PubMed: not tried.
- Older copies met and not relied on: indivior prod.indivior.com Sublocade PDF (2017), drugs.com Sublocade (2/2025).
