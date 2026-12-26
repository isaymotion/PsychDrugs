# Batch 23 rules (read BRIEF-v2.md, ENTRY-BRIEF.md and BATCH-21-NOTES.md first; this file wins if they differ)
First batch of the 53 PsychStudy-only drugs. There is NO seed: use the keys below. App folder: /home/claude/PsychDrugs (read-only for agents). Models: build/batches/batch21.json, batch16.json, batch17.json.
- Fact sheets /home/claude/facts/<id>.md; entries /home/claude/b23/<id>.js. Save each drug as soon as it is done.
- WebFetch ONLY URLs that your own WebSearch returned (exactly as returned). Never edit or build a URL; if a fetch is refused or redirects, move on. Do not get around bot checks.
- US status first, with a URL. Off-label uses need a positive source; if trials were negative or mixed, say so in the entry in one line and leave the `ind` key out.
- No meta text in entries ("not captured", "not verified", "fact sheet", "label reviewed"). No textbook names, no word "synopsis". `year` is a string.
- Overdose: signs and management only, never toxic or lethal amounts.
- Psychiatry matters most: suicidality, psychosis, mania, sedation, misuse, and interactions with clozapine, SSRIs, fluvoxamine, valproate, clobazam, carbamazepine, lithium, benzodiazepines, when sourced.

| id | name | cls | group | ind keys to consider |
|---|---|---|---|---|
| centanafadine | Centanafadine | stimulants | nonstim | adhd |
| oveporexton | Oveporexton | stimulants | wake | narcolepsy, cataplexy |
| tetrabenazine | Tetrabenazine | sideeffect | vmat2 | td (off-label: guideline source) |
| dantrolene | Dantrolene | sideeffect | nms (new) | prl (its label is "Hyperprolactinemia or NMS") |
| ondansetron | Ondansetron | sideeffect | nausea (new) | nausea (new key) |
| dronabinol | Dronabinol | sideeffect | nausea (new) | nausea |
| nabilone | Nabilone | sideeffect | nausea (new) | nausea |
| cannabidiol | Cannabidiol | mood-stabilizers | otherac | epilepsy |
| eslicarbazepine | Eslicarbazepine | mood-stabilizers | otherac | epilepsy (mania etc. only if positive) |
| nicotine | Nicotine replacement | substance | smoking | smoking |

Specific checks
- centanafadine (Simtriyo, reported FDA approval 24 Jul 2026) and oveporexton (Orzeyful, reported 5 Aug 2026; Schedule IV rule 12 Nov 2026): confirm brand, date, maker, population and ages, scheduling, launch status, and take every number from the actual label (DailyMed, accessdata PDF, company PI). If the label cannot be opened, say so and mark each number with its source; do not fill gaps from trial papers without saying so.
- tetrabenazine: boxed depression and suicidality; dose ceilings by CYP2D6 status (genotyping above which dose); QT; contraindications incl. hepatic, MAOI, reserpine interval, other VMAT2 inhibitors; TD evidence versus valbenazine/deutetrabenazine (APA 2020).
- dantrolene: capsule (spasticity; boxed hepatotoxicity) and IV products (malignant hyperthermia; Dantrium IV, Revonto, Ryanodex) kept clearly apart; NMS is OFF-LABEL: dose only from a guideline or review, with evidence quality; interaction with verapamil/calcium channel blockers.
- ondansetron: all labelled uses and doses, max single IV dose, severe hepatic maximum, QT, serotonin syndrome, apomorphine contraindication, masking ileus (matters with clozapine constipation, only if sourced); alcohol use disorder and OCD/schizophrenia adjunct evidence, state quality.
- dronabinol: Marinol capsule and Syndros solution are not equal in dose or schedule (CIII/CII): keep apart; Syndros alcohol content with disulfiram/metronidazole; psychiatric warnings. Check which brands are still sold.
- nabilone (Cesamet): Schedule II; US supply in 2026; PTSD nightmares evidence with guideline position; psychiatric history warning.
- cannabidiol: prescription Epidiolex only; say plainly that shop CBD is not the same. Descheduled status; liver enzymes and valproate; clobazam dose; current label ages and max per indication; hepatic dosing table. Anxiety and psychosis evidence, state quality.
- eslicarbazepine (Aptiom): not with oxcarbazepine; hyponatraemia; HLA-B*1502 wording as in the label; contraceptives; renal dosing; generic status 2026; suicidality.
- nicotine: patch, gum, lozenge, nasal spray, inhaler: OTC versus Rx, dose by cigarettes per day or time to first cigarette, taper weeks, combination therapy, varenicline comparison; brands still sold (Nicotrol inhaler/spray status 2026). **Smoking versus nicotine:** the smoke, not nicotine, induces CYP1A2; stopping raises clozapine and olanzapine levels, and NRT does not prevent this: must be in interactions, sourced. PH brands only if confirmed.
