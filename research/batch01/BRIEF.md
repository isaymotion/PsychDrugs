# Task: extract prescribing-label facts for a psychiatric drug reviewer (fact sheet only, not prose)

For each drug assigned to you, read the official label(s) with WebFetch/WebSearch (the shell cannot reach the web).
US drugs: DailyMed (search "DailyMed <brand>" then fetch the dailymed.nlm.nih.gov drugInfo.cfm?setid=... page; for long labels fetch again with offset to reach sections 2, 5, 8, 12). Non-US drugs: UK SmPC on medicines.org.uk (EMC). Optionally check the Philippine FDA verification portal (verification.fda.gov.ph) or Philippine National Formulary for brands registered in the Philippines; if you cannot confirm, write "PH brands: not confirmed".

Write ONE markdown file per drug at /home/claude/facts/<drugid>.md with these headings, as terse bullet facts with exact numbers, each bullet tagged with the label section it came from, e.g. "(Consta §2.1)":
- Sources: every page used: product name, exact URL, label revision date shown on the page
- Brands (US / UK / PH confirmed)
- Approved indications (exact scope, ages)
- Boxed warnings (gist)
- Dosage forms and strengths (oral, IM short-acting, every LAI)
- Oral dosing: start, titration, usual range, max; per indication if different (adult; pediatric where approved)
- LAI (each product separately): initiation/loading schedule, injection site and needle notes, maintenance dose/interval, conversion from oral, oral overlap/supplementation, missed-dose rules (complete), switching rules, post-injection observation requirements
- Special populations: pregnancy, lactation, renal, hepatic, elderly, pediatric, CYP2D6 poor metabolizers
- Common adverse reactions (with % threshold the label uses) and serious warnings (§5 headings)
- Monitoring the label requires or recommends
- Interactions: CYP and dose adjustments (exact numbers)
- PK: half-life (oral and each LAI), Tmax, metabolism route
- Anything notable approved/changed 2023-2026 (new products, REMS changes, label updates) with source

Do not use or cite any textbook. Do not write prose for end users. Be complete on numbers; accuracy matters more than brevity. If a page fails to load, try another route (search result, other setid, FDA accessdata label PDF via WebFetch) and say what you could not verify. Reply at the end with just the file paths written and any gaps.
