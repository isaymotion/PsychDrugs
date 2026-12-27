# Check of four text changes (no app files edited)

## 1. Pimozide interactions, third item: FIX

Sources (all via WebFetch summaries):
- Pimozide label, https://www.drugs.com/pro/pimozide.html (Revised 06/2026): "Concomitant use of pimozide and paroxetine or other strong CYP 2D6 inhibitors are contraindicated"
- Zoloft label, https://www.accessdata.fda.gov/drugsatfda_docs/label/2023/019839s108%2C20990s062lbl.pdf (8/2023): "mean increase in pimozide AUC and Cmax of about 40%"
- FDA CYP examples, https://www.fda.gov/drugs/drug-interactions-labeling/healthcare-professionals-fdas-examples-drugs-interact-cyp-enzymes-and-transporter-systems (modified 05/29/2026): fluoxetine "2D6 strong inhibitor"
- Fluvoxamine label, https://www.accessdata.fda.gov/drugsatfda_docs/label/2023/021519s026lbl.pdf (8/2023): "Coadministration of tizanidine, thioridazine, alosetron, or pimozide ... is contraindicated"

Correct: citalopram and escitalopram contraindicated (about 10 msec in the citalopram study, AUC and Cmax unchanged; no escitalopram study is described, and the wording does not claim one); sertraline contraindicated, 40% correct; paroxetine contraindicated, AUC +151% correct; rare bradycardia with fluoxetine correct.

Problems:
- The fluoxetine sentence misleads. The label does not name fluoxetine, but it contraindicates all strong CYP2D6 inhibitors, and FDA lists fluoxetine as one. A reader would take it as allowed.
- Fluvoxamine is missing. Its own label contraindicates pimozide, and the app's fluvoxamine entry already says so. The pimozide page only says "avoid" (that is the pimozide label's wording, as a weaker CYP3A4 inhibitor).

Replacement for the third item:

**Contraindicated with these antidepressants, each for its own reason:** citalopram and escitalopram (QTc about 10 msec longer in the citalopram study, although pimozide levels did not change); sertraline (pimozide levels rose about 40% in the study on the sertraline label); paroxetine and other strong CYP2D6 inhibitors (pimozide AUC rose 151% with paroxetine); fluvoxamine (contraindicated on the fluvoxamine label). The pimozide label does not name **fluoxetine**, but it is a strong CYP2D6 inhibitor, so that contraindication applies to it; rare bradycardia has also been reported with the pair.

With this, change the later item "Avoid weaker CYP3A4 inhibitors (fluvoxamine, zileuton) and **grapefruit juice**." to:

Avoid weaker CYP3A4 inhibitors (zileuton, and fluvoxamine, which its own label contraindicates) and **grapefruit juice**.

## 2. Phenelzine washout line: OK

- Vortioxetine label, https://www.accessdata.fda.gov/drugsatfda_docs/label/2023/204447s026lbl.pdf (8/2023): "at least 21 days must elapse after stopping TRINTELLIX before starting an MAOI"
- Nardil label, https://labeling.pfizer.com/showlabeling.aspx?id=638 (Revised November 2026): "Allow at least five weeks between discontinuation of fluoxetine and initiation of NARDIL". Also https://www.drugs.com/pro/nardil.html (older, February 2009) for 14 days after another MAOI.

21 days, 5 weeks and 14 days (MAOI, SSRI) match. Vortioxetine is not named on the Nardil page. The app's vortioxetine entry does state it: "21 days or more after vortioxetine before an MAOI."

## 3. Antipsychotics metabolic track: FIX (Months 1 to 3 and the note)

Source: app entries only.
- Before starting, At 12 weeks, After that: supported (olanzapine, quetiapine, risperidone, paliperidone, aripiprazole; quarterly and "more often if gaining weight" from olanzapine).
- "Only the olanzapine entry asks for weight every month": true across all antipsychotic entries.
- "The other entries set no extra weight check before 12 weeks": not supported. asenapine, brexpiprazole and iloperidone say "Weight at baseline and often"; lumateperone and olanzapine-samidorphan say "Weight at baseline, then often".
- "Other entries say baseline, then periodically": not true. Others say often, regularly or "per routine", give no timing, or do not mention weight at all.

Replacement, Months 1 to 3:

Olanzapine: weight every month. Some other entries ask for weight often, without giving an interval

Replacement, note:

The 12-week and yearly checks are the schedule in the olanzapine, quetiapine, risperidone, paliperidone and aripiprazole entries. Only the olanzapine entry asks for weight every month at first. Other entries differ: some say often or periodically, some give no timing and some do not mention weight.

## 4. Library "when blocked" lines: OK

Checked against app entries (no web source opened):
- d2, NMS: haloperidol lists "Neuroleptic malignant syndrome". "Rarely" and "emergency" are from memory and are right.
- musc, heart rate, sweating, heat stroke, glaucoma: benztropine lists "Tachycardia", "Anhidrosis, hyperthermia and heat stroke" and "worsening of angle-closure glaucoma"; trihexyphenidyl agrees; biperiden lists tachycardia, decreased sweating, closed-angle glaucoma.
- sert, bleeding and serotonin syndrome: citalopram, escitalopram and sertraline list both.

Pharmacology (from memory): nothing wrong or wrongly attributed. Optional only: angle closure matters mainly in people with narrow angles; serotonin syndrome can rarely occur with one serotonergic drug, especially in overdose.
