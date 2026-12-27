# Writer B: notes for the reviewer

## Process note
- One WebFetch call used a hand-built address (dailymed drugInfo.cfm?setid=e16c26ad-unused, a placeholder typed by mistake). This broke the fetch rule. It returned nothing, nothing rests on it, and it was not retried.
- All page readings are WebFetch model readings; several were from stored copies. Please re-check the key figures.

## (h) Lecanemab ARIA-H
- US label (7/2026) section 5.1: 17% (152/898) vs 9% (80/897), all ARIA-H. Section 6.1 table: 14% vs 8%, with NO footnote saying what it counts.
- The trial's microhaemorrhage-only figure is 14.0% vs 7.6% (PMC12047478 table). So "microhaemorrhage only" is an inference from matching numbers; the patch says "matches". The "excludes ARIA-E events" explanation is not supported.
- The PMC source label is descriptive; I did not get the article title.
- US MRI wording is still "1 month (before 3rd IV or 5th SC dose), 2, 3 and 6 months". The entry is correct.

## (i) Not done / to know
- ARIA grading and management (four items each) sit in `interactions` for both drugs. They belong under monitoring or a management field. NOT moved (tool cannot).
- The new "Contraindicated (EU)" items are appended at the end; consider moving next to the other contraindication.
- Thrombolytics: US says consider whether symptoms are ARIA-E before thrombolysis, and use extra caution. EU says avoid except for immediately life-threatening indications with no alternative (in the EU note). The entry's lecanemab line "exclude ARIA first" is stricter than the US wording; left as is. Reviewer may wish to check that "exclude ARIA" cannot be read as "safe once ARIA excluded".
- EMA SmPC PDFs give no revision date. Lecanemab EU SmPC is IV only; the entry describes SC dosing (US only). The EU note says so.
- EU lecanemab reassessment every 6 months and donanemab other details are not all included.

## (j) Donanemab
- US label: infusion reactions 9% vs 0.5% (Study 1, original titration); 16% (Study 2, recommended titration, no placebo). ARIA-E 24% vs 2% (Study 1); 16.2% vs 24.9% at 52 weeks in Study 2. All confirmed.
- The 2025 note (14% vs 24% at 24 weeks) is not in the label text I read, but matches the Lilly release (lilly.gcs-web.com/node/52581). No change.
- The label reading gave ARIA-H 31% vs 13% overall (Study 1) and 25% on the recommended titration; the entry gives only the subtypes (25% microhaemorrhage, 15% siderosis, original titration). Consider adding the overall figure. The ApoE4 line is original titration; with the recommended one, homozygote ARIA-E was 24% vs 57% (small groups).

## (l)
- Belsomra label gives no minute figures and does not change the indication or add Alzheimer warnings. Figures (73 vs 45 min, difference 28, 95% CI 11 to 45) are from the published trial (Herring 2020).
- Lemborexant: the paper did not rank outcomes as primary after an amendment, so "primary outcomes mostly not met" cannot be said. Patch worded accordingly. The Dayvigo label was not re-opened.

## (m1) Clozapine
- No regulator dose rule found. de Leon suggests halving the dose with fever or raised CRP; not added (not a regulator). MHRA only says check a level.
- US Clozaril label not re-opened for infection wording. de Leon World Psychiatry 2020 did not open (Wiley error). Pneumonia figures from VigiBase are not put in the entry.

## (m2) Lithium
- Two new items instead of one, to keep each near 60 words. EXTRIP page read covered the first part of the article only.
- "Or longer" after 12 hours of rebound checks is my cautious addition (sustained-release, rebound peaks 6 to 12 hours); reviewer to decide.

## (m3, m4)
- Modafinil paediatric figures from a generic US modafinil label (rev 1/2023) plus the Provigil 2018 PDF; the Provigil 12/2022 DailyMed page was not returned by search.
- Ritalin: label 2/2025 gives no separate narcolepsy dose and no taper schedule. The label's "Adults" heading does not name narcolepsy explicitly.
- Ritalin LA now has a 9/2025 label, so the 2025 note and the 2021 source were also replaced. Ritalin LA dose (20 mg, +10 weekly, max 60) still agrees.

## Other things that look wrong or unsafe
- Clozapine `effects.common` "Benign fever in the first 3 weeks": calling fever "benign" is risky (neutropenia, myocarditis, infection). Suggest "fever in the first 3 weeks, often benign: always check ANC and for myocarditis".
- Clozapine `boxed`/monitoring do not mention aspiration or sialorrhoea management; not reviewed further.
- Lithium `effects.serious` item 1 "haemodialysis is preferred for severe toxicity" is fine but the old item is very long.
- Lecanemab `monitoring` "ApoE4 status and amyloid confirmation" is fine. Lecanemab/donanemab `special.pregnancy` "No data" is thin.
- Methylphenidate 2023 note's source is a text string, not a URL.
- Suvorexant `boxed` is empty; correct as far as known.
