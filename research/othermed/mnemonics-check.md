# Mnemonic check: othermed (15 items)

Source of facts: the six reviewed entries only. No published mnemonic recognised in any of the 15 phrases.

### mnom-1 Lidocaine toxicity: the warning order
verdict: FIX
- [GAP] Point 3 files methaemoglobinaemia under "Breathing", the last stage, so it can read as a late sign. lidocaine effects.serious lists "**Methaemoglobinaemia** (blue or grey skin)" as its own item; monitoring: "Cyanosis or breathlessness (methaemoglobin)".
- [GAP] The emergency line omits the first step in pk.notes: "**Toxicity:** stop or remove lidocaine". The senior-help wording itself is right and should stay.
- Order ("then seizures, coma, breathing arrest") and the note ("mainly IV") match. The phrase can stay.
```json
{
 "id": "mnom-1",
 "cls": "othermed",
 "topic": "emergency",
 "form": "rule",
 "title": "Lidocaine toxicity: the warning order",
 "phrase": "Mind first, then fits, then breathing",
 "points": [
  "Mind: agitation, confusion, hallucinations or psychosis, drowsiness or twitching",
  "Fits: then seizures and coma",
  "Breathing: breathing arrest",
  "Separate from that order: blue or grey skin or breathlessness can mean methaemoglobinaemia",
  "An emergency: stop or remove the lidocaine, call for senior help and follow the hospital protocol or poison centre advice"
 ],
 "fact": "Too much lidocaine can cause agitation, confusion and psychosis, then seizures, coma and breathing arrest, and it can also cause methaemoglobinaemia.",
 "note": "A simplification: signs do not always come in this order, and low blood pressure, slow heart rate or heart block can also occur, mainly with IV use.",
 "from": [
  "lidocaine"
 ],
 "why": "effects.serious (CNS toxicity order, methaemoglobinaemia); pk.notes Toxicity; lesson must-know for call for senior help"
}
```

### mnom-2 Cyclobenzaprine overdose
verdict: FIX
- [OVERSTATED] "Early picture": no timing is given. pk.notes: "**Overdose:** drowsiness and fast heart rate; arrhythmias, seizures, low blood pressure." "Early" could suggest the dangers only come later.
- [GAP] "follow the hospital protocol" is missing from the emergency line.
- [STYLE] "Call for senior help and a poison centre, and before any physostigmine" does not parse. Entry: "call a poison centre (and before any physostigmine)".
```json
{
 "id": "mnom-2",
 "cls": "othermed",
 "topic": "emergency",
 "form": "rule",
 "title": "Cyclobenzaprine overdose",
 "phrase": "Overdose? Think tricyclic, watch the ECG",
 "points": [
  "Picture: drowsiness and fast heart rate",
  "Danger: arrhythmias, seizures, low blood pressure",
  "ECG and cardiac monitoring, protect the airway",
  "An emergency: call for senior help and follow the hospital protocol or poison centre advice; call a poison centre before any physostigmine"
 ],
 "fact": "Cyclobenzaprine overdose can cause drowsiness, fast heart rate, arrhythmias, seizures and low blood pressure, and needs ECG and cardiac monitoring, airway protection and poison centre advice.",
 "from": [
  "cyclobenzaprine"
 ],
 "why": "pk.notes Overdose; summary and mechanism (tricyclic-like)"
}
```

### mnom-3 Two false-positive urine drug screens
verdict: FIX
- [GAP] The title reads as if only two drugs do this. Within this lesson that is true, but other app drugs (venlafaxine, sertraline, bupropion and others) also list false positives, and the note does not say "Not the full list."
- [OVERSTATED] "Confirm an unexpected screen result before acting on it": only dextromethorphan says "confirm" (cyclobenzaprine says nothing on it), and "before acting" could delay care in a real overdose, where a tricyclic-like picture matters.
- [STYLE] The note is written for a checker ("The entry for dextromethorphan states..."), not for a learner. The second half of point 3 and of the new note is a safety caution, not an entry statement.
```json
{
 "id": "mnom-3",
 "cls": "othermed",
 "topic": "monitoring",
 "form": "rule",
 "title": "False-positive urine screens: two in this lesson",
 "phrase": "Cough mimics PCP, relaxant mimics tricyclic",
 "points": [
  "Dextromethorphan: can give a false-positive phencyclidine (PCP) result",
  "Cyclobenzaprine: can give a false-positive tricyclic result",
  "Confirm an unexpected result, but never delay care for signs of overdose while waiting"
 ],
 "fact": "Dextromethorphan can cause a false-positive PCP urine screen and cyclobenzaprine a false-positive tricyclic screen.",
 "note": "Not the full list: these are the two in this lesson, and other drugs can also cause false-positive screens.",
 "from": [
  "dextromethorphan",
  "cyclobenzaprine"
 ],
 "why": "interactions Urine drug screen in both entries; dextromethorphan says confirm"
}
```

### mnom-4 Dextromethorphan misuse: signs to spot
verdict: OK
- All pk.notes "Misuse signs" are covered; letters S, S, E, T match the phrase ("and" is a joining word). The note rightly says it is not the full list (euphoria, delusions and agitation are in effects.serious).

### mnom-5 Quinidine blocks CYP2D6: other drugs
verdict: OK
- Desipramine, paroxetine, aripiprazole (with the major depression exception), codeine and hydrocodone match the interactions field; the note names the contraindicated QT drugs.

### mnom-6 Dextromethorphan-quinidine: warning signs
verdict: FIX
- [OVERSTATED] "Yellow ... act at once": not found. effects.serious says only "Hepatitis, usually in the first weeks"; monitoring: "Platelets and liver tests if symptoms suggest a problem (bruising, jaundice, fever)". There is no stop rule and no timing for hepatitis. The phrase is not honest for "yellow".
- [OVERSTATED] Point 2 treats bruising as proven thrombocytopenia or immune reaction. The entry's stop rule attaches to "**Thrombocytopenia** and other immune reactions ... stop and do not give again"; bruising is a reason to check.
- Proposed phrase keeps the stop rules unsoftened and claims no more than the entry. "Faint: fainting or palpitations, stop" is kept.
```json
{
 "id": "mnom-6",
 "cls": "othermed",
 "topic": "sidefx",
 "form": "rule",
 "title": "Dextromethorphan-quinidine: warning signs",
 "phrase": "Faint: stop. Bruise: check platelets. Yellow: check liver",
 "points": [
  "Faint: fainting or palpitations (QT risk): stop",
  "Bruise: check platelets; for low platelets or another immune reaction, stop and do not give again",
  "Yellow: jaundice: check liver tests; hepatitis is usually in the first weeks"
 ],
 "fact": "With dextromethorphan-quinidine, stop for fainting or palpitations, stop and never repeat it for thrombocytopenia or other immune reactions, and check the liver if jaundice appears.",
 "note": "Not the full list: serotonin syndrome, falls and worsening of myasthenia gravis are also listed, and fever also calls for platelet and liver tests.",
 "from": [
  "dextromethorphan-quinidine"
 ],
 "why": "effects.serious QT, Thrombocytopenia, Hepatitis; monitoring Platelets and liver tests"
}
```

### mnom-7 Riluzole levels: CYP1A2
verdict: OK
- Matches the interactions field. The short phrase says "lifts" without "may", but point 1 and the fact keep "may raise".

### mnom-8 Nabiximols: the 4-week review
verdict: OK
- Matches dose.notes; the note covers not sold in the US and stopping for psychotic symptoms.

### mnom-9 Dextromethorphan: plain or with quinidine
verdict: OK
- Uses, the 2-capsule maximum and "different combination" are in the entries. "Not to be swapped" is stated in the lesson must-know, not in any of the six entries; it is cautious, so no change required.

### om-mn-1 Before cyclobenzaprine
verdict: FIX
- [GAP] The H line never says "contraindicated", so the heart list can read as a caution. pk.notes: "Also contraindicated: recovery after a heart attack, arrhythmias, heart block or conduction disturbance, heart failure".
- [STYLE] The note has a capital after a semicolon ("; In older adults"). T hangs on the filler word "The" (weak, tolerable).
New H line: `Heart: contraindicated with arrhythmia, heart block or conduction disturbance, heart failure, and in recovery after a heart attack`

New note: `Not the full list. Hyperthyroidism and hypersensitivity are also contraindications. In older adults, generally avoid it.`

### om-mn-2 Dextromethorphan: what psychiatry asks
verdict: OK
- Matches the summary and interactions; the note says it is not the full list.

### om-mn-3 Before dextromethorphan-quinidine
verdict: FIX
- [GAP] "QT problems" drops "history suggesting torsades de pointes" (interactions, Contraindicated heart conditions), and the note does not cover it. Neither line says "contraindicated".
- [OVERSTATED] "then the rest of the list for CYP2D6, CYP3A4 and QT" mixes contraindications with cautions: QT-prolonging drugs and CYP3A4 inhibitors need an ECG, they are not contraindicated as such (only QT drugs cleared by CYP2D6 are).
New H line: `Heart: contraindicated with prolonged or congenital long QT, history suggesting torsades de pointes, heart failure, or complete AV block without a pacemaker or high risk of it`

New D line: `Drugs: contraindicated with MAOIs (14 days in either direction), quinidine, quinine, mefloquine, and QT-prolonging CYP2D6 drugs such as thioridazine and pimozide; other QT drugs and moderate or strong CYP3A4 inhibitors need an ECG`

The existing note (immune history, hypersensitivity) stays.

### om-mn-4 Lidocaine patch
verdict: FIX
- [OVERSTATED] (softened emergency sign) "Drowsy, confused or agitated: check all lidocaine sources". These are CNS toxicity signs (effects.serious) and pk.notes Toxicity says "stop or remove lidocaine ... call a poison centre". The note's "can go on to seizures ... an emergency" suggests confusion alone is not yet one.
- [STYLE] D stands for "Day" in the phrase but "Drowsy" in the line (weak link).
New D line: `Drowsy, confused or agitated: possible toxicity, an emergency: remove the patches, check all lidocaine sources, call for senior help and follow the hospital protocol or poison centre advice`

New note: `Not the full list: methaemoglobinaemia too. Toxicity can go on to seizures and breathing arrest.`

### om-mn-5 Riluzole: what to watch
verdict: OK
- Liver, lung and pancreas stop rules match monitoring; neutrophil check matches.

### om-mn-6 Nabiximols: three checks
verdict: FIX
- [GAP] The stop rule is absent from the lesson mnemonic: effects.serious "**Hallucinations, paranoia, delusions, transient psychosis: stop**".
- [GAP] B omits special.pregnancy: "hormonal methods may be less effective, so add a barrier".
New M line: `Minds: not with a personal or family history of psychosis, or severe personality or other significant psychiatric disorder (other than depression due to the illness); stop for psychotic symptoms`

New B line: `Babies: contraception for men and women during use and for 3 months after, adding a barrier to hormonal methods; not in breastfeeding; pregnancy only if benefit outweighs fetal risk`

## Counts
items 15, OK 7, FIX 8, DROP 0, errors 0 (no ERROR-class findings; FIX items are OVERSTATED, GAP or STYLE)
