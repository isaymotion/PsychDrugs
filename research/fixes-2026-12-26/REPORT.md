# Check of the corrections (2026-12-26)

No outright wrong numbers or ratings found. No finding is marked ERROR. Findings 1 to 9 are WEAK (fix before release); 10 to 14 are STYLE.

1. **WEAK** - learn, monitoring "bp" note: "An expert guide says 2 weeks after any MAOI" (and drug page, isocarboxazid: "a 2022 prescriber's guide says 2 weeks after any MAOI").
   Evidence: other.md quotes only "must be maintained for 2 weeks after MAOI cessation" and says isocarboxazid is listed among the classic irreversible MAOIs. "Any" is not in the quote. It would take in moclobemide (its entry: no period after stopping is specified) and the selegiline patch at 6 mg (no diet).
   Fix: "2 weeks after stopping a classic (irreversible) MAOI".

2. **WEAK** - learn, monitoring "bp" note and card tm-mk-09: "An expert guide says 2 weeks ..." / "some hospital diet sheets ask for 3 to 4 weeks".
   Evidence: (a) only one sheet is in the notes (West Suffolk NHS, issued 2020, review date 2022, so past review); "some sheets" overstates it. The drug page has the same wording. (b) Neither Van den Eynde nor West Suffolk appears anywhere in data/learn.js sources; tm-mk-09 cites only the five labels, so the "expert guide" is uncited in the lesson.
   Fix: "one UK NHS patient sheet (2020, past its review date) asks for 3 to 4 weeks"; add both sources to tm-mk-09 (and to the monitoring track if it carries sources).

3. **WEAK** - learn, question tm-q-08 "why": "The same rule is on clomipramine, desipramine, imipramine, protriptyline and trimipramine."
   Evidence: tm-mk-03 now lists eight, including dosulepin ("Contraindicated: recent heart attack") and lofepramine ("Contraindicated: ... recovery after heart attack"). With nortriptyline in the stem, the "why" gives only five of the other seven.
   Fix: "The same rule is on clomipramine, desipramine, dosulepin, imipramine, lofepramine, protriptyline and trimipramine." (also in tools/learn/pass3_tca_maoi.js).

4. **WEAK** - learn, card tm-mk-02 "TCA overdose": the drugs list is amitriptyline, clomipramine, desipramine, imipramine, trimipramine, amoxapine, lofepramine. Dosulepin is missing, and so is its source.
   Evidence: the diff adds lofepramine (the safer exception) but not dosulepin, whose entry says "Very dangerous in overdose. UK advice is to avoid it". The card text "Every TCA here" is not false.
   Fix: add "dothiepin" to drugs and the Dosulepin SmPC to sources.

5. **WEAK** - drug page, fluoxetine: "endoxifen, the active form of tamoxifen (about 9 against 31 ng/mL ...)".
   Evidence: ssri.md does not call endoxifen "the active form", and gives the 8.8 vs 31.4 ng/mL figures for CYP2D6 **normal metabolisers**. That qualifier is dropped.
   Fix: "endoxifen, an active metabolite of tamoxifen (in CYP2D6 normal metabolisers, about 9 against 31 ng/mL ...)".

6. **WEAK** - drug page, desvenlafaxine half-life: "not found in the text of the current one".
   Evidence: ssri.md: the 2023 label's figure images were not readable, and the DailyMed 6/2025 label was read only to character 200,000 of 235,122. Absence is not established.
   Fix: "About 11 hours (from the 10/2012 Pristiq label; no figure was found in the parts of the current label that could be read)", or simply "(from the superseded 10/2012 Pristiq label)".

7. **WEAK** - learn, special groups, Older adults, heading "Start low, no figure": lofepramine "Lower doses may be enough. Watch for constipation and ileus".
   Evidence: the entry gives the same adult start (70 mg twice a day) with no instruction to start low; it says only that lower doses may be enough / older people may respond to lower doses. The row text is correct; the heading adds an instruction.
   Fix: rename the heading "Lower doses, no figure".

8. **WEAK** - learn, monitoring "surgery": Dosulepin "No set interval."
   Evidence: the entry says nothing about an interval; it says only that adrenaline and noradrenaline act more strongly and to tell the anaesthetist. "No set interval" reads as a statement that none is needed.
   Fix: "The entry gives no stop interval. **Tell the anaesthetist**: ..."

9. **WEAK** - guide (antipsychotics), delirium caution: "haloperidol is contraindicated on its label ... Check the QT interval and the other QT drugs first, above all before IV use."
   Evidence: the first sentence is supported by the haloperidol entry ("worsening in Parkinson disease and dementia with Lewy bodies (contraindicated)"). The unchanged last sentence now reads as if haloperidol may be given in PD/DLB after a QT check.
   Fix: start the last sentence with "In other patients given haloperidol, check ...", or move it out of the PD/DLB box.

10. **STYLE** - learn, special groups, Liver: lofepramine "Severe impairment. It can raise liver enzymes itself" omits "caution in milder disease" (in the entry; the dosulepin row includes it). Fix: "Severe impairment. Caution in milder disease; can raise liver enzymes itself".

11. **STYLE** - learn, monitoring "blood": lofepramine row omits the entry's "consider periodic counts". Fix: add "Consider periodic counts".

12. **STYLE** - drug page, fluoxetine tamoxifen study: "more breast cancer deaths were seen with paroxetine and not with fluoxetine" omits the reason for caution in the notes (only 253 women on fluoxetine; possibly too few). Fix: add "(only 253 took fluoxetine)".

13. **STYLE** - drug page, escitalopram: "if escitalopram is used, a lower start, slower steps and half the usual maintenance dose" has no verb. Fix: "if escitalopram is used, consider a lower start, slower steps and half the standard maintenance dose."

14. **STYLE** - learn, tm-mk-03: dosulepin's entry says "recent heart attack", not "recovery phase". The grouping is acceptable; no change needed unless the SmPC wording differs.

## Checked and found correct

- Drug pages: amitriptyline "not recommended" and clomipramine "contraindicated" after MI; Brisdelle indication and dosing time; escitalopram CYP2C19 figures (US, UK, CPIC); tamoxifen ng/mL values, 2,430 women, fluoxetine label silence; desvenlafaxine 11 hours and the old-label URL (matches notes); perphenazine doses (64 mg maximum is in the max field); isocarboxazid label and phenelzine/tranylcypromine 2 weeks; the two "gives" typos; new source URLs in the diff match the notes.
- TCA + MAOI lesson: after-MI status for clomipramine, dosulepin, lofepramine (contraindicated), amitriptyline and amoxapine (not recommended); exactly five TCAs high for sedation; exactly six high for anticholinergic effects; desipramine low for both; every TCA high in overdose except lofepramine (moderate), across all eleven; boxed-warning wording (the three non-US drugs have none); mnemonic letters A-C-D-D-T match "All Cats Do Doze Together"; isocarboxazid card wording (apart from findings 1 and 2).
- New dosulepin/lofepramine rows: heart, blood-test, kidney, liver, under-18 and pregnancy rows are under suitable headings (headings read from psychdrugs/data/learn.js) and match the entries apart from findings 7, 8, 10, 11. "The lofepramine entry gives no advice about surgery" is true.
- Antipsychotics lesson: paliperidone "CrCl under 50: injections not recommended" matches; mL/min is the standard unit (the entry prints no unit); reworded QT pair is sound.
- Guides: desvenlafaxine "About 11 hours" (mean terminal, matches research); isocarboxazid line matches the notes.

## Could not verify

- After-MI contraindication for desipramine, imipramine, nortriptyline, protriptyline and trimipramine (entries not supplied), and whether doxepin, the one TCA in neither group, belongs in either.
- Desipramine family-history advice, protriptyline "activating".
- Antipsychotic boxed "none" list additions (blonanserin, cyamemazine, perospirone, pipothiazine, sertindole, sulpiride, zotepine): no entries supplied.
- Ziprasidone, pimozide, thioridazine QT contraindications (unchanged text, entries not supplied).
- The two reordered/extended guide lists (antipsychotics.js lines 81 and 193) are drug lists, not source lists; their membership was not checked beyond haloperidol and paliperidone.
- Brisdelle "capsules" (dosage form not stated in the notes).
- Live contents of any URL (no web used).

Only this report file was written. The repositories were read, not edited.
