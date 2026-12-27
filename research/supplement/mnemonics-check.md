# Mnemonic check: supplement lesson

Source of facts: the 12 reviewed entries in /tmp/sup/app. No web used.

### mnsp-1 CANMAT 2023 depression lines for four products
verdict: FIX
- [weak] The four ratings and the count match the entries ("first-line for mild and second-line for moderate", "second line (mild to moderate)", "third-line add-on", "third line, for mild depression only"). The phrase "Wort first" drops "mild", so it can read as first line for any depression. The entry says "No data to support maintenance treatment or severe depression", and the note omits this.
- [weak] "folate second" can be read as folic acid. The entry says "plain folic acid is not recommended".
```json
{
 "id": "mnsp-1",
 "cls": "supplement",
 "topic": "use",
 "form": "rule",
 "title": "CANMAT 2023 depression lines for four products",
 "phrase": "Mild: wort first, methylfolate second, SAMe and fish third",
 "points": [
  "St. John's wort: first line for mild, second line for moderate depression",
  "L-methylfolate: second-line add-on, mild to moderate",
  "SAMe: third-line add-on, mild to moderate, on weak, mixed evidence",
  "Omega-3: third line, mild depression only"
 ],
 "fact": "CANMAT 2023 rates St. John's wort first line (mild), L-methylfolate second-line add-on, and SAMe and omega-3 third line.",
 "note": "CANMAT 2023 only; other guidelines grade some of these differently, omega-3 especially. No data support St. John's wort for severe depression or maintenance. Plain folic acid is not recommended. None is an FDA-approved drug in supplement form. St. John's wort interactions must be checked first.",
 "from": [
  "st-johns-wort",
  "l-methylfolate",
  "s-adenosylmethionine",
  "omega-3"
 ],
 "why": "indications.other of each; summary of SAMe and L-methylfolate"
}
```

### mnsp-2 Common uses that are not supported
verdict: FIX
- [error] The four points are correct ("Generalised anxiety disorder: not supported", "Chronic insomnia: not supported", "Dementia prevention: not supported", ginseng "Depression: not supported"). The phrase "sleep, memory, mood: not supported" drops the product names, so it says nothing works for mood. That contradicts St. John's wort "first-line for mild" and the add-on ratings in this lesson. "Memory" also covers mild dementia, which the ginkgo entry calls "disputed", not unsupported.
- [style] "Common" in the title is not stated in the entries.
```json
{
 "id": "mnsp-2",
 "cls": "supplement",
 "topic": "use",
 "form": "rule",
 "title": "Four uses that are not supported",
 "phrase": "Kava calm, valerian sleep, ginkgo prevention, ginseng mood: not supported",
 "points": [
  "Calm: kava for generalised anxiety disorder",
  "Sleep: valerian for chronic insomnia",
  "Memory: ginkgo to prevent dementia",
  "Mood: ginseng for depression"
 ],
 "fact": "The entries do not support kava for generalised anxiety, valerian for chronic insomnia, ginkgo to prevent dementia or ginseng for depression.",
 "note": "Not the full list. Ginkgo in mild dementia is a separate, disputed question.",
 "from": [
  "kava",
  "valerian",
  "ginkgo",
  "ginseng"
 ],
 "why": "indications.other of each"
}
```

### mnsp-3 Supplements with mania reports: ask about bipolar
verdict: FIX
- [weak] All five points match the entries. In the phrase, "past highs before the bottle" reads as screening for drug highs and alcohol, not mania, and "highs" is casual wording for a mood episode.
- [style] "no report does not mean no risk": several entries say "Mania: no adequate data", which means unknown, so say that.
- Rivalry with sp-mn-1: none. Different topic (mania, not interactions).
```json
{
 "id": "mnsp-3",
 "cls": "supplement",
 "topic": "sidefx",
 "form": "rule",
 "title": "Supplements with mania reports: ask about bipolar",
 "phrase": "Ask about past mania before any supplement",
 "points": [
  "SAMe: mania or hypomania, mainly in bipolar disorder",
  "St. John's wort: case reports of mania or worse psychosis",
  "Ginseng: case reports of mania, including with phenelzine",
  "5-HTP: mania reported when added to phenelzine",
  "L-methylfolate: one trial patient withdrew with manic symptoms"
 ],
 "fact": "Mania or manic symptoms are reported with SAMe, St. John's wort, ginseng, 5-HTP and L-methylfolate, so ask about bipolar disorder.",
 "note": "For the other products in this lesson, mania risk is unknown or not recorded. It is not ruled out.",
 "from": [
  "s-adenosylmethionine",
  "st-johns-wort",
  "ginseng",
  "hydroxytryptophan",
  "l-methylfolate"
 ],
 "why": "effects.serious of each; ginseng and 5-HTP interactions"
}
```

### mnsp-4 Usual liver injury timing: three herbs
verdict: FIX
- [error] "Kratom by 8, valerian by 12, kava by 24" reads as a deadline: a resident may think later liver injury is not from the herb. The entries give only "usually within 1-8 weeks", "usually 3-12 weeks" and "usually 2-24 weeks". The lower ends are also lost. The note does not repair the phrase.
- [weak] The warning sign is jaundice only. The kava entry says "Stop at once for jaundice, nausea or unusual tiredness".
- [weak] The kratom point omits "rare, but liver transplants reported", which shows the severity.
- The other points are supported. "Not the full list" is right: ginseng ("rare") and huperzine A ("has been reported") are the others. The emergency line ends as required and has no dose. Acetylcysteine is not affected.
```json
{
 "id": "mnsp-4",
 "cls": "supplement",
 "topic": "sidefx",
 "form": "rule",
 "title": "Usual liver injury timing: three herbs",
 "phrase": "Usual weeks, not limits: kratom 1-8, valerian 3-12, kava 2-24",
 "points": [
  "Kratom: usually within 1-8 weeks, mainly cholestatic; rare, but transplants reported",
  "Valerian: rare, usually 3-12 weeks, mostly with mixed herbal products",
  "Kava: usually 2-24 weeks; can end in liver failure; do not restart after injury",
  "Jaundice, nausea or unusual tiredness: stop and get urgent medical review",
  "Liver failure is an emergency: call for senior help and follow the hospital protocol or poison centre advice"
 ],
 "fact": "Liver injury usually appears within 1-8 weeks on kratom, 3-12 weeks on valerian and 2-24 weeks on kava.",
 "note": "These are usual windows, not limits: injury outside them is not ruled out. Not the full list: liver injury is also reported with ginseng and huperzine A.",
 "from": [
  "kratom",
  "valerian",
  "kava"
 ],
 "why": "effects.serious of each; kava dose.notes (do not restart); lesson must-know (jaundice)"
}
```

### mnsp-5 St. John's wort: psychiatric drug levels that fall
verdict: OK
- Letters C, Q, B, M, S match the phrase. All five lines and the note are supported by the st-johns-wort interactions. "Not the full list" is present.
- Rivalry with sp-mn-1: no. sp-mn-1 covers contraceptives, graft drugs and warfarin; this one covers clozapine, quetiapine, benzodiazepines, opioid treatment and antiseizure drugs, with no line in common. They complement each other.
- [style, optional] The note could add: "Levels rise again after it is stopped: recheck doses and levels." (entry: "Levels of other drugs then rise"). The phrase is memorable but has no link to the topic.

### mnsp-6 St. John's wort and contraception
verdict: FIX
- [weak] Points and fact match the entry. The phrase "Go intrauterine, or add condoms plus 28 days" drops the main advice, "Advise against combining", so switching method and carrying on looks like the plan. "Go intrauterine" also reads as an instruction, and "plus 28 days" does not say after what.
- Rivalry with sp-mn-1: no. It expands sp-mn-1's P line with what to do if it is continued.
```json
{
 "id": "mnsp-6",
 "cls": "supplement",
 "topic": "special",
 "form": "rule",
 "title": "St. John's wort and contraception",
 "phrase": "Best not combined; if continued, intrauterine, or condoms to 28 days after",
 "points": [
  "Advise against combining St. John's wort with hormonal contraception, implants included",
  "If it is continued: use an intrauterine method",
  "With any other hormonal method: add condoms during use",
  "Keep the condoms for 28 days after stopping it"
 ],
 "fact": "Advise against combining; if St. John's wort is continued, use an intrauterine method, or add condoms to another hormonal method during use and for 28 days after.",
 "from": [
  "st-johns-wort"
 ],
 "why": "interactions (Hormonal contraceptives)"
}
```

### mnsp-7 L-methylfolate can hide low vitamin B12
verdict: OK
- "blood counts improve while nerve damage continues" and "Vitamin B12 status before and during use" support the phrase, points and fact.

### mnsp-8 N-acetylcysteine: how the psychiatric evidence ranks
verdict: OK
- Ranking and evidence words match the summary and indications, including children ("no clear benefit") and "one small trial". Nothing suggests withholding the antidote.

### mnsp-9 Ginkgo: four dangers to ask about
verdict: OK
- B, E, E, S match BEES. Each line is supported: "Stop 3 to 4 days before surgery", efavirenz "do not combine", "cannot be excluded in epilepsy ... recurrence on valproate", raw or roasted seeds "toxic". The emergency line ends as required with no dose. "Not the full list" is present.
- [style, optional] Pregnancy ("Contraindicated") is a major omission that the note could name. The word BEES has no link to ginkgo.

### sp-mn-1 St. John's wort: what stops working
verdict: FIX
- Letters P, G, W match "Pills Go Weak" and all three lines are supported.
- [weak] The note says HIV drugs and some cancer drugs are "affected". The entry says they are "contraindicated", so the note understates them beside two lines that say contraindicated.
Letter lines unchanged:

- P: Pill and other hormonal contraceptives may fail: advise against combining
- G: Grafts: ciclosporin, tacrolimus, sirolimus and everolimus are contraindicated
- W: Warfarin and other coumarins: contraindicated

Corrected note: "Not the full list. HIV drugs and some cancer drugs are also contraindicated, and psychiatric drugs and many more are affected."

### sp-mn-2 Serotonergic supplements
verdict: OK
- Letters S, F, S match "Serotonin From Shelves"; lines are supported.
- [style, optional] "no adequate data means unknown" in the note names no product. Suggested note: "Not the only source of risk: kratom also has serotonergic actions. Where a product has no adequate data, its risk is unknown. Serotonin syndrome is an emergency: call for senior help and follow the hospital protocol or poison centre advice."

### sp-mn-3 Kratom dangers
verdict: FIX
- Letters D, S, L, B match "Do Stop, Look, Breathe"; D, S and L are supported.
- [error] The overdose line names naloxone but omits that reversal may be partial (entry: "give naloxone even though reversal may be partial"). A resident may think a partial response rules out kratom, or that one dose settles it.
- [weak] Breathing depression omits "high use" (entry: "mostly with 7-OH products, high use or other depressants").
Corrected letter lines:

- D: Dependence and withdrawal
- S: Seizures
- L: Liver injury, mainly cholestatic
- B: Breathing depression, mostly with 7-OH products, high use or other depressants; overdose is an emergency: airway and breathing first, naloxone (reversal may be partial), call for senior help and follow the hospital protocol or poison centre advice

### sp-mn-4 Before omega-3
verdict: OK
- F, A, B match "Fish Affect Blood"; atrial fibrillation "more above 1 g a day", fish or shellfish allergy and bleeding with aspirin, clopidogrel or warfarin are all stated. "Not the full list" is present.

### sp-mn-5 Huperzine A
verdict: OK
- C, M, P match "Check Memory Pills"; lines and note are supported ("do not add it to donepezil, rivastigmine or galantamine", "Micrograms, not milligrams", "Slow heart rate is reported"). The micrograms line is a unit warning, not a dose.

### sp-mn-6 When a patient takes a supplement
verdict: OK
- B, M, R match the phrase; content variation, full medicine list with contraception and "ask why it is taken" are stated in the entries. "Not the full list" is present.

No phrase was recognised as a published mnemonic. No ENTRY problems noted.

items 15, OK 8, FIX 7, DROP 0, errors 3
