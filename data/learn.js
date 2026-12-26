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
   ]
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
