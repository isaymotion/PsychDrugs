# Task: extract prescribing-label facts for a psychiatric drug reviewer (fact sheet only, not prose)

(Batches 02–08. Same as research/batch01/BRIEF.md, generalised to every drug class.)

For each drug assigned to you, read the official label(s) with WebFetch/WebSearch (the shell cannot reach the web).
- US drugs: DailyMed. WebSearch "DailyMed <brand or generic>" then WebFetch the dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=... page. Long labels truncate: fetch again with an offset, or fetch the FDA label PDF on accessdata.fda.gov, to reach sections 2, 5, 8, 12. Prefer the innovator brand label; add a generic label only if the brand is discontinued.
- Non-US drugs (or where told): UK SmPC on medicines.org.uk (EMC), e.g. https://www.medicines.org.uk/emc/product/<n>/smpc.
- Philippine brands: only if confirmed on the PH FDA verification portal (verification.fda.gov.ph) or Philippine National Formulary; otherwise write "PH brands: not confirmed". Do not spend more than one or two fetches on this.
- Off-label psychiatric uses: list only the main ones, and give each a source URL from a guideline or authoritative page (NICE, APA, CANMAT, WFSBP, BAP, AHFS/Medscape-style monograph, peer-reviewed review on PubMed/PMC). If you cannot find a source, say so; do not list it as sourced.

Write ONE markdown file per drug at /home/claude/facts/<drugid>.md with these headings, as terse bullet facts with exact numbers, each bullet tagged with the label section it came from, e.g. "(§2.1)":
- Sources: every page used: product name, exact URL, label revision date shown on the page
- Brands (US / UK / PH confirmed)
- Approved indications (exact scope, ages), per product/formulation if they differ
- Boxed warnings (gist)
- Dosage forms and strengths (every formulation: oral, ER, ODT, liquid, IM/IV, patch, nasal, long-acting injection)
- Dosing: start, titration, usual range, max; per indication if different (adult; pediatric where approved); taper/discontinuation instructions; therapeutic levels if the label gives them
- Long-acting injection or depot (only if one exists, each product separately): initiation, maintenance, conversion from oral, oral overlap, missed-dose rules, observation requirements
- Special populations: pregnancy, lactation, renal (exact thresholds and doses), hepatic (exact), elderly, pediatric, pharmacogenomic (CYP2D6/2C19/HLA-B*1502 etc.)
- Common adverse reactions (with the % threshold the label uses) and serious warnings (§5 headings)
- Monitoring the label requires or recommends (labs, levels, ECG, BP, REMS)
- Interactions: CYP and dose adjustments (exact numbers); contraindicated combinations (MAOIs, etc.)
- PK: half-life (and active metabolites), Tmax, metabolism route, protein binding if notable
- Anything notable approved/changed 2023–2026 (new products/formulations, REMS changes, boxed-warning changes, shortages, withdrawals) with source URL
- Off-label psychiatric uses with sources (see above)

Do not use or cite any textbook (Kaplan & Sadock, Stahl, etc.). Do not write prose for end users. Be complete on numbers; accuracy matters more than brevity. If a page fails to load, try another route (search result, other setid, FDA accessdata label PDF) and say what you could not verify. Mark anything uncertain [UNVERIFIED]. Reply at the end with just the file paths written and any gaps.
