# Batch 22 rules: the 12 supplements (APPROVED by Isay 2026-12-26: all rules, and yes to the 3 questions in section 8)
Read BRIEF-v2.md, ENTRY-BRIEF.md and BATCH-18 to 21-NOTES.md first; this file wins if they differ.
Drugs: hydroxytryptophan, ginkgo, ginseng, huperzine-a, kava, kratom, l-methylfolate, n-acetylcysteine, omega-3, s-adenosylmethionine, st-johns-wort, valerian. All in class `supplement`; keep id, name, cls, group from the seed. Seed wording is book-derived: never reuse it, and treat its facts as unverified.

## 1. Sources, in this order
1. Regulator: FDA (warnings, import alerts, constituent updates), Federal Register/DEA, EMA HMPC monograph (herbs), PH FDA and DDB. DailyMed only where a real drug label exists: acetylcysteine (paracetamol/acetaminophen overdose) and prescription omega-3 (triglycerides). Those labels support those uses only, not the psychiatric ones.
2. NIH: ODS health professional fact sheets, NCCIH, LiverTox (liver), LactMed (lactation).
3. Guidelines: WFSBP/CANMAT nutraceutical taskforce 2022, CANMAT depression update 2023, ISNPR 2019 (omega-3), AASM 2017 (valerian), NICE, APA, VA/DoD.
4. Cochrane or other systematic reviews, then the pivotal RCT.
Never: seller, clinic, law-firm or wiki pages, or a textbook. They may lead to a primary document, which is what gets cited.
Each entry needs at least one item from group 1 or 2 and one from group 3 or 4. If nothing in group 3 or 4 covers it, the entry says "no guideline recommendation found".

## 2. Status line
- `indications.approved`: ["None (dietary supplement, not FDA-approved)"]. L-methylfolate: "None (medical food)". NAC and omega-3: the labelled use, naming the prescription product, then "supplement forms: none".
- First line of the summary says it is a supplement and what the evidence supports.
- One product-quality line per entry: content varies between products; name the extract studied.
- `brands.ph`: only with a PH FDA verification page; else []. Never imply PH registration from an online shop listing. PNF: check the 2022 EML.

## 3. Evidence and filter keys
- State the evidence in words (supported / weak / not supported) with the guideline and year. No star ratings.
- Keep an `ind` key only with a positive guideline grade, or a positive meta-analysis or RCT not contradicted by a better one. Negative evidence stays in the text without a key.
- WFSBP/CANMAT 2022 grades read from the abstract (confirm in the full paper): St John's wort +++ and adjunctive omega-3 +++ in unipolar depression; omega-3 alone +/-, bipolar depression +; methylfolate + (depression), ++ (negative symptoms of schizophrenia); SAMe adjunctive +, alone +/-; NAC + (OCD-related), ++ (negative symptoms), +/- (unipolar, bipolar); ginkgo + (adjunct, negative symptoms), +/- (ADHD); kava - (GAD). Ginseng and valerian are not named in the abstract.
- Seed conflict: the NAC seed says "not effective for schizophrenia". Resolve it from the full guideline and trials.

## 4. Dose
- Heading words "Studied dose", with the extract or salt and the trial or guideline. No "start" or "titration" unless a trial used one. `max` only if a source states a limit; otherwise "not established".
- Give mg of the active part where it matters (EPA, not fish oil; elemental or salt form of SAMe; hyperforin content of St John's wort).
- Kratom: NO dose of any kind. Kava: no recommended dose; the studied range only inside a warning, with the liver line beside it.
- NAC: psychiatric doses kept clearly apart from the overdose antidote regimen, which is stated only as "see the label / poison centre".
- Overdose: signs and management only, never toxic amounts.

## 5. Safety lines every entry must cover (or say "no adequate data")
Serotonin syndrome; mania or switch; bleeding and surgery; liver (LiverTox score, quoted as a letter); seizures; sedation and driving; CYP/P-gp interactions; pregnancy; lactation; children. "Avoid in pregnancy" needs its own source per drug.
- `boxed` stays [] for supplements (it means an FDA boxed warning). A serious hazard goes first in `effects.serious` and in the summary.
- Psychiatric interactions that must be looked for: SSRIs/SNRIs/MAOIs, lithium, clozapine, carbamazepine, warfarin, oral contraceptives, HIV and transplant drugs, benzodiazepines, opioids, cholinesterase inhibitors.
- `profile`: liver level from LiverTox (A or B = H, C = M, D = L, E = N); the other keys are judgement calls, listed for Isay.

## 6. Legal-status and safety lines (dated; recheck on drafting day)
- Kratom, US: FDA says not lawfully marketed as a drug, supplement or food additive. DEA temporary order (91 FR 80567, 9 Dec 2026, to 9 Dec 2028): 7-hydroxymitragynine and mitragynine pseudoindoxyl are Schedule I above 1 mg/g or 1 mg/mL, or when the mitragynine ratio is under 100. Leaf and mitragynine are not federally scheduled; state laws differ. https://www.govinfo.gov/content/pkg/FR-2026-12-09/pdf/2026-24914.pdf  (The seed's "FDA recommended scheduling" is out of date.)
- Kratom, Philippines: not on the DDB list as of 6 July 2025 (https://ddb.gov.ph/wp-content/uploads/2025/08/Updated-Lists-of-controlled-substances-as-of-July-2025.pdf). Web pages conflict. Word it "not found on the DDB list of 6 July 2025; not a statement that it is legal; check DDB and PH FDA". Later Board Regulations still to be checked at ddb.gov.ph.
- Kratom safety: opioid-type dependence and withdrawal, seizures, liver injury (LiverTox B), danger with opioids and sedatives. `ind`: drop `fatigue`, leave []. Say "not recommended". Include managing withdrawal only if sourced.
- Kava: FDA liver advisory 2002; FDA 2020 memo found no basis for GRAS use in conventional foods; supplements still sold in the US. LiverTox A. Taskforce graded it negative for GAD, so drop `anx` unless a better source outweighs it. PH status: check PH FDA.
- NAC, US: FDA proposed on 16-17 Nov 2026 to allow it as a dietary supplement (docket FDA-2025-N-2699); not final, enforcement discretion continues.
- St John's wort: the interaction line comes first in the entry.

## 7. Workflow
Three Sonnet writers, 4 drugs each: (A) st-johns-wort, kava, kratom, valerian; (B) hydroxytryptophan, s-adenosylmethionine, l-methylfolate, n-acetylcysteine; (C) omega-3, ginkgo, ginseng, huperzine-a. Claude reviews; two checkers compare every entry with its cited pages, not labels. Claude personally checks kratom, kava and the St John's wort interactions. Then merge as drafts (0.5.8) for Isay's review.

## 8. Isay decided (yes to all three, 2026-12-26)
1. Kratom: no dose, no use filter, stays in the app as a safety entry (proposed: yes).
2. Kava: studied range shown only inside the liver warning (proposed: yes; the alternative is no dose at all).
3. NAC and methylfolate: add a class filter "Negative symptoms (schizophrenia)" if the full guideline confirms ++ (proposed: yes).

## 9. Working notes for writers and checkers
- Paths under /home/claude: fact sheets `facts/<id>.md`, entries `b22/<id>.js`, checker reports `checks/<id>.md`. The app folder PsychDrugs/ is read-only for agents.
- The filter key `neg` ("Negative symptoms (schizophrenia)") now exists in class `supplement`; use it only as section 3 allows.
- `dose.range` is shown under the heading "Studied dose" for this class, so do not repeat those words in the text. `start`, `titration` and `max` as "" hide the row (kratom: all four "", with one line in dose.notes saying no dose is given and why).
- WebFetch only URLs that your own WebSearch returned, that a fetched page links to, or that this file gives. Never edit or build a URL; if refused or redirected, move on. Save each drug as soon as it is done.
- No meta text in entries ("not captured", "could not verify", "UNVERIFIED", "taskforce abstract"). Put gaps in the fact sheet and the final reply.
- Text is for residents and nurses: short clauses, no marketing words, no textbook names, never quote more than a few words of a source.
