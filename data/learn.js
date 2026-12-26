/* PsychDrugs Learn content, read by js/learn.js.
   Drafts written by Claude from the reviewed drug entries in data/drugs.js; every item carries its sources.
   status: "draft" shows a Draft tag on the web and is left out of store builds (tools/build_www.js --release).
   Only Isay sets status "reviewed" and the reviewed date. Never copy text or mnemonics from textbooks here.
   depots[].pnf = the depot form itself is in the Philippine National Formulary (checked against data/ph-formulary.js). */
window.PD_LEARN = {
 "classes": {
  "antipsychotics": {
   "status": "reviewed",
   "reviewed": "2026-12-26",
   "boxed": {
    "shared": "Most antipsychotics carry a boxed warning for **higher death rates in elderly people with dementia-related psychosis**.",
    "exceptions": [
     {
      "drugs": [
       "aripiprazole",
       "brexpiprazole",
       "cariprazine",
       "lumateperone",
       "lurasidone",
       "quetiapine"
      ],
      "text": "Also boxed for **suicidal thoughts and behaviour** in young people, mostly tied to antidepressant use or the depression indication."
     },
     {
      "drugs": [
       "clozapine"
      ],
      "text": "Also boxed for **severe neutropenia**, orthostatic hypotension with bradycardia and syncope, seizures, and myocarditis, pericarditis and cardiomyopathy."
     },
     {
      "drugs": [
       "droperidol"
      ],
      "text": "Boxed for **QT prolongation and torsades de pointes**, with an ECG before every dose. Its label has no boxed dementia warning."
     },
     {
      "drugs": [
       "thioridazine"
      ],
      "text": "Also boxed for **dose-related QTc prolongation**, torsades and sudden death; reserved for schizophrenia that has failed other antipsychotics."
     },
     {
      "drugs": [
       "olanzapine"
      ],
      "text": "The pamoate depot (Relprevv) is also boxed for **post-injection delirium/sedation syndrome**."
     },
     {
      "drugs": [
       "loxapine"
      ],
      "text": "The inhaled form is also boxed for **bronchospasm**."
     },
     {
      "drugs": [
       "pimavanserin"
      ],
      "text": "Its dementia warning makes one exception: hallucinations and delusions related to **Parkinson disease**."
     }
    ],
    "none": [
     "amisulpride",
     "flupenthixol",
     "levomepromazine",
     "pimozide",
     "xanomeline-trospium",
     "zuclopenthixol"
    ],
    "sources": [
     {
      "label": "Clozaril prescribing information (FDA label)",
      "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/019758Orig1s107lbl.pdf"
     },
     {
      "label": "Droperidol Injection USP, American Regent (DailyMed), label updated March 2023",
      "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=147e033d-d997-4ef6-8bb5-a9ba372590b2"
     },
     {
      "label": "Seroquel prescribing information (DailyMed)",
      "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=0584dda8-bc3c-48fe-1a90-79608f78e8a0"
     },
     {
      "label": "Zyprexa Relprevv prescribing information (FDA label)",
      "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/022173s043lbl022173s040lbl.pdf"
     }
    ]
   },
   "mustKnow": [
    {
     "id": "ap-mk-01",
     "title": "Boxed warning in dementia",
     "text": "Most antipsychotics carry a boxed warning for {{higher death rates}} in elderly people with {{dementia-related psychosis}}.",
     "drugs": [
      "haloperidol",
      "risperidone",
      "olanzapine",
      "quetiapine"
     ],
     "sources": [
      {
       "label": "Haldol and Haldol Decanoate prescribing information (FDA label)",
       "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2019/015923s095,018701s073lbl.pdf"
      },
      {
       "label": "Risperdal tablets, oral solution and M-Tab prescribing information (FDALabel)",
       "url": "https://nctr-crs.fda.gov/fdalabel/services/spl/set-ids/701e1cd8-2868-4d29-85a9-a2212c88165f/spl-doc"
      },
      {
       "label": "Zyprexa, Zyprexa Zydis and Zyprexa IntraMuscular prescribing information (FDA label)",
       "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/20592s079lbl.pdf"
      },
      {
       "label": "Seroquel prescribing information (DailyMed)",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=0584dda8-bc3c-48fe-1a90-79608f78e8a0"
      }
     ]
    },
    {
     "id": "ap-mk-02",
     "title": "Partial agonists and akathisia",
     "text": "Aripiprazole, {{brexpiprazole}} and {{cariprazine}} are D2 partial agonists. Watch for {{akathisia}}, which is common with aripiprazole and is the main problem with cariprazine; brexpiprazole causes less of it than aripiprazole.",
     "drugs": [
      "aripiprazole",
      "brexpiprazole",
      "cariprazine"
     ],
     "sources": [
      {
       "label": "Abilify tablets prescribing information (Otsuka)",
       "url": "https://otsuka-us.com/media/static/Abilify-PI.pdf"
      },
      {
       "label": "Rexulti prescribing information (FDA, revised 4/2026)",
       "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/205422s017lbl.pdf"
      },
      {
       "label": "Vraylar prescribing information (AbbVie, revised 12/2025)",
       "url": "https://www.rxabbvie.com/pdf/vraylar_pi.pdf"
      }
     ]
    },
    {
     "id": "ap-mk-03",
     "title": "Potency shapes first-generation effects",
     "text": "High-potency first-generation drugs such as haloperidol lean towards {{EPS}}. Low-potency drugs such as chlorpromazine lean towards {{sedation}} and {{low blood pressure}}.",
     "drugs": [
      "haloperidol",
      "chlorpromazine"
     ],
     "sources": [
      {
       "label": "Haldol and Haldol Decanoate prescribing information (FDA label)",
       "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2019/015923s095,018701s073lbl.pdf"
      },
      {
       "label": "Chlorpromazine hydrochloride tablets label, DailyMed (updated Jan 2026)",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=9e8cebc0-7fcf-dca8-e053-2a95a90a3369"
      }
     ]
    },
    {
     "id": "ap-mk-04",
     "title": "Prolactin high and low",
     "text": "{{Risperidone}} and paliperidone are rated high for prolactin, as are haloperidol and amisulpride. {{Aripiprazole}}, clozapine and {{quetiapine}} are rated none or minimal.",
     "drugs": [
      "risperidone",
      "paliperidone",
      "haloperidol",
      "amisulpride",
      "aripiprazole",
      "clozapine",
      "quetiapine"
     ],
     "sources": [
      {
       "label": "Risperdal tablets, oral solution and M-Tab prescribing information (FDALabel)",
       "url": "https://nctr-crs.fda.gov/fdalabel/services/spl/set-ids/701e1cd8-2868-4d29-85a9-a2212c88165f/spl-doc"
      },
      {
       "label": "Invega extended-release tablets prescribing information (DailyMed)",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=7b8e5b26-b9e4-4704-921b-3c3c0d159916"
      },
      {
       "label": "Abilify tablets prescribing information (Otsuka)",
       "url": "https://otsuka-us.com/media/static/Abilify-PI.pdf"
      },
      {
       "label": "Seroquel prescribing information (DailyMed)",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=0584dda8-bc3c-48fe-1a90-79608f78e8a0"
      }
     ]
    },
    {
     "id": "ap-mk-05",
     "title": "Weight and metabolic checks",
     "text": "{{Clozapine}} and {{olanzapine}} are rated high for weight and metabolic effects, while lurasidone and ziprasidone are rated low. For several, such as quetiapine and risperidone, glucose and lipids are checked at {{baseline, 12 weeks, then yearly}}; weight is checked more often with olanzapine.",
     "drugs": [
      "clozapine",
      "olanzapine",
      "lurasidone",
      "ziprasidone",
      "risperidone",
      "quetiapine"
     ],
     "sources": [
      {
       "label": "Clozaril prescribing information (FDA label)",
       "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/019758Orig1s107lbl.pdf"
      },
      {
       "label": "Zyprexa, Zyprexa Zydis and Zyprexa IntraMuscular prescribing information (FDA label)",
       "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/20592s079lbl.pdf"
      },
      {
       "label": "Latuda prescribing information (revised 1/2025)",
       "url": "https://www.latuda.com/LatudaPrescribingInformation.pdf"
      },
      {
       "label": "Geodon prescribing information (FDA, revised 1/2025)",
       "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2025/020825s065%2C020919s053lbl.pdf"
      }
     ]
    },
    {
     "id": "ap-mk-06",
     "title": "Highest QTc rating group",
     "text": "{{Ziprasidone}}, {{thioridazine}}, pimozide and droperidol are the antipsychotics rated high for QTc.",
     "drugs": [
      "ziprasidone",
      "thioridazine",
      "pimozide",
      "droperidol"
     ],
     "sources": [
      {
       "label": "Geodon prescribing information (FDA, revised 1/2025)",
       "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2025/020825s065%2C020919s053lbl.pdf"
      },
      {
       "label": "Thioridazine tablets label, DailyMed (Mylan, revised 1/2025)",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=56b3f4c2-52af-4947-b225-6808ae9f26f5"
      },
      {
       "label": "Pimozide tablets USP prescribing information (Par), DailyMed, revised 6/2026",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=70b079e2-a1f7-4a93-8685-d60a4d7c1280"
      },
      {
       "label": "Droperidol Injection USP, American Regent (DailyMed), label updated March 2023",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=147e033d-d997-4ef6-8bb5-a9ba372590b2"
      }
     ]
    },
    {
     "id": "ap-mk-07",
     "title": "Clozapine role and risks",
     "text": "Clozapine is the proven drug for {{treatment-resistant}} schizophrenia and lowers suicidal behaviour. It needs {{ANC}} monitoring and also carries boxed warnings for orthostasis with bradycardia, seizures and {{myocarditis}}.",
     "drugs": [
      "clozapine"
     ],
     "sources": [
      {
       "label": "Clozaril prescribing information (FDA label)",
       "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/019758Orig1s107lbl.pdf"
      },
      {
       "label": "FDA removes the clozapine REMS (Drug Safety Communication)",
       "url": "https://www.fda.gov/drugs/drug-safety-communications/fda-removes-risk-evaluation-and-mitigation-strategy-rems-program-antipsychotic-drug-clozapine"
      }
     ]
    },
    {
     "id": "ap-mk-08",
     "title": "Smoking changes drug levels",
     "text": "Smoking speeds CYP1A2 clearance of {{clozapine}} and {{olanzapine}}. Levels {{rise}} when a patient stops smoking, for example on a smoke-free ward.",
     "drugs": [
      "clozapine",
      "olanzapine"
     ],
     "sources": [
      {
       "label": "Clozaril prescribing information (FDA label)",
       "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/019758Orig1s107lbl.pdf"
      },
      {
       "label": "Zyprexa, Zyprexa Zydis and Zyprexa IntraMuscular prescribing information (FDA label)",
       "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/20592s079lbl.pdf"
      }
     ]
    },
    {
     "id": "ap-mk-09",
     "title": "Long-acting injection rules differ",
     "text": "Olanzapine pamoate needs at least {{3 hours}} of observation after every injection. Risperidone Consta needs oral cover for {{3 weeks}}, while paliperidone palmitate needs {{no oral overlap}}.",
     "drugs": [
      "olanzapine",
      "risperidone",
      "paliperidone"
     ],
     "sources": [
      {
       "label": "Zyprexa Relprevv prescribing information (FDA label)",
       "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/022173s043lbl022173s040lbl.pdf"
      },
      {
       "label": "Risperdal Consta prescribing information (DailyMed)",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=bb34ee82-d2c2-43b8-ba21-2825c0954691"
      },
      {
       "label": "Invega Sustenna prescribing information (FDA label)",
       "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2024/022264s037lbl.pdf"
      }
     ]
    },
    {
     "id": "ap-mk-10",
     "title": "Food and route rules",
     "text": "Take {{ziprasidone}} and {{lurasidone}} with food. {{Asenapine}} tablets go under the tongue, because very little is absorbed if it is swallowed.",
     "drugs": [
      "ziprasidone",
      "lurasidone",
      "asenapine"
     ],
     "sources": [
      {
       "label": "Geodon prescribing information (FDA, revised 1/2025)",
       "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2025/020825s065%2C020919s053lbl.pdf"
      },
      {
       "label": "Latuda prescribing information (revised 1/2025)",
       "url": "https://www.latuda.com/LatudaPrescribingInformation.pdf"
      },
      {
       "label": "Saphris prescribing information (AbbVie, revised 1/2025)",
       "url": "https://www.rxabbvie.com/pdf/saphris_pi.pdf"
      }
     ]
    }
   ],
   "tags": [
    {
     "label": "Partial agonists",
     "drugs": [
      "aripiprazole",
      "brexpiprazole",
      "cariprazine"
     ]
    },
    {
     "label": "Butyrophenones",
     "drugs": [
      "haloperidol",
      "droperidol"
     ]
    },
    {
     "label": "Phenothiazines",
     "drugs": [
      "chlorpromazine",
      "fluphenazine",
      "levomepromazine",
      "perphenazine",
      "prochlorperazine",
      "thioridazine",
      "trifluoperazine"
     ]
    },
    {
     "label": "Thioxanthenes",
     "drugs": [
      "flupenthixol",
      "thiothixene",
      "zuclopenthixol"
     ]
    }
   ],
   "familyRule": "As a tendency, **high-potency** first-generation drugs cause more EPS and less sedation, and **low-potency** ones cause more sedation and less EPS. There are exceptions.",
   "receptors": [
    {
     "target": "D2 block, movement pathway",
     "effect": "EPS",
     "dim": "eps",
     "note": "Potent D2 blockers such as haloperidol and fluphenazine show this most.",
     "sources": [
      {
       "label": "Haldol and Haldol Decanoate prescribing information (FDA label)",
       "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2019/015923s095,018701s073lbl.pdf"
      },
      {
       "label": "Fluphenazine hydrochloride tablets (DailyMed)",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=85720b55-3419-4e2c-95dd-22eec035d6f1"
      },
      {
       "label": "Prochlorperazine maleate tablets label, DailyMed (updated 10/2025)",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=86ac7223-b840-bc0c-e053-2991aa0a32f2"
      }
     ]
    },
    {
     "target": "D2 block, prolactin",
     "effect": "Raised prolactin",
     "dim": "prolactin",
     "note": "Prominent with haloperidol.",
     "sources": [
      {
       "label": "Haldol and Haldol Decanoate prescribing information (FDA label)",
       "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2019/015923s095,018701s073lbl.pdf"
      },
      {
       "label": "Prochlorperazine maleate tablets label, DailyMed (updated 10/2025)",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=86ac7223-b840-bc0c-e053-2991aa0a32f2"
      }
     ]
    },
    {
     "target": "Partial or low D2 occupancy",
     "effect": "Little prolactin rise, usually less EPS",
     "dim": null,
     "note": "Aripiprazole is a partial agonist; clozapine occupies few D2 receptors. Akathisia still occurs with partial agonists.",
     "sources": [
      {
       "label": "Abilify tablets prescribing information (Otsuka)",
       "url": "https://otsuka-us.com/media/static/Abilify-PI.pdf"
      },
      {
       "label": "Clozaril prescribing information (FDA label)",
       "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/019758Orig1s107lbl.pdf"
      }
     ]
    },
    {
     "target": "Histamine H1 block",
     "effect": "Sedation",
     "dim": "sedation",
     "note": "With olanzapine it is also linked to appetite and weight gain.",
     "sources": [
      {
       "label": "Zyprexa, Zyprexa Zydis and Zyprexa IntraMuscular prescribing information (FDA label)",
       "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/20592s079lbl.pdf"
      },
      {
       "label": "Haldol and Haldol Decanoate prescribing information (FDA label)",
       "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2019/015923s095,018701s073lbl.pdf"
      },
      {
       "label": "Seroquel prescribing information (DailyMed)",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=0584dda8-bc3c-48fe-1a90-79608f78e8a0"
      }
     ]
    },
    {
     "target": "Alpha-1 block",
     "effect": "Orthostatic hypotension",
     "dim": "ortho",
     "note": "This is why iloperidone is titrated.",
     "sources": [
      {
       "label": "Fanapt prescribing information, DailyMed, revised 5/2026",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=33f60b40-3fca-11de-8f56-0002a5d5c51b"
      },
      {
       "label": "Haldol and Haldol Decanoate prescribing information (FDA label)",
       "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2019/015923s095,018701s073lbl.pdf"
      },
      {
       "label": "Zyprexa, Zyprexa Zydis and Zyprexa IntraMuscular prescribing information (FDA label)",
       "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/20592s079lbl.pdf"
      }
     ]
    },
    {
     "target": "Muscarinic block",
     "effect": "Anticholinergic effects",
     "dim": "ach",
     "note": "Little of it with haloperidol, more with olanzapine.",
     "sources": [
      {
       "label": "Zyprexa, Zyprexa Zydis and Zyprexa IntraMuscular prescribing information (FDA label)",
       "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/20592s079lbl.pdf"
      },
      {
       "label": "Haldol and Haldol Decanoate prescribing information (FDA label)",
       "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2019/015923s095,018701s073lbl.pdf"
      }
     ]
    }
   ],
   "depots": [
    {
     "drug": "aripiprazole",
     "every": "Monthly to every 2 months, by product",
     "cover": "Oral 14 or 21 days, or a one-day start",
     "extra": "If never on aripiprazole, confirm oral tolerability first",
     "sources": [
      {
       "label": "Abilify Maintena prescribing information (DailyMed)",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=ee49f3b1-1650-47ff-9fb1-ea53fe0b92b6"
      },
      {
       "label": "Abilify Maintena and Abilify Asimtufii prescribing information (FDA label)",
       "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/202971s018,217006s001lbl.pdf"
      },
      {
       "label": "Aristada prescribing information (DailyMed)",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=17a8d11b-73b0-4833-a0b4-cf1ef85edefb"
      }
     ],
     "pnf": true
    },
    {
     "drug": "flupenthixol",
     "every": "Usually every 2 to 4 weeks",
     "cover": "Withdraw oral over several days",
     "extra": "20 mg test dose first if depot-naive",
     "sources": [
      {
       "label": "Depixol Low Volume Injection SmPC, UK (EMC)",
       "url": "https://www.medicines.org.uk/emc/product/996/smpc"
      },
      {
       "label": "Philippine FDA drug product verification list (Fluanxol Depot, DR-XY3945)",
       "url": "https://verification.fda.gov.ph/ALL_DrugProductslist.php?start=4081"
      }
     ],
     "pnf": true
    },
    {
     "drug": "fluphenazine",
     "every": "Usually every 2 to 4 weeks",
     "cover": "No fixed overlap; taper oral by response",
     "extra": "Contraindicated under 12 years",
     "sources": [
      {
       "label": "Fluphenazine decanoate injection (DailyMed)",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=8d7ba627-cf3f-4b94-aee8-8b44cc9400be"
      },
      {
       "label": "Fluphenazine decanoate injection, Fresenius Kabi (prescribing information)",
       "url": "https://www.drugs.com/pro/fluphenazine-injection.html"
      }
     ],
     "pnf": true
    },
    {
     "drug": "haloperidol",
     "every": "Usually every 4 weeks",
     "cover": "No fixed oral overlap in the label",
     "extra": "First injection at most 100 mg",
     "sources": [
      {
       "label": "Haldol and Haldol Decanoate prescribing information (FDA label)",
       "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2019/015923s095,018701s073lbl.pdf"
      },
      {
       "label": "Haloperidol decanoate injection (DailyMed)",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=f9876b88-3caa-4c08-9a59-9b4a455e101d"
      }
     ],
     "pnf": true
    },
    {
     "drug": "olanzapine",
     "every": "Every 2 or 4 weeks",
     "cover": "No oral overlap required",
     "extra": "Observe for at least 3 hours after every injection",
     "sources": [
      {
       "label": "Zyprexa Relprevv prescribing information (FDA label)",
       "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/022173s043lbl022173s040lbl.pdf"
      }
     ]
    },
    {
     "drug": "paliperidone",
     "every": "Monthly, 3-monthly or 6-monthly by product",
     "cover": "No oral overlap needed",
     "extra": "Injections not recommended if CrCl is under 50",
     "sources": [
      {
       "label": "Invega Sustenna prescribing information (FDA label)",
       "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2024/022264s037lbl.pdf"
      },
      {
       "label": "Invega Trinza prescribing information (FDA label)",
       "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2025/207946s017lbl.pdf"
      },
      {
       "label": "Invega Hafyera prescribing information (FDA label)",
       "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2025/022264s038lbl.pdf"
      }
     ],
     "pnf": true
    },
    {
     "drug": "risperidone",
     "every": "2 weeks to 2 months, by product",
     "cover": "Consta 3 weeks, Rykindo 7 days, rest none",
     "extra": "Confirm oral tolerability first if never taken",
     "sources": [
      {
       "label": "Risperdal Consta prescribing information (DailyMed)",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=bb34ee82-d2c2-43b8-ba21-2825c0954691"
      },
      {
       "label": "Rykindo prescribing information (DailyMed)",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=58534c96-96f5-4c2e-a061-92d4506aee91"
      },
      {
       "label": "Perseris prescribing information (FDALabel)",
       "url": "https://nctr-crs.fda.gov/fdalabel/services/spl/set-ids/a4f21b1a-5691-4b14-a56d-651962d06f39/spl-doc"
      },
      {
       "label": "Uzedy prescribing information (Teva)",
       "url": "https://tevaproducts.tevapharm.com/globalassets/uzedy/prescribing-information.pdf"
      }
     ],
     "pnf": true
    },
    {
     "drug": "zuclopenthixol",
     "every": "Every 1 to 4 weeks",
     "cover": "Withdraw oral over several days",
     "extra": "100 mg test dose first if depot-naive",
     "sources": [
      {
       "label": "Clopixol Injection and Clopixol Conc (decanoate) SmPC, UK (EMC)",
       "url": "https://www.medicines.org.uk/emc/product/6414/smpc"
      }
     ]
    }
   ],
   "shortActing": [
    {
     "drug": "haloperidol",
     "text": "IM lactate for agitation: 2 to 5 mg, up to hourly if needed (often 4 to 8 hourly is enough), maximum 20 mg a day."
    },
    {
     "drug": "olanzapine",
     "text": "IM for agitation: 10 mg, up to 3 doses 2 to 4 hours apart; check for orthostasis and avoid with parenteral benzodiazepines."
    },
    {
     "drug": "ziprasidone",
     "text": "IM for agitation: 10 mg every 2 hours or 20 mg every 4 hours as needed, maximum 40 mg a day."
    },
    {
     "drug": "chlorpromazine",
     "text": "IM for acutely disturbed inpatients: 25 mg, then 25 to 50 mg after 1 hour if needed; watch blood pressure."
    },
    {
     "drug": "zuclopenthixol",
     "text": "Acetate (Acuphase, lasts 2 to 3 days) for acute psychosis: 50 to 150 mg IM; course limit 400 mg, 4 injections, 2 weeks."
    },
    {
     "drug": "levomepromazine",
     "text": "Injection for severe agitation: up to 50 mg per dose, repeatable every 6 to 8 hours."
    },
    {
     "drug": "prochlorperazine",
     "text": "IM for schizophrenia: 10 to 20 mg, may repeat every 2 to 4 hours; more than 3 or 4 doses are seldom needed."
    },
    {
     "drug": "droperidol",
     "text": "Approved only for surgical nausea and vomiting: maximum first dose 2.5 mg IM or slow IV, with an ECG before every dose."
    }
   ],
   "questions": [
    {
     "id": "ap-q-01",
     "pool": "pre",
     "mk": "ap-mk-04",
     "topic": "Prolactin: antipsychotics",
     "kind": "fact",
     "stem": "Which of these four raises prolactin the most?",
     "options": [
      {
       "t": "Risperidone",
       "drug": "risperidone"
      },
      {
       "t": "Aripiprazole",
       "drug": "aripiprazole"
      },
      {
       "t": "Quetiapine",
       "drug": "quetiapine"
      },
      {
       "t": "Clozapine",
       "drug": "clozapine"
      }
     ],
     "answer": 0,
     "why": "Risperidone is rated high for prolactin.",
     "whyNot": [
      "",
      "Aripiprazole is rated none or minimal.",
      "Quetiapine is rated none or minimal.",
      "Clozapine is rated none or minimal."
     ],
     "sources": [
      {
       "label": "Risperdal tablets, oral solution and M-Tab prescribing information (FDALabel)",
       "url": "https://nctr-crs.fda.gov/fdalabel/services/spl/set-ids/701e1cd8-2868-4d29-85a9-a2212c88165f/spl-doc"
      },
      {
       "label": "Abilify tablets prescribing information (Otsuka)",
       "url": "https://otsuka-us.com/media/static/Abilify-PI.pdf"
      },
      {
       "label": "Seroquel prescribing information (DailyMed)",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=0584dda8-bc3c-48fe-1a90-79608f78e8a0"
      },
      {
       "label": "Clozaril prescribing information (FDA label)",
       "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/019758Orig1s107lbl.pdf"
      }
     ],
     "cmp": "prolactin"
    },
    {
     "id": "ap-q-02",
     "pool": "pre",
     "mk": "ap-mk-01",
     "topic": "Boxed warnings: antipsychotics",
     "kind": "fact",
     "stem": "What does the boxed warning shared by most antipsychotics concern?",
     "options": [
      {
       "t": "Liver failure in young adults"
      },
      {
       "t": "Higher death rates in elderly people with dementia-related psychosis"
      },
      {
       "t": "Seizures in children"
      },
      {
       "t": "Kidney injury with long-term use"
      }
     ],
     "answer": 1,
     "why": "This is the shared boxed warning.",
     "whyNot": [
      "This is not the shared warning.",
      "",
      "Seizures are boxed for clozapine, not for the class.",
      "This is not a boxed warning for the class."
     ],
     "sources": [
      {
       "label": "Haldol and Haldol Decanoate prescribing information (FDA label)",
       "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2019/015923s095,018701s073lbl.pdf"
      },
      {
       "label": "Risperdal tablets, oral solution and M-Tab prescribing information (FDALabel)",
       "url": "https://nctr-crs.fda.gov/fdalabel/services/spl/set-ids/701e1cd8-2868-4d29-85a9-a2212c88165f/spl-doc"
      }
     ]
    },
    {
     "id": "ap-q-03",
     "pool": "pre",
     "mk": "ap-mk-05",
     "topic": "Weight: antipsychotics",
     "kind": "fact",
     "stem": "Which of these four is rated high for weight and metabolic effects?",
     "options": [
      {
       "t": "Lurasidone",
       "drug": "lurasidone"
      },
      {
       "t": "Aripiprazole",
       "drug": "aripiprazole"
      },
      {
       "t": "Olanzapine",
       "drug": "olanzapine"
      },
      {
       "t": "Haloperidol",
       "drug": "haloperidol"
      }
     ],
     "answer": 2,
     "why": "Olanzapine is rated high for weight and metabolic effects.",
     "whyNot": [
      "Lurasidone is rated low.",
      "Aripiprazole is rated low.",
      "",
      "Haloperidol is rated low."
     ],
     "sources": [
      {
       "label": "Zyprexa, Zyprexa Zydis and Zyprexa IntraMuscular prescribing information (FDA label)",
       "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/20592s079lbl.pdf"
      },
      {
       "label": "Latuda prescribing information (revised 1/2025)",
       "url": "https://www.latuda.com/LatudaPrescribingInformation.pdf"
      },
      {
       "label": "Abilify tablets prescribing information (Otsuka)",
       "url": "https://otsuka-us.com/media/static/Abilify-PI.pdf"
      },
      {
       "label": "Haldol and Haldol Decanoate prescribing information (FDA label)",
       "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2019/015923s095,018701s073lbl.pdf"
      }
     ],
     "cmp": "weight"
    },
    {
     "id": "ap-q-04",
     "pool": "pre",
     "mk": "ap-mk-07",
     "topic": "Clozapine: antipsychotics",
     "kind": "fact",
     "stem": "Which antipsychotic is the proven one for treatment-resistant schizophrenia?",
     "options": [
      {
       "t": "Risperidone",
       "drug": "risperidone"
      },
      {
       "t": "Quetiapine",
       "drug": "quetiapine"
      },
      {
       "t": "Haloperidol",
       "drug": "haloperidol"
      },
      {
       "t": "Clozapine",
       "drug": "clozapine"
      }
     ],
     "answer": 3,
     "why": "Clozapine is the one proven for treatment-resistant schizophrenia.",
     "whyNot": [
      "Risperidone is not the labelled drug for this.",
      "Quetiapine is not the labelled drug for this.",
      "Haloperidol is not the labelled drug for this.",
      ""
     ],
     "sources": [
      {
       "label": "Clozaril prescribing information (FDA label)",
       "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/019758Orig1s107lbl.pdf"
      }
     ]
    },
    {
     "id": "ap-q-05",
     "pool": "pre",
     "mk": "ap-mk-06",
     "topic": "QTc: antipsychotics",
     "kind": "fact",
     "stem": "Which of these four is rated highest for QTc?",
     "options": [
      {
       "t": "Aripiprazole",
       "drug": "aripiprazole"
      },
      {
       "t": "Ziprasidone",
       "drug": "ziprasidone"
      },
      {
       "t": "Lurasidone",
       "drug": "lurasidone"
      },
      {
       "t": "Risperidone",
       "drug": "risperidone"
      }
     ],
     "answer": 1,
     "why": "Ziprasidone is rated high for QTc.",
     "whyNot": [
      "Aripiprazole is rated none or minimal.",
      "",
      "Lurasidone is rated none or minimal.",
      "Risperidone is rated low."
     ],
     "sources": [
      {
       "label": "Geodon prescribing information (FDA, revised 1/2025)",
       "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2025/020825s065%2C020919s053lbl.pdf"
      },
      {
       "label": "Abilify tablets prescribing information (Otsuka)",
       "url": "https://otsuka-us.com/media/static/Abilify-PI.pdf"
      },
      {
       "label": "Latuda prescribing information (revised 1/2025)",
       "url": "https://www.latuda.com/LatudaPrescribingInformation.pdf"
      },
      {
       "label": "Risperdal tablets, oral solution and M-Tab prescribing information (FDALabel)",
       "url": "https://nctr-crs.fda.gov/fdalabel/services/spl/set-ids/701e1cd8-2868-4d29-85a9-a2212c88165f/spl-doc"
      }
     ],
     "cmp": "qtc"
    },
    {
     "id": "ap-q-06",
     "pool": "post",
     "mk": "ap-mk-01",
     "topic": "Boxed warnings: antipsychotics",
     "kind": "case",
     "stem": "A nurse reads the box for an 82-year-old with dementia-related psychosis who has a haloperidol order. What risk does it describe?",
     "options": [
      {
       "t": "A higher death rate"
      },
      {
       "t": "Severe neutropenia"
      },
      {
       "t": "Bronchospasm"
      },
      {
       "t": "Post-injection delirium"
      }
     ],
     "answer": 0,
     "why": "Haloperidol is boxed for increased mortality in elderly patients with dementia-related psychosis.",
     "whyNot": [
      "",
      "This is a clozapine boxed warning.",
      "This is boxed for inhaled loxapine.",
      "This is boxed for olanzapine pamoate."
     ],
     "sources": [
      {
       "label": "Haldol and Haldol Decanoate prescribing information (FDA label)",
       "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2019/015923s095,018701s073lbl.pdf"
      }
     ]
    },
    {
     "id": "ap-q-07",
     "pool": "post",
     "mk": "ap-mk-02",
     "topic": "Mechanism: antipsychotics",
     "kind": "fact",
     "stem": "Which of these is a D2 partial agonist?",
     "options": [
      {
       "t": "Risperidone",
       "drug": "risperidone"
      },
      {
       "t": "Olanzapine",
       "drug": "olanzapine"
      },
      {
       "t": "Cariprazine",
       "drug": "cariprazine"
      },
      {
       "t": "Haloperidol",
       "drug": "haloperidol"
      }
     ],
     "answer": 2,
     "why": "Cariprazine is a D3-preferring D2/D3 partial agonist.",
     "whyNot": [
      "Risperidone is a 5-HT2A and D2 antagonist.",
      "Olanzapine is a 5-HT2A and D2 antagonist.",
      "",
      "Haloperidol is a potent D2 antagonist."
     ],
     "sources": [
      {
       "label": "Vraylar prescribing information (AbbVie, revised 12/2025)",
       "url": "https://www.rxabbvie.com/pdf/vraylar_pi.pdf"
      },
      {
       "label": "Risperdal tablets, oral solution and M-Tab prescribing information (FDALabel)",
       "url": "https://nctr-crs.fda.gov/fdalabel/services/spl/set-ids/701e1cd8-2868-4d29-85a9-a2212c88165f/spl-doc"
      },
      {
       "label": "Zyprexa, Zyprexa Zydis and Zyprexa IntraMuscular prescribing information (FDA label)",
       "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/20592s079lbl.pdf"
      },
      {
       "label": "Haldol and Haldol Decanoate prescribing information (FDA label)",
       "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2019/015923s095,018701s073lbl.pdf"
      }
     ]
    },
    {
     "id": "ap-q-08",
     "pool": "post",
     "mk": "ap-mk-03",
     "topic": "EPS: antipsychotics",
     "kind": "case",
     "stem": "A resident compares side-effect profiles before a ward round. Which of these four is rated highest for EPS?",
     "options": [
      {
       "t": "Quetiapine",
       "drug": "quetiapine"
      },
      {
       "t": "Clozapine",
       "drug": "clozapine"
      },
      {
       "t": "Pimavanserin",
       "drug": "pimavanserin"
      },
      {
       "t": "Haloperidol",
       "drug": "haloperidol"
      }
     ],
     "answer": 3,
     "why": "Haloperidol is a high-potency first-generation drug rated high for EPS.",
     "whyNot": [
      "Quetiapine is rated none or minimal.",
      "Clozapine is rated none or minimal.",
      "Pimavanserin is rated none or minimal.",
      ""
     ],
     "sources": [
      {
       "label": "Haldol and Haldol Decanoate prescribing information (FDA label)",
       "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2019/015923s095,018701s073lbl.pdf"
      },
      {
       "label": "Seroquel prescribing information (DailyMed)",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=0584dda8-bc3c-48fe-1a90-79608f78e8a0"
      },
      {
       "label": "Clozaril prescribing information (FDA label)",
       "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/019758Orig1s107lbl.pdf"
      },
      {
       "label": "Nuplazid prescribing information (FDA, revised 4/2026)",
       "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/207318s016lbl.pdf"
      }
     ],
     "cmp": "eps"
    },
    {
     "id": "ap-q-09",
     "pool": "post",
     "mk": "ap-mk-04",
     "topic": "Prolactin: antipsychotics",
     "kind": "case",
     "stem": "A woman on an antipsychotic reports galactorrhoea and missed periods. Which of these four is rated highest for prolactin?",
     "options": [
      {
       "t": "Aripiprazole",
       "drug": "aripiprazole"
      },
      {
       "t": "Paliperidone",
       "drug": "paliperidone"
      },
      {
       "t": "Quetiapine",
       "drug": "quetiapine"
      },
      {
       "t": "Cariprazine",
       "drug": "cariprazine"
      }
     ],
     "answer": 1,
     "why": "Paliperidone is rated high for prolactin.",
     "whyNot": [
      "Aripiprazole is rated none or minimal.",
      "",
      "Quetiapine is rated none or minimal.",
      "Cariprazine is rated none or minimal."
     ],
     "sources": [
      {
       "label": "Invega extended-release tablets prescribing information (DailyMed)",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=7b8e5b26-b9e4-4704-921b-3c3c0d159916"
      },
      {
       "label": "Abilify tablets prescribing information (Otsuka)",
       "url": "https://otsuka-us.com/media/static/Abilify-PI.pdf"
      },
      {
       "label": "Seroquel prescribing information (DailyMed)",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=0584dda8-bc3c-48fe-1a90-79608f78e8a0"
      },
      {
       "label": "Vraylar prescribing information (AbbVie, revised 12/2025)",
       "url": "https://www.rxabbvie.com/pdf/vraylar_pi.pdf"
      }
     ],
     "cmp": "prolactin"
    },
    {
     "id": "ap-q-10",
     "pool": "post",
     "mk": "ap-mk-05",
     "topic": "Weight: antipsychotics",
     "kind": "case",
     "stem": "A patient worried about weight gain asks how drugs compare. Which of these four is rated lowest for weight and metabolic effects?",
     "options": [
      {
       "t": "Lurasidone",
       "drug": "lurasidone"
      },
      {
       "t": "Clozapine",
       "drug": "clozapine"
      },
      {
       "t": "Olanzapine",
       "drug": "olanzapine"
      },
      {
       "t": "Chlorpromazine",
       "drug": "chlorpromazine"
      }
     ],
     "answer": 0,
     "why": "Lurasidone is rated low; the other three are rated high.",
     "whyNot": [
      "",
      "Clozapine is rated high.",
      "Olanzapine is rated high.",
      "Chlorpromazine is rated high."
     ],
     "sources": [
      {
       "label": "Latuda prescribing information (revised 1/2025)",
       "url": "https://www.latuda.com/LatudaPrescribingInformation.pdf"
      },
      {
       "label": "Clozaril prescribing information (FDA label)",
       "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/019758Orig1s107lbl.pdf"
      },
      {
       "label": "Zyprexa, Zyprexa Zydis and Zyprexa IntraMuscular prescribing information (FDA label)",
       "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/20592s079lbl.pdf"
      },
      {
       "label": "Chlorpromazine hydrochloride tablets label, DailyMed (updated Jan 2026)",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=9e8cebc0-7fcf-dca8-e053-2a95a90a3369"
      }
     ],
     "cmp": "weight"
    },
    {
     "id": "ap-q-11",
     "pool": "post",
     "mk": "ap-mk-06",
     "topic": "QTc: antipsychotics",
     "kind": "fact",
     "stem": "Which of these four is rated high for QTc?",
     "options": [
      {
       "t": "Aripiprazole",
       "drug": "aripiprazole"
      },
      {
       "t": "Cariprazine",
       "drug": "cariprazine"
      },
      {
       "t": "Thioridazine",
       "drug": "thioridazine"
      },
      {
       "t": "Lurasidone",
       "drug": "lurasidone"
      }
     ],
     "answer": 2,
     "why": "Thioridazine is rated high and has a boxed QTc warning.",
     "whyNot": [
      "Aripiprazole is rated none or minimal.",
      "Cariprazine is rated none or minimal.",
      "",
      "Lurasidone is rated none or minimal."
     ],
     "sources": [
      {
       "label": "Thioridazine tablets label, DailyMed (Mylan, revised 1/2025)",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=56b3f4c2-52af-4947-b225-6808ae9f26f5"
      },
      {
       "label": "Abilify tablets prescribing information (Otsuka)",
       "url": "https://otsuka-us.com/media/static/Abilify-PI.pdf"
      },
      {
       "label": "Vraylar prescribing information (AbbVie, revised 12/2025)",
       "url": "https://www.rxabbvie.com/pdf/vraylar_pi.pdf"
      },
      {
       "label": "Latuda prescribing information (revised 1/2025)",
       "url": "https://www.latuda.com/LatudaPrescribingInformation.pdf"
      }
     ],
     "cmp": "qtc"
    },
    {
     "id": "ap-q-12",
     "pool": "post",
     "mk": "ap-mk-07",
     "topic": "Clozapine: antipsychotics",
     "kind": "case",
     "stem": "In the second week of clozapine a patient has chest pain, a fast pulse and fever. Which boxed risk do these signs point to?",
     "options": [
      {
       "t": "Cataract"
      },
      {
       "t": "Myocarditis"
      },
      {
       "t": "Priapism"
      },
      {
       "t": "Raised prolactin"
      }
     ],
     "answer": 1,
     "why": "Clozapine needs a watch for myocarditis in the first 2 months, with these signs.",
     "whyNot": [
      "Cataract is not a clozapine boxed risk.",
      "",
      "Priapism is not a clozapine boxed risk.",
      "Clozapine is rated none or minimal for prolactin."
     ],
     "sources": [
      {
       "label": "Clozaril prescribing information (FDA label)",
       "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/019758Orig1s107lbl.pdf"
      }
     ]
    },
    {
     "id": "ap-q-13",
     "pool": "post",
     "mk": "ap-mk-08",
     "topic": "Interactions: antipsychotics",
     "kind": "fact",
     "stem": "A patient on olanzapine stops smoking. What happens to the olanzapine level?",
     "options": [
      {
       "t": "It falls"
      },
      {
       "t": "It does not change"
      },
      {
       "t": "It becomes undetectable"
      },
      {
       "t": "It rises"
      }
     ],
     "answer": 3,
     "why": "Smoking induces CYP1A2, so stopping it slows clearance.",
     "whyNot": [
      "Falling levels would follow starting to smoke.",
      "Smoking status does change clearance.",
      "The label does not support this.",
      ""
     ],
     "sources": [
      {
       "label": "Zyprexa, Zyprexa Zydis and Zyprexa IntraMuscular prescribing information (FDA label)",
       "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/20592s079lbl.pdf"
      }
     ]
    },
    {
     "id": "ap-q-14",
     "pool": "post",
     "mk": "ap-mk-09",
     "topic": "Long-acting injections: antipsychotics",
     "kind": "fact",
     "stem": "Which long-acting injection needs at least 3 hours of observation after every dose?",
     "options": [
      {
       "t": "Paliperidone palmitate"
      },
      {
       "t": "Haloperidol decanoate"
      },
      {
       "t": "Olanzapine pamoate"
      },
      {
       "t": "Aripiprazole monohydrate"
      }
     ],
     "answer": 2,
     "why": "This guards against post-injection delirium/sedation syndrome.",
     "whyNot": [
      "No such rule is listed for it.",
      "No such rule is listed for it.",
      "",
      "No such rule is listed for it."
     ],
     "sources": [
      {
       "label": "Zyprexa Relprevv prescribing information (FDA label)",
       "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/022173s043lbl022173s040lbl.pdf"
      }
     ]
    },
    {
     "id": "ap-q-15",
     "pool": "post",
     "mk": "ap-mk-10",
     "topic": "Administration: antipsychotics",
     "kind": "fact",
     "stem": "Which of these, as a tablet, must be placed under the tongue and not swallowed?",
     "options": [
      {
       "t": "Asenapine",
       "drug": "asenapine"
      },
      {
       "t": "Lurasidone",
       "drug": "lurasidone"
      },
      {
       "t": "Ziprasidone",
       "drug": "ziprasidone"
      },
      {
       "t": "Quetiapine",
       "drug": "quetiapine"
      }
     ],
     "answer": 0,
     "why": "Under 2% of asenapine is absorbed if it is swallowed.",
     "whyNot": [
      "",
      "Lurasidone is swallowed and taken with food.",
      "Ziprasidone capsules are swallowed whole with food.",
      "Quetiapine is not a sublingual tablet."
     ],
     "sources": [
      {
       "label": "Saphris prescribing information (AbbVie, revised 1/2025)",
       "url": "https://www.rxabbvie.com/pdf/saphris_pi.pdf"
      },
      {
       "label": "Latuda prescribing information (revised 1/2025)",
       "url": "https://www.latuda.com/LatudaPrescribingInformation.pdf"
      },
      {
       "label": "Geodon prescribing information (FDA, revised 1/2025)",
       "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2025/020825s065%2C020919s053lbl.pdf"
      }
     ]
    },
    {
     "id": "ap-q-16",
     "pool": "retest",
     "mk": "ap-mk-01",
     "topic": "Boxed warnings: antipsychotics",
     "kind": "fact",
     "stem": "For which group of patients do most antipsychotic boxes report increased mortality?",
     "options": [
      {
       "t": "Adolescents with mania"
      },
      {
       "t": "Elderly patients with dementia-related psychosis"
      },
      {
       "t": "Pregnant women"
      },
      {
       "t": "Adults with treatment-resistant schizophrenia"
      }
     ],
     "answer": 1,
     "why": "The shared box names elderly patients with dementia-related psychosis.",
     "whyNot": [
      "The shared mortality warning is not about them.",
      "",
      "The shared mortality warning is not about them.",
      "The shared mortality warning is not about them."
     ],
     "sources": [
      {
       "label": "Risperdal tablets, oral solution and M-Tab prescribing information (FDALabel)",
       "url": "https://nctr-crs.fda.gov/fdalabel/services/spl/set-ids/701e1cd8-2868-4d29-85a9-a2212c88165f/spl-doc"
      },
      {
       "label": "Zyprexa, Zyprexa Zydis and Zyprexa IntraMuscular prescribing information (FDA label)",
       "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/20592s079lbl.pdf"
      }
     ]
    },
    {
     "id": "ap-q-17",
     "pool": "retest",
     "mk": "ap-mk-02",
     "topic": "Akathisia: antipsychotics",
     "kind": "case",
     "stem": "A patient started cariprazine some weeks ago and now cannot sit still. What is this effect, listed as the drug's main problem?",
     "options": [
      {
       "t": "Akathisia"
      },
      {
       "t": "Acute neutropenia"
      },
      {
       "t": "Hyperprolactinaemia"
      },
      {
       "t": "Cataract"
      }
     ],
     "answer": 0,
     "why": "Akathisia is the main problem with cariprazine and can build up over weeks.",
     "whyNot": [
      "",
      "Neutropenia is a blood count finding, not this effect.",
      "Cariprazine is rated none or minimal for prolactin.",
      "This is not its main problem."
     ],
     "sources": [
      {
       "label": "Vraylar prescribing information (AbbVie, revised 12/2025)",
       "url": "https://www.rxabbvie.com/pdf/vraylar_pi.pdf"
      }
     ]
    },
    {
     "id": "ap-q-18",
     "pool": "retest",
     "mk": "ap-mk-03",
     "topic": "Sedation: antipsychotics",
     "kind": "fact",
     "stem": "Which first-generation drug is low potency, very sedating and hypotensive?",
     "options": [
      {
       "t": "Haloperidol",
       "drug": "haloperidol"
      },
      {
       "t": "Fluphenazine",
       "drug": "fluphenazine"
      },
      {
       "t": "Chlorpromazine",
       "drug": "chlorpromazine"
      },
      {
       "t": "Thiothixene",
       "drug": "thiothixene"
      }
     ],
     "answer": 2,
     "why": "Chlorpromazine is the low-potency drug here.",
     "whyNot": [
      "Haloperidol is high potency with modest sedation.",
      "Fluphenazine is high potency and EPS dominate.",
      "",
      "Thiothixene is high potency."
     ],
     "sources": [
      {
       "label": "Chlorpromazine hydrochloride tablets label, DailyMed (updated Jan 2026)",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=9e8cebc0-7fcf-dca8-e053-2a95a90a3369"
      },
      {
       "label": "Haldol and Haldol Decanoate prescribing information (FDA label)",
       "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2019/015923s095,018701s073lbl.pdf"
      },
      {
       "label": "Fluphenazine hydrochloride tablets (DailyMed)",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=85720b55-3419-4e2c-95dd-22eec035d6f1"
      },
      {
       "label": "Thiothixene capsules US label, Amneal (revised 11/2024, FDALabel)",
       "url": "https://nctr-crs.fda.gov/fdalabel/services/spl/set-ids/81c40311-7dc4-4332-8920-a39a8466aea6/spl-doc"
      }
     ]
    },
    {
     "id": "ap-q-19",
     "pool": "retest",
     "mk": "ap-mk-04",
     "topic": "Prolactin: antipsychotics",
     "kind": "fact",
     "stem": "Which of these four is rated none or minimal for prolactin?",
     "options": [
      {
       "t": "Amisulpride",
       "drug": "amisulpride"
      },
      {
       "t": "Haloperidol",
       "drug": "haloperidol"
      },
      {
       "t": "Risperidone",
       "drug": "risperidone"
      },
      {
       "t": "Clozapine",
       "drug": "clozapine"
      }
     ],
     "answer": 3,
     "why": "Clozapine is rated none or minimal; the other three are rated high.",
     "whyNot": [
      "Amisulpride is rated high.",
      "Haloperidol is rated high.",
      "Risperidone is rated high.",
      ""
     ],
     "sources": [
      {
       "label": "Clozaril prescribing information (FDA label)",
       "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/019758Orig1s107lbl.pdf"
      },
      {
       "label": "Amisulpride 100 mg tablets SmPC (Milpharm, UK, revised 06/2026)",
       "url": "https://www.medicines.org.uk/emc/product/591/smpc"
      },
      {
       "label": "Haldol and Haldol Decanoate prescribing information (FDA label)",
       "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2019/015923s095,018701s073lbl.pdf"
      },
      {
       "label": "Risperdal tablets, oral solution and M-Tab prescribing information (FDALabel)",
       "url": "https://nctr-crs.fda.gov/fdalabel/services/spl/set-ids/701e1cd8-2868-4d29-85a9-a2212c88165f/spl-doc"
      }
     ],
     "cmp": "prolactin"
    },
    {
     "id": "ap-q-20",
     "pool": "retest",
     "mk": "ap-mk-06",
     "topic": "QTc: antipsychotics",
     "kind": "case",
     "stem": "An ECG is being reviewed for a patient on an antipsychotic. Which of these four is rated high for QTc?",
     "options": [
      {
       "t": "Xanomeline–trospium",
       "drug": "xanomeline-trospium"
      },
      {
       "t": "Pimozide",
       "drug": "pimozide"
      },
      {
       "t": "Aripiprazole",
       "drug": "aripiprazole"
      },
      {
       "t": "Brexpiprazole",
       "drug": "brexpiprazole"
      }
     ],
     "answer": 1,
     "why": "Pimozide is rated high for QTc.",
     "whyNot": [
      "Xanomeline-trospium is rated none or minimal.",
      "",
      "Aripiprazole is rated none or minimal.",
      "Brexpiprazole is rated none or minimal."
     ],
     "sources": [
      {
       "label": "Pimozide tablets USP prescribing information (Par), DailyMed, revised 6/2026",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=70b079e2-a1f7-4a93-8685-d60a4d7c1280"
      },
      {
       "label": "Cobenfy prescribing information (FDA, revised 11/2026)",
       "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/216158Orig1s005lbl.pdf"
      },
      {
       "label": "Abilify tablets prescribing information (Otsuka)",
       "url": "https://otsuka-us.com/media/static/Abilify-PI.pdf"
      },
      {
       "label": "Rexulti prescribing information (FDA, revised 4/2026)",
       "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/205422s017lbl.pdf"
      }
     ],
     "cmp": "qtc"
    },
    {
     "id": "ap-q-21",
     "pool": "retest",
     "mk": "ap-mk-07",
     "topic": "Clozapine: antipsychotics",
     "kind": "fact",
     "stem": "Which monitoring test is tied to clozapine's boxed risk of severe neutropenia?",
     "options": [
      {
       "t": "Serum prolactin"
      },
      {
       "t": "Thyroid function"
      },
      {
       "t": "Absolute neutrophil count (ANC)"
      },
      {
       "t": "Urine drug screen"
      }
     ],
     "answer": 2,
     "why": "The ANC is checked before and during treatment.",
     "whyNot": [
      "This does not measure neutrophils.",
      "This does not measure neutrophils.",
      "",
      "This does not measure neutrophils."
     ],
     "sources": [
      {
       "label": "Clozaril prescribing information (FDA label)",
       "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/019758Orig1s107lbl.pdf"
      }
     ]
    },
    {
     "id": "ap-q-22",
     "pool": "retest",
     "mk": "ap-mk-08",
     "topic": "Interactions and depots: antipsychotics",
     "kind": "case",
     "stem": "A smoker on olanzapine pamoate is admitted to a smoke-free ward and is due an injection. Which pair of statements is correct?",
     "options": [
      {
       "t": "Levels may fall; no observation is needed"
      },
      {
       "t": "Levels may rise; observe for at least 3 hours after the injection"
      },
      {
       "t": "Levels do not change; observe for 30 minutes"
      },
      {
       "t": "Levels may rise; no observation is needed"
      }
     ],
     "answer": 1,
     "why": "Stopping smoking raises olanzapine levels, and every pamoate injection needs 3 hours of observation.",
     "whyNot": [
      "Both parts are wrong.",
      "",
      "Both parts are wrong.",
      "Observation is required after every injection."
     ],
     "sources": [
      {
       "label": "Zyprexa, Zyprexa Zydis and Zyprexa IntraMuscular prescribing information (FDA label)",
       "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/20592s079lbl.pdf"
      },
      {
       "label": "Zyprexa Relprevv prescribing information (FDA label)",
       "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/022173s043lbl022173s040lbl.pdf"
      }
     ],
     "also": "ap-mk-09"
    },
    {
     "id": "ap-q-23",
     "pool": "retest",
     "mk": "ap-mk-05",
     "topic": "Weight and food: antipsychotics",
     "kind": "fact",
     "stem": "Which statement about lurasidone is correct?",
     "options": [
      {
       "t": "Rated high for weight; take on an empty stomach"
      },
      {
       "t": "Rated high for weight; place under the tongue"
      },
      {
       "t": "Rated low for weight; take on an empty stomach"
      },
      {
       "t": "Rated low for weight; take with food"
      }
     ],
     "answer": 3,
     "why": "Lurasidone is rated low for weight and is taken with food of at least 350 calories.",
     "whyNot": [
      "Both parts are wrong.",
      "Both parts are wrong.",
      "Food raises its absorption about 2 to 3 fold, so it is taken with food.",
      ""
     ],
     "sources": [
      {
       "label": "Latuda prescribing information (revised 1/2025)",
       "url": "https://www.latuda.com/LatudaPrescribingInformation.pdf"
      }
     ],
     "also": "ap-mk-10"
    }
   ],
   "monitoring": {
    "status": "reviewed",
    "reviewed": "2026-12-26",
    "tracks": [
     {
      "id": "metabolic",
      "label": "Metabolic",
      "title": "Weight and metabolic checks",
      "steps": [
       {
        "when": "Before starting",
        "what": "Weight and BMI, fasting glucose or HbA1c, lipids"
       },
       {
        "when": "Months 1 to 3",
        "what": "Olanzapine: weight every month. Others: weigh often"
       },
       {
        "when": "At 12 weeks",
        "what": "Glucose or HbA1c, and lipids"
       },
       {
        "when": "After that",
        "what": "Glucose and lipids every year, sooner if weight is rising. Olanzapine: weight every 3 months"
       }
      ],
      "note": "The 12-week and yearly checks are the schedule in the olanzapine, quetiapine, risperidone, paliperidone and aripiprazole entries. Others say baseline, then periodically.",
      "from": [
       "olanzapine",
       "quetiapine",
       "risperidone",
       "paliperidone",
       "aripiprazole"
      ]
     },
     {
      "id": "clozapine",
      "label": "Clozapine",
      "title": "Clozapine: ANC and more",
      "steps": [
       {
        "when": "Before starting",
        "what": "**ANC** at least 1,500/µL, or 1,000/µL in benign ethnic neutropenia (BEN). Baseline ECG and electrolytes. Bowel habit"
       },
       {
        "when": "First 6 months",
        "what": "ANC **every week**"
       },
       {
        "when": "First 2 months",
        "what": "Myocarditis watch: chest pain, fast pulse, fever, breathlessness, flu-like illness"
       },
       {
        "when": "Months 7 to 12",
        "what": "ANC **every 2 weeks**"
       },
       {
        "when": "After 12 months",
        "what": "ANC **every month**"
       },
       {
        "when": "Every visit",
        "what": "Ask about constipation and smoking"
       }
      ],
      "note": "Fever of 38.5 °C or more: hold clozapine and check the ANC. ANC below 500: stop. After a break of 30 days or more, go back to weekly.",
      "from": [
       "clozapine"
      ]
     },
     {
      "id": "heart",
      "label": "Heart",
      "title": "ECG and electrolytes",
      "steps": [
       {
        "when": "Thioridazine",
        "what": "ECG and potassium at baseline, then periodically, especially when the dose changes. **Do not start if QTc is over 450 ms; stop if over 500 ms**"
       },
       {
        "when": "Pimozide",
        "what": "ECG at baseline, during titration and periodically. Potassium and magnesium"
       },
       {
        "when": "Droperidol",
        "what": "12-lead ECG before each dose and for 2 to 3 hours afterwards"
       },
       {
        "when": "Ziprasidone",
        "what": "Baseline potassium and magnesium in anyone at risk, corrected before starting. Stop if QTc stays over 500 ms"
       },
       {
        "when": "Iloperidone",
        "what": "Potassium and magnesium if at risk. ECG for palpitations, dizziness or fainting. Stop if QTc stays over 500 ms"
       },
       {
        "when": "Haloperidol",
        "what": "ECG with IV use, high doses, heart disease or other QT-prolonging drugs"
       }
      ],
      "note": "This track goes by drug, not by date.",
      "from": [
       "thioridazine",
       "pimozide",
       "droperidol",
       "ziprasidone",
       "iloperidone",
       "haloperidol"
      ]
     },
     {
      "id": "movement",
      "label": "Movement",
      "title": "EPS, akathisia and tardive dyskinesia",
      "steps": [
       {
        "when": "Early, and after each dose rise",
        "what": "Ask about akathisia. For cariprazine keep watching for several weeks after every change"
       },
       {
        "when": "Every visit",
        "what": "Look for EPS, above all with haloperidol and fluphenazine"
       },
       {
        "when": "Long-term treatment",
        "what": "AIMS for tardive dyskinesia"
       }
      ],
      "from": [
       "aripiprazole",
       "cariprazine",
       "haloperidol",
       "fluphenazine"
      ]
     },
     {
      "id": "prolactin",
      "label": "Prolactin",
      "title": "Prolactin",
      "steps": [
       {
        "when": "During treatment",
        "what": "Ask about symptoms of raised prolactin, such as missed periods, galactorrhoea and sexual problems"
       },
       {
        "when": "If there are symptoms",
        "what": "Check a prolactin level"
       },
       {
        "when": "If very high or symptomatic on amisulpride",
        "what": "Consider pituitary imaging"
       }
      ],
      "from": [
       "risperidone",
       "paliperidone",
       "amisulpride"
      ]
     },
     {
      "id": "blood",
      "label": "Blood count",
      "title": "Blood count on the other drugs",
      "steps": [
       {
        "when": "First months",
        "what": "Check often if the white count was low before, or a drug has caused leukopenia before"
       },
       {
        "when": "With fever or sore throat",
        "what": "Chlorpromazine: check a blood count"
       },
       {
        "when": "Stop point",
        "what": "Many labels say stop if the ANC falls below **1,000/mm³**"
       }
      ],
      "note": "Clozapine has its own schedule. See the Clozapine tab.",
      "from": [
       "haloperidol",
       "risperidone",
       "fluphenazine",
       "chlorpromazine"
      ]
     }
    ],
    "questions": [
     {
      "id": "ap-mon-01",
      "pool": "part",
      "topic": "Monitoring: antipsychotics",
      "kind": "case",
      "stem": "A patient has taken clozapine without a break for 3 months and the counts are normal. How often is the ANC due?",
      "options": [
       {
        "t": "Every 2 weeks"
       },
       {
        "t": "Every week"
       },
       {
        "t": "Every month"
       },
       {
        "t": "Every 3 months"
       }
      ],
      "answer": 1,
      "why": "ANC is weekly for the first 6 months.",
      "whyNot": [],
      "from": [
       "clozapine"
      ]
     },
     {
      "id": "ap-mon-02",
      "pool": "part",
      "topic": "Monitoring: antipsychotics",
      "kind": "case",
      "stem": "A patient is in month 9 of clozapine with normal counts. How often is the ANC due?",
      "options": [
       {
        "t": "Every week"
       },
       {
        "t": "Every month"
       },
       {
        "t": "Every 2 weeks"
       },
       {
        "t": "Only with a fever"
       }
      ],
      "answer": 2,
      "why": "ANC is every 2 weeks for months 7 to 12, then monthly.",
      "whyNot": [],
      "from": [
       "clozapine"
      ]
     },
     {
      "id": "ap-mon-03",
      "pool": "part",
      "topic": "Monitoring: antipsychotics",
      "kind": "case",
      "stem": "Clozapine was stopped for 5 weeks and is being restarted. What happens to the ANC schedule?",
      "options": [
       {
        "t": "It carries on where it stopped"
       },
       {
        "t": "It becomes monthly"
       },
       {
        "t": "It is no longer needed"
       },
       {
        "t": "It goes back to weekly"
       }
      ],
      "answer": 3,
      "why": "After a break of 30 days or more, the weekly schedule starts again.",
      "whyNot": [],
      "from": [
       "clozapine"
      ]
     },
     {
      "id": "ap-mon-04",
      "pool": "part",
      "topic": "Monitoring: antipsychotics",
      "kind": "case",
      "stem": "A patient on clozapine has a temperature of 38.7 °C. What does the entry say to do?",
      "options": [
       {
        "t": "Hold clozapine and check the ANC"
       },
       {
        "t": "Carry on and give paracetamol only"
       },
       {
        "t": "Halve the dose and wait for the next weekly ANC"
       },
       {
        "t": "Check a prolactin level"
       }
      ],
      "answer": 0,
      "why": "For a fever of 38.5 °C or more, clozapine is held and the ANC checked.",
      "whyNot": [],
      "from": [
       "clozapine"
      ]
     },
     {
      "id": "ap-mon-05",
      "pool": "part",
      "topic": "Monitoring: antipsychotics",
      "kind": "case",
      "stem": "Olanzapine was started today, with baseline glucose and lipids taken. When are they next due if weight is stable?",
      "options": [
       {
        "t": "At 1 week"
       },
       {
        "t": "At 12 weeks"
       },
       {
        "t": "At 6 months"
       },
       {
        "t": "At 2 years"
       }
      ],
      "answer": 1,
      "why": "Glucose or HbA1c and lipids are checked at baseline, 12 weeks, then yearly, and sooner if weight is rising.",
      "whyNot": [],
      "from": [
       "olanzapine"
      ]
     },
     {
      "id": "ap-mon-06",
      "pool": "part",
      "topic": "Monitoring: antipsychotics",
      "kind": "fact",
      "stem": "Thioridazine should not be started if the QTc is above which value?",
      "options": [
       {
        "t": "400 ms"
       },
       {
        "t": "480 ms"
       },
       {
        "t": "450 ms"
       },
       {
        "t": "500 ms"
       }
      ],
      "answer": 2,
      "why": "Do not start above 450 ms. Stop if it goes above 500 ms.",
      "whyNot": [],
      "from": [
       "thioridazine"
      ]
     },
     {
      "id": "ap-mon-07",
      "pool": "part",
      "topic": "Monitoring: antipsychotics",
      "kind": "fact",
      "stem": "Which antipsychotic needs a 12-lead ECG before each dose and for 2 to 3 hours afterwards?",
      "options": [
       {
        "t": "Aripiprazole"
       },
       {
        "t": "Quetiapine"
       },
       {
        "t": "Lurasidone"
       },
       {
        "t": "Droperidol"
       }
      ],
      "answer": 3,
      "why": "Droperidol is given with an ECG before each dose and for 2 to 3 hours after it.",
      "whyNot": [],
      "from": [
       "droperidol"
      ]
     },
     {
      "id": "ap-mon-08",
      "pool": "part",
      "topic": "Monitoring: antipsychotics",
      "kind": "fact",
      "stem": "How often is weight checked in the first 3 months of olanzapine?",
      "options": [
       {
        "t": "Every month"
       },
       {
        "t": "Every day"
       },
       {
        "t": "Only at 12 weeks"
       },
       {
        "t": "Every year"
       }
      ],
      "answer": 0,
      "why": "Weight and BMI are checked monthly for 3 months, then every 3 months.",
      "whyNot": [],
      "from": [
       "olanzapine"
      ]
     }
    ]
   },
   "interactions": {
    "status": "reviewed",
    "reviewed": "2026-12-26",
    "lead": "The pairs worth knowing by heart. Every drug page has the full list.",
    "pairs": [
     {
      "a": "Clozapine",
      "b": "stopping smoking",
      "text": "Levels rise a lot. Reduce the dose and check a level.",
      "dir": "up",
      "from": [
       "clozapine"
      ]
     },
     {
      "a": "Clozapine",
      "b": "fluvoxamine or ciprofloxacin",
      "text": "Fluvoxamine can triple levels. Give **one third** of the clozapine dose.",
      "dir": "up",
      "from": [
       "clozapine"
      ]
     },
     {
      "a": "Clozapine",
      "b": "carbamazepine",
      "text": "Not recommended: it lowers levels and adds bone-marrow risk.",
      "dir": "down",
      "from": [
       "clozapine"
      ]
     },
     {
      "a": "Clozapine",
      "b": "injected benzodiazepine",
      "text": "Collapse and respiratory arrest reported during titration.",
      "dir": "risk",
      "from": [
       "clozapine"
      ]
     },
     {
      "a": "Olanzapine",
      "b": "stopping smoking",
      "text": "Smoking speeds clearance by about 40%, so levels rise on a smoke-free ward.",
      "dir": "up",
      "from": [
       "olanzapine"
      ]
     },
     {
      "a": "Olanzapine IM",
      "b": "injected benzodiazepine",
      "text": "Excess sedation and cardiorespiratory depression.",
      "dir": "risk",
      "from": [
       "olanzapine"
      ]
     },
     {
      "a": "Quetiapine",
      "b": "strong CYP3A4 inhibitor",
      "text": "Ketoconazole raises exposure about sixfold. Cut to **one sixth** of the dose, and restore it when the inhibitor stops.",
      "dir": "up",
      "from": [
       "quetiapine"
      ]
     },
     {
      "a": "Lurasidone",
      "b": "strong CYP3A4 inhibitor or inducer",
      "text": "**Contraindicated** both ways, for example clarithromycin or carbamazepine.",
      "dir": "no",
      "from": [
       "lurasidone"
      ]
     },
     {
      "a": "Haloperidol",
      "b": "carbamazepine or phenytoin",
      "text": "Inducers can cut levels by about two-thirds. Re-adjust when they start or stop.",
      "dir": "down",
      "from": [
       "haloperidol"
      ]
     },
     {
      "a": "Haloperidol or a phenothiazine",
      "b": "epinephrine for low blood pressure",
      "text": "**Do not use it**: pressure can fall further. Norepinephrine or phenylephrine is used instead.",
      "dir": "no",
      "from": [
       "haloperidol",
       "chlorpromazine",
       "prochlorperazine"
      ]
     },
     {
      "a": "Two QT-prolonging drugs",
      "b": "each other",
      "text": "The risk adds up. Ziprasidone, pimozide and thioridazine are contraindicated with other QT-prolonging drugs.",
      "dir": "risk",
      "from": [
       "ziprasidone",
       "pimozide",
       "thioridazine"
      ]
     }
    ],
    "questions": [
     {
      "id": "ap-ix-01",
      "pool": "part",
      "topic": "Interactions: antipsychotics",
      "kind": "case",
      "stem": "A patient stable on clozapine stops smoking on admission. What happens to the clozapine level?",
      "options": [
       {
        "t": "It falls"
       },
       {
        "t": "It rises"
       },
       {
        "t": "It does not change"
       },
       {
        "t": "It falls, then the drug stops working"
       }
      ],
      "answer": 1,
      "why": "Smoking induces CYP1A2. When it stops, clozapine is cleared more slowly and the level rises.",
      "whyNot": [],
      "from": [
       "clozapine"
      ]
     },
     {
      "id": "ap-ix-02",
      "pool": "part",
      "topic": "Interactions: antipsychotics",
      "kind": "case",
      "stem": "Ciprofloxacin is started in a patient on clozapine. What dose of clozapine does the entry give for this?",
      "options": [
       {
        "t": "The same dose"
       },
       {
        "t": "Double the dose"
       },
       {
        "t": "One third of the dose"
       },
       {
        "t": "One sixth of the dose"
       }
      ],
      "answer": 2,
      "why": "Ciprofloxacin is a strong CYP1A2 inhibitor. The advice is one third of the clozapine dose.",
      "whyNot": [],
      "from": [
       "clozapine"
      ]
     },
     {
      "id": "ap-ix-03",
      "pool": "part",
      "topic": "Interactions: antipsychotics",
      "kind": "fact",
      "stem": "Which mood stabiliser is not recommended with clozapine, because it lowers levels and adds bone-marrow risk?",
      "options": [
       {
        "t": "Lithium"
       },
       {
        "t": "Lamotrigine"
       },
       {
        "t": "Valproate"
       },
       {
        "t": "Carbamazepine"
       }
      ],
      "answer": 3,
      "why": "Carbamazepine is a strong inducer and has its own bone-marrow risk.",
      "whyNot": [],
      "from": [
       "clozapine"
      ]
     },
     {
      "id": "ap-ix-04",
      "pool": "part",
      "topic": "Interactions: antipsychotics",
      "kind": "case",
      "stem": "A patient on chlorpromazine has severe low blood pressure. Which drug should not be used to treat it?",
      "options": [
       {
        "t": "Epinephrine"
       },
       {
        "t": "Norepinephrine"
       },
       {
        "t": "Phenylephrine"
       },
       {
        "t": "Intravenous fluids"
       }
      ],
      "answer": 0,
      "why": "With chlorpromazine on board, epinephrine can lower the pressure further. Norepinephrine or phenylephrine is used.",
      "whyNot": [],
      "from": [
       "chlorpromazine"
      ]
     },
     {
      "id": "ap-ix-05",
      "pool": "part",
      "topic": "Interactions: antipsychotics",
      "kind": "case",
      "stem": "Ketoconazole must be added to quetiapine. What does the entry say to do with the quetiapine dose?",
      "options": [
       {
        "t": "Leave it unchanged"
       },
       {
        "t": "Cut it to one sixth"
       },
       {
        "t": "Raise it fivefold"
       },
       {
        "t": "Cut it by a tenth"
       }
      ],
      "answer": 1,
      "why": "Ketoconazole raises quetiapine exposure about sixfold. The dose goes back up when the inhibitor stops.",
      "whyNot": [],
      "from": [
       "quetiapine"
      ]
     },
     {
      "id": "ap-ix-06",
      "pool": "part",
      "topic": "Interactions: antipsychotics",
      "kind": "fact",
      "stem": "Which antipsychotic is contraindicated with both clarithromycin and carbamazepine?",
      "options": [
       {
        "t": "Olanzapine"
       },
       {
        "t": "Haloperidol"
       },
       {
        "t": "Lurasidone"
       },
       {
        "t": "Amisulpride"
       }
      ],
      "answer": 2,
      "why": "Lurasidone is contraindicated with strong CYP3A4 inhibitors and with strong inducers.",
      "whyNot": [],
      "from": [
       "lurasidone"
      ]
     },
     {
      "id": "ap-ix-07",
      "pool": "part",
      "topic": "Interactions: antipsychotics",
      "kind": "case",
      "stem": "Carbamazepine is added to haloperidol. What happens to the haloperidol level?",
      "options": [
       {
        "t": "It rises"
       },
       {
        "t": "It does not change"
       },
       {
        "t": "It doubles, then settles"
       },
       {
        "t": "It falls"
       }
      ],
      "answer": 3,
      "why": "Inducers such as carbamazepine can cut haloperidol levels by about two-thirds.",
      "whyNot": [],
      "from": [
       "haloperidol"
      ]
     },
     {
      "id": "ap-ix-08",
      "pool": "part",
      "topic": "Interactions: antipsychotics",
      "kind": "fact",
      "stem": "Why is IM olanzapine with an injected benzodiazepine a concern?",
      "options": [
       {
        "t": "Excess sedation and cardiorespiratory depression"
       },
       {
        "t": "The benzodiazepine stops working"
       },
       {
        "t": "Severe neutropenia"
       },
       {
        "t": "Raised prolactin"
       }
      ],
      "answer": 0,
      "why": "The combination has caused excess sedation and cardiorespiratory depression.",
      "whyNot": [],
      "from": [
       "olanzapine"
      ]
     }
    ]
   },
   "special": {
    "status": "reviewed",
    "reviewed": "2026-12-26",
    "cols": [
     {
      "id": "kidney",
      "label": "Kidney",
      "cats": [
       {
        "label": "Not recommended below a limit",
        "drugs": {
         "cariprazine": "CrCl below 30 mL/min",
         "xanomeline-trospium": "eGFR below 60",
         "olanzapine-samidorphan": "End-stage disease (eGFR below 15). No change before that"
        }
       },
       {
        "label": "Lower dose",
        "drugs": {
         "amisulpride": "By creatinine clearance",
         "brexpiprazole": "Lower maximum if CrCl is under 60",
         "clozapine": "In significant impairment",
         "lurasidone": "Lower maximum if CrCl is under 50",
         "paliperidone": "By CrCl. Injections not recommended under 50",
         "risperidone": "Start 0.5 mg twice a day in moderate to severe",
         "zuclopenthixol": "Halve in renal failure"
        }
       },
       {
        "label": "No dose change",
        "drugs": {
         "aripiprazole": "",
         "asenapine": "Studied down to GFR 15",
         "iloperidone": "No adjustment given",
         "lumateperone": "",
         "olanzapine": "",
         "pimavanserin": "Caution in severe impairment",
         "quetiapine": "",
         "ziprasidone": "Oral only. IM: caution"
        }
       },
       {
        "label": "Caution, or no dose advice",
        "drugs": {
         "chlorpromazine": "Caution",
         "droperidol": "Caution",
         "flupenthixol": "Caution, not studied",
         "fluphenazine": "Caution. Check BUN",
         "haloperidol": "No label advice",
         "levomepromazine": "Can accumulate in severe failure",
         "loxapine": "No label advice",
         "molindone": "No label advice",
         "perphenazine": "Caution. Stop if BUN becomes abnormal",
         "pimozide": "Caution",
         "prochlorperazine": "No label advice",
         "thioridazine": "No label advice",
         "thiothixene": "No label advice",
         "trifluoperazine": "No label advice"
        }
       }
      ]
     },
     {
      "id": "liver",
      "label": "Liver",
      "cats": [
       {
        "label": "Contraindicated",
        "drugs": {
         "asenapine": "Severe (Child-Pugh C)",
         "xanomeline-trospium": "Moderate or severe. Not recommended in mild",
         "fluphenazine": "Liver damage",
         "perphenazine": "Liver damage",
         "trifluoperazine": "Existing liver damage"
        }
       },
       {
        "label": "Not recommended if severe",
        "drugs": {
         "cariprazine": "Child-Pugh 10 to 15",
         "iloperidone": "Moderate: lower dose if needed"
        }
       },
       {
        "label": "Lower dose or slower start",
        "drugs": {
         "brexpiprazole": "Lower maximum from Child-Pugh 7",
         "clozapine": "In significant impairment",
         "flupenthixol": "Low oral doses first",
         "haloperidol": "Lower doses, not studied",
         "lumateperone": "21 mg in moderate or severe",
         "lurasidone": "Lower maximum in moderate and severe",
         "quetiapine": "Start low, go slowly",
         "risperidone": "Same cautious start as in the kidney",
         "zuclopenthixol": "Half the usual dose"
        }
       },
       {
        "label": "No set dose change",
        "drugs": {
         "amisulpride": "",
         "aripiprazole": "Oral, any Child-Pugh class",
         "olanzapine": "Caution. Check liver tests",
         "olanzapine-samidorphan": "Moderate. Severe not studied",
         "paliperidone": "Mild or moderate. Severe not studied",
         "pimavanserin": "",
         "ziprasidone": "Mild to moderate raises exposure a little"
        }
       },
       {
        "label": "Caution, or no dose advice",
        "drugs": {
         "chlorpromazine": "Cholestatic jaundice can occur",
         "droperidol": "Caution",
         "levomepromazine": "Can accumulate in severe failure",
         "loxapine": "No label advice",
         "molindone": "No label advice",
         "pimozide": "Caution",
         "prochlorperazine": "Stop if liver tests are abnormal",
         "thioridazine": "No dose advice. Jaundice reported",
         "thiothixene": "No label advice"
        }
       }
      ]
     },
     {
      "id": "older",
      "label": "Older adults",
      "shared": "Most carry the boxed warning on higher mortality in dementia-related psychosis. This column is about dose.",
      "cats": [
       {
        "label": "Lower dose or slower start",
        "drugs": {
         "brexpiprazole": "Start low",
         "cariprazine": "Low end",
         "chlorpromazine": "Lower doses",
         "droperidol": "Lower first dose. Over 65 raises QT risk",
         "flupenthixol": "Quarter to half the usual start",
         "fluphenazine": "1 to 2.5 mg a day",
         "haloperidol": "0.5 to 2 mg, two or three times a day",
         "molindone": "Start lower",
         "olanzapine": "5 mg",
         "olanzapine-samidorphan": "Consider less olanzapine",
         "perphenazine": "Start lower",
         "prochlorperazine": "Lower doses",
         "quetiapine": "50 mg a day",
         "risperidone": "0.5 mg twice a day",
         "trifluoperazine": "Lower doses",
         "xanomeline-trospium": "Lower maximum. Not studied over 65",
         "ziprasidone": "Lower start. IM not studied over 65",
         "zuclopenthixol": "Quarter to half the usual dose"
        }
       },
       {
        "label": "Goes by kidney function",
        "drugs": {
         "amisulpride": "Limited data. Low blood pressure, sedation",
         "paliperidone": "More falls and orthostasis"
        }
       },
       {
        "label": "No change for age alone",
        "drugs": {
         "aripiprazole": "Oral. Injections: lower end",
         "asenapine": "Exposure 30 to 40% higher",
         "lurasidone": "",
         "pimavanserin": ""
        }
       },
       {
        "label": "Few data, or no set dose",
        "drugs": {
         "clozapine": "More orthostasis and anticholinergic effects",
         "iloperidone": "Too few studied",
         "levomepromazine": "Over 50, ambulant: assess hypotension risk first",
         "loxapine": "Inhaled: none over 65 studied",
         "lumateperone": "Few studied",
         "pimozide": "Tardive dyskinesia risk",
         "thioridazine": "Lower tolerance",
         "thiothixene": "Tardive dyskinesia risk"
        }
       }
      ]
     },
     {
      "id": "children",
      "label": "Under 18",
      "shared": "Ages are the youngest given in each entry. The use matters: see the drug page.",
      "cats": [
       {
        "label": "Has a labelled use",
        "drugs": {
         "aripiprazole": "From 6 (autism, Tourette), 10 (mania), 13 (schizophrenia)",
         "asenapine": "From 10 (mania)",
         "brexpiprazole": "From 13 (schizophrenia)",
         "cariprazine": "From 10 (mania), 13 (schizophrenia)",
         "chlorpromazine": "From 6 months (severe behaviour problems, nausea)",
         "droperidol": "From 2 years",
         "haloperidol": "Oral from 3",
         "lurasidone": "From 10 (bipolar depression), 13 (schizophrenia)",
         "olanzapine": "Oral from 13. From 10 with fluoxetine",
         "paliperidone": "Oral from 12 (schizophrenia)",
         "pimozide": "By weight. Few data under 12",
         "prochlorperazine": "Not under 2 years or 20 lb",
         "quetiapine": "From 10 (mania), 13 (schizophrenia)",
         "risperidone": "Oral from 5 (autism), 10 (mania), 13 (schizophrenia)",
         "thioridazine": "By weight, only after other drugs fail",
         "trifluoperazine": "From 6, close supervision"
        }
       },
       {
        "label": "Not under 12",
        "drugs": {
         "molindone": "",
         "perphenazine": "",
         "thiothixene": ""
        }
       },
       {
        "label": "Not established",
        "drugs": {
         "clozapine": "",
         "fluphenazine": "Decanoate contraindicated under 12",
         "iloperidone": "",
         "levomepromazine": "Limited experience",
         "loxapine": "",
         "lumateperone": "",
         "olanzapine-samidorphan": "",
         "pimavanserin": "",
         "xanomeline-trospium": "",
         "ziprasidone": ""
        }
       },
       {
        "label": "Contraindicated or not recommended",
        "drugs": {
         "amisulpride": "Contraindicated before puberty",
         "flupenthixol": "",
         "zuclopenthixol": ""
        }
       }
      ]
     },
     {
      "id": "pregnancy",
      "label": "Pregnancy",
      "shared": "Shared by nearly all: use in the third trimester can cause **EPS or withdrawal signs in the newborn**. The rows show what each entry adds.",
      "cats": [
       {
        "label": "Some human data",
        "drugs": {
         "clozapine": "No clear rise in major malformations. Gestational diabetes, constipation",
         "paliperidone": "No overall rise in a large US cohort",
         "quetiapine": "No clear link to major malformations",
         "risperidone": "Small rise in one large cohort (relative risk about 1.26)"
        }
       },
       {
        "label": "No or too few human data",
        "drugs": {
         "asenapine": "",
         "brexpiprazole": "",
         "cariprazine": "Animal data suggest possible harm",
         "fluphenazine": "Safety not established",
         "iloperidone": "",
         "loxapine": "",
         "olanzapine-samidorphan": "",
         "pimavanserin": "",
         "xanomeline-trospium": "Toxic in animals at high doses"
        }
       },
       {
        "label": "Avoid, or only if benefit outweighs risk",
        "drugs": {
         "amisulpride": "",
         "chlorpromazine": "Only if clearly needed",
         "droperidol": "Not recommended in labour and delivery",
         "flupenthixol": "",
         "haloperidol": "Limited human data",
         "levomepromazine": "",
         "molindone": "No human studies",
         "perphenazine": "",
         "pimozide": "",
         "prochlorperazine": "Only severe nausea and vomiting",
         "thioridazine": "",
         "thiothixene": "",
         "trifluoperazine": "Only if essential",
         "zuclopenthixol": ""
        }
       },
       {
        "label": "Other points",
        "drugs": {
         "aripiprazole": "Pregnancy registry",
         "lumateperone": "Pregnancy registry",
         "lurasidone": "Pregnancy registry",
         "olanzapine": "Screen for gestational diabetes",
         "ziprasidone": "Teratogenic in rabbits at 3 times the human dose"
        }
       }
      ]
     }
    ]
   },
   "cases": {
    "status": "reviewed",
    "reviewed": "2026-12-26",
    "note": "A study question about drug profiles. It is not a treatment recommendation.",
    "questions": [
     {
      "id": "ap-case-01",
      "pool": "part",
      "topic": "Profiles: antipsychotics",
      "kind": "case",
      "stem": "A 45-year-old man with schizophrenia has type 2 diabetes and a BMI of 33. His team is reviewing his options. Looking only at weight and metabolic effects, which of these four is rated lowest?",
      "options": [
       {
        "t": "Olanzapine",
        "drug": "olanzapine"
       },
       {
        "t": "Clozapine",
        "drug": "clozapine"
       },
       {
        "t": "Chlorpromazine",
        "drug": "chlorpromazine"
       },
       {
        "t": "Aripiprazole",
        "drug": "aripiprazole"
       }
      ],
      "answer": 3,
      "why": "**Aripiprazole** is rated low for weight and metabolic effects.",
      "whyNot": [
       "Rated high.",
       "Rated high.",
       "Rated high.",
       ""
      ],
      "cmp": "weight",
      "from": [
       "olanzapine",
       "clozapine",
       "chlorpromazine",
       "aripiprazole"
      ]
     },
     {
      "id": "ap-case-02",
      "pool": "part",
      "topic": "Profiles: antipsychotics",
      "kind": "case",
      "stem": "A 28-year-old woman on risperidone has missed three periods and has breast discharge. Looking only at prolactin, which of these four is rated lowest?",
      "options": [
       {
        "t": "Paliperidone",
        "drug": "paliperidone"
       },
       {
        "t": "Haloperidol",
        "drug": "haloperidol"
       },
       {
        "t": "Quetiapine",
        "drug": "quetiapine"
       },
       {
        "t": "Amisulpride",
        "drug": "amisulpride"
       }
      ],
      "answer": 2,
      "why": "**Quetiapine** is rated none or minimal for prolactin.",
      "whyNot": [
       "Rated high.",
       "Rated high.",
       "",
       "Rated high."
      ],
      "cmp": "prolactin",
      "from": [
       "paliperidone",
       "haloperidol",
       "quetiapine",
       "amisulpride"
      ]
     },
     {
      "id": "ap-case-03",
      "pool": "part",
      "topic": "Profiles: antipsychotics",
      "kind": "case",
      "stem": "A 22-year-old man had a painful neck spasm hours after his first dose of haloperidol. Looking only at EPS, which of these four is rated lowest?",
      "options": [
       {
        "t": "Fluphenazine",
        "drug": "fluphenazine"
       },
       {
        "t": "Olanzapine",
        "drug": "olanzapine"
       },
       {
        "t": "Trifluoperazine",
        "drug": "trifluoperazine"
       },
       {
        "t": "Thiothixene",
        "drug": "thiothixene"
       }
      ],
      "answer": 1,
      "why": "**Olanzapine** is rated low for EPS.",
      "whyNot": [
       "Rated high.",
       "",
       "Rated high.",
       "Rated high."
      ],
      "cmp": "eps",
      "from": [
       "fluphenazine",
       "olanzapine",
       "trifluoperazine",
       "thiothixene"
      ]
     },
     {
      "id": "ap-case-04",
      "pool": "part",
      "topic": "Profiles: antipsychotics",
      "kind": "case",
      "stem": "A 70-year-old woman has Parkinson disease, and her family fears that any drug will make her stiffer. Looking only at EPS, which of these four is rated lowest?",
      "options": [
       {
        "t": "Quetiapine",
        "drug": "quetiapine"
       },
       {
        "t": "Risperidone",
        "drug": "risperidone"
       },
       {
        "t": "Haloperidol",
        "drug": "haloperidol"
       },
       {
        "t": "Flupenthixol",
        "drug": "flupenthixol"
       }
      ],
      "answer": 0,
      "why": "**Quetiapine** is rated none or minimal for EPS.",
      "whyNot": [
       "",
       "Rated moderate.",
       "Rated high.",
       "Rated high."
      ],
      "cmp": "eps",
      "from": [
       "quetiapine",
       "risperidone",
       "haloperidol",
       "flupenthixol"
      ]
     },
     {
      "id": "ap-case-05",
      "pool": "part",
      "topic": "Profiles: antipsychotics",
      "kind": "case",
      "stem": "The ECG of a 60-year-old woman shows a QTc at the upper limit of normal. Looking only at QTc, which of these four is rated lowest?",
      "options": [
       {
        "t": "Ziprasidone",
        "drug": "ziprasidone"
       },
       {
        "t": "Pimozide",
        "drug": "pimozide"
       },
       {
        "t": "Thioridazine",
        "drug": "thioridazine"
       },
       {
        "t": "Lurasidone",
        "drug": "lurasidone"
       }
      ],
      "answer": 3,
      "why": "**Lurasidone** is rated none or minimal for QTc.",
      "whyNot": [
       "Rated high.",
       "Rated high.",
       "Rated high.",
       ""
      ],
      "cmp": "qtc",
      "from": [
       "ziprasidone",
       "pimozide",
       "thioridazine",
       "lurasidone"
      ]
     },
     {
      "id": "ap-case-06",
      "pool": "part",
      "topic": "Profiles: antipsychotics",
      "kind": "case",
      "stem": "A 66-year-old man on two blood pressure drugs has fallen twice after getting out of bed. Looking only at low blood pressure on standing, which of these four is rated lowest?",
      "options": [
       {
        "t": "Clozapine",
        "drug": "clozapine"
       },
       {
        "t": "Chlorpromazine",
        "drug": "chlorpromazine"
       },
       {
        "t": "Haloperidol",
        "drug": "haloperidol"
       },
       {
        "t": "Iloperidone",
        "drug": "iloperidone"
       }
      ],
      "answer": 2,
      "why": "**Haloperidol** is rated low for low blood pressure on standing.",
      "whyNot": [
       "Rated high.",
       "Rated high.",
       "",
       "Rated high."
      ],
      "cmp": "ortho",
      "from": [
       "clozapine",
       "chlorpromazine",
       "haloperidol",
       "iloperidone"
      ]
     },
     {
      "id": "ap-case-07",
      "pool": "part",
      "topic": "Profiles: antipsychotics",
      "kind": "case",
      "stem": "A 63-year-old man has an enlarged prostate and trouble passing urine. Looking only at anticholinergic effects, which of these four is rated lowest?",
      "options": [
       {
        "t": "Clozapine",
        "drug": "clozapine"
       },
       {
        "t": "Risperidone",
        "drug": "risperidone"
       },
       {
        "t": "Chlorpromazine",
        "drug": "chlorpromazine"
       },
       {
        "t": "Thioridazine",
        "drug": "thioridazine"
       }
      ],
      "answer": 1,
      "why": "**Risperidone** is rated none or minimal for anticholinergic effects.",
      "whyNot": [
       "Rated high.",
       "",
       "Rated high.",
       "Rated high."
      ],
      "cmp": "ach",
      "from": [
       "clozapine",
       "risperidone",
       "chlorpromazine",
       "thioridazine"
      ]
     },
     {
      "id": "ap-case-08",
      "pool": "part",
      "topic": "Profiles: antipsychotics",
      "kind": "case",
      "stem": "A 35-year-old jeepney driver starts work at 4 a.m. and worries about daytime sleepiness. Looking only at sedation, which of these four is rated lowest?",
      "options": [
       {
        "t": "Cariprazine",
        "drug": "cariprazine"
       },
       {
        "t": "Olanzapine",
        "drug": "olanzapine"
       },
       {
        "t": "Clozapine",
        "drug": "clozapine"
       },
       {
        "t": "Levomepromazine",
        "drug": "levomepromazine"
       }
      ],
      "answer": 0,
      "why": "**Cariprazine** is rated low for sedation.",
      "whyNot": [
       "",
       "Rated high.",
       "Rated high.",
       "Rated high."
      ],
      "cmp": "sedation",
      "from": [
       "cariprazine",
       "olanzapine",
       "clozapine",
       "levomepromazine"
      ]
     },
     {
      "id": "ap-case-09",
      "pool": "part",
      "topic": "Profiles: antipsychotics",
      "kind": "case",
      "stem": "A 50-year-old woman fainted on standing, two days after her dose was raised. Looking only at low blood pressure on standing, which of these four is rated highest?",
      "options": [
       {
        "t": "Haloperidol",
        "drug": "haloperidol"
       },
       {
        "t": "Aripiprazole",
        "drug": "aripiprazole"
       },
       {
        "t": "Amisulpride",
        "drug": "amisulpride"
       },
       {
        "t": "Iloperidone",
        "drug": "iloperidone"
       }
      ],
      "answer": 3,
      "why": "**Iloperidone** is rated high for low blood pressure on standing.",
      "whyNot": [
       "Rated low.",
       "Rated low.",
       "Rated low.",
       ""
      ],
      "cmp": "ortho",
      "from": [
       "haloperidol",
       "aripiprazole",
       "amisulpride",
       "iloperidone"
      ]
     },
     {
      "id": "ap-case-10",
      "pool": "part",
      "topic": "Profiles: antipsychotics",
      "kind": "case",
      "stem": "A 19-year-old man has a stiff neck and his eyes are fixed upwards, one day after starting treatment. Looking only at EPS, which of these four is rated highest?",
      "options": [
       {
        "t": "Olanzapine",
        "drug": "olanzapine"
       },
       {
        "t": "Quetiapine",
        "drug": "quetiapine"
       },
       {
        "t": "Haloperidol",
        "drug": "haloperidol"
       },
       {
        "t": "Clozapine",
        "drug": "clozapine"
       }
      ],
      "answer": 2,
      "why": "**Haloperidol** is rated high for EPS.",
      "whyNot": [
       "Rated low.",
       "Rated none or minimal.",
       "",
       "Rated none or minimal."
      ],
      "cmp": "eps",
      "from": [
       "olanzapine",
       "quetiapine",
       "haloperidol",
       "clozapine"
      ]
     },
     {
      "id": "ap-case-11",
      "pool": "part",
      "topic": "Profiles: antipsychotics",
      "kind": "case",
      "stem": "A 40-year-old woman sleeps 14 hours a day since her antipsychotic was changed. Looking only at sedation, which of these four is rated highest?",
      "options": [
       {
        "t": "Aripiprazole",
        "drug": "aripiprazole"
       },
       {
        "t": "Chlorpromazine",
        "drug": "chlorpromazine"
       },
       {
        "t": "Amisulpride",
        "drug": "amisulpride"
       },
       {
        "t": "Paliperidone",
        "drug": "paliperidone"
       }
      ],
      "answer": 1,
      "why": "**Chlorpromazine** is rated high for sedation.",
      "whyNot": [
       "Rated low.",
       "",
       "Rated low.",
       "Rated low."
      ],
      "cmp": "sedation",
      "from": [
       "aripiprazole",
       "chlorpromazine",
       "amisulpride",
       "paliperidone"
      ]
     },
     {
      "id": "ap-case-12",
      "pool": "part",
      "topic": "Profiles: antipsychotics",
      "kind": "case",
      "stem": "A 25-year-old man has gained 8 kg in the 3 months since he started treatment. Looking only at weight and metabolic effects, which of these four is rated highest?",
      "options": [
       {
        "t": "Olanzapine",
        "drug": "olanzapine"
       },
       {
        "t": "Lurasidone",
        "drug": "lurasidone"
       },
       {
        "t": "Ziprasidone",
        "drug": "ziprasidone"
       },
       {
        "t": "Haloperidol",
        "drug": "haloperidol"
       }
      ],
      "answer": 0,
      "why": "**Olanzapine** is rated high for weight and metabolic effects.",
      "whyNot": [
       "",
       "Rated low.",
       "Rated low.",
       "Rated low."
      ],
      "cmp": "weight",
      "from": [
       "olanzapine",
       "lurasidone",
       "ziprasidone",
       "haloperidol"
      ]
     }
    ]
   },
   "mnemonics": {
    "status": "reviewed",
    "reviewed": "2026-12-26",
    "items": [
     {
      "id": "ap-mn-1",
      "kind": "app",
      "title": "Clozapine: the five boxed warnings",
      "phrase": "So Many Needles, One Drug",
      "letters": [
       [
        "S",
        "Seizures"
       ],
       [
        "M",
        "Myocarditis and cardiomyopathy"
       ],
       [
        "N",
        "Neutropenia, severe"
       ],
       [
        "O",
        "Orthostatic hypotension, bradycardia, syncope"
       ],
       [
        "D",
        "Dementia-related psychosis: higher mortality"
       ]
      ],
      "from": [
       "clozapine"
      ]
     },
     {
      "id": "ap-mn-2",
      "kind": "app",
      "title": "The three partial agonists",
      "phrase": "A, B, C",
      "letters": [
       [
        "A",
        "Aripiprazole"
       ],
       [
        "B",
        "Brexpiprazole"
       ],
       [
        "C",
        "Cariprazine"
       ]
      ],
      "from": [
       "aripiprazole",
       "brexpiprazole",
       "cariprazine"
      ]
     },
     {
      "id": "ap-mn-3",
      "kind": "app",
      "title": "The four rated high for QTc",
      "phrase": "The Pulse Drops to Zero",
      "letters": [
       [
        "T",
        "Thioridazine"
       ],
       [
        "P",
        "Pimozide"
       ],
       [
        "D",
        "Droperidol"
       ],
       [
        "Z",
        "Ziprasidone"
       ]
      ],
      "from": [
       "thioridazine",
       "pimozide",
       "droperidol",
       "ziprasidone"
      ]
     },
     {
      "id": "ap-mn-4",
      "kind": "app",
      "title": "Four to remember for high prolactin",
      "phrase": "HARP",
      "letters": [
       [
        "H",
        "Haloperidol"
       ],
       [
        "A",
        "Amisulpride"
       ],
       [
        "R",
        "Risperidone"
       ],
       [
        "P",
        "Paliperidone"
       ]
      ],
      "note": "Not the full list. Several other first-generation drugs are rated high too.",
      "from": [
       "haloperidol",
       "amisulpride",
       "risperidone",
       "paliperidone"
      ]
     },
     {
      "id": "ap-mn-5",
      "kind": "app",
      "title": "Levels rise when smoking stops",
      "phrase": "Cigarettes Out",
      "letters": [
       [
        "C",
        "Clozapine"
       ],
       [
        "O",
        "Olanzapine"
       ]
      ],
      "from": [
       "clozapine",
       "olanzapine"
      ]
     },
     {
      "id": "ap-mn-6",
      "kind": "app",
      "title": "Take with food",
      "phrase": "Lunch, then Zzz",
      "letters": [
       [
        "L",
        "Lurasidone: at least 350 calories"
       ],
       [
        "Z",
        "Ziprasidone: food raises absorption up to two-fold"
       ]
      ],
      "from": [
       "lurasidone",
       "ziprasidone"
      ]
     },
     {
      "id": "ap-mn-7",
      "kind": "published",
      "title": "Neuroleptic malignant syndrome",
      "phrase": "FEVER",
      "letters": [
       [
        "F",
        "Fever"
       ],
       [
        "E",
        "Encephalopathy"
       ],
       [
        "V",
        "Vital signs unstable"
       ],
       [
        "E",
        "Enzymes raised (CPK)"
       ],
       [
        "R",
        "Rigidity"
       ]
      ],
      "note": "Fever can come late. Do not wait for it if the rest fits.",
      "sources": [
       {
        "label": "Identify neuroleptic malignant syndrome with FEVER. Current Psychiatry, July 2005",
        "url": "https://mdedge.com/psychiatry/article/60368/identify-neuroleptic-malignant-syndrome-fever"
       },
       {
        "label": "UMEM Educational Pearls: Neuroleptic Malignant Syndrome (University of Maryland)",
        "url": "https://umem.org/educational_pearls/932"
       }
      ]
     }
    ]
   }
  }
 },
 "effects": {
  "qt": {
   "status": "reviewed",
   "reviewed": "2026-12-26",
   "title": "QT prolongation",
   "lead": "QT prolongation is delayed heart repolarisation seen on the ECG, and it matters because it can lead to **torsades de pointes** and sudden death.",
   "numbers": [
    {
     "label": "Droperidol",
     "text": "Do not give if QTc is above 440 ms in men or 450 ms in women",
     "drugs": [
      "droperidol"
     ],
     "sources": [
      {
       "label": "Droperidol Injection USP, American Regent (DailyMed), label updated March 2023",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=147e033d-d997-4ef6-8bb5-a9ba372590b2"
      }
     ]
    },
    {
     "label": "Thioridazine and gepirone",
     "text": "Do not start if QTc is above 450 ms",
     "drugs": [
      "thioridazine",
      "gepirone"
     ],
     "sources": [
      {
       "label": "Thioridazine tablets label, DailyMed (Mylan, revised 1/2025)",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=56b3f4c2-52af-4947-b225-6808ae9f26f5"
      },
      {
       "label": "Exxua full prescribing information (revised 7/2025)",
       "url": "https://exxuahcp.com/pdf/exxua-full-prescribing-information.pdf"
      }
     ]
    },
    {
     "label": "Gepirone dose increases",
     "text": "Do not increase the dose if QTcF is above 450 ms",
     "drugs": [
      "gepirone"
     ],
     "sources": [
      {
       "label": "Exxua full prescribing information (revised 7/2025)",
       "url": "https://exxuahcp.com/pdf/exxua-full-prescribing-information.pdf"
      }
     ]
    },
    {
     "label": "Stop above 500 ms",
     "text": "Stop if QTc is over 500 ms (citalopram, iloperidone and ziprasidone: if it stays there)",
     "drugs": [
      "citalopram",
      "clozapine",
      "iloperidone",
      "thioridazine",
      "ziprasidone"
     ],
     "sources": [
      {
       "label": "Celexa full prescribing information (AbbVie), revised 10/2023",
       "url": "https://www.rxabbvie.com/pdf/celexa_pi.pdf"
      },
      {
       "label": "Fanapt prescribing information, DailyMed, revised 5/2026",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=33f60b40-3fca-11de-8f56-0002a5d5c51b"
      },
      {
       "label": "Thioridazine tablets label, DailyMed (Mylan, revised 1/2025)",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=56b3f4c2-52af-4947-b225-6808ae9f26f5"
      },
      {
       "label": "Geodon prescribing information (FDA, revised 1/2025)",
       "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2025/020825s065%2C020919s053lbl.pdf"
      }
     ]
    },
    {
     "label": "Pimozide",
     "text": "Stop increasing and consider a lower dose if QTc is over 470 ms (children) or 520 ms (adults), or more than 25% above baseline",
     "drugs": [
      "pimozide"
     ],
     "sources": [
      {
       "label": "Pimozide tablets USP prescribing information (Par), DailyMed, revised 6/2026",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=70b079e2-a1f7-4a93-8685-d60a4d7c1280"
      }
     ]
    }
   ],
   "sections": {
    "recognise": [
     "**Dizziness, palpitations or syncope** need evaluation (citalopram).",
     "Ask about palpitations, fainting and dizziness, and investigate them, for example with a Holter (ziprasidone).",
     "Get an ECG for palpitations, dizziness or syncope (iloperidone)."
    ],
    "why": [
     "QT prolongation reflects **delayed cardiac repolarisation** (droperidol).",
     "Labels link it to **torsades de pointes**, ventricular arrhythmia and sudden death.",
     "For some drugs the rise is **dose-related**, such as thioridazine and escitalopram.",
     "Enzyme inhibitors can raise drug levels and so QT risk, as with pimozide."
    ],
    "risk": [
     "**Low potassium or magnesium**, including from diuretics.",
     "**Other QT-prolonging drugs** taken together.",
     "**Congenital long QT** or a past arrhythmia.",
     "Heart failure, recent heart attack or a slow heart rate.",
     "Older age, high doses, or IV haloperidol."
    ],
    "monitor": [
     "**ECG** at baseline and periodically for drugs such as thioridazine and pimozide.",
     "Droperidol: 12-lead ECG before every dose and for 2 to 3 hours after.",
     "**Potassium and magnesium** in at-risk patients.",
     "Routine screening ECGs are of uncertain value with ziprasidone; investigate symptoms."
    ],
    "todo": [
     "**Correct low potassium or magnesium** before starting.",
     "Check the whole drug list and avoid combining QT-prolonging drugs.",
     "Compare the QTc with the drug's own start and stop limits.",
     "Check contraindications, such as congenital long QT."
    ],
    "emergency": [
     "**Stop the drug** at its label limit, for example a QTc that stays above 500 ms.",
     "Thioridazine overdose: monitor the ECG for several days and avoid quinidine, procainamide and disopyramide.",
     "Consider an ECG in hydroxyzine overdose.",
     "Torsades is a medical emergency: call for help and follow your hospital's emergency protocol."
    ]
   },
   "sectionSources": [
    {
     "label": "Droperidol Injection USP, American Regent (DailyMed), label updated March 2023",
     "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=147e033d-d997-4ef6-8bb5-a9ba372590b2"
    },
    {
     "label": "Celexa full prescribing information (AbbVie), revised 10/2023",
     "url": "https://www.rxabbvie.com/pdf/celexa_pi.pdf"
    },
    {
     "label": "Geodon prescribing information (FDA, revised 1/2025)",
     "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2025/020825s065%2C020919s053lbl.pdf"
    },
    {
     "label": "Thioridazine tablets label, DailyMed (Mylan, revised 1/2025)",
     "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=56b3f4c2-52af-4947-b225-6808ae9f26f5"
    },
    {
     "label": "Pimozide tablets USP prescribing information (Par), DailyMed, revised 6/2026",
     "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=70b079e2-a1f7-4a93-8685-d60a4d7c1280"
    },
    {
     "label": "Fanapt prescribing information, DailyMed, revised 5/2026",
     "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=33f60b40-3fca-11de-8f56-0002a5d5c51b"
    }
   ],
   "questions": [
    {
     "id": "qt-q-01",
     "pool": "any",
     "mk": null,
     "topic": "QT: thresholds",
     "kind": "fact",
     "stem": "Above which QTc should droperidol not be given to a man?",
     "options": [
      {
       "t": "440 ms"
      },
      {
       "t": "470 ms"
      },
      {
       "t": "500 ms"
      },
      {
       "t": "520 ms"
      }
     ],
     "answer": 0,
     "why": "The limit is 440 ms in men and 450 ms in women.",
     "whyNot": [
      "",
      "This is not the droperidol limit.",
      "500 ms is a stop limit for other drugs.",
      "This is the pimozide adult figure."
     ],
     "sources": [
      {
       "label": "Droperidol Injection USP, American Regent (DailyMed), label updated March 2023",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=147e033d-d997-4ef6-8bb5-a9ba372590b2"
      }
     ]
    },
    {
     "id": "qt-q-02",
     "pool": "any",
     "mk": null,
     "topic": "QT: thresholds",
     "kind": "case",
     "stem": "A baseline ECG before thioridazine shows a QTc of 465 ms. What does the label limit say?",
     "options": [
      {
       "t": "Start, and repeat the ECG in a year"
      },
      {
       "t": "Do not start, because the QTc is above 450 ms"
      },
      {
       "t": "Start at half the dose"
      },
      {
       "t": "The limit applies only above 500 ms"
      }
     ],
     "answer": 1,
     "why": "Thioridazine should not be started if QTc is over 450 ms.",
     "whyNot": [
      "The baseline is already over the limit.",
      "",
      "The label gives no half-dose option for this.",
      "500 ms is the stop limit, not the start limit."
     ],
     "sources": [
      {
       "label": "Thioridazine tablets label, DailyMed (Mylan, revised 1/2025)",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=56b3f4c2-52af-4947-b225-6808ae9f26f5"
      }
     ]
    },
    {
     "id": "qt-q-03",
     "pool": "any",
     "mk": null,
     "topic": "QT: risk factors",
     "kind": "fact",
     "stem": "Which pair of blood results should be checked and corrected in patients at risk of QT prolongation?",
     "options": [
      {
       "t": "Sodium and chloride"
      },
      {
       "t": "Calcium and phosphate"
      },
      {
       "t": "Potassium and magnesium"
      },
      {
       "t": "Urea and uric acid"
      }
     ],
     "answer": 2,
     "why": "Low potassium or magnesium raises the risk.",
     "whyNot": [
      "These are not the pair named.",
      "These are not the pair named.",
      "",
      "These are not the pair named."
     ],
     "sources": [
      {
       "label": "Celexa full prescribing information (AbbVie), revised 10/2023",
       "url": "https://www.rxabbvie.com/pdf/celexa_pi.pdf"
      },
      {
       "label": "Geodon prescribing information (FDA, revised 1/2025)",
       "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2025/020825s065%2C020919s053lbl.pdf"
      }
     ]
    },
    {
     "id": "qt-q-04",
     "pool": "any",
     "mk": null,
     "topic": "QT: interactions",
     "kind": "fact",
     "stem": "Which of these is contraindicated with ziprasidone because both prolong QT?",
     "options": [
      {
       "t": "Aripiprazole",
       "drug": "aripiprazole"
      },
      {
       "t": "Lurasidone",
       "drug": "lurasidone"
      },
      {
       "t": "Cariprazine",
       "drug": "cariprazine"
      },
      {
       "t": "Thioridazine",
       "drug": "thioridazine"
      }
     ],
     "answer": 3,
     "why": "The ziprasidone label names thioridazine among the contraindicated QT drugs.",
     "whyNot": [
      "It is not named and is rated none or minimal for QTc.",
      "It is not named and is rated none or minimal for QTc.",
      "It is not named and is rated none or minimal for QTc.",
      ""
     ],
     "sources": [
      {
       "label": "Geodon prescribing information (FDA, revised 1/2025)",
       "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2025/020825s065%2C020919s053lbl.pdf"
      }
     ]
    },
    {
     "id": "qt-q-05",
     "pool": "any",
     "mk": null,
     "topic": "QT: monitoring",
     "kind": "fact",
     "stem": "Which drug needs a 12-lead ECG before every dose?",
     "options": [
      {
       "t": "Haloperidol",
       "drug": "haloperidol"
      },
      {
       "t": "Droperidol",
       "drug": "droperidol"
      },
      {
       "t": "Quetiapine",
       "drug": "quetiapine"
      },
      {
       "t": "Paliperidone",
       "drug": "paliperidone"
      }
     ],
     "answer": 1,
     "why": "This is in the droperidol boxed warning.",
     "whyNot": [
      "ECG is listed for IV use, high doses or cardiac risk.",
      "",
      "ECG is listed when there are QT risk factors.",
      "ECG is listed with QT risk factors or other QT drugs."
     ],
     "sources": [
      {
       "label": "Droperidol Injection USP, American Regent (DailyMed), label updated March 2023",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=147e033d-d997-4ef6-8bb5-a9ba372590b2"
      },
      {
       "label": "Haldol and Haldol Decanoate prescribing information (FDA label)",
       "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2019/015923s095,018701s073lbl.pdf"
      },
      {
       "label": "Seroquel prescribing information (DailyMed)",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=0584dda8-bc3c-48fe-1a90-79608f78e8a0"
      },
      {
       "label": "Invega extended-release tablets prescribing information (DailyMed)",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=7b8e5b26-b9e4-4704-921b-3c3c0d159916"
      }
     ]
    },
    {
     "id": "qt-q-06",
     "pool": "any",
     "mk": null,
     "topic": "QT: recognition",
     "kind": "case",
     "stem": "A patient on citalopram reports palpitations and a fainting episode. What does the label ask for?",
     "options": [
      {
       "t": "Evaluate the symptoms"
      },
      {
       "t": "Double the dose"
      },
      {
       "t": "Check prolactin"
      },
      {
       "t": "Wait for the next yearly review"
      }
     ],
     "answer": 0,
     "why": "Dizziness, palpitations or syncope should be evaluated.",
     "whyNot": [
      "",
      "Higher doses raise QT risk.",
      "Prolactin does not explain this.",
      "The symptoms need evaluation."
     ],
     "sources": [
      {
       "label": "Celexa full prescribing information (AbbVie), revised 10/2023",
       "url": "https://www.rxabbvie.com/pdf/celexa_pi.pdf"
      }
     ]
    },
    {
     "id": "qt-q-07",
     "pool": "any",
     "mk": null,
     "topic": "QT: thresholds",
     "kind": "fact",
     "stem": "At which persistent QTc does the ziprasidone label say to stop?",
     "options": [
      {
       "t": "Over 400 ms"
      },
      {
       "t": "Over 440 ms"
      },
      {
       "t": "Over 500 ms"
      },
      {
       "t": "Over 600 ms"
      }
     ],
     "answer": 2,
     "why": "Stop if QTc is persistently over 500 ms.",
     "whyNot": [
      "This is not the stated limit.",
      "This is the droperidol limit for men.",
      "",
      "This is not the stated limit."
     ],
     "sources": [
      {
       "label": "Geodon prescribing information (FDA, revised 1/2025)",
       "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2025/020825s065%2C020919s053lbl.pdf"
      }
     ]
    },
    {
     "id": "qt-q-08",
     "pool": "any",
     "mk": null,
     "topic": "QT: route",
     "kind": "fact",
     "stem": "With which way of giving haloperidol are QT prolongation and torsades more likely?",
     "options": [
      {
       "t": "Low oral doses"
      },
      {
       "t": "Monthly decanoate at a low dose"
      },
      {
       "t": "Oral solution"
      },
      {
       "t": "Intravenous use"
      }
     ],
     "answer": 3,
     "why": "Risk is higher with IV use and high doses, and ECG monitoring is needed.",
     "whyNot": [
      "High doses, not low ones, raise the risk.",
      "The label does not name this.",
      "The label does not name this.",
      ""
     ],
     "sources": [
      {
       "label": "Haldol and Haldol Decanoate prescribing information (FDA label)",
       "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2019/015923s095,018701s073lbl.pdf"
      },
      {
       "label": "Haloperidol lactate injection, Fresenius Kabi (DailyMed)",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=a9970612-0ab3-4a8b-ae84-231738d913a4"
      }
     ]
    }
   ]
  }
 }
};
