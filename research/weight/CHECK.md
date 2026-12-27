# Independent check: weight.json ("Weight and metabolic effects")

Builder `--check`: PASSED (7 numbers, 46 group places, 39 lines, 8 questions; answer positions 1,3,2,2; right answer longest once). The page files were not edited.

Format: page | where | class | what is wrong | proposed exact replacement. Order: most important first within each block.

## ERROR

weight | table, row "Glucose or HbA1c", Early | ERROR | "4 wk; 3 mo" says HbA1c can be checked at 4 weeks. INTEGRATE (full text opened) rechecks **fasting glucose** at 4 weeks; HbA1c is a baseline and 3-month test there. | "Glucose 4 wk; 3 mo"

weight | number "Olanzapine trials" | ERROR | Median exposure is wrong. FDA label (cited URL, opened twice): the 22.2% vs 3% figure has a median exposure to the event of **8** weeks. 6 weeks belongs to the mean weight change (2.6 kg). | "US label, adults: 22% on olanzapine against 3% on placebo gained 7% or more (median exposure 8 weeks). With 48 weeks or longer on olanzapine, 64% did."

weight | risk, "Children and adolescents" | ERROR | Olanzapine entry (special.pediatric) and label say **adolescents**, not children. | "**Adolescents** gain more weight and have larger lipid rises than adults (olanzapine)."

weight | emergency, "Severe upper belly pain with vomiting" | ERROR | Narrower than the app's own valproate lesson track ("Abdominal pain, nausea or vomiting: think of pancreatitis") and the Depakote label (abdominal pain, nausea, vomiting and/or anorexia need prompt evaluation). A tired reader would dismiss milder pain or nausea alone. No test and no action on valproate. "Check them" is unclear. See also the pancreatitis lines under GAP. | "**Pancreatitis:** belly pain, nausea, vomiting or loss of appetite on valproate. Get urgent medical review and check **serum lipase**. If confirmed, valproate is normally stopped (label)." and a separate line "Olanzapine can push **triglycerides** above 500 mg/dL, a pancreatitis risk: check them if belly pain." (The label opened gives the 500 figure; the link to pancreatitis is general knowledge that I did not source, so drop "a pancreatitis risk" unless sourced.)

weight | q-07 sources (and guide section sideeffect/weight-why) | ERROR | Bak 2014 does not support "valproate adds". Its full text (PMC 3998960) says augmentation studies were excluded, lithium and valproate among the exclusion terms; the cited abstract page says nothing on co-medication. The guide section attributes the same sentence to this meta-analysis, so it needs the same fix. | q-07 sources: keep the Depakote label, remove Bak. q-07 why: "Valproate often raises weight itself, so adding it can add to the antipsychotic's effect." Also remove Bak from sectionSources if nothing else uses it. For a combination figure use the olanzapine label (Table 13): weight gain 26% on olanzapine plus lithium or valproate against 7% on placebo plus the same (this shows the pair, not valproate's own share).

weight | q-04 whyNot for "Add a second antipsychotic with low weight gain" | ERROR | "leaving two antipsychotics on is not the aim" wrongly dismisses a studied strategy (adjunctive aripiprazole: PMC8504280, small open study, weight fell on clozapine; PMC4310265 also discusses it). The option is therefore arguably partly right. | Replace the option with "Book the next weight check in a year's time" and its whyNot with "Weight can rise fast early; a year is too long to wait." Keep option lengths even.

## OVERSTATED

weight | number "Without weight gain" | OVERSTATED | The review says "substantial weight gain or obesity" may not be a factor, not that weight gain is "absent" (exact wording opened). The second source on the page (PMC10910161, citing Jin 2002) gives 50% of new diabetes or ketoacidosis without weight gain: sources differ. The review's sentence is about diabetes, not ketoacidosis (page is right on that). | "Big weight gain may play no part in up to 25% of new diabetes on antipsychotics (a review of case reports); another review of reports found no weight gain in 50% of new diabetes or ketoacidosis. A steady weight rules nothing out." (add PMC10910161 to sources)

weight | why, "Some antipsychotics also seem to act" | OVERSTATED | "before weight changed" implies weight then changed. Review: without a significant change in body weight. | "Some antipsychotics also seem to affect **insulin and glucose** directly: olanzapine changed metabolism within days in healthy volunteers, without a clear weight change (review)."

weight | why, "Illness, smoking, diet" | OVERSTATED | "The cause is rarely the drug alone" has no source and plays down the drug. | "Illness, smoking, diet, poverty and little activity add to the risk, on top of the drug."

weight | risk, "Younger age, female sex" | OVERSTATED | The review says the link with low or normal BMI is still debated (writer's notes say so; the line does not). | "Younger age and female sex are linked with more gain; a low starting weight may be too (review, still debated)."

weight | group 1 note | OVERSTATED | "Often a small effect" is not in the entries: cyproheptadine is used to gain weight (gain in most studies); alprazolam appetite 33% vs 23%. | "Their entries list weight gain or more appetite. Size and frequency differ."

weight | group 3 label and note | OVERSTATED (safety of reading) | "instead" invites choosing a drug for weight, and "Never a reason on this page to choose one" suggests it is a reason elsewhere. | label "Appetite or weight can fall"; note "A side effect to watch (children's growth, eating disorders, frail older people). Never a reason to choose a drug for weight. SSRIs and SNRIs can cut appetite early; weight may rise later with SSRIs."

weight | group 3 members | OVERSTATED | 26 drugs is too long to use, and several entries state only "decreased appetite" with no rate. Cut by the rule (entry states weight loss, or appetite effect with a rate): remove **viloxazine, solriamfetol, paroxetine, fluvoxamine, reboxetine** (21 left). Recommended further cut: also move **sertraline, venlafaxine, desvenlafaxine, duloxetine** out, since the SSRI guide rates weight low or none across the lesson and warns of later gain; the note above keeps the point. Left (17): methylphenidate, dexmethylphenidate, serdexmethylphenidate, amphetamine, dextroamphetamine, lisdexamfetamine, methamphetamine, atomoxetine, centanafadine, bupropion, topiramate, zonisamide, cannabidiol, donepezil, rivastigmine, galantamine, sodium-oxybate. (naltrexone-er 11% and rasagiline 9% vs 3% weight loss with levodopa would also meet the rule; optional.) | ids as listed

weight | number "Asian cut-offs" | OVERSTATED (attribution) | Figures are correct: confirmed on the World Obesity Federation page, which reproduces the Asia Pacific report (WHO, IASO, IOTF 2000), and in PMC8666483. The WHO document itself was not opened (WHO IRIS record has no figures). "WHO Western Pacific" alone drops the co-authors. The 2004 abstract: action points 23.0, 27.5, 32.5, 37.5, for public health action, with international cut-offs retained. | "Asia-Pacific report (WHO Western Pacific and partners, 2000): BMI 23.0 to 24.9 overweight, 25 or more obese; waist 90 cm or more (men), 80 cm or more (women). WHO 2004 added public health action points at 23.0 and 27.5." Add source: https://www.worldobesity.org/about/about-obesity/obesity-classification/

weight | monitor, "Baseline / INTEGRATE" and sourceing of INTEGRATE | OVERSTATED (minor) | "glucose at 4 weeks" is fasting glucose. The cited PubMed record was not opened by writer or me; the schedule is confirmed in the full text. | "INTEGRATE: weight, waist and blood pressure **weekly for 6 weeks**, fasting glucose at 4 weeks, all tests again at 3 months, then yearly. Same again after a switch." Add source: https://www.med.unc.edu/psych/epi-nc/wp-content/uploads/sites/720/2026/02/INTEGRATE_-international-guidelines-for-the-algorithmic-treatment-of-schizophrenia-2.pdf

## GAP

weight | todo (new line) | GAP (safety) | "Help with smoking" with no warning. Clozapine and olanzapine entries: stopping smoking raises levels substantially (also on admission to a smoke-free ward). | "**Stopping smoking raises clozapine and olanzapine levels:** tell the prescriber before, watch for sedation, and check levels (clozapine, olanzapine)."

weight | number (new) or monitor | GAP | No diabetes or prediabetes cut-offs anywhere on the page. From ADA Standards of Care (PMC12690183, opened). To keep 7 numbers, merge "When weight rises" with "Early warning". | label "Glucose cut-offs": "ADA: diabetes is fasting glucose 126 mg/dL (7.0 mmol/L) or more, or HbA1c 6.5% or more; prediabetes 100 to 125 mg/dL, or 5.7 to 6.4%. Without clear symptoms, confirm with a second result."

weight | emergency, line 3 | GAP (safety) | The action on a high result sits inside a line that starts "Confused on clozapine or olanzapine", so it reads as applying only to them; any antipsychotic can do this (label: class warning). A drowsy or very thirsty patient on risperidone or quetiapine is not named. Ketones can be low in the hyperosmolar state. | "**Confused, drowsy or very thirsty on any antipsychotic, above all clozapine or olanzapine? Check glucose now.**" and new line "**High glucose or ketones: send for emergency medical care now.** Very high glucose is an emergency even without ketones. A senior reviews the drug."

weight | recognise (new line or add to "High glucose") | GAP | (a) Losing weight without trying is a sign of diabetes (NHS type 2 diabetes symptoms page, opened) and could be read as good news on this page. (b) Guide section antipsychotics/metabolic: new thirst, urine, vomiting or drowsiness calls for a glucose check the same day; the recognise and monitor lines give no time. (c) "tiredness, blurred vision, infections" have no listed source. | "**New thirst, much urine, vomiting, drowsiness or unplanned weight loss:** check glucose the same day, sooner if ill." Add source https://www.nhs.uk/conditions/type-2-diabetes/symptoms/

weight | emergency, pancreatitis | GAP | GLP-1 drugs, named on the page, are not covered: semaglutide entry lists acute pancreatitis; Wegovy label (opened): if suspected, discontinue. Lipase: AFP 2022 (opened) says lipase first, more than 3 times the upper limit. | "**Belly pain on a GLP-1 drug:** stop it and get urgent review for pancreatitis (lipase)." Sources: https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/215256s031lbl218316s003lbl.pdf ; https://www.aafp.org/pubs/afp/issues/2022/0700/acute-pancreatitis.html

weight | todo (new line) | GAP | Prevention is missing: the 2025 guideline starts metformin together with olanzapine or clozapine (and with quetiapine, risperidone, paliperidone if a risk factor or age 10 to 25); INTEGRATE also offers it at the start. Guide metabolic and metformin sections say the same. Only a whyNot mentions it. | "**Prevent:** the 2025 guideline starts **metformin with** olanzapine or clozapine; also with quetiapine, risperidone or paliperidone if there is a risk factor or age 10 to 25 (metformin)."

weight | todo, "Metformin" | GAP (safety) | "Check kidney function first" gives no result that stops it. Entry: contraindicated if eGFR below 30 or any metabolic acidosis including ketoacidosis; do not start at 30 to 45; not recommended in liver disease; heavy alcohol raises risk. | "**Metformin** (off-label): check eGFR (do not start at 30 to 45; never below 30), liver and drinking; never in acidosis. Watch stomach upset and B12. Boxed lactic acidosis warning; low-certainty evidence." (as the metformin entry says)

weight | todo, "GLP-1 drugs" | GAP (safety) | Pregnancy and pancreatitis missing (semaglutide entry). | "**GLP-1 drugs** (semaglutide, liraglutide): not with medullary thyroid cancer or MEN 2, or in pregnancy (semaglutide: stop 2 months before). Treat constipation first on clozapine. Trials are few."

weight | group "Used against..." note | GAP (safety) | No pregnancy or psychosis warning although topiramate and phentermine-topiramate are listed (guide weight-others; phentermine-topiramate entry: contraindicated in pregnancy). Orlistat can lower absorption of other medicines including lithium. Olanzapine-samidorphan also appears in the High list above and still causes gain. | "Mostly off-label; weak evidence for orlistat, zonisamide, phentermine-topiramate. Topiramate and phentermine-topiramate harm a fetus; phentermine can cause psychosis. Orlistat can weaken other medicines. Olanzapine-samidorphan still causes gain; never with opioids."

weight | monitor, "Clozapine ... Children" | GAP | Table is "Later: Yearly" but NICE CG155 (opened) monitors children and young people on antipsychotics **every 6 months** after 12 weeks. | "**Children and young people** (NICE): weight weekly for 6 weeks; weight, glucose and lipids at 12 weeks, then every 6 months. Plot weight on growth charts (aripiprazole)." Move clozapine to its own line. Add source https://www.nice.org.uk/guidance/cg155/chapter/Supplementary-information-on-baseline-investigations-and-monitoring

weight | table caption | GAP | "Yearly" for weight reads against the olanzapine entry (every 3 months) and "sooner if rising". | "What to check and when (antipsychotics, adults, INTEGRATE 2025). Sooner if rising; olanzapine weight more often."

weight | group "Glucose or lipids" note | GAP | Readers may think first-generation drugs need no checks (haloperidol and fluphenazine entries ask for the metabolic panel). Ziprasidone: **acceptable** as a member; its US label (2025, opened) carries the hyperglycaemia, diabetes, ketoacidosis and dyslipidaemia warning although the app entry lists only the tests (entry worth fixing later). | "Check every antipsychotic. US labels give the glucose warning for second-generation antipsychotics as a class (olanzapine, ziprasidone labels); entries differ in wording." Add ziprasidone label to sectionSources: https://www.accessdata.fda.gov/drugsatfda_docs/label/2025/020825s065%2C020919s053lbl.pdf

weight | number "Time to act" | GAP | INTEGRATE also acts at BMI over 30, or over 27 with a metabolic syndrome component, and 2.5 lower for South Asian, Chinese, other Asian and several other backgrounds (full text). This matters in the Philippines. Also say what the guideline's 3% triggers. | "INTEGRATE 2025: act at 5% or more gain in 3 months, or BMI over 30 (over 27 with a metabolic problem; 2.5 lower for Asian people). The 2025 metformin guideline: start it above 3% gain in the first year."

weight | monitor, "Valproate / Lithium / Mirtazapine" | GAP | The NHS lithium schedule has no source on the page (sectionSources holds the US lithium label and NICE). NICE CG185 (opened) says every 6 months for lithium. "Mirtazapine: weigh before starting" stops at baseline. | "... **Lithium** (NHS): every 3 to 6 months once stable (NICE: 6 months). **Mirtazapine:** weigh before and after starting." Add source https://www.sps.nhs.uk/monitorings/lithium-monitoring/ (from the lithium entry; I did not open it, the lesson track states the same).

weight | q-08 why | GAP | Teaching bupropion as the weight-lowering choice needs its bar. Entry: contraindicated in seizure disorder, bulimia and anorexia. | "Bupropion: weight loss was more common than on placebo. This is not a reason on its own to choose it; it is contraindicated in seizure disorder, bulimia and anorexia."

## STYLE

weight | number "Metabolic syndrome" (46 words) | STYLE | Too long. Content verified exactly (PMC2965027 table). | "Any 3 of 5 (2009): large waist (population cut-off); triglycerides 150 or more; HDL under 40 (men), 50 (women); pressure 130/85 or more (either); fasting glucose 100 or more. Units mg/dL. Treatment for these counts."

weight | why, "Lithium and valproate" | STYLE | "this page does not rest on one mechanism" is writer's talk. | delete the line (section keeps 5).

weight | q-03 options | STYLE | Only the right option is immediate ("at once" against "next morning", "next clinic appointment"). | "A fasting lipid profile today" / "Capillary glucose and ketones" / "A repeat weight and waist today" / "An HbA1c sent to the laboratory"

weight | q-06 options | STYLE | Right answer is circular: repeats "switch ... weighed" from the stem. | "Stopping clozapine risks a return of the psychosis"

## Flagged points, judgement

1. Review PMC8546772 reopened (first 100,000 of 147,451 characters). Time course (first months; 1 to 4 years) and ">5% in the first month is the best predictor": correct. 25% figure: overstated (above); it is about diabetes, and the review says nothing on ketoacidosis in the part read. H1/5-HT2C: fair, and labelled a model; keep.
2. Asian cut-offs: figures correct; attribution needs the partners and a second source (above). WHO primary not opened.
3. Table against INTEGRATE full text: Before, all 5 rows right. Early: weight, waist, pressure weekly to 6 weeks and 3 months right; glucose wrong for HbA1c (above); lipids 3 months right. Later yearly right. Agrees with the guide section antipsychotics/metabolic. Against the lesson track: no contradiction for weight, glucose, lipids at 12 weeks and yearly, except olanzapine's 3-monthly weight (caption fix). ADA/APA 2004 full text not opened; only a Psychiatric News summary (switch if gain over 5%).
4. Ziprasidone: keep (label verified).
5. Group 3: cut to 17 (above).
6. Pancreatitis: name serum lipase (above).

Entry checks of all group members: groups 1, 2 and 4 are supported (ziprasidone on label rather than entry wording). Group 3 members all say at least decreased appetite or weight loss. No clearly missing app drug in group 1. NICE CG178 weight schedule in the monitor line confirmed through PMC5623876 (which tabulates CG178). NICE CG185 valproate schedule confirmed. Metformin guideline 3%, start rules and low certainty confirmed (PMC12414565). No doses, em dashes or textbook names. No question repeats existing-questions.txt. q-01, q-02, q-05 keyed answers are right and the only right ones.

## Items with no problem (weight page)
- Lead: fine.
- Numbers: "When weight rises", "Early warning" fine (2 of 7).
- Groups: membership fine in groups 1, 2, 4; wording findings above.
- Table: 14 of 15 cells fine.
- Lines: about 22 of 39 unchanged.
- Questions: q-01, q-02, q-05 fine (q-03, q-04, q-06, q-07, q-08 have findings).

## Sources opened
- INTEGRATE full text (med.unc.edu PDF)
- PMC8546772 (part); PMC10910161 (first 100,000 characters); PMC2965027/table/T1; PMC8666483; PMC12414565 (part)
- Olanzapine FDA label 2026 (part); ziprasidone FDA label 2025; Wegovy FDA label 2026; Depakote Sprinkle FDA label 019680s060 (same warning as the tablets)
- NICE CG185; NICE CG155 monitoring table; PMC5623876/table/T1 (NICE CG178 schedule)
- PMC12690183 (ADA diagnosis criteria); NHS type 2 diabetes symptoms; AFP 2022 acute pancreatitis; PMC4653980
- World Obesity Federation classification page; research.vu.nl WHO 2004 abstract; WHO IRIS record 206936 (no figures); PMC5579065/table/Tab2
- Bak 2014 abstract page and full text (PMC 3998960); network meta-analysis PMC6280187; PMC6984669; PMC5291556; PMC8504280; PMC4310265; Psychiatric News consensus summary

## Sources not opened
- ADA/APA 2004 consensus full text: psychiatrist.com paywall; UNT archive copy empty; care.diabetesjournals.org and Wiley returned client errors.
- PubMed 14747245 returned a reCAPTCHA page (left alone). INTEGRATE PubMed record (40179920) not opened.
- WHO 2000 Asia-Pacific report itself; NICE CG178 guideline page; Carolan figure 1; NHS SPS lithium page; Larsen 2017, CAMP, CNS Drugs 2025 switching; Clozaril, Depakote tablet, Remeron, metformin, orlistat, Abilify, lithium, bupropion labels (checked through the app entries only).
