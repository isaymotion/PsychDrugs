# flibanserin: safety check (2026-12-26)
PI = https://addyi.com/wp-content/uploads/2025/12/2025-12-11_PI_02.pdf (read through WebFetch summaries)

## Findings
1. OMISSION (interactions[1]). Entry: "Contraindicated CYP3A4 inhibitors: ketoconazole, itraconazole, posaconazole, clarithromycin, ritonavir, ciprofloxacin, diltiazem, erythromycin, fluconazole..., verapamil, grapefruit juice."
   Source: Table 3 also lists **nefazodone** as a strong CYP3A4 inhibitor (confirmed in two fetches). It is a psychiatric drug, and the list reads as complete. Others: atazanavir, amprenavir, fosamprenavir, saquinavir, nelfinavir, indinavir, boceprevir, telaprevir, telithromycin, conivaptan.
   Fix: add nefazodone and atazanavir, and write "for example".
2. OMISSION (contraindications). Entry lists only CYP3A4 inhibitors and hepatic impairment.
   Source: PI section 4 also contraindicates known hypersensitivity to ADDYI or its components. PI.
   Fix: add "Contraindicated with hypersensitivity to flibanserin or a component" to interactions or to the hypersensitivity line (not to the box).
3. OMISSION, minor (effects.serious). Entry: "somnolence, sedation or fatigue 21% vs 8%".
   Source: that is the premenopausal figure; postmenopausal under 65 is 10% vs 6%. PI.
   Fix: "21% vs 8% premenopausal (10% vs 6% after menopause)".

## Confirmed
Box heading and content (alcohol: 2 hours after 1-2 drinks, skip after 3+; CYP3A4 inhibitors and hepatic impairment are both in the box); no alcohol until next day; 100 mg at bedtime; missed dose; 8-week stop; 2 days before / 2 weeks after inhibitor, monitoring if sooner; 14 g standard drink; women under 65, exclusions, not for men or performance; 4.5-fold hepatic; renal little effect; pregnancy, lactation, age; Table 2 percentages (premenopausal and postmenopausal); 6-hour driving; fluconazole AUC 7-fold; digoxin AUC 2-fold; weak inhibitors; CYP2C19 inhibitor examples (label's exact list); inducers; CYP2C19 poor metabolisers about 2-15% of Asians; half-life 11 h, Tmax, bioavailability, binding, food; mouse mammary tumours; 100 mg tablet; letter S-013 (13 Dec 2025, women under 65); letter S-012 (21 Jan 2025, REMS removed, Medication Guide stays; the letter itself does not mention the box, but the 12/2025 label has it); no US generic (Drugs.com); SSRI/SNRI trial stopped early, no significant efficacy difference (population was premenopausal women with remitted or mild depression).
Not checked: Philippine brand status (entry lists none).
