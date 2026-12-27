# Check of /tmp/fix28/ALL.json (52 patches)

## Findings

#0 modafinil | special.pregnancy | ERROR | "heart defects about 5% against 1% (9 of 61 live births affected)" reads as 9 heart defects in 61. MHRA 2020 PDF: 9 of 61 had ANY major anomaly (14.75%), only 3 had cardiac anomalies (4.92%). The US label growth restriction/miscarriage reports are also not carried. Test attribution is honest: the 2020 article asks for no test itself, it points to the March 2019 update, which does. | "**Do not use (UK, MHRA 2020).** Interim US registry: major malformations about **15%** (9 of 61 live births; general population 3%), including heart defects about 5% (3 of 61; general 1%). **Pregnancy test before starting**; effective contraception until **2 months** after stopping (UK). US label: use only if benefit justifies risk; growth restriction and miscarriage reported. Registry: 1-866-404-4106. If pregnant, review urgently."
#2 modafinil | interactions | ERROR | Self-contradiction: "add or switch to a non-hormonal method" and then suggests two hormonal methods (levonorgestrel IUS, depot progestogen). About 90 words. Method list and emergency advice ARE on the MHRA 2020 modafinil page (PDF opened), so keep them; MHRA prefers copper IUD, double-dose levonorgestrel only if it is unsuitable. | "**Hormonal contraceptives may fail** and modafinil may harm the fetus: **pregnancy test before starting**; contraception until **2 months** after stopping (UK; US label 1 month). Suitable: copper IUD, levonorgestrel IUS, depot progestogen injection. **Not reliable:** combined pill, patch, ring, progestogen-only pill or implant. Emergency: copper IUD (if unsuitable, double-dose levonorgestrel), not ulipristal."
#10 armodafinil | interactions | ERROR | Self-contradiction: "add or switch to a non-hormonal method" and then suggests two hormonal methods (levonorgestrel IUS, depot progestogen). About 90 words. Method list and emergency advice ARE on the MHRA 2020 modafinil page (PDF opened), so keep them; MHRA prefers copper IUD, double-dose levonorgestrel only if it is unsuitable. | "**Hormonal contraceptives may fail** and armodafinil may harm the fetus: **pregnancy test before starting**; contraception until **2 months** after stopping (UK modafinil advice; US label 1 month). Suitable: copper IUD, levonorgestrel IUS, depot progestogen injection. **Not reliable:** combined pill, patch, ring, progestogen-only pill or implant. Emergency: copper IUD (if unsuitable, double-dose levonorgestrel), not ulipristal."
#4 modafinil | effects.serious | WEAK | Symptoms confirmed in Provigil 5.5 (mania, delusions, hallucinations, suicidal ideation, aggression postmarketing, some hospitalised, not all with psychiatric history; depression is from adult trials). Label action is "consider discontinuing"; "assess suicide risk at once" is the writer's own advice and reads as label text; depression is folded into the postmarketing "admission" list. | "**Psychiatric symptoms**: mania, delusions, hallucinations, aggression, suicidal thoughts (some admitted; not only with a psychiatric history); depression in trials. **Consider stopping**, and check suicide risk"
#8 armodafinil | special.pregnancy | WEAK | Figures and "registry covers armodafinil" confirmed on the MHRA PDF, but the heart-defect signal is missing and the text is about 90 words. | "**Do not use.** MHRA 2020 names modafinil; its registry covers armodafinil too. Interim, both drugs together: major malformations about **15%** (general 3%), heart defects about 5% (1%). **Pregnancy test before starting**; contraception until **2 months** after stopping (UK). US label: human data insufficient; growth restriction, miscarriage reported. Registry: 1-866-404-4106. If pregnant, review urgently."
#9 armodafinil | special.lactation | STYLE | "do not use ... so apply the same caution" softens a "do not use" into "caution". | "No human data. The UK modafinil label says **do not use while breastfeeding** (it enters milk in animals); treat armodafinil (its R-enantiomer) the same way."
#17 methylphenidate | forms | STYLE | String append puts "(Schedule II ...)" straight after "QuilliChew ER chewable tablets 20, 30, 40 mg", so it reads as QuilliChew only (Concerta 9.1 confirms II). | "(all forms are Schedule II controlled drugs in the US)"
#21 viloxazine | sources | WEAK | #21 and #50 append the SAME DailyMed URL to viloxazine sources under two labels (apply_patches only skips identical objects), so the source would be listed twice. | Drop #21; keep #50.
#28 methylphenidate | monitoring | STYLE | Writer says "place this item first", but apply_patches appends at the end, so "Before starting" lands after on-treatment checks. Content confirmed (Concerta 2.1 and boxed warning, Ritalin 2.1). | Replace op instead: old "Blood pressure and pulse at baseline and during treatment", new = the #28 text + "; blood pressure and pulse"; then append "Blood pressure and pulse during treatment".
#30 methylphenidate | dose.notes | WEAK | Label-accurate (Table 2 footnote 12 to 65) but still self-contradicting at age 12: "72 mg only for ages 12 to 65; children 6 to 12 have a 54 mg daily maximum", and #29 now says 72 mg from 13. | End of the string: "20 mg to 72 mg (the table allows 72 mg from age 12, but ages 6 to 12 are capped at 54 mg: use 72 mg from 13)."
#31 methylphenidate | special.pediatric | STYLE | About 85 words. Design, ages, 14 and 36 months, 2 cm, 2.7 kg, no rebound confirmed on Ritalin 5.7 (FDALabel); Concerta 5.7 names no comparator. | "Not recommended under 6 (higher exposure, weight loss). **Growth suppression:** methylphenidate 7 days a week from ages 7 to 10 slowed growth, about **2 cm** less height and **2.7 kg** less weight gain over 3 years than with no medication; no rebound seen. **Monitor height and weight**; interrupt if growth lags."
#33 methylphenidate | sources | STYLE | Entry already lists the Ritalin label (DailyMed, same set id d6fb2750, revised 2/2025); this adds the same label twice. | Drop #33.
#40 dextroamphetamine | effects.serious | STYLE | "(patch label)" reads as meta text (Xelstrym 6.1 anger, 6.2 aggression and anger confirmed). | "Psychotic or manic symptoms; **aggression** and anger also reported with the patch"
#47 atomoxetine | effects.serious | WEAK | Figures confirmed (Strattera 5.1, 2026). "all cases at ages 6 to 12, in the first month" can be read as: teenagers and later months are safe. | "**Suicidal ideation** in children and adolescents (boxed warning): 0.4% (5 of 1,357) vs 0 of 851 on placebo in short trials; one attempt, no suicides. Trial cases were aged 6 to 12, in month one, but the warning covers adolescents too. **Monitor closely** for suicidal thoughts and behaviour change"
#49 viloxazine | mechanism | ERROR | False premise: the current label DOES call viloxazine "a selective norepinephrine reuptake inhibitor" (section 11, Supernus PI 1/2025 and DailyMed). 12.1 "unclear ... thought to" and 12.2 5-HT2C partial agonist are confirmed. | "**Selective norepinephrine reuptake inhibitor**; not a CNS stimulant. How it works in ADHD is unclear; it is thought to act through that reuptake block. It is also a partial agonist at serotonin 5-HT2C receptors."

Proposed texts are full replacements for the patch `new` unless the cell says otherwise.

## Patches with no problem

1, 3, 5, 6, 7, 11, 12, 13, 14, 15, 16, 18, 19, 20, 22, 23, 24, 25, 26, 27, 29, 32, 34, 35, 36, 37, 38, 39, 41, 42, 43, 44, 45, 46, 48, 50, 51

Notes on specific points (no change needed):
- #0/#8 pregnancy test: the MHRA 2020 article sets no test itself; it refers to the March 2019 update, which asks for a test before prescribing a teratogenic medicine. The attribution "(MHRA advice for teratogenic medicines)" is accurate. "Review urgently" is app advice, not MHRA wording.
- Schedules confirmed: modafinil IV (label 9.1, 21 CFR 1308.14), armodafinil IV, methylphenidate II, mazindol IV (21 CFR 1308.14(f)), centanafadine III (DEA INTERIM final rule, Federal Register 30 Oct 2026, effective that day; comments to 30 Nov; not yet a final rule), viloxazine "DEA Schedule: None", Kapvay and Intuniv 9.1 not controlled, Onyda XR "DEA Schedule: None". The FDA approval-label PDF (218145s000) still says schedule to be determined; the Otsuka 10/2026 PI says III.
- Centanafadine: "central nervous system stimulant" (highlights, 11, 12.1), boxed warning (suicidality in children; abuse) and BP/HR figures all confirmed. No pulse figures for children; adult HR rise 20 bpm or more 15% / 12% vs 11%; systolic 20 mmHg or more 9% / 12% vs 7%.
- Modafinil/Nuvigil labels: 1 month after stopping confirmed. UK SmPC (Milpharm, 2/2024): not in pregnancy, not in breastfeeding, contraception 2 months, no pregnancy-test wording.
- #29: Concerta Table 1 confirms 54 mg (6 to 12), 72 mg (13 to 17, not above 2 mg/kg/day) and 72 mg adults 18 to 65.
- #32: Concerta 6.1 lists aggression and anger under 2% (ages 6 to 65).
- Amphetamine mechanisms (#35, #38, #41, #44): reuptake/release confirmed in 12.2 of Adderall XR, IR generic ("thought to"), Vyvanse, generic methamphetamine and Xelstrym 12.2. Xelstrym is a dextroamphetamine product, so #38 is not borrowing from another drug; the class wording "Amphetamines ..." is honest. Older Zenzedi, Dexedrine and Desoxyn texts say the mechanism is not established.
- Cardiac line (#36, #39, #45): wording is identical to lisdexamfetamine `interactions`, and dexmethylphenidate also keeps its avoid line in `interactions`. So field and wording match the house pattern; keep. (Centanafadine puts it in effects.serious; methylphenidate and serdexmethylphenidate have none: extras below.)
- Aggression (#37, #40, #43, #46): supported with the right hedges. Desoxyn warning (monitor; no systematic evidence) confirmed.
- Dexmethylphenidate / serdexmethylphenidate aggression: Focalin tablets (FDALabel), Focalin XR 9/2025 (drugs.com) and Azstarys show it only in 9.2 in the parts read; all three pages were read incompletely. The older Focalin XR 6/2021 Medication Guide did say "new or worse aggressive behavior or hostility".
- #42 limitation-of-use wording confirmed (Vyvanse section 1). #48 Qelbree 5.1 figures confirmed (DailyMed).

## Profile levels

- armodafinil insomnia M to L (#11): agree. 5% vs 1% overall, same as modafinil (L); 6% at 250 mg is still low in this class.
- armodafinil interact H to M (#12): agree. Section 7 is the same as modafinil (M). H for both would also be defensible (contraceptive failure), but they should match.
- centanafadine cardio L to M (#26): defensible to agree. Label carries the stimulant BP/HR warning and adult HR outliers 15% vs 11%; mean BP change is small (+0.1 to +2.8 mmHg), so L was not absurd.
- serdexmethylphenidate interact M to L (#34): agree. Azstarys section 7 has the same four rows as Focalin and methylphenidate (L).
- phentermine interact L to M (#51): agree / defensible. MAOI contraindication, SSRIs and other weight-loss drugs advised against, insulin, alcohol, adrenergic neuron blockers, topiramate: clearly more than the L group. Judged from the entry text; phentermine label not re-opened.

## Priapism / erections (writer B)

Label-backed: "frequent or prolonged erections" seen in Adderall XR 6.2, IR generic, Zenzedi, Dexedrine (2022), Xelstrym 6.2, Vyvanse 6.2 and generic methamphetamine section 6. None uses "priapism" in the parts read. Recommend adding the line to all four amphetamine pages (below). The "needs immediate medical attention" action is borrowed from the methylphenidate priapism warning, not from the amphetamine labels.

## Extra patches proposed

```json
[
 {
  "id": "modafinil",
  "path": "summary",
  "op": "replace",
  "old": "and it can weaken hormonal contraceptives.",
  "new": "it can weaken hormonal contraceptives, and it is **not for use in pregnancy** (UK).",
  "why": "Summary mentioned contraception but not pregnancy",
  "evidence": [
   {
    "url": "https://assets.publishing.service.gov.uk/media/5fb672eb8fa8f54ab280c829/Nov-2020-DSU-PDF-1.pdf",
    "says": "Modafinil should not be used during pregnancy"
   }
  ]
 },
 {
  "id": "armodafinil",
  "path": "summary",
  "op": "replace",
  "old": "Weakens hormonal contraception.",
  "new": "Weakens hormonal contraception. **Do not use in pregnancy** (UK modafinil advice; registry covers both).",
  "why": "Same gap",
  "evidence": [
   {
    "url": "https://assets.publishing.service.gov.uk/media/5fb672eb8fa8f54ab280c829/Nov-2020-DSU-PDF-1.pdf",
    "says": "Should not be used during pregnancy; registry covers modafinil and armodafinil"
   }
  ]
 },
 {
  "id": "armodafinil",
  "path": "monitoring",
  "op": "replace",
  "old": "Misuse; pregnancy and contraception",
  "new": "Misuse. **Pregnancy test before starting**; check contraception at each prescription",
  "why": "Parity with #3; action missing",
  "evidence": [
   {
    "url": "https://www.gov.uk/drug-safety-update/medicines-with-teratogenic-potential-what-is-effective-contraception-and-how-often-is-pregnancy-testing-needed",
    "says": "Pregnancy test before prescription; assess likelihood of pregnancy before each prescription"
   }
  ]
 },
 {
  "id": "methylphenidate",
  "path": "interactions",
  "op": "append",
  "old": null,
  "new": "Avoid with serious cardiac disease (structural abnormality, cardiomyopathy, serious arrhythmia, coronary disease).",
  "why": "Sibling gap: methylphenidate has no avoid line",
  "evidence": [
   {
    "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/021121s34s40s45lbl.pdf",
    "says": "5.2: avoid in structural cardiac abnormalities, cardiomyopathy, serious arrhythmia, coronary artery disease or other serious cardiac disease"
   }
  ]
 },
 {
  "id": "serdexmethylphenidate",
  "path": "interactions",
  "op": "append",
  "old": null,
  "new": "Avoid with serious cardiac disease (structural abnormality, cardiomyopathy, serious arrhythmia, coronary disease).",
  "why": "Same gap",
  "evidence": [
   {
    "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=00b5e716-5564-4bbd-acaf-df2bc45a5663",
    "says": "5.2: avoid, same list"
   }
  ]
 },
 {
  "id": "amphetamine",
  "path": "effects.serious",
  "op": "append",
  "old": null,
  "new": "**Frequent or prolonged erections** reported; a prolonged or painful erection needs immediate medical attention",
  "why": "Label-listed reaction missing",
  "evidence": [
   {
    "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/021303s040lbl.pdf",
    "says": "6.2 Endocrine: impotence, changes in libido, frequent or prolonged erections"
   },
   {
    "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/021121s34s40s45lbl.pdf",
    "says": "Action wording only, from the methylphenidate priapism warning 5.5: seek immediate medical attention"
   }
  ]
 },
 {
  "id": "dextroamphetamine",
  "path": "effects.serious",
  "op": "append",
  "old": null,
  "new": "**Frequent or prolonged erections** reported; a prolonged or painful erection needs immediate medical attention",
  "why": "Label-listed reaction missing",
  "evidence": [
   {
    "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=d6394df5-f2c9-47eb-b57e-f3e9cfd94f84",
    "says": "Adverse reactions, Endocrine: frequent or prolonged erections (also Xelstrym 6.2)"
   },
   {
    "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/021121s34s40s45lbl.pdf",
    "says": "Action wording only, from the methylphenidate priapism warning 5.5: seek immediate medical attention"
   }
  ]
 },
 {
  "id": "lisdexamfetamine",
  "path": "effects.serious",
  "op": "append",
  "old": null,
  "new": "**Frequent or prolonged erections** reported; a prolonged or painful erection needs immediate medical attention",
  "why": "Label-listed reaction missing",
  "evidence": [
   {
    "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2025/021977s054%2C208510s011lbl.pdf",
    "says": "6.2 postmarketing: frequent or prolonged erections"
   },
   {
    "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/021121s34s40s45lbl.pdf",
    "says": "Action wording only, from the methylphenidate priapism warning 5.5: seek immediate medical attention"
   }
  ]
 },
 {
  "id": "methamphetamine",
  "path": "effects.serious",
  "op": "append",
  "old": null,
  "new": "**Frequent or prolonged erections** reported; a prolonged or painful erection needs immediate medical attention",
  "why": "Label-listed reaction missing",
  "evidence": [
   {
    "url": "https://nctr-crs.fda.gov/fdalabel/services/spl/set-ids/90c02ac6-e5e2-4c97-8c68-81e4e389a195/spl-doc",
    "says": "Section 6: impotence, changes in libido, frequent or prolonged erections"
   },
   {
    "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/021121s34s40s45lbl.pdf",
    "says": "Action wording only, from the methylphenidate priapism warning 5.5: seek immediate medical attention"
   }
  ]
 }
]
```

Also worth a look (not patched): modafinil special.pediatric says only "Not approved." while armodafinil warns of serious rash in children; writer A.md says Provigil is revised 12/2022 in the copies opened, but the Teva PDF reads 11/2018 (the entry labels both correctly).

## Sources opened

(WebFetch readings; several long pages were read only in part.)
- MHRA modafinil update: gov.uk page and Nov 2020 PDF; MHRA March 2019 teratogen update
- Modafinil SmPC emc 4319; Provigil Teva PDF; Provigil FDALabel; Nuvigil Teva PDF
- Concerta 2026; Ritalin FDALabel; Simtriyo Otsuka PI and FDA 218145s000; Federal Register 2026-22208; 21 CFR 1308.14 (Cornell)
- Adderall XR 2026; mixed amphetamine IR FDALabel; Zenzedi DailyMed; Dexedrine 017078s054 (2022); Xelstrym FDALabel; Vyvanse 2025; methamphetamine FDALabel; Desoxyn DailyMed
- Azstarys DailyMed; Focalin FDALabel; Focalin XR (Novartis 2021, drugs.com 2025); Strattera 2026; Qelbree DailyMed and Supernus PI; Intuniv 2026; Kapvay 2015; Onyda XR DailyMed

## Sources not opened

- Current DailyMed Dexedrine Spansule (cc717b9b), Mydayis, phentermine label, UK armodafinil label, current Adderall IR brand label
- DailyMed Nuvigil SPL (nctr d878aed0) not re-fetched (Teva Nuvigil PDF used instead)
