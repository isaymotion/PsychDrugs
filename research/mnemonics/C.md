# Check C: other-ad.json and science.json

### mnoa-1 Mirtazapine: main traits
verdict: FIX
- All five lines and the fact are supported ("sedation H, weight H, sexual L"; "Agranulocytosis: 2 of 2,796"; "Raised cholesterol (15% vs 7%) and triglycerides (6% vs 3%)"). Letters match SNACK.
- [weak] "Main traits" leaves out the boxed warning ("Suicidal thoughts and behaviour"), and line N gives no action cue ("Stop if sore throat or fever occurs with a low white count"). Add note: "Not every warning: it also has the suicidality box. Fever or sore throat calls for a white cell count."

### mnoa-2 Nefazodone and the liver
verdict: FIX
- Points are supported ("Do not start with active liver disease or raised baseline transaminases"; "Stop if AST or ALT reaches 3 times the upper limit of normal or liver failure is suspected; do not restart").
- [error] The fact reads as if the stop line and no restart are part of the boxed warning. In the entry the box holds the liver failure risk and "Do not start..."; the stop line is under MONITORING. The sentence is also garbled. Replace with: "Nefazodone has a boxed warning for liver failure. Transaminases are checked at baseline, and it is stopped for good at 3 times the upper limit of normal or if failure is suspected."
- [weak] The note alone could suggest nothing is watched after baseline. Replace note: "Warning signs of liver injury are taught and watched for. Periodic liver tests may be considered but are not proven to prevent serious injury."

### mnoa-3 Ketamine infusion: what is watched
verdict: FIX
- B, O, A, T are supported ("BP, heart rate, oxygen saturation and consciousness before, during and for at least 1 hour after"; "Dissociation with a validated scale; suicidality before discharge").
- [weak] The title reads as complete, but MONITORING also has BP limits, depression scores, "Liver tests including ALP and GGT", urinary symptoms and misuse. Replace note: "Not the full list. Depression scores are followed, and repeated dosing also needs liver tests (including ALP and GGT), urinary symptom checks and misuse checks. Use for depression is off-label."
- [style] Fact: "Vital signs" is broader than the entry. Use "Blood pressure, heart rate, oxygen saturation and consciousness are watched before, during and for at least 1 hour after a ketamine infusion."
- [weak] Possible mix-up with the existing esketamine mnemonic BOND (both start with B; esketamine is at least 2 hours, this is at least 1 hour). Consider adding to the note: "Esketamine differs: at least 2 hours."  (from the lesson, not from `from`).

### mnoa-4 Zuranolone: how it is taken, and driving
verdict: FIX
- All points and the fact are supported (14 days; "age 15 and older"; "in the evening, with fat-containing food"; "at least 12 hours after each dose"; "may not be able to judge their own impairment").
- [weak] Age 15 and the course are the current US label, with no note saying so; the driving line also omits "hazardous tasks" wording only in the fact. Add note: "US label. The limit covers other hazardous tasks too, for the whole 14-day course."

### mnoa-5 Gepirone: checks before the first dose
verdict: FIX
- M, E, A, L are supported ("14 days washout in both directions"; "Do not start if QTc is above 450 msec"; strong CYP3A4 inhibitors contraindicated; "Severe (Child-Pugh C): contraindicated").
- [weak] A stands for the filler word "Any". Replace line A with: "Against use with strong CYP3A4 inhibitors: contraindicated".
- [weak] Title says "checks before the first dose" but the entry also has "Correct electrolyte problems before starting" and bipolar history screening. Replace note with: "Not the full list. Congenital long QT and hypersensitivity are also contraindications. Electrolytes are corrected and bipolar history is screened before starting."
- [style] Fact: say "baseline QTc above 450 msec".

### mnoa-6 Dextromethorphan–bupropion: cautions for the pair
verdict: FIX
- P, A, I, R are supported (once a day for poor metaboliser or strong inhibitor; "false-positive for amphetamines"; "Blood pressure before starting and periodically").
- [weak, safety] "Cautions for the pair" omits every contraindication (seizure disorder, bulimia or anorexia, abrupt withdrawal, MAOI within 14 days). A resident could take PAIR as the safety screen. The note mentions only the kidneys. Replace note with: "Not the full list. It is contraindicated with a seizure disorder, bulimia or anorexia, abrupt withdrawal of alcohol or sedatives, and MAOIs within 14 days. Moderate kidney impairment also calls for once a day; in severe impairment it is not recommended."

### mnoa-7 Tianeptine: the opioid side
verdict: FIX
- H, O, O, K and fact are supported ("mu-opioid receptor agonists"; "reduced consciousness to coma"; "FDA warns against any tianeptine product ... sold in shops or online"; max 37.5 mg in France; 25 mg in some).
- [weak] K stands for the filler word "Kept", and a dose cap is not really the "opioid side". Opioid-like withdrawal, which is, is missing ("Withdrawal looks like opioid withdrawal"). Minimum repair, add to note: "Never FDA-approved. The French limit is lower, 25 mg a day, in some patients. Stopping can bring withdrawal that looks like opioid withdrawal."
- [weak, optional] Emergency topic: the note could add "Naloxone has reversed opioid-like toxicity in case reports."

### mnoa-8 Thyroid hormone add-on: what is checked
verdict: FIX
- G, L, A, N, D are supported by both entries.
- [style] "rules it out" can be read as "excludes adrenal insufficiency". Replace line A with: "Adrenal insufficiency, uncorrected: contraindicated".
- [weak] The title and note let levothyroxine look like a standard add-on. The entry says "Not a standard augmenter for major depression" and high-dose bipolar use is "off-label and weakly supported". Replace note with: "Not the full list. Bone health is watched with long-term over-replacement. Both add-on uses here are off-label; levothyroxine is not a standard add-on for major depression."

### mnsc-1 Blocking H1: what follows
verdict: OK
- Supported: target:h1 block "Sleepiness", "Appetite and weight gain"; nt:histamine "adds to weight gain". Letters match NAP.

### mnsc-2 Blocking muscarinic receptors
verdict: OK
- All five are in target:musc and nt:acetylcholine. Letters D C U B C match the phrase.
- [weak] Overlaps mnx-3 "Dams Block Up Creeks" (across.json), which has four of the same five. Caller may want to keep one.
- ENTRY: the Library list omits fast heart rate, overheating and angle closure.

### mnsc-3 Blocking D2: the unwanted effects
verdict: FIX
- T, A, P, E and the fact match target:d2 ("EPS, akathisia, tardive dyskinesia and raised prolactin").
- [weak] Listing EPS beside akathisia and tardive dyskinesia suggests they are not EPS, which contradicts mnap-1 (antipsychotics.json), where both are among the four extrapyramidal effects. "The unwanted effects" also reads as complete while neuroleptic malignant syndrome, an emergency, is absent. Change title to "Blocking D2: four unwanted effects" and add note: "Not the full list: neuroleptic malignant syndrome is not included. Akathisia and tardive dyskinesia are often counted among the EPS."
- ENTRY: target:d2 omits neuroleptic malignant syndrome. NMS and the note's EPS grouping are not on the Library page (they are in the antipsychotic entries and drafts).

### mnsc-4 5-HT2A or 5-HT2C?
verdict: OK
- All four points match the two target pages word for word in substance. The note covers the simplification.

### mnsc-5 GABA-A or GABA-B?
verdict: OK
- Supported by nt:gaba ("chloride channel (fast)", "G-protein-coupled (slow)", "open more often").

### mnsc-6 Blocking DAT: the downsides
verdict: OK
- Supported: "Risk of misuse, appetite loss and insomnia"; "Improves attention and wakefulness". Letters match AIM.

### mnsc-7 Blocking SERT: the unwanted three
verdict: FIX
- The three points match target:sert.
- [weak, safety] "The unwanted three" says these are the only ones. Bleeding and serotonin syndrome are missing (citalopram entry lists both). Change title to "Blocking SERT: three unwanted effects" and add note: "Not the full list: bleeding risk and serotonin syndrome are not included."
- ENTRY: target:sert omits both; the note's two examples come from the SSRI entries, not the Library page.

### mnsc-8 CYP3A4: what raises and lowers levels
verdict: OK
- All five are on target:cyp3a4, directions correct. Letters G C K C R match ("off" is unlettered, harmless). Note says these are examples.

items 16, OK 6, FIX 10, DROP 0, errors 1
