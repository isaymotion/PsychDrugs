# Writer B notes

## Judgement calls for the checker
- flibanserin, CYP2C19 item: the current label (12/2025, Table 3) really does give "proton pump inhibitors, SSRIs, benzodiazepines, antifungals" as examples of strong CYP2C19 inhibitors, so the old item quoted it faithfully. The patch keeps the label's groups and adds that not every member is a strong inhibitor, with FDA's named examples (fluvoxamine, fluoxetine, fluconazole). CNS depressants already have their own item; it is unchanged, so no split was needed.
- flibanserin, CNS depressants: the label row mentions more CNS depression (e.g. somnolence) only, not hypotension. Hypotension was therefore not added to that item.
- yohimbine: the label text was read on GlobalRPh (Yocon) and RxList (Aphrodyne), which reproduce old unapproved-drug labelling. No DailyMed tablet label was found (the DailyMed hits seen were bulk powder, not opened).
- yohimbine: the label's contraindications could also go in `interactions` as a "**Contraindicated:**" item; not proposed (outside the point approved).
- phenylephrine: the injection label contraindicates only hypersensitivity; MAOIs are an interaction there. The case for interact H rests on the EAU "do not use together" statement plus the label's long pressor-interaction list. AUA/SMSNA (not reopened) is milder on MAOIs, as the entry already says.
- phenylephrine, cardiac H: the label has no separate arrhythmia warning; AV block and ventricular extrasystoles are listed adverse reactions. No new source entries needed (both pages are already cited; the DailyMed PDF is the same set ID).

## Not done / not verified
- Nothing in points (g) to (i) left undone.
- WebFetch returns a model's reading, so label wording is close paraphrase, not character-exact.
- FDA's healthcare-professional CYP table was read only in part (truncated); the three strong inhibitors also appear on FDA's main interaction table page.

## Other things noticed (not patched)
- flibanserin weak CYP3A4 list omits ranitidine, which the label includes (ranitidine is largely withdrawn in the US).
