module.exports = {
 "id": "vilazodone",
 "name": "Vilazodone",
 "cls": "antidepressants",
 "group": "ssri",
 "status": "draft",
 "reviewed": null,
 "brands": {
  "us": [
   "Viibryd"
  ],
  "ph": []
 },
 "summary": "Antidepressant that blocks serotonin reuptake and partly activates 5-HT1A receptors. **Take with food**; step up from 10 mg. Diarrhoea and nausea are common.",
 "mechanism": "**Serotonin reuptake inhibitor and 5-HT1A partial agonist**. The full mechanism of its antidepressant effect is not fully understood.",
 "ind": [
  "mdd",
  "gad"
 ],
 "indications": {
  "approved": [
   "Major depressive disorder, adults"
  ],
  "other": [
   "Generalized anxiety disorder, adults (off-label): trials used 20 to 40 mg a day. In a fixed-dose trial only 40 mg beat placebo"
  ]
 },
 "boxed": [
  "Antidepressants **increased suicidal thoughts and behaviours in children and young adults** in short-term studies. Monitor all patients closely for worsening and new suicidal thoughts or behaviour. Not approved for children."
 ],
 "forms": "Film-coated tablets 10, 20, 40 mg",
 "dose": {
  "start": "10 mg once daily with food for 7 days",
  "titration": "Then 20 mg once daily. May go to 40 mg after at least 7 more days",
  "range": "20 to 40 mg once daily with food",
  "max": "40 mg a day (up to 80 mg only with a strong CYP3A4 inducer)",
  "notes": [
   "**Take with food**: fasting lowers total exposure by about 50% and peak level by about 60%.",
   "Before starting, ask about personal or family history of bipolar disorder, mania or hypomania.",
   "**Strong CYP3A4 inhibitor:** no more than 20 mg a day. Return to the previous dose when it stops.",
   "**Strong CYP3A4 inducer** for more than 14 days: may double the dose over 1 to 2 weeks (max 80 mg). When the inducer stops, go back down over 1 to 2 weeks.",
   "Taper when stopping. From 40 mg: 20 mg daily for 4 days, then 10 mg for 3 days."
  ]
 },
 "lai": null,
 "special": {
  "pregnancy": "Late-pregnancy exposure may cause neonatal complications (breathing support, tube feeding) and persistent pulmonary hypertension of the newborn. SSRI use in the month before delivery raises postpartum haemorrhage risk (less than 2-fold). Registry: 1-844-405-6185.",
  "lactation": "No human data. Present in rat milk.",
  "renal": "No dose change (studied down to GFR 15).",
  "hepatic": "No dose change, including severe impairment.",
  "elderly": "No age-based dose change. Higher risk of hyponatraemia.",
  "pediatric": "Not approved. No benefit shown in two 8-week trials (ages 7 to 17). Boxed suicidality warning."
 },
 "effects": {
  "common": [
   "**Diarrhoea** (26 to 29% vs 10% on placebo)",
   "**Nausea** (22 to 24% vs 7%)",
   "Insomnia (6 to 7%), dry mouth (7 to 8%)",
   "Vomiting, dizziness, somnolence, abdominal pain",
   "Sexual effects: lower libido, erectile, ejaculation or orgasm problems (mostly 4% or less)"
  ],
  "serious": [
   "Serotonin syndrome",
   "Bleeding, especially with NSAIDs, aspirin or anticoagulants",
   "Activation of mania or hypomania",
   "Seizures; angle-closure glaucoma",
   "Hyponatraemia (SIADH)",
   "Discontinuation symptoms: nausea, dizziness, paraesthesia, irritability, seizures",
   "Overdose of 200 to 280 mg: serotonin syndrome, lethargy, restlessness, hallucinations, disorientation"
  ]
 },
 "profile": {
  "sedation": "L",
  "weight": "L",
  "sexual": "L",
  "ach": "N",
  "ortho": "N",
  "qtc": "L",
  "overdose": "L",
  "interact": "M"
 },
 "monitoring": [
  "Suicidal thoughts and behaviour, especially in the first months and at dose changes",
  "Sexual function before and during treatment",
  "Serum sodium if symptoms, or at higher risk (elderly, diuretics, volume depletion)",
  "INR or coagulation when starting, changing or stopping with warfarin",
  "Digoxin level before starting, if on digoxin"
 ],
 "interactions": [
  "**Contraindicated:** MAOIs (including linezolid and IV methylene blue), or within 14 days of stopping one. After stopping vilazodone, wait at least **14 days** before starting an MAOI.",
  "**Strong CYP3A4 inhibitors** (itraconazole, clarithromycin, voriconazole): max 20 mg.",
  "**Strong CYP3A4 inducers** (carbamazepine, phenytoin, rifampin): may need up to double the dose (max 80 mg).",
  "Serotonergic drugs (SSRIs, SNRIs, TCAs, triptans, opioids, lithium, buspirone, amphetamines, tryptophan, St John’s wort): watch for serotonin syndrome.",
  "NSAIDs, aspirin, antiplatelets, anticoagulants: more bleeding.",
  "**Digoxin** levels rise: measure and adjust."
 ],
 "pk": {
  "half": "About 25 hours",
  "notes": [
   "Steady state in about 3 days; peak at 4 to 5 hours.",
   "Bioavailability 72% with food. Protein binding 96 to 99%.",
   "Cleared mainly by CYP3A4; only 1% unchanged in urine."
  ]
 },
 "notes": [],
 "sources": [
  {
   "label": "Viibryd prescribing information (AbbVie, revised 10/2023)",
   "url": "https://www.rxabbvie.com/pdf/viibryd_pi.pdf",
   "date": "2026-12"
  },
  {
   "label": "Vilazodone in generalized anxiety disorder, randomized fixed-dose trial (PMC)",
   "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4676920",
   "date": "2026-12"
  },
  {
   "label": "Khan et al. Post hoc analyses of vilazodone in GAD, Prim Care Companion CNS Disord 2016",
   "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4956429",
   "date": "2026-12"
  }
 ]
};
