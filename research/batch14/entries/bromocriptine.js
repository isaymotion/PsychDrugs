module.exports = {
 "id": "bromocriptine",
 "name": "Bromocriptine",
 "cls": "sideeffect",
 "group": "da",
 "status": "draft",
 "reviewed": null,
 "brands": {
  "us": [
   "Parlodel"
  ],
  "ph": []
 },
 "summary": "Ergot dopamine agonist for high prolactin, and used off-label in neuroleptic malignant syndrome. Antipsychotics oppose it and it can worsen psychosis.",
 "mechanism": "**Dopamine D2 receptor agonist** (ergot derivative). It suppresses prolactin release from the pituitary and restores dopamine signalling. Metabolised by CYP3A4.",
 "ind": [
  "prl"
 ],
 "indications": {
  "approved": [
   "Hyperprolactinaemia-related amenorrhoea (with or without galactorrhoea), infertility or hypogonadism, adults",
   "Prolactin-secreting adenomas, adults and children 11 and older",
   "Acromegaly, adults",
   "Parkinson disease and postencephalitic parkinsonism, adults"
  ],
  "other": [
   "Neuroleptic malignant syndrome (off-label), mostly refractory cases"
  ]
 },
 "boxed": [],
 "forms": "Tablets 2.5 mg; capsules 5 mg",
 "dose": {
  "start": "Hyperprolactinaemia: 1.25 to 2.5 mg once a day, with food",
  "titration": "Increase by up to 2.5 mg every 2 to 7 days as tolerated",
  "range": "Hyperprolactinaemia 2.5 to 15 mg once a day",
  "max": "15 mg a day for hyperprolactinaemia (10 mg for prolactinoma in children 11 and older)",
  "notes": [
   "**Moderate CYP3A4 inhibitor:** cap at 3.75 mg a day (hyperprolactinaemia), 2.5 mg (adenoma). Avoid strong inhibitors.",
   "Acromegaly: 1.25 to 2.5 mg at bedtime, usually 20 to 30 mg, max 100 mg. Parkinson disease: 1.25 mg twice a day, max 100 mg a day.",
   "NMS (off-label, published dosing): 2.5 mg by mouth or nasogastric tube every 6 to 8 hours, titrated to a maximum of 40 mg a day."
  ]
 },
 "lai": null,
 "special": {
  "pregnancy": "For hyperprolactinaemia or adenoma, generally **stop when pregnancy is diagnosed**.",
  "lactation": "Avoid while breastfeeding; **never use to suppress postpartum lactation** (stroke, seizures, MI, death).",
  "renal": "Little renal elimination; no specific adjustment.",
  "hepatic": "Not evaluated.",
  "elderly": "Too few studied at 65 and over.",
  "pediatric": "Only for prolactin-secreting adenoma from age 11."
 },
 "effects": {
  "common": [
   "**Nausea (49%)**",
   "Headache (19%), dizziness (17%)",
   "Fatigue (7%), vomiting and light-headedness (5%)",
   "Abdominal cramps, nasal congestion, constipation, diarrhoea, drowsiness"
  ],
  "serious": [
   "Hypotension and fainting on standing",
   "Cardiac valve disease; pericardial, pleural, lung or retroperitoneal fibrosis",
   "**Worsening psychosis**, hallucinations",
   "Impulse control disorders; sudden sleep",
   "After childbirth: hypertension, stroke, seizures, MI"
  ]
 },
 "profile": {
  "anticholinergic": "N",
  "sedation": "M",
  "cardiac": "H",
  "psych": "H",
  "interact": "H"
 },
 "monitoring": [
  "Blood pressure, including standing, at baseline and during treatment",
  "Echocardiogram every 6 to 12 months; stop if new valve disease or fibrosis",
  "Visual fields in macroprolactinoma",
  "Psychotic symptoms, impulse urges, daytime sleep attacks"
 ],
 "interactions": [
  "**Contraindicated:** history of heart valve disease or pericardial fibrosis; history of pleural, lung or retroperitoneal fibrosis; **uncontrolled hypertension**; hypersensitivity to bromocriptine, excipients or other ergot alkaloids.",
  "**Antipsychotics** and other dopamine antagonists reduce its effect; not recommended in severe psychotic disorders.",
  "**CYP3A4:** avoid strong inhibitors; lower the maximum with moderate ones.",
  "Other ergot alkaloids not recommended. Alcohol may worsen side effects. Avoid in hereditary galactose intolerance (contains lactose)."
 ],
 "pk": {
  "half": "About 4.9 hours",
  "notes": [
   "Peaks at about 2.5 hours; extensive first-pass metabolism by CYP3A; 90 to 96% protein bound; mostly faecal excretion."
  ]
 },
 "notes": [
  {
   "year": "2026",
   "title": "New contraindications and CYP3A4 dosing",
   "text": "The June 2026 label added contraindications for past valve disease and fibrotic disorders and set dose limits with CYP3A4 inhibitors.",
   "source": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/017962s080s089lbl.pdf"
  }
 ],
 "sources": [
  {
   "label": "Parlodel prescribing information (revised 6/2026)",
   "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/017962s080s089lbl.pdf",
   "date": "2026-12"
  },
  {
   "label": "Ngo et al. 2019: NMS treatment report with dosing table",
   "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC6366389",
   "date": "2026-12"
  },
  {
   "label": "StatPearls: Neuroleptic Malignant Syndrome",
   "url": "https://pubmed.ncbi.nlm.nih.gov/29489248/",
   "date": "2026-12"
  }
 ]
};
