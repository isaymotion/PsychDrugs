# A: olanzapine (Weltruza)

Label read: FDA copy (label/2026/219007Orig1s000lbl.pdf) and Teva's weltruza.com copy, both "Revised 10/2026"; DailyMed page for adverse-reaction and storage cross-check. All through WebFetch, which returns a model's reading; quoted sentences for dosing matched across the two copies.

## Label findings
- Boxed warning: dementia-related psychosis mortality only. No PDSS boxed warning. No REMS and no observation period mentioned; Teva release states "no post-injection monitoring required".
- PDSS: in Warnings 5.2; none in Weltruza premarketing trials, risk unknown; counsel at every injection.
- The label states no maximum dose (531 mg is the highest strength), no renal/hepatic study, no numeric interaction dose.
- No change to `boxed`: the existing lines stay true (Relprevv line is already scoped to Relprevv).

## Also fixed within a patched field
- Relprevv REMS now also enrolls the pharmacy (Relprevv label revised 05/2026); added in lai.product.

## Not done / not verified
- Full section 17 and section 5.2 text were not returned verbatim (summaries with short quotes).
- Weltruza pharmacokinetics (Tmax, half-life) not added to `pk`.
- Storage not added (refrigerate 2 to 8 C; unopened may be at 20 to 25 C once for up to 90 days), no field needs it.
- Phase 3 results not added. The SOLARIS figure of 675 randomised is from the Teva release only.
- Teva investor-relations URL not opened (URL too long for the fetch proxy); tevapharm.com copy used.

## Elsewhere in the entry
- Nothing else found wrong on the points checked; the rest of the entry was not re-verified.
- Other places (guide, lesson, mnemonic) that call olanzapine depot "3-hour observation" should be scoped to Relprevv.
