/* PsychDrugs: Philippine formulary layer (0.1.6). Kept separate from data/drugs.js so batch merges never touch it.
   items[].id = app drug id (null = not yet in the app). pnf:false = MAP-MH only, not in the PNF.
   src = indexes into sources. forms are as the PNF lists them; notes paraphrase the PNF symbols:
     (1) specific expertise, diagnostic precision or special equipment required; (2) limited indications;
     (A1) dangerous drug, DOH official yellow prescription form, S2 licence, no refill.
   MAP-MH = medicines on the MAP-MH requisition list (Form 1, "Psychotropic Medicines") in DOH AO 2021-0012.
   The PNF itself is one A–Z list; the sections below are the app's grouping by use.
   Research record: pd-dev/research/ph-formulary/ (checked 2026-12-17). */
window.PH_FORMULARY = {
  asOf: 'Checked December 2026',
  intro: 'PNF 8th edition as of 2 Nov 2022, plus additions in PhilHealth advisories to 27 Jan 2025. MAP-MH medicines are given free at DOH access sites with a valid prescription.',
  notes: ['The PNF lists medicines alphabetically; the groups here are by use. Notes paraphrase the PNF symbols: (1) specific expertise or special equipment needed, (2) limited indications, (A1) dangerous drug on the DOH yellow prescription form.', 'MAP-MH marks the medicines on the requisition list of the DOH Medicine Access Program for Mental Health (AO 2021-0012).', 'The DOH now keeps the live list online as the electronic PNF (pnf.doh.gov.ph). An HTA Council preliminary recommendation (April 2026) on paroxetine and vortioxetine was not yet final when this page was checked.'],
  sources: [
    { label: 'Philippine National Formulary Essential Medicines List, Vol. I, 8th ed. (as of 2 Nov 2022), PhilHealth', short: 'PNF EML 2022', url: 'https://www.philhealth.gov.ph/partners/providers/pdf/PNF-EML_11022022.pdf', date: '2022-11' },
    { label: 'PhilHealth Advisory 2024-0026: PNF additions as of 25 Apr 2024 (no psychiatric medicines)', short: 'PA 2024-0026', url: 'https://www.philhealth.gov.ph/advisories/2024/PA2024-0026.pdf', date: '2024-05' },
    { label: 'PhilHealth Advisory 2025-0013: PNF additions as of 27 Jan 2025 (donepezil 23 mg, DOH-DC 2024-0498)', short: 'PA 2025-0013', url: 'https://www.philhealth.gov.ph/advisories/2025/PA2025-0013.pdf', date: '2025-02' },
    { label: 'DOH Administrative Order 2021-0012: Implementing Guidelines on the Medicine Access Program for Mental Health (MAP-MH)', short: 'DOH AO 2021-0012', url: 'https://law.upd.edu.ph/wp-content/uploads/2021/05/DOH-Administrative-Order-No-2021-0012.pdf', date: '2021' },
    { label: 'PhilHealth Advisory 2025-0060: the electronic PNF (ePNF) at pnf.doh.gov.ph', short: 'PA 2025-0060', url: 'https://www.philhealth.gov.ph/advisories/2025/PA2025-0060_v1.pdf', date: '2025-10' }
  ],
  sections: ['Antipsychotics', 'Antidepressants', 'Mood stabilizers and antiepileptics', 'Anxiolytics, sedatives and hypnotics', 'ADHD', 'Dementia', 'Side-effect and emergency medicines', 'Substance use and smoking cessation'],
  items: [
    { name: 'Aripiprazole', id: 'aripiprazole', section: 'Antipsychotics', forms: ['10, 15, 20 and 30 mg tablet', '10 and 15 mg ODT', '300 and 400 mg powder for extended-release suspension for injection (IM)'], note: '', pnf: true, mapmh: false, src: [0] },
    { name: 'Chlorpromazine', id: 'chlorpromazine', section: 'Antipsychotics', forms: ['100 and 200 mg tablet'], note: 'MAP-MH: 200 mg tablet.', pnf: true, mapmh: true, src: [0, 3] },
    { name: 'Clozapine', id: 'clozapine', section: 'Antipsychotics', forms: ['25 and 100 mg tablet'], note: 'Requires hematologic monitoring. Specialist use; limited indications (PNF notes 1, 2). MAP-MH: 100 mg tablet.', pnf: true, mapmh: true, src: [0, 3] },
    { name: 'Flupentixol decanoate', id: 'flupenthixol', section: 'Antipsychotics', forms: ['20 mg/mL, 1 mL ampul and 10 mL vial (IM)'], note: 'Specialist use (PNF note 1). MAP-MH: 20 mg/mL.', pnf: true, mapmh: true, src: [0, 3] },
    { name: 'Fluphenazine decanoate', id: 'fluphenazine', section: 'Antipsychotics', forms: ['25 mg/mL, 1 mL ampul and 10 mL vial (IM)'], note: 'Specialist use (PNF note 1). MAP-MH: 25 mg/mL, 1 mL ampul.', pnf: true, mapmh: true, src: [0, 3] },
    { name: 'Haloperidol', id: 'haloperidol', section: 'Antipsychotics', forms: ['2, 5 and 10 mg tablet', '5 mg/mL, 1 mL ampul (IM)', '50 mg/mL, 1 mL oily ampul as decanoate (IM)'], note: 'Specialist use (PNF note 1). MAP-MH: 5 mg tablet, 5 mg/mL ampul.', pnf: true, mapmh: true, src: [0, 3] },
    { name: 'Olanzapine', id: 'olanzapine', section: 'Antipsychotics', forms: ['5 and 10 mg tablet', '10 mg ODT'], note: 'Specialist use; limited indications (PNF notes 1, 2). MAP-MH: 10 mg tablet and ODT.', pnf: true, mapmh: true, src: [0, 3] },
    { name: 'Paliperidone palmitate', id: 'paliperidone', section: 'Antipsychotics', forms: ['50 mg/0.5 mL, 75 mg/0.75 mL, 100 mg/mL and 150 mg/1.5 mL prolonged-release suspension for injection (IM)'], note: 'MAP-MH: 100 and 150 mg prefilled syringe.', pnf: true, mapmh: true, src: [0, 3] },
    { name: 'Quetiapine', id: 'quetiapine', section: 'Antipsychotics', forms: ['25, 100, 200 and 300 mg tablet'], note: 'MAP-MH: 200 mg tablet.', pnf: true, mapmh: true, src: [0, 3] },
    { name: 'Risperidone', id: 'risperidone', section: 'Antipsychotics', forms: ['1, 2, 3 and 4 mg tablet', '1 and 2 mg ODT', '1 mg/mL oral solution', '25 and 37.5 mg MR powder for suspension (IM)', '50 mg prolonged-release powder for suspension (IM)'], note: 'PNF warning: not for dementia-related psychosis. MAP-MH: 2 mg tablet and ODT.', pnf: true, mapmh: true, src: [0, 3] },

    { name: 'Escitalopram', id: 'escitalopram', section: 'Antidepressants', forms: ['10 mg tablet'], note: 'MAP-MH: 10 mg tablet.', pnf: true, mapmh: true, src: [0, 3] },
    { name: 'Fluoxetine', id: 'fluoxetine', section: 'Antidepressants', forms: ['20 mg dispersible tablet or capsule'], note: 'Specialist use (PNF note 1). MAP-MH: 20 mg capsule.', pnf: true, mapmh: true, src: [0, 3] },
    { name: 'Sertraline', id: 'sertraline', section: 'Antidepressants', forms: ['50 mg tablet'], note: 'MAP-MH: 50 mg tablet.', pnf: true, mapmh: true, src: [0, 3] },

    { name: 'Lithium carbonate', id: 'lithium', section: 'Mood stabilizers and antiepileptics', forms: ['450 mg MR tablet'], note: 'Specialist use (PNF note 1). MAP-MH: 450 mg MR tablet.', pnf: true, mapmh: true, src: [0, 3] },
    { name: 'Valproate (divalproex sodium; sodium valproate; valproic acid)', id: 'valproate', section: 'Mood stabilizers and antiepileptics', forms: ['Divalproex sodium 250 and 500 mg tablet; 250 and 500 mg ER tablet', 'Sodium valproate + valproic acid 500 mg controlled-release tablet', 'Sodium valproate 200 mg/5 mL syrup', 'Valproic acid 250 mg/5 mL syrup; 500 mg/5 mL IV infusion'], note: 'MAP-MH: 250 mg tablet, 250 mg/5 mL syrup, 500 mg MR tablet.', pnf: true, mapmh: true, src: [0, 3] },
    { name: 'Carbamazepine', id: 'carbamazepine', section: 'Mood stabilizers and antiepileptics', forms: ['200 mg tablet', '200 and 400 mg MR tablet', '100 mg/5 mL syrup'], note: 'MAP-MH: 200 mg tablet.', pnf: true, mapmh: true, src: [0, 3] },
    { name: 'Lamotrigine', id: 'lamotrigine', section: 'Mood stabilizers and antiepileptics', forms: ['50 and 100 mg tablet'], note: 'MAP-MH: 100 mg tablet.', pnf: true, mapmh: true, src: [0, 3] },
    { name: 'Oxcarbazepine', id: 'oxcarbazepine', section: 'Mood stabilizers and antiepileptics', forms: ['300 and 600 mg tablet', '60 mg/mL oral suspension'], note: '', pnf: true, mapmh: false, src: [0] },
    { name: 'Topiramate', id: 'topiramate', section: 'Mood stabilizers and antiepileptics', forms: ['25, 50 and 100 mg tablet'], note: '', pnf: true, mapmh: false, src: [0] },
    { name: 'Gabapentin', id: 'gabapentin', section: 'Mood stabilizers and antiepileptics', forms: ['100 and 300 mg capsule'], note: '', pnf: true, mapmh: false, src: [0] },
    { name: 'Levetiracetam', id: 'levetiracetam', section: 'Mood stabilizers and antiepileptics', forms: ['250, 500, 750 mg and 1 g tablet', '100 mg/mL oral solution', '100 mg/mL concentrate for IV infusion'], note: '', pnf: true, mapmh: false, src: [0] },
    { name: 'Phenytoin', id: 'phenytoin', section: 'Mood stabilizers and antiepileptics', forms: ['100 mg capsule', '30 mg/5 mL and 125 mg/5 mL suspension', '50 mg/mL ampul (IV)'], note: '', pnf: true, mapmh: false, src: [0] },

    { name: 'Alprazolam', id: 'alprazolam', section: 'Anxiolytics, sedatives and hypnotics', forms: ['250 mcg, 500 mcg and 1 mg tablet'], note: 'Dangerous drug: DOH yellow prescription, S2 licence, no refill.', pnf: true, mapmh: false, src: [0] },
    { name: 'Bromazepam', id: null, section: 'Anxiolytics, sedatives and hypnotics', forms: ['1.5 mg tablet'], note: 'Dangerous drug: DOH yellow prescription, S2 licence, no refill.', pnf: true, mapmh: false, src: [0] },
    { name: 'Clonazepam', id: 'clonazepam', section: 'Anxiolytics, sedatives and hypnotics', forms: ['500 mcg and 2 mg tablet'], note: 'Dangerous drug: DOH yellow prescription, S2 licence, no refill.', pnf: true, mapmh: false, src: [0] },
    { name: 'Diazepam', id: 'diazepam', section: 'Anxiolytics, sedatives and hypnotics', forms: ['5 mg tablet', '5 mg/mL, 2 mL ampul (IM, IV)'], note: 'Dangerous drug: DOH yellow prescription, S2 licence; tablet no refill. Specialist use (PNF note 1).', pnf: true, mapmh: false, src: [0] },
    { name: 'Midazolam', id: 'midazolam', section: 'Anxiolytics, sedatives and hypnotics', forms: ['15 mg tablet', '1 mg/mL and 5 mg/mL ampul or vial (IM, IV)'], note: 'Dangerous drug: DOH yellow prescription, S2 licence; tablet no refill.', pnf: true, mapmh: false, src: [0] },
    { name: 'Phenobarbital', id: 'phenobarbital', section: 'Anxiolytics, sedatives and hypnotics', forms: ['15, 30, 60 and 90 mg tablet', '120 mg/mL (130 mg/mL) ampul (IM, IV)'], note: 'Dangerous drug: DOH yellow prescription, S2 licence; tablet no refill.', pnf: true, mapmh: false, src: [0] },
    { name: 'Zolpidem', id: 'zolpidem', section: 'Anxiolytics, sedatives and hypnotics', forms: ['10 mg tablet'], note: 'Dangerous drug: DOH yellow prescription, S2 licence, no refill.', pnf: true, mapmh: false, src: [0] },
    { name: 'Hydroxyzine', id: 'hydroxyzine', section: 'Anxiolytics, sedatives and hypnotics', forms: ['25 mg tablet', '2 mg/mL syrup'], note: '', pnf: true, mapmh: false, src: [0] },
    { name: 'Propranolol', id: 'propranolol', section: 'Anxiolytics, sedatives and hypnotics', forms: ['10 and 40 mg tablet'], note: 'Listed for general use; no psychiatric note in the PNF.', pnf: true, mapmh: false, src: [0] },

    { name: 'Methylphenidate', id: 'methylphenidate', section: 'ADHD', forms: ['10 mg tablet', '18, 27 and 36 mg MR tablet', '20 mg MR capsule'], note: 'Dangerous drug: DOH yellow prescription, S2 licence. Specialist use; limited indications (PNF notes 1, 2).', pnf: true, mapmh: false, src: [0] },

    { name: 'Donepezil', id: 'donepezil', section: 'Dementia', forms: ['5 and 10 mg tablet or ODT', '23 mg film-coated tablet (added 2025, DOH-DC 2024-0498)'], note: 'MAP-MH: 10 mg tablet.', pnf: true, mapmh: true, src: [0, 2, 3] },
    { name: 'Memantine', id: 'memantine', section: 'Dementia', forms: ['5 and 10 mg film-coated tablet'], note: '', pnf: true, mapmh: false, src: [0] },
    { name: 'Rivastigmine', id: 'rivastigmine', section: 'Dementia', forms: ['1.5, 3 and 6 mg capsule'], note: '', pnf: true, mapmh: false, src: [0] },

    { name: 'Biperiden', id: 'biperiden', section: 'Side-effect and emergency medicines', forms: ['2 mg tablet', '5 mg/mL, 1 mL ampul (IM, IV)'], note: 'MAP-MH: 2 mg tablet.', pnf: true, mapmh: true, src: [0, 3] },
    { name: 'Diphenhydramine', id: 'diphenhydramine', section: 'Side-effect and emergency medicines', forms: ['25 and 50 mg capsule', '12.5 mg/5 mL syrup', '50 mg/mL, 1 mL ampul (IM, IV)'], note: 'MAP-MH: 50 mg/mL ampul.', pnf: true, mapmh: true, src: [0, 3] },
    { name: 'Bromocriptine', id: 'bromocriptine', section: 'Side-effect and emergency medicines', forms: ['2.5 mg tablet'], note: 'Specialist use; limited indications (PNF notes 1, 2).', pnf: true, mapmh: false, src: [0] },
    { name: 'Flumazenil', id: 'flumazenil', section: 'Side-effect and emergency medicines', forms: ['100 mcg/mL, 5 mL ampul (slow IV, IV infusion)'], note: 'Specialist use; limited indications (PNF notes 1, 2).', pnf: true, mapmh: false, src: [0] },
    { name: 'Physostigmine', id: 'physostigmine', section: 'Side-effect and emergency medicines', forms: ['1 mg/mL, 2 mL ampul (IM, IV)'], note: 'Specialist use; limited indications (PNF notes 1, 2).', pnf: true, mapmh: false, src: [0] },
    { name: 'Ketamine', id: 'ketamine', section: 'Side-effect and emergency medicines', forms: ['50 mg/mL, 10 mL vial (IM, IV)'], note: 'Listed as an anaesthetic. Dangerous drug: DOH yellow prescription, S2 licence. Specialist use (PNF note 1).', pnf: true, mapmh: false, src: [0] },

    { name: 'Naltrexone', id: 'naltrexone', section: 'Substance use and smoking cessation', forms: ['50 mg tablet'], note: '', pnf: true, mapmh: false, src: [0] },
    { name: 'Naloxone', id: 'naloxone', section: 'Substance use and smoking cessation', forms: ['400 mcg/mL, 1 mL ampul (IM, IV, SC)'], note: 'Specialist use; limited indications (PNF notes 1, 2).', pnf: true, mapmh: false, src: [0] },
    { name: 'Clonidine', id: 'clonidine', section: 'Substance use and smoking cessation', forms: ['75 and 150 mcg tablet', '150 mcg/mL, 1 mL ampul (IV)'], note: 'Listed for general use.', pnf: true, mapmh: false, src: [0] },
    { name: 'Thiamine', id: 'thiamine', section: 'Substance use and smoking cessation', forms: ['100 and 300 mg tablet', '100 mg/mL, 1 mL and 10 mL ampul or vial (IM, IV)'], note: '', pnf: true, mapmh: false, src: [0] },
    { name: 'Nicotine', id: 'nicotine', section: 'Substance use and smoking cessation', forms: ['1 and 2 mg pastille', '1 and 2 mg gum', '7, 14 and 21 mg patch'], note: '', pnf: true, mapmh: false, src: [0] },
    { name: 'Varenicline', id: 'varenicline', section: 'Substance use and smoking cessation', forms: ['0.5 and 1 mg tablet'], note: '', pnf: true, mapmh: false, src: [0] }
  ]
};

/* General medicines that are in the PNF but are not psychiatric items, so they are not on the #/ph page.
   Used for the PNF line on drug pages and the "In the PNF" chip (read from the PNF EML, 23 Dec 2026). */
window.PH_FORMULARY.general = {
  metformin: { forms: ['500 mg and 850 mg tablet'] },
  metoprolol: { forms: ['50 mg and 100 mg tablet'] },
  atenolol: { forms: ['50 mg and 100 mg tablet'] },
  amlodipine: { forms: ['5 mg and 10 mg tablet'] },
  verapamil: { forms: ['80 mg tablet', '240 mg MR tablet', '2.5 mg/mL, 2 mL ampul (IV)'] },
  nimodipine: { forms: ['30 mg tablet'] },
  'carbidopa-levodopa': { forms: ['levodopa 100 mg + carbidopa 25 mg tablet', 'levodopa 250 mg + carbidopa 25 mg tablet', 'levodopa 200 mg + carbidopa 50 mg ER tablet'] },
  tramadol: { forms: ['50 mg capsule', '50 mg dispersible tablet', '100 mg, 150 mg and 200 mg MR tablet', '50 mg/mL, 1 mL and 2 mL ampul (IM, IV, SC)'], note: 'Specialist use (PNF note 1).' },
  'n-acetylcysteine': { forms: ['600 mg effervescent tablet', '100 mg and 200 mg sachet', '100 mg/5 mL granules for suspension', '200 mg/mL, 10 mL ampul and 25 mL bottle (IV infusion)', '100 mg/mL, 3 mL ampul (inhalation)'], note: 'The 10 mL ampul is for specialist use, limited indications (PNF notes 1, 2).' },
  phenylephrine: { forms: ['2.5% eye drops, 5 mL'], note: 'Eye drops only; no injection for priapism is listed.' },
  dantrolene: { forms: ['25 mg and 50 mg capsule', '20 mg vial with mannitol 3 g, for reconstitution with 60 mL sterile water (IV)'], note: 'Specialist use (PNF note 1); the vial also has limited indications (PNF note 2).' },
  ondansetron: { forms: ['8 mg tablet', '2 mg/mL, 2 mL and 4 mL ampul (IM, IV)'], note: 'Specialist use; limited indications (PNF notes 1, 2).' },
  morphine: { forms: ['10, 20 and 30 mg tablet/capsule', '10, 30 and 60 mg MR tablet', '10 mg/mL, 1 mL ampul (IM, IV, SC)', '16 mg/mL, 1 mL ampul (IM, IV)'], note: 'Dangerous drug: DOH yellow prescription form (PNF note A1).' },
  fentanyl: { forms: ['100, 200, 300 and 400 mcg sublingual tablet', '50 mcg/mL, 2 mL and 10 mL ampul (IV)'], note: 'Dangerous drug: DOH yellow prescription form (PNF note A1). No patch is listed.' },
  levothyroxine: { forms: ['50, 100 and 150 mcg tablet'] },
  lidocaine: { forms: ['1%, 20 mL ampul', '2% (20 mg/mL), 2, 5, 20 and 50 mL ampul/vial (IM, IV)', '2%, 5 mL and 50 mL vial (epidural, local infiltration)', '2%, 1.8 mL carpule with epinephrine', '10% spray, 50 mL'], note: 'Specialist use; limited indications (PNF notes 1, 2). No patch is listed.' },
  dextromethorphan: { forms: ['10 mg tablet'], note: 'Limited indications (PNF note 2).' }
};
