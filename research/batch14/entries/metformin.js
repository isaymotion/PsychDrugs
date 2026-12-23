module.exports = {
 "id": "metformin",
 "name": "Metformin",
 "cls": "sideeffect",
 "group": "wt",
 "status": "draft",
 "reviewed": null,
 "brands": {
  "us": [
   "Glucophage",
   "Glucophage XR"
  ],
  "ph": []
 },
 "summary": "Diabetes drug used off-label to prevent or limit antipsychotic weight gain. Check eGFR first; GI upset is common; watch B12.",
 "mechanism": "**Biguanide** antihyperglycaemic. Not metabolised; leaves unchanged through the kidneys, so renal function decides safety.",
 "ind": [
  "weight"
 ],
 "indications": {
  "approved": [
   "Type 2 diabetes, with diet and exercise: immediate release from age 10; XR in adults"
  ],
  "other": [
   "**Antipsychotic-induced weight gain (OFF-LABEL)**: prevention and treatment. Consensus guideline (2025; strong recommendations, low-certainty evidence): start with olanzapine or clozapine; with quetiapine, risperidone or paliperidone if there is a cardiometabolic risk factor or age 10 to 25; with any antipsychotic if weight rises more than 3% in the first year."
  ]
 },
 "boxed": [
  "**Lactic acidosis**, sometimes fatal. Risks: renal impairment, age 65 or over, iodinated contrast, surgery, hypoxia, heavy alcohol use, hepatic impairment, mitochondrial disease, some drugs. If suspected, stop, admit, and consider prompt haemodialysis."
 ],
 "forms": "Tablets 500, 850, 1000 mg; extended-release tablets 500, 750 mg",
 "dose": {
  "start": "500 mg twice daily or 850 mg once daily with meals. XR: 500 mg with the evening meal",
  "titration": "Label: up by 500 mg weekly or 850 mg every 2 weeks. XR: up by 500 mg weekly",
  "range": "Weight gain (off-label): about 1 to 2 g/day",
  "max": "2550 mg/day (IR, adults); 2000 mg/day (XR; children 10 and over)",
  "notes": [
   "Weight-gain guideline: start 500 mg twice daily, titrate weekly to 1 g/day, then every 2 weeks as tolerated. Above 2 g/day is not commonly used.",
   "Above 2000 mg/day, three doses may be better tolerated.",
   "Swallow XR whole.",
   "Guideline: stop if the antipsychotic stops, BMI falls below 20, eGFR falls below 30 or lactic acidosis risk appears."
  ]
 },
 "lai": null,
 "special": {
  "pregnancy": "Limited data; animal studies showed no harm to development. Uncontrolled diabetes carries its own risk.",
  "lactation": "Small amounts reach milk; weigh benefit and risk.",
  "renal": "**eGFR below 30: contraindicated.** 30 to 45: do not start. Falls below 45: reassess benefit; below 30: stop.",
  "hepatic": "Not recommended (lactic acidosis).",
  "elderly": "Dose cautiously; check renal function more often.",
  "pediatric": "Immediate release established from age 10; XR not established."
 },
 "effects": {
  "common": [
   "**Diarrhoea** (53% vs 12% placebo; XR 10%)",
   "Nausea or vomiting (26% vs 8%; XR 7%)",
   "Flatulence (12%), weakness, indigestion, abdominal discomfort, headache"
  ],
  "serious": [
   "Lactic acidosis",
   "Vitamin B12 deficiency",
   "Hypoglycaemia with insulin or sulfonylureas"
  ]
 },
 "profile": {
  "anticholinergic": "N",
  "sedation": "N",
  "cardiac": "N",
  "psych": "N",
  "interact": "L"
 },
 "monitoring": [
  "**eGFR** before starting and periodically",
  "Blood count yearly; **B12** every 2 to 3 years",
  "Weight, glucose or HbA1c, lipids",
  "Alcohol use (guideline: avoid if harmful use, AUDIT 8 or more)"
 ],
 "interactions": [
  "**Contraindicated:** eGFR below 30; hypersensitivity to metformin; acute or chronic metabolic acidosis, including diabetic ketoacidosis.",
  "**Iodinated contrast:** stop at or before the study if eGFR 30 to 60, liver disease, alcoholism, heart failure or intra-arterial contrast. Recheck eGFR after 48 hours; restart if stable.",
  "**Topiramate**, acetazolamide and other carbonic anhydrase inhibitors: more lactic acidosis risk.",
  "Cimetidine, dolutegravir, ranolazine, vandetanib: higher metformin exposure.",
  "Alcohol: raises lactic acidosis risk.",
  "Insulin or sulfonylureas may need a lower dose."
 ],
 "pk": {
  "half": "About 6.2 hours in plasma (17.6 hours in blood)",
  "notes": [
   "Excreted unchanged by renal tubular secretion."
  ]
 },
 "notes": [
  {
   "year": "2025",
   "title": "Antipsychotic weight gain guideline",
   "text": "A consensus guideline recommends starting metformin alongside higher-risk antipsychotics.",
   "source": "https://kclpure.kcl.ac.uk/ws/portalfiles/portal/360015268/Metformin_for_the_Prevention_of_Antipsychotic-Induced_Weight_Gain_Version_of_Record.pdf"
  }
 ],
 "sources": [
  {
   "label": "Metformin tablets label, DailyMed (revised 04/2026)",
   "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=2387a618-24d8-4813-aa83-9114edb35374",
   "date": "2026-12"
  },
  {
   "label": "Glucophage and Glucophage XR label, DailyMed (revised 12/2019)",
   "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=4a0166c7-7097-4e4a-9036-6c9a60d08fc6",
   "date": "2026-12"
  },
  {
   "label": "Carolan et al., metformin for antipsychotic weight gain guideline, Schizophr Bull 2025",
   "url": "https://kclpure.kcl.ac.uk/ws/portalfiles/portal/360015268/Metformin_for_the_Prevention_of_Antipsychotic-Induced_Weight_Gain_Version_of_Record.pdf",
   "date": "2026-12"
  }
 ]
};
