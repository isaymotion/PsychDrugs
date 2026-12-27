# Writer B: not done, limits, and other things seen

## Not patched
- pramipexole, ropinirole (AASM date): no patch. The entries say "AASM guideline summary, November 2024", and that summary page is dated 13 Nov 2024 (correct). AASM's own news page (13 Nov 2024) says the guideline was posted online as an accepted paper on 26 September (year implied 2024) and was scheduled for the 1 January 2025 issue of J Clin Sleep Med. Nothing opened supports "published online December 2024".
  - https://aasm.org/new-guideline-provides-treatment-recommendations-for-restless-legs-syndrome/
  - https://aasm.org/summary-of-new-clinical-practice-guideline-for-rls-and-plmd/
- profile levels: none changed.

## Limits of what was opened
- Pages were read through WebFetch (a model's reading, some stored copies), not the raw text.
- valbenazine: "do not combine" is borrowed from the sister labels; the Ingrezza label (04/2026 and 2/2025) is silent. The 20-day reserpine gap is the sisters' rule, not valbenazine's.
- cyproheptadine clozapine line: only the abstract-level text of the 2023 meta-analysis; no per-drug trial or patient count, no drug-specific confidence rating (the low-confidence caveat is general). The reviewer may prefer to drop this optional item, since FDA advises against the combination.
- bromocriptine relapse: the sources say continue and taper "to minimise relapse" / "avoid recurrence"; this is review advice, not trial proof.
- propranolol: "fragile" rests on the meta-analysis statement that sensitivity analyses did not confirm propranolol (and cyproheptadine).
- https://www.ncbi.nlm.nih.gov/books/NBK482282/ returned a reCAPTCHA page; not opened, not used.

## Other things that look wrong or thin (not patched)
- cyproheptadine interactions: if wanted, move the "**Contraindicated:**" item to sit beside or above the MAOI item (the tool only replaces or appends; this patch replaces in place).
- cyproheptadine "Akathisia: ... not currently recommended by a network meta-analysis" and the 16 mg trial dose: not rechecked.
- cyproheptadine dose.notes: gives serotonin syndrome doses (emergency treatment doses), which this round's rule forbids in NEW text. Existing text left as is; reviewer to decide.
- bromocriptine dose.notes: existing NMS dose line (start and 40 to 45 mg maximum) left as is, none added.
