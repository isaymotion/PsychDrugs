module.exports = {
 "id": "moclobemide",
 "name": "Moclobemide",
 "cls": "antidepressants",
 "group": "maoi",
 "status": "draft",
 "reviewed": null,
 "lai": null,
 "brands": {
  "us": [],
  "ph": []
 },
 "summary": "Reversible MAO-A inhibitor for depression, not marketed in the United States; lighter diet rules than older MAOIs, but still dangerous with serotonergic drugs.",
 "mechanism": "**Reversible inhibitor of MAO-A.** Routine diet restriction is usually not needed, and another antidepressant can generally start the day after stopping it.",
 "ind": [
  "mdd",
  "social"
 ],
 "indications": {
  "approved": [
   "Major depressive episodes, adults (UK licence). Not approved or marketed in the US."
  ],
  "other": [
   "Social anxiety disorder, after an SSRI or SNRI has not worked (NICE)"
  ]
 },
 "boxed": [],
 "forms": "Tablets 150 mg (UK); 300 mg also marketed in Australia",
 "dose": {
  "start": "300 mg a day in divided doses, **taken after meals**",
  "titration": "May increase after the first week, not during it",
  "range": "150 to 600 mg a day",
  "max": "600 mg a day",
  "notes": [
   "Give at least 4 to 6 weeks; continue 4 to 6 months after symptoms clear, then taper gradually.",
   "Severe liver impairment, or an enzyme inhibitor such as **cimetidine**: **halve the daily dose or cut it to a third**."
  ]
 },
 "special": {
  "pregnancy": "No fetal risk in animals; human safety not established. Weigh benefit against risk.",
  "lactation": "About 1/30 of the maternal dose passes into milk; weigh benefit against risk.",
  "renal": "No dose change.",
  "hepatic": "Severe impairment of liver metabolism: **half to one third** of the daily dose.",
  "elderly": "No dose change.",
  "pediatric": "Not recommended under 18."
 },
 "effects": {
  "common": [
   "Sleep disturbance, dizziness, headache, dry mouth, nausea (very common)",
   "Agitation, anxiety, restlessness, irritability",
   "Paraesthesia, low blood pressure",
   "Vomiting, diarrhoea, constipation, rash"
  ],
  "serious": [
   "**Serotonin syndrome** (rare), especially with interacting drugs",
   "Suicidal thoughts or behaviour, especially early in treatment",
   "QT prolongation",
   "Hyponatraemia, raised liver enzymes, delusions, confusion",
   "Mania in bipolar disorder; worsening psychosis in schizophrenia",
   "Overdose alone is usually mild; mixed overdose can be life-threatening"
  ]
 },
 "profile": {
  "sedation": "N",
  "weight": "N",
  "sexual": "N",
  "ach": "L",
  "ortho": "L",
  "qtc": "L",
  "overdose": "L",
  "interact": "M"
 },
 "monitoring": [
  "Suicidality, especially early and after dose changes",
  "Blood pressure, particularly with hypertension or thyrotoxicosis",
  "ECG if QT risk, and after overdose",
  "**Surgery:** no set stop interval; the patient must tell the anaesthetist about moclobemide"
 ],
 "interactions": [
  "**Contraindicated:** SSRIs, tricyclics and other antidepressants; selegiline; linezolid; bupropion; triptans; pethidine; tramadol; dextromethorphan (in cough and cold medicines).",
  "**Contraindicated conditions:** acute confusional states, pheochromocytoma, hypersensitivity, children.",
  "**Washout before starting:** after a serotonin reuptake inhibitor wait **4 to 5 half-lives** of the drug and active metabolite (for **fluoxetine** this is much longer; no fixed figure is given). After an irreversible MAOI, generally 14 days.",
  "**Washout after stopping:** a tricyclic or other antidepressant can generally start the next day.",
  "**Diet:** avoid **large amounts** of tyramine-rich food (mature cheese, yeast extract, fermented soya), especially with hypertension. No period of restriction after stopping is specified.",
  "**Cimetidine** slows clearance: reduce the dose.",
  "Not recommended: St John's wort, buspirone, sibutramine, dextropropoxyphene.",
  "Caution: ephedrine, pseudoephedrine, phenylpropanolamine; buprenorphine; morphine, codeine and fentanyl (may need dose changes).",
  "Moclobemide inhibits **CYP2C19**: levels of omeprazole, fluoxetine and fluvoxamine can rise."
 ],
 "pk": {
  "half": "1 to 4 hours, longer at higher doses",
  "notes": [
   "Peak within 1 hour; bioavailability about 60% after one dose, 80% with repeated doses; about 50% protein bound.",
   "Almost completely metabolised. CYP2C19 poor metabolisers have about 1.5 times the exposure."
  ]
 },
 "notes": [],
 "sources": [
  {
   "label": "Manerix 150 mg SmPC, emc (Viatris, revised October 2026)",
   "url": "https://www.medicines.org.uk/emc/product/10614/smpc",
   "date": "2026-12"
  },
  {
   "label": "Moclobemide 150 mg SmPC, emc (Sandoz, October 2023)",
   "url": "https://www.medicines.org.uk/emc/product/7295/smpc",
   "date": "2026-12"
  },
  {
   "label": "Aurorix product information, Australia (July 2023)",
   "url": "https://medsinfo.com.au/api/documents/Aurorix_PI?format=pdf",
   "date": "2026-12"
  },
  {
   "label": "Aurorix 300 mg listing, TGA",
   "url": "https://tga.gov.au/node/326713",
   "date": "2026-12"
  },
  {
   "label": "NICE CG159 social anxiety disorder (May 2013), recommendation 1.3.11",
   "url": "https://www.nice.org.uk/guidance/cg159/chapter/Recommendations",
   "date": "2026-12"
  }
 ]
};
