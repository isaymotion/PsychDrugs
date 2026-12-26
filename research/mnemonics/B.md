# Checker report B: ssri-snri.json and tca-maoi.json

### mnss-1 Gap from each drug to an MAOI
verdict: FIX
All 13 drugs and every number match their entries (fluoxetine "at least 5 weeks", vortioxetine "21 days or more", other SSRIs 14 days, venlafaxine, desvenlafaxine, levomilnacipran 7, duloxetine and milnacipran 5). Set is complete for this lesson.
- [weak] The note's "after an MAOI the wait is at least 14 days for every drug here" is what these drug entries say for the older MAOIs, but moclobemide's entry says "a tricyclic or other antidepressant can generally start the next day", and it contradicts mntm-6. Replace the note with: "These are minimum gaps before starting an MAOI. After an irreversible MAOI the wait is at least 14 days for every drug here; moclobemide is different, and another antidepressant can generally start the next day."
- [style] The phrase has no units until the last number. Replace with: "Five, three, two, one weeks, then five days".

### mnss-2 Fluoxetine: what the long half-life does
verdict: FIX
S ("some self-taper"), L ("at least 5 weeks"), W ("several weeks to show in blood levels") and the fact are supported.
- [weak] O "Ongoing rise in tricyclic levels" reads as levels that keep climbing. The entry says levels "rise 2 to 10 times and stay raised for 3 weeks or more after stopping". Replace O with: "Ongoing high tricyclic levels for 3 weeks or more after stopping".
- [weak] "3 weeks" could be read as the time to wait before a tricyclic. The amitriptyline entry and the lesson say at least 5 weeks. Add note: "The 3 weeks is how long levels can stay raised, not the wait: allow at least 5 weeks after fluoxetine before starting a tricyclic." (add amitriptyline to from)

### mnss-3 Paroxetine: cautions that set it apart
verdict: FIX
T, A (only drug in the lesson rated M for ach), P and R ("lower by 10 mg a day each week") are supported.
- [error] E gives "start 10 mg, maximum 40 mg a day" with no formulation. The entry gives this for Paxil immediate-release only; the controlled-release form is "start 12.5 mg; maximum 50 (MDD, panic), 37.5 (SAD), 25 (PMDD)". Replace E with: "Elderly: start 10 mg, maximum 40 mg a day (immediate-release)". Replace the note with: "The older-adult doses are from the US label for immediate-release tablets. Controlled-release has its own figures."

### mnss-4 Fluvoxamine: drugs that are off-limits
verdict: FIX
All five letters are in the summary and interactions; the ramelteon label split and "MAOIs ... linezolid or IV methylene blue" match.
- [weak] MAOIs are also ruled out, so the five are not the whole list, and "these five drugs are ruled out" reads as complete. Replace the note with: "Not the full list. MAOIs, linezolid and IV methylene blue are also ruled out. These are US label rules: ramelteon is contraindicated on the extended-release label and 'should not be used' on the tablet label."

### mnss-5 Low sodium: who is at higher risk
verdict: OK
Sertraline: "older adults, on diuretics or volume-depleted"; paroxetine monitoring says the same; venlafaxine and duloxetine support older adults (and diuretics for venlafaxine).

### mnss-6 SNRIs: which vital signs to watch
verdict: OK
All five list blood pressure; venlafaxine "dose-related"; levomilnacipran and milnacipran list heart rate. No heart rate item in the venlafaxine or other SNRI entries.

### mnss-7 Vilazodone: three things to remember
verdict: OK
"fasting lowers total exposure by about 50%", "Strong CYP3A4 inhibitor: no more than 20 mg a day", diarrhoea and nausea common.
- [style] Optional: F could read "Food: taken with food; fasting about halves exposure".

### mnss-8 Vortioxetine: how it differs
verdict: FIX
H, A, L ("About 66 hours") and the note are supported.
- [weak] T "Twenty-one days before an MAOI" reads as an exact figure; the entry says "21 days or more after vortioxetine before an MAOI". Replace T with: "Twenty-one days or more off before an MAOI".
(Minor, no change needed: HALT is also a common self-care acronym in a different context.)

### mntm-1 Six TCAs rated high for anticholinergic effects
verdict: OK
`list tca-maoi`: ach H is exactly these six. Letters match the phrase in order. The effects in the fact are listed in the entries (clomipramine words retention as "micturition disorder", dosulepin as "urinary hesitancy").

### mntm-2 Six TCAs rated high for QTc
verdict: FIX
qtc H is exactly these six; letters match; lofepramine is M and lists "QT prolongation, torsades de pointes".
- [error] "QTc, the heart's delayed beat" is not true: QTc is a corrected interval on the ECG, and the concern is its prolongation. Replace the fact with: "Six tricyclics are rated high for QTc prolongation, a delay in the heart's electrical recovery between beats."
- [style] "its entry" is app-internal wording. Note: "A lower rating is not a clean bill. Lofepramine is rated moderate, yet torsades de pointes is among its serious effects."

### mntm-3 Rated high for low blood pressure on standing
verdict: OK
ortho H is exactly phenelzine, clomipramine, imipramine, amitriptyline, tranylcypromine; "three tricyclics and two MAOIs" is right.
- [style] Optional note: "A moderate rating still matters: protriptyline's page warns of postural hypotension."

### mntm-4 MAOI diet: six foods and drinks to watch
verdict: FIX
B, F, C, S, H, Y match the phrase in order; each food is in the diet lines; the selegiline and moclobemide statements match.
- [error] Wine is missing and the beer line invites the belief that other drinks are fine. Phenelzine: "beer or wine (even alcohol-free)"; isocarboxazid: "beer (even alcohol-free), Chianti, sherry, liqueurs"; tranylcypromine: "Alcohol is not advised". Replace B with: "Beer (tap or unpasteurised; with phenelzine or isocarboxazid, any beer, even alcohol-free, and some or all wines)". 
- [weak] "Cheese that is aged" understates phenelzine ("cheese (cottage and cream cheese allowed), yogurt"). Replace C with: "Cheese that is aged (with phenelzine, all but cottage and cream cheese)".
- [weak] The diet goes on after stopping and this is not said. Replace the note with: "Not the full list: liver, spoiled food, yoghurt and soy products are among others on one or more labels, and phenelzine rules out wine. The diet goes on for 2 weeks after stopping. The selegiline patch needs a tyramine diet from 9 mg/24 h. With moclobemide, large amounts are avoided."
- [style] Six letters but seven foods (sauerkraut shares S). Retitle: "MAOI diet: foods and drinks to watch".

### mntm-5 MAOI: four kinds of medicine to check
verdict: FIX
Dextromethorphan, pethidine, SSRIs and the decongestant rules (contraindicated, moclobemide "avoid", selegiline "monitor blood pressure") match all five entries.
- [weak] "check before mixing" suggests that a check can clear the mix, but these are do-not-combine items. Replace the phrase with: "Cough, cold, pain, mood: the MAOI red flags" and the title with: "MAOI: four kinds of medicine that clash".
- [weak] "Mood: SSRIs" may suggest other antidepressants are fine. The lesson pair and labels also rule out SNRIs (and tricyclics for most MAOIs). Replace with: "Mood: SSRIs and SNRIs", and add to the note: "Other antidepressants also clash."

### mntm-6 MAOI washouts in three numbers
verdict: FIX
Phenelzine 14 days, selegiline "at least 2 weeks", fluoxetine "at least 5 weeks" (phenelzine, tranylcypromine, isocarboxazid, selegiline), moclobemide "next day" and the NHS 21 days all match.
- [error] "some allow 1 week after tranylcypromine or isocarboxazid" is unsafe without its limits. The isocarboxazid label's 1 week is only "before another MAOI or a tricyclic"; before an SSRI it says 14 days (also cites 10; use the longer). Tranylcypromine says "at least 1 week" and "Check the next drug's own label, which may ask for longer"; the SSRI, SNRI and TCA entries ask at least 14 days after an MAOI. Replace the note with: "The tranylcypromine label says at least 1 week, and the isocarboxazid label allows 1 week before another MAOI or a tricyclic. The next drug's label may ask for longer: SSRI, SNRI and TCA labels ask for at least 14 days. NHS advice from isocarboxazid to clomipramine or imipramine is 21 days. The next day rule is only for stopping moclobemide, not for starting it."
- [weak] "moclobemide next day" can be read as "moclobemide may be started the next day". Moclobemide's entry: after a serotonin reuptake inhibitor wait "4 to 5 half-lives", much longer for fluoxetine; after an irreversible MAOI "generally 14 days". Replace the phrase with: "Two weeks off, five for fluoxetine, next day after moclobemide".
- [weak] Point 1 leaves out isocarboxazid and tranylcypromine. Replace with: "After an irreversible MAOI: generally 2 weeks before another antidepressant" (the note above then explains the 1 week label wording).

### mntm-7 Selegiline patch: the dose where the diet starts
verdict: FIX
All three points and the fact match the "Diet" line.
- [weak] "Six eats freely" overstates "needs no modified diet" (the entry also says "Alcohol is not recommended", and the 9/12 mg diet lasts 2 weeks after stepping down). Replace the phrase with: "Six needs no diet, nine does".

## Cross-file note
mnss-1 and mntm-6 must agree on moclobemide (see mnss-1).

No originality flags. No ENTRY flags. No em dashes, book names or product names found in the items.

items 15, OK 5, FIX 10, DROP 0, errors 4
