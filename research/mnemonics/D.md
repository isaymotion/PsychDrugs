# Check D: across-class mnemonics (/tmp/mn/out/across.json)

Checked against the app entries. No phrase was recognised as a published mnemonic. No em dashes, crude wording or product names found.

### mnx-1 Serotonin reaction or NMS: what tells them apart
verdict: FIX
Plainly: yes, as worded this rule could mislead a resident. "Jerks suggest serotonin; a dopamine blocker suggests NMS" reads as a way to sort the two. It gives both answers for a patient on both kinds of drug, and it invites "no jerks, so not serotonin". The note never says these are emergencies.
- Supported: the four shared signs (isocarboxazid serious: "fever, rigidity, myoclonus, unstable vital signs, confusion"; amoxapine monitoring: "Fever, rigidity, confusion, unstable vital signs (NMS)"). Myoclonus is in the serotonergic-reaction line. Haloperidol and amoxapine list NMS.
- [error] Unsafe simplification. Jerks are not specific: lithium effects list "muscle twitching, hyperreflexia" and "clonus, confusion" for toxicity; phenelzine common effects include "myoclonus, brisk reflexes". Amoxapine is filed only under NMS, but its mechanism also "Blocks noradrenaline and serotonin reuptake". Clomipramine effects list both "Serotonin syndrome; neuroleptic malignant syndrome". NMS can also follow reducing or stopping dopaminergic drugs (amantadine, carbidopa-levodopa, pramipexole, ropinirole, trihexyphenidyl entries). Replace with:
  - title: "Serotonin reaction or NMS: two emergencies that overlap"
  - phrase: "Same alarm signs: read the whole drug list; jerks lean to serotonin"
  - points: "Either one: fever, rigidity, confusion, unstable vital signs" / "Myoclonus leans to a serotonin reaction, but its absence does not rule one out" / "Serotonergic drugs, above all with an MAOI: serotonin reaction" / "Dopamine blockers: NMS. With amoxapine or a mixed drug list, keep both in mind"
  - note: "Both are medical emergencies, urgent even before it is clear which one it is. Jerks also occur with lithium toxicity or an MAOI alone. An NMS-like state can follow stopping dopaminergic drugs."
  - add to `from`: lithium, phenelzine, clomipramine.

### mnx-2 Serotonin syndrome risk beyond SSRIs and SNRIs
verdict: FIX
All seven are in the amitriptyline line "triptans, SSRIs and SNRIs, fentanyl, lithium, tramadol, tryptophan, buspirone, St John's wort". Letters match the phrase.
- [weak] The note names antidepressants and MAOIs only. It leaves out non-antidepressants that entries flag, including dextromethorphan and pethidine (tca-maoi lesson: "Any MAOI" with "pethidine (meperidine) or dextromethorphan": "Do not combine"). Replace note: "Not the full list. Antidepressants and MAOIs, including linezolid and IV methylene blue, matter too. So do dextromethorphan, pethidine, methadone, amphetamines and ondansetron."
- [style] "S" for St John's wort rides on the topic word "Serotonin". Acceptable.

### mnx-3 Four everyday anticholinergic effects
verdict: OK
All four are stated for amitriptyline, imipramine, nortriptyline and chlorpromazine. D, B, U, C match "Dams Block Up Creeks".

### mnx-4 Watch the blood count: four to remember
verdict: FIX
Clozapine and carbamazepine boxed warnings, mianserin "every 4 weeks for the first 3 months (UK)" and mirtazapine "White cell count if signs of infection" all confirmed.
- [weak] A resident could think only these need counts. Valproate asks for "CBC with platelets and coagulation tests before starting and periodically". Replace note: "Not the full list. Valproate also needs routine counts, and many other entries list low blood counts. Mianserin is not sold in the US."
- [style] "at first" is vague. Replace the line with "Mianserin: blood count every 4 weeks for the first 3 months (UK)".

### mnx-5 Strong CYP2D6 blockers
verdict: OK
All four mechanism fields say strong CYP2D6 inhibitor. A search of the five lessons found no other drug described that way. Letters match.
- [style, optional] Quinidine is outside the letters, so the note could open "Not the full list."

### mnx-6 Strong enzyme inducers that drop drug levels
verdict: OK
haloperidol interactions name all five; nimodipine calls all five "Strong inducers"; clozapine names four as strong CYP3A4 inducers. No other strong inducer found among the five lessons' drugs. Letters match.

### mnx-7 Entries that ask for an ECG before starting
verdict: FIX
Gepirone, thioridazine, pimozide, clozapine ("Baseline ECG") and droperidol ("before each dose") confirmed. No other US-sold drug in the five lessons has an unconditional baseline ECG. Non-US ones: sertindole, cyamemazine, pipothiazine. Letters match.
- [weak] The note does not say that many others need an ECG when there is risk, so a resident might think no check is needed for, say, ziprasidone, citalopram, haloperidol IV or a tricyclic in heart disease. Replace note: "Not the full list. Many other drugs need an ECG when there is heart risk, high doses or another QT-prolonging drug. Some not sold in the US, such as sertindole, need one before starting. Droperidol needs one before every dose."

### mnx-8 Kidney cut-offs: when to avoid the drug
verdict: FIX
All four numbers match special.renal: xanomeline-trospium "Not recommended if eGFR below 60"; zonisamide "Avoid if eGFR is below 50"; lithium "CrCl under 30 mL/min: avoid"; duloxetine "Avoid if GFR is under 30".
- [weak] "two at thirty" implies only two drugs stop at 30. Also at 30: cariprazine "not recommended below 30"; dextromethorphan-bupropion "Severe (eGFR 15 to 29): not recommended". At 50: paliperidone "CrCl under 50: injections not recommended" (oral not recommended under 10). Replace phrase: "Kidney ladder: sixty, fifty, thirty". Replace note: "Not the full list. Also below 30: cariprazine and dextromethorphan-bupropion are not recommended. Below 50: paliperidone injections are not recommended. Lithium needs a lower start well before 30. Numbers are in mL/min; labels differ in using eGFR, GFR or creatinine clearance."

### mnx-9 Antiseizure drugs with clear risk of birth defects
verdict: FIX
All four lines match special.pregnancy. These are also the four antiseizure drugs rated H for teratogenicity. Letters match.
- [weak] Nothing warns that the others are not proven safe, or that stopping suddenly is risky. Zonisamide: "Teratogenic in animals; human data limited", with "effective contraception". Carbamazepine: "Do not stop an antiepileptic abruptly in pregnancy". Replace note: "Not the full list. Other antiseizure drugs are not proven safe; zonisamide calls for effective contraception. Stopping one suddenly is also a risk. Lithium and paroxetine carry a smaller risk to the baby's heart."

### mnx-10 From an SSRI or SNRI to an MAOI: how long to wait
verdict: FIX
All thirteen gaps confirmed: fluoxetine 5 weeks; vortioxetine 21 days; citalopram, escitalopram, fluvoxamine, paroxetine, sertraline, vilazodone 14; venlafaxine, desvenlafaxine, levomilnacipran 7; duloxetine, milnacipran 5. The reverse 14 days is right for each.
- [weak] The points and note do not say these are minimums, and MAOI entries can differ (phenelzine: 14 days after "an SSRI"; tranylcypromine and selegiline patch: 4 to 5 half-lives; moclobemide: 4 to 5 half-lives, fluoxetine "much longer"). Replace note: "These are minimum waits. MAOI labels can ask for longer, and the longer figure is the safer reading. The other direction: at least 14 days after an irreversible MAOI before starting any of these."
- [style, optional] Title could read "how long to wait at least".

## ENTRY flags (not counted against items)
- ENTRY pimozide interactions: "citalopram, escitalopram, sertraline, paroxetine and other strong CYP2D6 inhibitors" reads as if citalopram, escitalopram and sertraline are strong CYP2D6 inhibitors. My outside knowledge says they are not.
- ENTRY phenelzine interactions: "14 days after another MAOI or an SSRI" does not mention vortioxetine's 21 days.

items 10, OK 3, FIX 7, DROP 0, errors 1
