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
     "blonanserin",
     "cyamemazine",
     "flupenthixol",
     "levomepromazine",
     "perospirone",
     "pimozide",
     "pipothiazine",
     "sertindole",
     "sulpiride",
     "xanomeline-trospium",
     "zotepine",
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
     "every": "Relprevv (into muscle): every 2 or 4 weeks. Weltruza (under the skin): once a month",
     "cover": "No oral overlap or loading dose for either",
     "extra": "Relprevv: observe for at least 3 hours after every injection. Weltruza: no set observation period, but warn about the same syndrome each time",
     "sources": [
      {
       "label": "Zyprexa Relprevv prescribing information (FDA label)",
       "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/022173s043lbl022173s040lbl.pdf"
      },
      {
       "label": "Weltruza (olanzapine) prescribing information (FDA label), revised October 2026",
       "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/219007Orig1s000lbl.pdf"
      }
     ]
    },
    {
     "drug": "paliperidone",
     "every": "Monthly, 3-monthly or 6-monthly by product",
     "cover": "No oral overlap needed",
     "extra": "Injections not recommended if creatinine clearance is under 50 mL/min",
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
        "what": "Olanzapine: weight every month. Some other entries ask for weight often, without giving an interval"
       },
       {
        "when": "At 12 weeks",
        "what": "Weight, glucose or HbA1c, and lipids"
       },
       {
        "when": "After that",
        "what": "Weight, glucose and lipids every year, sooner if weight is rising. Olanzapine: weight every 3 months"
       }
      ],
      "note": "The 12-week and yearly checks are the schedule in the olanzapine, quetiapine, risperidone, paliperidone and aripiprazole entries. Only the olanzapine entry asks for weight every month at first. Other entries differ: some say often or periodically, some give no timing and some do not mention weight.",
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
      "a": "Any QT-prolonging antipsychotic",
      "b": "another QT-prolonging drug",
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
  },
  "ssri-snri": {
   "status": "reviewed",
   "reviewed": "2026-12-26",
   "cls": "antidepressants",
   "groups": [
    "ssri",
    "snri"
   ],
   "label": "SSRIs and SNRIs",
   "drillAlso": [
    "tca",
    "maoi"
   ],
   "boxed": {
    "shared": "All of them carry the boxed warning on **suicidal thoughts and behaviour in children, adolescents and young adults**. Watch everyone who starts one, above all early and when the dose changes.",
    "exceptions": [
     {
      "drugs": [
       "fluoxetine"
      ],
      "text": "The combination with olanzapine (Symbyax) is also boxed for **higher death rates in elderly people with dementia-related psychosis**."
     }
    ],
    "none": [],
    "sources": [
     {
      "label": "Celexa full prescribing information (AbbVie), revised 10/2023",
      "url": "https://www.rxabbvie.com/pdf/celexa_pi.pdf"
     },
     {
      "label": "Effexor XR (Viatris) label, DailyMed, revised 8/2023",
      "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=c848a5d8-ba94-4c84-80e3-0bf35fb8e32e"
     },
     {
      "label": "Prozac prescribing information (FDA label PDF), revised 8/2023",
      "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2023/018936%20s112lbl.pdf"
     },
     {
      "label": "Symbyax prescribing information (FDA label PDF), revised 9/2021",
      "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2021/021520s054lbl.pdf"
     }
    ]
   },
   "mustKnow": [
    {
     "id": "ss-mk-01",
     "title": "Boxed warning, and what to ask first",
     "text": "All of them are boxed for {{suicidal thoughts and behaviour}} in children, adolescents and young adults. Before the first dose, ask about a personal or family history of {{bipolar disorder}} or mania.",
     "drugs": [
      "sertraline",
      "citalopram",
      "venlafaxine",
      "vilazodone"
     ],
     "sources": [
      {
       "label": "Zoloft prescribing information, revised 8/2023 (FDA); page notes it may not be the latest",
       "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2023/019839s108%2C20990s062lbl.pdf"
      },
      {
       "label": "Celexa full prescribing information (AbbVie), revised 10/2023",
       "url": "https://www.rxabbvie.com/pdf/celexa_pi.pdf"
      },
      {
       "label": "Effexor XR (Viatris) label, DailyMed, revised 8/2023",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=c848a5d8-ba94-4c84-80e3-0bf35fb8e32e"
      },
      {
       "label": "Viibryd prescribing information (AbbVie, revised 10/2023)",
       "url": "https://www.rxabbvie.com/pdf/viibryd_pi.pdf"
      }
     ]
    },
    {
     "id": "ss-mk-02",
     "title": "Sexual side effects",
     "text": "{{Paroxetine}}, {{sertraline}} and {{venlafaxine}} are rated high for sexual side effects. {{Vilazodone}} is the only one of this set rated low.",
     "drugs": [
      "paroxetine",
      "sertraline",
      "venlafaxine",
      "vilazodone"
     ],
     "sources": [
      {
       "label": "Paxil tablets and oral suspension (Apotex), DailyMed, revised 9/2026, updated 29 September 2026",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=ef3b5cbe-f9e1-c1ac-79da-cfe14e3a7e7e"
      },
      {
       "label": "Zoloft prescribing information, revised 8/2023 (FDA); page notes it may not be the latest",
       "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2023/019839s108%2C20990s062lbl.pdf"
      },
      {
       "label": "Effexor XR (Viatris) label, DailyMed, revised 8/2023",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=c848a5d8-ba94-4c84-80e3-0bf35fb8e32e"
      },
      {
       "label": "Viibryd prescribing information (AbbVie, revised 10/2023)",
       "url": "https://www.rxabbvie.com/pdf/viibryd_pi.pdf"
      }
     ]
    },
    {
     "id": "ss-mk-03",
     "title": "The MAOI gap",
     "text": "After an MAOI, wait at least {{14 days}} before starting any of these. Going the other way the gap depends on the drug: {{5 weeks}} after fluoxetine, {{21 days}} after vortioxetine, 14 days after the other SSRIs, 7 days after venlafaxine, desvenlafaxine or levomilnacipran, and 5 days after duloxetine or milnacipran.",
     "drugs": [
      "fluoxetine",
      "vortioxetine",
      "sertraline",
      "venlafaxine",
      "duloxetine",
      "milnacipran"
     ],
     "sources": [
      {
       "label": "Prozac prescribing information (FDA label PDF), revised 8/2023",
       "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2023/018936%20s112lbl.pdf"
      },
      {
       "label": "Trintellix (Takeda) label, DailyMed, revised 2/2025",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=1a5b68e2-14d0-419d-9ec6-1ca97145e838"
      },
      {
       "label": "Zoloft prescribing information, revised 8/2023 (FDA); page notes it may not be the latest",
       "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2023/019839s108%2C20990s062lbl.pdf"
      },
      {
       "label": "Effexor XR (Viatris) label, DailyMed, revised 8/2023",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=c848a5d8-ba94-4c84-80e3-0bf35fb8e32e"
      },
      {
       "label": "Cymbalta prescribing information (Lilly), revised 8/2023",
       "url": "https://uspl.lilly.com/cymbalta/cymbalta.html"
      },
      {
       "label": "Savella prescribing information, DailyMed (revised 9/2025)",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=16a4a314-f97e-4e91-95e9-576a3773d284"
      }
     ]
    },
    {
     "id": "ss-mk-04",
     "title": "Citalopram has a ceiling",
     "text": "Citalopram prolongs the QT interval with dose: never above {{40 mg}} a day. The limit is {{20 mg}} a day over age 60, in liver impairment, in CYP2C19 poor metabolisers, and with a CYP2C19 inhibitor such as {{omeprazole}}.",
     "drugs": [
      "citalopram"
     ],
     "sources": [
      {
       "label": "Celexa full prescribing information (AbbVie), revised 10/2023",
       "url": "https://www.rxabbvie.com/pdf/celexa_pi.pdf"
      }
     ]
    },
    {
     "id": "ss-mk-05",
     "title": "The three strongest enzyme blockers",
     "text": "{{Fluoxetine}} and {{paroxetine}} are strong CYP2D6 inhibitors. {{Fluvoxamine}} blocks CYP1A2, 2C9, 2C19 and 3A4, and must not be given with {{tizanidine}}.",
     "drugs": [
      "fluoxetine",
      "paroxetine",
      "fluvoxamine"
     ],
     "sources": [
      {
       "label": "Prozac prescribing information (FDA label PDF), revised 8/2023",
       "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2023/018936%20s112lbl.pdf"
      },
      {
       "label": "Paxil tablets and oral suspension (Apotex), DailyMed, revised 9/2026, updated 29 September 2026",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=ef3b5cbe-f9e1-c1ac-79da-cfe14e3a7e7e"
      },
      {
       "label": "Fluvoxamine maleate tablets prescribing information (FDA label PDF), revised 8/2023",
       "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2023/021519s026lbl.pdf"
      }
     ]
    },
    {
     "id": "ss-mk-06",
     "title": "Two cautions for paroxetine",
     "text": "Paroxetine may make {{tamoxifen}} work less well, because it blocks CYP2D6. Use in the {{first trimester}} is linked to a small rise in {{heart defects}} in the baby.",
     "drugs": [
      "paroxetine"
     ],
     "sources": [
      {
       "label": "Paxil tablets and oral suspension (Apotex), DailyMed, revised 9/2026, updated 29 September 2026",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=ef3b5cbe-f9e1-c1ac-79da-cfe14e3a7e7e"
      }
     ]
    },
    {
     "id": "ss-mk-07",
     "title": "SNRIs and blood pressure",
     "text": "Check {{blood pressure}} before and during treatment with every SNRI. With venlafaxine the rise goes up with the {{dose}}. Levomilnacipran and milnacipran also raise the {{heart rate}}.",
     "drugs": [
      "venlafaxine",
      "desvenlafaxine",
      "duloxetine",
      "levomilnacipran",
      "milnacipran"
     ],
     "sources": [
      {
       "label": "Effexor XR (Viatris) label, DailyMed, revised 8/2023",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=c848a5d8-ba94-4c84-80e3-0bf35fb8e32e"
      },
      {
       "label": "Pristiq FDA label, revised 8/2023",
       "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2023/021992s051lbl.pdf"
      },
      {
       "label": "Cymbalta prescribing information (Lilly), revised 8/2023",
       "url": "https://uspl.lilly.com/cymbalta/cymbalta.html"
      },
      {
       "label": "Fetzima prescribing information (AbbVie, revised 4/2024)",
       "url": "https://www.rxabbvie.com/pdf/fetzima_pi.pdf"
      },
      {
       "label": "Savella prescribing information, DailyMed (revised 9/2025)",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=16a4a314-f97e-4e91-95e9-576a3773d284"
      }
     ]
    },
    {
     "id": "ss-mk-08",
     "title": "Stopping",
     "text": "{{Taper}} rather than stop suddenly. Sudden stopping is a marked problem with {{venlafaxine}} and {{paroxetine}}. {{Fluoxetine}} partly tapers itself because of its long half-life. Vortioxetine is the exception: 10 mg or less can be stopped at once, and higher doses go to 10 mg for a week first.",
     "drugs": [
      "venlafaxine",
      "paroxetine",
      "fluoxetine",
      "vortioxetine"
     ],
     "sources": [
      {
       "label": "Effexor XR (Viatris) label, DailyMed, revised 8/2023",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=c848a5d8-ba94-4c84-80e3-0bf35fb8e32e"
      },
      {
       "label": "Paxil tablets and oral suspension (Apotex), DailyMed, revised 9/2026, updated 29 September 2026",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=ef3b5cbe-f9e1-c1ac-79da-cfe14e3a7e7e"
      },
      {
       "label": "Prozac prescribing information (FDA label PDF), revised 8/2023",
       "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2023/018936%20s112lbl.pdf"
      },
      {
       "label": "Trintellix (Takeda) label, DailyMed, revised 2/2025",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=1a5b68e2-14d0-419d-9ec6-1ca97145e838"
      }
     ]
    },
    {
     "id": "ss-mk-09",
     "title": "When to avoid duloxetine",
     "text": "Avoid duloxetine in {{chronic liver disease}} or cirrhosis, and when the GFR is under {{30 mL/min}}.",
     "drugs": [
      "duloxetine"
     ],
     "sources": [
      {
       "label": "Cymbalta prescribing information (Lilly), revised 8/2023",
       "url": "https://uspl.lilly.com/cymbalta/cymbalta.html"
      }
     ]
    },
    {
     "id": "ss-mk-10",
     "title": "Bleeding and low sodium",
     "text": "SSRIs and SNRIs can raise the risk of {{bleeding}}, more so with NSAIDs, aspirin or warfarin. Any of them can cause {{low sodium}}, above all in {{older adults}} and people on diuretics.",
     "drugs": [
      "sertraline",
      "paroxetine",
      "venlafaxine",
      "duloxetine"
     ],
     "sources": [
      {
       "label": "Zoloft prescribing information, revised 8/2023 (FDA); page notes it may not be the latest",
       "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2023/019839s108%2C20990s062lbl.pdf"
      },
      {
       "label": "Paxil tablets and oral suspension (Apotex), DailyMed, revised 9/2026, updated 29 September 2026",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=ef3b5cbe-f9e1-c1ac-79da-cfe14e3a7e7e"
      },
      {
       "label": "Effexor XR (Viatris) label, DailyMed, revised 8/2023",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=c848a5d8-ba94-4c84-80e3-0bf35fb8e32e"
      },
      {
       "label": "Cymbalta prescribing information (Lilly), revised 8/2023",
       "url": "https://uspl.lilly.com/cymbalta/cymbalta.html"
      }
     ]
    }
   ],
   "tags": [
    {
     "label": "Also act on serotonin receptors",
     "drugs": [
      "vilazodone",
      "vortioxetine"
     ]
    },
    {
     "label": "Closely related",
     "drugs": [
      "citalopram",
      "escitalopram"
     ]
    },
    {
     "label": "Venlafaxine and its active metabolite",
     "drugs": [
      "venlafaxine",
      "desvenlafaxine"
     ]
    },
    {
     "label": "US label is for fibromyalgia only",
     "drugs": [
      "milnacipran"
     ]
    }
   ],
   "familyRule": "Both groups block **serotonin** reuptake. **SNRIs** also block **norepinephrine** reuptake, which is why every SNRI needs blood pressure checks.",
   "receptors": [
    {
     "target": "Serotonin transporter (SERT)",
     "effect": "Early nausea and sexual side effects",
     "dim": "sexual",
     "note": "Every SSRI and SNRI blocks it.",
     "sources": [
      {
       "label": "Ferguson 2001: SSRI adverse effects and tolerability",
       "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC181155/"
      },
      {
       "label": "Table: antidepressant classes, actions and side effects (2023)",
       "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC9953611/table/biomedicines-11-00550-t001"
      }
     ]
    },
    {
     "target": "Serotonin transporter (SERT)",
     "effect": "Low sodium in older people",
     "dim": null,
     "note": "More likely with a diuretic.",
     "sources": [
      {
       "label": "Ferguson 2001: SSRI adverse effects and tolerability",
       "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC181155/"
      },
      {
       "label": "Zoloft prescribing information, revised 8/2023 (FDA); page notes it may not be the latest",
       "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2023/019839s108%2C20990s062lbl.pdf"
      }
     ]
    },
    {
     "target": "Norepinephrine transporter (NET)",
     "effect": "Higher blood pressure and heart rate",
     "dim": null,
     "note": "SNRIs only. Fastest pulse with levomilnacipran and milnacipran.",
     "sources": [
      {
       "label": "Table: antidepressant classes, actions and side effects (2023)",
       "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC9953611/table/biomedicines-11-00550-t001"
      },
      {
       "label": "Fetzima prescribing information (AbbVie, revised 4/2024)",
       "url": "https://www.rxabbvie.com/pdf/fetzima_pi.pdf"
      },
      {
       "label": "Savella prescribing information, DailyMed (revised 9/2025)",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=16a4a314-f97e-4e91-95e9-576a3773d284"
      },
      {
       "label": "Effexor XR (Viatris) label, DailyMed, revised 8/2023",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=c848a5d8-ba94-4c84-80e3-0bf35fb8e32e"
      }
     ]
    },
    {
     "target": "Muscarinic receptors",
     "effect": "Dry mouth and constipation",
     "dim": "ach",
     "note": "Paroxetine is rated moderate, the others low or none. Dry mouth can still occur with a low rating.",
     "sources": [
      {
       "label": "StatPearls: Physiology, Acetylcholine",
       "url": "https://www.ncbi.nlm.nih.gov/books/NBK557825/"
      },
      {
       "label": "Paxil tablets and oral suspension (Apotex), DailyMed, revised 9/2026, updated 29 September 2026",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=ef3b5cbe-f9e1-c1ac-79da-cfe14e3a7e7e"
      }
     ]
    },
    {
     "target": "CYP2D6",
     "effect": "Higher levels of tricyclics and metoprolol",
     "dim": "interact",
     "note": "Fluoxetine and paroxetine block it strongly, duloxetine moderately.",
     "sources": [
      {
       "label": "Prozac prescribing information (FDA label PDF), revised 8/2023",
       "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2023/018936%20s112lbl.pdf"
      },
      {
       "label": "Paxil tablets and oral suspension (Apotex), DailyMed, revised 9/2026, updated 29 September 2026",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=ef3b5cbe-f9e1-c1ac-79da-cfe14e3a7e7e"
      },
      {
       "label": "Cymbalta prescribing information (Lilly), revised 8/2023",
       "url": "https://uspl.lilly.com/cymbalta/cymbalta.html"
      }
     ]
    },
    {
     "target": "CYP1A2",
     "effect": "Higher levels of tizanidine and theophylline",
     "dim": null,
     "note": "Fluvoxamine. It blocks CYP2C9, 2C19 and 3A4 too.",
     "sources": [
      {
       "label": "Fluvoxamine maleate tablets prescribing information (FDA label PDF), revised 8/2023",
       "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2023/021519s026lbl.pdf"
      }
     ]
    }
   ],
   "questions": [
    {
     "id": "ss-q-01",
     "pool": "pre",
     "topic": "Switching: SSRIs and SNRIs",
     "kind": "fact",
     "stem": "Fluoxetine has just been stopped. How long must pass before an MAOI can start?",
     "options": [
      {
       "t": "At least 3 days"
      },
      {
       "t": "At least 5 weeks"
      },
      {
       "t": "At least 1 week"
      },
      {
       "t": "At least 2 weeks"
      }
     ],
     "answer": 1,
     "why": "Fluoxetine and its active metabolite leave slowly, so its gap is the longest of the group.",
     "whyNot": [
      "Far too short for any of these drugs.",
      "",
      "This is the gap after venlafaxine, not fluoxetine.",
      "This is the gap after most other SSRIs."
     ],
     "from": [
      "fluoxetine"
     ],
     "mk": "ss-mk-03"
    },
    {
     "id": "ss-q-02",
     "pool": "pre",
     "topic": "QTc and dose: SSRIs and SNRIs",
     "kind": "fact",
     "stem": "What daily dose of citalopram should never be exceeded, even in a healthy young adult?",
     "options": [
      {
       "t": "20 mg"
      },
      {
       "t": "60 mg"
      },
      {
       "t": "40 mg"
      },
      {
       "t": "80 mg"
      }
     ],
     "answer": 2,
     "why": "Citalopram prolongs the QT interval with dose, so 40 mg a day is never exceeded.",
     "whyNot": [
      "This is the limit for four groups, such as people over 60.",
      "Above the limit, because of QT prolongation.",
      "",
      "Above the limit, because of QT prolongation."
     ],
     "from": [
      "citalopram"
     ],
     "mk": "ss-mk-04"
    },
    {
     "id": "ss-q-03",
     "pool": "pre",
     "topic": "CYP interactions: SSRIs and SNRIs",
     "kind": "fact",
     "stem": "Which of these four is rated highest for CYP interactions?",
     "options": [
      {
       "t": "Escitalopram",
       "drug": "escitalopram"
      },
      {
       "t": "Desvenlafaxine",
       "drug": "desvenlafaxine"
      },
      {
       "t": "Levomilnacipran",
       "drug": "levomilnacipran"
      },
      {
       "t": "Paroxetine",
       "drug": "paroxetine"
      }
     ],
     "answer": 3,
     "why": "Paroxetine is a strong CYP2D6 inhibitor and is rated high.",
     "whyNot": [
      "Rated low.",
      "Rated low.",
      "Rated low.",
      ""
     ],
     "from": [
      "paroxetine",
      "escitalopram",
      "desvenlafaxine",
      "levomilnacipran"
     ],
     "mk": "ss-mk-05",
     "cmp": "interact"
    },
    {
     "id": "ss-q-04",
     "pool": "pre",
     "topic": "Blood pressure: SSRIs and SNRIs",
     "kind": "fact",
     "stem": "What should be checked before starting venlafaxine and regularly afterwards?",
     "options": [
      {
       "t": "Blood pressure"
      },
      {
       "t": "Neutrophil count"
      },
      {
       "t": "Prolactin"
      },
      {
       "t": "Thyroid function"
      }
     ],
     "answer": 0,
     "why": "Venlafaxine can cause a sustained, dose-related rise in blood pressure.",
     "whyNot": [
      "",
      "This belongs to clozapine.",
      "Its entry does not ask for this.",
      "Its entry does not ask for this."
     ],
     "from": [
      "venlafaxine"
     ],
     "mk": "ss-mk-07"
    },
    {
     "id": "ss-q-05",
     "pool": "pre",
     "topic": "Boxed warnings: SSRIs and SNRIs",
     "kind": "fact",
     "stem": "What does the boxed warning shared by all SSRIs and SNRIs concern?",
     "options": [
      {
       "t": "Severe neutropenia"
      },
      {
       "t": "Suicidal thoughts and behaviour in young people"
      },
      {
       "t": "Death in dementia-related psychosis"
      },
      {
       "t": "Liver failure"
      }
     ],
     "answer": 1,
     "why": "It covers children, adolescents and young adults.",
     "whyNot": [
      "This is boxed for clozapine.",
      "",
      "This is the shared warning of antipsychotics.",
      "This is not their shared warning."
     ],
     "from": [
      "sertraline",
      "venlafaxine"
     ],
     "mk": "ss-mk-01"
    },
    {
     "id": "ss-q-06",
     "pool": "post",
     "topic": "Boxed warnings: SSRIs and SNRIs",
     "kind": "fact",
     "stem": "In the pooled trials on the citalopram label, which age group had the most extra cases of suicidal thoughts and behaviour per 1,000 treated?",
     "options": [
      {
       "t": "18 to 24"
      },
      {
       "t": "25 to 64"
      },
      {
       "t": "Under 18"
      },
      {
       "t": "65 and over"
      }
     ],
     "answer": 2,
     "why": "About 14 extra cases per 1,000 under 18. The extra risk shrinks with age, and at 25 and over there were fewer cases than on placebo.",
     "whyNot": [
      "About 5 extra cases per 1,000.",
      "About 1 case fewer per 1,000.",
      "",
      "About 6 cases fewer per 1,000."
     ],
     "from": [
      "citalopram"
     ],
     "mk": "ss-mk-01"
    },
    {
     "id": "ss-q-07",
     "pool": "post",
     "topic": "Sexual side effects: SSRIs and SNRIs",
     "kind": "fact",
     "stem": "Which of these four is rated lowest for sexual side effects?",
     "options": [
      {
       "t": "Paroxetine",
       "drug": "paroxetine"
      },
      {
       "t": "Sertraline",
       "drug": "sertraline"
      },
      {
       "t": "Venlafaxine",
       "drug": "venlafaxine"
      },
      {
       "t": "Vilazodone",
       "drug": "vilazodone"
      }
     ],
     "answer": 3,
     "why": "Vilazodone is rated low.",
     "whyNot": [
      "Rated high.",
      "Rated high.",
      "Rated high.",
      ""
     ],
     "from": [
      "vilazodone",
      "paroxetine",
      "sertraline",
      "venlafaxine"
     ],
     "mk": "ss-mk-02",
     "cmp": "sexual"
    },
    {
     "id": "ss-q-08",
     "pool": "post",
     "topic": "Switching: SSRIs and SNRIs",
     "kind": "fact",
     "stem": "Venlafaxine is being replaced by an MAOI. What is the shortest gap after the last venlafaxine dose?",
     "options": [
      {
       "t": "7 days"
      },
      {
       "t": "1 day"
      },
      {
       "t": "14 days"
      },
      {
       "t": "5 weeks"
      }
     ],
     "answer": 0,
     "why": "At least 7 days after venlafaxine, and at least 14 days after an MAOI.",
     "whyNot": [
      "",
      "Too short: this risks serotonin syndrome.",
      "This is the gap in the other direction, from an MAOI to venlafaxine.",
      "This is the gap after fluoxetine."
     ],
     "from": [
      "venlafaxine"
     ],
     "mk": "ss-mk-03"
    },
    {
     "id": "ss-q-09",
     "pool": "post",
     "topic": "QTc and dose: SSRIs and SNRIs",
     "kind": "case",
     "stem": "A 68-year-old woman with normal liver tests takes citalopram for depression. What is the most she should take in a day?",
     "options": [
      {
       "t": "10 mg"
      },
      {
       "t": "20 mg"
      },
      {
       "t": "30 mg"
      },
      {
       "t": "40 mg"
      }
     ],
     "answer": 1,
     "why": "Over age 60 the limit is 20 mg a day.",
     "whyNot": [
      "This is the limit for escitalopram in older adults.",
      "",
      "Above the limit over age 60.",
      "This is the limit for younger adults."
     ],
     "from": [
      "citalopram",
      "escitalopram"
     ],
     "mk": "ss-mk-04"
    },
    {
     "id": "ss-q-10",
     "pool": "post",
     "topic": "CYP interactions: SSRIs and SNRIs",
     "kind": "fact",
     "stem": "Which SSRI must not be given with tizanidine?",
     "options": [
      {
       "t": "Sertraline",
       "drug": "sertraline"
      },
      {
       "t": "Citalopram",
       "drug": "citalopram"
      },
      {
       "t": "Fluvoxamine",
       "drug": "fluvoxamine"
      },
      {
       "t": "Escitalopram",
       "drug": "escitalopram"
      }
     ],
     "answer": 2,
     "why": "Fluvoxamine raised tizanidine exposure about 33 times. The pair is contraindicated.",
     "whyNot": [
      "Its entry does not list tizanidine.",
      "Its entry does not list tizanidine.",
      "",
      "Its entry does not list tizanidine."
     ],
     "from": [
      "fluvoxamine",
      "sertraline",
      "citalopram",
      "escitalopram"
     ],
     "mk": "ss-mk-05"
    },
    {
     "id": "ss-q-11",
     "pool": "post",
     "topic": "CYP interactions: SSRIs and SNRIs",
     "kind": "case",
     "stem": "A woman with breast cancer takes tamoxifen. Which SSRI may make tamoxifen work less well by strongly blocking CYP2D6?",
     "options": [
      {
       "t": "Citalopram",
       "drug": "citalopram"
      },
      {
       "t": "Escitalopram",
       "drug": "escitalopram"
      },
      {
       "t": "Vilazodone",
       "drug": "vilazodone"
      },
      {
       "t": "Paroxetine",
       "drug": "paroxetine"
      }
     ],
     "answer": 3,
     "why": "Tamoxifen needs CYP2D6 to form its active metabolite, endoxifen. Paroxetine lowers endoxifen.",
     "whyNot": [
      "Not a strong CYP2D6 inhibitor.",
      "Not a strong CYP2D6 inhibitor.",
      "Not a strong CYP2D6 inhibitor.",
      ""
     ],
     "from": [
      "paroxetine"
     ],
     "mk": "ss-mk-06",
     "also": [
      "ss-mk-05"
     ]
    },
    {
     "id": "ss-q-12",
     "pool": "post",
     "topic": "Blood pressure: SSRIs and SNRIs",
     "kind": "fact",
     "stem": "Which of these four needs blood pressure and heart rate checks before and during treatment?",
     "options": [
      {
       "t": "Levomilnacipran",
       "drug": "levomilnacipran"
      },
      {
       "t": "Sertraline",
       "drug": "sertraline"
      },
      {
       "t": "Escitalopram",
       "drug": "escitalopram"
      },
      {
       "t": "Vortioxetine",
       "drug": "vortioxetine"
      }
     ],
     "answer": 0,
     "why": "It is an SNRI, and it raises the heart rate by about 7 beats a minute on average.",
     "whyNot": [
      "",
      "An SSRI. Its entry sets no blood pressure checks.",
      "An SSRI. Its entry sets no blood pressure checks.",
      "Its entry sets no blood pressure checks."
     ],
     "from": [
      "levomilnacipran",
      "sertraline",
      "escitalopram",
      "vortioxetine"
     ],
     "mk": "ss-mk-07"
    },
    {
     "id": "ss-q-13",
     "pool": "post",
     "topic": "Stopping: SSRIs and SNRIs",
     "kind": "fact",
     "stem": "Which of these four partly tapers itself when it is stopped?",
     "options": [
      {
       "t": "Paroxetine",
       "drug": "paroxetine"
      },
      {
       "t": "Fluoxetine",
       "drug": "fluoxetine"
      },
      {
       "t": "Venlafaxine",
       "drug": "venlafaxine"
      },
      {
       "t": "Sertraline",
       "drug": "sertraline"
      }
     ],
     "answer": 1,
     "why": "Its active metabolite, norfluoxetine, has a half-life of 4 to 16 days.",
     "whyNot": [
      "Known for discontinuation symptoms.",
      "",
      "Known for a marked discontinuation syndrome.",
      "Needs a gradual taper. Half-life about 26 hours."
     ],
     "from": [
      "fluoxetine",
      "paroxetine",
      "venlafaxine",
      "sertraline"
     ],
     "mk": "ss-mk-08"
    },
    {
     "id": "ss-q-14",
     "pool": "post",
     "topic": "Liver and kidney: SSRIs and SNRIs",
     "kind": "fact",
     "stem": "Which of these four should be avoided in cirrhosis?",
     "options": [
      {
       "t": "Vortioxetine",
       "drug": "vortioxetine"
      },
      {
       "t": "Vilazodone",
       "drug": "vilazodone"
      },
      {
       "t": "Duloxetine",
       "drug": "duloxetine"
      },
      {
       "t": "Levomilnacipran",
       "drug": "levomilnacipran"
      }
     ],
     "answer": 2,
     "why": "Duloxetine is avoided in chronic liver disease and cirrhosis.",
     "whyNot": [
      "No dose change in liver impairment.",
      "No dose change in liver impairment.",
      "",
      "No dose change in liver impairment."
     ],
     "from": [
      "duloxetine",
      "vortioxetine",
      "vilazodone",
      "levomilnacipran"
     ],
     "mk": "ss-mk-09"
    },
    {
     "id": "ss-q-15",
     "pool": "post",
     "topic": "Bleeding and sodium: SSRIs and SNRIs",
     "kind": "case",
     "stem": "A 76-year-old woman on a diuretic starts sertraline. Which blood result needs watching most?",
     "options": [
      {
       "t": "Calcium"
      },
      {
       "t": "Neutrophil count"
      },
      {
       "t": "Prolactin"
      },
      {
       "t": "Sodium"
      }
     ],
     "answer": 3,
     "why": "Older age and diuretics both raise the risk of low sodium.",
     "whyNot": [
      "Its entry does not ask for this.",
      "This belongs to clozapine.",
      "Its entry does not ask for this.",
      ""
     ],
     "from": [
      "sertraline"
     ],
     "mk": "ss-mk-10"
    },
    {
     "id": "ss-q-16",
     "pool": "retest",
     "topic": "Switching: SSRIs and SNRIs",
     "kind": "fact",
     "stem": "An MAOI has been stopped. How long must pass before any SSRI or SNRI can start?",
     "options": [
      {
       "t": "At least 14 days"
      },
      {
       "t": "At least 2 days"
      },
      {
       "t": "At least 5 days"
      },
      {
       "t": "At least 7 days"
      }
     ],
     "answer": 0,
     "why": "The gap after an MAOI is the same for all of them.",
     "whyNot": [
      "",
      "Too short: this risks serotonin syndrome.",
      "This is the gap from duloxetine or milnacipran to an MAOI.",
      "This is the gap from venlafaxine to an MAOI."
     ],
     "from": [
      "sertraline",
      "venlafaxine",
      "duloxetine",
      "milnacipran"
     ],
     "mk": "ss-mk-03"
    },
    {
     "id": "ss-q-17",
     "pool": "retest",
     "topic": "QTc and dose: SSRIs and SNRIs",
     "kind": "case",
     "stem": "A 40-year-old man on citalopram starts omeprazole. What is his citalopram limit now?",
     "options": [
      {
       "t": "10 mg a day"
      },
      {
       "t": "20 mg a day"
      },
      {
       "t": "40 mg a day"
      },
      {
       "t": "60 mg a day"
      }
     ],
     "answer": 1,
     "why": "Omeprazole blocks CYP2C19 and raises citalopram levels.",
     "whyNot": [
      "Lower than the label asks.",
      "",
      "This was his limit before omeprazole.",
      "Never allowed."
     ],
     "from": [
      "citalopram"
     ],
     "mk": "ss-mk-04",
     "also": [
      "ss-mk-05"
     ]
    },
    {
     "id": "ss-q-18",
     "pool": "retest",
     "topic": "CYP interactions: SSRIs and SNRIs",
     "kind": "fact",
     "stem": "Which of these four is rated lowest for CYP interactions?",
     "options": [
      {
       "t": "Fluoxetine",
       "drug": "fluoxetine"
      },
      {
       "t": "Fluvoxamine",
       "drug": "fluvoxamine"
      },
      {
       "t": "Milnacipran",
       "drug": "milnacipran"
      },
      {
       "t": "Paroxetine",
       "drug": "paroxetine"
      }
     ],
     "answer": 2,
     "why": "Milnacipran is rated none or minimal. More than half of a dose leaves unchanged in the urine.",
     "whyNot": [
      "Rated high.",
      "Rated high.",
      "",
      "Rated high."
     ],
     "from": [
      "milnacipran",
      "fluoxetine",
      "fluvoxamine",
      "paroxetine"
     ],
     "mk": "ss-mk-05",
     "cmp": "interact"
    },
    {
     "id": "ss-q-19",
     "pool": "retest",
     "topic": "Pregnancy: SSRIs and SNRIs",
     "kind": "fact",
     "stem": "Which SSRI entry warns of heart defects after first-trimester use?",
     "options": [
      {
       "t": "Sertraline",
       "drug": "sertraline"
      },
      {
       "t": "Fluoxetine",
       "drug": "fluoxetine"
      },
      {
       "t": "Citalopram",
       "drug": "citalopram"
      },
      {
       "t": "Paroxetine",
       "drug": "paroxetine"
      }
     ],
     "answer": 3,
     "why": "The rise is small: less than two-fold overall.",
     "whyNot": [
      "No clear overall rise in major birth defects.",
      "Its entry lists late-pregnancy risks only.",
      "Its entry lists late-pregnancy risks only.",
      ""
     ],
     "from": [
      "paroxetine",
      "sertraline",
      "fluoxetine",
      "citalopram"
     ],
     "mk": "ss-mk-06"
    },
    {
     "id": "ss-q-20",
     "pool": "retest",
     "topic": "Blood pressure: SSRIs and SNRIs",
     "kind": "case",
     "stem": "Blood pressure stays high on venlafaxine. What does its entry say to do?",
     "options": [
      {
       "t": "Lower the dose or stop"
      },
      {
       "t": "Raise the dose"
      },
      {
       "t": "Carry on and recheck in a year"
      },
      {
       "t": "Add a second SNRI"
      }
     ],
     "answer": 0,
     "why": "The rise is dose-related.",
     "whyNot": [
      "",
      "The rise is dose-related, so this could make it worse.",
      "A sustained rise needs action.",
      "This adds to the problem and to serotonin risk."
     ],
     "from": [
      "venlafaxine"
     ],
     "mk": "ss-mk-07"
    },
    {
     "id": "ss-q-21",
     "pool": "retest",
     "topic": "Stopping: SSRIs and SNRIs",
     "kind": "case",
     "stem": "During a venlafaxine taper the symptoms become intolerable. What does its entry suggest?",
     "options": [
      {
       "t": "Stop at once"
      },
      {
       "t": "Go back to the last dose, then taper more slowly"
      },
      {
       "t": "Double the original dose"
      },
      {
       "t": "Start an MAOI the same day"
      }
     ],
     "answer": 1,
     "why": "Some people need months to come off.",
     "whyNot": [
      "This makes discontinuation symptoms more likely.",
      "",
      "Its entry does not suggest this.",
      "Contraindicated: a gap is needed."
     ],
     "from": [
      "venlafaxine"
     ],
     "mk": "ss-mk-08"
    },
    {
     "id": "ss-q-22",
     "pool": "retest",
     "topic": "Liver and kidney: SSRIs and SNRIs",
     "kind": "case",
     "stem": "A man has a GFR of 22 mL/min. Which of these four should he avoid?",
     "options": [
      {
       "t": "Sertraline",
       "drug": "sertraline"
      },
      {
       "t": "Vortioxetine",
       "drug": "vortioxetine"
      },
      {
       "t": "Duloxetine",
       "drug": "duloxetine"
      },
      {
       "t": "Vilazodone",
       "drug": "vilazodone"
      }
     ],
     "answer": 2,
     "why": "Duloxetine is avoided when the GFR is under 30.",
     "whyNot": [
      "No change in kidney impairment.",
      "No change in kidney impairment.",
      "",
      "No change. Studied down to a GFR of 15."
     ],
     "from": [
      "duloxetine",
      "sertraline",
      "vortioxetine",
      "vilazodone"
     ],
     "mk": "ss-mk-09"
    },
    {
     "id": "ss-q-23",
     "pool": "retest",
     "topic": "Bleeding and sodium: SSRIs and SNRIs",
     "kind": "case",
     "stem": "A man on warfarin starts paroxetine. What needs closer watching?",
     "options": [
      {
       "t": "Neutrophil count"
      },
      {
       "t": "Prolactin"
      },
      {
       "t": "Serum calcium"
      },
      {
       "t": "INR and signs of bleeding"
      }
     ],
     "answer": 3,
     "why": "SSRIs and SNRIs add to the bleeding risk of anticoagulants.",
     "whyNot": [
      "This belongs to clozapine.",
      "Its entry does not ask for this.",
      "Its entry does not ask for this.",
      ""
     ],
     "from": [
      "paroxetine"
     ],
     "mk": "ss-mk-10"
    }
   ],
   "monitoring": {
    "status": "reviewed",
    "reviewed": "2026-12-26",
    "tracks": [
     {
      "id": "everyone",
      "label": "Everyone",
      "title": "Checks for every SSRI and SNRI",
      "steps": [
       {
        "when": "Before starting",
        "what": "Ask about personal or family **bipolar disorder**, mania or hypomania. Ask about bleeding risk, NSAIDs and warfarin"
       },
       {
        "when": "First months",
        "what": "**Suicidal thoughts and behaviour**, worsening mood or new agitation"
       },
       {
        "when": "After each dose change",
        "what": "Suicidal thoughts again"
       },
       {
        "when": "If at higher risk",
        "what": "**Sodium** in older adults and people on diuretics. **INR** with warfarin"
       },
       {
        "when": "When stopping",
        "what": "Taper (vortioxetine 10 mg or less can simply stop). Ask about dizziness, nausea, tingling and irritability"
       }
      ],
      "note": "The labels set no routine blood test schedule for SSRIs.",
      "from": [
       "sertraline",
       "escitalopram",
       "paroxetine",
       "venlafaxine",
       "vilazodone",
       "vortioxetine"
      ]
     },
     {
      "id": "bp",
      "label": "Blood pressure",
      "title": "SNRIs: blood pressure and pulse",
      "steps": [
       {
        "when": "Before starting",
        "what": "**Blood pressure**. Control it first if it is high. Heart rate too for levomilnacipran and milnacipran"
       },
       {
        "when": "During treatment",
        "what": "Regular blood pressure checks. Heart rate too for levomilnacipran and milnacipran"
       },
       {
        "when": "If it stays high",
        "what": "Venlafaxine: lower the dose or stop"
       }
      ],
      "note": "The entries say regularly or periodically. None gives fixed dates.",
      "from": [
       "venlafaxine",
       "desvenlafaxine",
       "duloxetine",
       "levomilnacipran",
       "milnacipran"
      ]
     },
     {
      "id": "heart",
      "label": "Heart",
      "title": "Citalopram: ECG and electrolytes",
      "steps": [
       {
        "when": "Before starting, if at risk",
        "what": "**Potassium and magnesium**, corrected first"
       },
       {
        "when": "During treatment, if at risk",
        "what": "Repeat potassium and magnesium. **ECG** with other QT-prolonging drugs, or if it must be used despite long QT, slow pulse, recent heart attack or uncompensated heart failure"
       },
       {
        "when": "Dizziness, palpitations or fainting",
        "what": "Needs evaluation"
       },
       {
        "when": "QTc stays above 500 ms",
        "what": "**Stop citalopram**"
       }
      ],
      "note": "Best avoided in congenital long QT, slow pulse, low potassium or magnesium, recent heart attack or uncompensated heart failure, unless the benefit clearly outweighs the risk.",
      "from": [
       "citalopram"
      ]
     },
     {
      "id": "organs",
      "label": "Liver and kidney",
      "title": "Liver and kidney checks",
      "steps": [
       {
        "when": "Duloxetine",
        "what": "**Liver tests**. Avoid in chronic liver disease or cirrhosis, and if the GFR is under 30"
       },
       {
        "when": "Levomilnacipran and milnacipran",
        "what": "**Kidney function**, because it sets the dose limit"
       },
       {
        "when": "Milnacipran",
        "what": "**Liver tests** if there is jaundice. Avoid in chronic liver disease or heavy alcohol use"
       },
       {
        "when": "Venlafaxine and desvenlafaxine",
        "what": "Kidney and liver function, because both change the dose"
       }
      ],
      "note": "This track goes by drug, not by date.",
      "from": [
       "duloxetine",
       "levomilnacipran",
       "milnacipran",
       "venlafaxine",
       "desvenlafaxine"
      ]
     },
     {
      "id": "children",
      "label": "Under 18",
      "title": "Growth in children",
      "steps": [
       {
        "when": "Before starting",
        "what": "Height and weight"
       },
       {
        "when": "During treatment",
        "what": "Height and weight with fluoxetine and duloxetine, weight and growth with sertraline, growth with fluvoxamine"
       }
      ],
      "from": [
       "fluoxetine",
       "duloxetine",
       "sertraline",
       "fluvoxamine"
      ]
     }
    ],
    "questions": [
     {
      "id": "ss-mon-01",
      "pool": "part",
      "topic": "Monitoring: SSRIs and SNRIs",
      "kind": "fact",
      "stem": "When is the watch for suicidal thoughts closest?",
      "options": [
       {
        "t": "Only after a year"
       },
       {
        "t": "In the first months and after dose changes"
       },
       {
        "t": "Only when stopping"
       },
       {
        "t": "Only in people over 65"
       }
      ],
      "answer": 1,
      "why": "The labels ask for closer watching early and when the dose changes.",
      "whyNot": [
       "",
       "",
       "",
       ""
      ],
      "from": [
       "sertraline",
       "escitalopram"
      ]
     },
     {
      "id": "ss-mon-02",
      "pool": "part",
      "topic": "Monitoring: SSRIs and SNRIs",
      "kind": "fact",
      "stem": "What should be asked about before the first dose of any SSRI or SNRI?",
      "options": [
       {
        "t": "Colour blindness"
       },
       {
        "t": "Recent travel"
       },
       {
        "t": "Past mania or hypomania"
       },
       {
        "t": "Handedness"
       }
      ],
      "answer": 2,
      "why": "Personal or family bipolar disorder is asked about first, because these drugs can bring on mania.",
      "whyNot": [
       "",
       "",
       "",
       ""
      ],
      "from": [
       "sertraline",
       "vilazodone"
      ]
     },
     {
      "id": "ss-mon-03",
      "pool": "part",
      "topic": "Monitoring: SSRIs and SNRIs",
      "kind": "fact",
      "stem": "Duloxetine is about to start. When is blood pressure checked?",
      "options": [
       {
        "t": "Only if there is a headache"
       },
       {
        "t": "Only at 12 weeks"
       },
       {
        "t": "Never"
       },
       {
        "t": "Before starting and periodically"
       }
      ],
      "answer": 3,
      "why": "Its entry asks for blood pressure before treatment and periodically.",
      "whyNot": [
       "",
       "",
       "",
       ""
      ],
      "from": [
       "duloxetine"
      ]
     },
     {
      "id": "ss-mon-04",
      "pool": "part",
      "topic": "Monitoring: SSRIs and SNRIs",
      "kind": "case",
      "stem": "On citalopram the QTc is 515 ms, and still 515 ms on repeat. What does the label ask for?",
      "options": [
       {
        "t": "Stop citalopram"
       },
       {
        "t": "Repeat the ECG in 6 months"
       },
       {
        "t": "Raise the dose"
       },
       {
        "t": "Add pimozide"
       }
      ],
      "answer": 0,
      "why": "Citalopram is stopped if the QTc stays above 500 ms. Pimozide is contraindicated with it.",
      "whyNot": [
       "",
       "",
       "",
       ""
      ],
      "from": [
       "citalopram"
      ]
     },
     {
      "id": "ss-mon-05",
      "pool": "part",
      "topic": "Monitoring: SSRIs and SNRIs",
      "kind": "fact",
      "stem": "Which two blood results are corrected before citalopram in someone at risk of QT prolongation?",
      "options": [
       {
        "t": "Sodium and calcium"
       },
       {
        "t": "Potassium and magnesium"
       },
       {
        "t": "Glucose and lipids"
       },
       {
        "t": "ALT and bilirubin"
       }
      ],
      "answer": 1,
      "why": "Low potassium or magnesium adds to the QT risk.",
      "whyNot": [
       "",
       "",
       "",
       ""
      ],
      "from": [
       "citalopram"
      ]
     },
     {
      "id": "ss-mon-06",
      "pool": "part",
      "topic": "Monitoring: SSRIs and SNRIs",
      "kind": "fact",
      "stem": "Besides blood pressure, what is checked before and during levomilnacipran?",
      "options": [
       {
        "t": "Neutrophil count"
       },
       {
        "t": "Prolactin"
       },
       {
        "t": "Heart rate"
       },
       {
        "t": "Peak flow"
       }
      ],
      "answer": 2,
      "why": "Mean heart rate rises by about 7 beats a minute.",
      "whyNot": [
       "",
       "",
       "",
       ""
      ],
      "from": [
       "levomilnacipran"
      ]
     },
     {
      "id": "ss-mon-07",
      "pool": "part",
      "topic": "Monitoring: SSRIs and SNRIs",
      "kind": "case",
      "stem": "A 9-year-old takes fluoxetine for OCD. What is followed over time besides mood?",
      "options": [
       {
        "t": "Neutrophil count"
       },
       {
        "t": "Serum level every week"
       },
       {
        "t": "Prolactin"
       },
       {
        "t": "Height and weight"
       }
      ],
      "answer": 3,
      "why": "Its entry asks for height and weight in children.",
      "whyNot": [
       "",
       "",
       "",
       ""
      ],
      "from": [
       "fluoxetine"
      ]
     },
     {
      "id": "ss-mon-08",
      "pool": "part",
      "topic": "Monitoring: SSRIs and SNRIs",
      "kind": "fact",
      "stem": "Which test sets the maximum dose of levomilnacipran?",
      "options": [
       {
        "t": "Kidney function"
       },
       {
        "t": "Liver tests"
       },
       {
        "t": "Thyroid function"
       },
       {
        "t": "Lipids"
       }
      ],
      "answer": 0,
      "why": "Maximum 80 mg at CrCl 30 to 59 and 40 mg at 15 to 29. The liver needs no dose change.",
      "whyNot": [
       "",
       "",
       "",
       ""
      ],
      "from": [
       "levomilnacipran"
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
      "a": "Any SSRI or SNRI",
      "b": "an MAOI",
      "text": "**Contraindicated**: serotonin syndrome. Linezolid and IV methylene blue count as MAOIs.",
      "dir": "no",
      "from": [
       "sertraline",
       "escitalopram",
       "venlafaxine",
       "duloxetine"
      ]
     },
     {
      "a": "Fluoxetine, now stopped",
      "b": "an MAOI",
      "text": "Wait **at least 5 weeks**.",
      "dir": "no",
      "from": [
       "fluoxetine"
      ]
     },
     {
      "a": "Citalopram, escitalopram, fluoxetine, fluvoxamine, paroxetine or sertraline",
      "b": "pimozide",
      "text": "**Contraindicated** with all six.",
      "dir": "no",
      "from": [
       "citalopram",
       "escitalopram",
       "fluoxetine",
       "fluvoxamine",
       "paroxetine",
       "sertraline"
      ]
     },
     {
      "a": "Fluoxetine, fluvoxamine, paroxetine or duloxetine",
      "b": "thioridazine",
      "text": "**Do not combine**: thioridazine prolongs the QT interval, and these can raise its level.",
      "dir": "no",
      "from": [
       "fluoxetine",
       "fluvoxamine",
       "paroxetine",
       "duloxetine"
      ]
     },
     {
      "a": "Fluvoxamine",
      "b": "tizanidine",
      "text": "**Contraindicated**: tizanidine exposure rises about 33 times.",
      "dir": "no",
      "from": [
       "fluvoxamine"
      ]
     },
     {
      "a": "Fluvoxamine",
      "b": "theophylline",
      "text": "Theophylline is cleared at about a third of the usual rate. Use one-third of the usual dose.",
      "dir": "up",
      "from": [
       "fluvoxamine"
      ]
     },
     {
      "a": "Fluvoxamine",
      "b": "duloxetine",
      "text": "Duloxetine exposure rises about 6 times. **Avoid.**",
      "dir": "up",
      "from": [
       "duloxetine"
      ]
     },
     {
      "a": "Fluoxetine",
      "b": "imipramine or desipramine",
      "text": "Tricyclic levels rise 2 to 10 times and can stay up for 3 weeks or more after fluoxetine stops.",
      "dir": "up",
      "from": [
       "fluoxetine"
      ]
     },
     {
      "a": "Paroxetine",
      "b": "tamoxifen",
      "text": "Less endoxifen, the active form, so tamoxifen may work less well. Consider an antidepressant with little or no effect on CYP2D6.",
      "dir": "down",
      "from": [
       "paroxetine"
      ]
     },
     {
      "a": "Citalopram",
      "b": "omeprazole or cimetidine",
      "text": "Citalopram levels rise. Limit it to **20 mg a day**.",
      "dir": "up",
      "from": [
       "citalopram"
      ]
     },
     {
      "a": "Vortioxetine",
      "b": "bupropion, fluoxetine or paroxetine",
      "text": "Vortioxetine levels rise. **Halve its dose**, then restore it when the other drug stops.",
      "dir": "up",
      "from": [
       "vortioxetine"
      ]
     },
     {
      "a": "Vilazodone",
      "b": "clarithromycin or itraconazole",
      "text": "Strong CYP3A4 inhibitors raise vilazodone. No more than **20 mg a day**.",
      "dir": "up",
      "from": [
       "vilazodone"
      ]
     },
     {
      "a": "Any SSRI or SNRI",
      "b": "NSAIDs, aspirin or warfarin",
      "text": "More bleeding. With warfarin, watch the INR.",
      "dir": "risk",
      "from": [
       "escitalopram",
       "sertraline",
       "venlafaxine",
       "levomilnacipran"
      ]
     }
    ],
    "questions": [
     {
      "id": "ss-ix-01",
      "pool": "part",
      "topic": "Interactions: SSRIs and SNRIs",
      "kind": "case",
      "stem": "Fluvoxamine is added for a man on theophylline. How much theophylline does the entry advise?",
      "options": [
       {
        "t": "The usual dose"
       },
       {
        "t": "One-third of the usual dose"
       },
       {
        "t": "Twice the usual dose"
       },
       {
        "t": "One and a half times the usual dose"
       }
      ],
      "answer": 1,
      "why": "Fluvoxamine cuts theophylline clearance to about a third.",
      "whyNot": [
       "",
       "",
       "",
       ""
      ],
      "from": [
       "fluvoxamine"
      ]
     },
     {
      "id": "ss-ix-02",
      "pool": "part",
      "topic": "Interactions: SSRIs and SNRIs",
      "kind": "case",
      "stem": "A patient on escitalopram is prescribed linezolid. What is the danger?",
      "options": [
       {
        "t": "Severe neutropenia"
       },
       {
        "t": "Kidney stones"
       },
       {
        "t": "Serotonin syndrome"
       },
       {
        "t": "Loss of antibiotic effect"
       }
      ],
      "answer": 2,
      "why": "Linezolid acts as an MAOI. The pair is contraindicated.",
      "whyNot": [
       "",
       "",
       "",
       ""
      ],
      "from": [
       "escitalopram"
      ]
     },
     {
      "id": "ss-ix-03",
      "pool": "part",
      "topic": "Interactions: SSRIs and SNRIs",
      "kind": "fact",
      "stem": "How does paroxetine interfere with tamoxifen?",
      "options": [
       {
        "t": "It raises endoxifen"
       },
       {
        "t": "It stops tamoxifen being absorbed"
       },
       {
        "t": "It speeds tamoxifen out through the kidney"
       },
       {
        "t": "It lowers the active form, endoxifen"
       }
      ],
      "answer": 3,
      "why": "Paroxetine blocks CYP2D6, which makes endoxifen.",
      "whyNot": [
       "",
       "",
       "",
       ""
      ],
      "from": [
       "paroxetine"
      ]
     },
     {
      "id": "ss-ix-04",
      "pool": "part",
      "topic": "Interactions: SSRIs and SNRIs",
      "kind": "case",
      "stem": "Bupropion is added to vortioxetine. What happens to the vortioxetine dose?",
      "options": [
       {
        "t": "It is halved"
       },
       {
        "t": "It is doubled"
       },
       {
        "t": "It stays the same"
       },
       {
        "t": "It is tripled"
       }
      ],
      "answer": 0,
      "why": "Bupropion is a strong CYP2D6 inhibitor. The dose is restored when it stops.",
      "whyNot": [
       "",
       "",
       "",
       ""
      ],
      "from": [
       "vortioxetine"
      ]
     },
     {
      "id": "ss-ix-05",
      "pool": "part",
      "topic": "Interactions: SSRIs and SNRIs",
      "kind": "fact",
      "stem": "What does fluvoxamine do to duloxetine exposure?",
      "options": [
       {
        "t": "Halves it"
       },
       {
        "t": "Raises it about 6 times"
       },
       {
        "t": "Leaves it unchanged"
       },
       {
        "t": "Lowers it by about 20%"
       }
      ],
      "answer": 1,
      "why": "Duloxetine is cleared by CYP1A2, which fluvoxamine blocks. Avoid the pair.",
      "whyNot": [
       "",
       "",
       "",
       ""
      ],
      "from": [
       "duloxetine"
      ]
     },
     {
      "id": "ss-ix-06",
      "pool": "part",
      "topic": "Interactions: SSRIs and SNRIs",
      "kind": "case",
      "stem": "A woman on vilazodone 40 mg needs clarithromycin. What is the most vilazodone she should take meanwhile?",
      "options": [
       {
        "t": "40 mg a day"
       },
       {
        "t": "60 mg a day"
       },
       {
        "t": "20 mg a day"
       },
       {
        "t": "80 mg a day"
       }
      ],
      "answer": 2,
      "why": "Clarithromycin is a strong CYP3A4 inhibitor. The previous dose returns when it stops.",
      "whyNot": [
       "",
       "",
       "",
       ""
      ],
      "from": [
       "vilazodone"
      ]
     },
     {
      "id": "ss-ix-07",
      "pool": "part",
      "topic": "Interactions: SSRIs and SNRIs",
      "kind": "case",
      "stem": "Fluoxetine was stopped 2 weeks ago and imipramine is planned. What should be expected?",
      "options": [
       {
        "t": "Imipramine levels will be low"
       },
       {
        "t": "No effect, because fluoxetine is gone"
       },
       {
        "t": "Imipramine will not be absorbed"
       },
       {
        "t": "Imipramine levels can still run high"
       }
      ],
      "answer": 3,
      "why": "The effect on tricyclics can last 3 weeks or more. The label advises starting low if fluoxetine was taken in the past 5 weeks.",
      "whyNot": [
       "",
       "",
       "",
       ""
      ],
      "from": [
       "fluoxetine"
      ]
     },
     {
      "id": "ss-ix-08",
      "pool": "part",
      "topic": "Interactions: SSRIs and SNRIs",
      "kind": "fact",
      "stem": "Which drug is contraindicated with sertraline?",
      "options": [
       {
        "t": "Pimozide"
       },
       {
        "t": "Lithium"
       },
       {
        "t": "Digoxin"
       },
       {
        "t": "Atenolol"
       }
      ],
      "answer": 0,
      "why": "Sertraline raised pimozide levels by about 40%. It does not change the levels of the other three.",
      "whyNot": [
       "",
       "",
       "",
       ""
      ],
      "from": [
       "sertraline"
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
         "duloxetine": "Avoid if GFR is under 30",
         "levomilnacipran": "End-stage. Max 80 mg at CrCl 30 to 59, 40 mg at 15 to 29",
         "milnacipran": "End-stage. Halve at CrCl 5 to 29"
        }
       },
       {
        "label": "Lower dose",
        "drugs": {
         "desvenlafaxine": "Max 50 mg at CrCl 30 to 50. Below 30: 25 mg a day, or 50 mg every other day",
         "paroxetine": "Severe: start 10 mg, max 40 mg (not CR)",
         "venlafaxine": "Cut by 25 to 50% at CrCl 30 to 89, and by half or more below 30 or on dialysis"
        }
       },
       {
        "label": "No dose change",
        "drugs": {
         "citalopram": "Mild to moderate. No data below CrCl 20",
         "escitalopram": "Mild to moderate. Not studied below CrCl 20",
         "fluoxetine": "No routine reduction",
         "fluvoxamine": "No build-up at CrCl 5 to 45",
         "sertraline": "",
         "vilazodone": "Studied down to GFR 15",
         "vortioxetine": ""
        }
       }
      ]
     },
     {
      "id": "liver",
      "label": "Liver",
      "cats": [
       {
        "label": "Avoid",
        "drugs": {
         "duloxetine": "Chronic liver disease or cirrhosis",
         "milnacipran": "Chronic liver disease or heavy alcohol use",
         "sertraline": "Moderate or severe. Mild: half the usual dose"
        }
       },
       {
        "label": "Lower dose or slower start",
        "drugs": {
         "citalopram": "Max 20 mg",
         "desvenlafaxine": "Moderate or severe: 50 mg, never above 100 mg",
         "escitalopram": "10 mg",
         "fluoxetine": "Lower or less frequent dose",
         "fluvoxamine": "Lower start, slower rise",
         "paroxetine": "Severe: start 10 mg, max 40 mg (not CR)",
         "venlafaxine": "Cut the dose by half, or more if severe"
        }
       },
       {
        "label": "No dose change",
        "drugs": {
         "levomilnacipran": "",
         "vilazodone": "",
         "vortioxetine": ""
        }
       }
      ]
     },
     {
      "id": "older",
      "label": "Older adults",
      "shared": "Shared: a higher risk of **low sodium**. The rows are about dose.",
      "cats": [
       {
        "label": "Lower maximum dose",
        "drugs": {
         "citalopram": "Max 20 mg over age 60",
         "escitalopram": "10 mg",
         "paroxetine": "Start 10 mg, max 40 mg (not CR)"
        }
       },
       {
        "label": "Lower dose or slower start",
        "drugs": {
         "duloxetine": "Anxiety: 30 mg for 2 weeks, then 60 mg. Otherwise no change. More falls",
         "fluoxetine": "Lower or less frequent dose",
         "fluvoxamine": "Clearance about half. Start low",
         "sertraline": "Low end of the range"
        }
       },
       {
        "label": "No change for age alone",
        "drugs": {
         "desvenlafaxine": "Check kidney function. More drops in blood pressure on standing",
         "levomilnacipran": "",
         "milnacipran": "Check kidney function",
         "venlafaxine": "",
         "vilazodone": "",
         "vortioxetine": ""
        }
       }
      ]
     },
     {
      "id": "children",
      "label": "Under 18",
      "shared": "All carry the boxed warning on suicidal thoughts in young people. Ages are the youngest given in each entry.",
      "cats": [
       {
        "label": "Has a labelled use",
        "drugs": {
         "duloxetine": "From 7 (anxiety), 13 (fibromyalgia)",
         "escitalopram": "From 7 (anxiety), 12 (depression)",
         "fluoxetine": "From 7 (OCD), 8 (depression)",
         "fluvoxamine": "From 8 (OCD), tablets",
         "sertraline": "From 6 (OCD)"
        }
       },
       {
        "label": "No labelled use",
        "drugs": {
         "citalopram": "Two trials were not enough",
         "desvenlafaxine": "Trials did not show benefit",
         "levomilnacipran": "No better than placebo in two studies",
         "milnacipran": "Not recommended",
         "paroxetine": "Trials did not show benefit",
         "venlafaxine": "Studies did not support use",
         "vilazodone": "No benefit in two trials",
         "vortioxetine": "No better than placebo in two trials"
        }
       }
      ]
     },
     {
      "id": "pregnancy",
      "label": "Pregnancy",
      "shared": "SSRIs late in pregnancy may raise the risk of **persistent pulmonary hypertension of the newborn**. SSRIs and SNRIs late in pregnancy can cause **breathing, feeding or adaptation problems in the newborn**, and near delivery they can add to **postpartum haemorrhage**. The rows show anything further.",
      "cats": [
       {
        "label": "First-trimester warning",
        "drugs": {
         "paroxetine": "Small rise in heart defects (under two-fold)"
        }
       },
       {
        "label": "Linked to preeclampsia",
        "drugs": {
         "desvenlafaxine": "Mid to late exposure",
         "venlafaxine": "Late exposure"
        }
       },
       {
        "label": "Some human data",
        "drugs": {
         "duloxetine": "No clear rise in major birth defects",
         "sertraline": "No clear rise in major birth defects. Avoid the concentrate: contains alcohol"
        }
       },
       {
        "label": "No or too few human data",
        "drugs": {
         "milnacipran": "Not enough to judge birth-defect risk",
         "vortioxetine": "Limited"
        }
       },
       {
        "label": "Nothing further in the entry",
        "drugs": {
         "citalopram": "",
         "escitalopram": "",
         "fluoxetine": "",
         "fluvoxamine": "",
         "levomilnacipran": "",
         "vilazodone": ""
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
      "id": "ss-case-01",
      "pool": "part",
      "topic": "Profiles: SSRIs and SNRIs",
      "kind": "case",
      "stem": "A 58-year-old man takes nine medicines for his heart, lungs and diabetes, and has new depression. Looking only at CYP interactions, which of these four is rated lowest?",
      "options": [
       {
        "t": "Fluoxetine",
        "drug": "fluoxetine"
       },
       {
        "t": "Fluvoxamine",
        "drug": "fluvoxamine"
       },
       {
        "t": "Paroxetine",
        "drug": "paroxetine"
       },
       {
        "t": "Escitalopram",
        "drug": "escitalopram"
       }
      ],
      "answer": 3,
      "why": "**Escitalopram** is rated low for CYP interactions.",
      "whyNot": [
       "Rated high.",
       "Rated high.",
       "Rated high.",
       ""
      ],
      "cmp": "interact",
      "from": [
       "fluoxetine",
       "fluvoxamine",
       "paroxetine",
       "escitalopram"
      ]
     },
     {
      "id": "ss-case-02",
      "pool": "part",
      "topic": "Profiles: SSRIs and SNRIs",
      "kind": "case",
      "stem": "A 34-year-old woman with OCD also takes theophylline and warfarin, so the team wants to know which drug to be most wary of. Looking only at CYP interactions, which of these four is rated highest?",
      "options": [
       {
        "t": "Desvenlafaxine",
        "drug": "desvenlafaxine"
       },
       {
        "t": "Escitalopram",
        "drug": "escitalopram"
       },
       {
        "t": "Fluvoxamine",
        "drug": "fluvoxamine"
       },
       {
        "t": "Venlafaxine",
        "drug": "venlafaxine"
       }
      ],
      "answer": 2,
      "why": "**Fluvoxamine** is rated high for CYP interactions.",
      "whyNot": [
       "Rated low.",
       "Rated low.",
       "",
       "Rated low."
      ],
      "cmp": "interact",
      "from": [
       "desvenlafaxine",
       "escitalopram",
       "fluvoxamine",
       "venlafaxine"
      ]
     },
     {
      "id": "ss-case-03",
      "pool": "part",
      "topic": "Profiles: SSRIs and SNRIs",
      "kind": "case",
      "stem": "A 29-year-old man stopped his last antidepressant because of delayed ejaculation. Looking only at sexual side effects, which of these four is rated lowest?",
      "options": [
       {
        "t": "Paroxetine",
        "drug": "paroxetine"
       },
       {
        "t": "Vilazodone",
        "drug": "vilazodone"
       },
       {
        "t": "Sertraline",
        "drug": "sertraline"
       },
       {
        "t": "Venlafaxine",
        "drug": "venlafaxine"
       }
      ],
      "answer": 1,
      "why": "**Vilazodone** is rated low for sexual side effects.",
      "whyNot": [
       "Rated high.",
       "",
       "Rated high.",
       "Rated high."
      ],
      "cmp": "sexual",
      "from": [
       "paroxetine",
       "vilazodone",
       "sertraline",
       "venlafaxine"
      ]
     },
     {
      "id": "ss-case-04",
      "pool": "part",
      "topic": "Profiles: SSRIs and SNRIs",
      "kind": "case",
      "stem": "A 55-year-old woman has a borderline QTc on her last ECG. Looking only at QTc, which of these four is rated highest?",
      "options": [
       {
        "t": "Citalopram",
        "drug": "citalopram"
       },
       {
        "t": "Duloxetine",
        "drug": "duloxetine"
       },
       {
        "t": "Fluvoxamine",
        "drug": "fluvoxamine"
       },
       {
        "t": "Vortioxetine",
        "drug": "vortioxetine"
       }
      ],
      "answer": 0,
      "why": "**Citalopram** is rated moderate for QTc.",
      "whyNot": [
       "",
       "Rated none or minimal.",
       "Rated none or minimal.",
       "Rated none or minimal."
      ],
      "cmp": "qtc",
      "from": [
       "citalopram",
       "duloxetine",
       "fluvoxamine",
       "vortioxetine"
      ]
     },
     {
      "id": "ss-case-05",
      "pool": "part",
      "topic": "Profiles: SSRIs and SNRIs",
      "kind": "case",
      "stem": "A 72-year-old man has constipation and slow urine flow. Looking only at anticholinergic effects, which of these four is rated highest?",
      "options": [
       {
        "t": "Escitalopram",
        "drug": "escitalopram"
       },
       {
        "t": "Fluoxetine",
        "drug": "fluoxetine"
       },
       {
        "t": "Vortioxetine",
        "drug": "vortioxetine"
       },
       {
        "t": "Paroxetine",
        "drug": "paroxetine"
       }
      ],
      "answer": 3,
      "why": "**Paroxetine** is rated moderate for anticholinergic effects.",
      "whyNot": [
       "Rated none or minimal.",
       "Rated none or minimal.",
       "Rated none or minimal.",
       ""
      ],
      "cmp": "ach",
      "from": [
       "escitalopram",
       "fluoxetine",
       "vortioxetine",
       "paroxetine"
      ]
     },
     {
      "id": "ss-case-06",
      "pool": "part",
      "topic": "Profiles: SSRIs and SNRIs",
      "kind": "case",
      "stem": "A 47-year-old woman takes tamoxifen and several other drugs cleared by the liver. Looking only at CYP interactions, which of these four is rated lowest?",
      "options": [
       {
        "t": "Paroxetine",
        "drug": "paroxetine"
       },
       {
        "t": "Fluoxetine",
        "drug": "fluoxetine"
       },
       {
        "t": "Desvenlafaxine",
        "drug": "desvenlafaxine"
       },
       {
        "t": "Fluvoxamine",
        "drug": "fluvoxamine"
       }
      ],
      "answer": 2,
      "why": "**Desvenlafaxine** is rated low for CYP interactions.",
      "whyNot": [
       "Rated high.",
       "Rated high.",
       "",
       "Rated high."
      ],
      "cmp": "interact",
      "from": [
       "paroxetine",
       "fluoxetine",
       "desvenlafaxine",
       "fluvoxamine"
      ]
     },
     {
      "id": "ss-case-07",
      "pool": "part",
      "topic": "Profiles: SSRIs and SNRIs",
      "kind": "case",
      "stem": "A 41-year-old man on metoprolol is choosing between four options with his doctor. Looking only at CYP interactions, which of these four is rated highest?",
      "options": [
       {
        "t": "Milnacipran",
        "drug": "milnacipran"
       },
       {
        "t": "Paroxetine",
        "drug": "paroxetine"
       },
       {
        "t": "Desvenlafaxine",
        "drug": "desvenlafaxine"
       },
       {
        "t": "Levomilnacipran",
        "drug": "levomilnacipran"
       }
      ],
      "answer": 1,
      "why": "**Paroxetine** is rated high for CYP interactions.",
      "whyNot": [
       "Rated none or minimal.",
       "",
       "Rated low.",
       "Rated low."
      ],
      "cmp": "interact",
      "from": [
       "milnacipran",
       "paroxetine",
       "desvenlafaxine",
       "levomilnacipran"
      ]
     },
     {
      "id": "ss-case-08",
      "pool": "part",
      "topic": "Profiles: SSRIs and SNRIs",
      "kind": "case",
      "stem": "A 50-year-old woman may later need a tricyclic, so her team is thinking ahead about drug levels. Looking only at CYP interactions, which of these four is rated highest?",
      "options": [
       {
        "t": "Fluoxetine",
        "drug": "fluoxetine"
       },
       {
        "t": "Escitalopram",
        "drug": "escitalopram"
       },
       {
        "t": "Venlafaxine",
        "drug": "venlafaxine"
       },
       {
        "t": "Levomilnacipran",
        "drug": "levomilnacipran"
       }
      ],
      "answer": 0,
      "why": "**Fluoxetine** is rated high for CYP interactions. A low rating does not mean no effect: escitalopram doubled desipramine exposure.",
      "whyNot": [
       "",
       "Rated low.",
       "Rated low.",
       "Rated low."
      ],
      "cmp": "interact",
      "from": [
       "fluoxetine",
       "escitalopram",
       "venlafaxine",
       "levomilnacipran"
      ]
     }
    ]
   },
   "mnemonics": {
    "status": "reviewed",
    "reviewed": "2026-12-26",
    "items": [
     {
      "id": "ss-mn-1",
      "kind": "app",
      "title": "Citalopram: the four groups limited to 20 mg",
      "phrase": "PAIL",
      "letters": [
       [
        "P",
        "Poor metaboliser (CYP2C19)"
       ],
       [
        "A",
        "Age over 60"
       ],
       [
        "I",
        "Inhibitor of CYP2C19, such as omeprazole"
       ],
       [
        "L",
        "Liver impairment"
       ]
      ],
      "from": [
       "citalopram"
      ]
     },
     {
      "id": "ss-mn-2",
      "kind": "app",
      "title": "The three rated high for CYP interactions",
      "phrase": "Fast Food Problems",
      "letters": [
       [
        "F",
        "Fluoxetine"
       ],
       [
        "F",
        "Fluvoxamine"
       ],
       [
        "P",
        "Paroxetine"
       ]
      ],
      "from": [
       "fluoxetine",
       "fluvoxamine",
       "paroxetine"
      ]
     },
     {
      "id": "ss-mn-3",
      "kind": "app",
      "title": "The five SNRIs",
      "phrase": "Very Daring Doctors Love Mornings",
      "letters": [
       [
        "V",
        "Venlafaxine"
       ],
       [
        "D",
        "Desvenlafaxine"
       ],
       [
        "D",
        "Duloxetine"
       ],
       [
        "L",
        "Levomilnacipran"
       ],
       [
        "M",
        "Milnacipran"
       ]
      ],
      "from": [
       "desvenlafaxine",
       "duloxetine",
       "levomilnacipran",
       "milnacipran",
       "venlafaxine"
      ]
     },
     {
      "id": "ss-mn-4",
      "kind": "app",
      "title": "The three rated high for sexual side effects",
      "phrase": "Patients Stay Very quiet",
      "letters": [
       [
        "P",
        "Paroxetine"
       ],
       [
        "S",
        "Sertraline"
       ],
       [
        "V",
        "Venlafaxine"
       ]
      ],
      "note": "People often do not mention it, so ask.",
      "from": [
       "paroxetine",
       "sertraline",
       "venlafaxine"
      ]
     },
     {
      "id": "ss-mn-5",
      "kind": "published",
      "title": "Antidepressant discontinuation syndrome",
      "phrase": "FINISH",
      "letters": [
       [
        "F",
        "Flu-like symptoms"
       ],
       [
        "I",
        "Insomnia"
       ],
       [
        "N",
        "Nausea"
       ],
       [
        "I",
        "Imbalance"
       ],
       [
        "S",
        "Sensory disturbances"
       ],
       [
        "H",
        "Hyperarousal"
       ]
      ],
      "sources": [
       {
        "label": "Antidepressant discontinuation syndrome (CMAJ 2017)",
        "url": "https://www.cmaj.ca/content/189/21/e747"
       }
      ]
     }
    ]
   }
  },
  "tca-maoi": {
   "status": "reviewed",
   "reviewed": "2026-12-26",
   "cls": "antidepressants",
   "groups": [
    "tca",
    "maoi"
   ],
   "label": "TCAs and MAOIs",
   "drillAlso": [
    "ssri",
    "snri"
   ],
   "boxed": {
    "shared": "Every one sold in the US carries the boxed warning on **suicidal thoughts and behaviour in children, adolescents and young adults**. Dosulepin, lofepramine and moclobemide are not sold in the US, so they have no boxed warning, but their pages still list suicidal thoughts and behaviour early in treatment. Watch everyone who starts one, above all early and when the dose changes.",
    "exceptions": [
     {
      "drugs": [
       "tranylcypromine"
      ],
      "text": "Also boxed for **hypertensive crisis** with high-tyramine food or drink, or certain drugs."
     },
     {
      "drugs": [
       "selegiline-td"
      ],
      "text": "The box also says **contraindicated under age 12**, because of the risk of hypertensive crisis."
     },
     {
      "drugs": [
       "doxepin"
      ],
      "text": "The box is on the **capsules and oral liquid**, the antidepressant doses."
     }
    ],
    "none": [
     "dothiepin",
     "lofepramine",
     "moclobemide"
    ],
    "sources": [
     {
      "label": "Amitriptyline hydrochloride tablets USP (Sandoz), FDA label, revised 05/2025",
      "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2025/085968s112lbl.pdf"
     },
     {
      "label": "PARNATE prescribing information, DailyMed (revised 11/2023; page updated 7/2025)",
      "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=b72d8187-dfcc-4ea0-b5e9-c0be95b69a27"
     },
     {
      "label": "EMSAM prescribing information, DailyMed (revised 5/2020)",
      "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=b891bd9f-fdb8-4862-89c5-ecdd700398a3"
     },
     {
      "label": "Sinequan capsules and oral solution prescribing information, FDA (revised 7/2025)",
      "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2025/016798s057%2C017516s026lbl.pdf"
     },
     {
      "label": "Dosulepin 75 mg tablets SmPC, emc (Sovereign Medical, revised October 2026)",
      "url": "https://www.medicines.org.uk/emc/product/101606/smpc"
     },
     {
      "label": "Lofepramine 70 mg tablets SmPC, emc (Zentiva, April 2022)",
      "url": "https://medicines.org.uk/emc/product/13706/smpc"
     },
     {
      "label": "Manerix 150 mg SmPC, emc (Viatris, revised February 2026)",
      "url": "https://www.medicines.org.uk/emc/product/10614/smpc"
     }
    ]
   },
   "mustKnow": [
    {
     "id": "tm-mk-01",
     "title": "Boxed warnings",
     "text": "Every one sold in the US is boxed for {{suicidal thoughts and behaviour}} in children, adolescents and young adults. {{Tranylcypromine}} is also boxed for {{hypertensive crisis}}. Dosulepin, lofepramine and moclobemide are not sold in the US and have {{no boxed warning}}.",
     "drugs": [
      "amitriptyline",
      "phenelzine",
      "tranylcypromine",
      "dothiepin",
      "lofepramine",
      "moclobemide"
     ],
     "sources": [
      {
       "label": "Amitriptyline hydrochloride tablets USP (Sandoz), FDA label, revised 05/2025",
       "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2025/085968s112lbl.pdf"
      },
      {
       "label": "Nardil prescribing information (Pfizer, revised 11/2026)",
       "url": "https://labeling.pfizer.com/showlabeling.aspx?id=638"
      },
      {
       "label": "PARNATE prescribing information, DailyMed (revised 11/2023; page updated 7/2025)",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=b72d8187-dfcc-4ea0-b5e9-c0be95b69a27"
      },
      {
       "label": "Dosulepin 75 mg tablets SmPC, emc (Sovereign Medical, revised October 2026)",
       "url": "https://www.medicines.org.uk/emc/product/101606/smpc"
      },
      {
       "label": "Lofepramine 70 mg tablets SmPC, emc (Zentiva, April 2022)",
       "url": "https://medicines.org.uk/emc/product/13706/smpc"
      },
      {
       "label": "Manerix 150 mg SmPC, emc (Viatris, revised February 2026)",
       "url": "https://www.medicines.org.uk/emc/product/10614/smpc"
      }
     ]
    },
    {
     "id": "tm-mk-02",
     "title": "TCA overdose",
     "text": "Every TCA here is rated high for danger in overdose except {{lofepramine}}, which is rated moderate and still needs hospital assessment. The ECG sign to look for is a {{QRS}} of {{0.10 seconds}} or more. Monitor the heart for at least {{6 hours}}. Several labels name {{sodium bicarbonate}}. {{Amoxapine}} differs: seizures are frequent, and a narrow QRS does not mean the overdose is mild.",
     "drugs": [
      "amitriptyline",
      "clomipramine",
      "desipramine",
      "imipramine",
      "trimipramine",
      "amoxapine",
      "lofepramine",
      "dothiepin"
     ],
     "sources": [
      {
       "label": "Amitriptyline hydrochloride tablets USP (Sandoz), FDA label, revised 05/2025",
       "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2025/085968s112lbl.pdf"
      },
      {
       "label": "Anafranil (clomipramine) capsules, Mallinckrodt, FDA label revised 03/2019 (may not be latest)",
       "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2019/019906s043lbl.pdf"
      },
      {
       "label": "Norpramin prescribing information, FDA (revised 11/2018)",
       "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2018/014399s071lbl.pdf"
      },
      {
       "label": "Imipramine hydrochloride tablets (PD-Rx, Oxford Pharmaceuticals), DailyMed, Rev 06/25, updated 9 July 2026",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=830cb1cb-20a1-4617-a748-24241257a244"
      },
      {
       "label": "Trimipramine capsules label, DailyMed (updated 6/2023)",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=326ef804-8d3a-425e-8513-8c9811856aa0"
      },
      {
       "label": "Amoxapine tablets label, Actavis, DailyMed (revised 10/2024)",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=a16297df-3158-48db-85e5-5cd506885556"
      },
      {
       "label": "Lofepramine 70 mg tablets SmPC, emc (Zentiva, April 2022)",
       "url": "https://medicines.org.uk/emc/product/13706/smpc"
      },
      {
       "label": "Dosulepin 75 mg tablets SmPC, emc (Sovereign Medical, revised October 2026)",
       "url": "https://www.medicines.org.uk/emc/product/101606/smpc"
      }
     ]
    },
    {
     "id": "tm-mk-03",
     "title": "TCAs and the heart",
     "text": "Eight TCAs are contraindicated in the recovery phase after a {{heart attack}}: clomipramine, desipramine, dosulepin, imipramine, lofepramine, nortriptyline, protriptyline and trimipramine. Amitriptyline and amoxapine are {{not recommended}} in that phase. Before desipramine, ask about a family history of {{sudden death}}, arrhythmia or conduction disorder.",
     "drugs": [
      "imipramine",
      "nortriptyline",
      "desipramine",
      "protriptyline",
      "trimipramine",
      "clomipramine",
      "dothiepin",
      "lofepramine",
      "amitriptyline",
      "amoxapine"
     ],
     "sources": [
      {
       "label": "Imipramine hydrochloride tablets (PD-Rx, Oxford Pharmaceuticals), DailyMed, Rev 06/25, updated 9 July 2026",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=830cb1cb-20a1-4617-a748-24241257a244"
      },
      {
       "label": "Pamelor capsules (SpecGx), DailyMed, Rev 09/2024, updated 4 December 2024",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=e17dc299-f52d-414d-ab6e-e809bd6f8acb"
      },
      {
       "label": "Norpramin prescribing information, FDA (revised 11/2018)",
       "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2018/014399s071lbl.pdf"
      },
      {
       "label": "Protriptyline tablets label, Sigmapharm (Drugs.com, updated 1/2026)",
       "url": "https://www.drugs.com/pro/protriptyline.html"
      },
      {
       "label": "Trimipramine capsules label, DailyMed (updated 6/2023)",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=326ef804-8d3a-425e-8513-8c9811856aa0"
      },
      {
       "label": "Anafranil (clomipramine) capsules, Mallinckrodt, FDA label revised 03/2019 (may not be latest)",
       "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2019/019906s043lbl.pdf"
      },
      {
       "label": "Dosulepin 75 mg tablets SmPC, emc (Sovereign Medical, revised October 2026)",
       "url": "https://www.medicines.org.uk/emc/product/101606/smpc"
      },
      {
       "label": "Lofepramine 70 mg tablets SmPC, emc (Zentiva, April 2022)",
       "url": "https://medicines.org.uk/emc/product/13706/smpc"
      },
      {
       "label": "Amitriptyline hydrochloride tablets USP (Sandoz), FDA label, revised 05/2025",
       "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2025/085968s112lbl.pdf"
      },
      {
       "label": "Amoxapine tablets label, Actavis, DailyMed (revised 10/2024)",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=a16297df-3158-48db-85e5-5cd506885556"
      }
     ]
    },
    {
     "id": "tm-mk-04",
     "title": "CYP2D6 sets the level",
     "text": "TCAs are cleared through {{CYP2D6}}. Poor metabolisers can have up to about {{8 times}} the usual exposure, and inhibitors such as some SSRIs raise levels too. After stopping fluoxetine, wait at least {{5 weeks}} before a TCA.",
     "drugs": [
      "amitriptyline",
      "nortriptyline",
      "protriptyline",
      "imipramine"
     ],
     "sources": [
      {
       "label": "Amitriptyline hydrochloride tablets USP (Sandoz), FDA label, revised 05/2025",
       "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2025/085968s112lbl.pdf"
      },
      {
       "label": "Pamelor capsules (SpecGx), DailyMed, Rev 09/2024, updated 4 December 2024",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=e17dc299-f52d-414d-ab6e-e809bd6f8acb"
      },
      {
       "label": "Protriptyline tablets label, Sigmapharm (Drugs.com, updated 1/2026)",
       "url": "https://www.drugs.com/pro/protriptyline.html"
      },
      {
       "label": "Imipramine hydrochloride tablets (PD-Rx, Oxford Pharmaceuticals), DailyMed, Rev 06/25, updated 9 July 2026",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=830cb1cb-20a1-4617-a748-24241257a244"
      }
     ]
    },
    {
     "id": "tm-mk-05",
     "title": "Sedating or not",
     "text": "{{Amitriptyline}}, {{clomipramine}}, {{dosulepin}}, {{doxepin}} and {{trimipramine}} are rated high for both sedation and anticholinergic effects. {{Desipramine}} is rated low for both. {{Protriptyline}} is activating, not sedating.",
     "drugs": [
      "amitriptyline",
      "clomipramine",
      "dothiepin",
      "doxepin",
      "trimipramine",
      "desipramine",
      "protriptyline"
     ],
     "sources": [
      {
       "label": "Amitriptyline hydrochloride tablets USP (Sandoz), FDA label, revised 05/2025",
       "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2025/085968s112lbl.pdf"
      },
      {
       "label": "Anafranil (clomipramine) capsules, Mallinckrodt, FDA label revised 03/2019 (may not be latest)",
       "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2019/019906s043lbl.pdf"
      },
      {
       "label": "Dosulepin 75 mg tablets SmPC, emc (Sovereign Medical, revised October 2026)",
       "url": "https://www.medicines.org.uk/emc/product/101606/smpc"
      },
      {
       "label": "Sinequan capsules and oral solution prescribing information, FDA (revised 7/2025)",
       "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2025/016798s057%2C017516s026lbl.pdf"
      },
      {
       "label": "Trimipramine capsules label, DailyMed (updated 6/2023)",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=326ef804-8d3a-425e-8513-8c9811856aa0"
      },
      {
       "label": "Norpramin prescribing information, FDA (revised 11/2018)",
       "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2018/014399s071lbl.pdf"
      },
      {
       "label": "Protriptyline tablets label, Sigmapharm (Drugs.com, updated 1/2026)",
       "url": "https://www.drugs.com/pro/protriptyline.html"
      }
     ]
    },
    {
     "id": "tm-mk-06",
     "title": "Nortriptyline has a level window",
     "text": "The labelled plasma range is {{50 to 150 ng/mL}}. Check the level when the dose goes above {{100 mg}} a day. Doses above {{150 mg}} a day are not recommended.",
     "drugs": [
      "nortriptyline"
     ],
     "sources": [
      {
       "label": "Pamelor capsules (SpecGx), DailyMed, Rev 09/2024, updated 4 December 2024",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=e17dc299-f52d-414d-ab6e-e809bd6f8acb"
      }
     ]
    },
    {
     "id": "tm-mk-07",
     "title": "Two TCAs with a feature of their own",
     "text": "{{Amoxapine}} also blocks dopamine receptors, so it can cause EPS, {{tardive dyskinesia}} and NMS. {{Clomipramine}} is the one whose US label is for {{OCD}}, from age 10. Adults never go above 250 mg a day, because of {{seizures}}. Ages 10 to 17: 3 mg/kg or 200 mg, whichever is smaller.",
     "drugs": [
      "amoxapine",
      "clomipramine"
     ],
     "sources": [
      {
       "label": "Amoxapine tablets label, Actavis, DailyMed (revised 10/2024)",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=a16297df-3158-48db-85e5-5cd506885556"
      },
      {
       "label": "Anafranil (clomipramine) capsules, Mallinckrodt, FDA label revised 03/2019 (may not be latest)",
       "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2019/019906s043lbl.pdf"
      }
     ]
    },
    {
     "id": "tm-mk-08",
     "title": "Hypertensive crisis",
     "text": "On an MAOI, a sudden {{headache at the back of the head}} with a stiff neck, palpitations, sweating or vomiting is a {{hypertensive crisis}} until proven otherwise. {{Stop the MAOI}} and lower the blood pressure at once.",
     "drugs": [
      "phenelzine",
      "tranylcypromine",
      "isocarboxazid",
      "selegiline-td"
     ],
     "sources": [
      {
       "label": "Nardil prescribing information (Pfizer, revised 11/2026)",
       "url": "https://labeling.pfizer.com/showlabeling.aspx?id=638"
      },
      {
       "label": "PARNATE prescribing information, DailyMed (revised 11/2023; page updated 7/2025)",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=b72d8187-dfcc-4ea0-b5e9-c0be95b69a27"
      },
      {
       "label": "Marplan (Lifsa) label, DailyMed (updated 4/2026)",
       "url": "https://dailymed.nlm.nih.gov/dailymed/fda/fdaDrugXsl.cfm?setid=95fde749-44ad-4668-86c4-0ff17bca0074&type=display"
      },
      {
       "label": "EMSAM prescribing information, DailyMed (revised 5/2020)",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=b891bd9f-fdb8-4862-89c5-ecdd700398a3"
      }
     ]
    },
    {
     "id": "tm-mk-09",
     "title": "Who needs the diet",
     "text": "Phenelzine, tranylcypromine and isocarboxazid need a strict low-{{tyramine}} diet. For phenelzine and tranylcypromine it goes on for {{2 weeks}} after the last dose. The isocarboxazid label gives no figure. A 2022 prescriber’s guide says 2 weeks after stopping an irreversible MAOI. The selegiline patch needs it only from {{9 mg/24 h}}, and for 2 weeks after going back to 6 mg or stopping. With {{moclobemide}}, only large amounts are avoided.",
     "drugs": [
      "phenelzine",
      "tranylcypromine",
      "isocarboxazid",
      "selegiline-td",
      "moclobemide"
     ],
     "sources": [
      {
       "label": "Nardil prescribing information (Pfizer, revised 11/2026)",
       "url": "https://labeling.pfizer.com/showlabeling.aspx?id=638"
      },
      {
       "label": "PARNATE prescribing information, DailyMed (revised 11/2023; page updated 7/2025)",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=b72d8187-dfcc-4ea0-b5e9-c0be95b69a27"
      },
      {
       "label": "Marplan (Lifsa) label, DailyMed (updated 4/2026)",
       "url": "https://dailymed.nlm.nih.gov/dailymed/fda/fdaDrugXsl.cfm?setid=95fde749-44ad-4668-86c4-0ff17bca0074&type=display"
      },
      {
       "label": "EMSAM prescribing information, DailyMed (revised 5/2020)",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=b891bd9f-fdb8-4862-89c5-ecdd700398a3"
      },
      {
       "label": "Manerix 150 mg SmPC, emc (Viatris, revised February 2026)",
       "url": "https://www.medicines.org.uk/emc/product/10614/smpc"
      },
      {
       "label": "Van den Eynde 2022: the prescriber’s guide to the MAOI diet",
       "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC9172554/"
      }
     ]
    },
    {
     "id": "tm-mk-10",
     "title": "Gaps when switching",
     "text": "The TCA labels ask for at least {{14 days}} after an MAOI. After {{moclobemide}} stops, a TCA or other antidepressant can generally start the {{next day}}. Before phenelzine, tranylcypromine, isocarboxazid or the selegiline patch, wait {{5 weeks}} after fluoxetine.",
     "drugs": [
      "amitriptyline",
      "nortriptyline",
      "moclobemide",
      "phenelzine",
      "tranylcypromine",
      "isocarboxazid",
      "selegiline-td"
     ],
     "sources": [
      {
       "label": "Amitriptyline hydrochloride tablets USP (Sandoz), FDA label, revised 05/2025",
       "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2025/085968s112lbl.pdf"
      },
      {
       "label": "Pamelor capsules (SpecGx), DailyMed, Rev 09/2024, updated 4 December 2024",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=e17dc299-f52d-414d-ab6e-e809bd6f8acb"
      },
      {
       "label": "Manerix 150 mg SmPC, emc (Viatris, revised February 2026)",
       "url": "https://www.medicines.org.uk/emc/product/10614/smpc"
      },
      {
       "label": "Nardil prescribing information (Pfizer, revised 11/2026)",
       "url": "https://labeling.pfizer.com/showlabeling.aspx?id=638"
      },
      {
       "label": "PARNATE prescribing information, DailyMed (revised 11/2023; page updated 7/2025)",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=b72d8187-dfcc-4ea0-b5e9-c0be95b69a27"
      },
      {
       "label": "Marplan (Lifsa) label, DailyMed (updated 4/2026)",
       "url": "https://dailymed.nlm.nih.gov/dailymed/fda/fdaDrugXsl.cfm?setid=95fde749-44ad-4668-86c4-0ff17bca0074&type=display"
      },
      {
       "label": "EMSAM prescribing information, DailyMed (revised 5/2020)",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=b891bd9f-fdb8-4862-89c5-ecdd700398a3"
      }
     ]
    }
   ],
   "tags": [
    {
     "label": "Also blocks dopamine receptors",
     "drugs": [
      "amoxapine"
     ]
    },
    {
     "label": "US label is for OCD",
     "drugs": [
      "clomipramine"
     ]
    },
    {
     "label": "Activating",
     "drugs": [
      "protriptyline"
     ]
    },
    {
     "label": "Irreversible",
     "drugs": [
      "isocarboxazid",
      "phenelzine",
      "tranylcypromine",
      "selegiline-td"
     ]
    },
    {
     "label": "Reversible, MAO-A only",
     "drugs": [
      "moclobemide"
     ]
    },
    {
     "label": "Skin patch",
     "drugs": [
      "selegiline-td"
     ]
    }
   ],
   "familyRule": "**TCAs** block the reuptake of norepinephrine, serotonin or both, and most also block several receptors, which causes most of their side effects. **MAOIs** stop the enzyme that breaks monoamines down, which is why food and other drugs matter so much.",
   "receptors": [
    {
     "target": "Muscarinic receptors",
     "effect": "Dry mouth, constipation, blurred vision and urinary retention",
     "dim": "ach",
     "note": "Strongest with amitriptyline, clomipramine, dosulepin, doxepin, imipramine and trimipramine.",
     "sources": [
      {
       "label": "StatPearls: Physiology, Acetylcholine",
       "url": "https://www.ncbi.nlm.nih.gov/books/NBK557825/"
      },
      {
       "label": "StatPearls: Tricyclic Antidepressant Toxicity",
       "url": "https://www.ncbi.nlm.nih.gov/books/NBK430931/"
      }
     ]
    },
    {
     "target": "Histamine H1 receptors",
     "effect": "Sleepiness",
     "dim": "sedation",
     "note": "Doxepin blocks H1 strongly enough to be used for insomnia at 3 to 6 mg.",
     "sources": [
      {
       "label": "StatPearls: Tricyclic Antidepressant Toxicity",
       "url": "https://www.ncbi.nlm.nih.gov/books/NBK430931/"
      },
      {
       "label": "Sinequan capsules and oral solution prescribing information, FDA (revised 7/2025)",
       "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2025/016798s057%2C017516s026lbl.pdf"
      }
     ]
    },
    {
     "target": "Alpha-1 receptors",
     "effect": "Blood pressure drop on standing (TCAs)",
     "dim": "ortho",
     "note": "MAOIs can also drop the blood pressure on standing.",
     "sources": [
      {
       "label": "StatPearls: alpha adrenergic receptors",
       "url": "https://www.ncbi.nlm.nih.gov/books/NBK539830/"
      },
      {
       "label": "StatPearls: Tricyclic Antidepressant Toxicity",
       "url": "https://www.ncbi.nlm.nih.gov/books/NBK430931/"
      }
     ]
    },
    {
     "target": "Cardiac sodium channels",
     "effect": "Wide QRS and arrhythmia in overdose",
     "dim": "overdose",
     "note": "TCAs only. This is why sodium bicarbonate is used.",
     "sources": [
      {
       "label": "Royal Children’s Hospital Melbourne: Tricyclic antidepressant poisoning",
       "url": "https://www.rch.org.au/clinicalguide/guideline_index/tricyclic_antidepressant_(tca)_poisoning/"
      },
      {
       "label": "Norpramin prescribing information, FDA (revised 11/2018)",
       "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2018/014399s071lbl.pdf"
      }
     ]
    },
    {
     "target": "Dopamine D2 receptors",
     "effect": "EPS, tardive dyskinesia and raised prolactin",
     "dim": null,
     "note": "Marked with amoxapine. Tardive dyskinesia is also on the amitriptyline and doxepin labels.",
     "sources": [
      {
       "label": "Amoxapine tablets label, Actavis, DailyMed (revised 10/2024)",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=a16297df-3158-48db-85e5-5cd506885556"
      },
      {
       "label": "Amitriptyline hydrochloride tablets USP (Sandoz), FDA label, revised 05/2025",
       "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2025/085968s112lbl.pdf"
      },
      {
       "label": "Sinequan capsules and oral solution prescribing information, FDA (revised 7/2025)",
       "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2025/016798s057%2C017516s026lbl.pdf"
      },
      {
       "label": "Table: antipsychotic side effects and their receptors (2024)",
       "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11194005/table/t0003"
      }
     ]
    },
    {
     "target": "MAO-A in the gut and liver",
     "effect": "Hypertensive crisis after tyramine-rich food",
     "dim": null,
     "note": "MAO-A normally breaks tyramine down. Moclobemide lets go of the enzyme, so its food rules are lighter.",
     "sources": [
      {
       "label": "Frontiers 2016 review: MAO and its inhibitors",
       "url": "https://www.frontiersin.org/articles/10.3389/fphar.2016.00340/full"
      },
      {
       "label": "Nardil prescribing information (Pfizer, revised 11/2026)",
       "url": "https://labeling.pfizer.com/showlabeling.aspx?id=638"
      },
      {
       "label": "Manerix 150 mg SmPC, emc (Viatris, revised February 2026)",
       "url": "https://www.medicines.org.uk/emc/product/10614/smpc"
      }
     ]
    }
   ],
   "questions": [
    {
     "id": "tm-q-01",
     "pool": "pre",
     "topic": "TCA overdose: TCAs and MAOIs",
     "kind": "fact",
     "stem": "After a TCA overdose, which ECG finding signals a severe poisoning?",
     "options": [
      {
       "t": "PR of 0.16 seconds"
      },
      {
       "t": "QRS of 0.10 seconds or more"
      },
      {
       "t": "A heart rate of 80"
      },
      {
       "t": "Tall P waves only"
      }
     ],
     "answer": 1,
     "why": "A wide QRS warns of seizures and arrhythmia.",
     "whyNot": [
      "This is within the normal range.",
      "",
      "This is a normal rate.",
      "Not the sign the labels name."
     ],
     "from": [
      "amitriptyline",
      "desipramine"
     ],
     "mk": "tm-mk-02"
    },
    {
     "id": "tm-q-02",
     "pool": "pre",
     "topic": "Diet: TCAs and MAOIs",
     "kind": "fact",
     "stem": "Which dose of the selegiline patch needs no special diet?",
     "options": [
      {
       "t": "9 mg/24 h"
      },
      {
       "t": "12 mg/24 h"
      },
      {
       "t": "6 mg/24 h"
      },
      {
       "t": "Every dose needs it"
      }
     ],
     "answer": 2,
     "why": "The diet applies from 9 mg/24 h.",
     "whyNot": [
      "The tyramine diet starts at this dose.",
      "Needs the tyramine diet.",
      "",
      "The lowest patch does not."
     ],
     "from": [
      "selegiline-td"
     ],
     "mk": "tm-mk-09"
    },
    {
     "id": "tm-q-03",
     "pool": "pre",
     "topic": "Sedation: TCAs and MAOIs",
     "kind": "fact",
     "stem": "Which of these four is rated lowest for sedation?",
     "options": [
      {
       "t": "Amitriptyline",
       "drug": "amitriptyline"
      },
      {
       "t": "Doxepin",
       "drug": "doxepin"
      },
      {
       "t": "Trimipramine",
       "drug": "trimipramine"
      },
      {
       "t": "Protriptyline",
       "drug": "protriptyline"
      }
     ],
     "answer": 3,
     "why": "Protriptyline is activating. Its dose increases go into the morning dose.",
     "whyNot": [
      "Rated high.",
      "Rated high.",
      "Rated high.",
      ""
     ],
     "from": [
      "protriptyline",
      "amitriptyline",
      "doxepin",
      "trimipramine"
     ],
     "mk": "tm-mk-05",
     "cmp": "sedation"
    },
    {
     "id": "tm-q-04",
     "pool": "pre",
     "topic": "Hypertensive crisis: TCAs and MAOIs",
     "kind": "case",
     "stem": "A man on phenelzine gets a sudden headache at the back of his head and a stiff neck after eating aged cheese. What is the first thought?",
     "options": [
      {
       "t": "Hypertensive crisis"
      },
      {
       "t": "Tension headache"
      },
      {
       "t": "Alcohol withdrawal"
      },
      {
       "t": "Lithium toxicity"
      }
     ],
     "answer": 0,
     "why": "Aged cheese is rich in tyramine, which an MAOI stops the body from clearing.",
     "whyNot": [
      "",
      "Too mild for this story: MAOI, tyramine and a sudden headache.",
      "Nothing here points to it.",
      "Nothing says he takes lithium."
     ],
     "from": [
      "phenelzine"
     ],
     "mk": "tm-mk-08"
    },
    {
     "id": "tm-q-05",
     "pool": "pre",
     "topic": "Special features: TCAs and MAOIs",
     "kind": "fact",
     "stem": "Which TCA has only OCD as its approved use on the US label?",
     "options": [
      {
       "t": "Nortriptyline",
       "drug": "nortriptyline"
      },
      {
       "t": "Clomipramine",
       "drug": "clomipramine"
      },
      {
       "t": "Imipramine",
       "drug": "imipramine"
      },
      {
       "t": "Desipramine",
       "drug": "desipramine"
      }
     ],
     "answer": 1,
     "why": "It is approved for OCD from age 10, and not for depression in the US.",
     "whyNot": [
      "Labelled for depression.",
      "",
      "Labelled for depression, and for bedwetting in children.",
      "Labelled for depression."
     ],
     "from": [
      "clomipramine",
      "nortriptyline",
      "imipramine",
      "desipramine"
     ],
     "mk": "tm-mk-07"
    },
    {
     "id": "tm-q-06",
     "pool": "post",
     "topic": "Boxed warnings: TCAs and MAOIs",
     "kind": "fact",
     "stem": "Which MAOI is also boxed for hypertensive crisis?",
     "options": [
      {
       "t": "Phenelzine",
       "drug": "phenelzine"
      },
      {
       "t": "Isocarboxazid",
       "drug": "isocarboxazid"
      },
      {
       "t": "Tranylcypromine",
       "drug": "tranylcypromine"
      },
      {
       "t": "Moclobemide",
       "drug": "moclobemide"
      }
     ],
     "answer": 2,
     "why": "Its box names high-tyramine food or drink, and certain drugs.",
     "whyNot": [
      "It can cause one, but its box is about suicidality.",
      "It can cause one, but its box is about suicidality.",
      "",
      "No boxed warning is listed for it."
     ],
     "from": [
      "tranylcypromine",
      "phenelzine",
      "isocarboxazid",
      "moclobemide"
     ],
     "mk": "tm-mk-01"
    },
    {
     "id": "tm-q-07",
     "pool": "post",
     "topic": "TCA overdose: TCAs and MAOIs",
     "kind": "case",
     "stem": "A woman has taken a large amount of amitriptyline. She is awake and her first ECG is normal. What do the labels ask for?",
     "options": [
      {
       "t": "Discharge now, because the ECG is normal"
      },
      {
       "t": "Another ECG in a week"
      },
      {
       "t": "A plasma level to decide the treatment"
      },
      {
       "t": "Heart monitoring for at least 6 hours"
      }
     ],
     "answer": 3,
     "why": "A TCA overdose can worsen after a calm start. Follow your hospital protocol.",
     "whyNot": [
      "Too early: the labels ask for at least 6 hours.",
      "Far too late.",
      "TCA levels do not guide overdose treatment.",
      ""
     ],
     "from": [
      "amitriptyline",
      "clomipramine",
      "imipramine",
      "nortriptyline"
     ],
     "mk": "tm-mk-02"
    },
    {
     "id": "tm-q-08",
     "pool": "post",
     "topic": "Heart: TCAs and MAOIs",
     "kind": "case",
     "stem": "A man had a heart attack 10 days ago and is still in the acute recovery phase. What do the labels say about starting nortriptyline?",
     "options": [
      {
       "t": "Contraindicated"
      },
      {
       "t": "Safe at the usual dose"
      },
      {
       "t": "Safe if given at bedtime"
      },
      {
       "t": "Safe with a weekly ECG"
      }
     ],
     "answer": 0,
     "why": "The same rule is on clomipramine, desipramine, dosulepin, imipramine, lofepramine, protriptyline and trimipramine.",
     "whyNot": [
      "",
      "It is contraindicated in this phase.",
      "Timing does not remove the risk.",
      "The label does not offer this option."
     ],
     "from": [
      "nortriptyline",
      "imipramine"
     ],
     "mk": "tm-mk-03"
    },
    {
     "id": "tm-q-09",
     "pool": "post",
     "topic": "CYP interactions: TCAs and MAOIs",
     "kind": "case",
     "stem": "A woman stopped fluoxetine last week and needs amitriptyline. How long after stopping should she wait in total?",
     "options": [
      {
       "t": "At least 3 days"
      },
      {
       "t": "At least 5 weeks"
      },
      {
       "t": "At least 1 week"
      },
      {
       "t": "At least 2 weeks"
      }
     ],
     "answer": 1,
     "why": "Fluoxetine and its metabolite leave slowly and block CYP2D6, so TCA levels would rise.",
     "whyNot": [
      "Far too short.",
      "",
      "Too short: fluoxetine leaves slowly.",
      "This is the gap after an MAOI."
     ],
     "from": [
      "amitriptyline"
     ],
     "mk": "tm-mk-04"
    },
    {
     "id": "tm-q-10",
     "pool": "post",
     "topic": "Anticholinergic effects: TCAs and MAOIs",
     "kind": "fact",
     "stem": "Which of these four is rated lowest for anticholinergic effects?",
     "options": [
      {
       "t": "Amitriptyline",
       "drug": "amitriptyline"
      },
      {
       "t": "Clomipramine",
       "drug": "clomipramine"
      },
      {
       "t": "Desipramine",
       "drug": "desipramine"
      },
      {
       "t": "Imipramine",
       "drug": "imipramine"
      }
     ],
     "answer": 2,
     "why": "Desipramine mainly blocks norepinephrine reuptake and is rated low.",
     "whyNot": [
      "Rated high.",
      "Rated high.",
      "",
      "Rated high."
     ],
     "from": [
      "desipramine",
      "amitriptyline",
      "clomipramine",
      "imipramine"
     ],
     "mk": "tm-mk-05",
     "cmp": "ach"
    },
    {
     "id": "tm-q-11",
     "pool": "post",
     "topic": "Plasma levels: TCAs and MAOIs",
     "kind": "fact",
     "stem": "Which TCA here has a labelled plasma range of 50 to 150 ng/mL?",
     "options": [
      {
       "t": "Desipramine",
       "drug": "desipramine"
      },
      {
       "t": "Imipramine",
       "drug": "imipramine"
      },
      {
       "t": "Doxepin",
       "drug": "doxepin"
      },
      {
       "t": "Nortriptyline",
       "drug": "nortriptyline"
      }
     ],
     "answer": 3,
     "why": "Check the level when the dose goes above 100 mg a day.",
     "whyNot": [
      "No best range is established for it.",
      "Its label gives no range.",
      "No range is given.",
      ""
     ],
     "from": [
      "nortriptyline",
      "desipramine",
      "imipramine",
      "doxepin"
     ],
     "mk": "tm-mk-06"
    },
    {
     "id": "tm-q-12",
     "pool": "post",
     "topic": "Special features: TCAs and MAOIs",
     "kind": "case",
     "stem": "A woman on a tricyclic-type antidepressant develops lip-smacking movements. Which drug best explains this?",
     "options": [
      {
       "t": "Amoxapine",
       "drug": "amoxapine"
      },
      {
       "t": "Nortriptyline",
       "drug": "nortriptyline"
      },
      {
       "t": "Protriptyline",
       "drug": "protriptyline"
      },
      {
       "t": "Trimipramine",
       "drug": "trimipramine"
      }
     ],
     "answer": 0,
     "why": "Amoxapine blocks dopamine receptors, like an antipsychotic. It is a breakdown product of loxapine.",
     "whyNot": [
      "",
      "Its entry does not list tardive dyskinesia.",
      "Its entry does not list tardive dyskinesia.",
      "Its entry does not list tardive dyskinesia."
     ],
     "from": [
      "amoxapine",
      "nortriptyline",
      "protriptyline",
      "trimipramine"
     ],
     "mk": "tm-mk-07"
    },
    {
     "id": "tm-q-13",
     "pool": "post",
     "topic": "Hypertensive crisis: TCAs and MAOIs",
     "kind": "case",
     "stem": "A woman on isocarboxazid has a hypertensive crisis. What does the label ask for first?",
     "options": [
      {
       "t": "Halve the dose and recheck next week"
      },
      {
       "t": "Stop the drug and lower the blood pressure at once"
      },
      {
       "t": "Give pseudoephedrine"
      },
      {
       "t": "Wait for the headache to pass"
      }
     ],
     "answer": 1,
     "why": "The label names phentolamine 5 mg IV, given slowly. Follow your hospital protocol.",
     "whyNot": [
      "A crisis can be fatal and needs action now.",
      "",
      "A sympathomimetic would make it worse.",
      "Brain bleeding can be fatal."
     ],
     "from": [
      "isocarboxazid"
     ],
     "mk": "tm-mk-08"
    },
    {
     "id": "tm-q-14",
     "pool": "post",
     "topic": "Diet: TCAs and MAOIs",
     "kind": "fact",
     "stem": "Phenelzine was stopped today. How long does the tyramine diet go on?",
     "options": [
      {
       "t": "It ends today"
      },
      {
       "t": "1 more day"
      },
      {
       "t": "2 more weeks"
      },
      {
       "t": "6 more months"
      }
     ],
     "answer": 2,
     "why": "MAO inhibition outlasts the drug.",
     "whyNot": [
      "The enzyme stays blocked after the last dose.",
      "Too short.",
      "",
      "Longer than the label asks."
     ],
     "from": [
      "phenelzine"
     ],
     "mk": "tm-mk-09"
    },
    {
     "id": "tm-q-15",
     "pool": "post",
     "topic": "Switching: TCAs and MAOIs",
     "kind": "fact",
     "stem": "Moclobemide has been stopped. When can a tricyclic generally start?",
     "options": [
      {
       "t": "After 2 weeks"
      },
      {
       "t": "After 3 weeks"
      },
      {
       "t": "After 5 weeks"
      },
      {
       "t": "The next day"
      }
     ],
     "answer": 3,
     "why": "Moclobemide is reversible and leaves quickly, with a half-life of 1 to 4 hours.",
     "whyNot": [
      "This is the gap after an irreversible MAOI.",
      "Longer than needed.",
      "This is the gap after fluoxetine.",
      ""
     ],
     "from": [
      "moclobemide"
     ],
     "mk": "tm-mk-10"
    },
    {
     "id": "tm-q-16",
     "pool": "retest",
     "topic": "TCA overdose: TCAs and MAOIs",
     "kind": "fact",
     "stem": "Which treatment do the clomipramine, desipramine and trimipramine entries name for the heart effects of an overdose?",
     "options": [
      {
       "t": "Bicarbonate"
      },
      {
       "t": "Physostigmine"
      },
      {
       "t": "Flumazenil"
      },
      {
       "t": "Haemodialysis"
      }
     ],
     "answer": 0,
     "why": "Clomipramine entry: keep the pH at 7.45 to 7.55.",
     "whyNot": [
      "",
      "Not named in these entries.",
      "This is for benzodiazepines.",
      "Not named. The trimipramine entry says dialysis does not help."
     ],
     "from": [
      "clomipramine",
      "desipramine",
      "trimipramine"
     ],
     "mk": "tm-mk-02"
    },
    {
     "id": "tm-q-17",
     "pool": "retest",
     "topic": "Switching: TCAs and MAOIs",
     "kind": "fact",
     "stem": "An irreversible MAOI has been stopped. How long do the TCA labels ask to wait before starting a TCA?",
     "options": [
      {
       "t": "At least 1 day"
      },
      {
       "t": "At least 14 days"
      },
      {
       "t": "At least 3 days"
      },
      {
       "t": "At least 7 days"
      }
     ],
     "answer": 1,
     "why": "Nortriptyline, imipramine and the other TCA labels say 14 days.",
     "whyNot": [
      "This fits moclobemide, which is reversible.",
      "",
      "Too short.",
      "Too short by the TCA labels."
     ],
     "from": [
      "nortriptyline",
      "imipramine",
      "amitriptyline"
     ],
     "mk": "tm-mk-10"
    },
    {
     "id": "tm-q-18",
     "pool": "retest",
     "topic": "Diet: TCAs and MAOIs",
     "kind": "case",
     "stem": "A man on the 9 mg/24 h selegiline patch goes back to 6 mg/24 h. When can he stop the tyramine diet?",
     "options": [
      {
       "t": "The same day"
      },
      {
       "t": "After 1 day"
      },
      {
       "t": "After 2 more weeks"
      },
      {
       "t": "Never"
      }
     ],
     "answer": 2,
     "why": "The diet goes on for 2 weeks after dropping to 6 mg or stopping.",
     "whyNot": [
      "Too early: the enzyme is still blocked.",
      "Too early.",
      "",
      "The 6 mg patch needs no special diet."
     ],
     "from": [
      "selegiline-td"
     ],
     "mk": "tm-mk-09"
    },
    {
     "id": "tm-q-19",
     "pool": "retest",
     "topic": "Heart: TCAs and MAOIs",
     "kind": "fact",
     "stem": "Before desipramine, which family history matters most?",
     "options": [
      {
       "t": "Colour blindness"
      },
      {
       "t": "Gallstones"
      },
      {
       "t": "Asthma"
      },
      {
       "t": "Sudden death or arrhythmia"
      }
     ],
     "answer": 3,
     "why": "Its label asks for extreme caution with this family history.",
     "whyNot": [
      "Not related.",
      "Not related.",
      "Its entry does not ask for this.",
      ""
     ],
     "from": [
      "desipramine"
     ],
     "mk": "tm-mk-03"
    },
    {
     "id": "tm-q-20",
     "pool": "retest",
     "topic": "CYP interactions: TCAs and MAOIs",
     "kind": "fact",
     "stem": "About how much higher can TCA exposure be in a CYP2D6 poor metaboliser?",
     "options": [
      {
       "t": "Up to about 8 times"
      },
      {
       "t": "No higher"
      },
      {
       "t": "Up to about 10% higher"
      },
      {
       "t": "Up to about 100 times"
      }
     ],
     "answer": 0,
     "why": "About 7 to 10% of Caucasians are poor metabolisers, on the US labels.",
     "whyNot": [
      "",
      "CYP2D6 is the main way out for these drugs.",
      "Far too small.",
      "Far too large."
     ],
     "from": [
      "amitriptyline",
      "nortriptyline",
      "trimipramine"
     ],
     "mk": "tm-mk-04"
    },
    {
     "id": "tm-q-21",
     "pool": "retest",
     "topic": "Plasma levels: TCAs and MAOIs",
     "kind": "case",
     "stem": "A man takes nortriptyline 125 mg a day. What does the label ask for?",
     "options": [
      {
       "t": "A bone scan"
      },
      {
       "t": "A plasma level"
      },
      {
       "t": "A weekly neutrophil count"
      },
      {
       "t": "A thyroid scan"
      }
     ],
     "answer": 1,
     "why": "The level is checked when the dose goes above 100 mg a day.",
     "whyNot": [
      "Not related.",
      "",
      "This belongs to clozapine.",
      "Not related."
     ],
     "from": [
      "nortriptyline"
     ],
     "mk": "tm-mk-06"
    },
    {
     "id": "tm-q-22",
     "pool": "retest",
     "topic": "Special features: TCAs and MAOIs",
     "kind": "fact",
     "stem": "Why is clomipramine never taken above 250 mg a day by adults?",
     "options": [
      {
       "t": "Risk of kidney stones"
      },
      {
       "t": "Loss of taste"
      },
      {
       "t": "Risk of seizures"
      },
      {
       "t": "Risk of gout"
      }
     ],
     "answer": 2,
     "why": "Seizures reached 1.45% at one year with doses up to 300 mg a day.",
     "whyNot": [
      "Not a listed effect.",
      "Not the reason for the limit.",
      "",
      "Not a listed effect."
     ],
     "from": [
      "clomipramine"
     ],
     "mk": "tm-mk-07"
    },
    {
     "id": "tm-q-23",
     "pool": "retest",
     "topic": "Hypertensive crisis: TCAs and MAOIs",
     "kind": "case",
     "stem": "A woman on tranylcypromine has a cold. Which kind of product must she not take?",
     "options": [
      {
       "t": "Plain saline nose drops"
      },
      {
       "t": "Honey and warm water"
      },
      {
       "t": "Steam inhalation"
      },
      {
       "t": "A decongestant with pseudoephedrine"
      }
     ],
     "answer": 3,
     "why": "Sympathomimetics can set off a hypertensive crisis with an MAOI.",
     "whyNot": [
      "No sympathomimetic in it.",
      "No interaction listed.",
      "No drug in it.",
      ""
     ],
     "from": [
      "tranylcypromine"
     ],
     "mk": "tm-mk-08"
    }
   ],
   "monitoring": {
    "status": "reviewed",
    "reviewed": "2026-12-26",
    "tracks": [
     {
      "id": "everyone",
      "label": "Everyone",
      "title": "Checks for every TCA and MAOI",
      "steps": [
       {
        "when": "Before starting",
        "what": "Ask about **bipolar disorder** or mania. Ask what was stopped and when: **MAOI, SSRI, fluoxetine**"
       },
       {
        "when": "First months",
        "what": "**Suicidal thoughts and behaviour**, agitation, switch to mania"
       },
       {
        "when": "After each dose change",
        "what": "Suicidal thoughts again"
       },
       {
        "when": "When stopping",
        "what": "**Taper** after long use. Stopping tranylcypromine suddenly can cause delirium within 1 to 3 days"
       }
      ],
      "from": [
       "nortriptyline",
       "trimipramine",
       "amitriptyline",
       "tranylcypromine",
       "phenelzine",
       "moclobemide"
      ]
     },
     {
      "id": "heart",
      "label": "Heart",
      "title": "TCAs: heart and ECG",
      "steps": [
       {
        "when": "Before starting",
        "what": "Ask about heart disease, a **recent heart attack** and, for desipramine, a **family history of sudden death**"
       },
       {
        "when": "Imipramine",
        "what": "**ECG** before larger-than-usual doses and at intervals until steady state"
       },
       {
        "when": "Desipramine",
        "what": "ECG often at doses up to 300 mg: QRS, QT and PR"
       },
       {
        "when": "Trimipramine",
        "what": "ECG in heart disease, older people and high doses (above 2.5 mg/kg a day)"
       },
       {
        "when": "Protriptyline",
        "what": "Pulse, blood pressure lying and standing, and ECG. Close watch above 20 mg a day in older adults"
       },
       {
        "when": "Dosulepin",
        "what": "Pulse, blood pressure and **ECG**, particularly in older people and in heart disease"
       },
       {
        "when": "Lofepramine",
        "what": "Blood pressure before starting. Pulse, and an ECG when there is heart or QT risk"
       }
      ],
      "note": "The amitriptyline, clomipramine and nortriptyline entries say their labels set no routine ECG schedule.",
      "from": [
       "imipramine",
       "desipramine",
       "trimipramine",
       "protriptyline",
       "dothiepin",
       "lofepramine",
       "amitriptyline",
       "clomipramine",
       "nortriptyline"
      ]
     },
     {
      "id": "blood",
      "label": "Blood tests",
      "title": "Levels, blood count and liver",
      "steps": [
       {
        "when": "Nortriptyline above 100 mg a day",
        "what": "**Plasma level**: 50 to 150 ng/mL"
       },
       {
        "when": "A CYP2D6 inhibitor is added",
        "what": "TCA level"
       },
       {
        "when": "Fever and sore throat on a TCA",
        "what": "**White cell count**"
       },
       {
        "when": "Lofepramine",
        "what": "**Liver tests**, above all in the first 3 months. Blood count if there is fever, sore throat or another sign of infection, and consider periodic counts"
       },
       {
        "when": "Isocarboxazid",
        "what": "Liver tests from time to time. Stop at the first sign of liver trouble"
       },
       {
        "when": "Tranylcypromine",
        "what": "Liver enzymes. Glucose in people on insulin or other glucose-lowering drugs"
       },
       {
        "when": "Phenelzine",
        "what": "Liver tests if symptoms suggest liver injury. Glucose in diabetes"
       }
      ],
      "note": "TCA levels do not guide the treatment of an overdose.",
      "from": [
       "nortriptyline",
       "amoxapine",
       "desipramine",
       "clomipramine",
       "imipramine",
       "lofepramine",
       "isocarboxazid",
       "tranylcypromine",
       "phenelzine"
      ]
     },
     {
      "id": "bp",
      "label": "Blood pressure",
      "title": "MAOIs: blood pressure and diet",
      "steps": [
       {
        "when": "Before starting",
        "what": "**Blood pressure**. Not for anyone with pheochromocytoma"
       },
       {
        "when": "During treatment",
        "what": "Blood pressure **lying and standing**. Diet and every new medicine, including cold remedies"
       },
       {
        "when": "Sudden headache or palpitations",
        "what": "Treat as a possible **hypertensive crisis**"
       },
       {
        "when": "After stopping",
        "what": "Diet for **2 more weeks** with phenelzine, tranylcypromine and the selegiline patch at 9 or 12 mg"
       }
      ],
      "note": "The isocarboxazid label gives no number of days for the diet after stopping, though it says the enzyme block may last a substantial time. A 2022 prescriber’s guide says 2 weeks after stopping an irreversible MAOI, and one UK hospital diet sheet (2020) asks for 3 to 4 weeks: both are among the sources on the isocarboxazid page. Moclobemide needs lighter food rules, but blood pressure is still watched in hypertension.",
      "from": [
       "tranylcypromine",
       "phenelzine",
       "isocarboxazid",
       "selegiline-td",
       "moclobemide"
      ]
     },
     {
      "id": "movement",
      "label": "Amoxapine",
      "title": "Amoxapine: movements and seizures",
      "steps": [
       {
        "when": "Before starting and before raising the dose",
        "what": "**Seizure history**"
       },
       {
        "when": "During treatment",
        "what": "**Abnormal movements** and EPS. Stop if possible when signs appear"
       },
       {
        "when": "Fever, rigidity and confusion",
        "what": "Think of **NMS**"
       }
      ],
      "note": "Tardive dyskinesia risk appears highest in older women.",
      "from": [
       "amoxapine"
      ]
     },
     {
      "id": "surgery",
      "label": "Surgery",
      "title": "Before elective surgery",
      "steps": [
       {
        "when": "Phenelzine, tranylcypromine, isocarboxazid",
        "what": "Stop **at least 10 days** before"
       },
       {
        "when": "Amitriptyline, nortriptyline, protriptyline, trimipramine",
        "what": "Stop **several days** before, if possible"
       },
       {
        "when": "Imipramine and desipramine",
        "what": "Stop before surgery. Desipramine as early as possible"
       },
       {
        "when": "Dosulepin",
        "what": "The entry gives no stop interval. **Tell the anaesthetist**: adrenaline and noradrenaline, also in some local anaesthetics, act more strongly"
       },
       {
        "when": "Moclobemide and the selegiline patch",
        "what": "No set interval. **Tell the anaesthetist** early"
       }
      ],
      "note": "The lofepramine entry gives no advice about surgery.",
      "from": [
       "phenelzine",
       "tranylcypromine",
       "isocarboxazid",
       "amitriptyline",
       "nortriptyline",
       "protriptyline",
       "trimipramine",
       "desipramine",
       "imipramine",
       "dothiepin",
       "moclobemide",
       "selegiline-td"
      ]
     }
    ],
    "questions": [
     {
      "id": "tm-mon-01",
      "pool": "part",
      "topic": "Monitoring: TCAs and MAOIs",
      "kind": "case",
      "stem": "A man on imipramine has a fever and a sore throat. Which test is needed?",
      "options": [
       {
        "t": "Thyroid function"
       },
       {
        "t": "White cell count"
       },
       {
        "t": "Serum calcium"
       },
       {
        "t": "Lipids"
       }
      ],
      "answer": 1,
      "why": "TCAs can rarely cause agranulocytosis.",
      "whyNot": [
       "",
       "",
       "",
       ""
      ],
      "from": [
       "imipramine"
      ]
     },
     {
      "id": "tm-mon-02",
      "pool": "part",
      "topic": "Monitoring: TCAs and MAOIs",
      "kind": "fact",
      "stem": "How long before elective surgery is phenelzine stopped?",
      "options": [
       {
        "t": "At least 1 day"
       },
       {
        "t": "At least 2 days"
       },
       {
        "t": "At least 10 days"
       },
       {
        "t": "At least 5 days"
       }
      ],
      "answer": 2,
      "why": "Tranylcypromine and isocarboxazid have the same rule.",
      "whyNot": [
       "",
       "",
       "",
       ""
      ],
      "from": [
       "phenelzine",
       "tranylcypromine",
       "isocarboxazid"
      ]
     },
     {
      "id": "tm-mon-03",
      "pool": "part",
      "topic": "Monitoring: TCAs and MAOIs",
      "kind": "fact",
      "stem": "When does the imipramine label ask for an ECG?",
      "options": [
       {
        "t": "Only after a year"
       },
       {
        "t": "Never"
       },
       {
        "t": "Only when stopping"
       },
       {
        "t": "Before larger-than-usual doses, then until steady state"
       }
      ],
      "answer": 3,
      "why": "With heart disease, the heart is watched at every dose.",
      "whyNot": [
       "",
       "",
       "",
       ""
      ],
      "from": [
       "imipramine"
      ]
     },
     {
      "id": "tm-mon-04",
      "pool": "part",
      "topic": "Monitoring: TCAs and MAOIs",
      "kind": "fact",
      "stem": "How should blood pressure be measured in someone on phenelzine?",
      "options": [
       {
        "t": "Lying and standing"
       },
       {
        "t": "Only after exercise"
       },
       {
        "t": "Only at night"
       },
       {
        "t": "Only when there is a headache"
       }
      ],
      "answer": 0,
      "why": "Low blood pressure on standing is common.",
      "whyNot": [
       "",
       "",
       "",
       ""
      ],
      "from": [
       "phenelzine"
      ]
     },
     {
      "id": "tm-mon-05",
      "pool": "part",
      "topic": "Monitoring: TCAs and MAOIs",
      "kind": "fact",
      "stem": "Which movement problem is watched for with amoxapine?",
      "options": [
       {
        "t": "Essential tremor"
       },
       {
        "t": "Tardive dyskinesia"
       },
       {
        "t": "Huntington disease"
       },
       {
        "t": "Restless legs from low iron"
       }
      ],
      "answer": 1,
      "why": "It blocks dopamine receptors, and the movements may not go away.",
      "whyNot": [
       "",
       "",
       "",
       ""
      ],
      "from": [
       "amoxapine"
      ]
     },
     {
      "id": "tm-mon-06",
      "pool": "part",
      "topic": "Monitoring: TCAs and MAOIs",
      "kind": "case",
      "stem": "Tranylcypromine was stopped suddenly 2 days ago and the man is now confused. What does the entry suggest?",
      "options": [
       {
        "t": "A normal response"
       },
       {
        "t": "Low vitamin C"
       },
       {
        "t": "Withdrawal delirium"
       },
       {
        "t": "Tyramine shortage"
       }
      ],
      "answer": 2,
      "why": "It starts within 1 to 3 days, even after low doses. Taper slowly.",
      "whyNot": [
       "",
       "",
       "",
       ""
      ],
      "from": [
       "tranylcypromine"
      ]
     },
     {
      "id": "tm-mon-07",
      "pool": "part",
      "topic": "Monitoring: TCAs and MAOIs",
      "kind": "fact",
      "stem": "What should every MAOI patient check before buying a cold remedy?",
      "options": [
       {
        "t": "Whether it is sugar-free"
       },
       {
        "t": "Whether it is a capsule"
       },
       {
        "t": "Whether it is a local brand"
       },
       {
        "t": "Whether it is safe with an MAOI"
       }
      ],
      "answer": 3,
      "why": "Decongestants and dextromethorphan are dangerous with MAOIs.",
      "whyNot": [
       "",
       "",
       "",
       ""
      ],
      "from": [
       "phenelzine",
       "isocarboxazid",
       "moclobemide"
      ]
     },
     {
      "id": "tm-mon-08",
      "pool": "part",
      "topic": "Monitoring: TCAs and MAOIs",
      "kind": "case",
      "stem": "A 78-year-old takes protriptyline 25 mg a day. What needs close watching at this dose?",
      "options": [
       {
        "t": "The heart"
       },
       {
        "t": "The hearing"
       },
       {
        "t": "The skin colour"
       },
       {
        "t": "The calcium level"
       }
      ],
      "answer": 0,
      "why": "In older adults the label asks for close heart monitoring above 20 mg a day.",
      "whyNot": [
       "",
       "",
       "",
       ""
      ],
      "from": [
       "protriptyline"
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
      "a": "Any TCA",
      "b": "an MAOI",
      "text": "**Contraindicated.** The TCA labels ask for at least 14 days after an MAOI, and most ask for the same gap from the TCA to an MAOI. NHS advice is 21 days from isocarboxazid to clomipramine or imipramine. After moclobemide, a TCA can generally start the next day.",
      "dir": "no",
      "from": [
       "clomipramine",
       "desipramine",
       "doxepin",
       "imipramine",
       "nortriptyline",
       "trimipramine",
       "isocarboxazid",
       "moclobemide"
      ]
     },
     {
      "a": "Any MAOI",
      "b": "an SSRI or SNRI",
      "text": "**Contraindicated**: serotonin syndrome. After fluoxetine, wait at least 5 weeks before an irreversible MAOI. Moclobemide also needs a long wait, with no fixed figure. After phenelzine, isocarboxazid or the selegiline patch, wait 2 weeks before an SSRI.",
      "dir": "no",
      "from": [
       "phenelzine",
       "tranylcypromine",
       "selegiline-td",
       "isocarboxazid",
       "moclobemide"
      ]
     },
     {
      "a": "Any MAOI",
      "b": "pethidine (meperidine) or dextromethorphan",
      "text": "**Do not combine**: risk of serotonin syndrome. Dextromethorphan is in many cough medicines.",
      "dir": "no",
      "from": [
       "isocarboxazid",
       "moclobemide",
       "phenelzine",
       "selegiline-td",
       "tranylcypromine"
      ]
     },
     {
      "a": "Phenelzine, tranylcypromine or isocarboxazid",
      "b": "decongestants and stimulants",
      "text": "**Contraindicated**: hypertensive crisis. Check cold, hay fever and weight-loss products. With moclobemide, avoid ephedrine and pseudoephedrine too. With the selegiline patch, monitor blood pressure.",
      "dir": "no",
      "from": [
       "isocarboxazid",
       "moclobemide",
       "phenelzine",
       "selegiline-td",
       "tranylcypromine"
      ]
     },
     {
      "a": "Phenelzine, tranylcypromine or isocarboxazid",
      "b": "tyramine-rich food",
      "text": "**Hypertensive crisis.** Aged cheese, dry or cured sausage, pickled herring, yeast extract, sauerkraut. **Beer**: none with phenelzine or isocarboxazid, even alcohol-free; no tap or unpasteurised beer with tranylcypromine. The selegiline patch joins this list from 9 mg/24 h.",
      "dir": "risk",
      "from": [
       "isocarboxazid",
       "phenelzine",
       "tranylcypromine",
       "selegiline-td"
      ]
     },
     {
      "a": "Any TCA",
      "b": "linezolid or IV methylene blue",
      "text": "**Do not start together.** Linezolid and methylene blue act as MAOIs.",
      "dir": "no",
      "from": [
       "amitriptyline",
       "clomipramine",
       "desipramine",
       "doxepin",
       "imipramine",
       "nortriptyline",
       "trimipramine"
      ]
     },
     {
      "a": "Any TCA",
      "b": "CYP2D6 inhibitors such as fluoxetine, paroxetine or quinidine",
      "text": "TCA levels rise and can reach the toxic range. Lower the dose and check levels.",
      "dir": "up",
      "from": [
       "amitriptyline",
       "desipramine",
       "imipramine",
       "nortriptyline"
      ]
     },
     {
      "a": "Clomipramine",
      "b": "fluvoxamine",
      "text": "Clomipramine levels rise, through CYP1A2.",
      "dir": "up",
      "from": [
       "clomipramine"
      ]
     },
     {
      "a": "Doxepin",
      "b": "cimetidine",
      "text": "Doxepin exposure roughly doubles. Insomnia tablets (Silenor): no more than **3 mg**.",
      "dir": "up",
      "from": [
       "doxepin"
      ]
     },
     {
      "a": "Moclobemide",
      "b": "cimetidine",
      "text": "Moclobemide is cleared more slowly. Cut its daily dose to **a half or a third**.",
      "dir": "up",
      "from": [
       "moclobemide"
      ]
     },
     {
      "a": "Selegiline patch",
      "b": "carbamazepine",
      "text": "**Contraindicated**: selegiline exposure doubles.",
      "dir": "no",
      "from": [
       "selegiline-td"
      ]
     },
     {
      "a": "Clomipramine or imipramine",
      "b": "clonidine",
      "text": "The TCA blocks its effect on blood pressure.",
      "dir": "down",
      "from": [
       "clomipramine",
       "imipramine"
      ]
     },
     {
      "a": "Amitriptyline or amoxapine",
      "b": "other anticholinergic drugs",
      "text": "Higher risk of **paralytic ileus**. With amitriptyline, dangerously high fever as well.",
      "dir": "risk",
      "from": [
       "amitriptyline",
       "amoxapine"
      ]
     },
     {
      "a": "Phenelzine, tranylcypromine or isocarboxazid",
      "b": "insulin or diabetes tablets",
      "text": "Risk of **low blood sugar**. Doses may need to come down.",
      "dir": "risk",
      "from": [
       "isocarboxazid",
       "phenelzine",
       "tranylcypromine"
      ]
     }
    ],
    "questions": [
     {
      "id": "tm-ix-01",
      "pool": "part",
      "topic": "Interactions: TCAs and MAOIs",
      "kind": "case",
      "stem": "A woman on tranylcypromine has a cough. Which ingredient must be avoided?",
      "options": [
       {
        "t": "Glucose syrup"
       },
       {
        "t": "Dextromethorphan"
       },
       {
        "t": "Menthol flavour"
       },
       {
        "t": "Citric acid"
       }
      ],
      "answer": 1,
      "why": "It is contraindicated with MAOIs, because of serotonin syndrome.",
      "whyNot": [
       "",
       "",
       "",
       ""
      ],
      "from": [
       "tranylcypromine"
      ]
     },
     {
      "id": "tm-ix-02",
      "pool": "part",
      "topic": "Interactions: TCAs and MAOIs",
      "kind": "fact",
      "stem": "Which opioid is best known as dangerous with MAOIs?",
      "options": [
       {
        "t": "Naloxone"
       },
       {
        "t": "Loperamide"
       },
       {
        "t": "Pethidine (meperidine)"
       },
       {
        "t": "Methylnaltrexone"
       }
      ],
      "answer": 2,
      "why": "All five MAOI entries say not to combine them.",
      "whyNot": [
       "",
       "",
       "",
       ""
      ],
      "from": [
       "phenelzine",
       "tranylcypromine",
       "selegiline-td",
       "moclobemide",
       "isocarboxazid"
      ]
     },
     {
      "id": "tm-ix-03",
      "pool": "part",
      "topic": "Interactions: TCAs and MAOIs",
      "kind": "case",
      "stem": "A man on Silenor (doxepin) for insomnia takes cimetidine. What is the most doxepin he should take?",
      "options": [
       {
        "t": "6 mg"
       },
       {
        "t": "10 mg"
       },
       {
        "t": "25 mg"
       },
       {
        "t": "3 mg"
       }
      ],
      "answer": 3,
      "why": "Cimetidine roughly doubles doxepin exposure.",
      "whyNot": [
       "",
       "",
       "",
       ""
      ],
      "from": [
       "doxepin"
      ]
     },
     {
      "id": "tm-ix-04",
      "pool": "part",
      "topic": "Interactions: TCAs and MAOIs",
      "kind": "fact",
      "stem": "Paroxetine is added to desipramine. What happens to the desipramine level?",
      "options": [
       {
        "t": "It rises sharply"
       },
       {
        "t": "It falls by half"
       },
       {
        "t": "It does not change"
       },
       {
        "t": "It falls to zero"
       }
      ],
      "answer": 0,
      "why": "Desipramine depends heavily on CYP2D6. Check levels when an inhibitor is added.",
      "whyNot": [
       "",
       "",
       "",
       ""
      ],
      "from": [
       "desipramine"
      ]
     },
     {
      "id": "tm-ix-05",
      "pool": "part",
      "topic": "Interactions: TCAs and MAOIs",
      "kind": "fact",
      "stem": "What does carbamazepine do to exposure from the selegiline patch?",
      "options": [
       {
        "t": "Halves it"
       },
       {
        "t": "Doubles it"
       },
       {
        "t": "Leaves it unchanged"
       },
       {
        "t": "Removes it"
       }
      ],
      "answer": 1,
      "why": "The pair is contraindicated.",
      "whyNot": [
       "",
       "",
       "",
       ""
      ],
      "from": [
       "selegiline-td"
      ]
     },
     {
      "id": "tm-ix-06",
      "pool": "part",
      "topic": "Interactions: TCAs and MAOIs",
      "kind": "case",
      "stem": "A man on imipramine is given clonidine for blood pressure. What is the problem?",
      "options": [
       {
        "t": "Clonidine causes a rash"
       },
       {
        "t": "Imipramine is not absorbed"
       },
       {
        "t": "Clonidine may not work"
       },
       {
        "t": "Imipramine becomes an MAOI"
       }
      ],
      "answer": 2,
      "why": "Imipramine and clomipramine block the effect of clonidine.",
      "whyNot": [
       "",
       "",
       "",
       ""
      ],
      "from": [
       "imipramine",
       "clomipramine"
      ]
     },
     {
      "id": "tm-ix-07",
      "pool": "part",
      "topic": "Interactions: TCAs and MAOIs",
      "kind": "case",
      "stem": "A diabetic woman on insulin starts phenelzine. What should be expected?",
      "options": [
       {
        "t": "She will always need twice as much insulin"
       },
       {
        "t": "Insulin will stop being absorbed"
       },
       {
        "t": "No change is possible"
       },
       {
        "t": "She may need less insulin"
       }
      ],
      "answer": 3,
      "why": "MAOIs can lower blood sugar in people on diabetes drugs.",
      "whyNot": [
       "",
       "",
       "",
       ""
      ],
      "from": [
       "phenelzine"
      ]
     },
     {
      "id": "tm-ix-08",
      "pool": "part",
      "topic": "Interactions: TCAs and MAOIs",
      "kind": "fact",
      "stem": "Which food is most dangerous with phenelzine?",
      "options": [
       {
        "t": "Aged cheese"
       },
       {
        "t": "Cottage cheese"
       },
       {
        "t": "Fresh rice"
       },
       {
        "t": "Boiled egg"
       }
      ],
      "answer": 0,
      "why": "Aged and fermented foods are rich in tyramine. Cottage and cream cheese are allowed on its label.",
      "whyNot": [
       "",
       "",
       "",
       ""
      ],
      "from": [
       "phenelzine"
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
        "label": "Contraindicated in severe impairment",
        "drugs": {
         "isocarboxazid": "Otherwise watch for build-up",
         "lofepramine": "Caution in milder disease",
         "phenelzine": "Severe impairment or kidney disease"
        }
       },
       {
        "label": "Caution, no dose figure",
        "drugs": {
         "amoxapine": "Take kidney function into account, above all in older adults",
         "clomipramine": "Significant impairment",
         "desipramine": "Checking kidney function may help in older adults",
         "dothiepin": "Severe kidney disease: toxic levels can build up",
         "imipramine": "Significant impairment",
         "trimipramine": "Largely cleared by the kidney"
        }
       },
       {
        "label": "No dose change",
        "drugs": {
         "moclobemide": "",
         "selegiline-td": "Not studied in end-stage disease or dialysis"
        }
       },
       {
        "label": "No guidance in the label",
        "drugs": {
         "amitriptyline": "",
         "doxepin": "Not studied",
         "nortriptyline": "",
         "protriptyline": "",
         "tranylcypromine": ""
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
         "dothiepin": "Severe liver disease. Caution in milder impairment",
         "isocarboxazid": "Past liver disease or abnormal liver tests",
         "lofepramine": "Severe impairment. Caution in milder disease: it can raise liver enzymes itself",
         "phenelzine": "Past liver disease or abnormal liver tests"
        }
       },
       {
        "label": "Lower dose",
        "drugs": {
         "doxepin": "Silenor: start 3 mg. Capsules: not studied, levels may be higher",
         "moclobemide": "Severe: a half to a third of the daily dose"
        }
       },
       {
        "label": "Caution, no dose figure",
        "drugs": {
         "amitriptyline": "",
         "amoxapine": "Take liver function into account",
         "clomipramine": "Known liver disease: check enzymes periodically",
         "imipramine": "Significant impairment",
         "tranylcypromine": "Watch for liver injury. In cirrhosis, for excess drowsiness",
         "trimipramine": ""
        }
       },
       {
        "label": "No dose change",
        "drugs": {
         "selegiline-td": "Mild or moderate. Not studied in severe"
        }
       },
       {
        "label": "No dosing guidance",
        "drugs": {
         "desipramine": "Cleared by the liver",
         "nortriptyline": "Rare jaundice and enzyme rises. Isolated deaths from cholestasis",
         "protriptyline": ""
        }
       }
      ]
     },
     {
      "id": "older",
      "label": "Older adults",
      "shared": "Shared by most: **drops in blood pressure on standing**, and so falls. TCAs can also cause **confusion**. The rows are about dose.",
      "cats": [
       {
        "label": "Lower dose given in the entry",
        "drugs": {
         "amitriptyline": "For example 10 mg three times a day plus 20 mg at bedtime",
         "amoxapine": "Start 25 mg two or three times a day, max 300 mg. Tardive dyskinesia risk highest in older women",
         "desipramine": "25 to 100 mg, max 150 mg",
         "dothiepin": "Start 50 to 75 mg a day, or avoid. More heart toxicity and confusion",
         "doxepin": "Silenor: start 3 mg. Capsules: start lower",
         "imipramine": "Start 30 to 40 mg, generally not above 100 mg",
         "nortriptyline": "30 to 50 mg a day",
         "protriptyline": "Start 5 mg three times a day. Watch the heart above 20 mg",
         "selegiline-td": "6 mg/24 h from age 65",
         "trimipramine": "Start 50 mg, max 100 mg"
        }
       },
       {
        "label": "Lower dose, no figure",
        "drugs": {
         "clomipramine": "Higher risk of low sodium",
         "lofepramine": "Lower doses may be enough. Watch for constipation and ileus",
         "phenelzine": "Low end of the range",
         "tranylcypromine": "Raise gradually. More serious reactions"
        }
       },
       {
        "label": "No dose change",
        "drugs": {
         "moclobemide": ""
        }
       },
       {
        "label": "No dosing guidance",
        "drugs": {
         "isocarboxazid": "Watch blood pressure on standing"
        }
       }
      ]
     },
     {
      "id": "children",
      "label": "Under 18",
      "shared": "Those sold in the US carry the boxed warning on suicidal thoughts in young people. Dosulepin, lofepramine and moclobemide are not sold there and have none.",
      "cats": [
       {
        "label": "Has a labelled use",
        "drugs": {
         "clomipramine": "OCD from 10. Max 3 mg/kg or 200 mg a day, whichever is smaller",
         "imipramine": "Bedwetting from 6, tablets only. Not for depression"
        }
       },
       {
        "label": "Contraindicated",
        "drugs": {
         "moclobemide": "Children. Not recommended under 18",
         "selegiline-td": "Under 12: hypertensive crisis. Not shown to work at 12 to 17"
        }
       },
       {
        "label": "Adolescent dose given, but not for children",
        "drugs": {
         "amitriptyline": "Not recommended under 12",
         "desipramine": "Sudden deaths reported in children",
         "nortriptyline": "Not recommended under 18, although a dose is printed",
         "protriptyline": "5 mg three times a day to start",
         "trimipramine": "50 to 100 mg a day"
        }
       },
       {
        "label": "No labelled use",
        "drugs": {
         "amoxapine": "",
         "dothiepin": "Not recommended for children. Australia: not under 18",
         "doxepin": "",
         "isocarboxazid": "Not recommended under 16",
         "lofepramine": "Not recommended under 18",
         "phenelzine": "",
         "tranylcypromine": ""
        }
       }
      ]
     },
     {
      "id": "pregnancy",
      "label": "Pregnancy",
      "shared": "None has good human safety data. The rows show what each entry adds.",
      "cats": [
       {
        "label": "Problems reported in babies",
        "drugs": {
         "clomipramine": "Newborn withdrawal: jitteriness, tremor, seizures",
         "dothiepin": "Late pregnancy: newborn symptoms. Avoid unless there is a compelling reason",
         "doxepin": "Third trimester: poor newborn adaptation",
         "imipramine": "Birth defects reported, cause not established. Only if the need justifies the risk",
         "lofepramine": "Late pregnancy: newborn withdrawal, breathing depression, agitation. Only for compelling reasons",
         "tranylcypromine": "Limited reports of placental infarction and birth defects"
        }
       },
       {
        "label": "Only if benefit outweighs risk",
        "drugs": {
         "amitriptyline": "No harm in animals, but crosses the placenta",
         "amoxapine": "Harmful in animals",
         "isocarboxazid": "Only if clearly needed",
         "trimipramine": "Harmful in animals"
        }
       },
       {
        "label": "No or too few human data",
        "drugs": {
         "desipramine": "Safety not established",
         "moclobemide": "No fetal risk in animals",
         "nortriptyline": "Safety not established",
         "phenelzine": "Safety not established",
         "protriptyline": "Safety not established",
         "selegiline-td": "Slight defects in animals. Weigh the hypertensive crisis risk"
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
      "id": "tm-case-01",
      "pool": "part",
      "topic": "Profiles: TCAs and MAOIs",
      "kind": "case",
      "stem": "A 45-year-old bus driver cannot afford to be drowsy at work. Looking only at sedation, which of these four is rated lowest?",
      "options": [
       {
        "t": "Amitriptyline",
        "drug": "amitriptyline"
       },
       {
        "t": "Clomipramine",
        "drug": "clomipramine"
       },
       {
        "t": "Doxepin",
        "drug": "doxepin"
       },
       {
        "t": "Protriptyline",
        "drug": "protriptyline"
       }
      ],
      "answer": 3,
      "why": "**Protriptyline** is rated none or minimal for sedation.",
      "whyNot": [
       "Rated high.",
       "Rated high.",
       "Rated high.",
       ""
      ],
      "cmp": "sedation",
      "from": [
       "amitriptyline",
       "clomipramine",
       "doxepin",
       "protriptyline"
      ]
     },
     {
      "id": "tm-case-02",
      "pool": "part",
      "topic": "Profiles: TCAs and MAOIs",
      "kind": "case",
      "stem": "A 70-year-old man has an enlarged prostate and constipation. Looking only at anticholinergic effects, which of these four is rated highest?",
      "options": [
       {
        "t": "Desipramine",
        "drug": "desipramine"
       },
       {
        "t": "Moclobemide",
        "drug": "moclobemide"
       },
       {
        "t": "Imipramine",
        "drug": "imipramine"
       },
       {
        "t": "Selegiline (transdermal)",
        "drug": "selegiline-td"
       }
      ],
      "answer": 2,
      "why": "**Imipramine** is rated high for anticholinergic effects.",
      "whyNot": [
       "Rated low.",
       "Rated low.",
       "",
       "Rated low."
      ],
      "cmp": "ach",
      "from": [
       "desipramine",
       "moclobemide",
       "imipramine",
       "selegiline-td"
      ]
     },
     {
      "id": "tm-case-03",
      "pool": "part",
      "topic": "Profiles: TCAs and MAOIs",
      "kind": "case",
      "stem": "A 62-year-old woman already has a very dry mouth. Looking only at anticholinergic effects, which of these four is rated lowest?",
      "options": [
       {
        "t": "Amitriptyline",
        "drug": "amitriptyline"
       },
       {
        "t": "Desipramine",
        "drug": "desipramine"
       },
       {
        "t": "Doxepin",
        "drug": "doxepin"
       },
       {
        "t": "Trimipramine",
        "drug": "trimipramine"
       }
      ],
      "answer": 1,
      "why": "**Desipramine** is rated low for anticholinergic effects.",
      "whyNot": [
       "Rated high.",
       "",
       "Rated high.",
       "Rated high."
      ],
      "cmp": "ach",
      "from": [
       "amitriptyline",
       "desipramine",
       "doxepin",
       "trimipramine"
      ]
     },
     {
      "id": "tm-case-04",
      "pool": "part",
      "topic": "Profiles: TCAs and MAOIs",
      "kind": "case",
      "stem": "A 74-year-old woman has fallen twice after getting up from a chair. Looking only at blood pressure drops on standing, which of these four is rated lowest?",
      "options": [
       {
        "t": "Moclobemide",
        "drug": "moclobemide"
       },
       {
        "t": "Clomipramine",
        "drug": "clomipramine"
       },
       {
        "t": "Phenelzine",
        "drug": "phenelzine"
       },
       {
        "t": "Tranylcypromine",
        "drug": "tranylcypromine"
       }
      ],
      "answer": 0,
      "why": "**Moclobemide** is rated low for blood pressure drops on standing.",
      "whyNot": [
       "",
       "Rated high.",
       "Rated high.",
       "Rated high."
      ],
      "cmp": "ortho",
      "from": [
       "moclobemide",
       "clomipramine",
       "phenelzine",
       "tranylcypromine"
      ]
     },
     {
      "id": "tm-case-05",
      "pool": "part",
      "topic": "Profiles: TCAs and MAOIs",
      "kind": "case",
      "stem": "A 33-year-old woman gained 12 kg on her last antidepressant. Looking only at weight gain, which of these four is rated lowest?",
      "options": [
       {
        "t": "Amitriptyline",
        "drug": "amitriptyline"
       },
       {
        "t": "Clomipramine",
        "drug": "clomipramine"
       },
       {
        "t": "Phenelzine",
        "drug": "phenelzine"
       },
       {
        "t": "Tranylcypromine",
        "drug": "tranylcypromine"
       }
      ],
      "answer": 3,
      "why": "**Tranylcypromine** is rated low for weight gain.",
      "whyNot": [
       "Rated high.",
       "Rated high.",
       "Rated high.",
       ""
      ],
      "cmp": "weight",
      "from": [
       "amitriptyline",
       "clomipramine",
       "phenelzine",
       "tranylcypromine"
      ]
     },
     {
      "id": "tm-case-06",
      "pool": "part",
      "topic": "Profiles: TCAs and MAOIs",
      "kind": "case",
      "stem": "A 36-year-old man asks which option is most likely to affect his sex life. Looking only at sexual side effects, which of these four is rated highest?",
      "options": [
       {
        "t": "Isocarboxazid",
        "drug": "isocarboxazid"
       },
       {
        "t": "Moclobemide",
        "drug": "moclobemide"
       },
       {
        "t": "Phenelzine",
        "drug": "phenelzine"
       },
       {
        "t": "Tranylcypromine",
        "drug": "tranylcypromine"
       }
      ],
      "answer": 2,
      "why": "**Phenelzine** is rated high for sexual side effects.",
      "whyNot": [
       "Rated low.",
       "Rated none or minimal.",
       "",
       "Rated low."
      ],
      "cmp": "sexual",
      "from": [
       "isocarboxazid",
       "moclobemide",
       "phenelzine",
       "tranylcypromine"
      ]
     },
     {
      "id": "tm-case-07",
      "pool": "part",
      "topic": "Profiles: TCAs and MAOIs",
      "kind": "case",
      "stem": "A 50-year-old woman has a borderline QTc on her last ECG. Looking only at QTc and heart conduction, which of these four is rated lowest?",
      "options": [
       {
        "t": "Desipramine",
        "drug": "desipramine"
       },
       {
        "t": "Isocarboxazid",
        "drug": "isocarboxazid"
       },
       {
        "t": "Imipramine",
        "drug": "imipramine"
       },
       {
        "t": "Protriptyline",
        "drug": "protriptyline"
       }
      ],
      "answer": 1,
      "why": "**Isocarboxazid** is rated none or minimal for QTc and heart conduction. It has other heart limits: it is contraindicated in cardiovascular disease and hypertension.",
      "whyNot": [
       "Rated high.",
       "",
       "Rated high.",
       "Rated high."
      ],
      "cmp": "qtc",
      "from": [
       "desipramine",
       "isocarboxazid",
       "imipramine",
       "protriptyline"
      ]
     },
     {
      "id": "tm-case-08",
      "pool": "part",
      "topic": "Profiles: TCAs and MAOIs",
      "kind": "case",
      "stem": "A team is comparing how dangerous four antidepressants are when too much is taken. Looking only at danger in overdose, which of these four is rated lowest?",
      "options": [
       {
        "t": "Moclobemide",
        "drug": "moclobemide"
       },
       {
        "t": "Amitriptyline",
        "drug": "amitriptyline"
       },
       {
        "t": "Desipramine",
        "drug": "desipramine"
       },
       {
        "t": "Phenelzine",
        "drug": "phenelzine"
       }
      ],
      "answer": 0,
      "why": "**Moclobemide** is rated low for danger in overdose. Mixed overdoses with moclobemide can still be life-threatening.",
      "whyNot": [
       "",
       "Rated high.",
       "Rated high.",
       "Rated high."
      ],
      "cmp": "overdose",
      "from": [
       "moclobemide",
       "amitriptyline",
       "desipramine",
       "phenelzine"
      ]
     }
    ]
   },
   "mnemonics": {
    "status": "reviewed",
    "reviewed": "2026-12-26",
    "items": [
     {
      "id": "tm-mn-1",
      "kind": "app",
      "title": "TCA overdose: what the labels ask for",
      "phrase": "QRS",
      "letters": [
       [
        "Q",
        "QRS width: 0.10 seconds or more is a danger sign"
       ],
       [
        "R",
        "Rhythm: monitor the heart for at least 6 hours"
       ],
       [
        "S",
        "Sodium bicarbonate, to a pH of 7.45 to 7.55"
       ]
      ],
      "note": "A memory aid, not a protocol. With amoxapine a narrow QRS does not rule out a severe overdose.",
      "from": [
       "amitriptyline",
       "clomipramine",
       "trimipramine",
       "amoxapine"
      ]
     },
     {
      "id": "tm-mn-2",
      "kind": "app",
      "title": "The five TCAs rated high for sedation",
      "phrase": "All Cats Do Doze Together",
      "letters": [
       [
        "A",
        "Amitriptyline"
       ],
       [
        "C",
        "Clomipramine"
       ],
       [
        "D",
        "Dosulepin (dothiepin)"
       ],
       [
        "D",
        "Doxepin"
       ],
       [
        "T",
        "Trimipramine"
       ]
      ],
      "from": [
       "amitriptyline",
       "clomipramine",
       "dothiepin",
       "doxepin",
       "trimipramine"
      ]
     },
     {
      "id": "tm-mn-3",
      "kind": "app",
      "title": "The five MAOIs",
      "phrase": "Please Try It Sans Marmite",
      "letters": [
       [
        "P",
        "Phenelzine"
       ],
       [
        "T",
        "Tranylcypromine"
       ],
       [
        "I",
        "Isocarboxazid"
       ],
       [
        "S",
        "Selegiline patch"
       ],
       [
        "M",
        "Moclobemide"
       ]
      ],
      "note": "Marmite is a yeast extract, and yeast extract is on the tyramine list.",
      "from": [
       "isocarboxazid",
       "moclobemide",
       "phenelzine",
       "selegiline-td",
       "tranylcypromine"
      ]
     },
     {
      "id": "tm-mn-4",
      "kind": "app",
      "title": "Signs of a hypertensive crisis",
      "phrase": "Stinky Parmesan Hurts Very Suddenly",
      "letters": [
       [
        "S",
        "Stiff neck"
       ],
       [
        "P",
        "Palpitations"
       ],
       [
        "H",
        "Headache at the back of the head"
       ],
       [
        "V",
        "Vomiting"
       ],
       [
        "S",
        "Sweating"
       ]
      ],
      "from": [
       "isocarboxazid",
       "phenelzine",
       "tranylcypromine"
      ]
     },
     {
      "id": "tm-mn-5",
      "kind": "app",
      "title": "Amoxapine: what its dopamine block can cause",
      "phrase": "TEN",
      "letters": [
       [
        "T",
        "Tardive dyskinesia"
       ],
       [
        "E",
        "EPS"
       ],
       [
        "N",
        "NMS"
       ]
      ],
      "from": [
       "amoxapine"
      ]
     }
    ]
   }
  },
  "other-ad": {
   "status": "reviewed",
   "reviewed": "2026-12-27",
   "cls": "antidepressants",
   "groups": [
    "atypical",
    "rapid",
    "newad",
    "augment"
   ],
   "label": "Other antidepressants",
   "drillAlso": [
    "ssri",
    "snri",
    "tca",
    "maoi"
   ],
   "boxed": {
    "shared": "**No single box covers this group.** The commonest one, **suicidal thoughts and behaviour in young people**, is on 7 of the 14: bupropion, mirtazapine, trazodone, nefazodone, dextromethorphan–bupropion, gepirone and esketamine. Some without that box still list suicidal thoughts and behaviour on their pages, so watch mood with all antidepressant use.",
    "exceptions": [
     {
      "drugs": [
       "nefazodone"
      ],
      "text": "Also boxed for **life-threatening liver failure**."
     },
     {
      "drugs": [
       "esketamine"
      ],
      "text": "Also boxed for **sedation, dissociation and respiratory depression** after each dose, and for **abuse and misuse**. Given only through a **restricted programme (REMS)**."
     },
     {
      "drugs": [
       "zuranolone"
      ],
      "text": "Boxed for **impaired driving**: no driving or hazardous tasks for at least 12 hours after each dose."
     },
     {
      "drugs": [
       "liothyronine",
       "levothyroxine"
      ],
      "text": "Boxed: **not for obesity or weight loss**. Larger doses can cause serious or life-threatening toxicity."
     }
    ],
    "none": [
     "ketamine",
     "mianserin",
     "reboxetine",
     "tianeptine"
    ],
    "sources": [
     {
      "label": "Wellbutrin XL FDA label, revised 11/2025",
      "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2025/021515s049lbl.pdf"
     },
     {
      "label": "Auvelity prescribing information (FDA, revised 4/2026)",
      "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/215430s009s018lbl.pdf"
     },
     {
      "label": "Spravato prescribing information (Janssen), revised 3/2026, via Drugs.com",
      "url": "https://www.drugs.com/pro/spravato.html"
     },
     {
      "label": "Exxua full prescribing information (revised 7/2025)",
      "url": "https://exxuahcp.com/pdf/exxua-full-prescribing-information.pdf"
     },
     {
      "label": "Ketalar prescribing information (revised 3/2026), FDA",
      "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/016812s057lbl.pdf"
     },
     {
      "label": "Synthroid label, DailyMed (revised 2/2024)",
      "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=1e11ad30-1041-4520-10b0-8f9d30d30fcc"
     },
     {
      "label": "Cytomel label, DailyMed (revised 4/2025)",
      "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=51452b31-ff68-4e0c-b982-c15502ebf1d3"
     },
     {
      "label": "Mianserin 30 mg tablets SmPC, emc (Viatris, revised September 2026)",
      "url": "https://www.medicines.org.uk/emc/product/2741/smpc"
     },
     {
      "label": "Remeron / RemeronSolTab FDA label, effective 6 August 2025 (version 8), via FDALabel",
      "url": "https://nctr-crs.fda.gov/fdalabel/services/spl/set-ids/98ad1917-a094-44f5-a28f-a64a8cfcd887/spl-doc"
     },
     {
      "label": "Nefazodone (Teva) prescribing information, DailyMed copy (revised 7/2025)",
      "url": "https://fda.report/DailyMed/51ff7db5-aaf9-4c3c-86e6-958ebf16b60f"
     },
     {
      "label": "Edronax 4 mg tablets SmPC, emc (Pfizer, April 2025)",
      "url": "https://www.medicines.org.uk/emc/product/1578/smpc"
     },
     {
      "label": "Stablon 12.5 mg product information, French public medicines database (text updated July 2019)",
      "url": "https://base-donnees-publique.medicaments.gouv.fr/medicament/65411280/extrait"
     },
     {
      "label": "Trazodone hydrochloride tablets (Zydus source label), DailyMed, repackager A-S Medication, revised 7/2026",
      "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=007f38e0-653b-43e4-a1c1-b59997b2762a"
     },
     {
      "label": "Zurzuvae FDA label (FDALabel, effective 6/2026)",
      "url": "https://nctr-crs.fda.gov/fdalabel/services/spl/set-ids/f18e53b0-d0bb-422d-8de7-ab64b7292b29/spl-doc?hl"
     }
    ]
   },
   "mustKnow": [
    {
     "id": "oa-mk-01",
     "title": "Who carries which box",
     "text": "Seven carry the {{suicidality}} box. Others are different: nefazodone adds {{liver failure}}, zuranolone is boxed for {{impaired driving}}, and the thyroid hormones are boxed against use for {{weight loss}}. Ketamine, mianserin, reboxetine and tianeptine have {{no boxed warning}}.",
     "drugs": [
      "bupropion",
      "dextromethorphan-bupropion",
      "esketamine",
      "gepirone",
      "ketamine",
      "levothyroxine",
      "liothyronine",
      "mianserin",
      "mirtazapine",
      "nefazodone",
      "reboxetine",
      "tianeptine",
      "trazodone",
      "zuranolone"
     ],
     "sources": [
      {
       "label": "Wellbutrin XL FDA label, revised 11/2025",
       "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2025/021515s049lbl.pdf"
      },
      {
       "label": "Auvelity prescribing information (FDA, revised 4/2026)",
       "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/215430s009s018lbl.pdf"
      },
      {
       "label": "Spravato prescribing information (Janssen), revised 3/2026, via Drugs.com",
       "url": "https://www.drugs.com/pro/spravato.html"
      },
      {
       "label": "Exxua full prescribing information (revised 7/2025)",
       "url": "https://exxuahcp.com/pdf/exxua-full-prescribing-information.pdf"
      },
      {
       "label": "Ketalar prescribing information (revised 3/2026), FDA",
       "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/016812s057lbl.pdf"
      },
      {
       "label": "Synthroid label, DailyMed (revised 2/2024)",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=1e11ad30-1041-4520-10b0-8f9d30d30fcc"
      },
      {
       "label": "Cytomel label, DailyMed (revised 4/2025)",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=51452b31-ff68-4e0c-b982-c15502ebf1d3"
      },
      {
       "label": "Mianserin 30 mg tablets SmPC, emc (Viatris, revised September 2026)",
       "url": "https://www.medicines.org.uk/emc/product/2741/smpc"
      },
      {
       "label": "Remeron / RemeronSolTab FDA label, effective 6 August 2025 (version 8), via FDALabel",
       "url": "https://nctr-crs.fda.gov/fdalabel/services/spl/set-ids/98ad1917-a094-44f5-a28f-a64a8cfcd887/spl-doc"
      },
      {
       "label": "Nefazodone (Teva) prescribing information, DailyMed copy (revised 7/2025)",
       "url": "https://fda.report/DailyMed/51ff7db5-aaf9-4c3c-86e6-958ebf16b60f"
      },
      {
       "label": "Edronax 4 mg tablets SmPC, emc (Pfizer, April 2025)",
       "url": "https://www.medicines.org.uk/emc/product/1578/smpc"
      },
      {
       "label": "Stablon 12.5 mg product information, French public medicines database (text updated July 2019)",
       "url": "https://base-donnees-publique.medicaments.gouv.fr/medicament/65411280/extrait"
      },
      {
       "label": "Trazodone hydrochloride tablets (Zydus source label), DailyMed, repackager A-S Medication, revised 7/2026",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=007f38e0-653b-43e4-a1c1-b59997b2762a"
      },
      {
       "label": "Zurzuvae FDA label (FDALabel, effective 6/2026)",
       "url": "https://nctr-crs.fda.gov/fdalabel/services/spl/set-ids/f18e53b0-d0bb-422d-8de7-ab64b7292b29/spl-doc?hl"
      }
     ]
    },
    {
     "id": "oa-mk-02",
     "title": "Bupropion and seizures",
     "text": "Seizure risk with bupropion is related to {{dose}}. US ceilings: SR {{400 mg}} a day, no more than 200 mg in one dose. XL {{300 mg}} once daily. It is contraindicated with a seizure disorder, or current or past {{bulimia or anorexia}}. Also with abrupt stopping of alcohol, {{benzodiazepines}}, barbiturates or antiepileptics, and within {{14 days}} of an MAOI. The combination with dextromethorphan carries these contraindications too.",
     "drugs": [
      "bupropion",
      "dextromethorphan-bupropion"
     ],
     "sources": [
      {
       "label": "Wellbutrin XL FDA label, revised 11/2025",
       "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2025/021515s049lbl.pdf"
      },
      {
       "label": "Auvelity prescribing information (FDA, revised 4/2026)",
       "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/215430s009s018lbl.pdf"
      }
     ]
    },
    {
     "id": "oa-mk-03",
     "title": "Bupropion blocks CYP2D6",
     "text": "Bupropion strongly inhibits {{CYP2D6}}: desipramine exposure rises about {{5 times}}. In the combination tablet this raises {{dextromethorphan}} levels. With a strong CYP2D6 inhibitor or in a poor metaboliser, the combination is taken only {{once a day}}.",
     "drugs": [
      "bupropion",
      "dextromethorphan-bupropion"
     ],
     "sources": [
      {
       "label": "Wellbutrin XL FDA label, revised 11/2025",
       "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2025/021515s049lbl.pdf"
      },
      {
       "label": "Auvelity prescribing information (FDA, revised 4/2026)",
       "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/215430s009s018lbl.pdf"
      }
     ]
    },
    {
     "id": "oa-mk-04",
     "title": "Mirtazapine and mianserin",
     "text": "Both are rated high for sedation. Mirtazapine also increases {{appetite and weight}} and has little sexual dysfunction. Rare {{agranulocytosis}} occurs with it. Mianserin, not sold in the US, can suppress the {{bone marrow}}: the UK asks for a blood count every {{4 weeks}} for the first 3 months.",
     "drugs": [
      "mirtazapine",
      "mianserin"
     ],
     "sources": [
      {
       "label": "Remeron / RemeronSolTab FDA label, effective 6 August 2025 (version 8), via FDALabel",
       "url": "https://nctr-crs.fda.gov/fdalabel/services/spl/set-ids/98ad1917-a094-44f5-a28f-a64a8cfcd887/spl-doc"
      },
      {
       "label": "Mianserin 30 mg tablets SmPC, emc (Viatris, revised September 2026)",
       "url": "https://www.medicines.org.uk/emc/product/2741/smpc"
      }
     ]
    },
    {
     "id": "oa-mk-05",
     "title": "Trazodone",
     "text": "Trazodone causes {{priapism}}: a man with an erection over {{4 hours}} should stop it and seek care. It is rated high for {{sedation}} and for blood pressure drops on standing, and can prolong {{QT}}. Its US label covers major depression only. A US sleep guideline gives a weak recommendation {{against}} it for insomnia.",
     "drugs": [
      "trazodone"
     ],
     "sources": [
      {
       "label": "Trazodone hydrochloride tablets (Zydus source label), DailyMed, repackager A-S Medication, revised 7/2026",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=007f38e0-653b-43e4-a1c1-b59997b2762a"
      }
     ]
    },
    {
     "id": "oa-mk-06",
     "title": "Nefazodone",
     "text": "The liver box: about 1 death or transplant per {{250,000 to 300,000}} patient-years. Do not start with active liver disease or raised baseline transaminases. Stop if AST or ALT reaches {{3 times}} the upper limit, and do not restart. It inhibits {{CYP3A4}}, so simvastatin levels rise about {{20 times}}.",
     "drugs": [
      "nefazodone"
     ],
     "sources": [
      {
       "label": "Nefazodone (Teva) prescribing information, DailyMed copy (revised 7/2025)",
       "url": "https://fda.report/DailyMed/51ff7db5-aaf9-4c3c-86e6-958ebf16b60f"
      }
     ]
    },
    {
     "id": "oa-mk-07",
     "title": "Reboxetine and tianeptine",
     "text": "{{Reboxetine}} is a selective noradrenaline reuptake inhibitor whose efficacy is disputed. {{Tianeptine}} also acts on {{mu-opioid}} receptors, so high doses cause opioid-like dependence. The French maximum is {{37.5 mg}} a day, lower in some patients. The FDA warns against any tianeptine product sold in shops or online.",
     "drugs": [
      "reboxetine",
      "tianeptine"
     ],
     "sources": [
      {
       "label": "Edronax 4 mg tablets SmPC, emc (Pfizer, April 2025)",
       "url": "https://www.medicines.org.uk/emc/product/1578/smpc"
      },
      {
       "label": "Stablon 12.5 mg product information, French public medicines database (text updated July 2019)",
       "url": "https://base-donnees-publique.medicaments.gouv.fr/medicament/65411280/extrait"
      }
     ]
    },
    {
     "id": "oa-mk-08",
     "title": "Ketamine and esketamine",
     "text": "Ketamine is approved for {{anaesthesia}} only, so its use in depression is {{off-label}}. Esketamine nasal spray is approved in adults for treatment-resistant depression and, with an oral antidepressant, for depression with acute suicidal thoughts. After each esketamine dose, watch for at least {{2 hours}}, and no driving until the {{next day}} after restful sleep. Esketamine is {{contraindicated}} with aneurysmal vascular disease, arteriovenous malformation or past intracerebral haemorrhage. Ketamine is contraindicated if a significant rise in blood pressure would be a serious hazard.",
     "drugs": [
      "ketamine",
      "esketamine"
     ],
     "sources": [
      {
       "label": "Ketalar prescribing information (revised 3/2026), FDA",
       "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/016812s057lbl.pdf"
      },
      {
       "label": "Spravato prescribing information (Janssen), revised 3/2026, via Drugs.com",
       "url": "https://www.drugs.com/pro/spravato.html"
      }
     ]
    },
    {
     "id": "oa-mk-09",
     "title": "Gepirone and zuranolone",
     "text": "Gepirone needs an {{ECG}}: do not start if QTc is above {{450 msec}}. Zuranolone is a {{14-day}} course for {{postpartum}} depression, taken in the evening with fatty food. No driving for at least {{12 hours}} after each dose.",
     "drugs": [
      "gepirone",
      "zuranolone"
     ],
     "sources": [
      {
       "label": "Exxua full prescribing information (revised 7/2025)",
       "url": "https://exxuahcp.com/pdf/exxua-full-prescribing-information.pdf"
      },
      {
       "label": "Zurzuvae FDA label (FDALabel, effective 6/2026)",
       "url": "https://nctr-crs.fda.gov/fdalabel/services/spl/set-ids/f18e53b0-d0bb-422d-8de7-ab64b7292b29/spl-doc?hl"
      }
     ]
    },
    {
     "id": "oa-mk-10",
     "title": "Thyroid hormones as add-ons",
     "text": "For augmenting an antidepressant, CANMAT keeps {{liothyronine (T3)}} second-line, off-label. Levothyroxine is not a standard augmenter in major depression: its main psychiatric use is treating {{hypothyroidism}}, including that caused by {{lithium}}. Both are contraindicated with uncorrected {{adrenal insufficiency}}.",
     "drugs": [
      "liothyronine",
      "levothyroxine"
     ],
     "sources": [
      {
       "label": "Cytomel label, DailyMed (revised 4/2025)",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=51452b31-ff68-4e0c-b982-c15502ebf1d3"
      },
      {
       "label": "Synthroid label, DailyMed (revised 2/2024)",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=1e11ad30-1041-4520-10b0-8f9d30d30fcc"
      }
     ]
    }
   ],
   "tags": [
    {
     "label": "Contains bupropion",
     "drugs": [
      "bupropion",
      "dextromethorphan-bupropion"
     ]
    },
    {
     "label": "Also used to stop smoking",
     "drugs": [
      "bupropion"
     ]
    },
    {
     "label": "Not sold or approved in the US",
     "drugs": [
      "mianserin",
      "reboxetine",
      "tianeptine"
     ]
    },
    {
     "label": "Depression use is off-label",
     "drugs": [
      "ketamine"
     ]
    },
    {
     "label": "Restricted programme (REMS)",
     "drugs": [
      "esketamine"
     ]
    },
    {
     "label": "For postpartum depression",
     "drugs": [
      "zuranolone"
     ]
    },
    {
     "label": "Augmentation is off-label",
     "drugs": [
      "liothyronine"
     ]
    }
   ],
   "familyRule": "These drugs share **no single mechanism** and no single warning. Learn each by what sets it apart: its boxed warning, if any, its main danger and its interactions.",
   "receptors": [
    {
     "target": "Histamine H1 receptors",
     "effect": "Sleepiness and more appetite",
     "dim": "sedation",
     "note": "Mirtazapine, trazodone and mianserin block it. Other drugs here are sedating by other routes.",
     "sources": [
      {
       "label": "Table: antipsychotic side effects and their receptors (2024)",
       "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11194005/table/t0003"
      },
      {
       "label": "Remeron / RemeronSolTab FDA label, effective 6 August 2025 (version 8), via FDALabel",
       "url": "https://nctr-crs.fda.gov/fdalabel/services/spl/set-ids/98ad1917-a094-44f5-a28f-a64a8cfcd887/spl-doc"
      },
      {
       "label": "Trazodone hydrochloride tablets (Zydus source label), DailyMed, repackager A-S Medication, revised 7/2026",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=007f38e0-653b-43e4-a1c1-b59997b2762a"
      },
      {
       "label": "Mianserin 30 mg tablets SmPC, emc (Viatris, revised September 2026)",
       "url": "https://www.medicines.org.uk/emc/product/2741/smpc"
      }
     ]
    },
    {
     "target": "Alpha-1 receptors",
     "effect": "Blood pressure drop on standing and priapism",
     "dim": "ortho",
     "note": "Trazodone most. Nefazodone can lower standing blood pressure and rarely causes priapism.",
     "sources": [
      {
       "label": "StatPearls: Trazodone",
       "url": "https://www.ncbi.nlm.nih.gov/books/NBK470560/"
      },
      {
       "label": "Table: antidepressant classes, actions and side effects (2023)",
       "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC9953611/table/biomedicines-11-00550-t001"
      },
      {
       "label": "Trazodone hydrochloride tablets (Zydus source label), DailyMed, repackager A-S Medication, revised 7/2026",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=007f38e0-653b-43e4-a1c1-b59997b2762a"
      },
      {
       "label": "Nefazodone (Teva) prescribing information, DailyMed copy (revised 7/2025)",
       "url": "https://fda.report/DailyMed/51ff7db5-aaf9-4c3c-86e6-958ebf16b60f"
      }
     ]
    },
    {
     "target": "Alpha-2 receptors",
     "effect": "More noradrenaline and serotonin released",
     "dim": null,
     "note": "Mirtazapine. Mianserin also blocks presynaptic alpha-adrenoceptors and raises noradrenaline turnover.",
     "sources": [
      {
       "label": "Neuroscience, 2nd ed.: The biogenic amines (NCBI Bookshelf)",
       "url": "https://ncbi.nlm.nih.gov/books/NBK11035"
      },
      {
       "label": "Remeron / RemeronSolTab FDA label, effective 6 August 2025 (version 8), via FDALabel",
       "url": "https://nctr-crs.fda.gov/fdalabel/services/spl/set-ids/98ad1917-a094-44f5-a28f-a64a8cfcd887/spl-doc"
      },
      {
       "label": "Mianserin 30 mg tablets SmPC, emc (Viatris, revised September 2026)",
       "url": "https://www.medicines.org.uk/emc/product/2741/smpc"
      }
     ]
    },
    {
     "target": "NMDA glutamate receptor",
     "effect": "Rapid antidepressant action with dissociation",
     "dim": null,
     "note": "Ketamine and esketamine. Dextromethorphan also blocks it, but how the combination tablet works is unclear.",
     "sources": [
      {
       "label": "StatPearls: glutamate",
       "url": "https://ncbi.nlm.nih.gov/books/NBK537267"
      },
      {
       "label": "Ketalar prescribing information (revised 3/2026), FDA",
       "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/016812s057lbl.pdf"
      },
      {
       "label": "Spravato prescribing information (Janssen), revised 3/2026, via Drugs.com",
       "url": "https://www.drugs.com/pro/spravato.html"
      },
      {
       "label": "Auvelity prescribing information (FDA, revised 4/2026)",
       "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/215430s009s018lbl.pdf"
      }
     ]
    },
    {
     "target": "Norepinephrine transporter (NET)",
     "effect": "Changes in pulse and blood pressure",
     "dim": null,
     "note": "Reboxetine is selective for it. Bupropion blocks it weakly in the combination tablet.",
     "sources": [
      {
       "label": "Table: antidepressant classes, actions and side effects (2023)",
       "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC9953611/table/biomedicines-11-00550-t001"
      },
      {
       "label": "Edronax 4 mg tablets SmPC, emc (Pfizer, April 2025)",
       "url": "https://www.medicines.org.uk/emc/product/1578/smpc"
      },
      {
       "label": "Auvelity prescribing information (FDA, revised 4/2026)",
       "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/215430s009s018lbl.pdf"
      }
     ]
    },
    {
     "target": "CYP2D6",
     "effect": "Higher levels of desipramine and dextromethorphan",
     "dim": null,
     "note": "Bupropion blocks this enzyme strongly.",
     "sources": [
      {
       "label": "Wellbutrin XL FDA label, revised 11/2025",
       "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2025/021515s049lbl.pdf"
      },
      {
       "label": "Auvelity prescribing information (FDA, revised 4/2026)",
       "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/215430s009s018lbl.pdf"
      }
     ]
    },
    {
     "target": "CYP3A4",
     "effect": "Higher levels of simvastatin and triazolam",
     "dim": null,
     "note": "Nefazodone blocks this enzyme.",
     "sources": [
      {
       "label": "Nefazodone (Teva) prescribing information, DailyMed copy (revised 7/2025)",
       "url": "https://fda.report/DailyMed/51ff7db5-aaf9-4c3c-86e6-958ebf16b60f"
      }
     ]
    }
   ],
   "questions": [
    {
     "id": "oa-q-01",
     "pool": "pre",
     "topic": "Boxed warnings: Other antidepressants",
     "kind": "fact",
     "stem": "Which of these is boxed for life-threatening liver failure?",
     "options": [
      {
       "t": "Mirtazapine",
       "drug": "mirtazapine"
      },
      {
       "t": "Nefazodone",
       "drug": "nefazodone"
      },
      {
       "t": "Trazodone",
       "drug": "trazodone"
      },
      {
       "t": "Reboxetine",
       "drug": "reboxetine"
      }
     ],
     "answer": 1,
     "why": "Nefazodone is boxed for liver failure and for suicidality.",
     "whyNot": [
      "Boxed for suicidality only.",
      "",
      "Boxed for suicidality only.",
      "No boxed warning."
     ],
     "from": [
      "nefazodone",
      "mirtazapine",
      "trazodone",
      "reboxetine"
     ],
     "mk": "oa-mk-01"
    },
    {
     "id": "oa-q-02",
     "pool": "pre",
     "topic": "Contraindications: Other antidepressants",
     "kind": "fact",
     "stem": "Which history rules out bupropion?",
     "options": [
      {
       "t": "Past migraine"
      },
      {
       "t": "Past asthma"
      },
      {
       "t": "Past bulimia"
      },
      {
       "t": "Past shingles"
      }
     ],
     "answer": 2,
     "why": "Current or past bulimia or anorexia nervosa is a contraindication.",
     "whyNot": [
      "Not a listed contraindication.",
      "Not a listed contraindication.",
      "",
      "Not a listed contraindication."
     ],
     "from": [
      "bupropion"
     ],
     "mk": "oa-mk-02"
    },
    {
     "id": "oa-q-03",
     "pool": "pre",
     "topic": "CYP interactions: Other antidepressants",
     "kind": "fact",
     "stem": "Which of these four is rated highest for CYP interactions?",
     "options": [
      {
       "t": "Tianeptine",
       "drug": "tianeptine"
      },
      {
       "t": "Esketamine",
       "drug": "esketamine"
      },
      {
       "t": "Mianserin",
       "drug": "mianserin"
      },
      {
       "t": "Bupropion",
       "drug": "bupropion"
      }
     ],
     "answer": 3,
     "why": "Bupropion and its main metabolite strongly inhibit CYP2D6.",
     "whyNot": [
      "Rated low.",
      "Rated low.",
      "Rated low.",
      ""
     ],
     "from": [
      "bupropion",
      "tianeptine",
      "esketamine",
      "mianserin"
     ],
     "mk": "oa-mk-03",
     "cmp": "interact"
    },
    {
     "id": "oa-q-04",
     "pool": "pre",
     "topic": "Priapism: Other antidepressants",
     "kind": "case",
     "stem": "A man on trazodone has had an erection for 5 hours. What should he do?",
     "options": [
      {
       "t": "Stop it and seek care"
      },
      {
       "t": "Take the next dose early"
      },
      {
       "t": "Wait until the next visit"
      },
      {
       "t": "Halve the dose and wait"
      }
     ],
     "answer": 0,
     "why": "An erection over 4 hours means stopping the drug and seeking care.",
     "whyNot": [
      "",
      "This adds more of the cause.",
      "Over 4 hours needs care now.",
      "Waiting is not safe."
     ],
     "from": [
      "trazodone"
     ],
     "mk": "oa-mk-05"
    },
    {
     "id": "oa-q-05",
     "pool": "pre",
     "topic": "Esketamine: Other antidepressants",
     "kind": "fact",
     "stem": "Which of these is given only through a restricted safety programme?",
     "options": [
      {
       "t": "Zuranolone",
       "drug": "zuranolone"
      },
      {
       "t": "Esketamine",
       "drug": "esketamine"
      },
      {
       "t": "Gepirone ER",
       "drug": "gepirone"
      },
      {
       "t": "Mirtazapine",
       "drug": "mirtazapine"
      }
     ],
     "answer": 1,
     "why": "Spravato is available only through its REMS programme.",
     "whyNot": [
      "Boxed for driving, with no programme listed.",
      "",
      "Needs ECG checks, with no programme listed.",
      "No programme listed."
     ],
     "from": [
      "esketamine",
      "zuranolone",
      "gepirone",
      "mirtazapine"
     ],
     "mk": "oa-mk-08"
    },
    {
     "id": "oa-q-06",
     "pool": "post",
     "topic": "Boxed warnings: Other antidepressants",
     "kind": "fact",
     "stem": "Zuranolone carries a boxed warning. What is it about?",
     "options": [
      {
       "t": "Liver failure"
      },
      {
       "t": "Weight loss misuse"
      },
      {
       "t": "Impaired driving"
      },
      {
       "t": "Respiratory depression"
      }
     ],
     "answer": 2,
     "why": "No driving or hazardous tasks for at least 12 hours after each dose.",
     "whyNot": [
      "This is in the nefazodone box.",
      "This is in the thyroid hormone box.",
      "",
      "This is in the esketamine box."
     ],
     "from": [
      "zuranolone",
      "nefazodone",
      "liothyronine",
      "esketamine"
     ],
     "mk": "oa-mk-01"
    },
    {
     "id": "oa-q-07",
     "pool": "post",
     "topic": "Seizures: Other antidepressants",
     "kind": "case",
     "stem": "A woman drinks heavily and has just stopped suddenly. Which drug is contraindicated for her now?",
     "options": [
      {
       "t": "Mirtazapine",
       "drug": "mirtazapine"
      },
      {
       "t": "Trazodone",
       "drug": "trazodone"
      },
      {
       "t": "Gepirone ER",
       "drug": "gepirone"
      },
      {
       "t": "Bupropion",
       "drug": "bupropion"
      }
     ],
     "answer": 3,
     "why": "Abrupt stopping of alcohol, benzodiazepines, barbiturates or antiepileptics rules bupropion out.",
     "whyNot": [
      "Its entry lists no such contraindication.",
      "Its entry lists no such contraindication.",
      "Its entry lists no such contraindication.",
      ""
     ],
     "from": [
      "bupropion",
      "mirtazapine",
      "trazodone",
      "gepirone"
     ],
     "mk": "oa-mk-02"
    },
    {
     "id": "oa-q-08",
     "pool": "post",
     "topic": "CYP interactions: Other antidepressants",
     "kind": "case",
     "stem": "Bupropion is added for a man on desipramine. What happens to the desipramine exposure?",
     "options": [
      {
       "t": "It rises about 5-fold"
      },
      {
       "t": "It falls about 5-fold"
      },
      {
       "t": "It stays the same"
      },
      {
       "t": "It rises about 5 per cent"
      }
     ],
     "answer": 0,
     "why": "Bupropion and its main metabolite strongly inhibit CYP2D6.",
     "whyNot": [
      "",
      "Bupropion blocks the enzyme, so levels rise.",
      "Bupropion is a strong inhibitor.",
      "Far too small."
     ],
     "from": [
      "bupropion"
     ],
     "mk": "oa-mk-03"
    },
    {
     "id": "oa-q-09",
     "pool": "post",
     "topic": "Blood counts: Other antidepressants",
     "kind": "fact",
     "stem": "Which drug has a UK schedule of blood counts every 4 weeks for the first 3 months?",
     "options": [
      {
       "t": "Mirtazapine",
       "drug": "mirtazapine"
      },
      {
       "t": "Mianserin",
       "drug": "mianserin"
      },
      {
       "t": "Trazodone",
       "drug": "trazodone"
      },
      {
       "t": "Bupropion",
       "drug": "bupropion"
      }
     ],
     "answer": 1,
     "why": "Mianserin can suppress the bone marrow.",
     "whyNot": [
      "A white cell count is checked when there are signs of infection.",
      "",
      "No blood count schedule is listed.",
      "No blood count schedule is listed."
     ],
     "from": [
      "mianserin",
      "mirtazapine",
      "trazodone",
      "bupropion"
     ],
     "mk": "oa-mk-04"
    },
    {
     "id": "oa-q-10",
     "pool": "post",
     "topic": "Orthostasis: Other antidepressants",
     "kind": "case",
     "stem": "A woman faints on standing. Which of these antidepressants is rated high for this effect?",
     "options": [
      {
       "t": "Mirtazapine",
       "drug": "mirtazapine"
      },
      {
       "t": "Nefazodone",
       "drug": "nefazodone"
      },
      {
       "t": "Trazodone",
       "drug": "trazodone"
      },
      {
       "t": "Bupropion",
       "drug": "bupropion"
      }
     ],
     "answer": 2,
     "why": "Trazodone blocks alpha-1 receptors.",
     "whyNot": [
      "Rated low.",
      "Rated low.",
      "",
      "Rated none or minimal."
     ],
     "from": [
      "trazodone",
      "mirtazapine",
      "nefazodone",
      "bupropion"
     ],
     "mk": "oa-mk-05",
     "cmp": "ortho"
    },
    {
     "id": "oa-q-11",
     "pool": "post",
     "topic": "Liver: Other antidepressants",
     "kind": "fact",
     "stem": "On nefazodone, at what AST or ALT level is the drug stopped?",
     "options": [
      {
       "t": "Any rise above normal"
      },
      {
       "t": "10 times the upper limit"
      },
      {
       "t": "20 times the upper limit"
      },
      {
       "t": "3 times the upper limit"
      }
     ],
     "answer": 3,
     "why": "It is not restarted after that.",
     "whyNot": [
      "The stopping line is 3 times.",
      "Far too late.",
      "Far too late.",
      ""
     ],
     "from": [
      "nefazodone"
     ],
     "mk": "oa-mk-06"
    },
    {
     "id": "oa-q-12",
     "pool": "post",
     "topic": "Tianeptine: Other antidepressants",
     "kind": "case",
     "stem": "A man has opioid-like withdrawal after using a shop-bought \"mood\" product. Which drug should be asked about?",
     "options": [
      {
       "t": "Tianeptine",
       "drug": "tianeptine"
      },
      {
       "t": "Reboxetine",
       "drug": "reboxetine"
      },
      {
       "t": "Mianserin",
       "drug": "mianserin"
      },
      {
       "t": "Gepirone ER",
       "drug": "gepirone"
      }
     ],
     "answer": 0,
     "why": "Tianeptine is a mu-opioid agonist. The FDA warns against shop and online products.",
     "whyNot": [
      "",
      "It blocks noradrenaline reuptake, with no opioid action listed.",
      "No opioid action is listed.",
      "It acts on a serotonin receptor."
     ],
     "from": [
      "tianeptine",
      "reboxetine",
      "mianserin",
      "gepirone"
     ],
     "mk": "oa-mk-07"
    },
    {
     "id": "oa-q-13",
     "pool": "post",
     "topic": "Ketamine: Other antidepressants",
     "kind": "fact",
     "stem": "Which statement about ketamine for depression is correct?",
     "options": [
      {
       "t": "It is FDA approved"
      },
      {
       "t": "It is an off-label use"
      },
      {
       "t": "It uses induction doses"
      },
      {
       "t": "It is a nasal spray REMS"
      }
     ],
     "answer": 1,
     "why": "The usual off-label dose is 0.5 mg/kg IV over 40 minutes.",
     "whyNot": [
      "Ketamine is approved for anaesthesia only.",
      "",
      "Anaesthetic doses must never be used for depression.",
      "This describes esketamine."
     ],
     "from": [
      "ketamine",
      "esketamine"
     ],
     "mk": "oa-mk-08"
    },
    {
     "id": "oa-q-14",
     "pool": "post",
     "topic": "QT: Other antidepressants",
     "kind": "case",
     "stem": "A man has a QTc of 470 msec before treatment. Which drug must not be started?",
     "options": [
      {
       "t": "Bupropion",
       "drug": "bupropion"
      },
      {
       "t": "Zuranolone",
       "drug": "zuranolone"
      },
      {
       "t": "Gepirone ER",
       "drug": "gepirone"
      },
      {
       "t": "Liothyronine (T3)",
       "drug": "liothyronine"
      }
     ],
     "answer": 2,
     "why": "Gepirone is not started if QTc is above 450 msec.",
     "whyNot": [
      "Its entry asks for no ECG.",
      "No QT limit is listed.",
      "",
      "No QTc start limit is listed."
     ],
     "from": [
      "gepirone",
      "bupropion",
      "zuranolone",
      "liothyronine"
     ],
     "mk": "oa-mk-09"
    },
    {
     "id": "oa-q-15",
     "pool": "post",
     "topic": "Augmentation: Other antidepressants",
     "kind": "fact",
     "stem": "Which thyroid hormone does CANMAT keep second-line for augmenting an antidepressant?",
     "options": [
      {
       "t": "Levothyroxine (T4)"
      },
      {
       "t": "Both equally"
      },
      {
       "t": "Neither one"
      },
      {
       "t": "Liothyronine (T3)",
       "drug": "liothyronine"
      }
     ],
     "answer": 3,
     "why": "This use is off-label, and the trials are old and small.",
     "whyNot": [
      "CANMAT names T3, not T4.",
      "Only T3 is named.",
      "T3 is second-line.",
      ""
     ],
     "from": [
      "liothyronine",
      "levothyroxine"
     ],
     "mk": "oa-mk-10"
    },
    {
     "id": "oa-q-16",
     "pool": "retest",
     "topic": "Boxed warnings: Other antidepressants",
     "kind": "fact",
     "stem": "Which of these has no boxed warning listed?",
     "options": [
      {
       "t": "Ketamine",
       "drug": "ketamine"
      },
      {
       "t": "Esketamine",
       "drug": "esketamine"
      },
      {
       "t": "Zuranolone",
       "drug": "zuranolone"
      },
      {
       "t": "Nefazodone",
       "drug": "nefazodone"
      }
     ],
     "answer": 0,
     "why": "Ketamine has no boxed warning, though it has serious risks.",
     "whyNot": [
      "",
      "Boxed for sedation, misuse and suicidality.",
      "Boxed for impaired driving.",
      "Boxed for liver failure and suicidality."
     ],
     "from": [
      "ketamine",
      "esketamine",
      "zuranolone",
      "nefazodone"
     ],
     "mk": "oa-mk-01"
    },
    {
     "id": "oa-q-17",
     "pool": "retest",
     "topic": "Seizures: Other antidepressants",
     "kind": "fact",
     "stem": "What is the labelled single-dose ceiling for bupropion SR?",
     "options": [
      {
       "t": "100 mg"
      },
      {
       "t": "200 mg"
      },
      {
       "t": "300 mg"
      },
      {
       "t": "450 mg"
      }
     ],
     "answer": 1,
     "why": "SR goes up to 400 mg a day, never more than 200 mg in one dose, because seizure risk rises with dose.",
     "whyNot": [
      "Below the ceiling.",
      "",
      "Above the ceiling.",
      "Above the ceiling."
     ],
     "from": [
      "bupropion"
     ],
     "mk": "oa-mk-02"
    },
    {
     "id": "oa-q-18",
     "pool": "retest",
     "topic": "CYP interactions: Other antidepressants",
     "kind": "case",
     "stem": "A woman takes a strong CYP2D6 inhibitor. How is dextromethorphan–bupropion dosed?",
     "options": [
      {
       "t": "Twice a day as usual"
      },
      {
       "t": "Three times a day"
      },
      {
       "t": "Once a day only"
      },
      {
       "t": "Every other week"
      }
     ],
     "answer": 2,
     "why": "The same applies to CYP2D6 poor metabolisers.",
     "whyNot": [
      "The inhibitor raises dextromethorphan further.",
      "Never more than 2 doses a day.",
      "",
      "No such schedule is listed."
     ],
     "from": [
      "dextromethorphan-bupropion"
     ],
     "mk": "oa-mk-03"
    },
    {
     "id": "oa-q-19",
     "pool": "retest",
     "topic": "Weight: Other antidepressants",
     "kind": "fact",
     "stem": "Which profile fits mirtazapine best?",
     "options": [
      {
       "t": "Alert, weight loss, seizure risk"
      },
      {
       "t": "Alert, urine retention, not in US"
      },
      {
       "t": "Liver boxed, CYP3A4 interactions"
      },
      {
       "t": "Sleepy, hungrier, few sexual effects"
      }
     ],
     "answer": 3,
     "why": "H1 blockade explains the sedation and appetite gain.",
     "whyNot": [
      "This fits bupropion.",
      "This fits reboxetine.",
      "This fits nefazodone.",
      ""
     ],
     "from": [
      "mirtazapine",
      "bupropion",
      "reboxetine",
      "nefazodone"
     ],
     "mk": "oa-mk-04"
    },
    {
     "id": "oa-q-20",
     "pool": "retest",
     "topic": "Tianeptine: Other antidepressants",
     "kind": "fact",
     "stem": "What is the French daily maximum for tianeptine?",
     "options": [
      {
       "t": "37.5 mg"
      },
      {
       "t": "12.5 mg"
      },
      {
       "t": "75 mg"
      },
      {
       "t": "150 mg"
      }
     ],
     "answer": 0,
     "why": "The French information says never to exceed it.",
     "whyNot": [
      "",
      "This is one dose, taken 3 times a day.",
      "Twice the ceiling.",
      "Far above the ceiling."
     ],
     "from": [
      "tianeptine"
     ],
     "mk": "oa-mk-07"
    },
    {
     "id": "oa-q-21",
     "pool": "retest",
     "topic": "Esketamine: Other antidepressants",
     "kind": "case",
     "stem": "When may a patient drive again after an esketamine session?",
     "options": [
      {
       "t": "As soon as the BP has fallen"
      },
      {
       "t": "Next day, after restful sleep"
      },
      {
       "t": "After the 2-hour observation"
      },
      {
       "t": "After 12 hours, without sleep"
      }
     ],
     "answer": 1,
     "why": "The patient needs a driver home.",
     "whyNot": [
      "Clinical stability with falling pressure allows discharge, not driving.",
      "",
      "A driver must take them home.",
      "Sleep is required; 12 hours is the zuranolone rule, not this one."
     ],
     "from": [
      "esketamine",
      "zuranolone"
     ],
     "mk": "oa-mk-08"
    },
    {
     "id": "oa-q-22",
     "pool": "retest",
     "topic": "Zuranolone: Other antidepressants",
     "kind": "case",
     "stem": "A mother with postpartum depression starts zuranolone. How long is one course?",
     "options": [
      {
       "t": "4 weeks"
      },
      {
       "t": "6 months"
      },
      {
       "t": "14 days"
      },
      {
       "t": "1 year"
      }
     ],
     "answer": 2,
     "why": "50 mg each evening with fat-containing food.",
     "whyNot": [
      "This is the first phase of esketamine for suicidal thoughts.",
      "Longer use is not established.",
      "",
      "Longer use is not established."
     ],
     "from": [
      "zuranolone",
      "esketamine"
     ],
     "mk": "oa-mk-09"
    },
    {
     "id": "oa-q-23",
     "pool": "retest",
     "topic": "Thyroid: Other antidepressants",
     "kind": "case",
     "stem": "A woman on lithium has become hypothyroid. Which drug is usually added?",
     "options": [
      {
       "t": "Mirtazapine",
       "drug": "mirtazapine"
      },
      {
       "t": "Nefazodone",
       "drug": "nefazodone"
      },
      {
       "t": "Reboxetine",
       "drug": "reboxetine"
      },
      {
       "t": "Levothyroxine",
       "drug": "levothyroxine"
      }
     ],
     "answer": 3,
     "why": "Levothyroxine is usually added, and lithium continued if it is working.",
     "whyNot": [
      "It is not a thyroid hormone.",
      "It is not a thyroid hormone.",
      "It is not a thyroid hormone.",
      ""
     ],
     "from": [
      "levothyroxine",
      "mirtazapine",
      "nefazodone",
      "reboxetine"
     ],
     "mk": "oa-mk-10"
    }
   ],
   "monitoring": {
    "status": "reviewed",
    "reviewed": "2026-12-27",
    "tracks": [
     {
      "id": "mood",
      "label": "Mood",
      "title": "Mood and suicide risk",
      "steps": [
       {
        "when": "Before starting",
        "what": "Screen for **bipolar disorder**. Ask what was stopped and when, above all an **MAOI**"
       },
       {
        "when": "First weeks",
        "what": "**Suicidal thoughts and behaviour**, agitation, switch to mania"
       },
       {
        "when": "After each dose change",
        "what": "Suicidal thoughts again"
       },
       {
        "when": "When stopping",
        "what": "Taper mirtazapine and trazodone where possible, and tianeptine over 7 to 14 days"
       }
      ],
      "from": [
       "bupropion",
       "mirtazapine",
       "trazodone",
       "nefazodone",
       "dextromethorphan-bupropion",
       "gepirone",
       "reboxetine",
       "tianeptine"
      ]
     },
     {
      "id": "seizure",
      "label": "Bupropion",
      "title": "Bupropion and the combination tablet",
      "steps": [
       {
        "when": "Before starting",
        "what": "**Seizure risk**, eating disorder, abrupt stopping of alcohol, benzodiazepines, barbiturates or antiepileptics, MAOI use, other bupropion products"
       },
       {
        "when": "Before and during",
        "what": "**Blood pressure**"
       },
       {
        "when": "Combination tablet",
        "what": "Sodium in older people or with symptoms, falls, signs of misuse, digoxin level if on digoxin"
       },
       {
        "when": "After a seizure",
        "what": "Stop bupropion and **never restart**"
       }
      ],
      "from": [
       "bupropion",
       "dextromethorphan-bupropion"
      ]
     },
     {
      "id": "session",
      "label": "Ketamine and esketamine",
      "title": "Around each ketamine or esketamine dose",
      "steps": [
       {
        "when": "Before",
        "what": "**Blood pressure**. For ketamine: written consent, and screen for psychosis and substance use"
       },
       {
        "when": "Esketamine",
        "what": "Blood pressure again at about 40 minutes. Observe at least **2 hours** with pulse oximetry"
       },
       {
        "when": "Ketamine infusion",
        "what": "Blood pressure, heart rate, oxygen and consciousness before, during and for at least **1 hour** after"
       },
       {
        "when": "Repeated dosing",
        "what": "**Bladder symptoms** and misuse. For ketamine also **liver tests** with ALP and GGT"
       }
      ],
      "note": "CANMAT advises not to start ketamine above 140/90 and to pause above 160/100. US FDA, 10 October 2023: compounded ketamine, oral products included, is unapproved, with no established safe psychiatric dose, and at-home use adds risk.",
      "from": [
       "ketamine",
       "esketamine"
      ]
     },
     {
      "id": "heart",
      "label": "Heart",
      "title": "Pulse, pressure and ECG",
      "steps": [
       {
        "when": "Gepirone",
        "what": "**ECG** before starting, during titration and periodically. Correct electrolytes first"
       },
       {
        "when": "Mianserin",
        "what": "ECG with heart disease or other QT-prolonging drugs"
       },
       {
        "when": "Trazodone",
        "what": "Cardiac and QT risk, lying and standing blood pressure, and falls"
       },
       {
        "when": "Nefazodone",
        "what": "Standing blood pressure"
       },
       {
        "when": "Reboxetine",
        "what": "Pulse and blood pressure"
       }
      ],
      "from": [
       "gepirone",
       "mianserin",
       "trazodone",
       "nefazodone",
       "reboxetine"
      ]
     },
     {
      "id": "blood",
      "label": "Blood tests",
      "title": "Blood count, liver, sodium",
      "steps": [
       {
        "when": "Mianserin",
        "what": "**Blood count every 4 weeks** for 3 months (UK). Stop and check at once for fever, sore throat, mouth ulcers or other infection"
       },
       {
        "when": "Mirtazapine",
        "what": "White cell count if there are signs of infection. Stop if fever or sore throat comes with a low count"
       },
       {
        "when": "Nefazodone",
        "what": "**Transaminases** before starting. Teach the signs of liver injury"
       },
       {
        "when": "Sodium",
        "what": "With symptoms on **mirtazapine**, or on tianeptine in older people. On **trazodone**, check in older, diuretic-treated or volume-depleted patients"
       },
       {
        "when": "Reboxetine",
        "what": "Potassium in older age, long-term use or with potassium-losing diuretics"
       }
      ],
      "note": "The mirtazapine label sets no routine ECG, liver or lipid schedule.",
      "from": [
       "mianserin",
       "mirtazapine",
       "nefazodone",
       "tianeptine",
       "trazodone",
       "reboxetine"
      ]
     },
     {
      "id": "thyroid",
      "label": "Thyroid",
      "title": "Thyroid hormones",
      "steps": [
       {
        "when": "Before starting",
        "what": "**TSH** and thyroid levels. Rule out uncorrected **adrenal insufficiency**"
       },
       {
        "when": "During treatment",
        "what": "Pulse, rhythm and heart symptoms, above all in older or cardiac patients"
       },
       {
        "when": "Levothyroxine dose change",
        "what": "TSH 6 to 8 weeks later"
       },
       {
        "when": "Long term",
        "what": "Bone health. Glucose in diabetes"
       }
      ],
      "from": [
       "liothyronine",
       "levothyroxine"
      ]
     },
     {
      "id": "safety",
      "label": "Safety",
      "title": "Driving, misuse and pregnancy",
      "steps": [
       {
        "when": "Zuranolone",
        "what": "**No driving** until at least 12 hours after each dose. Pregnancy status and contraception"
       },
       {
        "when": "Esketamine",
        "what": "No driving until the next day after restful sleep"
       },
       {
        "when": "Tianeptine",
        "what": "**Misuse**: early refills, rising dose, several prescribers"
       },
       {
        "when": "Before surgery",
        "what": "Planned surgery: stop nefazodone as long beforehand as is feasible. Tianeptine: 24 to 48 hours before general anaesthesia"
       }
      ],
      "from": [
       "zuranolone",
       "esketamine",
       "tianeptine",
       "nefazodone"
      ]
     }
    ],
    "questions": [
     {
      "id": "oa-mon-01",
      "pool": "part",
      "topic": "Monitoring: Other antidepressants",
      "kind": "fact",
      "stem": "How long is a patient observed after an esketamine dose, at the least?",
      "options": [
       {
        "t": "15 minutes"
       },
       {
        "t": "2 hours"
       },
       {
        "t": "30 minutes"
       },
       {
        "t": "1 hour"
       }
      ],
      "answer": 1,
      "why": "Observation is with pulse oximetry, and discharge waits until stable.",
      "whyNot": [
       "",
       "",
       "",
       ""
      ],
      "from": [
       "esketamine"
      ]
     },
     {
      "id": "oa-mon-02",
      "pool": "part",
      "topic": "Monitoring: Other antidepressants",
      "kind": "fact",
      "stem": "Which test is checked before and during repeated ketamine dosing?",
      "options": [
       {
        "t": "Lipid profile"
       },
       {
        "t": "Serum calcium"
       },
       {
        "t": "Liver tests"
       },
       {
        "t": "Uric acid"
       }
      ],
      "answer": 2,
      "why": "Repeated use can injure the liver and bile ducts.",
      "whyNot": [
       "",
       "",
       "",
       ""
      ],
      "from": [
       "ketamine"
      ]
     },
     {
      "id": "oa-mon-03",
      "pool": "part",
      "topic": "Monitoring: Other antidepressants",
      "kind": "case",
      "stem": "A woman on mianserin has a fever and mouth ulcers. What is done at once?",
      "options": [
       {
        "t": "Raise the dose and recheck"
       },
       {
        "t": "Wait for the next 4-week test"
       },
       {
        "t": "Order a lipid profile"
       },
       {
        "t": "Stop and check a blood count"
       }
      ],
      "answer": 3,
      "why": "Mianserin can suppress the bone marrow.",
      "whyNot": [
       "",
       "",
       "",
       ""
      ],
      "from": [
       "mianserin"
      ]
     },
     {
      "id": "oa-mon-04",
      "pool": "part",
      "topic": "Monitoring: Other antidepressants",
      "kind": "fact",
      "stem": "Which drug needs an ECG before starting and during titration?",
      "options": [
       {
        "t": "Gepirone ER",
        "drug": "gepirone"
       },
       {
        "t": "Bupropion",
        "drug": "bupropion"
       },
       {
        "t": "Zuranolone",
        "drug": "zuranolone"
       },
       {
        "t": "Mirtazapine",
        "drug": "mirtazapine"
       }
      ],
      "answer": 0,
      "why": "Gepirone can prolong QT.",
      "whyNot": [
       "",
       "",
       "",
       ""
      ],
      "from": [
       "gepirone",
       "bupropion",
       "zuranolone",
       "mirtazapine"
      ]
     },
     {
      "id": "oa-mon-05",
      "pool": "part",
      "topic": "Monitoring: Other antidepressants",
      "kind": "fact",
      "stem": "Which check is advised before and during bupropion treatment?",
      "options": [
       {
        "t": "Plasma drug level"
       },
       {
        "t": "Blood pressure"
       },
       {
        "t": "Routine ECG"
       },
       {
        "t": "White cell count"
       }
      ],
      "answer": 1,
      "why": "It can raise blood pressure. No levels or routine ECG are required.",
      "whyNot": [
       "",
       "",
       "",
       ""
      ],
      "from": [
       "bupropion"
      ]
     },
     {
      "id": "oa-mon-06",
      "pool": "part",
      "topic": "Monitoring: Other antidepressants",
      "kind": "case",
      "stem": "A man taking tianeptine keeps asking for early refills. What does this suggest?",
      "options": [
       {
        "t": "Low sodium"
       },
       {
        "t": "Thyroid excess"
       },
       {
        "t": "Possible misuse"
       },
       {
        "t": "Serotonin syndrome"
       }
      ],
      "answer": 2,
      "why": "Early refills and a rising dose are warning signs.",
      "whyNot": [
       "",
       "",
       "",
       ""
      ],
      "from": [
       "tianeptine"
      ]
     },
     {
      "id": "oa-mon-07",
      "pool": "part",
      "topic": "Monitoring: Other antidepressants",
      "kind": "case",
      "stem": "An older woman on liothyronine has a new irregular pulse. What is the main concern?",
      "options": [
       {
        "t": "Low blood count"
       },
       {
        "t": "Liver failure"
       },
       {
        "t": "Low blood sugar"
       },
       {
        "t": "Atrial fibrillation"
       }
      ],
      "answer": 3,
      "why": "It is the commonest arrhythmia with overtreatment.",
      "whyNot": [
       "",
       "",
       "",
       ""
      ],
      "from": [
       "liothyronine"
      ]
     },
     {
      "id": "oa-mon-08",
      "pool": "part",
      "topic": "Monitoring: Other antidepressants",
      "kind": "fact",
      "stem": "Which drug needs contraception during treatment and for 1 week after?",
      "options": [
       {
        "t": "Zuranolone",
        "drug": "zuranolone"
       },
       {
        "t": "Reboxetine",
        "drug": "reboxetine"
       },
       {
        "t": "Trazodone",
        "drug": "trazodone"
       },
       {
        "t": "Nefazodone",
        "drug": "nefazodone"
       }
      ],
      "answer": 0,
      "why": "It may cause fetal harm.",
      "whyNot": [
       "",
       "",
       "",
       ""
      ],
      "from": [
       "zuranolone"
      ]
     }
    ]
   },
   "interactions": {
    "status": "reviewed",
    "reviewed": "2026-12-27",
    "lead": "The pairs worth knowing by heart. Every drug page has the full list.",
    "pairs": [
     {
      "a": "Bupropion or dextromethorphan–bupropion",
      "b": "an MAOI",
      "text": "**Contraindicated.** Leave at least 14 days in either direction. Do not start with linezolid or IV methylene blue.",
      "dir": "no",
      "from": [
       "bupropion",
       "dextromethorphan-bupropion"
      ]
     },
     {
      "a": "Mirtazapine, trazodone or gepirone",
      "b": "an MAOI",
      "text": "**Contraindicated**, linezolid and IV methylene blue included, with a 14-day gap.",
      "dir": "no",
      "from": [
       "mirtazapine",
       "trazodone",
       "gepirone"
      ]
     },
     {
      "a": "Nefazodone",
      "b": "an MAOI",
      "text": "Wait **14 days** after an MAOI, and at least **7 days** after nefazodone before an MAOI.",
      "dir": "no",
      "from": [
       "nefazodone"
      ]
     },
     {
      "a": "Reboxetine, mianserin or tianeptine",
      "b": "an MAOI",
      "text": "**Do not combine.** After an MAOI wait 2 weeks before any of the three. Before an MAOI: mianserin 1 to 2 weeks (moclobemide 1 week), tianeptine 24 hours (France). Our entry gives no figure for the gap before an MAOI after reboxetine. That does not mean none is needed: check before starting the MAOI.",
      "dir": "no",
      "from": [
       "reboxetine",
       "mianserin",
       "tianeptine"
      ]
     },
     {
      "a": "Bupropion",
      "b": "CYP2D6 substrates such as desipramine or metoprolol",
      "text": "Their levels rise, desipramine about 5-fold. Lower doses may be needed.",
      "dir": "up",
      "from": [
       "bupropion"
      ]
     },
     {
      "a": "Nefazodone",
      "b": "triazolam, alprazolam or simvastatin",
      "text": "CYP3A4 block. **Triazolam**: avoid in most patients, including older people; if used, cut the starting dose by 75%. **Alprazolam**: cut the starting dose by 50%. Simvastatin rises about 20-fold.",
      "dir": "up",
      "from": [
       "nefazodone"
      ]
     },
     {
      "a": "Nefazodone",
      "b": "carbamazepine or pimozide",
      "text": "**Contraindicated.**",
      "dir": "no",
      "from": [
       "nefazodone"
      ]
     },
     {
      "a": "Gepirone",
      "b": "strong CYP3A4 inhibitors",
      "text": "**Contraindicated**: exposure about 5-fold. With a moderate inhibitor, halve the dose.",
      "dir": "no",
      "from": [
       "gepirone"
      ]
     },
     {
      "a": "Gepirone or zuranolone",
      "b": "CYP3A4 inducers",
      "text": "**Gepirone**: avoid strong inducers, which cut exposure sharply. **Zuranolone**: avoid CYP3A4 inducers.",
      "dir": "down",
      "from": [
       "gepirone",
       "zuranolone"
      ]
     },
     {
      "a": "Trazodone or mirtazapine",
      "b": "carbamazepine",
      "text": "Levels fall (trazodone by 76%, mirtazapine by about 60%). A higher dose may be needed.",
      "dir": "down",
      "from": [
       "trazodone",
       "mirtazapine"
      ]
     },
     {
      "a": "Zuranolone",
      "b": "alcohol, benzodiazepines, opioids or tricyclics",
      "text": "Additive CNS depression. Consider a lower dose if unavoidable.",
      "dir": "risk",
      "from": [
       "zuranolone"
      ]
     },
     {
      "a": "Zuranolone",
      "b": "strong CYP3A4 inhibitors",
      "text": "Use **30 mg**. Moderate inhibitors: no change.",
      "dir": "up",
      "from": [
       "zuranolone"
      ]
     },
     {
      "a": "Esketamine",
      "b": "benzodiazepines, opioids or alcohol",
      "text": "Additive sedation.",
      "dir": "risk",
      "from": [
       "esketamine"
      ]
     },
     {
      "a": "Esketamine",
      "b": "MAOIs or psychostimulants",
      "text": "Blood pressure may rise.",
      "dir": "risk",
      "from": [
       "esketamine"
      ]
     },
     {
      "a": "Bupropion or dextromethorphan–bupropion",
      "b": "other drugs that lower the seizure threshold",
      "text": "More seizure risk: use caution.",
      "dir": "risk",
      "from": [
       "bupropion",
       "dextromethorphan-bupropion"
      ]
     },
     {
      "a": "Ketamine",
      "b": "benzodiazepines, opioids or alcohol",
      "text": "**Deep sedation**, respiratory depression, coma and death are possible.",
      "dir": "risk",
      "from": [
       "ketamine"
      ]
     },
     {
      "a": "Ketamine",
      "b": "thyroid hormones",
      "text": "Marked rise in blood pressure and heart rate can occur.",
      "dir": "risk",
      "from": [
       "liothyronine",
       "levothyroxine"
      ]
     },
     {
      "a": "Liothyronine or levothyroxine",
      "b": "tricyclics",
      "text": "Effects of both may rise, with a risk of arrhythmia.",
      "dir": "up",
      "from": [
       "liothyronine",
       "levothyroxine"
      ]
     },
     {
      "a": "Mirtazapine, trazodone, gepirone or dextromethorphan–bupropion",
      "b": "other serotonergic drugs",
      "text": "Risk of serotonin syndrome: use care and monitor.",
      "dir": "risk",
      "from": [
       "mirtazapine",
       "trazodone",
       "gepirone",
       "dextromethorphan-bupropion"
      ]
     },
     {
      "a": "Reboxetine",
      "b": "azole antifungals, macrolides or fluvoxamine",
      "text": "**Do not combine**: reboxetine levels rise.",
      "dir": "no",
      "from": [
       "reboxetine"
      ]
     },
     {
      "a": "Levothyroxine",
      "b": "iron, calcium or antacids",
      "text": "Absorption falls. Keep at least 4 hours apart.",
      "dir": "down",
      "from": [
       "levothyroxine"
      ]
     }
    ],
    "questions": [
     {
      "id": "oa-ix-01",
      "pool": "part",
      "topic": "Interactions: Other antidepressants",
      "kind": "case",
      "stem": "A man on nefazodone is prescribed simvastatin. What is the risk?",
      "options": [
       {
        "t": "Low blood sugar"
       },
       {
        "t": "Muscle injury"
       },
       {
        "t": "Low sodium"
       },
       {
        "t": "Urine retention"
       }
      ],
      "answer": 1,
      "why": "Nefazodone blocks CYP3A4, and simvastatin rises about 20-fold.",
      "whyNot": [
       "",
       "",
       "",
       ""
      ],
      "from": [
       "nefazodone"
      ]
     },
     {
      "id": "oa-ix-02",
      "pool": "part",
      "topic": "Interactions: Other antidepressants",
      "kind": "fact",
      "stem": "Which drug is contraindicated with a strong CYP3A4 inhibitor?",
      "options": [
       {
        "t": "Zuranolone",
        "drug": "zuranolone"
       },
       {
        "t": "Trazodone",
        "drug": "trazodone"
       },
       {
        "t": "Gepirone ER",
        "drug": "gepirone"
       },
       {
        "t": "Mirtazapine",
        "drug": "mirtazapine"
       }
      ],
      "answer": 2,
      "why": "With the other three the advice is a lower dose or care, not a ban.",
      "whyNot": [
       "",
       "",
       "",
       ""
      ],
      "from": [
       "gepirone",
       "zuranolone",
       "trazodone",
       "mirtazapine"
      ]
     },
     {
      "id": "oa-ix-03",
      "pool": "part",
      "topic": "Interactions: Other antidepressants",
      "kind": "fact",
      "stem": "What does carbamazepine do to trazodone levels?",
      "options": [
       {
        "t": "Raises them"
       },
       {
        "t": "Leaves them unchanged"
       },
       {
        "t": "Doubles them"
       },
       {
        "t": "Lowers them"
       }
      ],
      "answer": 3,
      "why": "Levels fell by 76%.",
      "whyNot": [
       "",
       "",
       "",
       ""
      ],
      "from": [
       "trazodone"
      ]
     },
     {
      "id": "oa-ix-04",
      "pool": "part",
      "topic": "Interactions: Other antidepressants",
      "kind": "fact",
      "stem": "Which of these is taken at least 4 hours apart from iron?",
      "options": [
       {
        "t": "Levothyroxine",
        "drug": "levothyroxine"
       },
       {
        "t": "Reboxetine",
        "drug": "reboxetine"
       },
       {
        "t": "Zuranolone",
        "drug": "zuranolone"
       },
       {
        "t": "Trazodone",
        "drug": "trazodone"
       }
      ],
      "answer": 0,
      "why": "Iron, calcium and antacids reduce its absorption.",
      "whyNot": [
       "",
       "",
       "",
       ""
      ],
      "from": [
       "levothyroxine"
      ]
     },
     {
      "id": "oa-ix-05",
      "pool": "part",
      "topic": "Interactions: Other antidepressants",
      "kind": "case",
      "stem": "A woman on reboxetine needs erythromycin. What is the concern?",
      "options": [
       {
        "t": "Reboxetine stops working"
       },
       {
        "t": "Reboxetine levels rise"
       },
       {
        "t": "Erythromycin stops working"
       },
       {
        "t": "Thyroid levels fall"
       }
      ],
      "answer": 1,
      "why": "Reboxetine is cleared by CYP3A4, so macrolides are not combined with it.",
      "whyNot": [
       "",
       "",
       "",
       ""
      ],
      "from": [
       "reboxetine"
      ]
     },
     {
      "id": "oa-ix-06",
      "pool": "part",
      "topic": "Interactions: Other antidepressants",
      "kind": "fact",
      "stem": "Which drug’s starting dose is halved when given with nefazodone?",
      "options": [
       {
        "t": "Digoxin"
       },
       {
        "t": "Lovastatin"
       },
       {
        "t": "Alprazolam"
       },
       {
        "t": "Ciclosporin"
       }
      ],
      "answer": 2,
      "why": "Nefazodone raises alprazolam levels.",
      "whyNot": [
       "",
       "",
       "",
       ""
      ],
      "from": [
       "nefazodone"
      ]
     },
     {
      "id": "oa-ix-07",
      "pool": "part",
      "topic": "Interactions: Other antidepressants",
      "kind": "case",
      "stem": "A man on zuranolone drinks alcohol in the evening. What is the main risk?",
      "options": [
       {
        "t": "Higher blood pressure"
       },
       {
        "t": "Serotonin syndrome"
       },
       {
        "t": "Seizure from withdrawal"
       },
       {
        "t": "More CNS depression"
       }
      ],
      "answer": 3,
      "why": "Sedatives add to its drowsiness.",
      "whyNot": [
       "",
       "",
       "",
       ""
      ],
      "from": [
       "zuranolone"
      ]
     },
     {
      "id": "oa-ix-08",
      "pool": "part",
      "topic": "Interactions: Other antidepressants",
      "kind": "fact",
      "stem": "Which wrong urine drug screen result can bupropion cause?",
      "options": [
       {
        "t": "False-positive amphetamine"
       },
       {
        "t": "False-positive opioid"
       },
       {
        "t": "False-positive cannabis"
       },
       {
        "t": "False-negative cocaine"
       }
      ],
      "answer": 0,
      "why": "Both bupropion products can cause it.",
      "whyNot": [
       "",
       "",
       "",
       ""
      ],
      "from": [
       "bupropion",
       "dextromethorphan-bupropion"
      ]
     }
    ]
   },
   "special": {
    "status": "reviewed",
    "reviewed": "2026-12-27",
    "cols": [
     {
      "id": "kidney",
      "label": "Kidney",
      "cats": [
       {
        "label": "Lower dose",
        "drugs": {
         "bupropion": "Consider a lower or less frequent dose if GFR is under 90",
         "dextromethorphan-bupropion": "Moderate: once a day. Severe: not recommended",
         "gepirone": "CrCl below 50: max 36.3 mg",
         "mirtazapine": "May be needed in moderate to severe disease; no cut-offs given",
         "reboxetine": "Start 2 mg twice a day",
         "tianeptine": "CrCl below 19: max 25 mg a day",
         "zuranolone": "eGFR under 60: 30 mg"
        }
       },
       {
        "label": "Caution, no dose figure",
        "drugs": {
         "trazodone": "Not studied",
         "mianserin": "Normal precautions and monitoring"
        }
       },
       {
        "label": "No change in levels",
        "drugs": {
         "nefazodone": "Creatinine clearance 7 to 60"
        }
       },
       {
        "label": "No guidance given",
        "drugs": {
         "esketamine": "No data in dialysis",
         "ketamine": "",
         "levothyroxine": "",
         "liothyronine": "Cleared mainly by the kidneys"
        }
       }
      ]
     },
     {
      "id": "liver",
      "label": "Liver",
      "cats": [
       {
        "label": "Contraindicated or not to be started",
        "drugs": {
         "gepirone": "Severe disease. Moderate: max 36.3 mg",
         "mianserin": "Severe disease. Caution in milder disease",
         "nefazodone": "Active liver disease or raised transaminases"
        }
       },
       {
        "label": "Not recommended in severe impairment",
        "drugs": {
         "dextromethorphan-bupropion": "No change if mild or moderate",
         "esketamine": "Moderate impairment raises exposure"
        }
       },
       {
        "label": "Lower dose",
        "drugs": {
         "bupropion": "Moderate to severe: sharply reduced. UK Zyban: contraindicated in severe cirrhosis",
         "reboxetine": "Start 2 mg twice a day",
         "tianeptine": "Child-Pugh C: max 25 mg a day",
         "zuranolone": "Severe: 30 mg"
        }
       },
       {
        "label": "Caution, no dose figure",
        "drugs": {
         "trazodone": "Not studied"
        }
       },
       {
        "label": "No dosing guidance",
        "drugs": {
         "ketamine": "Repeated use can injure the liver and bile ducts",
         "levothyroxine": "",
         "liothyronine": "",
         "mirtazapine": "In a single-dose study, clearance was about 30% lower"
        }
       }
      ]
     },
     {
      "id": "older",
      "label": "Older adults",
      "shared": "The rows are about dose. Watch also for **low sodium** and falls where an entry says so.",
      "cats": [
       {
        "label": "Lower dose given in the entry",
        "drugs": {
         "bupropion": "UK Zyban for smoking only: 150 mg a day. In trials of other forms, no overall difference",
         "esketamine": "UK label: start 28 mg from 65",
         "gepirone": "Start 18.2 mg, max 36.3 mg",
         "liothyronine": "Start 5 mcg",
         "mianserin": "Start at no more than 30 mg a day. UK: over 65, use only if other antidepressants have not worked, or with glaucoma or an enlarged prostate",
         "nefazodone": "Start 50 mg twice a day"
        }
       },
       {
        "label": "Lower dose, no figure",
        "drugs": {
         "ketamine": "Low end of the range",
         "levothyroxine": "Start low: atrial fibrillation and angina risk",
         "mirtazapine": "Start low. Low sodium and oversedation"
        }
       },
       {
        "label": "Not recommended",
        "drugs": {
         "reboxetine": "Exposure is much higher"
        }
       },
       {
        "label": "No change for age alone",
        "drugs": {
         "tianeptine": "France: frail and under 55 kg, max 25 mg a day. Singapore: max 25 mg a day over 70"
        }
       },
       {
        "label": "Caution, or little data",
        "drugs": {
         "dextromethorphan-bupropion": "No overall difference. Watch sodium",
         "trazodone": "Limited experience. Low sodium",
         "zuranolone": "No experience"
        }
       }
      ]
     },
     {
      "id": "children",
      "label": "Under 18",
      "shared": "Except for zuranolone (US: postpartum depression from age 15, since November 2026), none of these has an established antidepressant use under 18. Seven carry the boxed warning on suicidal thoughts in young people.",
      "sources": [
       {
        "label": "FDA approval letter, 13 November 2026: zuranolone from age 15",
        "url": "https://www.accessdata.fda.gov/drugsatfda_docs/appletter/2026/217369Orig1s004ltr.pdf"
       }
      ],
      "cats": [
       {
        "label": "Approved from age 15 (US)",
        "drugs": {
         "zuranolone": "Postpartum depression only, since November 2026"
        }
       },
       {
        "label": "Labelled for thyroid disease, not for mood",
        "drugs": {
         "levothyroxine": "Weight-based doses by age",
         "liothyronine": "Dose by age and weight"
        }
       },
       {
        "label": "Contraindicated or should not be used",
        "drugs": {
         "mianserin": "Under 18",
         "reboxetine": "Under 18",
         "tianeptine": "Contraindicated under 15; not recommended 15 to 17"
        }
       },
       {
        "label": "Not approved or not established",
        "drugs": {
         "bupropion": "",
         "dextromethorphan-bupropion": "",
         "esketamine": "",
         "gepirone": "Trials at 7 to 17 did not show efficacy",
         "ketamine": "Not established under 16",
         "mirtazapine": "",
         "nefazodone": "",
         "trazodone": ""
        }
       }
      ]
     },
     {
      "id": "pregnancy",
      "label": "Pregnancy",
      "shared": "The rows show pregnancy only. Breastfeeding: contraindicated with mianserin (UK); not with dextromethorphan–bupropion or for 5 days after; not recommended with esketamine; discouraged with tianeptine; ketamine’s label limits it to anaesthesia.",
      "cats": [
       {
        "label": "Not recommended, or may harm the fetus",
        "drugs": {
         "dextromethorphan-bupropion": "Stop if pregnancy occurs",
         "esketamine": "May cause fetal harm",
         "zuranolone": "Contraception during and for 1 week after"
        }
       },
       {
        "label": "Avoid, or only if benefit outweighs risk",
        "drugs": {
         "gepirone": "Third trimester: possible newborn lung pressure problem",
         "ketamine": "CANMAT: relative contraindication for depression",
         "mianserin": "Avoid without compelling reasons",
         "nefazodone": "No adequate studies",
         "reboxetine": "Limited data",
         "tianeptine": "Avoid: limited human data"
        }
       },
       {
        "label": "Human data, no clear overall signal",
        "drugs": {
         "bupropion": "Heart defect findings are inconsistent",
         "trazodone": "No link to major defects, though data have limits"
        }
       },
       {
        "label": "Mainly animal data",
        "drugs": {
         "mirtazapine": "No malformations in animals; pregnancy loss in rats at high doses"
        }
       },
       {
        "label": "Treatment continues, needs may rise",
        "drugs": {
         "levothyroxine": "Check TSH and free T4 at confirmation and each trimester",
         "liothyronine": "Check TSH each trimester"
        }
       }
      ]
     }
    ]
   },
   "cases": {
    "status": "reviewed",
    "reviewed": "2026-12-27",
    "note": "A study question about drug profiles. It is not a treatment recommendation.",
    "questions": [
     {
      "id": "oa-case-01",
      "pool": "part",
      "topic": "Profiles: Other antidepressants",
      "kind": "case",
      "stem": "A 45-year-old crane operator cannot afford to be drowsy at work. Looking only at sedation, which of these four is rated lowest?",
      "options": [
       {
        "t": "Mirtazapine",
        "drug": "mirtazapine"
       },
       {
        "t": "Trazodone",
        "drug": "trazodone"
       },
       {
        "t": "Mianserin",
        "drug": "mianserin"
       },
       {
        "t": "Bupropion",
        "drug": "bupropion"
       }
      ],
      "answer": 3,
      "why": "**Bupropion** is rated none or minimal for sedation. Its seizure risk and contraindications still need checking.",
      "whyNot": [
       "Rated high.",
       "Rated high.",
       "Rated high.",
       ""
      ],
      "cmp": "sedation",
      "from": [
       "mirtazapine",
       "trazodone",
       "mianserin",
       "bupropion"
      ]
     },
     {
      "id": "oa-case-02",
      "pool": "part",
      "topic": "Profiles: Other antidepressants",
      "kind": "case",
      "stem": "A 29-year-old woman asks which option is most likely to add weight. Looking only at weight gain, which of these four is rated highest?",
      "options": [
       {
        "t": "Bupropion",
        "drug": "bupropion"
       },
       {
        "t": "Nefazodone",
        "drug": "nefazodone"
       },
       {
        "t": "Mirtazapine",
        "drug": "mirtazapine"
       },
       {
        "t": "Reboxetine",
        "drug": "reboxetine"
       }
      ],
      "answer": 2,
      "why": "**Mirtazapine** is rated high for weight gain.",
      "whyNot": [
       "Rated none or minimal.",
       "Rated none or minimal.",
       "",
       "Rated none or minimal."
      ],
      "cmp": "weight",
      "from": [
       "bupropion",
       "nefazodone",
       "mirtazapine",
       "reboxetine"
      ]
     },
     {
      "id": "oa-case-03",
      "pool": "part",
      "topic": "Profiles: Other antidepressants",
      "kind": "case",
      "stem": "A 36-year-old man asks which option is most likely to affect his sex life. Looking only at sexual side effects, which of these four is rated highest?",
      "options": [
       {
        "t": "Bupropion",
        "drug": "bupropion"
       },
       {
        "t": "Reboxetine",
        "drug": "reboxetine"
       },
       {
        "t": "Gepirone ER",
        "drug": "gepirone"
       },
       {
        "t": "Tianeptine",
        "drug": "tianeptine"
       }
      ],
      "answer": 1,
      "why": "**Reboxetine** is rated moderate for sexual side effects.",
      "whyNot": [
       "Rated none or minimal.",
       "",
       "Rated none or minimal.",
       "Rated none or minimal."
      ],
      "cmp": "sexual",
      "from": [
       "bupropion",
       "reboxetine",
       "gepirone",
       "tianeptine"
      ]
     },
     {
      "id": "oa-case-04",
      "pool": "part",
      "topic": "Profiles: Other antidepressants",
      "kind": "case",
      "stem": "A 70-year-old man has an enlarged prostate. Looking only at anticholinergic effects, which of these four is rated highest?",
      "options": [
       {
        "t": "Reboxetine",
        "drug": "reboxetine"
       },
       {
        "t": "Gepirone ER",
        "drug": "gepirone"
       },
       {
        "t": "Esketamine",
        "drug": "esketamine"
       },
       {
        "t": "Zuranolone",
        "drug": "zuranolone"
       }
      ],
      "answer": 0,
      "why": "**Reboxetine** is rated moderate for anticholinergic effects.",
      "whyNot": [
       "",
       "Rated none or minimal.",
       "Rated none or minimal.",
       "Rated none or minimal."
      ],
      "cmp": "ach",
      "from": [
       "reboxetine",
       "gepirone",
       "esketamine",
       "zuranolone"
      ]
     },
     {
      "id": "oa-case-05",
      "pool": "part",
      "topic": "Profiles: Other antidepressants",
      "kind": "case",
      "stem": "A 74-year-old woman has fallen twice after getting up from a chair. Looking only at blood pressure drops on standing, which of these four is rated highest?",
      "options": [
       {
        "t": "Bupropion",
        "drug": "bupropion"
       },
       {
        "t": "Tianeptine",
        "drug": "tianeptine"
       },
       {
        "t": "Zuranolone",
        "drug": "zuranolone"
       },
       {
        "t": "Trazodone",
        "drug": "trazodone"
       }
      ],
      "answer": 3,
      "why": "**Trazodone** is rated high for blood pressure drops on standing.",
      "whyNot": [
       "Rated none or minimal.",
       "Rated none or minimal.",
       "Rated none or minimal.",
       ""
      ],
      "cmp": "ortho",
      "from": [
       "bupropion",
       "tianeptine",
       "zuranolone",
       "trazodone"
      ]
     },
     {
      "id": "oa-case-06",
      "pool": "part",
      "topic": "Profiles: Other antidepressants",
      "kind": "case",
      "stem": "A 50-year-old woman has a borderline QTc on her last ECG. Looking only at QTc and heart conduction, which of these four is rated lowest?",
      "options": [
       {
        "t": "Gepirone ER",
        "drug": "gepirone"
       },
       {
        "t": "Trazodone",
        "drug": "trazodone"
       },
       {
        "t": "Bupropion",
        "drug": "bupropion"
       },
       {
        "t": "Mianserin",
        "drug": "mianserin"
       }
      ],
      "answer": 2,
      "why": "**Bupropion** is rated none or minimal for QTc and heart conduction. A low rating does not remove the need to check her other medicines.",
      "whyNot": [
       "Rated moderate.",
       "Rated moderate.",
       "",
       "Rated moderate."
      ],
      "cmp": "qtc",
      "from": [
       "gepirone",
       "trazodone",
       "bupropion",
       "mianserin"
      ]
     },
     {
      "id": "oa-case-07",
      "pool": "part",
      "topic": "Profiles: Other antidepressants",
      "kind": "case",
      "stem": "A 66-year-old man takes many medicines. Looking only at CYP interactions, which of these four is rated lowest?",
      "options": [
       {
        "t": "Bupropion",
        "drug": "bupropion"
       },
       {
        "t": "Tianeptine",
        "drug": "tianeptine"
       },
       {
        "t": "Dextromethorphan–bupropion",
        "drug": "dextromethorphan-bupropion"
       },
       {
        "t": "Nefazodone",
        "drug": "nefazodone"
       }
      ],
      "answer": 1,
      "why": "**Tianeptine** is rated low for CYP interactions. It is not cleared by CYP450, but it has opioid action and must not be combined with irreversible MAOIs.",
      "whyNot": [
       "Rated high.",
       "",
       "Rated high.",
       "Rated high."
      ],
      "cmp": "interact",
      "from": [
       "bupropion",
       "tianeptine",
       "dextromethorphan-bupropion",
       "nefazodone"
      ]
     },
     {
      "id": "oa-case-08",
      "pool": "part",
      "topic": "Profiles: Other antidepressants",
      "kind": "case",
      "stem": "A team is checking which drug is most likely to clash with other medicines through liver enzymes. Looking only at CYP interactions, which of these four is rated highest?",
      "options": [
       {
        "t": "Nefazodone",
        "drug": "nefazodone"
       },
       {
        "t": "Ketamine",
        "drug": "ketamine"
       },
       {
        "t": "Tianeptine",
        "drug": "tianeptine"
       },
       {
        "t": "Liothyronine (T3)",
        "drug": "liothyronine"
       }
      ],
      "answer": 0,
      "why": "**Nefazodone** is rated high for CYP interactions.",
      "whyNot": [
       "",
       "Rated low.",
       "Rated low.",
       "Rated low."
      ],
      "cmp": "interact",
      "from": [
       "nefazodone",
       "ketamine",
       "tianeptine",
       "liothyronine"
      ]
     }
    ]
   },
   "mnemonics": {
    "status": "reviewed",
    "reviewed": "2026-12-27",
    "items": [
     {
      "id": "oa-mn-1",
      "kind": "app",
      "title": "Boxes beyond the usual suicidality one",
      "phrase": "Never Eat Zebra Tails",
      "letters": [
       [
        "N",
        "Nefazodone: liver failure"
       ],
       [
        "E",
        "Esketamine: sedation, dissociation, breathing, misuse, restricted programme"
       ],
       [
        "Z",
        "Zuranolone: driving"
       ],
       [
        "T",
        "Thyroid hormones: not for weight loss"
       ]
      ],
      "from": [
       "nefazodone",
       "esketamine",
       "zuranolone",
       "liothyronine",
       "levothyroxine"
      ]
     },
     {
      "id": "oa-mn-2",
      "kind": "app",
      "title": "Who must not take bupropion",
      "phrase": "Some Eels Wriggle Madly",
      "letters": [
       [
        "S",
        "Seizure disorder"
       ],
       [
        "E",
        "Eating disorder: bulimia or anorexia, now or past"
       ],
       [
        "W",
        "Withdrawal: abrupt stop of alcohol, benzodiazepines, barbiturates or antiepileptics"
       ],
       [
        "M",
        "MAOI within 14 days"
       ]
      ],
      "note": "Also no second bupropion product.",
      "from": [
       "bupropion",
       "dextromethorphan-bupropion"
      ]
     },
     {
      "id": "oa-mn-3",
      "kind": "app",
      "title": "Trazodone: four things to watch",
      "phrase": "Sleepy Puppies Often Quiver",
      "letters": [
       [
        "S",
        "Sleepiness"
       ],
       [
        "P",
        "Priapism"
       ],
       [
        "O",
        "Orthostatic drop in blood pressure"
       ],
       [
        "Q",
        "QT prolongation"
       ]
      ],
      "from": [
       "trazodone"
      ]
     },
     {
      "id": "oa-mn-4",
      "kind": "app",
      "title": "The six rated high for sedation",
      "phrase": "Koalas Enjoy Zoning Till Midday Mostly",
      "letters": [
       [
        "K",
        "Ketamine"
       ],
       [
        "E",
        "Esketamine"
       ],
       [
        "Z",
        "Zuranolone"
       ],
       [
        "T",
        "Trazodone"
       ],
       [
        "M",
        "Mirtazapine"
       ],
       [
        "M",
        "Mianserin"
       ]
      ],
      "from": [
       "ketamine",
       "esketamine",
       "zuranolone",
       "trazodone",
       "mirtazapine",
       "mianserin"
      ]
     },
     {
      "id": "oa-mn-5",
      "kind": "app",
      "title": "An esketamine session",
      "phrase": "BOND",
      "letters": [
       [
        "B",
        "Blood pressure before, and at about 40 minutes"
       ],
       [
        "O",
        "Observe at least 2 hours"
       ],
       [
        "N",
        "No driving until the next day after sleep"
       ],
       [
        "D",
        "Designated certified setting (REMS)"
       ]
      ],
      "from": [
       "esketamine"
      ]
     }
    ]
   }
  },
  "mood-stabilizers": {
   "status": "reviewed",
   "reviewed": "2026-12-27",
   "rxActs": true,
   "boxed": {
    "sharedLabel": "No shared box",
    "shared": "**Suicidal thoughts and behaviour** are listed for every anticonvulsant here, as a serious risk and not as a boxed warning. There is **no single class-wide box**: six drugs have their own.",
    "exceptions": [
     {
      "drugs": [
       "lithium"
      ],
      "text": "**Toxicity** is closely related to the serum level and can occur close to the therapeutic level."
     },
     {
      "drugs": [
       "valproate"
      ],
      "text": "**Liver failure**, **fetal harm** and **pancreatitis**."
     },
     {
      "drugs": [
       "carbamazepine"
      ],
      "text": "**Serious skin reactions** linked to HLA-B*1502, and **aplastic anaemia and agranulocytosis**."
     },
     {
      "drugs": [
       "lamotrigine"
      ],
      "text": "**Serious skin rashes**, including Stevens-Johnson syndrome."
     },
     {
      "drugs": [
       "phenytoin"
      ],
      "text": "**Injection only**: cardiovascular risk with rapid IV infusion."
     },
     {
      "drugs": [
       "nimodipine"
      ],
      "text": "**Capsules**: never give the contents IV or by any other parenteral route. The oral solution label has no box."
     }
    ],
    "none": [
     "amlodipine",
     "cannabidiol",
     "eslicarbazepine",
     "gabapentin",
     "isradipine",
     "levetiracetam",
     "oxcarbazepine",
     "pregabalin",
     "tiagabine",
     "topiramate",
     "verapamil",
     "zonisamide"
    ],
    "sources": [
     {
      "label": "Tegretol and Tegretol-XR (Novartis) label, FDA PDF, rev 7/2026",
      "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/020234s57lbl.pdf"
     },
     {
      "label": "Lamictal combined label (GSK), FDA PDF, rev 10/2025",
      "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2025/020241s068s069%2C020764s061s062%2C022251s032s033lbl.pdf"
     },
     {
      "label": "Lithium carbonate capsules 150/300/600 mg (Hetero/Camber), DailyMed, full PI rev 11/2022",
      "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=582697c1-063f-366f-e063-6294a90a8d1b"
     },
     {
      "label": "Nymalize label, DailyMed (revised 8/2024)",
      "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=e660fa26-b5c4-4d6d-8887-9e22b6666a10"
     },
     {
      "label": "Dilantin capsules prescribing information, DailyMed (revised 10/2025)",
      "url": "https://dailymed.nlm.nih.gov/dailymed/fda/fdaDrugXsl.cfm?setid=db8c69b0-4697-433e-98c7-b0b2d2c52a83"
     },
     {
      "label": "Depakote (divalproex) delayed-release tablets, AbbVie, DailyMed, rev 3/2026",
      "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=08a65cf4-7749-4ceb-6895-8f4805e2b01f"
     }
    ]
   },
   "mustKnow": [
    {
     "id": "ms-mk-01",
     "title": "Lithium levels",
     "text": "Sample the level {{12 hours}} after the last dose. Take the first one {{3 days}} after starting (US label; NHS guidance says 1 week). Current labels aim for {{0.8 to 1.2 mEq/L}} in the acute phase and {{0.8 to 1.0 mEq/L}} in maintenance. NICE gives a lower target of {{0.6 to 0.8 mmol/L}}. Local practice decides which to follow.",
     "drugs": [
      "lithium"
     ],
     "sources": [
      {
       "label": "Lithium carbonate capsules 150/300/600 mg (Hetero/Camber), DailyMed, full PI rev 11/2022",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=582697c1-063f-366f-e063-6294a90a8d1b"
      },
      {
       "label": "NICE QS95 quality statement 5: maintaining plasma lithium levels (from CG185)",
       "url": "https://www.nice.org.uk/guidance/qs95/chapter/Quality-statement-5-Maintaining-plasma-lithium-levels"
      }
     ]
    },
    {
     "id": "ms-mk-02",
     "title": "Lithium toxicity",
     "text": "The margin is narrow: toxicity can occur {{close to the therapeutic level}}, with levels from {{1.5 mEq/L}}. Above 3 mEq/L it may progress to {{seizures, coma and irreversible brain damage}}. Early signs are {{diarrhoea, vomiting, drowsiness, muscle weakness and poor coordination}}, and a {{coarse tremor}} points to toxicity. It can occur at a {{normal level}}, so take symptoms seriously: stop lithium, check a level and treat it as urgent. There is no antidote; {{haemodialysis}} is preferred for severe toxicity.",
     "drugs": [
      "lithium"
     ],
     "sources": [
      {
       "label": "Lithium carbonate capsules 150/300/600 mg (Hetero/Camber), DailyMed, full PI rev 11/2022",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=582697c1-063f-366f-e063-6294a90a8d1b"
      },
      {
       "label": "NHS Specialist Pharmacy Service: lithium monitoring, Dec 2024",
       "url": "https://www.sps.nhs.uk/monitorings/lithium-monitoring/"
      }
     ]
    },
    {
     "id": "ms-mk-03",
     "title": "What moves a lithium level",
     "text": "These raise it: {{diuretics}}, {{NSAIDs}}, {{ACE inhibitors and ARBs}}, and nitroimidazoles such as metronidazole. These lower it: {{acetazolamide}}, xanthines, urea and sodium bicarbonate. Re-check the level when an interacting drug changes or during illness.",
     "drugs": [
      "lithium"
     ],
     "sources": [
      {
       "label": "Lithium carbonate capsules 150/300/600 mg (Hetero/Camber), DailyMed, full PI rev 11/2022",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=582697c1-063f-366f-e063-6294a90a8d1b"
      }
     ]
    },
    {
     "id": "ms-mk-04",
     "title": "Kidney, thyroid and calcium",
     "text": "Lithium can cause {{nephrogenic diabetes insipidus}} and chronic kidney disease, thyroid abnormalities, and {{hypercalcaemia}} with hyperparathyroidism. The label asks for thyroid tests before starting, at {{3 months}}, then every 6 to 12 months, plus calcium, kidney function and sodium. Avoid it if CrCl is under {{30 mL/min}}.",
     "drugs": [
      "lithium"
     ],
     "sources": [
      {
       "label": "Lithium carbonate capsules 150/300/600 mg (Hetero/Camber), DailyMed, full PI rev 11/2022",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=582697c1-063f-366f-e063-6294a90a8d1b"
      }
     ]
    },
    {
     "id": "ms-mk-05",
     "title": "Valproate: three boxes and pregnancy",
     "text": "Boxed for {{liver failure}}, {{fetal harm}} and {{pancreatitis}}. Malformations are about {{4 times}} as frequent as with other antiseizure monotherapies, and IQ is lower. For migraine it is {{contraindicated}} in pregnancy, and in women who could become pregnant and are not using effective contraception. For other uses in such women, only if {{other drugs have failed}}, with effective contraception. Also contraindicated in {{liver disease}}, known POLG mitochondrial disorders (or suspected ones under age 2) and {{urea cycle disorders}}.",
     "drugs": [
      "valproate"
     ],
     "sources": [
      {
       "label": "Depakote (divalproex) delayed-release tablets, AbbVie, DailyMed, rev 3/2026",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=08a65cf4-7749-4ceb-6895-8f4805e2b01f"
      }
     ]
    },
    {
     "id": "ms-mk-06",
     "title": "Lamotrigine: go slowly",
     "text": "Its US label is for {{maintenance}} in adults with bipolar I, not for acute mood episodes. One guideline (CANMAT/ISBD 2018) also lists it first-line for bipolar I depression. The boxed rash risk rises with {{valproate}}, too high a starting dose and too fast a titration. Valproate raises lamotrigine about {{2-fold}}, so in adults with bipolar I, weeks 1 to 2 are {{25 mg every other day}} with it. {{Stop at the first sign of rash}} unless clearly not drug-related. After more than {{5 half-lives}} off the drug, titrate again from the start.",
     "drugs": [
      "lamotrigine",
      "valproate"
     ],
     "sources": [
      {
       "label": "Lamictal combined label (GSK), FDA PDF, rev 10/2025",
       "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2025/020241s068s069%2C020764s061s062%2C022251s032s033lbl.pdf"
      },
      {
       "label": "Depakote (divalproex) delayed-release tablets, AbbVie, DailyMed, rev 3/2026",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=08a65cf4-7749-4ceb-6895-8f4805e2b01f"
      }
     ]
    },
    {
     "id": "ms-mk-07",
     "title": "Carbamazepine",
     "text": "Boxed for {{serious skin reactions}} (SJS and TEN): test {{HLA-B*1502}} before starting in at-risk ancestry (the label names parts of the {{Philippines}}), and do not use it if positive unless the benefit clearly outweighs the risk. Also boxed for {{aplastic anaemia and agranulocytosis}}, so get a blood count first. Only the Equetro capsule is labelled for bipolar mania. It induces its own metabolism over {{3 to 5 weeks}} and makes {{hormonal contraceptives}} and DOACs less effective.",
     "drugs": [
      "carbamazepine"
     ],
     "sources": [
      {
       "label": "Tegretol and Tegretol-XR (Novartis) label, FDA PDF, rev 7/2026",
       "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/020234s57lbl.pdf"
      }
     ]
    },
    {
     "id": "ms-mk-08",
     "title": "Carbamazepine relatives: watch the sodium",
     "text": "{{Hyponatraemia}} is the signature problem of {{oxcarbazepine}}, mostly in the first 3 months. {{Carbamazepine}} and {{eslicarbazepine}} cause it too. All three can also weaken {{hormonal contraception}}. Oxcarbazepine has no bipolar label and its evidence in mania is {{inadequate}}. It has {{25 to 30%}} cross-hypersensitivity with carbamazepine, and it is not combined with eslicarbazepine.",
     "drugs": [
      "oxcarbazepine",
      "carbamazepine",
      "eslicarbazepine"
     ],
     "sources": [
      {
       "label": "Trileptal (Novartis) label, FDA PDF, rev. 9/2025",
       "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2025/021014s049%2C021285s041lbl.pdf"
      },
      {
       "label": "Tegretol and Tegretol-XR (Novartis) label, FDA PDF, rev 7/2026",
       "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/020234s57lbl.pdf"
      },
      {
       "label": "Aptiom label (revised 3/2019), Drugs.com copy",
       "url": "https://drugs.com/pro/aptiom.html"
      }
     ]
    },
    {
     "id": "ms-mk-09",
     "title": "The other anticonvulsants",
     "text": "None of the nine has a {{US-labelled psychiatric use}}. Mood evidence is {{negative or very limited}} for eslicarbazepine, zonisamide and levetiracetam. Know the risks: topiramate {{cognitive slowing}}, kidney stones and fetal harm; gabapentinoids {{breathing depression}} and misuse; levetiracetam {{behaviour and mood}} reactions; tiagabine {{seizures in people without epilepsy}}; cannabidiol {{liver injury}}; phenytoin {{saturable metabolism}}, so a small dose rise can raise the level out of proportion.",
     "drugs": [
      "eslicarbazepine",
      "zonisamide",
      "levetiracetam",
      "topiramate",
      "gabapentin",
      "pregabalin",
      "tiagabine",
      "cannabidiol",
      "phenytoin"
     ],
     "sources": [
      {
       "label": "Aptiom label (revised 3/2019), Drugs.com copy",
       "url": "https://drugs.com/pro/aptiom.html"
      },
      {
       "label": "Zonegran capsules label, DailyMed (revised 11/2023)",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=d12de43e-3ac3-4335-bc85-70d7366a91eb"
      },
      {
       "label": "Keppra prescribing information, FDA label (effective 1/2026)",
       "url": "https://nctr-crs.fda.gov/fdalabel/services/spl/set-ids/3ca9df05-a506-4ec8-a4fe-320f1219ab21/spl-doc"
      },
      {
       "label": "Topamax (Janssen) label, FDA PDF, rev. 5/2023",
       "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2023/020505s065,020844s056lbl.pdf"
      },
      {
       "label": "Neurontin prescribing information, FDA (revised 4/2025)",
       "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2025/020235s079,020882s060,021129s059lbl.pdf"
      },
      {
       "label": "Lyrica prescribing information, FDA (revised 11/2026)",
       "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/021446s047lbl.pdf"
      },
      {
       "label": "Tiagabine tablets label (Teva, revised 9/2021), DailyMed",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=953ef3cc-e3cb-480f-b9ea-256520fd62b8"
      },
      {
       "label": "Epidiolex label (revised 5/2026)",
       "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/210365s024s029s030lbl.pdf"
      },
      {
       "label": "Dilantin capsules prescribing information, DailyMed (revised 10/2025)",
       "url": "https://dailymed.nlm.nih.gov/dailymed/fda/fdaDrugXsl.cfm?setid=db8c69b0-4697-433e-98c7-b0b2d2c52a83"
      }
     ]
    },
    {
     "id": "ms-mk-10",
     "title": "Calcium channel blockers",
     "text": "They are {{not proven mood stabilisers}}. For {{verapamil}}, controlled trials do not show that it works in mania. {{Nimodipine}} and isradipine have very thin evidence, and amlodipine has no adequate evidence. Verapamil with {{lithium}} can cause neurotoxicity, and it can raise {{carbamazepine}} levels. Never give nimodipine capsule contents {{IV}}.",
     "drugs": [
      "verapamil",
      "nimodipine",
      "isradipine",
      "amlodipine"
     ],
     "sources": [
      {
       "label": "Calan label, DailyMed (revised 11/2023)",
       "url": "https://dailymed.nlm.nih.gov/dailymed/downloadpdffile.cfm?setid=55d5f933-42ff-4c80-a102-0ccb7f76b082"
      },
      {
       "label": "Nymalize label, DailyMed (revised 8/2024)",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=e660fa26-b5c4-4d6d-8887-9e22b6666a10"
      },
      {
       "label": "Isradipine capsules label, AvKARE, FDA label service (effective 1/2026)",
       "url": "https://nctr-crs.fda.gov/fdalabel/services/spl/set-ids/fdb4c50e-6e6f-a43d-e053-6294a90aa24f/spl-doc"
      },
      {
       "label": "Norvasc label, Pfizer (revised 1/2019)",
       "url": "https://labeling.pfizer.com/showlabeling.aspx?id=562"
      },
      {
       "label": "Janicak 1998: verapamil in acute mania, Am J Psychiatry",
       "url": "https://ajp.psychiatryonline.org/doi/10.1176/ajp.155.7.972"
      }
     ]
    }
   ],
   "tags": [
    {
     "label": "Relatives of carbamazepine",
     "drugs": [
      "oxcarbazepine",
      "eslicarbazepine"
     ]
    },
    {
     "label": "Can weaken hormonal contraceptives",
     "drugs": [
      "carbamazepine",
      "oxcarbazepine",
      "eslicarbazepine",
      "phenytoin",
      "topiramate"
     ]
    },
    {
     "label": "Gabapentinoids",
     "drugs": [
      "gabapentin",
      "pregabalin"
     ]
    },
    {
     "label": "Carbonic anhydrase inhibitors",
     "drugs": [
      "topiramate",
      "zonisamide"
     ]
    },
    {
     "label": "US label for bipolar mania",
     "drugs": [
      "lithium",
      "valproate",
      "carbamazepine"
     ]
    },
    {
     "label": "US label for bipolar maintenance",
     "drugs": [
      "lithium",
      "lamotrigine"
     ]
    },
    {
     "label": "Cardiovascular drugs",
     "drugs": [
      "verapamil",
      "amlodipine",
      "isradipine",
      "nimodipine"
     ]
    }
   ],
   "familyRule": "**Lithium** is not metabolised and leaves through the kidneys, so kidneys, fluids and interacting drugs decide its level. The **anticonvulsants** differ a lot: check rash, blood, liver, sodium, interactions and pregnancy drug by drug. The **calcium channel blockers** are cardiovascular drugs without proven mood effects. Four drugs have a US bipolar label: lithium (mania and maintenance, from age 7), valproate (mania, shown in 3-week trials), carbamazepine as the Equetro capsule (manic or mixed episodes in adults) and lamotrigine (maintenance in adults).",
   "receptors": [
    {
     "target": "Voltage-gated sodium channels",
     "effect": "Steadier neuronal membranes and less glutamate release",
     "dim": null,
     "note": "Described for carbamazepine, lamotrigine, phenytoin, eslicarbazepine and, with T-type calcium channels, zonisamide. How this relates to mood is not established.",
     "sources": [
      {
       "label": "Tegretol and Tegretol-XR (Novartis) label, FDA PDF, rev 7/2026",
       "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/020234s57lbl.pdf"
      },
      {
       "label": "Lamictal combined label (GSK), FDA PDF, rev 10/2025",
       "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2025/020241s068s069%2C020764s061s062%2C022251s032s033lbl.pdf"
      },
      {
       "label": "Dilantin capsules prescribing information, DailyMed (revised 10/2025)",
       "url": "https://dailymed.nlm.nih.gov/dailymed/fda/fdaDrugXsl.cfm?setid=db8c69b0-4697-433e-98c7-b0b2d2c52a83"
      },
      {
       "label": "Aptiom label (revised 3/2019), Drugs.com copy",
       "url": "https://drugs.com/pro/aptiom.html"
      },
      {
       "label": "Zonegran capsules label, DailyMed (revised 11/2023)",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=d12de43e-3ac3-4335-bc85-70d7366a91eb"
      }
     ]
    },
    {
     "target": "Alpha-2-delta calcium channel subunit",
     "effect": "Relief of nerve pain after shingles",
     "dim": null,
     "note": "Gabapentin and pregabalin bind this subunit. They do not block a transmitter receptor.",
     "sources": [
      {
       "label": "Neurontin prescribing information, FDA (revised 4/2025)",
       "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2025/020235s079,020882s060,021129s059lbl.pdf"
      },
      {
       "label": "Lyrica prescribing information, FDA (revised 11/2026)",
       "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/021446s047lbl.pdf"
      }
     ]
    },
    {
     "target": "L-type calcium channels",
     "effect": "Lower blood pressure",
     "dim": null,
     "note": "Nimodipine and isradipine block the L-type channel. Verapamil and amlodipine are calcium channel blockers too. Verapamil also slows the heart.",
     "sources": [
      {
       "label": "Calan label, DailyMed (revised 11/2023)",
       "url": "https://dailymed.nlm.nih.gov/dailymed/downloadpdffile.cfm?setid=55d5f933-42ff-4c80-a102-0ccb7f76b082"
      },
      {
       "label": "Norvasc label, Pfizer (revised 1/2019)",
       "url": "https://labeling.pfizer.com/showlabeling.aspx?id=562"
      },
      {
       "label": "Nymalize label, DailyMed (revised 8/2024)",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=e660fa26-b5c4-4d6d-8887-9e22b6666a10"
      },
      {
       "label": "Isradipine capsules label, AvKARE, FDA label service (effective 1/2026)",
       "url": "https://nctr-crs.fda.gov/fdalabel/services/spl/set-ids/fdb4c50e-6e6f-a43d-e053-6294a90aa24f/spl-doc"
      },
      {
       "label": "PMC review: voltage-gated calcium channels",
       "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4658333"
      }
     ]
    },
    {
     "target": "GABA transporter 1 (GAT-1)",
     "effect": "More GABA stays in the synapse",
     "dim": null,
     "note": "Tiagabine.",
     "sources": [
      {
       "label": "Tiagabine tablets label (Teva, revised 9/2021), DailyMed",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=953ef3cc-e3cb-480f-b9ea-256520fd62b8"
      },
      {
       "label": "StatPearls: Biochemistry, Gamma Aminobutyric Acid",
       "url": "https://www.ncbi.nlm.nih.gov/books/NBK551683/"
      }
     ]
    },
    {
     "target": "Carbonic anhydrase",
     "effect": "Metabolic acidosis and kidney stones",
     "dim": null,
     "note": "Topiramate and zonisamide. Combining them adds to the risk.",
     "sources": [
      {
       "label": "Topamax (Janssen) label, FDA PDF, rev. 5/2023",
       "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2023/020505s065,020844s056lbl.pdf"
      },
      {
       "label": "Zonegran capsules label, DailyMed (revised 11/2023)",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=d12de43e-3ac3-4335-bc85-70d7366a91eb"
      }
     ]
    }
   ],
   "questions": [
    {
     "id": "ms-q-01",
     "pool": "pre",
     "topic": "Lithium levels: Mood stabilizers",
     "kind": "fact",
     "stem": "When is a routine serum lithium level sampled?",
     "options": [
      {
       "t": "1 hour after the last dose"
      },
      {
       "t": "12 hours after the last dose"
      },
      {
       "t": "4 hours after the last dose"
      },
      {
       "t": "At any time of day"
      }
     ],
     "answer": 1,
     "why": "The label targets assume a sample taken 12 hours after the last dose.",
     "whyNot": [
      "This is near the peak. Levels are read at 12 hours.",
      "",
      "Too early: the targets assume 12 hours.",
      "The timing matters, because the targets assume 12 hours."
     ],
     "from": [
      "lithium"
     ],
     "mk": "ms-mk-01"
    },
    {
     "id": "ms-q-02",
     "pool": "pre",
     "topic": "Interactions: Mood stabilizers",
     "kind": "fact",
     "stem": "Which of these raises lamotrigine levels about 2-fold?",
     "options": [
      {
       "t": "Carbamazepine",
       "drug": "carbamazepine"
      },
      {
       "t": "Phenytoin",
       "drug": "phenytoin"
      },
      {
       "t": "Valproate (divalproex)",
       "drug": "valproate"
      },
      {
       "t": "Phenobarbital"
      }
     ],
     "answer": 2,
     "why": "This is why the titration table has a separate valproate column.",
     "whyNot": [
      "It lowers lamotrigine by about 40%.",
      "It lowers lamotrigine by about 40%.",
      "",
      "It lowers lamotrigine by about 40%."
     ],
     "from": [
      "lamotrigine",
      "valproate",
      "carbamazepine",
      "phenytoin"
     ],
     "mk": "ms-mk-06"
    },
    {
     "id": "ms-q-03",
     "pool": "pre",
     "topic": "Pregnancy: Mood stabilizers",
     "kind": "fact",
     "stem": "Which of these four is rated highest for teratogenicity?",
     "options": [
      {
       "t": "Lamotrigine",
       "drug": "lamotrigine"
      },
      {
       "t": "Oxcarbazepine",
       "drug": "oxcarbazepine"
      },
      {
       "t": "Levetiracetam",
       "drug": "levetiracetam"
      },
      {
       "t": "Valproate (divalproex)",
       "drug": "valproate"
      }
     ],
     "answer": 3,
     "why": "Valproate is boxed for fetal harm.",
     "whyNot": [
      "Rated low.",
      "Rated low.",
      "Rated low.",
      ""
     ],
     "from": [
      "valproate",
      "lamotrigine",
      "oxcarbazepine",
      "levetiracetam"
     ],
     "mk": "ms-mk-05",
     "cmp": "teratogen"
    },
    {
     "id": "ms-q-04",
     "pool": "pre",
     "topic": "Lithium interactions: Mood stabilizers",
     "kind": "case",
     "stem": "A man on a steady dose of lithium starts taking a regular NSAID. What is expected?",
     "options": [
      {
       "t": "His lithium level rises"
      },
      {
       "t": "His lithium level falls"
      },
      {
       "t": "His lithium level is unchanged"
      },
      {
       "t": "His lithium level falls, then rises"
      }
     ],
     "answer": 0,
     "why": "NSAIDs, diuretics, ACE inhibitors and ARBs raise lithium levels.",
     "whyNot": [
      "",
      "NSAIDs raise the level.",
      "NSAIDs are a named interaction.",
      "NSAIDs raise the level."
     ],
     "from": [
      "lithium"
     ],
     "mk": "ms-mk-03"
    },
    {
     "id": "ms-q-05",
     "pool": "pre",
     "topic": "Genetic testing: Mood stabilizers",
     "kind": "fact",
     "stem": "Which genetic test comes before carbamazepine in people of at-risk ancestry?",
     "options": [
      {
       "t": "CYP2D6 genotype"
      },
      {
       "t": "HLA-B*1502"
      },
      {
       "t": "POLG mutation testing"
      },
      {
       "t": "HLA-B27 typing"
      }
     ],
     "answer": 1,
     "why": "HLA-B*1502 is linked to Stevens-Johnson syndrome and toxic epidermal necrolysis.",
     "whyNot": [
      "This concerns drug metabolism, not the skin reaction risk here.",
      "",
      "POLG disease matters for valproate.",
      "Not a test named for this drug."
     ],
     "from": [
      "carbamazepine",
      "valproate"
     ],
     "mk": "ms-mk-07"
    },
    {
     "id": "ms-q-06",
     "pool": "post",
     "topic": "Lithium levels: Mood stabilizers",
     "kind": "fact",
     "stem": "What maintenance range do the current lithium labels give?",
     "options": [
      {
       "t": "0.2 to 0.4 mEq/L"
      },
      {
       "t": "1.5 to 2.0 mEq/L"
      },
      {
       "t": "0.8 to 1.0 mEq/L"
      },
      {
       "t": "2.0 to 2.5 mEq/L"
      }
     ],
     "answer": 2,
     "why": "Current labels give 0.8 to 1.0 mEq/L for maintenance. NICE gives a lower target of 0.6 to 0.8 mmol/L. Local practice decides.",
     "whyNot": [
      "Below both the label and the NICE targets.",
      "Toxicity begins at 1.5 mEq/L.",
      "",
      "This is in the toxic range."
     ],
     "from": [
      "lithium"
     ],
     "mk": "ms-mk-01"
    },
    {
     "id": "ms-q-07",
     "pool": "post",
     "topic": "Lithium toxicity: Mood stabilizers",
     "kind": "case",
     "stem": "A woman on lithium has new vomiting and unsteadiness, but her level is within the usual range. What is the best reading?",
     "options": [
      {
       "t": "Toxicity is excluded by a level in range"
      },
      {
       "t": "Recheck only at the next routine visit"
      },
      {
       "t": "The dose can be raised, as the level allows"
      },
      {
       "t": "Toxicity is still possible, so assess her now"
      }
     ],
     "answer": 3,
     "why": "Toxicity can occur at a normal level. Do not rely on levels alone.",
     "whyNot": [
      "Toxicity can occur at a normal level.",
      "Symptoms need attention now.",
      "A dose rise could worsen toxicity.",
      ""
     ],
     "from": [
      "lithium"
     ],
     "mk": "ms-mk-02"
    },
    {
     "id": "ms-q-08",
     "pool": "post",
     "topic": "Lithium interactions: Mood stabilizers",
     "kind": "fact",
     "stem": "Which of these lowers lithium levels?",
     "options": [
      {
       "t": "Acetazolamide"
      },
      {
       "t": "A thiazide diuretic"
      },
      {
       "t": "An ACE inhibitor"
      },
      {
       "t": "Metronidazole"
      }
     ],
     "answer": 0,
     "why": "Acetazolamide, urea, xanthines and sodium bicarbonate lower levels.",
     "whyNot": [
      "",
      "Thiazides and most other diuretics raise lithium levels.",
      "It raises lithium levels.",
      "It raises lithium levels."
     ],
     "from": [
      "lithium"
     ],
     "mk": "ms-mk-03"
    },
    {
     "id": "ms-q-09",
     "pool": "post",
     "topic": "Lithium monitoring: Mood stabilizers",
     "kind": "case",
     "stem": "A man on lithium passes large amounts of urine and is always thirsty. Which lithium problem must be considered?",
     "options": [
      {
       "t": "Acute angle-closure glaucoma"
      },
      {
       "t": "Nephrogenic diabetes insipidus"
      },
      {
       "t": "Aplastic anaemia"
      },
      {
       "t": "Acute pancreatitis"
      }
     ],
     "answer": 1,
     "why": "Lithium can cause nephrogenic diabetes insipidus, which shows as passing a lot of urine and thirst. Kidney function and sodium are followed.",
     "whyNot": [
      "This is a topiramate and zonisamide warning.",
      "",
      "This is boxed for carbamazepine.",
      "This is boxed for valproate."
     ],
     "from": [
      "lithium"
     ],
     "mk": "ms-mk-04"
    },
    {
     "id": "ms-q-10",
     "pool": "post",
     "topic": "Pregnancy: Mood stabilizers",
     "kind": "case",
     "stem": "For a woman who could become pregnant, when is valproate used for bipolar mania?",
     "options": [
      {
       "t": "As first choice, as long as she takes folic acid every day"
      },
      {
       "t": "Whenever the trough level is kept within the target range"
      },
      {
       "t": "Only if other drugs failed, with effective contraception"
      },
      {
       "t": "Freely, as long as a pregnancy test is negative at the start"
      }
     ],
     "answer": 2,
     "why": "Valproate is boxed for neural tube defects, other malformations and lower IQ.",
     "whyNot": [
      "Folic acid may reduce risk but does not remove it.",
      "A level in range does not remove fetal risk.",
      "",
      "Contraception and failure of other drugs are both required."
     ],
     "from": [
      "valproate"
     ],
     "mk": "ms-mk-05"
    },
    {
     "id": "ms-q-11",
     "pool": "post",
     "topic": "Lamotrigine titration: Mood stabilizers",
     "kind": "case",
     "stem": "A woman with bipolar I disorder takes valproate. What is her lamotrigine dose in weeks 1 to 2?",
     "options": [
      {
       "t": "25 mg every day"
      },
      {
       "t": "50 mg every day"
      },
      {
       "t": "50 mg every other day"
      },
      {
       "t": "25 mg every other day"
      }
     ],
     "answer": 3,
     "why": "Valproate raises lamotrigine slightly more than 2-fold.",
     "whyNot": [
      "This is for neither valproate nor inducers.",
      "This is for inducers without valproate.",
      "No group in the table starts with this.",
      ""
     ],
     "from": [
      "lamotrigine"
     ],
     "mk": "ms-mk-06"
    },
    {
     "id": "ms-q-12",
     "pool": "post",
     "topic": "Enzyme induction: Mood stabilizers",
     "kind": "case",
     "stem": "A woman on an oestrogen-containing contraceptive starts carbamazepine. What is the main concern?",
     "options": [
      {
       "t": "The contraceptive may fail"
      },
      {
       "t": "The contraceptive level rises"
      },
      {
       "t": "Carbamazepine stops working"
      },
      {
       "t": "Nothing changes for either one"
      }
     ],
     "answer": 0,
     "why": "Carbamazepine lowers many drugs, hormonal contraceptives among them.",
     "whyNot": [
      "",
      "Carbamazepine is an inducer, so it lowers it.",
      "The named problem is the contraceptive.",
      "This is a named interaction."
     ],
     "from": [
      "carbamazepine"
     ],
     "mk": "ms-mk-07"
    },
    {
     "id": "ms-q-13",
     "pool": "post",
     "topic": "Sodium: Mood stabilizers",
     "kind": "case",
     "stem": "An older man on oxcarbazepine becomes confused. Which blood test matters most here?",
     "options": [
      {
       "t": "Serum calcium"
      },
      {
       "t": "Serum sodium"
      },
      {
       "t": "Liver enzymes"
      },
      {
       "t": "Serum bicarbonate"
      }
     ],
     "answer": 1,
     "why": "Hyponatraemia is the signature problem of oxcarbazepine, and older people need it watched.",
     "whyNot": [
      "Calcium is followed with lithium.",
      "",
      "Liver injury is not the signature problem of oxcarbazepine.",
      "This is followed with topiramate and zonisamide."
     ],
     "from": [
      "oxcarbazepine"
     ],
     "mk": "ms-mk-08"
    },
    {
     "id": "ms-q-14",
     "pool": "post",
     "topic": "Special features: Mood stabilizers",
     "kind": "fact",
     "stem": "Which of these carries a warning for new seizures in people without epilepsy while they are taking it?",
     "options": [
      {
       "t": "Gabapentin",
       "drug": "gabapentin"
      },
      {
       "t": "Zonisamide",
       "drug": "zonisamide"
      },
      {
       "t": "Tiagabine",
       "drug": "tiagabine"
      },
      {
       "t": "Levetiracetam",
       "drug": "levetiracetam"
      }
     ],
     "answer": 2,
     "why": "It has happened at doses as low as 4 mg a day, often with drugs that lower the seizure threshold.",
     "whyNot": [
      "With gabapentin, seizures are a risk of stopping abruptly.",
      "With zonisamide, seizures are a risk if it is stopped suddenly.",
      "",
      "It can worsen existing seizures."
     ],
     "from": [
      "tiagabine",
      "gabapentin",
      "zonisamide",
      "levetiracetam"
     ],
     "mk": "ms-mk-09"
    },
    {
     "id": "ms-q-15",
     "pool": "post",
     "topic": "Evidence: Mood stabilizers",
     "kind": "fact",
     "stem": "What do controlled trials say about verapamil for acute mania?",
     "options": [
      {
       "t": "As good as lithium"
      },
      {
       "t": "Better than valproate"
      },
      {
       "t": "Proven for maintenance"
      },
      {
       "t": "Not shown to work"
      }
     ],
     "answer": 3,
     "why": "Pooled small trials were no better than placebo.",
     "whyNot": [
      "Pooled trials did not even beat placebo.",
      "No advantage has been shown; pooled trials did not beat placebo.",
      "There are no controlled maintenance data.",
      ""
     ],
     "from": [
      "verapamil"
     ],
     "mk": "ms-mk-10"
    },
    {
     "id": "ms-q-16",
     "pool": "retest",
     "topic": "Lithium toxicity: Mood stabilizers",
     "kind": "fact",
     "stem": "Which treatment is preferred for severe lithium toxicity?",
     "options": [
      {
       "t": "Haemodialysis"
      },
      {
       "t": "A specific antidote"
      },
      {
       "t": "Activated charcoal alone"
      },
      {
       "t": "Waiting for the next level"
      }
     ],
     "answer": 0,
     "why": "There is no antidote. Haemodialysis is preferred for severe toxicity. Call for senior help and follow your hospital protocol.",
     "whyNot": [
      "",
      "There is no antidote.",
      "Haemodialysis is the preferred option for severe toxicity.",
      "Severe toxicity needs urgent care."
     ],
     "from": [
      "lithium"
     ],
     "mk": "ms-mk-02"
    },
    {
     "id": "ms-q-17",
     "pool": "retest",
     "topic": "Lithium dosing: Mood stabilizers",
     "kind": "fact",
     "stem": "At what level of kidney function does the US label say to avoid lithium?",
     "options": [
      {
       "t": "CrCl under 90 mL/min"
      },
      {
       "t": "CrCl under 30 mL/min"
      },
      {
       "t": "CrCl under 70 mL/min"
      },
      {
       "t": "CrCl under 50 mL/min"
      }
     ],
     "answer": 1,
     "why": "Lithium is cleared by the kidneys.",
     "whyNot": [
      "From 30 to 89 the label says start lower and go slowly.",
      "",
      "This is the halving point for topiramate.",
      "This is the halving point for eslicarbazepine."
     ],
     "from": [
      "lithium",
      "topiramate",
      "eslicarbazepine"
     ],
     "mk": "ms-mk-04"
    },
    {
     "id": "ms-q-18",
     "pool": "retest",
     "topic": "Cognition: Mood stabilizers",
     "kind": "fact",
     "stem": "Which of these four is rated highest for cognitive effects?",
     "options": [
      {
       "t": "Lamotrigine",
       "drug": "lamotrigine"
      },
      {
       "t": "Lithium",
       "drug": "lithium"
      },
      {
       "t": "Topiramate",
       "drug": "topiramate"
      },
      {
       "t": "Levetiracetam",
       "drug": "levetiracetam"
      }
     ],
     "answer": 2,
     "why": "Topiramate is linked to cognitive slowing.",
     "whyNot": [
      "Rated low.",
      "Rated low.",
      "",
      "Rated low."
     ],
     "from": [
      "topiramate",
      "lamotrigine",
      "lithium",
      "levetiracetam"
     ],
     "mk": "ms-mk-09",
     "cmp": "cognitive"
    },
    {
     "id": "ms-q-19",
     "pool": "retest",
     "topic": "Lamotrigine: Mood stabilizers",
     "kind": "case",
     "stem": "A man stopped lamotrigine several weeks ago, more than 5 half-lives. How is it restarted?",
     "options": [
      {
       "t": "Resume the old full dose"
      },
      {
       "t": "Resume at half the old dose"
      },
      {
       "t": "Double the old dose once"
      },
      {
       "t": "Titrate again from the start"
      }
     ],
     "answer": 3,
     "why": "A rash-related stop is different: do not restart unless the benefit clearly outweighs the risk.",
     "whyNot": [
      "Rash risk rises when the escalation is skipped.",
      "The rule is to start the titration again.",
      "This would be dangerous.",
      ""
     ],
     "from": [
      "lamotrigine"
     ],
     "mk": "ms-mk-06"
    },
    {
     "id": "ms-q-20",
     "pool": "retest",
     "topic": "Valproate: Mood stabilizers",
     "kind": "case",
     "stem": "A woman on valproate has abdominal pain, nausea and vomiting. Which boxed risk must be considered?",
     "options": [
      {
       "t": "Pancreatitis"
      },
      {
       "t": "Agranulocytosis"
      },
      {
       "t": "Skin necrolysis"
      },
      {
       "t": "Kidney stones"
      }
     ],
     "answer": 0,
     "why": "Pancreatitis on valproate can be fatal and haemorrhagic.",
     "whyNot": [
      "",
      "Boxed for carbamazepine, not valproate.",
      "Boxed for carbamazepine and lamotrigine.",
      "A topiramate and zonisamide risk, not a box."
     ],
     "from": [
      "valproate"
     ],
     "mk": "ms-mk-05"
    },
    {
     "id": "ms-q-21",
     "pool": "retest",
     "topic": "Gabapentinoids: Mood stabilizers",
     "kind": "case",
     "stem": "A man on pregabalin is also given an opioid. What is the most serious concern?",
     "options": [
      {
       "t": "Hypertensive crisis"
      },
      {
       "t": "Respiratory depression"
      },
      {
       "t": "Lithium toxicity"
      },
      {
       "t": "Low blood sodium"
      }
     ],
     "answer": 1,
     "why": "The risk also applies with other sedatives and lung disease.",
     "whyNot": [
      "Not a listed effect of this pair.",
      "",
      "Nothing says he takes lithium.",
      "The named concern is breathing."
     ],
     "from": [
      "pregabalin",
      "gabapentin"
     ],
     "mk": "ms-mk-09"
    },
    {
     "id": "ms-q-22",
     "pool": "retest",
     "topic": "Carbamazepine: Mood stabilizers",
     "kind": "fact",
     "stem": "Why can carbamazepine levels fall in the first weeks on an unchanged dose?",
     "options": [
      {
       "t": "It is cleared only by the kidneys"
      },
      {
       "t": "It stops being absorbed in the gut"
      },
      {
       "t": "It induces its own metabolism"
      },
      {
       "t": "It binds more tightly to protein"
      }
     ],
     "answer": 2,
     "why": "Autoinduction is complete in 3 to 5 weeks.",
     "whyNot": [
      "It is metabolised by CYP3A4.",
      "This is not described.",
      "",
      "This is not the reason given."
     ],
     "from": [
      "carbamazepine"
     ],
     "mk": "ms-mk-07"
    },
    {
     "id": "ms-q-23",
     "pool": "retest",
     "topic": "Safety: Mood stabilizers",
     "kind": "fact",
     "stem": "What is the boxed warning on nimodipine capsules?",
     "options": [
      {
       "t": "Never take them near a meal"
      },
      {
       "t": "Screen for HLA-B*1502 first"
      },
      {
       "t": "Check lithium levels weekly"
      },
      {
       "t": "Never give the contents IV"
      }
     ],
     "answer": 3,
     "why": "Deaths have followed parenteral use. The capsules are for the mouth or gut only.",
     "whyNot": [
      "They are taken away from meals, but that is not the box.",
      "That is the carbamazepine advice.",
      "Not a nimodipine warning.",
      ""
     ],
     "from": [
      "nimodipine"
     ],
     "mk": "ms-mk-10"
    }
   ],
   "monitoring": {
    "status": "reviewed",
    "reviewed": "2026-12-27",
    "tracks": [
     {
      "id": "lithium",
      "label": "Lithium",
      "title": "Lithium: levels and organs",
      "steps": [
       {
        "when": "Before starting",
        "what": "**Kidney function**, **thyroid**, **calcium**, pregnancy; ECG if cardiovascular risk (NHS SPS also lists BMI, blood count and electrolytes)"
       },
       {
        "when": "After starting or a dose change",
        "what": "**Level**, 12 hours after the last dose. Label: 3 days after starting, then until stable. NHS SPS: 1 week after, then weekly until stable"
       },
       {
        "when": "First year once stable",
        "what": "NHS SPS: level every **3 months**"
       },
       {
        "when": "Later",
        "what": "NHS SPS: level, kidney function, calcium, thyroid, electrolytes and weight every **3 to 6 months**"
       },
       {
        "when": "Thyroid (label)",
        "what": "Before starting, at **3 months**, then every 6 to 12 months"
       },
       {
        "when": "Interacting drug, illness or change in activity",
        "what": "**Re-check the level**"
       }
      ],
      "note": "NHS SPS asks for checks at least every 3 months in some groups, such as age 65 or over, interacting drugs, or a last level of 0.8 mmol/L or above. Avoid lithium if Brugada syndrome is present or suspected. Toxicity can occur at a normal level.",
      "from": [
       "lithium"
      ]
     },
     {
      "id": "valproate",
      "label": "Valproate",
      "title": "Valproate: liver, blood and pancreas",
      "steps": [
       {
        "when": "Before starting",
        "what": "**Liver tests**, blood count with **platelets**, coagulation tests, pregnancy status and contraception"
       },
       {
        "when": "First 6 months",
        "what": "**Liver tests frequently**"
       },
       {
        "when": "Periodically",
        "what": "Blood count, coagulation and liver tests"
       },
       {
        "when": "Lethargy, vomiting or mental change",
        "what": "**Ammonia**"
       },
       {
        "when": "Abdominal pain, nausea or vomiting",
        "what": "Think of **pancreatitis**"
       },
       {
        "when": "Levels, as needed",
        "what": "Mania trough 50 to 125 mcg/mL (delayed release). The risk of low platelets rises significantly at troughs of 110 mcg/mL or more in women, 135 or more in men"
       }
      ],
      "from": [
       "valproate"
      ]
     },
     {
      "id": "cbz",
      "label": "Carbamazepine and relatives",
      "title": "Carbamazepine, oxcarbazepine and eslicarbazepine",
      "steps": [
       {
        "when": "Before carbamazepine",
        "what": "**HLA-B*1502** in at-risk ancestry; blood count with platelets; liver tests, urinalysis, BUN, **sodium**, cholesterol, thyroid, eye examination"
       },
       {
        "when": "During carbamazepine",
        "what": "Blood count and the same tests periodically; watch for rash, fever, bruising, sore throat"
       },
       {
        "when": "Oxcarbazepine",
        "what": "**Serum sodium** in maintenance, especially in older adults, with symptoms or other sodium-lowering drugs. Consider HLA-B*1502 testing in at-risk ancestry"
       },
       {
        "when": "Eslicarbazepine",
        "what": "**Sodium** with symptoms or more seizures; kidney function (sets the dose); liver tests if symptoms"
       },
       {
        "when": "Any of the three",
        "what": "Review **contraception**"
       }
      ],
      "note": "The Tegretol label gives a usual carbamazepine range of 4 to 12 mcg/mL. The dose predicts the level poorly.",
      "from": [
       "carbamazepine",
       "oxcarbazepine",
       "eslicarbazepine"
      ]
     },
     {
      "id": "lamotrigine",
      "label": "Lamotrigine",
      "title": "Lamotrigine: rash watch",
      "steps": [
       {
        "when": "Every titration step",
        "what": "**Check for rash**. Report rash, fever or mouth sores at once"
       },
       {
        "when": "First sign of rash",
        "what": "**Stop**, unless clearly not drug-related"
       },
       {
        "when": "Oestrogen contraceptive started or stopped, or pregnancy",
        "what": "**Reassess the dose**"
       },
       {
        "when": "During treatment",
        "what": "Mood and suicidal thoughts; heart rhythm in heart disease; fever with rash and organ signs (haemophagocytic lymphohistiocytosis)"
       }
      ],
      "note": "No routine laboratory tests or levels are required.",
      "from": [
       "lamotrigine"
      ]
     },
     {
      "id": "pregnancy",
      "label": "Pregnancy potential",
      "title": "Pregnancy and contraception",
      "steps": [
       {
        "when": "Before starting",
        "what": "**Pregnancy status and contraception**, above all with valproate"
       },
       {
        "when": "Carbamazepine, oxcarbazepine, eslicarbazepine, phenytoin, topiramate",
        "what": "Hormonal contraception may be **weakened** (topiramate: more likely above 200 mg a day)"
       },
       {
        "when": "Lamotrigine and oxcarbazepine in pregnancy",
        "what": "Levels may **fall**; monitor, also after birth"
       },
       {
        "when": "Levetiracetam in pregnancy",
        "what": "Levels can fall, especially in the third trimester"
       },
       {
        "when": "Lithium in pregnancy",
        "what": "Monitor levels. Consider **fetal echocardiography** at 16 to 20 weeks after first-trimester exposure. Decrease or stop 2 to 3 days before delivery. Breastfeeding is not recommended"
       }
      ],
      "note": "These are study points. Pregnancy decisions need the full entry and specialist advice.",
      "from": [
       "valproate",
       "carbamazepine",
       "oxcarbazepine",
       "eslicarbazepine",
       "phenytoin",
       "topiramate",
       "lamotrigine",
       "levetiracetam",
       "lithium"
      ]
     },
     {
      "id": "others",
      "label": "Other drugs",
      "title": "Other anticonvulsants and verapamil",
      "head": [
       "Drug",
       "What to follow"
      ],
      "steps": [
       {
        "when": "Topiramate and zonisamide",
        "what": "**Serum bicarbonate** at baseline and periodically; sudden blurred vision or eye pain is urgent"
       },
       {
        "when": "Cannabidiol",
        "what": "**ALT, AST, bilirubin** before starting, at 1, 3 and 6 months, then periodically"
       },
       {
        "when": "Gabapentin and pregabalin",
        "what": "Kidney function for dosing; **sedation and breathing**; signs of misuse"
       },
       {
        "when": "Levetiracetam",
        "what": "**Irritability, aggression, psychosis** and suicidal thoughts; ask family"
       },
       {
        "when": "Phenytoin",
        "what": "**Levels** (total 10 to 20 mcg/mL); unbound level if albumin is low. Toxicity guide: nystagmus near 20, ataxia near 30, slurred speech and lethargy above 40 mcg/mL"
       },
       {
        "when": "Verapamil",
        "what": "Blood pressure, heart rate and **ECG (PR interval)**; signs of heart failure"
       }
      ],
      "from": [
       "topiramate",
       "zonisamide",
       "cannabidiol",
       "gabapentin",
       "pregabalin",
       "levetiracetam",
       "phenytoin",
       "verapamil"
      ]
     }
    ],
    "questions": [
     {
      "id": "ms-mon-1",
      "pool": "part",
      "topic": "Monitoring: Mood stabilizers",
      "kind": "fact",
      "stem": "How often does the lithium label ask for thyroid tests after the 3-month check?",
      "options": [
       {
        "t": "Every 2 weeks"
       },
       {
        "t": "Every 6 to 12 months"
       },
       {
        "t": "Every 5 years"
       },
       {
        "t": "Only with symptoms"
       }
      ],
      "answer": 1,
      "why": "Thyroid tests are done before starting, at 3 months, then every 6 to 12 months.",
      "whyNot": [
       "",
       "",
       "",
       ""
      ],
      "from": [
       "lithium"
      ]
     },
     {
      "id": "ms-mon-2",
      "pool": "part",
      "topic": "Monitoring: Mood stabilizers",
      "kind": "fact",
      "stem": "In which period are frequent liver tests most important on valproate?",
      "options": [
       {
        "t": "The second year"
       },
       {
        "t": "After 5 years"
       },
       {
        "t": "The first 6 months"
       },
       {
        "t": "Only after stopping"
       }
      ],
      "answer": 2,
      "why": "Liver failure is mostly in the first 6 months.",
      "whyNot": [
       "",
       "",
       "",
       ""
      ],
      "from": [
       "valproate"
      ]
     },
     {
      "id": "ms-mon-3",
      "pool": "part",
      "topic": "Monitoring: Mood stabilizers",
      "kind": "case",
      "stem": "A woman on valproate becomes lethargic and starts vomiting. Which test should be checked?",
      "options": [
       {
        "t": "Serum calcium"
       },
       {
        "t": "HLA-B*1502"
       },
       {
        "t": "Bicarbonate"
       },
       {
        "t": "Ammonia"
       }
      ],
      "answer": 3,
      "why": "Hyperammonaemia can occur. Liver and pancreas problems also need thought.",
      "whyNot": [
       "",
       "",
       "",
       ""
      ],
      "from": [
       "valproate"
      ]
     },
     {
      "id": "ms-mon-4",
      "pool": "part",
      "topic": "Monitoring: Mood stabilizers",
      "kind": "fact",
      "stem": "Which blood test is done before starting carbamazepine because of its boxed warning?",
      "options": [
       {
        "t": "A complete blood count"
       },
       {
        "t": "A serum calcium level"
       },
       {
        "t": "A serum prolactin level"
       },
       {
        "t": "A fasting insulin level"
       }
      ],
      "answer": 0,
      "why": "Carbamazepine is boxed for aplastic anaemia and agranulocytosis.",
      "whyNot": [
       "",
       "",
       "",
       ""
      ],
      "from": [
       "carbamazepine"
      ]
     },
     {
      "id": "ms-mon-5",
      "pool": "part",
      "topic": "Monitoring: Mood stabilizers",
      "kind": "fact",
      "stem": "What routine laboratory tests does lamotrigine require?",
      "options": [
       {
        "t": "Weekly blood counts"
       },
       {
        "t": "None"
       },
       {
        "t": "Monthly drug levels"
       },
       {
        "t": "Yearly thyroid tests"
       }
      ],
      "answer": 1,
      "why": "Watch the skin instead, at every titration step.",
      "whyNot": [
       "",
       "",
       "",
       ""
      ],
      "from": [
       "lamotrigine"
      ]
     },
     {
      "id": "ms-mon-6",
      "pool": "part",
      "topic": "Monitoring: Mood stabilizers",
      "kind": "fact",
      "stem": "Which test is followed with both topiramate and zonisamide?",
      "options": [
       {
        "t": "Serum lithium"
       },
       {
        "t": "Serum prolactin"
       },
       {
        "t": "Serum bicarbonate"
       },
       {
        "t": "Serum ferritin"
       }
      ],
      "answer": 2,
      "why": "Both inhibit carbonic anhydrase and can cause metabolic acidosis.",
      "whyNot": [
       "",
       "",
       "",
       ""
      ],
      "from": [
       "topiramate",
       "zonisamide"
      ]
     }
    ]
   },
   "interactions": {
    "status": "reviewed",
    "reviewed": "2026-12-27",
    "lead": "The pairs worth knowing by heart. Every drug page has the full list.",
    "pairs": [
     {
      "a": "Lithium",
      "b": "NSAIDs, diuretics, ACE inhibitors, ARBs or metronidazole",
      "text": "Lithium levels **rise**, which can cause toxicity. Re-check the level.",
      "dir": "up",
      "from": [
       "lithium"
      ]
     },
     {
      "a": "Lithium",
      "b": "acetazolamide, xanthines, urea or sodium bicarbonate",
      "text": "Lithium levels **fall**. SGLT2 inhibitors may lower them too.",
      "dir": "down",
      "from": [
       "lithium"
      ]
     },
     {
      "a": "Lithium",
      "b": "antipsychotics or serotonergic drugs",
      "text": "**Neurotoxicity** and neuroleptic malignant syndrome with antipsychotics; **serotonin syndrome** with serotonergic drugs.",
      "dir": "risk",
      "from": [
       "lithium"
      ]
     },
     {
      "a": "Lithium",
      "b": "verapamil or carbamazepine",
      "text": "**Neurotoxicity**. With verapamil the level may rise, fall or stay the same, so a level alone does not reassure.",
      "dir": "risk",
      "from": [
       "lithium",
       "verapamil",
       "carbamazepine"
      ]
     },
     {
      "a": "Lamotrigine",
      "b": "valproate",
      "text": "Lamotrigine rises slightly more than **2-fold**, and rash risk rises. Use the valproate column of the titration table.",
      "dir": "up",
      "from": [
       "lamotrigine",
       "valproate"
      ]
     },
     {
      "a": "Lamotrigine",
      "b": "oestrogen-containing contraceptives",
      "text": "Lamotrigine falls by about **50%**. It may roughly double in the pill-free week.",
      "dir": "down",
      "from": [
       "lamotrigine"
      ]
     },
     {
      "a": "Lamotrigine",
      "b": "carbamazepine, phenytoin, phenobarbital or primidone",
      "text": "Lamotrigine falls by about **40%**. The titration table has its own inducer column.",
      "dir": "down",
      "from": [
       "lamotrigine"
      ]
     },
     {
      "a": "Carbamazepine, oxcarbazepine or eslicarbazepine",
      "b": "hormonal contraceptives",
      "text": "All three **weaken** hormonal contraceptives, carbamazepine included, so do not rely on them alone. The oxcarbazepine and eslicarbazepine labels advise non-hormonal contraception.",
      "dir": "down",
      "from": [
       "carbamazepine",
       "oxcarbazepine",
       "eslicarbazepine"
      ]
     },
     {
      "a": "Carbamazepine",
      "b": "aripiprazole or clozapine",
      "text": "Carbamazepine lowers them. **Double the aripiprazole dose** when carbamazepine is added (label advice). Clozapine levels may fall.",
      "dir": "down",
      "from": [
       "carbamazepine"
      ]
     },
     {
      "a": "Carbamazepine",
      "b": "macrolides, azoles, verapamil, diltiazem or grapefruit juice",
      "text": "CYP3A4 inhibitors **raise** carbamazepine.",
      "dir": "up",
      "from": [
       "carbamazepine",
       "verapamil"
      ]
     },
     {
      "a": "Carbamazepine",
      "b": "an MAOI",
      "text": "**Contraindicated**, also within 14 days of an MAOI.",
      "dir": "no",
      "from": [
       "carbamazepine"
      ]
     },
     {
      "a": "Valproate",
      "b": "carbapenem antibiotics",
      "text": "Valproate falls to **subtherapeutic** levels.",
      "dir": "down",
      "from": [
       "valproate"
      ]
     },
     {
      "a": "Valproate",
      "b": "topiramate",
      "text": "**Hyperammonaemia** and encephalopathy.",
      "dir": "risk",
      "from": [
       "valproate",
       "topiramate"
      ]
     },
     {
      "a": "Gabapentin or pregabalin",
      "b": "opioids and other sedatives",
      "text": "**Respiratory depression**, which can be fatal.",
      "dir": "risk",
      "from": [
       "gabapentin",
       "pregabalin"
      ]
     },
     {
      "a": "Verapamil",
      "b": "beta-blockers",
      "text": "Added **slow pulse, heart block** and weaker contraction.",
      "dir": "risk",
      "from": [
       "verapamil"
      ]
     },
     {
      "a": "Cannabidiol",
      "b": "valproate or clobazam",
      "text": "More **liver enzyme rises** with valproate. The active metabolite of clobazam rises about **3-fold**.",
      "dir": "risk",
      "from": [
       "cannabidiol"
      ]
     }
    ],
    "questions": [
     {
      "id": "ms-int-1",
      "pool": "part",
      "topic": "Interactions: Mood stabilizers",
      "kind": "case",
      "stem": "A man on lithium is started on a diuretic. What happens to the lithium level?",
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
        "t": "It becomes unmeasurable"
       }
      ],
      "answer": 1,
      "why": "Diuretics are listed as raising lithium levels.",
      "whyNot": [
       "",
       "",
       "",
       ""
      ],
      "from": [
       "lithium"
      ]
     },
     {
      "id": "ms-int-2",
      "pool": "part",
      "topic": "Interactions: Mood stabilizers",
      "kind": "fact",
      "stem": "What does a carbapenem antibiotic do to valproate levels?",
      "options": [
       {
        "t": "Raises them sharply"
       },
       {
        "t": "Leaves them unchanged"
       },
       {
        "t": "Drops them sharply"
       },
       {
        "t": "Doubles the free level"
       }
      ],
      "answer": 2,
      "why": "Levels can fall below the therapeutic range.",
      "whyNot": [
       "",
       "",
       "",
       ""
      ],
      "from": [
       "valproate"
      ]
     },
     {
      "id": "ms-int-3",
      "pool": "part",
      "topic": "Interactions: Mood stabilizers",
      "kind": "case",
      "stem": "A woman on lamotrigine stops her oestrogen-containing pill. What can happen to the lamotrigine level?",
      "options": [
       {
        "t": "It falls"
       },
       {
        "t": "It stays the same"
       },
       {
        "t": "It drops to zero"
       },
       {
        "t": "It rises"
       }
      ],
      "answer": 3,
      "why": "The pill lowers lamotrigine by about half, so stopping it lets the level rise. The maintenance dose may need to fall.",
      "whyNot": [
       "",
       "",
       "",
       ""
      ],
      "from": [
       "lamotrigine"
      ]
     },
     {
      "id": "ms-int-4",
      "pool": "part",
      "topic": "Interactions: Mood stabilizers",
      "kind": "fact",
      "stem": "Carbamazepine is added to an antipsychotic. For which one does the label advice say to double the dose?",
      "options": [
       {
        "t": "Aripiprazole"
       },
       {
        "t": "Haloperidol"
       },
       {
        "t": "Clozapine"
       },
       {
        "t": "Quetiapine"
       }
      ],
      "answer": 0,
      "why": "Carbamazepine is a strong inducer. No clozapine figure is given.",
      "whyNot": [
       "",
       "",
       "",
       ""
      ],
      "from": [
       "carbamazepine"
      ]
     },
     {
      "id": "ms-int-5",
      "pool": "part",
      "topic": "Interactions: Mood stabilizers",
      "kind": "fact",
      "stem": "Which pair adds a risk of high ammonia?",
      "options": [
       {
        "t": "Lithium and ibuprofen"
       },
       {
        "t": "Valproate and topiramate"
       },
       {
        "t": "Lamotrigine and the pill"
       },
       {
        "t": "Gabapentin and antacids"
       }
      ],
      "answer": 1,
      "why": "The pair can cause hyperammonaemia and encephalopathy.",
      "whyNot": [
       "",
       "",
       "",
       ""
      ],
      "from": [
       "valproate",
       "topiramate"
      ]
     },
     {
      "id": "ms-int-6",
      "pool": "part",
      "topic": "Interactions: Mood stabilizers",
      "kind": "case",
      "stem": "A man on carbamazepine is given clarithromycin, a macrolide. What is the risk?",
      "options": [
       {
        "t": "Loss of seizure control"
       },
       {
        "t": "Lithium-like tremor only"
       },
       {
        "t": "Carbamazepine toxicity"
       },
       {
        "t": "No interaction at all"
       }
      ],
      "answer": 2,
      "why": "Macrolides inhibit CYP3A4 and raise carbamazepine.",
      "whyNot": [
       "",
       "",
       "",
       ""
      ],
      "from": [
       "carbamazepine"
      ]
     }
    ]
   },
   "special": {
    "status": "reviewed",
    "reviewed": "2026-12-27",
    "cols": [
     {
      "id": "kidney",
      "label": "Kidney",
      "cats": [
       {
        "label": "Avoid when function is low",
        "drugs": {
         "lithium": "Avoid if CrCl is under 30. From 30 to 89, start lower",
         "zonisamide": "Avoid if eGFR is below 50"
        }
       },
       {
        "label": "Dose by kidney function",
        "drugs": {
         "oxcarbazepine": "CrCl under 30: half the starting dose",
         "eslicarbazepine": "CrCl under 50: halve all doses",
         "gabapentin": "Dose by CrCl",
         "pregabalin": "Dose by CrCl",
         "levetiracetam": "Dose by CrCl",
         "topiramate": "Halve if CrCl is under 70"
        }
       },
       {
        "label": "Caution, no dose figure",
        "drugs": {
         "lamotrigine": "Caution in severe impairment; lower maintenance doses may work",
         "phenytoin": "Monitor unbound levels",
         "verapamil": "Use with caution and monitor",
         "isradipine": "Exposure higher in mild to moderate impairment"
        }
       },
       {
        "label": "No dose change",
        "drugs": {
         "tiagabine": "Similar levels, even on haemodialysis",
         "amlodipine": "Usual dose"
        }
       },
       {
        "label": "No dosing guidance",
        "drugs": {
         "valproate": "No dose figures stated",
         "carbamazepine": "Monitor urinalysis and BUN",
         "cannabidiol": "No adjustment established",
         "nimodipine": ""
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
         "valproate": "Hepatic disease or significant dysfunction"
        }
       },
       {
        "label": "Lower dose given or suggested",
        "drugs": {
         "lamotrigine": "Moderate to severe: about 25% lower; about 50% with severe ascites",
         "cannabidiol": "Moderate and severe",
         "nimodipine": "Cirrhosis: halve the dose",
         "verapamil": "Severe: about 30% of the usual dose",
         "amlodipine": "Start 2.5 mg",
         "carbamazepine": "Equetro: consider lower. Stop if dysfunction develops",
         "tiagabine": "Moderate: lower doses or longer intervals may be needed"
        }
       },
       {
        "label": "Not recommended if severe",
        "drugs": {
         "eslicarbazepine": "No change if mild or moderate"
        }
       },
       {
        "label": "Caution, no dose figure",
        "drugs": {
         "phenytoin": "Toxicity may appear early; monitor unbound levels. Never restart after phenytoin liver injury",
         "topiramate": "Clearance falls in moderate to severe impairment",
         "zonisamide": "Not studied",
         "isradipine": "Exposure about 52% higher; start 2.5 mg twice daily, the usual start"
        }
       },
       {
        "label": "No change needed or expected",
        "drugs": {
         "lithium": "Not metabolised",
         "gabapentin": "Not metabolised",
         "levetiracetam": "Does not depend on liver CYP",
         "oxcarbazepine": "Mild to moderate. XR not recommended if severe"
        }
       },
       {
        "label": "No dosing guidance",
        "drugs": {
         "pregabalin": "Excreted unchanged"
        }
       }
      ]
     },
     {
      "id": "older",
      "label": "Older adults",
      "shared": "The rows show what each entry says about older adults.",
      "cats": [
       {
        "label": "Start lower or go carefully",
        "drugs": {
         "lithium": "Low end of the range",
         "valproate": "Lower start; watch somnolence",
         "lamotrigine": "Low end of the range",
         "oxcarbazepine": "Consider 300 or 450 mg a day; monitor sodium",
         "zonisamide": "Low end of the range",
         "cannabidiol": "Low end of the range",
         "phenytoin": "Lower or less frequent doses may be needed",
         "amlodipine": "Start 2.5 mg",
         "nimodipine": "Levels about 2-fold higher",
         "verapamil": "Start low"
        }
       },
       {
        "label": "Dose by kidney function",
        "drugs": {
         "eslicarbazepine": "",
         "gabapentin": "More caution",
         "pregabalin": "More dizziness and balance problems in fibromyalgia trials",
         "levetiracetam": ""
        }
       },
       {
        "label": "No lower start given",
        "drugs": {
         "isradipine": "Exposure about 40% higher; 2.5 mg twice daily"
        }
       },
       {
        "label": "No dosing guidance",
        "drugs": {
         "carbamazepine": "Greater risk of hyponatraemia, confusion and agitation",
         "topiramate": "Few studied; clearance lower",
         "tiagabine": "Very few studied"
        }
       }
      ]
     },
     {
      "id": "children",
      "label": "Under 18",
      "shared": "A labelled use in children for seizures is not approval for a psychiatric use.",
      "cats": [
       {
        "label": "Labelled for bipolar disorder",
        "drugs": {
         "lithium": "Age 7 and over; not established under 7"
        }
       },
       {
        "label": "Labelled for another use only",
        "drugs": {
         "valproate": "Epilepsy. Higher liver risk under 2",
         "carbamazepine": "Epilepsy. Bipolar use not established",
         "lamotrigine": "Epilepsy from 2. Rash more common",
         "oxcarbazepine": "Seizures: monotherapy from 4, adjunct from 2",
         "eslicarbazepine": "Seizures from 4",
         "gabapentin": "Seizures from 3",
         "pregabalin": "Seizures from 1 month",
         "levetiracetam": "Seizures from 1 month. More behaviour effects",
         "topiramate": "Seizures from 2; migraine from 12",
         "tiagabine": "Seizures from 12",
         "zonisamide": "Oral suspension from 16; not established under 16",
         "cannabidiol": "Named epilepsy syndromes from 1",
         "phenytoin": "Weight-based seizure dosing",
         "amlodipine": "Hypertension from 6"
        }
       },
       {
        "label": "Not established",
        "drugs": {
         "isradipine": "",
         "nimodipine": "",
         "verapamil": "Oral use. IV has caused severe effects in infants"
        }
       }
      ]
     },
     {
      "id": "pregnancy",
      "label": "Pregnancy",
      "shared": "Read the full entry before drawing any conclusion. The rows group what each one says.",
      "cats": [
       {
        "label": "Fetal harm reported in people",
        "drugs": {
         "valproate": "Neural tube defects and lower IQ; boxed",
         "carbamazepine": "Spina bifida and other malformations",
         "phenytoin": "Clefts, heart defects, hydantoin syndrome",
         "topiramate": "Oral clefts and small babies",
         "lithium": "Cardiac risk probably small; fetal echocardiography to consider"
        }
       },
       {
        "label": "Only if benefit outweighs risk, or clearly needed",
        "drugs": {
         "isradipine": "No adequate human studies",
         "tiagabine": "Harm in animals",
         "verapamil": "Crosses the placenta",
         "pregabalin": "UK: avoid unless clearly needed. Possible small rise in defects"
        }
       },
       {
        "label": "Human registry or cohort data",
        "drugs": {
         "lamotrigine": "Major malformations 2.2% in one registry. Levels may fall",
         "oxcarbazepine": "No increase in major malformations",
         "levetiracetam": "No link with major defects. Levels can fall",
         "gabapentin": "No clear rise in major malformations"
        }
       },
       {
        "label": "No or too few human data",
        "drugs": {
         "eslicarbazepine": "Harm in animals",
         "zonisamide": "Harm in animals; contraception advised",
         "cannabidiol": "Harm in animals",
         "amlodipine": "Limited data",
         "nimodipine": "Harm in animals"
        }
       }
      ]
     }
    ]
   },
   "cases": {
    "status": "reviewed",
    "reviewed": "2026-12-27",
    "note": "A study question about drug profiles. It is not a treatment recommendation.",
    "questions": [
     {
      "id": "ms-case-01",
      "pool": "part",
      "topic": "Profiles: Mood stabilizers",
      "kind": "case",
      "stem": "A 29-year-old man is worried about gaining weight. Looking only at weight gain, which of these four is rated lowest?",
      "options": [
       {
        "t": "Lithium",
        "drug": "lithium"
       },
       {
        "t": "Pregabalin",
        "drug": "pregabalin"
       },
       {
        "t": "Valproate (divalproex)",
        "drug": "valproate"
       },
       {
        "t": "Lamotrigine",
        "drug": "lamotrigine"
       }
      ],
      "answer": 3,
      "why": "**Lamotrigine** is rated none or minimal for weight gain. Its labelled bipolar use is maintenance, not acute episodes.",
      "whyNot": [
       "Rated moderate.",
       "Rated moderate.",
       "Rated moderate.",
       ""
      ],
      "cmp": "weight",
      "from": [
       "lithium",
       "pregabalin",
       "valproate",
       "lamotrigine"
      ]
     },
     {
      "id": "ms-case-02",
      "pool": "part",
      "topic": "Profiles: Mood stabilizers",
      "kind": "case",
      "stem": "A 35-year-old man once had a severe drug rash. Looking only at serious rash, which of these four is rated lowest?",
      "options": [
       {
        "t": "Carbamazepine",
        "drug": "carbamazepine"
       },
       {
        "t": "Lamotrigine",
        "drug": "lamotrigine"
       },
       {
        "t": "Valproate (divalproex)",
        "drug": "valproate"
       },
       {
        "t": "Phenytoin",
        "drug": "phenytoin"
       }
      ],
      "answer": 2,
      "why": "**Valproate (divalproex)** is rated low for serious rash. It has its own boxed warnings, and serious skin reactions are still listed.",
      "whyNot": [
       "Rated high.",
       "Rated high.",
       "",
       "Rated high."
      ],
      "cmp": "rash",
      "from": [
       "carbamazepine",
       "lamotrigine",
       "valproate",
       "phenytoin"
      ]
     },
     {
      "id": "ms-case-03",
      "pool": "part",
      "topic": "Profiles: Mood stabilizers",
      "kind": "case",
      "stem": "A 58-year-old man already has reduced kidney function. Looking only at renal or electrolyte effects, which of these four is rated highest?",
      "options": [
       {
        "t": "Valproate (divalproex)",
        "drug": "valproate"
       },
       {
        "t": "Lithium",
        "drug": "lithium"
       },
       {
        "t": "Lamotrigine",
        "drug": "lamotrigine"
       },
       {
        "t": "Gabapentin",
        "drug": "gabapentin"
       }
      ],
      "answer": 1,
      "why": "**Lithium** is rated high for renal or electrolyte effects.",
      "whyNot": [
       "Rated none or minimal.",
       "",
       "Rated none or minimal.",
       "Rated none or minimal."
      ],
      "cmp": "renal",
      "from": [
       "valproate",
       "lithium",
       "lamotrigine",
       "gabapentin"
      ]
     },
     {
      "id": "ms-case-04",
      "pool": "part",
      "topic": "Profiles: Mood stabilizers",
      "kind": "case",
      "stem": "A team is reviewing four drugs for a woman with abnormal liver tests. Looking only at liver toxicity, which of these four is rated highest?",
      "options": [
       {
        "t": "Valproate (divalproex)",
        "drug": "valproate"
       },
       {
        "t": "Lithium",
        "drug": "lithium"
       },
       {
        "t": "Gabapentin",
        "drug": "gabapentin"
       },
       {
        "t": "Lamotrigine",
        "drug": "lamotrigine"
       }
      ],
      "answer": 0,
      "why": "**Valproate (divalproex)** is rated high for liver toxicity.",
      "whyNot": [
       "",
       "Rated none or minimal.",
       "Rated none or minimal.",
       "Rated low."
      ],
      "cmp": "liver",
      "from": [
       "valproate",
       "lithium",
       "gabapentin",
       "lamotrigine"
      ]
     },
     {
      "id": "ms-case-05",
      "pool": "part",
      "topic": "Profiles: Mood stabilizers",
      "kind": "case",
      "stem": "A 66-year-old man takes many other medicines. Looking only at drug interactions, which of these four is rated lowest?",
      "options": [
       {
        "t": "Lithium",
        "drug": "lithium"
       },
       {
        "t": "Carbamazepine",
        "drug": "carbamazepine"
       },
       {
        "t": "Valproate (divalproex)",
        "drug": "valproate"
       },
       {
        "t": "Levetiracetam",
        "drug": "levetiracetam"
       }
      ],
      "answer": 3,
      "why": "**Levetiracetam** is rated none or minimal for drug interactions. Its mood evidence is very limited, and behaviour reactions need watching.",
      "whyNot": [
       "Rated high.",
       "Rated high.",
       "Rated high.",
       ""
      ],
      "cmp": "interact",
      "from": [
       "lithium",
       "carbamazepine",
       "valproate",
       "levetiracetam"
      ]
     },
     {
      "id": "ms-case-06",
      "pool": "part",
      "topic": "Profiles: Mood stabilizers",
      "kind": "case",
      "stem": "A team is comparing pregnancy risk for a 27-year-old woman. Looking only at teratogenicity, which of these four is rated lowest?",
      "options": [
       {
        "t": "Valproate (divalproex)",
        "drug": "valproate"
       },
       {
        "t": "Carbamazepine",
        "drug": "carbamazepine"
       },
       {
        "t": "Lamotrigine",
        "drug": "lamotrigine"
       },
       {
        "t": "Topiramate",
        "drug": "topiramate"
       }
      ],
      "answer": 2,
      "why": "**Lamotrigine** is rated low for teratogenicity. Low is not the same as none.",
      "whyNot": [
       "Rated high.",
       "Rated high.",
       "",
       "Rated high."
      ],
      "cmp": "teratogen",
      "from": [
       "valproate",
       "carbamazepine",
       "lamotrigine",
       "topiramate"
      ]
     },
     {
      "id": "ms-case-07",
      "pool": "part",
      "topic": "Profiles: Mood stabilizers",
      "kind": "case",
      "stem": "A 44-year-old woman has had a low white cell count before. Looking only at blood dyscrasias, which of these four is rated highest?",
      "options": [
       {
        "t": "Lithium",
        "drug": "lithium"
       },
       {
        "t": "Carbamazepine",
        "drug": "carbamazepine"
       },
       {
        "t": "Lamotrigine",
        "drug": "lamotrigine"
       },
       {
        "t": "Topiramate",
        "drug": "topiramate"
       }
      ],
      "answer": 1,
      "why": "**Carbamazepine** is rated high for blood dyscrasias.",
      "whyNot": [
       "Rated none or minimal.",
       "",
       "Rated low.",
       "Rated none or minimal."
      ],
      "cmp": "blood",
      "from": [
       "lithium",
       "carbamazepine",
       "lamotrigine",
       "topiramate"
      ]
     },
     {
      "id": "ms-case-08",
      "pool": "part",
      "topic": "Profiles: Mood stabilizers",
      "kind": "case",
      "stem": "A team is comparing how sleepy four drugs tend to make people. Looking only at sedation, which of these four is rated highest?",
      "options": [
       {
        "t": "Cannabidiol",
        "drug": "cannabidiol"
       },
       {
        "t": "Lithium",
        "drug": "lithium"
       },
       {
        "t": "Lamotrigine",
        "drug": "lamotrigine"
       },
       {
        "t": "Verapamil",
        "drug": "verapamil"
       }
      ],
      "answer": 0,
      "why": "**Cannabidiol** is rated high for sedation. Sedation is much more marked when it is combined with clobazam.",
      "whyNot": [
       "",
       "Rated low.",
       "Rated low.",
       "Rated low."
      ],
      "cmp": "sedation",
      "from": [
       "cannabidiol",
       "lithium",
       "lamotrigine",
       "verapamil"
      ]
     }
    ]
   },
   "mnemonics": {
    "status": "reviewed",
    "reviewed": "2026-12-27",
    "items": [
     {
      "id": "ms-mn-1",
      "kind": "app",
      "title": "Common drugs that raise lithium",
      "phrase": "NADA",
      "letters": [
       [
        "N",
        "NSAIDs"
       ],
       [
        "A",
        "ACE inhibitors"
       ],
       [
        "D",
        "Diuretics"
       ],
       [
        "A",
        "ARBs"
       ]
      ],
      "note": "Nitroimidazoles such as metronidazole raise it too.",
      "from": [
       "lithium"
      ]
     },
     {
      "id": "ms-mn-2",
      "kind": "app",
      "title": "Lithium: three organ checks besides the level",
      "phrase": "Keep Testing Carefully",
      "letters": [
       [
        "K",
        "Kidney function"
       ],
       [
        "T",
        "Thyroid"
       ],
       [
        "C",
        "Calcium"
       ]
      ],
      "from": [
       "lithium"
      ]
     },
     {
      "id": "ms-mn-3",
      "kind": "app",
      "title": "The three valproate boxes",
      "phrase": "Look For Pancreas",
      "letters": [
       [
        "L",
        "Liver failure"
       ],
       [
        "F",
        "Fetal harm"
       ],
       [
        "P",
        "Pancreatitis"
       ]
      ],
      "from": [
       "valproate"
      ]
     },
     {
      "id": "ms-mn-4",
      "kind": "app",
      "title": "Carbamazepine family: watch the sodium",
      "phrase": "Check Our Electrolytes",
      "letters": [
       [
        "C",
        "Carbamazepine"
       ],
       [
        "O",
        "Oxcarbazepine"
       ],
       [
        "E",
        "Eslicarbazepine"
       ]
      ],
      "from": [
       "carbamazepine",
       "oxcarbazepine",
       "eslicarbazepine"
      ]
     },
     {
      "id": "ms-mn-5",
      "kind": "app",
      "title": "What raises the lamotrigine rash risk",
      "phrase": "Very Fast Start",
      "letters": [
       [
        "V",
        "Valproate taken with it"
       ],
       [
        "F",
        "Fast titration, beyond the recommended steps"
       ],
       [
        "S",
        "Starting dose higher than recommended"
       ]
      ],
      "note": "A serious rash can still occur without any of these.",
      "from": [
       "lamotrigine"
      ]
     },
     {
      "id": "ms-mn-6",
      "kind": "app",
      "title": "The three rated high for serious rash",
      "phrase": "Check Little Pimples",
      "letters": [
       [
        "C",
        "Carbamazepine"
       ],
       [
        "L",
        "Lamotrigine"
       ],
       [
        "P",
        "Phenytoin"
       ]
      ],
      "from": [
       "carbamazepine",
       "lamotrigine",
       "phenytoin"
      ]
     }
    ]
   }
  },
  "anxiolytics": {
   "status": "reviewed",
   "reviewed": "2026-12-27",
   "rxActs": true,
   "boxed": {
    "sharedLabel": "The benzodiazepine box",
    "shared": "12 of the 13 benzodiazepines here carry the same three boxed warnings: with **opioids**, profound sedation, respiratory depression, coma and death; **abuse, misuse and addiction**; and **dependence and withdrawal reactions**. There is **no box for the whole class**.",
    "exceptions": [
     {
      "drugs": [
       "midazolam"
      ],
      "text": "Its own box: **continuous breathing and heart monitoring** with resuscitation ready; **opioids** and other depressants; **respiratory events** including death; no rapid IV injection in **neonates**."
     },
     {
      "drugs": [
       "flumazenil"
      ],
      "text": "**Seizures**, most often after long-term benzodiazepine sedation or in overdose with serious cyclic antidepressant toxicity."
     },
     {
      "drugs": [
       "atenolol",
       "nadolol"
      ],
      "text": "**Do not stop abruptly**. The box is not on every current label. Propranolol, metoprolol and pindolol have no box, but must not be stopped abruptly either."
     },
     {
      "drugs": [
       "methohexital"
      ],
      "text": "Only with **continuous breathing and heart monitoring**, airway equipment and trained staff."
     },
     {
      "drugs": [
       "phenobarbital"
      ],
      "text": "**Sezaby** (the IV product): opioids, dependence and withdrawal, abuse. The unapproved tablet labelling has no box, but the dependence risk still applies."
     }
    ],
    "none": [
     "buspirone",
     "dexmedetomidine",
     "meprobamate",
     "metoprolol",
     "pentobarbital",
     "pindolol",
     "propranolol"
    ],
    "sources": [
     {
      "label": "Xanax tablets (Pfizer) FDA label, revised 3/2021",
      "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2021/018276s055lbl.pdf"
     },
     {
      "label": "Chlordiazepoxide HCl capsules (Teva, repackaged RemedyRepack), DailyMed label, revised 9/2023",
      "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=693972a1-cc37-4c33-8ca2-af955c09f951"
     },
     {
      "label": "Klonopin tablets (H2-Pharma), DailyMed label, page updated 12/2025",
      "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=cfa0d79a-843c-4b88-95a1-e9511d649ca1"
     },
     {
      "label": "Clorazepate dipotassium tablets (Taro; Coupler), DailyMed label, revised 9/2024",
      "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=40074ed8-0799-e3e0-e063-6394a90ad200"
     },
     {
      "label": "Valium tablets (Roche), DailyMed label, revised 2/2021",
      "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=554baee5-b171-4452-a50a-41a0946f956c"
     },
     {
      "label": "ATIVAN tablets (Bausch Health), DailyMed, Rev. 07/2025",
      "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=89057c93-8155-4040-acec-64e877bd2b4c"
     },
     {
      "label": "Oxazepam capsule label (Epic Pharma), DailyMed, revised 9/2025",
      "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=bb6d9142-3647-4591-8f84-31b61b755634"
     },
     {
      "label": "Estazolam tablets prescribing information, Rev. 08/2023, Drugs.com",
      "url": "https://www.drugs.com/pro/estazolam.html"
     },
     {
      "label": "Flurazepam capsules (Chartwell), DailyMed label, revised 12/2023",
      "url": "https://dailymed.nlm.nih.gov/dailymed/fda/fdaDrugXsl.cfm?setid=8f476891-1346-4e8c-ac1b-f8cbdc64f5a1"
     },
     {
      "label": "DORAL (quazepam) prescribing information, Galt, revised 1/2023",
      "url": "https://doralrx.com/docs/Doral_PI.pdf"
     },
     {
      "label": "Restoril (temazepam) label, FDA, revised 1/2023",
      "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2023/018163s071lbl.pdf"
     },
     {
      "label": "Halcion (triazolam) prescribing information, Pfizer, revised 7/2026",
      "url": "https://labeling.pfizer.com/showlabeling.aspx?id=586"
     },
     {
      "label": "Midazolam HCl injection (Hospira/Pfizer) label, rev. 1/2023 and 2/2023",
      "url": "https://labeling.pfizer.com/ShowLabeling.aspx?id=4526"
     },
     {
      "label": "Romazicon (flumazenil) label, FDA, 2/2007",
      "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2007/020073s016lbl.pdf"
     },
     {
      "label": "Tenormin label, DailyMed (revised 2023)",
      "url": "https://dailymed.nlm.nih.gov/dailymed/fda/fdaDrugXsl.cfm?setid=746db603-a6e1-4dc3-c2d8-92314419098c"
     },
     {
      "label": "Corgard label text, DrugCentral copy (no revision date shown)",
      "url": "https://drugcentral.org/label/bcae071c-bd67-4fa9-be40-3325ebf04119/view"
     },
     {
      "label": "Brevital Sodium prescribing information (revised 7/2024), Drugs.com",
      "url": "https://www.drugs.com/pro/brevital-sodium.html"
     },
     {
      "label": "Phenobarbital tablet label (unapproved drug), DailyMed, updated 8/2026",
      "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=6c7189e8-949e-4ecd-bfdf-5347d4f1a387"
     }
    ]
   },
   "mustKnow": [
    {
     "id": "ax-mk-01",
     "title": "The benzodiazepine boxed warning",
     "text": "Three parts: use with {{opioids}} (profound sedation, respiratory depression, coma and death), {{abuse, misuse and addiction}}, and {{dependence and withdrawal reactions}}. {{Midazolam}} has its own box: give it only where there is continuous {{breathing and heart monitoring}}, with resuscitation staff and equipment.",
     "drugs": [
      "alprazolam",
      "chlordiazepoxide",
      "clonazepam",
      "clorazepate",
      "diazepam",
      "lorazepam",
      "oxazepam",
      "estazolam",
      "flurazepam",
      "quazepam",
      "temazepam",
      "triazolam",
      "midazolam"
     ],
     "sources": [
      {
       "label": "Xanax tablets (Pfizer) FDA label, revised 3/2021",
       "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2021/018276s055lbl.pdf"
      },
      {
       "label": "Chlordiazepoxide HCl capsules (Teva, repackaged RemedyRepack), DailyMed label, revised 9/2023",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=693972a1-cc37-4c33-8ca2-af955c09f951"
      },
      {
       "label": "Klonopin tablets (H2-Pharma), DailyMed label, page updated 12/2025",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=cfa0d79a-843c-4b88-95a1-e9511d649ca1"
      },
      {
       "label": "Clorazepate dipotassium tablets (Taro; Coupler), DailyMed label, revised 9/2024",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=40074ed8-0799-e3e0-e063-6394a90ad200"
      },
      {
       "label": "Valium tablets (Roche), DailyMed label, revised 2/2021",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=554baee5-b171-4452-a50a-41a0946f956c"
      },
      {
       "label": "ATIVAN tablets (Bausch Health), DailyMed, Rev. 07/2025",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=89057c93-8155-4040-acec-64e877bd2b4c"
      },
      {
       "label": "Oxazepam capsule label (Epic Pharma), DailyMed, revised 9/2025",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=bb6d9142-3647-4591-8f84-31b61b755634"
      },
      {
       "label": "Estazolam tablets prescribing information, Rev. 08/2023, Drugs.com",
       "url": "https://www.drugs.com/pro/estazolam.html"
      },
      {
       "label": "Flurazepam capsules (Chartwell), DailyMed label, revised 12/2023",
       "url": "https://dailymed.nlm.nih.gov/dailymed/fda/fdaDrugXsl.cfm?setid=8f476891-1346-4e8c-ac1b-f8cbdc64f5a1"
      },
      {
       "label": "DORAL (quazepam) prescribing information, Galt, revised 1/2023",
       "url": "https://doralrx.com/docs/Doral_PI.pdf"
      },
      {
       "label": "Restoril (temazepam) label, FDA, revised 1/2023",
       "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2023/018163s071lbl.pdf"
      },
      {
       "label": "Halcion (triazolam) prescribing information, Pfizer, revised 7/2026",
       "url": "https://labeling.pfizer.com/showlabeling.aspx?id=586"
      },
      {
       "label": "Midazolam HCl injection (Hospira/Pfizer) label, rev. 1/2023 and 2/2023",
       "url": "https://labeling.pfizer.com/ShowLabeling.aspx?id=4526"
      }
     ]
    },
    {
     "id": "ax-mk-02",
     "title": "Stopping a benzodiazepine",
     "text": "Stopping suddenly or cutting fast can cause {{life-threatening}} withdrawal, including {{seizures}}. {{Taper gradually}}. If withdrawal appears, {{pause or go back}} to the last dose, then go more slowly. Protracted symptoms can last weeks to {{over 12 months}}. For alprazolam, reduce by no more than {{0.5 mg every 3 days}}; some patients need slower.",
     "drugs": [
      "alprazolam",
      "clorazepate",
      "oxazepam",
      "temazepam",
      "triazolam",
      "chlordiazepoxide",
      "lorazepam"
     ],
     "sources": [
      {
       "label": "Xanax tablets (Pfizer) FDA label, revised 3/2021",
       "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2021/018276s055lbl.pdf"
      },
      {
       "label": "Clorazepate dipotassium tablets (Taro; Coupler), DailyMed label, revised 9/2024",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=40074ed8-0799-e3e0-e063-6394a90ad200"
      },
      {
       "label": "Oxazepam capsule label (Epic Pharma), DailyMed, revised 9/2025",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=bb6d9142-3647-4591-8f84-31b61b755634"
      },
      {
       "label": "Restoril (temazepam) label, FDA, revised 1/2023",
       "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2023/018163s071lbl.pdf"
      },
      {
       "label": "Halcion (triazolam) prescribing information, Pfizer, revised 7/2026",
       "url": "https://labeling.pfizer.com/showlabeling.aspx?id=586"
      },
      {
       "label": "Chlordiazepoxide HCl capsules (Teva, repackaged RemedyRepack), DailyMed label, revised 9/2023",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=693972a1-cc37-4c33-8ca2-af955c09f951"
      },
      {
       "label": "ATIVAN tablets (Bausch Health), DailyMed, Rev. 07/2025",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=89057c93-8155-4040-acec-64e877bd2b4c"
      }
     ]
    },
    {
     "id": "ax-mk-03",
     "title": "How long they last, and how they leave",
     "text": "Long examples: {{diazepam}} (terminal half-life up to 48 hours, its active metabolite up to 100), {{clorazepate}} (nordiazepam about 40 to 50 hours) and {{flurazepam}} (active metabolite 47 to 100 hours); quazepam, clonazepam and chlordiazepoxide are long-acting too. Short examples: {{midazolam}} (1.8 to 6.4 hours) and {{triazolam}} (1.5 to 5.5 hours). {{Lorazepam}}, {{oxazepam}} and {{temazepam}} leave by {{conjugation}}, as inactive products. In older adults the labels start lower.",
     "drugs": [
      "diazepam",
      "clorazepate",
      "flurazepam",
      "midazolam",
      "triazolam",
      "lorazepam",
      "oxazepam",
      "temazepam"
     ],
     "sources": [
      {
       "label": "Valium tablets (Roche), DailyMed label, revised 2/2021",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=554baee5-b171-4452-a50a-41a0946f956c"
      },
      {
       "label": "Clorazepate dipotassium tablets (Taro; Coupler), DailyMed label, revised 9/2024",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=40074ed8-0799-e3e0-e063-6394a90ad200"
      },
      {
       "label": "Flurazepam capsules (Chartwell), DailyMed label, revised 12/2023",
       "url": "https://dailymed.nlm.nih.gov/dailymed/fda/fdaDrugXsl.cfm?setid=8f476891-1346-4e8c-ac1b-f8cbdc64f5a1"
      },
      {
       "label": "Midazolam HCl injection (Hospira/Pfizer) label, rev. 1/2023 and 2/2023",
       "url": "https://labeling.pfizer.com/ShowLabeling.aspx?id=4526"
      },
      {
       "label": "Halcion (triazolam) prescribing information, Pfizer, revised 7/2026",
       "url": "https://labeling.pfizer.com/showlabeling.aspx?id=586"
      },
      {
       "label": "ATIVAN tablets (Bausch Health), DailyMed, Rev. 07/2025",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=89057c93-8155-4040-acec-64e877bd2b4c"
      },
      {
       "label": "Oxazepam capsule label (Epic Pharma), DailyMed, revised 9/2025",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=bb6d9142-3647-4591-8f84-31b61b755634"
      },
      {
       "label": "Restoril (temazepam) label, FDA, revised 1/2023",
       "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2023/018163s071lbl.pdf"
      }
     ]
    },
    {
     "id": "ax-mk-04",
     "title": "Interactions that change the level",
     "text": "Alprazolam and triazolam are {{contraindicated}} with strong CYP3A inhibitors such as ketoconazole and itraconazole, and estazolam with those two. CYP3A4 inhibitors such as erythromycin and diltiazem {{prolong}} midazolam sedation. {{Valproate}} and {{probenecid}} raise lorazepam levels: the lorazepam dose is cut by about {{50%}}.",
     "drugs": [
      "alprazolam",
      "triazolam",
      "estazolam",
      "midazolam",
      "lorazepam"
     ],
     "sources": [
      {
       "label": "Xanax tablets (Pfizer) FDA label, revised 3/2021",
       "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2021/018276s055lbl.pdf"
      },
      {
       "label": "Halcion (triazolam) prescribing information, Pfizer, revised 7/2026",
       "url": "https://labeling.pfizer.com/showlabeling.aspx?id=586"
      },
      {
       "label": "Estazolam tablets prescribing information, Rev. 08/2023, Drugs.com",
       "url": "https://www.drugs.com/pro/estazolam.html"
      },
      {
       "label": "Midazolam HCl injection (Hospira/Pfizer) label, rev. 1/2023 and 2/2023",
       "url": "https://labeling.pfizer.com/ShowLabeling.aspx?id=4526"
      },
      {
       "label": "ATIVAN tablets (Bausch Health), DailyMed, Rev. 07/2025",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=89057c93-8155-4040-acec-64e877bd2b4c"
      }
     ]
    },
    {
     "id": "ax-mk-05",
     "title": "Where benzodiazepines are used",
     "text": "Alcohol withdrawal is a labelled use of {{chlordiazepoxide}}, {{diazepam}}, {{clorazepate}} and {{oxazepam}}. A 2020 ASAM guideline favours {{long-acting}} drugs (diazepam, chlordiazepoxide) and {{symptom-triggered}} dosing in inpatients; diazepam is contraindicated in {{severe hepatic insufficiency}}. In catatonia, an off-label use, benzodiazepines are generally {{first-line}}. A lorazepam challenge is positive with about a {{50%}} fall in signs. Lorazepam (adults) and diazepam {{injections}} are labelled for status epilepticus.",
     "drugs": [
      "chlordiazepoxide",
      "diazepam",
      "clorazepate",
      "oxazepam",
      "lorazepam"
     ],
     "sources": [
      {
       "label": "Chlordiazepoxide HCl capsules (Teva, repackaged RemedyRepack), DailyMed label, revised 9/2023",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=693972a1-cc37-4c33-8ca2-af955c09f951"
      },
      {
       "label": "Valium tablets (Roche), DailyMed label, revised 2/2021",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=554baee5-b171-4452-a50a-41a0946f956c"
      },
      {
       "label": "Clorazepate dipotassium tablets (Taro; Coupler), DailyMed label, revised 9/2024",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=40074ed8-0799-e3e0-e063-6394a90ad200"
      },
      {
       "label": "Oxazepam capsule label (Epic Pharma), DailyMed, revised 9/2025",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=bb6d9142-3647-4591-8f84-31b61b755634"
      },
      {
       "label": "ATIVAN tablets (Bausch Health), DailyMed, Rev. 07/2025",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=89057c93-8155-4040-acec-64e877bd2b4c"
      },
      {
       "label": "BAP catatonia guideline, Rogers et al., J Psychopharmacol 2023;37(4):327-369",
       "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10101189/"
      },
      {
       "label": "ASAM Clinical Practice Guideline on Alcohol Withdrawal Management, 2020",
       "url": "https://www.asam.org/docs/default-source/quality-science/the_asam_clinical_practice_guideline_on_alcohol-1.pdf"
      }
     ]
    },
    {
     "id": "ax-mk-06",
     "title": "Flumazenil",
     "text": "A competitive antagonist at the {{benzodiazepine site}}, given IV. It is boxed for {{seizures}}, most often after long-term benzodiazepine sedation or in overdose with serious {{cyclic antidepressant}} toxicity. It is short-acting, so {{sedation can return}}: watch for up to {{120 minutes}}, and overdose patients {{until stable}}. It does not reliably reverse {{hypoventilation}}, so support airway and breathing. It is contraindicated when a benzodiazepine is controlling a {{life-threatening condition}} such as status epilepticus or raised intracranial pressure.",
     "drugs": [
      "flumazenil"
     ],
     "sources": [
      {
       "label": "Romazicon (flumazenil) label, FDA, 2/2007",
       "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2007/020073s016lbl.pdf"
      }
     ]
    },
    {
     "id": "ax-mk-07",
     "title": "Buspirone",
     "text": "A {{5-HT1A partial agonist}} with no benzodiazepine or GABA action. It is not habit-forming and works {{slowly}}, over weeks. It does {{not}} block benzodiazepine withdrawal, so taper an earlier sedative. It starts at {{7.5 mg twice a day}}, up to 60 mg a day. {{MAOIs}} are contraindicated, and strong {{CYP3A4}} inhibitors raise its level sharply.",
     "drugs": [
      "buspirone"
     ],
     "sources": [
      {
       "label": "Buspirone hydrochloride tablets (Mylan, repackaged), DailyMed label, revised 8/2021",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=ef90af23-d97e-4094-971b-1d8114218b10"
      }
     ]
    },
    {
     "id": "ax-mk-08",
     "title": "Beta-blockers",
     "text": "None here has a US-labelled psychiatric use. Propranolol is used off-label for {{akathisia}} (20 to 120 mg a day) and performance anxiety (about 40 mg 1 hour before, though evidence is {{insufficient}} for routine use). Atenolol was {{negative}} in social anxiety disorder. Never stop one {{abruptly}}. In overdose {{propranolol}} is singled out: seizures and a wide QRS. Propranolol, nadolol and pindolol are contraindicated in {{asthma}}; atenolol is generally avoided in it too. All five can hide signs of {{hypoglycaemia}} and thyrotoxicosis.",
     "drugs": [
      "propranolol",
      "atenolol",
      "metoprolol",
      "nadolol",
      "pindolol"
     ],
     "sources": [
      {
       "label": "Inderal LA capsules (ANI Pharmaceuticals) label, FDA PDF, Rev. 11/2023",
       "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2023/018553s048s052lbl.pdf"
      },
      {
       "label": "Tenormin label, DailyMed (revised 2023)",
       "url": "https://dailymed.nlm.nih.gov/dailymed/fda/fdaDrugXsl.cfm?setid=746db603-a6e1-4dc3-c2d8-92314419098c"
      },
      {
       "label": "Wellbutrin XL label, FDA (revised 11/2025): bupropion raises metoprolol levels",
       "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2025/021515s049lbl.pdf"
      },
      {
       "label": "Corgard label text, DrugCentral copy (no revision date shown)",
       "url": "https://drugcentral.org/label/bcae071c-bd67-4fa9-be40-3325ebf04119/view"
      },
      {
       "label": "Pindolol tablets label, DailyMed (PD-Rx, updated 7/2026)",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=79a8d97b-9461-4914-bcbb-f6f64a39e5e7"
      }
     ]
    },
    {
     "id": "ax-mk-09",
     "title": "Barbiturates and meprobamate",
     "text": "Phenobarbital, pentobarbital, methohexital and meprobamate are rated {{high}} for overdose danger. The three barbiturates are contraindicated in {{porphyria}}, and meprobamate in acute intermittent porphyria. Phenobarbital and pentobarbital are {{enzyme inducers}} that weaken warfarin and {{hormonal contraceptives}} (oestrogens and progestins). Phenobarbital lasts: half-life {{53 to 118 hours}} in adults. Abrupt withdrawal of phenobarbital, pentobarbital or meprobamate can cause {{seizures}}.",
     "drugs": [
      "phenobarbital",
      "pentobarbital",
      "methohexital",
      "meprobamate"
     ],
     "sources": [
      {
       "label": "Phenobarbital tablet label (unapproved drug), DailyMed, updated 8/2026",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=6c7189e8-949e-4ecd-bfdf-5347d4f1a387"
      },
      {
       "label": "Pentobarbital sodium injection label, Hikma, DailyMed (revised 3/2024)",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=d375b92a-baa1-4d63-9ad1-1467dcfde7d5"
      },
      {
       "label": "Brevital Sodium prescribing information (revised 7/2024), Drugs.com",
       "url": "https://www.drugs.com/pro/brevital-sodium.html"
      },
      {
       "label": "Meprobamate tablets US label, Cipla (DailyMed, revised 7/2026)",
       "url": "https://dailymed.nlm.nih.gov/dailymed/lookup.cfm?setid=17d814e2-b277-4dce-8615-e7fd7cab773f"
      }
     ]
    },
    {
     "id": "ax-mk-10",
     "title": "Dexmedetomidine",
     "text": "An {{alpha-2 agonist}} that sedates without GABA-A action. The {{Igalmi}} film treats acute agitation in adults with schizophrenia, schizoaffective or bipolar disorder. Risks are sleepiness, {{low blood pressure}}, {{slow heart rate}} and {{QT}} prolongation. Check blood pressure and pulse, {{standing}} readings too, before each repeat dose. At home: never more than one dose in {{12 hours}}; home use is not recommended at 65 or over or with hepatic impairment.",
     "drugs": [
      "dexmedetomidine"
     ],
     "sources": [
      {
       "label": "Igalmi prescribing information, revised 11/2026 (Drugs.com copy of the label)",
       "url": "https://drugs.com/pro/igalmi.html"
      }
     ]
    }
   ],
   "tags": [
    {
     "label": "Cleared by conjugation",
     "drugs": [
      "lorazepam",
      "oxazepam",
      "temazepam"
     ]
    },
    {
     "label": "Never with ketoconazole or itraconazole",
     "drugs": [
      "alprazolam",
      "triazolam",
      "estazolam"
     ]
    },
    {
     "label": "US label for alcohol withdrawal",
     "drugs": [
      "chlordiazepoxide",
      "diazepam",
      "clorazepate",
      "oxazepam"
     ]
    },
    {
     "label": "Beta-1 selective",
     "drugs": [
      "atenolol",
      "metoprolol"
     ]
    },
    {
     "label": "Nonselective",
     "drugs": [
      "propranolol",
      "nadolol",
      "pindolol"
     ]
    },
    {
     "label": "Liver enzyme inducers",
     "drugs": [
      "phenobarbital",
      "pentobarbital"
     ]
    }
   ],
   "familyRule": "**Benzodiazepines** enhance GABA-A activity and share the problems of sedation, dependence and withdrawal; they differ mainly in **speed, length of action and metabolism**. **Flumazenil** reverses their sedation, not reliably their breathing depression. **Buspirone** is slow and not habit-forming. **Beta-blockers** slow the heart, and their psychiatric uses are off-label. **Barbiturates** and **meprobamate** are older sedatives, and **dexmedetomidine** is an alpha-2 sedative.",
   "receptors": [
    {
     "target": "GABA-A receptor: benzodiazepine site",
     "effect": "Sedation that flumazenil can reverse",
     "dim": null,
     "note": "Benzodiazepines enhance GABA-A activity. Flumazenil is a competitive antagonist at this site.",
     "sources": [
      {
       "label": "Valium tablets (Roche), DailyMed label, revised 2/2021",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=554baee5-b171-4452-a50a-41a0946f956c"
      },
      {
       "label": "ATIVAN tablets (Bausch Health), DailyMed, Rev. 07/2025",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=89057c93-8155-4040-acec-64e877bd2b4c"
      },
      {
       "label": "Restoril (temazepam) label, FDA, revised 1/2023",
       "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2023/018163s071lbl.pdf"
      },
      {
       "label": "Romazicon (flumazenil) label, FDA, 2/2007",
       "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2007/020073s016lbl.pdf"
      }
     ]
    },
    {
     "target": "GABA-A receptor: barbiturate action",
     "effect": "Sedation, anaesthesia and seizure control",
     "dim": null,
     "note": "Methohexital and pentobarbital act at the GABA-A receptor chloride channel. Phenobarbital enhances GABA-A inhibition. Methohexital is used off-label to induce anaesthesia for ECT.",
     "sources": [
      {
       "label": "Brevital Sodium prescribing information (revised 7/2024), Drugs.com",
       "url": "https://www.drugs.com/pro/brevital-sodium.html"
      },
      {
       "label": "Pentobarbital sodium injection label, Hikma, DailyMed (revised 3/2024)",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=d375b92a-baa1-4d63-9ad1-1467dcfde7d5"
      },
      {
       "label": "Phenobarbital tablet label (unapproved drug), DailyMed, updated 8/2026",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=6c7189e8-949e-4ecd-bfdf-5347d4f1a387"
      }
     ]
    },
    {
     "target": "Serotonin 5-HT1A receptor (partial agonist)",
     "effect": "Anxiety relief that takes weeks and is not habit-forming",
     "dim": null,
     "note": "Buspirone. It also has moderate affinity for dopamine D2 receptors.",
     "sources": [
      {
       "label": "Buspirone hydrochloride tablets (Mylan, repackaged), DailyMed label, revised 8/2021",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=ef90af23-d97e-4094-971b-1d8114218b10"
      }
     ]
    },
    {
     "target": "Beta-1 adrenergic receptor",
     "effect": "Slowing of the heart and lowering of blood pressure",
     "dim": null,
     "note": "Atenolol and metoprolol are beta-1 selective. Metoprolol loses selectivity as levels rise. Both can cause rebound angina if stopped suddenly.",
     "sources": [
      {
       "label": "Tenormin label, DailyMed (revised 2023)",
       "url": "https://dailymed.nlm.nih.gov/dailymed/fda/fdaDrugXsl.cfm?setid=746db603-a6e1-4dc3-c2d8-92314419098c"
      },
      {
       "label": "Wellbutrin XL label, FDA (revised 11/2025): bupropion raises metoprolol levels",
       "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2025/021515s049lbl.pdf"
      }
     ]
    },
    {
     "target": "Beta-1 and beta-2 receptors (nonselective)",
     "effect": "A contraindication in asthma",
     "dim": null,
     "note": "Propranolol, nadolol and pindolol. Pindolol also has partial agonist activity.",
     "sources": [
      {
       "label": "Inderal LA capsules (ANI Pharmaceuticals) label, FDA PDF, Rev. 11/2023",
       "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2023/018553s048s052lbl.pdf"
      },
      {
       "label": "Corgard label text, DrugCentral copy (no revision date shown)",
       "url": "https://drugcentral.org/label/bcae071c-bd67-4fa9-be40-3325ebf04119/view"
      },
      {
       "label": "Pindolol tablets label, DailyMed (PD-Rx, updated 7/2026)",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=79a8d97b-9461-4914-bcbb-f6f64a39e5e7"
      }
     ]
    },
    {
     "target": "Alpha-2 adrenergic receptor (agonist)",
     "effect": "Calming of acute agitation without GABA-A action",
     "dim": null,
     "note": "Dexmedetomidine. It also lowers blood pressure and heart rate.",
     "sources": [
      {
       "label": "Igalmi prescribing information, revised 11/2026 (Drugs.com copy of the label)",
       "url": "https://drugs.com/pro/igalmi.html"
      }
     ]
    }
   ],
   "questions": [
    {
     "id": "ax-q-01",
     "pool": "pre",
     "topic": "Boxed warnings: Anxiolytics and sedatives",
     "kind": "fact",
     "stem": "The benzodiazepine boxed warning names which combination as a cause of coma and death?",
     "options": [
      {
       "t": "With antacids"
      },
      {
       "t": "With opioids"
      },
      {
       "t": "With cimetidine"
      },
      {
       "t": "With valproate"
      }
     ],
     "answer": 1,
     "why": "Opioids with a benzodiazepine can cause profound sedation, respiratory depression, coma and death.",
     "whyNot": [
      "Antacids lower the diazepam peak; they are not in the box.",
      "",
      "It can raise some benzodiazepine levels; it is not in the box.",
      "It raises lorazepam levels; it is not in the box."
     ],
     "from": [
      "alprazolam",
      "diazepam",
      "lorazepam",
      "estazolam"
     ],
     "mk": "ax-mk-01"
    },
    {
     "id": "ax-q-02",
     "pool": "pre",
     "topic": "Metabolism: Anxiolytics and sedatives",
     "kind": "fact",
     "stem": "Which of these is cleared by conjugation, leaving no active metabolites?",
     "options": [
      {
       "t": "Diazepam",
       "drug": "diazepam"
      },
      {
       "t": "Flurazepam",
       "drug": "flurazepam"
      },
      {
       "t": "Temazepam",
       "drug": "temazepam"
      },
      {
       "t": "Quazepam",
       "drug": "quazepam"
      }
     ],
     "answer": 2,
     "why": "Temazepam is cleared by conjugation.",
     "whyNot": [
      "It has the active desmethyldiazepam.",
      "Its active metabolite carries the long effect.",
      "",
      "It has long-lived active metabolites."
     ],
     "from": [
      "temazepam",
      "diazepam",
      "flurazepam",
      "quazepam"
     ],
     "mk": "ax-mk-03"
    },
    {
     "id": "ax-q-03",
     "pool": "pre",
     "topic": "Dependence: Anxiolytics and sedatives",
     "kind": "fact",
     "stem": "Which of these four is rated lowest for dependence?",
     "options": [
      {
       "t": "Alprazolam",
       "drug": "alprazolam"
      },
      {
       "t": "Lorazepam",
       "drug": "lorazepam"
      },
      {
       "t": "Oxazepam",
       "drug": "oxazepam"
      },
      {
       "t": "Buspirone",
       "drug": "buspirone"
      }
     ],
     "answer": 3,
     "why": "Buspirone is not habit-forming.",
     "whyNot": [
      "Rated high.",
      "Rated high.",
      "Rated high.",
      ""
     ],
     "from": [
      "buspirone",
      "alprazolam",
      "lorazepam",
      "oxazepam"
     ],
     "mk": "ax-mk-07",
     "cmp": "dependence"
    },
    {
     "id": "ax-q-04",
     "pool": "pre",
     "topic": "Stopping: Anxiolytics and sedatives",
     "kind": "case",
     "stem": "A woman has taken alprazolam daily for a long time and wants to stop today. What does the label ask for?",
     "options": [
      {
       "t": "A gradual dose taper"
      },
      {
       "t": "An immediate stop"
      },
      {
       "t": "A swap to buspirone"
      },
      {
       "t": "A flumazenil injection"
      }
     ],
     "answer": 0,
     "why": "Stopping suddenly or cutting fast can cause life-threatening withdrawal.",
     "whyNot": [
      "",
      "Abrupt stopping can cause life-threatening withdrawal.",
      "Buspirone does not block benzodiazepine withdrawal.",
      "Flumazenil can trigger acute withdrawal."
     ],
     "from": [
      "alprazolam",
      "buspirone",
      "flumazenil"
     ],
     "mk": "ax-mk-02"
    },
    {
     "id": "ax-q-05",
     "pool": "pre",
     "topic": "Reversal: Anxiolytics and sedatives",
     "kind": "fact",
     "stem": "Which drug is used to reverse benzodiazepine sedation?",
     "options": [
      {
       "t": "Buspirone",
       "drug": "buspirone"
      },
      {
       "t": "Flumazenil",
       "drug": "flumazenil"
      },
      {
       "t": "Dexmedetomidine",
       "drug": "dexmedetomidine"
      },
      {
       "t": "Phenobarbital",
       "drug": "phenobarbital"
      }
     ],
     "answer": 1,
     "why": "Flumazenil is a competitive antagonist at the benzodiazepine site.",
     "whyNot": [
      "An anxiolytic with no benzodiazepine action.",
      "",
      "An alpha-2 sedative; it adds sedation.",
      "A barbiturate; it adds sedation."
     ],
     "from": [
      "flumazenil",
      "buspirone",
      "dexmedetomidine",
      "phenobarbital"
     ],
     "mk": "ax-mk-06"
    },
    {
     "id": "ax-q-06",
     "pool": "post",
     "topic": "Boxed warnings: Anxiolytics and sedatives",
     "kind": "fact",
     "stem": "Which benzodiazepine has a boxed warning that asks for continuous breathing and heart monitoring?",
     "options": [
      {
       "t": "Lorazepam",
       "drug": "lorazepam"
      },
      {
       "t": "Diazepam",
       "drug": "diazepam"
      },
      {
       "t": "Midazolam",
       "drug": "midazolam"
      },
      {
       "t": "Clonazepam",
       "drug": "clonazepam"
      }
     ],
     "answer": 2,
     "why": "Midazolam has its own boxed warnings, led by monitoring and resuscitation.",
     "whyNot": [
      "It carries the three-part box.",
      "It carries the three-part box.",
      "",
      "It carries the three-part box."
     ],
     "from": [
      "midazolam",
      "lorazepam",
      "diazepam",
      "clonazepam"
     ],
     "mk": "ax-mk-01"
    },
    {
     "id": "ax-q-07",
     "pool": "post",
     "topic": "Stopping: Anxiolytics and sedatives",
     "kind": "case",
     "stem": "A man reducing clonazepam for panic disorder develops withdrawal. What is the next step on the label?",
     "options": [
      {
       "t": "Stop the drug at once"
      },
      {
       "t": "Speed up the reduction"
      },
      {
       "t": "Give IV flumazenil"
      },
      {
       "t": "Pause or go back a dose"
      }
     ],
     "answer": 3,
     "why": "Pause or return to the prior dose, then slow down. Call for senior help and follow your hospital protocol.",
     "whyNot": [
      "Abrupt stopping can be life-threatening.",
      "Faster cuts raise the risk.",
      "Flumazenil can trigger acute withdrawal.",
      ""
     ],
     "from": [
      "clonazepam",
      "flumazenil"
     ],
     "mk": "ax-mk-02"
    },
    {
     "id": "ax-q-08",
     "pool": "post",
     "topic": "Half-life: Anxiolytics and sedatives",
     "kind": "fact",
     "stem": "Which hypnotic has an active metabolite with a half-life of 47 to 100 hours?",
     "options": [
      {
       "t": "Flurazepam",
       "drug": "flurazepam"
      },
      {
       "t": "Triazolam",
       "drug": "triazolam"
      },
      {
       "t": "Temazepam",
       "drug": "temazepam"
      },
      {
       "t": "Estazolam",
       "drug": "estazolam"
      }
     ],
     "answer": 0,
     "why": "Desalkylflurazepam carries the long effect, so the drug accumulates and impairs the next day.",
     "whyNot": [
      "",
      "Half-life 1.5 to 5.5 hours.",
      "No active metabolites.",
      "Half-life 10 to 24 hours; its metabolites are weak."
     ],
     "from": [
      "flurazepam",
      "triazolam",
      "temazepam",
      "estazolam"
     ],
     "mk": "ax-mk-03"
    },
    {
     "id": "ax-q-09",
     "pool": "post",
     "topic": "CYP3A: Anxiolytics and sedatives",
     "kind": "case",
     "stem": "A woman who takes triazolam needs itraconazole. What does the triazolam label say about the pair?",
     "options": [
      {
       "t": "Halve the triazolam"
      },
      {
       "t": "It is contraindicated"
      },
      {
       "t": "Take them hours apart"
      },
      {
       "t": "No change is needed"
      }
     ],
     "answer": 1,
     "why": "Strong CYP3A inhibitors are contraindicated with triazolam.",
     "whyNot": [
      "Halving is the alprazolam advice with ritonavir.",
      "",
      "Spacing the doses is not offered.",
      "Itraconazole is a strong CYP3A inhibitor."
     ],
     "from": [
      "triazolam",
      "alprazolam"
     ],
     "mk": "ax-mk-04"
    },
    {
     "id": "ax-q-10",
     "pool": "post",
     "topic": "Catatonia: Anxiolytics and sedatives",
     "kind": "case",
     "stem": "A man with catatonia has an IV lorazepam challenge. What counts as a positive response?",
     "options": [
      {
       "t": "About a 10% fall in signs"
      },
      {
       "t": "Deep sleep within minutes"
      },
      {
       "t": "About a 50% fall in signs"
      },
      {
       "t": "A rise in blood pressure"
      }
     ],
     "answer": 2,
     "why": "A positive response is about a 50% fall in catatonic signs. After IV dosing, reassess at about 5 minutes.",
     "whyNot": [
      "Too small: the figure is about 50%.",
      "Sleep is not the measure.",
      "",
      "Blood pressure is not the measure."
     ],
     "from": [
      "lorazepam"
     ],
     "mk": "ax-mk-05"
    },
    {
     "id": "ax-q-11",
     "pool": "post",
     "topic": "Flumazenil: Anxiolytics and sedatives",
     "kind": "case",
     "stem": "A man dependent on benzodiazepines is being considered for IV flumazenil. Which boxed risk matters most?",
     "options": [
      {
       "t": "Liver failure"
      },
      {
       "t": "Agranulocytosis"
      },
      {
       "t": "Serotonin syndrome"
      },
      {
       "t": "Seizures"
      }
     ],
     "answer": 3,
     "why": "Seizures are most likely after long-term benzodiazepine sedation or with serious cyclic antidepressant toxicity.",
     "whyNot": [
      "Not a flumazenil warning.",
      "Listed with meprobamate and chlordiazepoxide, not here.",
      "A buspirone warning.",
      ""
     ],
     "from": [
      "flumazenil",
      "meprobamate",
      "chlordiazepoxide",
      "buspirone"
     ],
     "mk": "ax-mk-06"
    },
    {
     "id": "ax-q-12",
     "pool": "post",
     "topic": "Buspirone: Anxiolytics and sedatives",
     "kind": "case",
     "stem": "A man swaps lorazepam for buspirone on one day and goes into withdrawal. What explains this?",
     "options": [
      {
       "t": "Buspirone does not block it"
      },
      {
       "t": "Buspirone blocks GABA-A sites"
      },
      {
       "t": "Buspirone removes lorazepam"
      },
      {
       "t": "Buspirone causes dependence"
      }
     ],
     "answer": 0,
     "why": "Buspirone does not block benzodiazepine withdrawal. Any earlier sedative is tapered gradually.",
     "whyNot": [
      "",
      "It has no benzodiazepine or GABA action.",
      "No such effect is listed.",
      "It is not habit-forming."
     ],
     "from": [
      "buspirone",
      "lorazepam"
     ],
     "mk": "ax-mk-07"
    },
    {
     "id": "ax-q-13",
     "pool": "post",
     "topic": "Beta-blockers: Anxiolytics and sedatives",
     "kind": "fact",
     "stem": "Which condition makes propranolol contraindicated?",
     "options": [
      {
       "t": "Type 2 diabetes"
      },
      {
       "t": "Bronchial asthma"
      },
      {
       "t": "Renal failure"
      },
      {
       "t": "Liver cirrhosis"
      }
     ],
     "answer": 1,
     "why": "Propranolol blocks beta-2 receptors too.",
     "whyNot": [
      "It can mask low glucose, but is not listed as a contraindication.",
      "",
      "Levels are higher, but it is not a listed contraindication.",
      "Levels are higher, but it is not a listed contraindication."
     ],
     "from": [
      "propranolol"
     ],
     "mk": "ax-mk-08"
    },
    {
     "id": "ax-q-14",
     "pool": "post",
     "topic": "Porphyria: Anxiolytics and sedatives",
     "kind": "fact",
     "stem": "Which of these is contraindicated in porphyria?",
     "options": [
      {
       "t": "Oxazepam",
       "drug": "oxazepam"
      },
      {
       "t": "Buspirone",
       "drug": "buspirone"
      },
      {
       "t": "Pentobarbital",
       "drug": "pentobarbital"
      },
      {
       "t": "Propranolol",
       "drug": "propranolol"
      }
     ],
     "answer": 2,
     "why": "Barbiturates are contraindicated in manifest or latent porphyria.",
     "whyNot": [
      "Porphyria is not listed.",
      "Porphyria is not listed.",
      "",
      "Porphyria is not listed."
     ],
     "from": [
      "pentobarbital",
      "oxazepam",
      "buspirone",
      "propranolol"
     ],
     "mk": "ax-mk-09"
    },
    {
     "id": "ax-q-15",
     "pool": "post",
     "topic": "Dexmedetomidine: Anxiolytics and sedatives",
     "kind": "case",
     "stem": "A woman with agitation may need a repeat dose of dexmedetomidine film. What is checked first?",
     "options": [
      {
       "t": "Drug level and kidney function tests"
      },
      {
       "t": "Liver enzymes and serum bilirubin"
      },
      {
       "t": "White cell count and platelet count"
      },
      {
       "t": "Pulse and standing blood pressure"
      }
     ],
     "answer": 3,
     "why": "Hypotension and slow heart rate are the main dangers.",
     "whyNot": [
      "Kidney function does not change its levels much, and this is not the repeat-dose check.",
      "Liver disease matters for dose, but this is not the repeat-dose check.",
      "Not a check for this drug.",
      ""
     ],
     "from": [
      "dexmedetomidine"
     ],
     "mk": "ax-mk-10"
    },
    {
     "id": "ax-q-16",
     "pool": "retest",
     "topic": "Flumazenil: Anxiolytics and sedatives",
     "kind": "fact",
     "stem": "Which of these drugs has a boxed warning about seizures?",
     "options": [
      {
       "t": "Flumazenil",
       "drug": "flumazenil"
      },
      {
       "t": "Diazepam",
       "drug": "diazepam"
      },
      {
       "t": "Buspirone",
       "drug": "buspirone"
      },
      {
       "t": "Propranolol",
       "drug": "propranolol"
      }
     ],
     "answer": 0,
     "why": "Flumazenil is boxed for seizures.",
     "whyNot": [
      "",
      "Its box is the three-part benzodiazepine one.",
      "No boxed warning.",
      "No boxed warning."
     ],
     "from": [
      "flumazenil",
      "diazepam",
      "buspirone",
      "propranolol"
     ],
     "mk": "ax-mk-06"
    },
    {
     "id": "ax-q-17",
     "pool": "retest",
     "topic": "Mechanism: Anxiolytics and sedatives",
     "kind": "fact",
     "stem": "How does dexmedetomidine sedate?",
     "options": [
      {
       "t": "Benzodiazepine action"
      },
      {
       "t": "Alpha-2 agonist action"
      },
      {
       "t": "Barbiturate action"
      },
      {
       "t": "5-HT1A agonist action"
      }
     ],
     "answer": 1,
     "why": "It is a selective alpha-2 adrenergic agonist.",
     "whyNot": [
      "It works without the benzodiazepine GABA-A action.",
      "",
      "That is phenobarbital and its group.",
      "That is buspirone, which is not sedating."
     ],
     "from": [
      "dexmedetomidine",
      "buspirone",
      "phenobarbital"
     ],
     "mk": "ax-mk-10"
    },
    {
     "id": "ax-q-18",
     "pool": "retest",
     "topic": "Interactions: Anxiolytics and sedatives",
     "kind": "fact",
     "stem": "Which of these four is rated highest for drug interactions?",
     "options": [
      {
       "t": "Oxazepam",
       "drug": "oxazepam"
      },
      {
       "t": "Temazepam",
       "drug": "temazepam"
      },
      {
       "t": "Alprazolam",
       "drug": "alprazolam"
      },
      {
       "t": "Quazepam",
       "drug": "quazepam"
      }
     ],
     "answer": 2,
     "why": "Strong CYP3A inhibitors are contraindicated with alprazolam.",
     "whyNot": [
      "Rated low.",
      "Rated low.",
      "",
      "Rated low."
     ],
     "from": [
      "alprazolam",
      "oxazepam",
      "temazepam",
      "quazepam"
     ],
     "mk": "ax-mk-04",
     "cmp": "interact"
    },
    {
     "id": "ax-q-19",
     "pool": "retest",
     "topic": "Alcohol withdrawal: Anxiolytics and sedatives",
     "kind": "fact",
     "stem": "For inpatient alcohol withdrawal, what does the 2020 ASAM guideline favour?",
     "options": [
      {
       "t": "Short-acting, fixed schedule"
      },
      {
       "t": "Buspirone, raised over weeks"
      },
      {
       "t": "Flumazenil, repeated hourly"
      },
      {
       "t": "Long-acting, symptom-triggered"
      }
     ],
     "answer": 3,
     "why": "Diazepam and chlordiazepoxide are the long-acting examples.",
     "whyNot": [
      "The guideline favours long-acting agents and symptom-triggered dosing.",
      "Buspirone works slowly and has no such use here.",
      "Flumazenil reverses benzodiazepines and can cause withdrawal.",
      ""
     ],
     "from": [
      "diazepam",
      "chlordiazepoxide",
      "buspirone",
      "flumazenil"
     ],
     "mk": "ax-mk-05"
    },
    {
     "id": "ax-q-20",
     "pool": "retest",
     "topic": "Flumazenil: Anxiolytics and sedatives",
     "kind": "case",
     "stem": "A woman wakes after flumazenil for an overdose of a long-acting benzodiazepine. What risk remains?",
     "options": [
      {
       "t": "Sedation can return"
      },
      {
       "t": "Dependence on flumazenil"
      },
      {
       "t": "Delayed liver failure"
      },
      {
       "t": "Rebound hypertension"
      }
     ],
     "answer": 0,
     "why": "Flumazenil is short-acting and a long-acting benzodiazepine can outlast it.",
     "whyNot": [
      "",
      "It is rated none for dependence.",
      "Not a listed effect.",
      "Not a listed effect."
     ],
     "from": [
      "flumazenil"
     ],
     "mk": "ax-mk-06"
    },
    {
     "id": "ax-q-21",
     "pool": "retest",
     "topic": "Buspirone: Anxiolytics and sedatives",
     "kind": "fact",
     "stem": "Which of these is contraindicated with buspirone?",
     "options": [
      {
       "t": "An SSRI"
      },
      {
       "t": "An MAOI"
      },
      {
       "t": "A triptan"
      },
      {
       "t": "Rifampin"
      }
     ],
     "answer": 1,
     "why": "MAOIs are contraindicated, also within 14 days of stopping.",
     "whyNot": [
      "There is a serotonin syndrome risk, but it is not listed as contraindicated.",
      "",
      "There is a serotonin syndrome risk, but it is not listed as contraindicated.",
      "It lowers buspirone levels; it is not a contraindication."
     ],
     "from": [
      "buspirone"
     ],
     "mk": "ax-mk-07"
    },
    {
     "id": "ax-q-22",
     "pool": "retest",
     "topic": "Beta-blockers: Anxiolytics and sedatives",
     "kind": "case",
     "stem": "A man wants to come off metoprolol. How should it be stopped?",
     "options": [
      {
       "t": "Stop it on the same day"
      },
      {
       "t": "Swap to the other salt form"
      },
      {
       "t": "Taper over 1 to 2 weeks"
      },
      {
       "t": "Double it, then stop it"
      }
     ],
     "answer": 2,
     "why": "Never stop abruptly. Restart if angina returns.",
     "whyNot": [
      "Angina or myocardial infarction can follow.",
      "That changes the release form; it is not a way to stop.",
      "",
      "No such method is given."
     ],
     "from": [
      "metoprolol"
     ],
     "mk": "ax-mk-08"
    },
    {
     "id": "ax-q-23",
     "pool": "retest",
     "topic": "Enzyme induction: Anxiolytics and sedatives",
     "kind": "fact",
     "stem": "What can phenobarbital do to an oestrogen contraceptive?",
     "options": [
      {
       "t": "Raise its blood level"
      },
      {
       "t": "Leave it unchanged"
      },
      {
       "t": "Make it last longer"
      },
      {
       "t": "Make it work less well"
      }
     ],
     "answer": 3,
     "why": "Phenobarbital induces liver enzymes, so another method is considered.",
     "whyNot": [
      "An inducer lowers it.",
      "This is a named interaction.",
      "An inducer speeds its breakdown.",
      ""
     ],
     "from": [
      "phenobarbital"
     ],
     "mk": "ax-mk-09"
    }
   ],
   "monitoring": {
    "status": "reviewed",
    "reviewed": "2026-12-27",
    "tracks": [
     {
      "id": "bzd",
      "label": "Benzodiazepines",
      "title": "Benzodiazepines: before and during treatment",
      "steps": [
       {
        "when": "Before starting",
        "what": "**Abuse and dependence risk**; quazepam: screen for **sleep apnoea** and lung disease"
       },
       {
        "when": "During treatment",
        "what": "**Sedation and breathing**, above all with opioids, alcohol or other sedatives; misuse; **falls** in older adults"
       },
       {
        "when": "Mood",
        "what": "**Suicidal thoughts** and worsening depression"
       },
       {
        "when": "Long-term use",
        "what": "Some entries list **blood counts and liver tests** periodically (chlordiazepoxide, clonazepam, clorazepate, diazepam, lorazepam, oxazepam)"
       },
       {
        "when": "Review",
        "what": "Is it still needed? Alprazolam needs **no routine laboratory tests**"
       }
      ],
      "from": [
       "alprazolam",
       "chlordiazepoxide",
       "clonazepam",
       "clorazepate",
       "diazepam",
       "lorazepam",
       "oxazepam",
       "quazepam",
       "temazepam"
      ]
     },
     {
      "id": "hypnotic",
      "label": "Hypnotics",
      "title": "Benzodiazepine hypnotics: sleep and the next day",
      "steps": [
       {
        "when": "7 to 10 days",
        "what": "If insomnia has not cleared, look for a **psychiatric or medical cause** (estazolam, quazepam, temazepam)"
       },
       {
        "when": "Triazolam beyond 3 weeks",
        "what": "**Reassess**"
       },
       {
        "when": "Sleep-driving or other complex sleep behaviour",
        "what": "**Stop** (flurazepam, quazepam); strongly consider stopping (estazolam, temazepam, triazolam)"
       },
       {
        "when": "Next day",
        "what": "**Alertness**, driving and falls"
       }
      ],
      "from": [
       "estazolam",
       "flurazepam",
       "quazepam",
       "temazepam",
       "triazolam"
      ]
     },
     {
      "id": "stop",
      "label": "Stopping",
      "title": "Tapering and withdrawal",
      "steps": [
       {
        "when": "Any benzodiazepine",
        "what": "**Taper**; watch for withdrawal; pause or go back a dose if it appears"
       },
       {
        "when": "Alprazolam",
        "what": "**Reduce by** no more than 0.5 mg every 3 days; some patients need slower"
       },
       {
        "when": "Clonazepam in panic",
        "what": "**Reduce by** 0.125 mg twice a day every 3 days"
       },
       {
        "when": "Meprobamate after heavy use",
        "what": "Taper over **1 to 2 weeks**"
       },
       {
        "when": "Barbiturate withdrawal (label wording; phenobarbital can be later)",
        "what": "After the last dose, minor signs may start from **8 to 12 hours** and convulsions or delirium within **16 hours**"
       }
      ],
      "note": "Withdrawal can be life-threatening. Call for senior help and follow your hospital protocol.",
      "from": [
       "alprazolam",
       "clonazepam",
       "diazepam",
       "meprobamate",
       "phenobarbital"
      ]
     },
     {
      "id": "breathing",
      "label": "Injections",
      "title": "Injected sedatives: breathing and circulation",
      "steps": [
       {
        "when": "Midazolam",
        "what": "**Continuous breathing and heart monitoring**, airway support and resuscitation ready, until fully recovered"
       },
       {
        "when": "Methohexital",
        "what": "**Pulse oximetry and cardiac monitoring**, blood pressure and breathing until recovered"
       },
       {
        "when": "Pentobarbital IV",
        "what": "Breathing, blood pressure and sedation; no faster than **50 mg a minute**"
       },
       {
        "when": "Diazepam IV",
        "what": "No faster than **5 mg/min**; resuscitation equipment available"
       },
       {
        "when": "Lorazepam",
        "what": "IV no faster than **2 mg/min**; respiration; airway control in status epilepticus"
       },
       {
        "when": "After flumazenil",
        "what": "**Resedation** and breathing for up to **120 minutes**; overdose patients until stable"
       }
      ],
      "from": [
       "midazolam",
       "methohexital",
       "pentobarbital",
       "diazepam",
       "lorazepam",
       "flumazenil"
      ]
     },
     {
      "id": "beta",
      "label": "Beta-blockers",
      "title": "Beta-blockers: pulse and pressure",
      "steps": [
       {
        "when": "Before starting",
        "what": "Contraindicated with a **slow pulse, heart block** beyond first degree, **cardiogenic shock** or overt heart failure"
       },
       {
        "when": "Before and during",
        "what": "**Heart rate and blood pressure**"
       },
       {
        "when": "During treatment",
        "what": "Signs of **heart failure** and **wheeze**; glucose in diabetes"
       },
       {
        "when": "Atenolol and nadolol",
        "what": "**Kidney function** (sets the dose or interval)"
       },
       {
        "when": "Atenolol, metoprolol",
        "what": "**Mood**"
       },
       {
        "when": "Pindolol added to an antidepressant",
        "what": "Mood and **suicide risk**"
       },
       {
        "when": "Stopping",
        "what": "**Taper**; restart if angina returns"
       }
      ],
      "from": [
       "atenolol",
       "metoprolol",
       "nadolol",
       "pindolol",
       "propranolol"
      ]
     },
     {
      "id": "dex",
      "label": "Dexmedetomidine",
      "title": "Dexmedetomidine: before each dose and after",
      "steps": [
       {
        "when": "Before dosing",
        "what": "**Pulse, blood pressure including standing**, fall and fainting risk"
       },
       {
        "when": "Before a repeat dose",
        "what": "Skip the dose if systolic below 90, diastolic below 60, pulse below 60, or standing drops of 20 systolic or 10 diastolic or more"
       },
       {
        "when": "Before walking",
        "what": "**Alert** and free of dizziness"
       },
       {
        "when": "For at least 8 hours",
        "what": "Sleepiness: **no driving** or machinery"
       },
       {
        "when": "Precedex infusion",
        "what": "Continuous **ECG, blood pressure and breathing**"
       }
      ],
      "note": "Avoid Igalmi with low blood pressure, advanced heart block, severe ventricular dysfunction, previous fainting, known QT prolongation, arrhythmia, symptomatic slow heart rate, or low potassium or magnesium.",
      "from": [
       "dexmedetomidine"
      ]
     },
     {
      "id": "other",
      "label": "Other sedatives",
      "title": "Buspirone, phenobarbital and meprobamate",
      "head": [
       "Drug",
       "What to follow"
      ],
      "steps": [
       {
        "when": "Buspirone",
        "what": "No routine monitoring; **reassess after 3 to 4 weeks**; serotonin syndrome with SSRIs, SNRIs or triptans"
       },
       {
        "when": "Phenobarbital",
        "what": "**Levels** (sedated therapeutic range 5 to 40 mcg/mL), breathing, sedation, mood and suicide risk; blood, kidney and liver tests in long use"
       },
       {
        "when": "Meprobamate",
        "what": "**Suicide risk**, quantity dispensed and dose escalation"
       }
      ],
      "from": [
       "buspirone",
       "phenobarbital",
       "meprobamate"
      ]
     }
    ],
    "questions": [
     {
      "id": "ax-mon-1",
      "pool": "part",
      "topic": "Monitoring: Anxiolytics and sedatives",
      "kind": "fact",
      "stem": "Which tests are listed as periodic with prolonged chlordiazepoxide use?",
      "options": [
       {
        "t": "Lithium levels and sodium"
       },
       {
        "t": "Blood counts and liver tests"
       },
       {
        "t": "Thyroid tests and calcium"
       },
       {
        "t": "Fasting glucose and lipids"
       }
      ],
      "answer": 1,
      "why": "The entry lists blood counts and liver tests.",
      "whyNot": [
       "",
       "",
       "",
       ""
      ],
      "from": [
       "chlordiazepoxide"
      ]
     },
     {
      "id": "ax-mon-2",
      "pool": "part",
      "topic": "Monitoring: Anxiolytics and sedatives",
      "kind": "fact",
      "stem": "After flumazenil, for how long is resedation watched for?",
      "options": [
       {
        "t": "Up to 10 minutes"
       },
       {
        "t": "Up to 7 days"
       },
       {
        "t": "Up to 120 minutes"
       },
       {
        "t": "No watch is needed"
       }
      ],
      "answer": 2,
      "why": "Resedation and breathing depression are watched for up to 120 minutes, and overdose patients until stable.",
      "whyNot": [
       "",
       "",
       "",
       ""
      ],
      "from": [
       "flumazenil"
      ]
     },
     {
      "id": "ax-mon-3",
      "pool": "part",
      "topic": "Monitoring: Anxiolytics and sedatives",
      "kind": "case",
      "stem": "A man uses dexmedetomidine film at home for agitation. How often may he take a dose?",
      "options": [
       {
        "t": "Every 2 hours if needed"
       },
       {
        "t": "Three times in one hour"
       },
       {
        "t": "Once a week at most"
       },
       {
        "t": "Once in 12 hours at most"
       }
      ],
      "answer": 3,
      "why": "At home: never more than one dose in 12 hours.",
      "whyNot": [
       "",
       "",
       "",
       ""
      ],
      "from": [
       "dexmedetomidine"
      ]
     },
     {
      "id": "ax-mon-4",
      "pool": "part",
      "topic": "Monitoring: Anxiolytics and sedatives",
      "kind": "fact",
      "stem": "Before quazepam is prescribed, which problem is screened for?",
      "options": [
       {
        "t": "Sleep apnoea"
       },
       {
        "t": "Porphyria"
       },
       {
        "t": "Thyroid disease"
       },
       {
        "t": "Gout"
       }
      ],
      "answer": 0,
      "why": "Quazepam is contraindicated in known or suspected sleep apnoea and pulmonary insufficiency.",
      "whyNot": [
       "",
       "",
       "",
       ""
      ],
      "from": [
       "quazepam"
      ]
     },
     {
      "id": "ax-mon-5",
      "pool": "part",
      "topic": "Monitoring: Anxiolytics and sedatives",
      "kind": "case",
      "stem": "A woman is on atenolol. Which result decides her maximum dose?",
      "options": [
       {
        "t": "Liver enzymes"
       },
       {
        "t": "Kidney function"
       },
       {
        "t": "Serum calcium"
       },
       {
        "t": "White cell count"
       }
      ],
      "answer": 1,
      "why": "Atenolol is cleared by the kidneys, with caps below a creatinine clearance of 35.",
      "whyNot": [
       "",
       "",
       "",
       ""
      ],
      "from": [
       "atenolol"
      ]
     },
     {
      "id": "ax-mon-6",
      "pool": "part",
      "topic": "Monitoring: Anxiolytics and sedatives",
      "kind": "fact",
      "stem": "What sedated therapeutic range is listed for phenobarbital levels?",
      "options": [
       {
        "t": "50 to 80 mcg/mL"
       },
       {
        "t": "100 to 200 mcg/mL"
       },
       {
        "t": "5 to 40 mcg/mL"
       },
       {
        "t": "300 to 400 mcg/mL"
       }
      ],
      "answer": 2,
      "why": "5 to 40 mcg/mL is the sedated therapeutic range; 100 to 200 mcg/mL is the usual lethal level.",
      "whyNot": [
       "",
       "",
       "",
       ""
      ],
      "from": [
       "phenobarbital"
      ]
     }
    ]
   },
   "interactions": {
    "status": "reviewed",
    "reviewed": "2026-12-27",
    "lead": "The pairs worth knowing by heart. Every drug page has the full list.",
    "pairs": [
     {
      "a": "Benzodiazepines",
      "b": "opioids",
      "text": "**Profound sedation, respiratory depression, coma and death**. Boxed.",
      "dir": "risk",
      "from": [
       "alprazolam",
       "chlordiazepoxide",
       "clonazepam",
       "clorazepate",
       "diazepam",
       "lorazepam",
       "oxazepam",
       "estazolam",
       "flurazepam",
       "quazepam",
       "temazepam",
       "triazolam",
       "midazolam"
      ]
     },
     {
      "a": "Benzodiazepines",
      "b": "alcohol and other CNS depressants",
      "text": "**Sedation adds up**, with a risk to breathing.",
      "dir": "risk",
      "from": [
       "alprazolam",
       "diazepam",
       "triazolam",
       "temazepam"
      ]
     },
     {
      "a": "Alprazolam, triazolam or estazolam",
      "b": "ketoconazole or itraconazole",
      "text": "**Contraindicated**. Clarithromycin is also contraindicated with alprazolam and avoided with triazolam. With ritonavir the alprazolam dose is halved (back to target after 10 to 14 days), while triazolam is contraindicated.",
      "dir": "no",
      "from": [
       "alprazolam",
       "triazolam",
       "estazolam"
      ]
     },
     {
      "a": "Midazolam",
      "b": "erythromycin, diltiazem, verapamil or other CYP3A4 inhibitors",
      "text": "Sedation is **prolonged**.",
      "dir": "up",
      "from": [
       "midazolam"
      ]
     },
     {
      "a": "Lorazepam",
      "b": "valproate or probenecid",
      "text": "Lorazepam levels **rise**. The lorazepam dose is cut by about 50%.",
      "dir": "up",
      "from": [
       "lorazepam"
      ]
     },
     {
      "a": "Lorazepam",
      "b": "clozapine or haloperidol",
      "text": "Clozapine: marked sedation, low blood pressure, delirium and **respiratory arrest** reported. Haloperidol (injection label): apnoea, coma, arrhythmia and death reported, although an ACEP 2024 policy lists the pair as an option for agitation.",
      "dir": "risk",
      "from": [
       "lorazepam"
      ]
     },
     {
      "a": "Clonazepam",
      "b": "phenytoin, carbamazepine, lamotrigine or phenobarbital",
      "text": "Clonazepam levels **fall** by about 38%.",
      "dir": "down",
      "from": [
       "clonazepam"
      ]
     },
     {
      "a": "Diazepam",
      "b": "cimetidine, ketoconazole, fluvoxamine, fluoxetine or omeprazole",
      "text": "Sedation may be **stronger or longer**.",
      "dir": "up",
      "from": [
       "diazepam"
      ]
     },
     {
      "a": "Flumazenil",
      "b": "serious cyclic antidepressant overdose",
      "text": "**Contraindicated** when there are signs of it. In mixed overdose, the other drug's toxicity can emerge after reversal.",
      "dir": "no",
      "from": [
       "flumazenil"
      ]
     },
     {
      "a": "Buspirone",
      "b": "an MAOI",
      "text": "**Contraindicated**, also within 14 days of stopping the MAOI.",
      "dir": "no",
      "from": [
       "buspirone"
      ]
     },
     {
      "a": "Buspirone",
      "b": "itraconazole, nefazodone, erythromycin, diltiazem or grapefruit juice",
      "text": "Levels **rise sharply**. With itraconazole the label uses 2.5 mg daily.",
      "dir": "up",
      "from": [
       "buspirone"
      ]
     },
     {
      "a": "Buspirone",
      "b": "rifampin",
      "text": "Levels **fall** by about 90%.",
      "dir": "down",
      "from": [
       "buspirone"
      ]
     },
     {
      "a": "Atenolol, metoprolol or propranolol",
      "b": "verapamil or diltiazem",
      "text": "**Slow pulse and heart block**.",
      "dir": "risk",
      "from": [
       "atenolol",
       "metoprolol",
       "propranolol"
      ]
     },
     {
      "a": "Atenolol, metoprolol or propranolol",
      "b": "clonidine",
      "text": "The atenolol and metoprolol labels withdraw the beta-blocker **several days before** clonidine is tapered. With propranolol, rebound hypertension can follow clonidine withdrawal.",
      "dir": "risk",
      "from": [
       "atenolol",
       "metoprolol",
       "propranolol"
      ]
     },
     {
      "a": "Metoprolol or propranolol",
      "b": "fluoxetine or paroxetine",
      "text": "CYP2D6 inhibition **raises** the beta-blocker level. Metoprolol can double.",
      "dir": "up",
      "from": [
       "metoprolol",
       "propranolol"
      ]
     },
     {
      "a": "Pindolol",
      "b": "thioridazine",
      "text": "**Do not combine**: both levels rise.",
      "dir": "no",
      "from": [
       "pindolol"
      ]
     },
     {
      "a": "Phenobarbital or pentobarbital",
      "b": "warfarin, corticosteroids or hormonal contraceptives",
      "text": "Enzyme induction makes them **work less well**. Oestrogens and progestins are both affected, so a progestin-only method is not a safe swap.",
      "dir": "down",
      "from": [
       "phenobarbital",
       "pentobarbital"
      ]
     },
     {
      "a": "Phenobarbital",
      "b": "valproate",
      "text": "Phenobarbital levels **rise**.",
      "dir": "up",
      "from": [
       "phenobarbital"
      ]
     },
     {
      "a": "Dexmedetomidine film",
      "b": "other QT-prolonging drugs",
      "text": "**Avoid** the combination. Sedatives and opioids also add sedation.",
      "dir": "no",
      "from": [
       "dexmedetomidine"
      ]
     }
    ],
    "questions": [
     {
      "id": "ax-int-1",
      "pool": "part",
      "topic": "Interactions: Anxiolytics and sedatives",
      "kind": "case",
      "stem": "A man on alprazolam is started on ritonavir. What happens to the alprazolam dose?",
      "options": [
       {
        "t": "Double the dose"
       },
       {
        "t": "Halve the dose"
       },
       {
        "t": "Keep the dose"
       },
       {
        "t": "Space the doses"
       }
      ],
      "answer": 1,
      "why": "Ritonavir: halve the alprazolam dose, and return to target after 10 to 14 days.",
      "whyNot": [
       "",
       "",
       "",
       ""
      ],
      "from": [
       "alprazolam"
      ]
     },
     {
      "id": "ax-int-2",
      "pool": "part",
      "topic": "Interactions: Anxiolytics and sedatives",
      "kind": "fact",
      "stem": "Which of these raises lorazepam levels?",
      "options": [
       {
        "t": "Carbamazepine"
       },
       {
        "t": "Phenytoin"
       },
       {
        "t": "Probenecid"
       },
       {
        "t": "Rifampin"
       }
      ],
      "answer": 2,
      "why": "Valproate and probenecid raise lorazepam levels.",
      "whyNot": [
       "",
       "",
       "",
       ""
      ],
      "from": [
       "lorazepam"
      ]
     },
     {
      "id": "ax-int-3",
      "pool": "part",
      "topic": "Interactions: Anxiolytics and sedatives",
      "kind": "fact",
      "stem": "What does rifampin do to buspirone levels?",
      "options": [
       {
        "t": "Raises them greatly"
       },
       {
        "t": "Leaves them as before"
       },
       {
        "t": "Doubles the half-life"
       },
       {
        "t": "Lowers them greatly"
       }
      ],
      "answer": 3,
      "why": "Rifampin lowers buspirone levels by about 90%.",
      "whyNot": [
       "",
       "",
       "",
       ""
      ],
      "from": [
       "buspirone"
      ]
     },
     {
      "id": "ax-int-4",
      "pool": "part",
      "topic": "Interactions: Anxiolytics and sedatives",
      "kind": "fact",
      "stem": "Which pair risks a slow pulse and heart block?",
      "options": [
       {
        "t": "Atenolol and verapamil"
       },
       {
        "t": "Buspirone and rifampin"
       },
       {
        "t": "Lorazepam and probenecid"
       },
       {
        "t": "Oxazepam and alcohol"
       }
      ],
      "answer": 0,
      "why": "Calcium channel blockers such as verapamil add to beta-blockade.",
      "whyNot": [
       "",
       "",
       "",
       ""
      ],
      "from": [
       "atenolol"
      ]
     },
     {
      "id": "ax-int-5",
      "pool": "part",
      "topic": "Interactions: Anxiolytics and sedatives",
      "kind": "case",
      "stem": "A woman on clonazepam starts carbamazepine. What happens to the clonazepam level?",
      "options": [
       {
        "t": "It rises"
       },
       {
        "t": "It falls"
       },
       {
        "t": "It stays the same"
       },
       {
        "t": "It doubles"
       }
      ],
      "answer": 1,
      "why": "Enzyme inducers lower clonazepam levels by about 38%.",
      "whyNot": [
       "",
       "",
       "",
       ""
      ],
      "from": [
       "clonazepam"
      ]
     },
     {
      "id": "ax-int-6",
      "pool": "part",
      "topic": "Interactions: Anxiolytics and sedatives",
      "kind": "case",
      "stem": "A man on propranolol is started on fluoxetine. What happens to the propranolol level?",
      "options": [
       {
        "t": "It falls"
       },
       {
        "t": "It stays the same"
       },
       {
        "t": "It rises"
       },
       {
        "t": "It drops to zero"
       }
      ],
      "answer": 2,
      "why": "Fluoxetine inhibits CYP2D6.",
      "whyNot": [
       "",
       "",
       "",
       ""
      ],
      "from": [
       "propranolol"
      ]
     }
    ]
   },
   "special": {
    "status": "reviewed",
    "reviewed": "2026-12-27",
    "cols": [
     {
      "id": "kidney",
      "label": "Kidney",
      "cats": [
       {
        "label": "Not recommended if severe",
        "drugs": {
         "buspirone": "CrCl 10 to 70: exposure about 4-fold higher",
         "lorazepam": "Injection: caution with repeat doses; not recommended in renal failure"
        }
       },
       {
        "label": "Lower dose or longer interval",
        "drugs": {
         "atenolol": "Cap the dose below CrCl 35",
         "nadolol": "Lengthen the interval",
         "midazolam": "Acute renal failure: smaller doses",
         "pentobarbital": "Reduce the dose",
         "phenobarbital": "Reduce the dose"
        }
       },
       {
        "label": "Caution or higher levels, no dose figure",
        "drugs": {
         "clonazepam": "Metabolites leave by the kidneys",
         "diazepam": "Metabolites leave by the kidneys",
         "estazolam": "Label asks for caution",
         "meprobamate": "Can accumulate",
         "methohexital": "Use with caution",
         "pindolol": "Use with caution",
         "propranolol": "Chronic renal failure: levels 2 to 3 times higher"
        }
       },
       {
        "label": "No dose change",
        "drugs": {
         "metoprolol": "",
         "dexmedetomidine": "No significant change in levels",
         "flumazenil": "Levels not significantly changed"
        }
       },
       {
        "label": "No specific dose given",
        "drugs": {
         "alprazolam": "",
         "chlordiazepoxide": "Usual precautions",
         "clorazepate": "",
         "oxazepam": "",
         "flurazepam": "Watch for excess sedation",
         "quazepam": "",
         "temazepam": "Usual precautions",
         "triazolam": ""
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
         "clonazepam": "Significant liver disease",
         "diazepam": "Severe insufficiency",
         "phenobarbital": "Marked impairment; otherwise reduce"
        }
       },
       {
        "label": "Not recommended if severe",
        "drugs": {
         "buspirone": "Exposure about 13-fold higher"
        }
       },
       {
        "label": "Lower dose advised",
        "drugs": {
         "alprazolam": "Lower the dose",
         "lorazepam": "Severe: lower doses may be enough. Injection not recommended in liver failure",
         "dexmedetomidine": "Igalmi doses are lowered; no home use",
         "pentobarbital": "Lower start; not with early hepatic coma",
         "metoprolol": "Start low, raise slowly",
         "flumazenil": "Same first dose; smaller or less frequent repeats"
        }
       },
       {
        "label": "Caution or higher levels, no dose figure",
        "drugs": {
         "midazolam": "Cirrhosis: half-life up 2.5 times",
         "estazolam": "Label asks for caution",
         "chlordiazepoxide": "Cirrhosis: clearance about 3-fold lower; metabolites accumulate",
         "meprobamate": "Can accumulate",
         "methohexital": "Severe: consider another agent",
         "pindolol": "Use with caution",
         "propranolol": "Cirrhosis: levels about 2.5 times higher"
        }
       },
       {
        "label": "Little or no liver metabolism",
        "drugs": {
         "atenolol": "",
         "nadolol": "Not metabolised"
        }
       },
       {
        "label": "No specific dose given",
        "drugs": {
         "clorazepate": "Check liver tests in long use",
         "oxazepam": "No active metabolite",
         "flurazepam": "Watch for excess sedation",
         "quazepam": "",
         "temazepam": "Usual precautions",
         "triazolam": ""
        }
       }
      ]
     },
     {
      "id": "older",
      "label": "Older adults",
      "shared": "The first row is the 2023 Beers Criteria. For benzodiazepines the criteria list exceptions: seizures, REM sleep behaviour disorder, benzodiazepine or alcohol withdrawal, severe generalised anxiety, anaesthesia for procedures. The notes give the label start if one is used. A drug in a lower row is not thereby recommended: sedatives add to falls, confusion and breathing risk.",
      "cats": [
       {
        "label": "Beers Criteria 2023: avoid",
        "drugs": {
         "meprobamate": "Dependence and marked sedation",
         "alprazolam": "If used: start low",
         "chlordiazepoxide": "If used: 10 mg a day or less at first",
         "clonazepam": "If used: start low",
         "clorazepate": "If used: 7.5 to 15 mg a day",
         "diazepam": "If used: 2 to 2.5 mg; accumulates",
         "lorazepam": "If used: start 1 to 2 mg a day",
         "midazolam": "If used: lower doses; more breathing depression",
         "oxazepam": "If used: 10 mg three times a day",
         "estazolam": "If used: 0.5 mg if small or debilitated",
         "temazepam": "If used: start 7.5 mg",
         "triazolam": "If used: start 0.125 mg, maximum 0.25 mg",
         "phenobarbital": "No exceptions listed; may excite or confuse"
        }
       },
       {
        "label": "Off the main Beers list, still potentially inappropriate",
        "drugs": {
         "flurazepam": "15 mg only",
         "quazepam": "Start low; more sensitive",
         "pentobarbital": "Lower dose"
        }
       },
       {
        "label": "Start lower or go carefully",
        "drugs": {
         "atenolol": "Start low",
         "metoprolol": "Start low",
         "propranolol": "Low end of the range",
         "methohexital": "Low end of the range",
         "dexmedetomidine": "Lower Igalmi doses"
        }
       },
       {
        "label": "Dose by kidney function",
        "drugs": {
         "nadolol": "Adjust the interval"
        }
       },
       {
        "label": "No lower dose given",
        "drugs": {
         "flumazenil": "Usual doses",
         "buspirone": "Similar safety at 65 and over",
         "pindolol": "Longer half-life"
        }
       }
      ]
     },
     {
      "id": "children",
      "label": "Under 18",
      "shared": "A use or dose in children for one purpose is not approval for a psychiatric use.",
      "cats": [
       {
        "label": "Labelled use or dose for some ages",
        "drugs": {
         "chlordiazepoxide": "From 6; not under 6",
         "clonazepam": "Seizures. Panic not established",
         "clorazepate": "Seizures from 9",
         "diazepam": "Tablets from 6 months",
         "midazolam": "Weight-based sedation dosing",
         "meprobamate": "From 6",
         "methohexital": "Over 1 month, rectal or IM",
         "dexmedetomidine": "Precedex for procedures from 1 month. Igalmi not established",
         "flumazenil": "Sedation reversal from 1",
         "metoprolol": "Succinate for hypertension from 6",
         "pentobarbital": "IM dose by weight",
         "phenobarbital": "Seizure dosing; may excite; linked to cognitive deficits"
        }
       },
       {
        "label": "Not established or too little data",
        "drugs": {
         "alprazolam": "",
         "estazolam": "",
         "flurazepam": "",
         "quazepam": "",
         "temazepam": "",
         "triazolam": "",
         "atenolol": "",
         "nadolol": "",
         "pindolol": "",
         "propranolol": "",
         "oxazepam": "Under 6; no dose for 6 to 12",
         "lorazepam": "Tablets under 12; injection sedation under 18"
        }
       },
       {
        "label": "No benefit in trials",
        "drugs": {
         "buspirone": "Ages 6 to 17"
        }
       }
      ]
     },
     {
      "id": "pregnancy",
      "label": "Pregnancy",
      "shared": "Read the full entry before drawing any conclusion. The rows group what each one says.",
      "cats": [
       {
        "label": "Harm to the fetus, or avoid in a stated period",
        "drugs": {
         "atenolol": "Can harm the fetus; small babies",
         "pentobarbital": "Can harm the fetus",
         "phenobarbital": "Can harm the fetus; neonatal withdrawal",
         "meprobamate": "Almost always avoid in the first trimester",
         "chlordiazepoxide": "Avoid in the first trimester; late use: newborn sedation and withdrawal",
         "lorazepam": "Avoid in the first trimester; late use: newborn withdrawal and breathing depression"
        }
       },
       {
        "label": "Only if benefit outweighs risk, or clearly needed",
        "drugs": {
         "flumazenil": "Not recommended in labour and delivery",
         "buspirone": "Only if clearly needed",
         "nadolol": "Newborn slow pulse and low glucose",
         "pindolol": "No adequate human studies",
         "propranolol": "Growth restriction and newborn effects reported"
        }
       },
       {
        "label": "Effects on the newborn are the stated concern",
        "drugs": {
         "alprazolam": "Sedation and withdrawal",
         "clonazepam": "Sedation and withdrawal",
         "clorazepate": "Sedation and withdrawal",
         "diazepam": "Sedation and withdrawal; animal malformations",
         "midazolam": "Sedation and withdrawal",
         "oxazepam": "Sedation and withdrawal",
         "estazolam": "Sedation and withdrawal",
         "flurazepam": "Sedation and withdrawal",
         "quazepam": "Sedation and withdrawal",
         "temazepam": "Sedation and withdrawal",
         "triazolam": "Sedation and withdrawal",
         "metoprolol": "Slow pulse, low pressure and glucose"
        }
       },
       {
        "label": "No or too few human data",
        "drugs": {
         "methohexital": "No harm in animals",
         "dexmedetomidine": "No specific data for Igalmi"
        }
       }
      ]
     }
    ]
   },
   "cases": {
    "status": "reviewed",
    "reviewed": "2026-12-27",
    "note": "A study question about drug profiles. It is not a treatment recommendation.",
    "questions": [
     {
      "id": "ax-case-01",
      "pool": "part",
      "topic": "Profiles: Anxiolytics and sedatives",
      "kind": "case",
      "stem": "A 34-year-old man drives for work and wants to stay alert. Looking only at sedation, which of these four is rated lowest?",
      "options": [
       {
        "t": "Alprazolam",
        "drug": "alprazolam"
       },
       {
        "t": "Lorazepam",
        "drug": "lorazepam"
       },
       {
        "t": "Temazepam",
        "drug": "temazepam"
       },
       {
        "t": "Buspirone",
        "drug": "buspirone"
       }
      ],
      "answer": 3,
      "why": "**Buspirone** is rated low for sedation. Its effect takes weeks.",
      "whyNot": [
       "Rated high.",
       "Rated high.",
       "Rated high.",
       ""
      ],
      "cmp": "sedation",
      "from": [
       "alprazolam",
       "lorazepam",
       "temazepam",
       "buspirone"
      ]
     },
     {
      "id": "ax-case-02",
      "pool": "part",
      "topic": "Profiles: Anxiolytics and sedatives",
      "kind": "case",
      "stem": "A 41-year-old man has had an alcohol use disorder. Looking only at dependence, which of these four is rated lowest?",
      "options": [
       {
        "t": "Diazepam",
        "drug": "diazepam"
       },
       {
        "t": "Clonazepam",
        "drug": "clonazepam"
       },
       {
        "t": "Buspirone",
        "drug": "buspirone"
       },
       {
        "t": "Phenobarbital",
        "drug": "phenobarbital"
       }
      ],
      "answer": 2,
      "why": "**Buspirone** is rated none or minimal for dependence. It does not treat sedative withdrawal.",
      "whyNot": [
       "Rated high.",
       "Rated high.",
       "",
       "Rated high."
      ],
      "cmp": "dependence",
      "from": [
       "diazepam",
       "clonazepam",
       "buspirone",
       "phenobarbital"
      ]
     },
     {
      "id": "ax-case-03",
      "pool": "part",
      "topic": "Profiles: Anxiolytics and sedatives",
      "kind": "case",
      "stem": "A team is reviewing safety for a woman with suicidal thoughts. Looking only at overdose danger, which of these four is rated highest?",
      "options": [
       {
        "t": "Oxazepam",
        "drug": "oxazepam"
       },
       {
        "t": "Phenobarbital",
        "drug": "phenobarbital"
       },
       {
        "t": "Temazepam",
        "drug": "temazepam"
       },
       {
        "t": "Buspirone",
        "drug": "buspirone"
       }
      ],
      "answer": 1,
      "why": "**Phenobarbital** is rated high for overdose danger. A lower rating does not mean safe.",
      "whyNot": [
       "Rated low.",
       "",
       "Rated low.",
       "Rated low."
      ],
      "cmp": "overdose",
      "from": [
       "oxazepam",
       "phenobarbital",
       "temazepam",
       "buspirone"
      ]
     },
     {
      "id": "ax-case-04",
      "pool": "part",
      "topic": "Profiles: Anxiolytics and sedatives",
      "kind": "case",
      "stem": "A team is comparing four drugs for a 72-year-old woman with memory complaints. Looking only at cognitive or memory effects, which of these four is rated highest?",
      "options": [
       {
        "t": "Flurazepam",
        "drug": "flurazepam"
       },
       {
        "t": "Buspirone",
        "drug": "buspirone"
       },
       {
        "t": "Propranolol",
        "drug": "propranolol"
       },
       {
        "t": "Metoprolol",
        "drug": "metoprolol"
       }
      ],
      "answer": 0,
      "why": "**Flurazepam** is rated high for cognitive or memory effects.",
      "whyNot": [
       "",
       "Rated none or minimal.",
       "Rated none or minimal.",
       "Rated low."
      ],
      "cmp": "cognitive",
      "from": [
       "flurazepam",
       "buspirone",
       "propranolol",
       "metoprolol"
      ]
     },
     {
      "id": "ax-case-05",
      "pool": "part",
      "topic": "Profiles: Anxiolytics and sedatives",
      "kind": "case",
      "stem": "A 66-year-old man takes many other medicines. Looking only at drug interactions, which of these four is rated lowest?",
      "options": [
       {
        "t": "Alprazolam",
        "drug": "alprazolam"
       },
       {
        "t": "Triazolam",
        "drug": "triazolam"
       },
       {
        "t": "Buspirone",
        "drug": "buspirone"
       },
       {
        "t": "Oxazepam",
        "drug": "oxazepam"
       }
      ],
      "answer": 3,
      "why": "**Oxazepam** is rated low for drug interactions. Opioids and alcohol still add to its effect.",
      "whyNot": [
       "Rated high.",
       "Rated high.",
       "Rated high.",
       ""
      ],
      "cmp": "interact",
      "from": [
       "alprazolam",
       "triazolam",
       "buspirone",
       "oxazepam"
      ]
     },
     {
      "id": "ax-case-06",
      "pool": "part",
      "topic": "Profiles: Anxiolytics and sedatives",
      "kind": "case",
      "stem": "A team is comparing how quickly four drugs begin to act. Looking only at speed of onset, which of these four is rated highest?",
      "options": [
       {
        "t": "Oxazepam",
        "drug": "oxazepam"
       },
       {
        "t": "Buspirone",
        "drug": "buspirone"
       },
       {
        "t": "Diazepam",
        "drug": "diazepam"
       },
       {
        "t": "Phenobarbital",
        "drug": "phenobarbital"
       }
      ],
      "answer": 2,
      "why": "**Diazepam** is rated high for speed of onset. Fast onset is one profile point, not a reason to choose a drug.",
      "whyNot": [
       "Rated low.",
       "Rated low.",
       "",
       "Rated low."
      ],
      "cmp": "onset",
      "from": [
       "oxazepam",
       "buspirone",
       "diazepam",
       "phenobarbital"
      ]
     },
     {
      "id": "ax-case-07",
      "pool": "part",
      "topic": "Profiles: Anxiolytics and sedatives",
      "kind": "case",
      "stem": "A 50-year-old woman is on several other medicines. Looking only at drug interactions, which of these four is rated highest?",
      "options": [
       {
        "t": "Oxazepam",
        "drug": "oxazepam"
       },
       {
        "t": "Buspirone",
        "drug": "buspirone"
       },
       {
        "t": "Temazepam",
        "drug": "temazepam"
       },
       {
        "t": "Atenolol",
        "drug": "atenolol"
       }
      ],
      "answer": 1,
      "why": "**Buspirone** is rated high for drug interactions.",
      "whyNot": [
       "Rated low.",
       "",
       "Rated low.",
       "Rated low."
      ],
      "cmp": "interact",
      "from": [
       "oxazepam",
       "buspirone",
       "temazepam",
       "atenolol"
      ]
     },
     {
      "id": "ax-case-08",
      "pool": "part",
      "topic": "Profiles: Anxiolytics and sedatives",
      "kind": "case",
      "stem": "A team is comparing four drugs before prescribing. Looking only at overdose danger, which of these four is rated lowest?",
      "options": [
       {
        "t": "Buspirone",
        "drug": "buspirone"
       },
       {
        "t": "Phenobarbital",
        "drug": "phenobarbital"
       },
       {
        "t": "Meprobamate",
        "drug": "meprobamate"
       },
       {
        "t": "Pentobarbital",
        "drug": "pentobarbital"
       }
      ],
      "answer": 0,
      "why": "**Buspirone** is rated low for overdose danger. Low is not the same as safe in every case.",
      "whyNot": [
       "",
       "Rated high.",
       "Rated high.",
       "Rated high."
      ],
      "cmp": "overdose",
      "from": [
       "buspirone",
       "phenobarbital",
       "meprobamate",
       "pentobarbital"
      ]
     }
    ]
   },
   "mnemonics": {
    "status": "reviewed",
    "reviewed": "2026-12-27",
    "items": [
     {
      "id": "ax-mn-1",
      "kind": "app",
      "title": "The three parts of the benzodiazepine box",
      "phrase": "Open A Door",
      "letters": [
       [
        "O",
        "Opioids taken with it"
       ],
       [
        "A",
        "Abuse, misuse and addiction"
       ],
       [
        "D",
        "Dependence and withdrawal reactions"
       ]
      ],
      "note": "Midazolam has its own boxed wording.",
      "from": [
       "alprazolam",
       "chlordiazepoxide",
       "clonazepam",
       "clorazepate",
       "diazepam",
       "lorazepam",
       "oxazepam",
       "estazolam",
       "flurazepam",
       "quazepam",
       "temazepam",
       "triazolam",
       "midazolam"
      ]
     },
     {
      "id": "ax-mn-2",
      "kind": "app",
      "title": "Three never given with ketoconazole or itraconazole",
      "phrase": "Always Think Enzymes",
      "letters": [
       [
        "A",
        "Alprazolam"
       ],
       [
        "T",
        "Triazolam"
       ],
       [
        "E",
        "Estazolam"
       ]
      ],
      "note": "Not a list of safe ones: the effects of midazolam and diazepam can also rise with these drugs.",
      "from": [
       "alprazolam",
       "triazolam",
       "estazolam"
      ]
     },
     {
      "id": "ax-mn-3",
      "kind": "app",
      "title": "Benzodiazepines labelled for alcohol withdrawal",
      "phrase": "Calm Days Coming On",
      "letters": [
       [
        "C",
        "Chlordiazepoxide"
       ],
       [
        "D",
        "Diazepam"
       ],
       [
        "C",
        "Clorazepate"
       ],
       [
        "O",
        "Oxazepam"
       ]
      ],
      "note": "US labelling only. A benzodiazepine missing here is not ruled out for alcohol withdrawal.",
      "from": [
       "chlordiazepoxide",
       "diazepam",
       "clorazepate",
       "oxazepam"
      ]
     },
     {
      "id": "ax-mn-4",
      "kind": "app",
      "title": "Nonselective beta-blockers: not in asthma",
      "phrase": "No Puffing, Please",
      "letters": [
       [
        "N",
        "Nadolol"
       ],
       [
        "P",
        "Propranolol"
       ],
       [
        "P",
        "Pindolol"
       ]
      ],
      "note": "Selective is not the same as safe: atenolol is generally avoided in asthma too, and metoprolol can cause bronchospasm.",
      "from": [
       "nadolol",
       "propranolol",
       "pindolol"
      ]
     },
     {
      "id": "ax-mn-5",
      "kind": "app",
      "title": "Dexmedetomidine: what to watch for",
      "phrase": "Sleepy, Low, Slow, Quiet",
      "letters": [
       [
        "S",
        "Sleepiness"
       ],
       [
        "L",
        "Low blood pressure"
       ],
       [
        "S",
        "Slow heart rate"
       ],
       [
        "Q",
        "QT prolongation"
       ]
      ],
      "note": "Not the full list. Standing blood pressure and fainting risk also matter.",
      "from": [
       "dexmedetomidine"
      ]
     },
     {
      "id": "ax-mn-6",
      "kind": "app",
      "title": "Flumazenil: what can still go wrong",
      "phrase": "Stay Right Alongside",
      "letters": [
       [
        "S",
        "Seizures"
       ],
       [
        "R",
        "Resedation"
       ],
       [
        "A",
        "Airway and breathing still need support"
       ]
      ],
      "from": [
       "flumazenil"
      ]
     }
    ]
   }
  },
  "hypnotics": {
   "status": "reviewed",
   "reviewed": "2026-12-27",
   "rxActs": true,
   "boxed": {
    "sharedLabel": "No shared box",
    "shared": "There is **no box for the whole class**. 4 of the 13 drugs here have a US boxed warning: three Z drugs and sodium oxybate. A drug with no box can still be dangerous: zopiclone (no US label), the orexin antagonists and ramelteon also list complex sleep behaviours.",
    "exceptions": [
     {
      "drugs": [
       "eszopiclone",
       "zaleplon",
       "zolpidem"
      ],
      "text": "**Complex sleep behaviours** (such as sleep-walking and sleep-driving while not fully awake) that can cause **serious injury or death**. **Stop at once** if one occurs."
     },
     {
      "drugs": [
       "sodium-oxybate"
      ],
      "text": "**Central nervous system depression**, with clinically significant **respiratory depression** and obtundation. **Abuse and misuse**: it is GHB. Available only through a **REMS** restricted programme."
     }
    ],
    "none": [
     "agomelatine",
     "daridorexant",
     "lemborexant",
     "melatonin",
     "prazosin",
     "ramelteon",
     "suvorexant",
     "tasimelteon",
     "zopiclone"
    ],
    "sources": [
     {
      "label": "Lunesta label, DailyMed (revised 7/2023)",
      "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=3821f4b7-a3c8-4920-ba80-18aa96532c09"
     },
     {
      "label": "Zaleplon capsules label, DailyMed (updated 10/2025)",
      "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=9c83b71e-8344-4c77-b7f6-a9c862f9e7dd"
     },
     {
      "label": "AMBIEN (zolpidem tartrate) tablets, Cosette, label effective 2025-02-07 (FDALabel mirror)",
      "url": "https://nctr-crs.fda.gov/fdalabel/services/spl/set-ids/747949c5-2c91-4909-8a07-71b6826f8e97/spl-doc"
     },
     {
      "label": "Xyrem label (revised 7/2025), DailyMed",
      "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=926eb076-a4a8-45e4-91ef-411f0aa4f3ca"
     }
    ]
   },
   "mustKnow": [
    {
     "id": "hy-mk-01",
     "title": "Complex sleep behaviours",
     "text": "Sleep-walking, sleep-driving and other acts while {{not fully awake}} can cause serious injury or death. Zolpidem, zaleplon and eszopiclone carry a {{boxed warning}}: {{stop at once}}. A past episode on the drug is a {{contraindication}}, for zopiclone too; the FDA advises against all three boxed drugs after an episode on any. UK information for zopiclone says they can happen from the {{first dose}}. The {{orexin antagonists}} and ramelteon list them too; after an episode on an orexin antagonist, {{stop}} it.",
     "drugs": [
      "zolpidem",
      "zaleplon",
      "eszopiclone",
      "zopiclone",
      "suvorexant",
      "lemborexant",
      "daridorexant",
      "ramelteon"
     ],
     "sources": [
      {
       "label": "AMBIEN (zolpidem tartrate) tablets, Cosette, label effective 2025-02-07 (FDALabel mirror)",
       "url": "https://nctr-crs.fda.gov/fdalabel/services/spl/set-ids/747949c5-2c91-4909-8a07-71b6826f8e97/spl-doc"
      },
      {
       "label": "Zaleplon capsules label, DailyMed (updated 10/2025)",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=9c83b71e-8344-4c77-b7f6-a9c862f9e7dd"
      },
      {
       "label": "Lunesta label, DailyMed (revised 7/2023)",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=3821f4b7-a3c8-4920-ba80-18aa96532c09"
      },
      {
       "label": "Zopiclone 7.5 mg tablets SmPC, emc (Milpharm, revised April 2026)",
       "url": "https://www.medicines.org.uk/emc/product/10590/smpc"
      },
      {
       "label": "Belsomra label, DailyMed (revised 3/2025)",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=e5b72731-1acb-45b7-9c13-290ad12d3951"
      },
      {
       "label": "Dayvigo label, DailyMed (revised 2/2025)",
       "url": "https://dailymed.nlm.nih.gov/dailymed/fda/fdaDrugXsl.cfm?setid=7074cb65-77b3-45d2-8e8d-da8dc0f70bfd&type=display"
      },
      {
       "label": "QUVIVIQ label, FDALabel (effective 2/2026)",
       "url": "https://nctr-crs.fda.gov/fdalabel/services/spl/set-ids/3a2d1503-b816-40c9-9fac-7e03c5a3bcef/spl-doc"
      },
      {
       "label": "ROZEREM label, FDALabel (effective April 2026)",
       "url": "https://nctr-crs.fda.gov/fdalabel/services/spl/set-ids/9de82310-70e8-47b9-b1fc-6c6848b99455/spl-doc"
      }
     ]
    },
    {
     "id": "hy-mk-02",
     "title": "Next-day impairment and lower doses",
     "text": "Z drugs need a full night: {{7 to 8 hours}} (middle-of-the-night zolpidem {{4 hours}}). {{Women}} get less zolpidem (IR 5 mg, CR 6.25 mg): levels run higher. Eszopiclone starts at {{1 mg}}; after 3 mg, warn against next-day driving: impairment can last {{11.5 hours}} without sleepiness. Next-day impairment is listed at 2 mg as well. UK zopiclone: no driving for {{12 hours}} after a dose, and not at all if still drowsy. No {{second dose}} the same night (bedtime zolpidem, zopiclone). {{Older}} or debilitated: lower Z drug doses.",
     "drugs": [
      "zolpidem",
      "zaleplon",
      "eszopiclone",
      "zopiclone"
     ],
     "sources": [
      {
       "label": "AMBIEN (zolpidem tartrate) tablets, Cosette, label effective 2025-02-07 (FDALabel mirror)",
       "url": "https://nctr-crs.fda.gov/fdalabel/services/spl/set-ids/747949c5-2c91-4909-8a07-71b6826f8e97/spl-doc"
      },
      {
       "label": "Zaleplon capsules label, DailyMed (updated 10/2025)",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=9c83b71e-8344-4c77-b7f6-a9c862f9e7dd"
      },
      {
       "label": "Lunesta label, DailyMed (revised 7/2023)",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=3821f4b7-a3c8-4920-ba80-18aa96532c09"
      },
      {
       "label": "Zopiclone 7.5 mg tablets SmPC, emc (Milpharm, revised April 2026)",
       "url": "https://www.medicines.org.uk/emc/product/10590/smpc"
      }
     ]
    },
    {
     "id": "hy-mk-03",
     "title": "How the Z drugs differ",
     "text": "Half-lives: {{zaleplon}} about 1 hour, zolpidem about 2.5 to 3, zopiclone about 5, {{eszopiclone}} about 6 (about 9 in the elderly). Zaleplon is labelled for trouble {{falling asleep}}. A {{sublingual}} zolpidem (1.75 and 3.5 mg) is for {{middle-of-the-night}} waking. Zopiclone is {{not sold in the US}}; eszopiclone is its active isomer.",
     "drugs": [
      "zolpidem",
      "zaleplon",
      "eszopiclone",
      "zopiclone"
     ],
     "sources": [
      {
       "label": "AMBIEN (zolpidem tartrate) tablets, Cosette, label effective 2025-02-07 (FDALabel mirror)",
       "url": "https://nctr-crs.fda.gov/fdalabel/services/spl/set-ids/747949c5-2c91-4909-8a07-71b6826f8e97/spl-doc"
      },
      {
       "label": "Zaleplon capsules label, DailyMed (updated 10/2025)",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=9c83b71e-8344-4c77-b7f6-a9c862f9e7dd"
      },
      {
       "label": "Lunesta label, DailyMed (revised 7/2023)",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=3821f4b7-a3c8-4920-ba80-18aa96532c09"
      },
      {
       "label": "Zopiclone 7.5 mg tablets SmPC, emc (Milpharm, revised April 2026)",
       "url": "https://www.medicines.org.uk/emc/product/10590/smpc"
      }
     ]
    },
    {
     "id": "hy-mk-04",
     "title": "Short courses and stopping",
     "text": "Insomnia still there after {{7 to 10 days}} calls for a search for another cause. Long-term zolpidem is {{not recommended}}. UK zopiclone: no longer than {{4 weeks}}, taper included. Rapid reduction or abrupt stopping can cause {{withdrawal}} effects with zolpidem, zaleplon and eszopiclone. Zopiclone also lists withdrawal and {{rebound insomnia}}. For long-term insomnia, {{CBT for insomnia}} comes first (NICE).",
     "drugs": [
      "zolpidem",
      "zaleplon",
      "eszopiclone",
      "zopiclone"
     ],
     "sources": [
      {
       "label": "AMBIEN (zolpidem tartrate) tablets, Cosette, label effective 2025-02-07 (FDALabel mirror)",
       "url": "https://nctr-crs.fda.gov/fdalabel/services/spl/set-ids/747949c5-2c91-4909-8a07-71b6826f8e97/spl-doc"
      },
      {
       "label": "Zaleplon capsules label, DailyMed (updated 10/2025)",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=9c83b71e-8344-4c77-b7f6-a9c862f9e7dd"
      },
      {
       "label": "Lunesta label, DailyMed (revised 7/2023)",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=3821f4b7-a3c8-4920-ba80-18aa96532c09"
      },
      {
       "label": "Zopiclone 7.5 mg tablets SmPC, emc (Milpharm, revised April 2026)",
       "url": "https://www.medicines.org.uk/emc/product/10590/smpc"
      }
     ]
    },
    {
     "id": "hy-mk-05",
     "title": "Orexin antagonists",
     "text": "Suvorexant, lemborexant and daridorexant block {{OX1 and OX2}} receptors, which reduces wake drive. All are {{contraindicated in narcolepsy}} and can cause {{sleep paralysis}}, hallucinations and {{cataplexy-like}} symptoms. All are cleared mainly by {{CYP3A}}. Strong CYP3A inhibitors are {{avoided or not recommended}}; with lemborexant, moderate ones are avoided too. All are {{schedule IV}} (a move to V was only proposed).",
     "drugs": [
      "suvorexant",
      "lemborexant",
      "daridorexant"
     ],
     "sources": [
      {
       "label": "Belsomra label, DailyMed (revised 3/2025)",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=e5b72731-1acb-45b7-9c13-290ad12d3951"
      },
      {
       "label": "Dayvigo label, DailyMed (revised 2/2025)",
       "url": "https://dailymed.nlm.nih.gov/dailymed/fda/fdaDrugXsl.cfm?setid=7074cb65-77b3-45d2-8e8d-da8dc0f70bfd&type=display"
      },
      {
       "label": "QUVIVIQ label, FDALabel (effective 2/2026)",
       "url": "https://nctr-crs.fda.gov/fdalabel/services/spl/set-ids/3a2d1503-b816-40c9-9fac-7e03c5a3bcef/spl-doc"
      }
     ]
    },
    {
     "id": "hy-mk-06",
     "title": "Fluvoxamine and the melatonin-receptor drugs",
     "text": "Fluvoxamine blocks {{CYP1A2}}. It is {{contraindicated}} with {{ramelteon}} (exposure about 190-fold) and {{agomelatine}} (about 60-fold), and avoided with {{melatonin}} (about 17-fold) and {{tasimelteon}} (about 7-fold). Ramelteon treats trouble {{falling asleep}}; tasimelteon, {{non-24-hour}} sleep-wake disorder and Smith-Magenis sleep disturbance. Both act at {{MT1 and MT2}}. Ramelteon is rated {{none}} for dependence. Ramelteon is not taken with or right after a {{high-fat meal}}.",
     "drugs": [
      "ramelteon",
      "melatonin",
      "tasimelteon",
      "agomelatine"
     ],
     "sources": [
      {
       "label": "ROZEREM label, FDALabel (effective April 2026)",
       "url": "https://nctr-crs.fda.gov/fdalabel/services/spl/set-ids/9de82310-70e8-47b9-b1fc-6c6848b99455/spl-doc"
      },
      {
       "label": "Circadin 2 mg prolonged-release tablets SmPC (emc, UK), text revised 07/12/2026",
       "url": "https://www.medicines.org.uk/emc/product/2809/smpc"
      },
      {
       "label": "Hetlioz and Hetlioz LQ prescribing information, FDA (revised 1/2024)",
       "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/205677Orig1s013lbl.pdf"
      },
      {
       "label": "Valdoxan 25 mg film-coated tablets SmPC (emc, UK), text revised 15/04/2026. No US label exists.",
       "url": "https://www.medicines.org.uk/emc/product/6564/smpc"
      }
     ]
    },
    {
     "id": "hy-mk-07",
     "title": "Melatonin",
     "text": "In the US it is a {{dietary supplement}} with no approved product. In the UK, prolonged-release Circadin is for insomnia at age {{55 and over}}, short term, and Slenyto for some {{children}}. The AASM 2017 guideline gives a {{weak recommendation against}} it for adult insomnia. A 2023 study found {{22 of 25}} over-the-counter gummies mislabelled.",
     "drugs": [
      "melatonin"
     ],
     "sources": [
      {
       "label": "Circadin 2 mg prolonged-release tablets SmPC (emc, UK), text revised 07/12/2026",
       "url": "https://www.medicines.org.uk/emc/product/2809/smpc"
      },
      {
       "label": "AASM clinical practice guideline for pharmacologic treatment of chronic insomnia (Sateia et al., J Clin Sleep Med 2017)",
       "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC5263087/"
      },
      {
       "label": "NCCIH: Melatonin, What You Need To Know (US supplement status), updated May 2024",
       "url": "https://www.nccih.nih.gov/health/melatonin-what-you-need-to-know"
      }
     ]
    },
    {
     "id": "hy-mk-08",
     "title": "Agomelatine and the liver",
     "text": "A UK and European antidepressant, {{not approved in the US}}. Check liver tests before starting, at about {{3, 6, 12 and 24 weeks}}, and after a dose increase. Do not start if ALT or AST is over {{3 times}} the upper limit of normal; {{stop}} if it rises above that or liver injury symptoms appear. Contraindicated in {{hepatic impairment}} and with potent CYP1A2 inhibitors; not for people aged {{75}} and over.",
     "drugs": [
      "agomelatine"
     ],
     "sources": [
      {
       "label": "Valdoxan 25 mg film-coated tablets SmPC (emc, UK), text revised 15/04/2026. No US label exists.",
       "url": "https://www.medicines.org.uk/emc/product/6564/smpc"
      }
     ]
    },
    {
     "id": "hy-mk-09",
     "title": "Sodium oxybate (GHB)",
     "text": "For narcolepsy from age 7; Xywav also for {{idiopathic hypersomnia}} in adults. Boxed for {{breathing and CNS depression}} and {{abuse}}; supplied only through a {{REMS}} programme. {{Alcohol and sedative hypnotics}} are contraindicated, as is succinic semialdehyde dehydrogenase deficiency. Take it {{in bed}}; with twice-nightly products {{never take both doses together}}. At 9 g a night, Xyrem and Lumryz carry about {{1,640 mg}} of sodium; Xywav far less. {{Naloxone and flumazenil}} do not reverse an overdose: support airway and breathing.",
     "drugs": [
      "sodium-oxybate"
     ],
     "sources": [
      {
       "label": "Xyrem label (revised 7/2025), DailyMed",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=926eb076-a4a8-45e4-91ef-411f0aa4f3ca"
      }
     ]
    },
    {
     "id": "hy-mk-10",
     "title": "Prazosin for nightmares",
     "text": "An {{alpha-1 blocker}} labelled only for {{hypertension}}; use for PTSD nightmares is {{off-label}}. VA/DoD 2023 gives a weak recommendation {{for}} nightmares but against it for PTSD overall. A 26-week VA trial found {{no significant difference}} from placebo. Watch for {{first-dose fainting}}: the nightmare start is {{1 mg at bedtime}}. An erection lasting over {{4 hours}} (priapism) needs urgent care.",
     "drugs": [
      "prazosin"
     ],
     "sources": [
      {
       "label": "MINIPRESS prescribing information, Pfizer (revised 11/2023)",
       "url": "https://labeling.pfizer.com/ShowLabeling.aspx?id=637"
      },
      {
       "label": "VA/DoD PTSD Clinical Practice Guideline, provider summary (2023)",
       "url": "https://www.healthquality.va.gov/guidelines/MH/ptsd/VA-DoD-CPG-PTSD-Provider-Summary.pdf"
      },
      {
       "label": "VA Research Currents: large VA trial of prazosin (2018)",
       "url": "https://www.research.va.gov/currents/0218-Drug-used-for-PTSD-nightmares-falls-short-in-large-VA-trial.cfm"
      }
     ]
    }
   ],
   "tags": [
    {
     "label": "US box for complex sleep behaviours",
     "drugs": [
      "eszopiclone",
      "zaleplon",
      "zolpidem"
     ]
    },
    {
     "label": "Contraindicated in narcolepsy",
     "drugs": [
      "suvorexant",
      "lemborexant",
      "daridorexant"
     ]
    },
    {
     "label": "Act on melatonin receptors",
     "drugs": [
      "ramelteon",
      "melatonin",
      "tasimelteon",
      "agomelatine"
     ]
    },
    {
     "label": "Rated none for dependence",
     "drugs": [
      "agomelatine",
      "melatonin",
      "prazosin",
      "ramelteon",
      "tasimelteon"
     ]
    },
    {
     "label": "No FDA-approved product",
     "drugs": [
      "agomelatine",
      "melatonin",
      "zopiclone"
     ]
    }
   ],
   "familyRule": "**Z drugs** are thought to act around the GABA-A receptor and bring complex sleep behaviours, next-day impairment and withdrawal. **Orexin antagonists** turn down wake drive and are not for narcolepsy. **Melatonin-receptor drugs** have little dependence risk, but never combine ramelteon or agomelatine with fluvoxamine, and avoid it with melatonin and tasimelteon. **Sodium oxybate** is a restricted, strong depressant for narcolepsy (Xywav also for idiopathic hypersomnia in adults), not a general sleeping pill. **Prazosin** is a blood pressure drug used off-label for nightmares.",
   "receptors": [
    {
     "target": "GABA-A receptor complex (Z drugs)",
     "effect": "Sleep, with next-day impairment and complex sleep behaviours listed",
     "dim": null,
     "note": "Zolpidem is a positive modulator, presumed to act at the benzodiazepine site of receptors with an alpha-1 subunit. Eszopiclone is thought to act at or near benzodiazepine sites; the exact mechanism is not fully understood. Zaleplon acts at the GABA-A receptor complex. No receptor action is described here for zopiclone.",
     "sources": [
      {
       "label": "Lunesta label, DailyMed (revised 7/2023)",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=3821f4b7-a3c8-4920-ba80-18aa96532c09"
      },
      {
       "label": "Zaleplon capsules label, DailyMed (updated 10/2025)",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=9c83b71e-8344-4c77-b7f6-a9c862f9e7dd"
      },
      {
       "label": "Zopiclone 7.5 mg tablets SmPC, emc (Milpharm, revised April 2026)",
       "url": "https://www.medicines.org.uk/emc/product/10590/smpc"
      },
      {
       "label": "AMBIEN (zolpidem tartrate) tablets, Cosette, label effective 2025-02-07 (FDALabel mirror)",
       "url": "https://nctr-crs.fda.gov/fdalabel/services/spl/set-ids/747949c5-2c91-4909-8a07-71b6826f8e97/spl-doc"
      }
     ]
    },
    {
     "target": "Orexin OX1 and OX2 receptors (blocked)",
     "effect": "Less wake drive",
     "dim": null,
     "note": "Suvorexant, lemborexant and daridorexant. Sleep paralysis and cataplexy-like symptoms are listed for all three.",
     "sources": [
      {
       "label": "Belsomra label, DailyMed (revised 3/2025)",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=e5b72731-1acb-45b7-9c13-290ad12d3951"
      },
      {
       "label": "Dayvigo label, DailyMed (revised 2/2025)",
       "url": "https://dailymed.nlm.nih.gov/dailymed/fda/fdaDrugXsl.cfm?setid=7074cb65-77b3-45d2-8e8d-da8dc0f70bfd&type=display"
      },
      {
       "label": "QUVIVIQ label, FDALabel (effective 2/2026)",
       "url": "https://nctr-crs.fda.gov/fdalabel/services/spl/set-ids/3a2d1503-b816-40c9-9fac-7e03c5a3bcef/spl-doc"
      }
     ]
    },
    {
     "target": "Melatonin MT1 and MT2 receptors (agonist)",
     "effect": "Action on the sleep-wake rhythm",
     "dim": null,
     "note": "Ramelteon, melatonin, tasimelteon (more affinity for MT2) and agomelatine.",
     "sources": [
      {
       "label": "ROZEREM label, FDALabel (effective April 2026)",
       "url": "https://nctr-crs.fda.gov/fdalabel/services/spl/set-ids/9de82310-70e8-47b9-b1fc-6c6848b99455/spl-doc"
      },
      {
       "label": "Circadin 2 mg prolonged-release tablets SmPC (emc, UK), text revised 07/12/2026",
       "url": "https://www.medicines.org.uk/emc/product/2809/smpc"
      },
      {
       "label": "Hetlioz and Hetlioz LQ prescribing information, FDA (revised 1/2024)",
       "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/205677Orig1s013lbl.pdf"
      },
      {
       "label": "Valdoxan 25 mg film-coated tablets SmPC (emc, UK), text revised 15/04/2026. No US label exists.",
       "url": "https://www.medicines.org.uk/emc/product/6564/smpc"
      }
     ]
    },
    {
     "target": "Serotonin 5-HT2C receptor (blocked)",
     "effect": "Part of the action of an antidepressant",
     "dim": null,
     "note": "Agomelatine, which also acts at MT1 and MT2.",
     "sources": [
      {
       "label": "Valdoxan 25 mg film-coated tablets SmPC (emc, UK), text revised 15/04/2026. No US label exists.",
       "url": "https://www.medicines.org.uk/emc/product/6564/smpc"
      }
     ]
    },
    {
     "target": "Gamma-hydroxybutyrate (GHB) itself",
     "effect": "Strong central nervous system depression",
     "dim": null,
     "note": "Sodium oxybate is the sodium salt of GHB. The entry names no receptor.",
     "sources": [
      {
       "label": "Xyrem label (revised 7/2025), DailyMed",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=926eb076-a4a8-45e4-91ef-411f0aa4f3ca"
      }
     ]
    },
    {
     "target": "Alpha-1 adrenergic receptor (blocked)",
     "effect": "Lower blood pressure and first-dose fainting",
     "dim": null,
     "note": "Prazosin. Its use for PTSD nightmares is off-label.",
     "sources": [
      {
       "label": "MINIPRESS prescribing information, Pfizer (revised 11/2023)",
       "url": "https://labeling.pfizer.com/ShowLabeling.aspx?id=637"
      }
     ]
    }
   ],
   "questions": [
    {
     "id": "hy-q-01",
     "pool": "pre",
     "topic": "Boxed warnings: Hypnotics and sleep drugs",
     "kind": "fact",
     "stem": "The boxed warning on eszopiclone, zaleplon and zolpidem is about which problem?",
     "options": [
      {
       "t": "Serious liver injury"
      },
      {
       "t": "Complex sleep behaviours"
      },
      {
       "t": "Fainting on first dose"
      },
      {
       "t": "Abuse of a GHB salt"
      }
     ],
     "answer": 1,
     "why": "Sleep-walking, sleep-driving and other acts while not fully awake can cause serious injury or death.",
     "whyNot": [
      "Liver injury is the main concern with agomelatine.",
      "",
      "First-dose fainting is listed for prazosin.",
      "That is part of the sodium oxybate box."
     ],
     "from": [
      "eszopiclone",
      "zaleplon",
      "zolpidem"
     ],
     "mk": "hy-mk-01"
    },
    {
     "id": "hy-q-02",
     "pool": "pre",
     "topic": "Contraindications: Hypnotics and sleep drugs",
     "kind": "fact",
     "stem": "Which of these drugs is contraindicated in narcolepsy?",
     "options": [
      {
       "t": "Ramelteon",
       "drug": "ramelteon"
      },
      {
       "t": "Eszopiclone",
       "drug": "eszopiclone"
      },
      {
       "t": "Lemborexant",
       "drug": "lemborexant"
      },
      {
       "t": "Prazosin",
       "drug": "prazosin"
      }
     ],
     "answer": 2,
     "why": "The orexin antagonists are contraindicated in narcolepsy.",
     "whyNot": [
      "Its contraindications are fluvoxamine and past angioedema on it.",
      "Its contraindications are a past complex sleep behaviour and hypersensitivity.",
      "",
      "Its contraindication is sensitivity to quinazolines or ingredients."
     ],
     "from": [
      "lemborexant",
      "ramelteon",
      "eszopiclone",
      "prazosin"
     ],
     "mk": "hy-mk-05"
    },
    {
     "id": "hy-q-03",
     "pool": "pre",
     "topic": "Dependence: Hypnotics and sleep drugs",
     "kind": "fact",
     "stem": "Which of these four is rated lowest for dependence?",
     "options": [
      {
       "t": "Zolpidem",
       "drug": "zolpidem"
      },
      {
       "t": "Zopiclone",
       "drug": "zopiclone"
      },
      {
       "t": "Sodium oxybate (GHB)",
       "drug": "sodium-oxybate"
      },
      {
       "t": "Ramelteon",
       "drug": "ramelteon"
      }
     ],
     "answer": 3,
     "why": "Ramelteon is rated none for dependence.",
     "whyNot": [
      "Rated moderate.",
      "Rated moderate.",
      "Rated high.",
      ""
     ],
     "from": [
      "ramelteon",
      "zolpidem",
      "zopiclone",
      "sodium-oxybate"
     ],
     "mk": "hy-mk-06",
     "cmp": "dependence"
    },
    {
     "id": "hy-q-04",
     "pool": "pre",
     "topic": "Interactions: Hypnotics and sleep drugs",
     "kind": "case",
     "stem": "A man who takes fluvoxamine has trouble falling asleep. Which of these is contraindicated with it?",
     "options": [
      {
       "t": "Ramelteon",
       "drug": "ramelteon"
      },
      {
       "t": "Zaleplon",
       "drug": "zaleplon"
      },
      {
       "t": "Suvorexant",
       "drug": "suvorexant"
      },
      {
       "t": "Prazosin",
       "drug": "prazosin"
      }
     ],
     "answer": 0,
     "why": "Fluvoxamine raises ramelteon exposure about 190-fold.",
     "whyNot": [
      "",
      "No fluvoxamine interaction is listed for it.",
      "Its limits are for drugs that act on CYP3A.",
      "Its listed interactions add to low blood pressure."
     ],
     "from": [
      "ramelteon",
      "zaleplon",
      "suvorexant",
      "prazosin"
     ],
     "mk": "hy-mk-06"
    },
    {
     "id": "hy-q-05",
     "pool": "pre",
     "topic": "Monitoring: Hypnotics and sleep drugs",
     "kind": "fact",
     "stem": "Which of these drugs needs scheduled liver tests before and during treatment?",
     "options": [
      {
       "t": "Melatonin",
       "drug": "melatonin"
      },
      {
       "t": "Agomelatine",
       "drug": "agomelatine"
      },
      {
       "t": "Ramelteon",
       "drug": "ramelteon"
      },
      {
       "t": "Daridorexant",
       "drug": "daridorexant"
      }
     ],
     "answer": 1,
     "why": "Rare serious liver injury is the reason.",
     "whyNot": [
      "No laboratory tests are required.",
      "",
      "Not recommended in severe liver disease; no test schedule.",
      "Liver disease changes the dose, with no test schedule."
     ],
     "from": [
      "agomelatine",
      "melatonin",
      "ramelteon",
      "daridorexant"
     ],
     "mk": "hy-mk-08"
    },
    {
     "id": "hy-q-06",
     "pool": "post",
     "topic": "Boxed warnings: Hypnotics and sleep drugs",
     "kind": "case",
     "stem": "A woman on zolpidem has driven while not fully awake. What does the boxed warning say to do?",
     "options": [
      {
       "t": "Lower the zolpidem dose"
      },
      {
       "t": "Move to the CR tablet"
      },
      {
       "t": "Stop the drug at once"
      },
      {
       "t": "Add a dose on waking"
      }
     ],
     "answer": 2,
     "why": "Stop at once. Zolpidem is then contraindicated.",
     "whyNot": [
      "The box says to stop, not to reduce.",
      "The box applies to all four zolpidem products.",
      "",
      "A second dose the same night is not for use with IR, CR or Edluar."
     ],
     "from": [
      "zolpidem"
     ],
     "mk": "hy-mk-01"
    },
    {
     "id": "hy-q-07",
     "pool": "post",
     "topic": "Dosing: Hypnotics and sleep drugs",
     "kind": "fact",
     "stem": "What starting dose of immediate-release zolpidem does the label give for women?",
     "options": [
      {
       "t": "10 mg at bedtime"
      },
      {
       "t": "1.75 mg at bedtime"
      },
      {
       "t": "12.5 mg at bedtime"
      },
      {
       "t": "5 mg at bedtime"
      }
     ],
     "answer": 3,
     "why": "Women clear zolpidem more slowly, so the dose is lower.",
     "whyNot": [
      "Men may start at 5 or 10 mg; women start at 5 mg.",
      "That is the sublingual dose for women who wake in the night.",
      "That is the higher CR dose for men.",
      ""
     ],
     "from": [
      "zolpidem"
     ],
     "mk": "hy-mk-02"
    },
    {
     "id": "hy-q-08",
     "pool": "post",
     "topic": "Half-life: Hypnotics and sleep drugs",
     "kind": "fact",
     "stem": "Which Z drug has a half-life of about 1 hour?",
     "options": [
      {
       "t": "Zaleplon",
       "drug": "zaleplon"
      },
      {
       "t": "Zolpidem",
       "drug": "zolpidem"
      },
      {
       "t": "Zopiclone",
       "drug": "zopiclone"
      },
      {
       "t": "Eszopiclone",
       "drug": "eszopiclone"
      }
     ],
     "answer": 0,
     "why": "Zaleplon is very short-acting.",
     "whyNot": [
      "",
      "About 2.5 to 3 hours.",
      "About 5 hours.",
      "About 6 hours."
     ],
     "from": [
      "zaleplon",
      "zolpidem",
      "zopiclone",
      "eszopiclone"
     ],
     "mk": "hy-mk-03"
    },
    {
     "id": "hy-q-09",
     "pool": "post",
     "topic": "Duration: Hypnotics and sleep drugs",
     "kind": "case",
     "stem": "A man in the UK is starting zopiclone. What is the longest course in the product information?",
     "options": [
      {
       "t": "4 weeks, then a taper"
      },
      {
       "t": "4 weeks, taper included"
      },
      {
       "t": "3 months, then review"
      },
      {
       "t": "6 months at the least"
      }
     ],
     "answer": 1,
     "why": "The stop plan is agreed before starting. Canadian advice is usually shorter.",
     "whyNot": [
      "The taper falls inside the 4 weeks.",
      "",
      "3 months is when a Slenyto melatonin response is assessed.",
      "At least 6 months is the agomelatine advice for depression."
     ],
     "from": [
      "zopiclone",
      "melatonin",
      "agomelatine"
     ],
     "mk": "hy-mk-04"
    },
    {
     "id": "hy-q-10",
     "pool": "post",
     "topic": "CYP3A: Hypnotics and sleep drugs",
     "kind": "case",
     "stem": "A woman on suvorexant needs a strong CYP3A inhibitor. What does the label say about the pair?",
     "options": [
      {
       "t": "Limit the dose to 5 mg"
      },
      {
       "t": "No change is needed"
      },
      {
       "t": "It is not recommended"
      },
      {
       "t": "Raise the dose to 20 mg"
      }
     ],
     "answer": 2,
     "why": "With a strong CYP3A inhibitor suvorexant is not recommended.",
     "whyNot": [
      "5 mg is for a moderate inhibitor.",
      "Suvorexant is cleared mainly by CYP3A.",
      "",
      "20 mg is the usual maximum, and an inhibitor raises exposure."
     ],
     "from": [
      "suvorexant"
     ],
     "mk": "hy-mk-05"
    },
    {
     "id": "hy-q-11",
     "pool": "post",
     "topic": "Fluvoxamine: Hypnotics and sleep drugs",
     "kind": "fact",
     "stem": "Fluvoxamine raises the exposure to which of these the most?",
     "options": [
      {
       "t": "Agomelatine",
       "drug": "agomelatine"
      },
      {
       "t": "Melatonin",
       "drug": "melatonin"
      },
      {
       "t": "Tasimelteon",
       "drug": "tasimelteon"
      },
      {
       "t": "Ramelteon",
       "drug": "ramelteon"
      }
     ],
     "answer": 3,
     "why": "Ramelteon exposure rises about 190-fold.",
     "whyNot": [
      "About 60-fold, and still contraindicated.",
      "About 17-fold.",
      "About 7-fold.",
      ""
     ],
     "from": [
      "ramelteon",
      "agomelatine",
      "melatonin",
      "tasimelteon"
     ],
     "mk": "hy-mk-06"
    },
    {
     "id": "hy-q-12",
     "pool": "post",
     "topic": "Regulation: Hypnotics and sleep drugs",
     "kind": "fact",
     "stem": "How is melatonin sold in the US?",
     "options": [
      {
       "t": "As a dietary supplement"
      },
      {
       "t": "As a schedule IV drug"
      },
      {
       "t": "As a licensed hypnotic"
      },
      {
       "t": "As a REMS-only product"
      }
     ],
     "answer": 0,
     "why": "US supplements are regulated less strictly than drugs.",
     "whyNot": [
      "",
      "Z drugs such as zaleplon and the orexin antagonists are schedule IV.",
      "There is no US-approved melatonin drug.",
      "The restricted programme is for sodium oxybate."
     ],
     "from": [
      "melatonin",
      "zaleplon",
      "sodium-oxybate"
     ],
     "mk": "hy-mk-07"
    },
    {
     "id": "hy-q-13",
     "pool": "post",
     "topic": "Liver tests: Hypnotics and sleep drugs",
     "kind": "case",
     "stem": "A man on agomelatine has an ALT four times the upper limit of normal. What is the next step?",
     "options": [
      {
       "t": "Wait for the week 24 test"
      },
      {
       "t": "Stop the drug at once"
      },
      {
       "t": "Raise the dose to 50 mg"
      },
      {
       "t": "Halve the nightly dose"
      }
     ],
     "answer": 1,
     "why": "Stop if ALT or AST rises over 3 times the upper limit.",
     "whyNot": [
      "The scheduled tests do not delay stopping.",
      "",
      "A dose increase is for poor response and needs strict liver monitoring.",
      "The rule is to stop, not to reduce."
     ],
     "from": [
      "agomelatine"
     ],
     "mk": "hy-mk-08"
    },
    {
     "id": "hy-q-14",
     "pool": "post",
     "topic": "Sodium oxybate: Hypnotics and sleep drugs",
     "kind": "case",
     "stem": "A woman on sodium oxybate asks about adding nightly zolpidem. What is the status of the pair?",
     "options": [
      {
       "t": "It is fine at half dose"
      },
      {
       "t": "It is fine hours apart"
      },
      {
       "t": "It is contraindicated"
      },
      {
       "t": "It is fine with Xywav only"
      }
     ],
     "answer": 2,
     "why": "Alcohol and sedative hypnotics are contraindicated with sodium oxybate.",
     "whyNot": [
      "Halving is the Xyrem and Xywav start in cirrhosis.",
      "No spacing rule makes the pair acceptable.",
      "",
      "Xywav is the lower-sodium oxybate; the contraindication still applies."
     ],
     "from": [
      "sodium-oxybate",
      "zolpidem"
     ],
     "mk": "hy-mk-09"
    },
    {
     "id": "hy-q-15",
     "pool": "post",
     "topic": "Prazosin: Hypnotics and sleep drugs",
     "kind": "case",
     "stem": "A man is starting prazosin for PTSD nightmares. Which first-dose danger is he warned about?",
     "options": [
      {
       "t": "Slowed breathing"
      },
      {
       "t": "Liver injury"
      },
      {
       "t": "Sleep-driving"
      },
      {
       "t": "Fainting"
      }
     ],
     "answer": 3,
     "why": "Syncope usually comes 30 to 90 minutes after a dose.",
     "whyNot": [
      "That is in the sodium oxybate box.",
      "That is the agomelatine concern.",
      "That is in the Z drug box; prazosin is rated none for it.",
      ""
     ],
     "from": [
      "prazosin"
     ],
     "mk": "hy-mk-10"
    },
    {
     "id": "hy-q-16",
     "pool": "retest",
     "topic": "Complex behaviours: Hypnotics and sleep drugs",
     "kind": "fact",
     "stem": "Which of these four is rated highest for complex sleep behaviours?",
     "options": [
      {
       "t": "Zaleplon",
       "drug": "zaleplon"
      },
      {
       "t": "Suvorexant",
       "drug": "suvorexant"
      },
      {
       "t": "Melatonin",
       "drug": "melatonin"
      },
      {
       "t": "Ramelteon",
       "drug": "ramelteon"
      }
     ],
     "answer": 0,
     "why": "Zaleplon carries the boxed warning.",
     "whyNot": [
      "",
      "Rated low.",
      "Rated none.",
      "Rated low."
     ],
     "from": [
      "zaleplon",
      "suvorexant",
      "melatonin",
      "ramelteon"
     ],
     "mk": "hy-mk-01",
     "cmp": "complex"
    },
    {
     "id": "hy-q-17",
     "pool": "retest",
     "topic": "Next day: Hypnotics and sleep drugs",
     "kind": "case",
     "stem": "A woman takes eszopiclone 3 mg. Which warning goes with this dose?",
     "options": [
      {
       "t": "Take it after a large meal"
      },
      {
       "t": "Do not drive the next day"
      },
      {
       "t": "Repeat it if awake at night"
      },
      {
       "t": "Driving is safe if alert"
      }
     ],
     "answer": 1,
     "why": "Impairment can persist to 11.5 hours.",
     "whyNot": [
      "A heavy, high-fat meal slows absorption.",
      "",
      "The dose is once a night, 3 mg at most.",
      "Impairment can be present without feeling sleepy."
     ],
     "from": [
      "eszopiclone"
     ],
     "mk": "hy-mk-02"
    },
    {
     "id": "hy-q-18",
     "pool": "retest",
     "topic": "Forms: Hypnotics and sleep drugs",
     "kind": "fact",
     "stem": "Which zolpidem form is for waking in the middle of the night?",
     "options": [
      {
       "t": "5 or 10 mg IR tablet"
      },
      {
       "t": "6.25 or 12.5 mg CR tablet"
      },
      {
       "t": "1.75 or 3.5 mg sublingual tablet"
      },
      {
       "t": "5 or 10 mg Edluar tablet"
      }
     ],
     "answer": 2,
     "why": "Take it in bed only if at least 4 hours remain.",
     "whyNot": [
      "Taken at bedtime with 7 to 8 hours left.",
      "Taken at bedtime with 7 to 8 hours left.",
      "",
      "Sublingual, but taken at bedtime with 7 to 8 hours left."
     ],
     "from": [
      "zolpidem"
     ],
     "mk": "hy-mk-03"
    },
    {
     "id": "hy-q-19",
     "pool": "retest",
     "topic": "Mechanism: Hypnotics and sleep drugs",
     "kind": "fact",
     "stem": "How does Quviviq work?",
     "options": [
      {
       "t": "Activates melatonin receptors"
      },
      {
       "t": "Blocks alpha-1 receptors"
      },
      {
       "t": "Acts on GABA-A receptors"
      },
      {
       "t": "Blocks orexin receptors"
      }
     ],
     "answer": 3,
     "why": "It blocks OX1 and OX2, reducing wake drive.",
     "whyNot": [
      "That is ramelteon and its group.",
      "That is prazosin.",
      "That is how the Z drugs are thought to act.",
      ""
     ],
     "from": [
      "daridorexant",
      "ramelteon",
      "prazosin",
      "eszopiclone"
     ],
     "mk": "hy-mk-05"
    },
    {
     "id": "hy-q-20",
     "pool": "retest",
     "topic": "Uses: Hypnotics and sleep drugs",
     "kind": "fact",
     "stem": "Which of these is labelled for non-24-hour sleep-wake disorder?",
     "options": [
      {
       "t": "Tasimelteon",
       "drug": "tasimelteon"
      },
      {
       "t": "Ramelteon",
       "drug": "ramelteon"
      },
      {
       "t": "Suvorexant",
       "drug": "suvorexant"
      },
      {
       "t": "Zaleplon",
       "drug": "zaleplon"
      }
     ],
     "answer": 0,
     "why": "Tasimelteon is labelled for it in adults.",
     "whyNot": [
      "",
      "Labelled for trouble falling asleep.",
      "Labelled for insomnia.",
      "Labelled for short-term insomnia."
     ],
     "from": [
      "tasimelteon",
      "ramelteon",
      "suvorexant",
      "zaleplon"
     ],
     "mk": "hy-mk-06"
    },
    {
     "id": "hy-q-21",
     "pool": "retest",
     "topic": "Liver: Hypnotics and sleep drugs",
     "kind": "fact",
     "stem": "Which of these is contraindicated in hepatic impairment?",
     "options": [
      {
       "t": "Tasimelteon",
       "drug": "tasimelteon"
      },
      {
       "t": "Agomelatine",
       "drug": "agomelatine"
      },
      {
       "t": "Suvorexant",
       "drug": "suvorexant"
      },
      {
       "t": "Daridorexant",
       "drug": "daridorexant"
      }
     ],
     "answer": 1,
     "why": "Agomelatine exposure rises very greatly in liver impairment.",
     "whyNot": [
      "Not recommended in severe impairment only.",
      "",
      "Not recommended in severe impairment only.",
      "Lower maximum if moderate; not recommended if severe."
     ],
     "from": [
      "agomelatine",
      "tasimelteon",
      "suvorexant",
      "daridorexant"
     ],
     "mk": "hy-mk-08"
    },
    {
     "id": "hy-q-22",
     "pool": "retest",
     "topic": "Overdose: Hypnotics and sleep drugs",
     "kind": "case",
     "stem": "A man has taken too much sodium oxybate. What is true of naloxone and flumazenil?",
     "options": [
      {
       "t": "Only naloxone reverses it"
      },
      {
       "t": "Only flumazenil reverses it"
      },
      {
       "t": "Neither one reverses it"
      },
      {
       "t": "The pair together reverses it"
      }
     ],
     "answer": 2,
     "why": "Support the airway and breathing, and call poison control.",
     "whyNot": [
      "Naloxone does not reverse sodium oxybate.",
      "Flumazenil does not reverse sodium oxybate.",
      "",
      "Neither drug reverses it."
     ],
     "from": [
      "sodium-oxybate"
     ],
     "mk": "hy-mk-09"
    },
    {
     "id": "hy-q-23",
     "pool": "retest",
     "topic": "Prazosin: Hypnotics and sleep drugs",
     "kind": "fact",
     "stem": "What did the 26-week VA trial of prazosin in veterans find?",
     "options": [
      {
       "t": "A large gain over placebo"
      },
      {
       "t": "A cure of PTSD as a whole"
      },
      {
       "t": "Worse results than placebo"
      },
      {
       "t": "No significant difference"
      }
     ],
     "answer": 3,
     "why": "The evidence conflicts, and the use is off-label.",
     "whyNot": [
      "The trial found no significant difference.",
      "VA/DoD suggests against it for PTSD overall.",
      "The trial did not report it as worse.",
      ""
     ],
     "from": [
      "prazosin"
     ],
     "mk": "hy-mk-10"
    }
   ],
   "monitoring": {
    "status": "reviewed",
    "reviewed": "2026-12-27",
    "tracks": [
     {
      "id": "z",
      "label": "Z drugs",
      "title": "Z drugs: the night and the next day",
      "steps": [
       {
        "when": "Before starting",
        "what": "Any **past complex sleep behaviour**; alcohol and other sedatives; a **full night** for sleep; breathing problems. Zopiclone is contraindicated in **myasthenia gravis, respiratory failure and severe sleep apnoea**"
       },
       {
        "when": "At each review",
        "what": "**Ask about complex sleep behaviours**; stop at once if one is reported"
       },
       {
        "when": "Next day",
        "what": "**Alertness**, driving, memory and falls"
       },
       {
        "when": "During treatment",
        "what": "**Mood and suicidal thoughts**; misuse and dependence; supply small quantities of zopiclone where there is a risk of depression or suicide"
       },
       {
        "when": "Allergy",
        "what": "Anaphylaxis or angioedema on **eszopiclone or zaleplon**: do not give that drug again"
       },
       {
        "when": "Laboratory tests",
        "what": "None specific recommended for zaleplon; no laboratory monitoring for zolpidem"
       }
      ],
      "from": [
       "zolpidem",
       "zaleplon",
       "eszopiclone",
       "zopiclone"
      ]
     },
     {
      "id": "dora",
      "label": "Orexin antagonists",
      "title": "Orexin antagonists: daytime effects and sleep events",
      "steps": [
       {
        "when": "Before starting",
        "what": "**Narcolepsy** is a contraindication; review **CYP3A** drugs, alcohol and liver function"
       },
       {
        "when": "Next day",
        "what": "**Sleepiness**, driving and falls"
       },
       {
        "when": "During treatment",
        "what": "**Sleep paralysis**, hallucinations; **stop** if a complex sleep behaviour occurs"
       },
       {
        "when": "Mood",
        "what": "**Depression and suicidal thoughts**"
       },
       {
        "when": "Lung disease or sleep apnoea",
        "what": "**Breathing**"
       },
       {
        "when": "Suvorexant with digoxin",
        "what": "**Digoxin levels**"
       },
       {
        "when": "Lemborexant with bupropion or methadone",
        "what": "Watch their **effect**"
       }
      ],
      "from": [
       "suvorexant",
       "lemborexant",
       "daridorexant"
      ]
     },
     {
      "id": "mel",
      "label": "Melatonin-type",
      "title": "Ramelteon, tasimelteon and melatonin",
      "head": [
       "Drug",
       "What to follow"
      ],
      "steps": [
       {
        "when": "Ramelteon",
        "what": "Response at **7 to 10 days**; mood; complex sleep behaviour; if menstrual, libido or fertility changes are unexplained, consider **prolactin and testosterone**; not for severe sleep apnoea; after angioedema, never again"
       },
       {
        "when": "Tasimelteon",
        "what": "**Sleep diary** over weeks to months; next-day sleepiness; **smoking** and interacting drugs"
       },
       {
        "when": "Melatonin",
        "what": "No laboratory tests; daytime drowsiness; keep supplements **out of reach of children**"
       },
       {
        "when": "Slenyto (melatonin)",
        "what": "Assess at **3 months**, review at least every **6 months**"
       }
      ],
      "from": [
       "ramelteon",
       "tasimelteon",
       "melatonin"
      ]
     },
     {
      "id": "ago",
      "label": "Agomelatine",
      "title": "Agomelatine: liver tests and mood",
      "steps": [
       {
        "when": "Before starting",
        "what": "**Liver tests**; do not start if ALT or AST is over 3 times the upper limit of normal"
       },
       {
        "when": "About 3, 6, 12 and 24 weeks",
        "what": "**Liver tests**, then as clinically indicated"
       },
       {
        "when": "After a dose increase",
        "what": "**Repeat the same schedule**"
       },
       {
        "when": "Any raised transaminase",
        "what": "Repeat **within 48 hours**"
       },
       {
        "when": "Over 3 times the limit, or symptoms of liver injury",
        "what": "**Stop**"
       },
       {
        "when": "Throughout",
        "what": "**Suicidality** and a switch to mania"
       }
      ],
      "from": [
       "agomelatine"
      ]
     },
     {
      "id": "oxy",
      "label": "Sodium oxybate",
      "title": "Sodium oxybate: breathing, misuse and sodium",
      "steps": [
       {
        "when": "Before and during",
        "what": "Alcohol or substance use, **sleep-related breathing disorder**, other CNS depressants"
       },
       {
        "when": "REMS review",
        "what": "Within the **first 3 months**, then about every 3 months"
       },
       {
        "when": "Throughout",
        "what": "**Mood**, confusion, parasomnias, misuse and diversion"
       },
       {
        "when": "Heart failure, hypertension or kidney disease",
        "what": "Take care with the **sodium load**"
       },
       {
        "when": "After a dose",
        "what": "No driving or hazardous activity for **at least 6 hours**"
       }
      ],
      "from": [
       "sodium-oxybate"
      ]
     },
     {
      "id": "praz",
      "label": "Prazosin",
      "title": "Prazosin: blood pressure and benefit",
      "steps": [
       {
        "when": "Before starting",
        "what": "Planned **cataract surgery** and **PDE5 inhibitor** use"
       },
       {
        "when": "Start and each increase",
        "what": "**Blood pressure, including standing**"
       },
       {
        "when": "During treatment",
        "what": "**Dizziness, fainting** and falls"
       },
       {
        "when": "Review",
        "what": "**Nightmare frequency** and sleep, to judge benefit"
       }
      ],
      "from": [
       "prazosin"
      ]
     },
     {
      "id": "stop",
      "label": "Review and stopping",
      "title": "How long, and how to stop",
      "head": [
       "Drug",
       "What the entry says"
      ],
      "steps": [
       {
        "when": "Zolpidem, zaleplon, eszopiclone, orexin antagonists, ramelteon",
        "what": "Insomnia after **7 to 10 days**: look for another cause or reassess"
       },
       {
        "when": "Zopiclone",
        "what": "**No longer than 4 weeks**, taper included"
       },
       {
        "when": "Z drugs",
        "what": "Rapid reduction or abrupt stopping can cause **withdrawal effects**; zopiclone information lists delirium and, rarely, seizures"
       },
       {
        "when": "Slenyto (melatonin)",
        "what": "**Down-titrate** before stopping"
       },
       {
        "when": "Agomelatine",
        "what": "**No taper** needed"
       }
      ],
      "from": [
       "zolpidem",
       "zaleplon",
       "eszopiclone",
       "zopiclone",
       "suvorexant",
       "lemborexant",
       "daridorexant",
       "ramelteon",
       "melatonin",
       "agomelatine"
      ]
     }
    ],
    "questions": [
     {
      "id": "hy-mon-1",
      "pool": "part",
      "topic": "Monitoring: Hypnotics and sleep drugs",
      "kind": "fact",
      "stem": "At which weeks are agomelatine liver tests repeated after the start?",
      "options": [
       {
        "t": "Weeks 1, 2, 3 and 4"
       },
       {
        "t": "Weeks 3, 6, 12 and 24"
       },
       {
        "t": "Weeks 26, 52, 78 and 104"
       },
       {
        "t": "Only if jaundice shows"
       }
      ],
      "answer": 1,
      "why": "Liver tests are done before starting, at about 3, 6, 12 and 24 weeks, then as clinically indicated.",
      "whyNot": [
       "",
       "",
       "",
       ""
      ],
      "from": [
       "agomelatine"
      ]
     },
     {
      "id": "hy-mon-2",
      "pool": "part",
      "topic": "Monitoring: Hypnotics and sleep drugs",
      "kind": "fact",
      "stem": "About how much sodium is in 9 g a night of Xyrem?",
      "options": [
       {
        "t": "About 820 mg"
       },
       {
        "t": "About 131 mg"
       },
       {
        "t": "About 1,640 mg"
       },
       {
        "t": "About 87 mg"
       }
      ],
      "answer": 2,
      "why": "Xyrem and Lumryz carry about 1,640 mg at 9 g; Xywav about 87 to 131 mg at 6 to 9 g.",
      "whyNot": [
       "",
       "",
       "",
       ""
      ],
      "from": [
       "sodium-oxybate"
      ]
     },
     {
      "id": "hy-mon-3",
      "pool": "part",
      "topic": "Monitoring: Hypnotics and sleep drugs",
      "kind": "case",
      "stem": "A man takes sodium oxybate. For how long after a dose should he not drive?",
      "options": [
       {
        "t": "At least 1 hour"
       },
       {
        "t": "At least 2 hours"
       },
       {
        "t": "At least 24 hours"
       },
       {
        "t": "At least 6 hours"
       }
      ],
      "answer": 3,
      "why": "No driving or hazardous activity for at least 6 hours after a dose.",
      "whyNot": [
       "",
       "",
       "",
       ""
      ],
      "from": [
       "sodium-oxybate"
      ]
     },
     {
      "id": "hy-mon-4",
      "pool": "part",
      "topic": "Monitoring: Hypnotics and sleep drugs",
      "kind": "fact",
      "stem": "What is checked at the start and with each increase of prazosin?",
      "options": [
       {
        "t": "Standing blood pressure"
       },
       {
        "t": "Fasting blood glucose"
       },
       {
        "t": "Serum liver enzymes"
       },
       {
        "t": "White cell count"
       }
      ],
      "answer": 0,
      "why": "Blood pressure, including standing.",
      "whyNot": [
       "",
       "",
       "",
       ""
      ],
      "from": [
       "prazosin"
      ]
     },
     {
      "id": "hy-mon-5",
      "pool": "part",
      "topic": "Monitoring: Hypnotics and sleep drugs",
      "kind": "fact",
      "stem": "When does ongoing insomnia on a hypnotic call for a look for another cause?",
      "options": [
       {
        "t": "After one night"
       },
       {
        "t": "After 7 to 10 days"
       },
       {
        "t": "After 3 months"
       },
       {
        "t": "After 6 months"
       }
      ],
      "answer": 1,
      "why": "Several entries give 7 to 10 days.",
      "whyNot": [
       "",
       "",
       "",
       ""
      ],
      "from": [
       "zolpidem",
       "eszopiclone",
       "suvorexant",
       "ramelteon"
      ]
     },
     {
      "id": "hy-mon-6",
      "pool": "part",
      "topic": "Monitoring: Hypnotics and sleep drugs",
      "kind": "case",
      "stem": "A woman starts suvorexant. Which of her other medicines needs its level followed?",
      "options": [
       {
        "t": "Lithium"
       },
       {
        "t": "Valproate"
       },
       {
        "t": "Digoxin"
       },
       {
        "t": "Clozapine"
       }
      ],
      "answer": 2,
      "why": "Suvorexant slightly raises digoxin levels.",
      "whyNot": [
       "",
       "",
       "",
       ""
      ],
      "from": [
       "suvorexant"
      ]
     }
    ]
   },
   "interactions": {
    "status": "reviewed",
    "reviewed": "2026-12-27",
    "lead": "The pairs worth knowing by heart. Every drug page has the full list.",
    "pairs": [
     {
      "a": "Z drugs",
      "b": "alcohol and other CNS depressants",
      "text": "**Sedation and impairment add up**. The zopiclone entry says to avoid alcohol and notes more risk of complex sleep behaviours.",
      "dir": "risk",
      "from": [
       "zolpidem",
       "zaleplon",
       "eszopiclone",
       "zopiclone"
      ]
     },
     {
      "a": "Orexin antagonists or ramelteon",
      "b": "alcohol",
      "text": "**Avoid** with daridorexant, lemborexant and ramelteon. With suvorexant effects add up and lower doses may be needed.",
      "dir": "risk",
      "from": [
       "daridorexant",
       "lemborexant",
       "suvorexant",
       "ramelteon"
      ]
     },
     {
      "a": "Zolpidem, zaleplon or zopiclone",
      "b": "opioids",
      "text": "**Respiratory depression** with zolpidem and zopiclone; the zopiclone entry also lists sedation, coma and death. With zaleplon, sedation adds up.",
      "dir": "risk",
      "from": [
       "zolpidem",
       "zaleplon",
       "zopiclone"
      ]
     },
     {
      "a": "Zolpidem",
      "b": "rifampin or St John's wort",
      "text": "Not recommended. Rifampin **lowers** zolpidem exposure by 73%.",
      "dir": "down",
      "from": [
       "zolpidem"
      ]
     },
     {
      "a": "Zaleplon",
      "b": "cimetidine",
      "text": "Exposure **rises** about 85%: start at 5 mg.",
      "dir": "up",
      "from": [
       "zaleplon"
      ]
     },
     {
      "a": "Eszopiclone",
      "b": "potent CYP3A4 inhibitors such as ketoconazole",
      "text": "**Maximum 2 mg**.",
      "dir": "up",
      "from": [
       "eszopiclone"
      ]
     },
     {
      "a": "Sodium oxybate",
      "b": "alcohol or sedative hypnotics",
      "text": "**Contraindicated**.",
      "dir": "no",
      "from": [
       "sodium-oxybate"
      ]
     },
     {
      "a": "Sodium oxybate (Xyrem or Xywav)",
      "b": "divalproex",
      "text": "Exposure **rises**. Cut the oxybate dose by at least 20% when adding divalproex, or start lower if already on it.",
      "dir": "up",
      "from": [
       "sodium-oxybate"
      ]
     },
     {
      "a": "Ramelteon",
      "b": "fluvoxamine",
      "text": "**Contraindicated**: exposure rises about 190-fold.",
      "dir": "no",
      "from": [
       "ramelteon"
      ]
     },
     {
      "a": "Agomelatine",
      "b": "fluvoxamine or ciprofloxacin",
      "text": "**Contraindicated** (potent CYP1A2 inhibitors). Fluvoxamine raises exposure about 60-fold.",
      "dir": "no",
      "from": [
       "agomelatine"
      ]
     },
     {
      "a": "Melatonin or tasimelteon",
      "b": "fluvoxamine",
      "text": "**Avoid**: exposure rises about 17-fold with melatonin and 7-fold with tasimelteon.",
      "dir": "no",
      "from": [
       "melatonin",
       "tasimelteon"
      ]
     },
     {
      "a": "Ramelteon or tasimelteon",
      "b": "rifampin",
      "text": "Exposure **falls**, by about 80% with ramelteon and 90% with tasimelteon. Rifampin is **avoided** with tasimelteon.",
      "dir": "down",
      "from": [
       "ramelteon",
       "tasimelteon"
      ]
     },
     {
      "a": "Tasimelteon, melatonin or agomelatine",
      "b": "smoking",
      "text": "Levels **may fall**. With tasimelteon, exposure is about 40% lower.",
      "dir": "down",
      "from": [
       "tasimelteon",
       "melatonin",
       "agomelatine"
      ]
     },
     {
      "a": "Suvorexant",
      "b": "CYP3A inhibitors",
      "text": "Strong: **not recommended**. Moderate: 5 mg, generally not above 10 mg.",
      "dir": "no",
      "from": [
       "suvorexant"
      ]
     },
     {
      "a": "Lemborexant",
      "b": "strong or moderate CYP3A inhibitors or inducers",
      "text": "**Avoid**. With weak inhibitors the maximum is 5 mg.",
      "dir": "no",
      "from": [
       "lemborexant"
      ]
     },
     {
      "a": "Daridorexant",
      "b": "strong CYP3A4 inhibitors, or strong or moderate inducers",
      "text": "**Avoid**. With a moderate inhibitor the maximum is 25 mg.",
      "dir": "no",
      "from": [
       "daridorexant"
      ]
     },
     {
      "a": "Lemborexant",
      "b": "bupropion or methadone",
      "text": "Their exposure **falls** (CYP2B6): monitor.",
      "dir": "down",
      "from": [
       "lemborexant"
      ]
     },
     {
      "a": "Suvorexant",
      "b": "digoxin",
      "text": "Digoxin levels **rise slightly**: monitor.",
      "dir": "up",
      "from": [
       "suvorexant"
      ]
     },
     {
      "a": "Prazosin",
      "b": "PDE5 inhibitors, diuretics, other antihypertensives or propranolol",
      "text": "**Low blood pressure** adds up. A PDE5 inhibitor is started at its lowest dose.",
      "dir": "risk",
      "from": [
       "prazosin"
      ]
     }
    ],
    "questions": [
     {
      "id": "hy-int-1",
      "pool": "part",
      "topic": "Interactions: Hypnotics and sleep drugs",
      "kind": "case",
      "stem": "A woman stable on Xyrem is started on divalproex. What happens to the oxybate dose?",
      "options": [
       {
        "t": "Raise it by 20% or more"
       },
       {
        "t": "Cut it by 20% or more"
       },
       {
        "t": "Keep it just as before"
       },
       {
        "t": "Take both doses at once"
       }
      ],
      "answer": 1,
      "why": "Divalproex raises exposure: cut the oxybate dose by at least 20%.",
      "whyNot": [
       "",
       "",
       "",
       ""
      ],
      "from": [
       "sodium-oxybate"
      ]
     },
     {
      "id": "hy-int-2",
      "pool": "part",
      "topic": "Interactions: Hypnotics and sleep drugs",
      "kind": "fact",
      "stem": "What does rifampin do to ramelteon exposure?",
      "options": [
       {
        "t": "Raises it greatly"
       },
       {
        "t": "Leaves it unchanged"
       },
       {
        "t": "Lowers it greatly"
       },
       {
        "t": "Raises it slightly"
       }
      ],
      "answer": 2,
      "why": "Rifampin cuts ramelteon exposure by about 80%.",
      "whyNot": [
       "",
       "",
       "",
       ""
      ],
      "from": [
       "ramelteon"
      ]
     },
     {
      "id": "hy-int-3",
      "pool": "part",
      "topic": "Interactions: Hypnotics and sleep drugs",
      "kind": "fact",
      "stem": "Which drug raises zaleplon exposure enough to call for a 5 mg start?",
      "options": [
       {
        "t": "Rifampin"
       },
       {
        "t": "Erythromycin"
       },
       {
        "t": "Digoxin"
       },
       {
        "t": "Cimetidine"
       }
      ],
      "answer": 3,
      "why": "Cimetidine raises exposure about 85%.",
      "whyNot": [
       "",
       "",
       "",
       ""
      ],
      "from": [
       "zaleplon"
      ]
     },
     {
      "id": "hy-int-4",
      "pool": "part",
      "topic": "Interactions: Hypnotics and sleep drugs",
      "kind": "case",
      "stem": "A man on itraconazole is being considered for lemborexant. What does the entry say?",
      "options": [
       {
        "t": "Avoid the pair"
       },
       {
        "t": "Use 10 mg"
       },
       {
        "t": "No change needed"
       },
       {
        "t": "Raise the dose"
       }
      ],
      "answer": 0,
      "why": "Strong or moderate CYP3A inhibitors are avoided with lemborexant.",
      "whyNot": [
       "",
       "",
       "",
       ""
      ],
      "from": [
       "lemborexant"
      ]
     },
     {
      "id": "hy-int-5",
      "pool": "part",
      "topic": "Interactions: Hypnotics and sleep drugs",
      "kind": "fact",
      "stem": "Which pair adds to low blood pressure?",
      "options": [
       {
        "t": "Suvorexant and digoxin"
       },
       {
        "t": "Prazosin and a PDE5 inhibitor"
       },
       {
        "t": "Zaleplon and cimetidine"
       },
       {
        "t": "Ramelteon and rifampin"
       }
      ],
      "answer": 1,
      "why": "PDE5 inhibitors add to the fall in pressure with prazosin.",
      "whyNot": [
       "",
       "",
       "",
       ""
      ],
      "from": [
       "prazosin"
      ]
     },
     {
      "id": "hy-int-6",
      "pool": "part",
      "topic": "Interactions: Hypnotics and sleep drugs",
      "kind": "case",
      "stem": "A woman takes agomelatine and needs an antibiotic. Which of these is contraindicated?",
      "options": [
       {
        "t": "Rifampicin"
       },
       {
        "t": "Erythromycin"
       },
       {
        "t": "Ciprofloxacin"
       },
       {
        "t": "Clarithromycin"
       }
      ],
      "answer": 2,
      "why": "Ciprofloxacin is a potent CYP1A2 inhibitor.",
      "whyNot": [
       "",
       "",
       "",
       ""
      ],
      "from": [
       "agomelatine"
      ]
     }
    ]
   },
   "special": {
    "status": "reviewed",
    "reviewed": "2026-12-27",
    "cols": [
     {
      "id": "kidney",
      "label": "Kidney",
      "cats": [
       {
        "label": "Lower starting dose",
        "drugs": {
         "zopiclone": "Start at 3.75 mg"
        }
       },
       {
        "label": "Caution, or sodium load, no dose figure",
        "drugs": {
         "agomelatine": "Moderate or severe: limited data",
         "melatonin": "Not studied",
         "sodium-oxybate": "Consider the sodium load"
        }
       },
       {
        "label": "No dose change",
        "drugs": {
         "daridorexant": "Includes CrCl under 30, not on dialysis",
         "eszopiclone": "",
         "lemborexant": "Severe: higher exposure, maybe more sleepiness",
         "ramelteon": "Includes haemodialysis",
         "suvorexant": "",
         "tasimelteon": "Includes severe impairment and haemodialysis",
         "zaleplon": "Mild or moderate; severe not adequately studied",
         "zolpidem": "No build-up in haemodialysis patients"
        }
       },
       {
        "label": "No specific dose guidance",
        "drugs": {
         "prazosin": "Not removed by dialysis"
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
         "agomelatine": "Hepatic impairment",
         "zopiclone": "Severe; mild to moderate: start 3.75 mg"
        }
       },
       {
        "label": "Not recommended with any impairment",
        "drugs": {
         "melatonin": "No experience"
        }
       },
       {
        "label": "Not recommended or avoided if severe",
        "drugs": {
         "daridorexant": "Moderate: maximum 25 mg",
         "lemborexant": "Moderate: maximum 5 mg",
         "ramelteon": "Moderate: caution",
         "suvorexant": "Severe: not studied",
         "tasimelteon": "Mild or moderate: no change",
         "zaleplon": "Mild to moderate: 5 mg",
         "zolpidem": "Mild to moderate: lower dose"
        }
       },
       {
        "label": "Lower dose advised",
        "drugs": {
         "eszopiclone": "Severe: maximum 2 mg",
         "sodium-oxybate": "Xyrem and Xywav: half the start. Do not start Lumryz"
        }
       },
       {
        "label": "No specific dose guidance",
        "drugs": {
         "prazosin": ""
        }
       }
      ]
     },
     {
      "id": "older",
      "label": "Older adults",
      "shared": "The rows group what each entry says about age. A drug in a lower row is not thereby recommended. The 2023 Beers Criteria advise avoiding zolpidem, zaleplon and eszopiclone at 65 and older.",
      "cats": [
       {
        "label": "Not for people aged 75 and over",
        "drugs": {
         "agomelatine": "No benefit seen; higher exposure"
        }
       },
       {
        "label": "Lower dose or maximum",
        "drugs": {
         "eszopiclone": "Maximum 2 mg. Beers 2023: avoid",
         "zaleplon": "5 mg; not over 10 mg. Beers 2023: avoid",
         "zolpidem": "Lower dose, such as IR 5 mg. Beers 2023: avoid",
         "zopiclone": "Start 3.75 mg. Not named by Beers; avoid like the others",
         "sodium-oxybate": "Start at the low end; little data"
        }
       },
       {
        "label": "Caution: falls, sleepiness or higher levels",
        "drugs": {
         "daridorexant": "No dose change; watch for falls",
         "lemborexant": "Caution above 5 mg",
         "suvorexant": "Higher fall risk",
         "tasimelteon": "Levels about 2 times higher",
         "prazosin": "Dizziness and falls. Beers 2023: avoid for blood pressure"
        }
       },
       {
        "label": "No overall difference reported",
        "drugs": {
         "ramelteon": "Exposure still higher"
        }
       },
       {
        "label": "Has a licence for older adults (UK)",
        "drugs": {
         "melatonin": "Circadin from age 55"
        }
       }
      ]
     },
     {
      "id": "children",
      "label": "Under 18",
      "shared": "A use in children for one purpose is not approval for another.",
      "cats": [
       {
        "label": "Labelled use for some ages",
        "drugs": {
         "melatonin": "UK Slenyto, for some conditions; US has no approved drug",
         "sodium-oxybate": "Narcolepsy from 7",
         "tasimelteon": "Smith-Magenis syndrome from 3"
        }
       },
       {
        "label": "Not recommended or not for use",
        "drugs": {
         "agomelatine": "More hepatic events in adolescents",
         "zopiclone": "Not for under 18"
        }
       },
       {
        "label": "Not established",
        "drugs": {
         "daridorexant": "",
         "eszopiclone": "",
         "lemborexant": "",
         "prazosin": "",
         "ramelteon": "",
         "suvorexant": "",
         "zaleplon": "",
         "zolpidem": "ADHD insomnia trial: no benefit; more dizziness and hallucinations"
        }
       }
      ]
     },
     {
      "id": "pregnancy",
      "label": "Pregnancy",
      "shared": "Read the full entry before drawing any conclusion. The rows group what each one says.",
      "cats": [
       {
        "label": "Not recommended, or avoid as a precaution",
        "drugs": {
         "agomelatine": "Fewer than 300 outcomes",
         "melatonin": "UK licensed products",
         "zaleplon": "No studies",
         "zopiclone": "Late use can affect the newborn"
        }
       },
       {
        "label": "Only if benefit justifies risk",
        "drugs": {
         "prazosin": "No adequate studies"
        }
       },
       {
        "label": "Effects on the newborn are the stated concern",
        "drugs": {
         "zolpidem": "Late third trimester: may cause breathing depression and sedation in the newborn"
        }
       },
       {
        "label": "Human data show no drug-related risk",
        "drugs": {
         "ramelteon": "Major birth defects or miscarriage, postmarketing data"
        }
       },
       {
        "label": "No or too few human data",
        "drugs": {
         "daridorexant": "No animal fetal toxicity seen",
         "eszopiclone": "Toxicity in rat pups",
         "lemborexant": "Animal toxicity only at high multiples",
         "sodium-oxybate": "More rat stillbirths at the highest dose",
         "suvorexant": "Animal effects only at high multiples",
         "tasimelteon": "Rabbit embryo death and fetal toxicity at the highest dose"
        }
       }
      ]
     }
    ]
   },
   "cases": {
    "status": "reviewed",
    "reviewed": "2026-12-27",
    "note": "A study question about drug profiles. It is not a treatment recommendation.",
    "questions": [
     {
      "id": "hy-case-01",
      "pool": "part",
      "topic": "Profiles: Hypnotics and sleep drugs",
      "kind": "case",
      "stem": "A team is comparing four drugs for a woman who drives early each morning. Looking only at next-day sedation, which of these four is rated highest?",
      "options": [
       {
        "t": "Melatonin",
        "drug": "melatonin"
       },
       {
        "t": "Ramelteon",
        "drug": "ramelteon"
       },
       {
        "t": "Zaleplon",
        "drug": "zaleplon"
       },
       {
        "t": "Sodium oxybate (GHB)",
        "drug": "sodium-oxybate"
       }
      ],
      "answer": 3,
      "why": "**Sodium oxybate (GHB)** is rated high for next-day sedation. No driving for at least 6 hours after a dose.",
      "whyNot": [
       "Rated low.",
       "Rated low.",
       "Rated low.",
       ""
      ],
      "cmp": "sedation",
      "from": [
       "melatonin",
       "ramelteon",
       "zaleplon",
       "sodium-oxybate"
      ]
     },
     {
      "id": "hy-case-02",
      "pool": "part",
      "topic": "Profiles: Hypnotics and sleep drugs",
      "kind": "case",
      "stem": "A 44-year-old man has had an alcohol use disorder. Looking only at dependence, which of these four is rated lowest?",
      "options": [
       {
        "t": "Zolpidem",
        "drug": "zolpidem"
       },
       {
        "t": "Eszopiclone",
        "drug": "eszopiclone"
       },
       {
        "t": "Ramelteon",
        "drug": "ramelteon"
       },
       {
        "t": "Sodium oxybate (GHB)",
        "drug": "sodium-oxybate"
       }
      ],
      "answer": 2,
      "why": "**Ramelteon** is rated none or minimal for dependence. It is still contraindicated with fluvoxamine.",
      "whyNot": [
       "Rated moderate.",
       "Rated moderate.",
       "",
       "Rated high."
      ],
      "cmp": "dependence",
      "from": [
       "zolpidem",
       "eszopiclone",
       "ramelteon",
       "sodium-oxybate"
      ]
     },
     {
      "id": "hy-case-03",
      "pool": "part",
      "topic": "Profiles: Hypnotics and sleep drugs",
      "kind": "case",
      "stem": "A team is reviewing four drugs after a ward incident at night. Looking only at complex sleep behaviours, which of these four is rated highest?",
      "options": [
       {
        "t": "Suvorexant",
        "drug": "suvorexant"
       },
       {
        "t": "Zaleplon",
        "drug": "zaleplon"
       },
       {
        "t": "Melatonin",
        "drug": "melatonin"
       },
       {
        "t": "Tasimelteon",
        "drug": "tasimelteon"
       }
      ],
      "answer": 1,
      "why": "**Zaleplon** is rated high for complex sleep behaviours. A short half-life does not remove this risk.",
      "whyNot": [
       "Rated low.",
       "",
       "Rated none or minimal.",
       "Rated none or minimal."
      ],
      "cmp": "complex",
      "from": [
       "suvorexant",
       "zaleplon",
       "melatonin",
       "tasimelteon"
      ]
     },
     {
      "id": "hy-case-04",
      "pool": "part",
      "topic": "Profiles: Hypnotics and sleep drugs",
      "kind": "case",
      "stem": "A team is comparing four profiles. Looking only at complex sleep behaviours, which of these four is rated lowest?",
      "options": [
       {
        "t": "Melatonin",
        "drug": "melatonin"
       },
       {
        "t": "Zolpidem",
        "drug": "zolpidem"
       },
       {
        "t": "Zopiclone",
        "drug": "zopiclone"
       },
       {
        "t": "Eszopiclone",
        "drug": "eszopiclone"
       }
      ],
      "answer": 0,
      "why": "**Melatonin** is rated none or minimal for complex sleep behaviours.",
      "whyNot": [
       "",
       "Rated high.",
       "Rated high.",
       "Rated high."
      ],
      "cmp": "complex",
      "from": [
       "melatonin",
       "zolpidem",
       "zopiclone",
       "eszopiclone"
      ]
     },
     {
      "id": "hy-case-05",
      "pool": "part",
      "topic": "Profiles: Hypnotics and sleep drugs",
      "kind": "case",
      "stem": "A team is comparing how quickly four drugs act. Looking only at speed of onset, which of these four is rated highest?",
      "options": [
       {
        "t": "Agomelatine",
        "drug": "agomelatine"
       },
       {
        "t": "Melatonin",
        "drug": "melatonin"
       },
       {
        "t": "Prazosin",
        "drug": "prazosin"
       },
       {
        "t": "Zolpidem",
        "drug": "zolpidem"
       }
      ],
      "answer": 3,
      "why": "**Zolpidem** is rated high for speed of onset. Fast onset is one profile point, not a reason to choose a drug.",
      "whyNot": [
       "Rated low.",
       "Rated low.",
       "Rated low.",
       ""
      ],
      "cmp": "onset",
      "from": [
       "agomelatine",
       "melatonin",
       "prazosin",
       "zolpidem"
      ]
     },
     {
      "id": "hy-case-06",
      "pool": "part",
      "topic": "Profiles: Hypnotics and sleep drugs",
      "kind": "case",
      "stem": "A second team is looking for the slowest of four. Looking only at speed of onset, which of these four is rated lowest?",
      "options": [
       {
        "t": "Ramelteon",
        "drug": "ramelteon"
       },
       {
        "t": "Zolpidem",
        "drug": "zolpidem"
       },
       {
        "t": "Melatonin",
        "drug": "melatonin"
       },
       {
        "t": "Zaleplon",
        "drug": "zaleplon"
       }
      ],
      "answer": 2,
      "why": "**Melatonin** is rated low for speed of onset.",
      "whyNot": [
       "Rated high.",
       "Rated high.",
       "",
       "Rated high."
      ],
      "cmp": "onset",
      "from": [
       "ramelteon",
       "zolpidem",
       "melatonin",
       "zaleplon"
      ]
     },
     {
      "id": "hy-case-07",
      "pool": "part",
      "topic": "Profiles: Hypnotics and sleep drugs",
      "kind": "case",
      "stem": "A team is reviewing misuse risk before prescribing. Looking only at dependence, which of these four is rated highest?",
      "options": [
       {
        "t": "Daridorexant",
        "drug": "daridorexant"
       },
       {
        "t": "Sodium oxybate (GHB)",
        "drug": "sodium-oxybate"
       },
       {
        "t": "Ramelteon",
        "drug": "ramelteon"
       },
       {
        "t": "Melatonin",
        "drug": "melatonin"
       }
      ],
      "answer": 1,
      "why": "**Sodium oxybate (GHB)** is rated high for dependence. It is supplied only through a REMS programme.",
      "whyNot": [
       "Rated low.",
       "",
       "Rated none or minimal.",
       "Rated none or minimal."
      ],
      "cmp": "dependence",
      "from": [
       "daridorexant",
       "sodium-oxybate",
       "ramelteon",
       "melatonin"
      ]
     },
     {
      "id": "hy-case-08",
      "pool": "part",
      "topic": "Profiles: Hypnotics and sleep drugs",
      "kind": "case",
      "stem": "A man asks about acts done while asleep. Looking only at complex sleep behaviours, which of these four is rated highest?",
      "options": [
       {
        "t": "Eszopiclone",
        "drug": "eszopiclone"
       },
       {
        "t": "Lemborexant",
        "drug": "lemborexant"
       },
       {
        "t": "Ramelteon",
        "drug": "ramelteon"
       },
       {
        "t": "Prazosin",
        "drug": "prazosin"
       }
      ],
      "answer": 0,
      "why": "**Eszopiclone** is rated high for complex sleep behaviours. Lemborexant and ramelteon still list the problem.",
      "whyNot": [
       "",
       "Rated low.",
       "Rated low.",
       "Rated none or minimal."
      ],
      "cmp": "complex",
      "from": [
       "eszopiclone",
       "lemborexant",
       "ramelteon",
       "prazosin"
      ]
     }
    ]
   },
   "mnemonics": {
    "status": "reviewed",
    "reviewed": "2026-12-27",
    "items": [
     {
      "id": "hy-mn-1",
      "kind": "app",
      "title": "Melatonin-receptor drugs: keep fluvoxamine away",
      "phrase": "Moon And Rooster Time",
      "letters": [
       [
        "M",
        "Melatonin"
       ],
       [
        "A",
        "Agomelatine"
       ],
       [
        "R",
        "Ramelteon"
       ],
       [
        "T",
        "Tasimelteon"
       ]
      ],
      "note": "Contraindicated with ramelteon and agomelatine; avoided with melatonin and tasimelteon.",
      "from": [
       "ramelteon",
       "melatonin",
       "tasimelteon",
       "agomelatine"
      ]
     },
     {
      "id": "hy-mn-2",
      "kind": "app",
      "title": "Z drugs and complex sleep behaviours",
      "phrase": "Stop Night Wandering",
      "letters": [
       [
        "S",
        "Stop the drug at once if one occurs"
       ],
       [
        "N",
        "Never again: a past episode is a contraindication"
       ],
       [
        "W",
        "Walking, driving and other acts while not fully awake"
       ]
      ],
      "note": "The US box covers zolpidem, zaleplon and eszopiclone. Zopiclone follows UK information. Other sleep drugs can list this too.",
      "from": [
       "zolpidem",
       "zaleplon",
       "eszopiclone",
       "zopiclone"
      ]
     },
     {
      "id": "hy-mn-3",
      "kind": "app",
      "title": "Z drugs from shortest to longest half-life",
      "phrase": "Zip, Zoom, Zzz, Eventually",
      "letters": [
       [
        "Z",
        "Zaleplon, about 1 hour"
       ],
       [
        "Z",
        "Zolpidem, about 2.5 to 3 hours"
       ],
       [
        "Z",
        "Zopiclone, about 5 hours"
       ],
       [
        "E",
        "Eszopiclone, about 6 hours"
       ]
      ],
      "note": "Figures are for adults and can be longer in older people. Half-life alone does not tell how long impairment lasts.",
      "from": [
       "zolpidem",
       "zaleplon",
       "eszopiclone",
       "zopiclone"
      ]
     },
     {
      "id": "hy-mn-4",
      "kind": "app",
      "title": "Orexin antagonists: one bar and three sleep events",
      "phrase": "No Sleepers Can Hurry",
      "letters": [
       [
        "N",
        "Narcolepsy is a contraindication"
       ],
       [
        "S",
        "Sleep paralysis"
       ],
       [
        "C",
        "Cataplexy-like symptoms"
       ],
       [
        "H",
        "Hallucinations"
       ]
      ],
      "note": "Not the full list. Daytime impairment, mood change and complex sleep behaviours also matter.",
      "from": [
       "suvorexant",
       "lemborexant",
       "daridorexant"
      ]
     },
     {
      "id": "hy-mn-5",
      "kind": "app",
      "title": "Agomelatine liver test rules",
      "phrase": "Bloods When Dose Steps",
      "letters": [
       [
        "B",
        "Before starting; not above 3 times the upper limit"
       ],
       [
        "W",
        "Weeks about 3, 6, 12 and 24"
       ],
       [
        "D",
        "Dose increase: repeat the same schedule"
       ],
       [
        "S",
        "Stop if over 3 times the limit or liver symptoms appear"
       ]
      ],
      "note": "Any raised transaminase is also repeated within 48 hours. UK product information.",
      "from": [
       "agomelatine"
      ]
     },
     {
      "id": "hy-mn-6",
      "kind": "app",
      "title": "Sodium oxybate: four things to remember",
      "phrase": "SALT",
      "letters": [
       [
        "S",
        "Slowed breathing and CNS depression (boxed)"
       ],
       [
        "A",
        "Alcohol and sedative hypnotics are contraindicated"
       ],
       [
        "L",
        "Load of sodium each night"
       ],
       [
        "T",
        "Tightly restricted: abuse warning and REMS"
       ]
      ],
      "note": "Not the full list. Mood, parasomnias and another contraindication are on the drug page.",
      "from": [
       "sodium-oxybate"
      ]
     }
    ]
   }
  },
  "stimulants": {
   "status": "reviewed",
   "reviewed": "2026-12-27",
   "rxActs": true,
   "boxed": {
    "sharedLabel": "No shared box",
    "shared": "There is **no box for the whole class**. 10 of the 20 drugs here have a US boxed warning, and not all of them say the same thing. **No box does not mean no serious risk**: phentermine, solriamfetol, modafinil and others with no box still have contraindications or serious warnings, and mazindol is not sold in the US; its Japanese label opens with a dependence warning.",
    "exceptions": [
     {
      "drugs": [
       "methylphenidate",
       "dexmethylphenidate",
       "serdexmethylphenidate",
       "amphetamine",
       "dextroamphetamine",
       "lisdexamfetamine",
       "methamphetamine"
      ],
      "text": "**Abuse, misuse and addiction**: high potential for abuse and misuse. Misuse can cause **overdose and death**, with more risk at higher doses or if snorted or injected. Assess risk before prescribing and keep reassessing."
     },
     {
      "drugs": [
       "centanafadine"
      ],
      "text": "Two warnings: **suicidal thoughts and behaviour** (more frequent than with placebo in children aged 6 to 12 in a 6-week study), and **abuse, misuse and addiction**, which can lead to overdose and death."
     },
     {
      "drugs": [
       "atomoxetine"
      ],
      "text": "**Suicidal thoughts in children and adolescents**: monitor closely, especially at the start or with a dose change."
     },
     {
      "drugs": [
       "viloxazine"
      ],
      "text": "**Suicidal thoughts and behaviours**: higher rates than with placebo in ADHD trials. Monitor closely."
     }
    ],
    "none": [
     "armodafinil",
     "caffeine",
     "clonidine-er",
     "guanfacine-er",
     "mazindol",
     "modafinil",
     "oveporexton",
     "phentermine",
     "pitolisant",
     "solriamfetol"
    ],
    "sources": [
     {
      "label": "Ritalin tablets (Sandoz/Novartis), DailyMed, revised 2/2025",
      "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=d6fb2750-cdab-4749-ba0d-7534840a5892"
     },
     {
      "label": "FOCALIN XR label, DailyMed (revised 9/2025)",
      "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=1a1da905-42a0-4748-9c39-67eca45deccc"
     },
     {
      "label": "Azstarys label (revised 9/2025), DailyMed",
      "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=00b5e716-5564-4bbd-acaf-df2bc45a5663"
     },
     {
      "label": "Mixed amphetamine salts tablets (generic IR) label, DailyMed (revised 07/2026)",
      "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=acd27181-a3f3-4c38-85d8-029a4a82e7c2"
     },
     {
      "label": "DEXEDRINE Spansule label, DailyMed (updated 9/2025)",
      "url": "https://dailymed.nlm.nih.gov/dailymed/lookup.cfm?setid=cc717b9b-22ea-4c60-a1d4-ee38a40bce78"
     },
     {
      "label": "VYVANSE prescribing information, FDA (revised 09/2025)",
      "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2025/021977s054%2C208510s011lbl.pdf"
     },
     {
      "label": "Methamphetamine hydrochloride tablets label (Hikma, revised 9/2024), FDALabel",
      "url": "https://nctr-crs.fda.gov/fdalabel/services/spl/set-ids/90c02ac6-e5e2-4c97-8c68-81e4e389a195/spl-doc"
     },
     {
      "label": "Strattera prescribing information (Lilly, FDA label PDF, revised 6/2026)",
      "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/021411s053lbl.pdf"
     },
     {
      "label": "Simtriyo prescribing information, Otsuka (revised 10/2026)",
      "url": "https://otsuka-us.com/media/static/Simtriyo-PI.pdf"
     },
     {
      "label": "QELBREE prescribing information, Supernus (revised 1/2025)",
      "url": "https://www.supernus.com/sites/default/files/Qelbree-Prescribing-Info.pdf"
     }
    ]
   },
   "mustKnow": [
    {
     "id": "st-mk-01",
     "title": "The stimulant boxed warning",
     "text": "Methylphenidate and amphetamine drugs carry a box for {{abuse, misuse and addiction}}. Misuse can cause {{overdose and death}}. Risk is higher with higher doses and with {{snorting or injection}}. Assess risk {{before prescribing}}, teach safe {{storage and disposal}}, and keep {{reassessing}}. Centanafadine carries an abuse box too.",
     "drugs": [
      "methylphenidate",
      "dexmethylphenidate",
      "serdexmethylphenidate",
      "amphetamine",
      "dextroamphetamine",
      "lisdexamfetamine",
      "methamphetamine",
      "centanafadine"
     ],
     "sources": [
      {
       "label": "Ritalin tablets (Sandoz/Novartis), DailyMed, revised 2/2025",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=d6fb2750-cdab-4749-ba0d-7534840a5892"
      },
      {
       "label": "FOCALIN XR label, DailyMed (revised 9/2025)",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=1a1da905-42a0-4748-9c39-67eca45deccc"
      },
      {
       "label": "Azstarys label (revised 9/2025), DailyMed",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=00b5e716-5564-4bbd-acaf-df2bc45a5663"
      },
      {
       "label": "Mixed amphetamine salts tablets (generic IR) label, DailyMed (revised 07/2026)",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=acd27181-a3f3-4c38-85d8-029a4a82e7c2"
      },
      {
       "label": "DEXEDRINE Spansule label, DailyMed (updated 9/2025)",
       "url": "https://dailymed.nlm.nih.gov/dailymed/lookup.cfm?setid=cc717b9b-22ea-4c60-a1d4-ee38a40bce78"
      },
      {
       "label": "VYVANSE prescribing information, FDA (revised 09/2025)",
       "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2025/021977s054%2C208510s011lbl.pdf"
      },
      {
       "label": "Methamphetamine hydrochloride tablets label (Hikma, revised 9/2024), FDALabel",
       "url": "https://nctr-crs.fda.gov/fdalabel/services/spl/set-ids/90c02ac6-e5e2-4c97-8c68-81e4e389a195/spl-doc"
      },
      {
       "label": "Simtriyo prescribing information, Otsuka (revised 10/2026)",
       "url": "https://otsuka-us.com/media/static/Simtriyo-PI.pdf"
      }
     ]
    },
    {
     "id": "st-mk-02",
     "title": "Heart and blood pressure",
     "text": "Before a stimulant, check cardiac history, family {{sudden death}} or ventricular arrhythmia, and examine. Average rises: about {{2 to 4 mm Hg}} and {{3 to 6 bpm}}; follow both. Deaths are reported with {{serious heart disease}}. Stimulant and centanafadine entries say {{avoid}} them with serious cardiac disease. Some methamphetamine labels contraindicate symptomatic heart disease, moderate to severe hypertension, glaucoma, hyperthyroidism, agitated states and past drug abuse; generic immediate-release amphetamine adds {{pheochromocytoma}}. Atomoxetine and viloxazine raise pulse or pressure; atomoxetine is contraindicated in severe cardiovascular disorders.",
     "drugs": [
      "methylphenidate",
      "dexmethylphenidate",
      "serdexmethylphenidate",
      "amphetamine",
      "dextroamphetamine",
      "lisdexamfetamine",
      "methamphetamine",
      "centanafadine",
      "atomoxetine",
      "viloxazine"
     ],
     "sources": [
      {
       "label": "Ritalin tablets (Sandoz/Novartis), DailyMed, revised 2/2025",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=d6fb2750-cdab-4749-ba0d-7534840a5892"
      },
      {
       "label": "FOCALIN XR label, DailyMed (revised 9/2025)",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=1a1da905-42a0-4748-9c39-67eca45deccc"
      },
      {
       "label": "Azstarys label (revised 9/2025), DailyMed",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=00b5e716-5564-4bbd-acaf-df2bc45a5663"
      },
      {
       "label": "Mixed amphetamine salts tablets (generic IR) label, DailyMed (revised 07/2026)",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=acd27181-a3f3-4c38-85d8-029a4a82e7c2"
      },
      {
       "label": "DEXEDRINE Spansule label, DailyMed (updated 9/2025)",
       "url": "https://dailymed.nlm.nih.gov/dailymed/lookup.cfm?setid=cc717b9b-22ea-4c60-a1d4-ee38a40bce78"
      },
      {
       "label": "VYVANSE prescribing information, FDA (revised 09/2025)",
       "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2025/021977s054%2C208510s011lbl.pdf"
      },
      {
       "label": "Methamphetamine hydrochloride tablets label (Hikma, revised 9/2024), FDALabel",
       "url": "https://nctr-crs.fda.gov/fdalabel/services/spl/set-ids/90c02ac6-e5e2-4c97-8c68-81e4e389a195/spl-doc"
      },
      {
       "label": "Simtriyo prescribing information, Otsuka (revised 10/2026)",
       "url": "https://otsuka-us.com/media/static/Simtriyo-PI.pdf"
      },
      {
       "label": "Strattera prescribing information (Lilly, FDA label PDF, revised 6/2026)",
       "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/021411s053lbl.pdf"
      },
      {
       "label": "QELBREE prescribing information, Supernus (revised 1/2025)",
       "url": "https://www.supernus.com/sites/default/files/Qelbree-Prescribing-Info.pdf"
      }
     ]
    },
    {
     "id": "st-mk-03",
     "title": "Mind, tics and growth",
     "text": "Stimulants can cause new or worse {{psychosis or mania}} and worsen {{tics}}; several stimulant entries and atomoxetine add {{aggression}}. Atomoxetine also lists psychosis and mania; centanafadine psychosis, mania, tics; viloxazine mania. Screen for {{bipolar disorder}} before atomoxetine or viloxazine. Methylphenidate from ages 7 to 10: about {{2 cm}} and 2.7 kg less over 3 years than with no medication. Follow growth. Under {{6}}, extended-release stimulants are not recommended; Ritalin tablets and methamphetamine are not established; centanafadine is not for under 6 or 20 kg.",
     "drugs": [
      "methylphenidate",
      "dexmethylphenidate",
      "serdexmethylphenidate",
      "amphetamine",
      "dextroamphetamine",
      "lisdexamfetamine",
      "methamphetamine",
      "atomoxetine",
      "centanafadine",
      "viloxazine"
     ],
     "sources": [
      {
       "label": "Ritalin tablets (Sandoz/Novartis), DailyMed, revised 2/2025",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=d6fb2750-cdab-4749-ba0d-7534840a5892"
      },
      {
       "label": "FOCALIN XR label, DailyMed (revised 9/2025)",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=1a1da905-42a0-4748-9c39-67eca45deccc"
      },
      {
       "label": "Azstarys label (revised 9/2025), DailyMed",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=00b5e716-5564-4bbd-acaf-df2bc45a5663"
      },
      {
       "label": "Mixed amphetamine salts tablets (generic IR) label, DailyMed (revised 07/2026)",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=acd27181-a3f3-4c38-85d8-029a4a82e7c2"
      },
      {
       "label": "DEXEDRINE Spansule label, DailyMed (updated 9/2025)",
       "url": "https://dailymed.nlm.nih.gov/dailymed/lookup.cfm?setid=cc717b9b-22ea-4c60-a1d4-ee38a40bce78"
      },
      {
       "label": "VYVANSE prescribing information, FDA (revised 09/2025)",
       "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2025/021977s054%2C208510s011lbl.pdf"
      },
      {
       "label": "Methamphetamine hydrochloride tablets label (Hikma, revised 9/2024), FDALabel",
       "url": "https://nctr-crs.fda.gov/fdalabel/services/spl/set-ids/90c02ac6-e5e2-4c97-8c68-81e4e389a195/spl-doc"
      },
      {
       "label": "Strattera prescribing information (Lilly, FDA label PDF, revised 6/2026)",
       "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/021411s053lbl.pdf"
      },
      {
       "label": "Simtriyo prescribing information, Otsuka (revised 10/2026)",
       "url": "https://otsuka-us.com/media/static/Simtriyo-PI.pdf"
      },
      {
       "label": "QELBREE prescribing information, Supernus (revised 1/2025)",
       "url": "https://www.supernus.com/sites/default/files/Qelbree-Prescribing-Info.pdf"
      }
     ]
    },
    {
     "id": "st-mk-04",
     "title": "MAOIs and serotonin syndrome",
     "text": "MAOIs are {{contraindicated}} with the methylphenidate and amphetamine drugs, atomoxetine, viloxazine, centanafadine, solriamfetol, phentermine and mazindol, and also within {{14 days}} of stopping one. Several entries name {{linezolid}} and IV methylene blue. Modafinil and armodafinil list {{caution}}. The amphetamines and centanafadine list {{serotonin syndrome}}, as does the former Canadian label for mazindol. With amphetamines, {{CYP2D6 inhibitors}} and serotonergic drugs call for a lower start and monitoring.",
     "drugs": [
      "methylphenidate",
      "dexmethylphenidate",
      "serdexmethylphenidate",
      "amphetamine",
      "dextroamphetamine",
      "lisdexamfetamine",
      "methamphetamine",
      "atomoxetine",
      "viloxazine",
      "centanafadine",
      "solriamfetol",
      "phentermine",
      "mazindol"
     ],
     "sources": [
      {
       "label": "Ritalin tablets (Sandoz/Novartis), DailyMed, revised 2/2025",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=d6fb2750-cdab-4749-ba0d-7534840a5892"
      },
      {
       "label": "FOCALIN XR label, DailyMed (revised 9/2025)",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=1a1da905-42a0-4748-9c39-67eca45deccc"
      },
      {
       "label": "Azstarys label (revised 9/2025), DailyMed",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=00b5e716-5564-4bbd-acaf-df2bc45a5663"
      },
      {
       "label": "Mixed amphetamine salts tablets (generic IR) label, DailyMed (revised 07/2026)",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=acd27181-a3f3-4c38-85d8-029a4a82e7c2"
      },
      {
       "label": "DEXEDRINE Spansule label, DailyMed (updated 9/2025)",
       "url": "https://dailymed.nlm.nih.gov/dailymed/lookup.cfm?setid=cc717b9b-22ea-4c60-a1d4-ee38a40bce78"
      },
      {
       "label": "VYVANSE prescribing information, FDA (revised 09/2025)",
       "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2025/021977s054%2C208510s011lbl.pdf"
      },
      {
       "label": "Methamphetamine hydrochloride tablets label (Hikma, revised 9/2024), FDALabel",
       "url": "https://nctr-crs.fda.gov/fdalabel/services/spl/set-ids/90c02ac6-e5e2-4c97-8c68-81e4e389a195/spl-doc"
      },
      {
       "label": "Strattera prescribing information (Lilly, FDA label PDF, revised 6/2026)",
       "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/021411s053lbl.pdf"
      },
      {
       "label": "QELBREE prescribing information, Supernus (revised 1/2025)",
       "url": "https://www.supernus.com/sites/default/files/Qelbree-Prescribing-Info.pdf"
      },
      {
       "label": "Simtriyo prescribing information, Otsuka (revised 10/2026)",
       "url": "https://otsuka-us.com/media/static/Simtriyo-PI.pdf"
      },
      {
       "label": "Sunosi label, DailyMed (revised 5/2026)",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=362f206b-73e7-4009-8c34-5a9df55679ab"
      },
      {
       "label": "Adipex-P label (Teva, PD-Rx repackager; Rev. 3/2024), FDALabel",
       "url": "https://nctr-crs.fda.gov/fdalabel/services/spl/set-ids/cf6e2aa5-e8e1-4478-93b9-47632a924482/spl-doc"
      },
      {
       "label": "Sanorex 0.5 mg, Japanese product information (KEGG MEDICUS, revised August 2024)",
       "url": "https://www.kegg.jp/medicus-bin/japic_med?japic_code=00007131"
      }
     ]
    },
    {
     "id": "st-mk-05",
     "title": "Methylphenidate, amphetamine and the prodrugs",
     "text": "Urine {{alkalinisers}} raise amphetamine levels; acidifiers lower them. {{Breastfeeding}} is not recommended with the amphetamine entries, while the methylphenidate ones say to monitor the infant. {{Lisdexamfetamine}} is a prodrug of dextroamphetamine, converted mainly in {{red blood cells}}. Serdexmethylphenidate is converted to {{dexmethylphenidate}}, mainly in the lower gut, and its capsule also holds active drug. Methylphenidate products are {{not mg-for-mg}} interchangeable, and neither are Mydayis or the dextroamphetamine patch with other amphetamine products.",
     "drugs": [
      "amphetamine",
      "dextroamphetamine",
      "lisdexamfetamine",
      "methamphetamine",
      "methylphenidate",
      "dexmethylphenidate",
      "serdexmethylphenidate"
     ],
     "sources": [
      {
       "label": "Mixed amphetamine salts tablets (generic IR) label, DailyMed (revised 07/2026)",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=acd27181-a3f3-4c38-85d8-029a4a82e7c2"
      },
      {
       "label": "DEXEDRINE Spansule label, DailyMed (updated 9/2025)",
       "url": "https://dailymed.nlm.nih.gov/dailymed/lookup.cfm?setid=cc717b9b-22ea-4c60-a1d4-ee38a40bce78"
      },
      {
       "label": "VYVANSE prescribing information, FDA (revised 09/2025)",
       "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2025/021977s054%2C208510s011lbl.pdf"
      },
      {
       "label": "Methamphetamine hydrochloride tablets label (Hikma, revised 9/2024), FDALabel",
       "url": "https://nctr-crs.fda.gov/fdalabel/services/spl/set-ids/90c02ac6-e5e2-4c97-8c68-81e4e389a195/spl-doc"
      },
      {
       "label": "Ritalin tablets (Sandoz/Novartis), DailyMed, revised 2/2025",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=d6fb2750-cdab-4749-ba0d-7534840a5892"
      },
      {
       "label": "FOCALIN XR label, DailyMed (revised 9/2025)",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=1a1da905-42a0-4748-9c39-67eca45deccc"
      },
      {
       "label": "Azstarys label (revised 9/2025), DailyMed",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=00b5e716-5564-4bbd-acaf-df2bc45a5663"
      }
     ]
    },
    {
     "id": "st-mk-06",
     "title": "The capsule nonstimulants",
     "text": "Atomoxetine has a box for {{suicidal thoughts}} in children and adolescents. After {{liver injury}}, stop it and do not restart. It is cleared mainly by {{CYP2D6}}: paroxetine and fluoxetine raise levels sharply. Viloxazine has a suicidality box and is contraindicated with sensitive or narrow-therapeutic-index {{CYP1A2}} substrates. Centanafadine has boxes for suicidality and {{abuse}}, is {{Schedule III}}, can raise {{clozapine}}, and is not taken with {{alcohol}} around the dose.",
     "drugs": [
      "atomoxetine",
      "viloxazine",
      "centanafadine"
     ],
     "sources": [
      {
       "label": "Strattera prescribing information (Lilly, FDA label PDF, revised 6/2026)",
       "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/021411s053lbl.pdf"
      },
      {
       "label": "QELBREE prescribing information, Supernus (revised 1/2025)",
       "url": "https://www.supernus.com/sites/default/files/Qelbree-Prescribing-Info.pdf"
      },
      {
       "label": "Simtriyo prescribing information, Otsuka (revised 10/2026)",
       "url": "https://otsuka-us.com/media/static/Simtriyo-PI.pdf"
      }
     ]
    },
    {
     "id": "st-mk-07",
     "title": "Clonidine ER and guanfacine ER",
     "text": "Alpha-2 agonists for ADHD at ages {{6 to 17}}, alone or added to stimulants. Watch for {{sleepiness}}, {{low blood pressure}} and slow heart rate. Sudden stopping can cause {{rebound hypertension}}. Taper clonidine by no more than {{0.1 mg}} and guanfacine by no more than {{1 mg}}, every 3 to 7 days. With a strong or moderate CYP3A4 inhibitor, give {{half}} the usual guanfacine dose.",
     "drugs": [
      "clonidine-er",
      "guanfacine-er"
     ],
     "sources": [
      {
       "label": "ONYDA XR label, DailyMed (revised 4/2025)",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=4a15c850-9da5-4bdc-a34d-7f740a6149b7"
      },
      {
       "label": "INTUNIV prescribing information, FDA (revised 11/2026)",
       "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/022037s021lbl.pdf"
      }
     ]
    },
    {
     "id": "st-mk-08",
     "title": "Wake agents",
     "text": "Modafinil and armodafinil: stop at the first sign of {{rash}}; do not use in pregnancy (UK). Hormonal contraception may fail: other cover during treatment and until {{2 months}} after (UK; US label 1 month). With pitolisant use a non-hormonal method during treatment and for at least {{21 days}} after stopping; watch the {{QT interval}}. Solriamfetol raises {{blood pressure}} and heart rate. Oveporexton is contraindicated with strong {{CYP3A inhibitors}} and often causes {{insomnia}} and urinary frequency.",
     "drugs": [
      "modafinil",
      "armodafinil",
      "pitolisant",
      "solriamfetol",
      "oveporexton"
     ],
     "sources": [
      {
       "label": "Provigil prescribing information, DailyMed (Cephalon/Teva, revised 12/2022)",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=e16c26ad-7bc2-d155-3a5d-da83ad6492c8"
      },
      {
       "label": "Nuvigil prescribing information, Teva (revised 12/2022)",
       "url": "https://nuvigilpp.tevapharm.com/globalassets/nuvigil-consumer/prescribinginformation.pdf"
      },
      {
       "label": "Wakix prescribing information, FDA (revised 2/2026)",
       "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/211150s006lbl.pdf"
      },
      {
       "label": "Sunosi label, DailyMed (revised 5/2026)",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=362f206b-73e7-4009-8c34-5a9df55679ab"
      },
      {
       "label": "Orzeyful prescribing information, Takeda (revised 11/2026)",
       "url": "https://content.takeda.com/?contenttype=PI&product=ORZ&language=ENG&country=USA&documentnumber=1"
      }
     ]
    },
    {
     "id": "st-mk-09",
     "title": "Appetite suppressants",
     "text": "Phentermine is for {{short-term}} weight loss. When tolerance develops, {{stop}}; do not raise the dose. It is contraindicated in {{cardiovascular disease}}, pregnancy, breastfeeding, past drug abuse and more. Both anorectics list {{pulmonary hypertension}}. Mazindol is {{not sold in the US}}; in Japan it is limited to {{3 months}} and is contraindicated in {{psychiatric disorders}} and with past drug or alcohol misuse.",
     "drugs": [
      "mazindol",
      "phentermine"
     ],
     "sources": [
      {
       "label": "Sanorex 0.5 mg, Japanese product information (KEGG MEDICUS, revised August 2024)",
       "url": "https://www.kegg.jp/medicus-bin/japic_med?japic_code=00007131"
      },
      {
       "label": "Adipex-P label (Teva, PD-Rx repackager; Rev. 3/2024), FDALabel",
       "url": "https://nctr-crs.fda.gov/fdalabel/services/spl/set-ids/cf6e2aa5-e8e1-4478-93b9-47632a924482/spl-doc"
      }
     ]
    },
    {
     "id": "st-mk-10",
     "title": "Caffeine: always ask",
     "text": "Caffeine blocks {{adenosine}} receptors. For healthy adults the FDA and EFSA figure is up to {{400 mg}} a day from all sources; in pregnancy EFSA advises no more than {{200 mg}} a day. It raises {{clozapine}} levels. Cutting it sharply can raise {{lithium}} levels (case reports). {{Fluvoxamine}} lets it build up. Stopping can bring {{headache}}, fatigue and low mood.",
     "drugs": [
      "caffeine"
     ],
     "sources": [
      {
       "label": "Vivarin (caffeine) OTC label, DailyMed (updated 5/2026)",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=4537a56b-e875-4961-9fff-3f778746f126"
      },
      {
       "label": "Pharmacy Times, caffeine and clozapine (2013)",
       "url": "https://www.pharmacytimes.com/view/caffeine-and-clozapine"
      },
      {
       "label": "Case report, caffeine reduction and lithium level (2024)",
       "url": "https://www.psychiatrist.com/pcc/sudden-reduction-in-caffeine-intake-increases-serum-lithium-concentration-to-supratherapeutic-level-a-case-report"
      },
      {
       "label": "EFSA explains caffeine safety (2015)",
       "url": "https://www.efsa.europa.eu/sites/default/files/corporate_publications/files/efsaexplainscaffeine150527.pdf"
      }
     ]
    }
   ],
   "tags": [
    {
     "label": "US box for abuse, misuse and addiction",
     "drugs": [
      "methylphenidate",
      "dexmethylphenidate",
      "serdexmethylphenidate",
      "amphetamine",
      "dextroamphetamine",
      "lisdexamfetamine",
      "methamphetamine",
      "centanafadine"
     ]
    },
    {
     "label": "US box for suicidality",
     "drugs": [
      "atomoxetine",
      "centanafadine",
      "viloxazine"
     ]
    },
    {
     "label": "Contraindicated with MAOIs",
     "drugs": [
      "methylphenidate",
      "dexmethylphenidate",
      "serdexmethylphenidate",
      "amphetamine",
      "dextroamphetamine",
      "lisdexamfetamine",
      "methamphetamine",
      "atomoxetine",
      "viloxazine",
      "centanafadine",
      "solriamfetol",
      "phentermine",
      "mazindol"
     ]
    },
    {
     "label": "Prodrug",
     "drugs": [
      "lisdexamfetamine",
      "serdexmethylphenidate"
     ]
    },
    {
     "label": "Can weaken hormonal contraception",
     "drugs": [
      "armodafinil",
      "modafinil",
      "pitolisant"
     ]
    },
    {
     "label": "Rated none or minimal for misuse",
     "drugs": [
      "atomoxetine",
      "clonidine-er",
      "guanfacine-er",
      "pitolisant",
      "viloxazine"
     ]
    },
    {
     "label": "Not sold in the US",
     "drugs": [
      "mazindol"
     ]
    }
   ],
   "familyRule": "**Methylphenidate and amphetamine drugs** carry the abuse box and raise pulse and pressure, cut appetite and can disturb sleep, mood and tics. **Nonstimulants** are not all the same: atomoxetine, viloxazine and centanafadine have suicidality boxes, and centanafadine an abuse box too; clonidine ER and guanfacine ER sedate, lower pressure and must be tapered. **Wake agents** each have their own trap: rash and contraception, blood pressure, QT, or CYP3A. **Anorectics** are short-course drugs with heart, lung and misuse limits; mazindol is also contraindicated in psychiatric disorders.",
   "receptors": [
    {
     "target": "Noradrenaline and dopamine reuptake (blocked)",
     "effect": "Stimulant action for attention and wake",
     "dim": null,
     "note": "Methylphenidate; dexmethylphenidate and serdexmethylphenidate are methylphenidate-type. The amphetamines block reuptake and also increase the release of both. Solriamfetol probably blocks reuptake, but its mechanism is not fully known.",
     "sources": [
      {
       "label": "Ritalin tablets (Sandoz/Novartis), DailyMed, revised 2/2025",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=d6fb2750-cdab-4749-ba0d-7534840a5892"
      },
      {
       "label": "FOCALIN XR label, DailyMed (revised 9/2025)",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=1a1da905-42a0-4748-9c39-67eca45deccc"
      },
      {
       "label": "Azstarys label (revised 9/2025), DailyMed",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=00b5e716-5564-4bbd-acaf-df2bc45a5663"
      },
      {
       "label": "Mixed amphetamine salts tablets (generic IR) label, DailyMed (revised 07/2026)",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=acd27181-a3f3-4c38-85d8-029a4a82e7c2"
      },
      {
       "label": "DEXEDRINE Spansule label, DailyMed (updated 9/2025)",
       "url": "https://dailymed.nlm.nih.gov/dailymed/lookup.cfm?setid=cc717b9b-22ea-4c60-a1d4-ee38a40bce78"
      },
      {
       "label": "VYVANSE prescribing information, FDA (revised 09/2025)",
       "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2025/021977s054%2C208510s011lbl.pdf"
      },
      {
       "label": "Methamphetamine hydrochloride tablets label (Hikma, revised 9/2024), FDALabel",
       "url": "https://nctr-crs.fda.gov/fdalabel/services/spl/set-ids/90c02ac6-e5e2-4c97-8c68-81e4e389a195/spl-doc"
      },
      {
       "label": "Sunosi label, DailyMed (revised 5/2026)",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=362f206b-73e7-4009-8c34-5a9df55679ab"
      }
     ]
    },
    {
     "target": "Noradrenaline reuptake (selective blocker)",
     "effect": "ADHD treatment that is not a CNS stimulant",
     "dim": null,
     "note": "Atomoxetine and viloxazine. Both have a suicidality box. Viloxazine is also a partial agonist at serotonin 5-HT2C receptors.",
     "sources": [
      {
       "label": "Strattera prescribing information (Lilly, FDA label PDF, revised 6/2026)",
       "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/021411s053lbl.pdf"
      },
      {
       "label": "QELBREE prescribing information, Supernus (revised 1/2025)",
       "url": "https://www.supernus.com/sites/default/files/Qelbree-Prescribing-Info.pdf"
      }
     ]
    },
    {
     "target": "Noradrenaline, dopamine and serotonin reuptake (blocked)",
     "effect": "Used for ADHD (centanafadine) or appetite suppression (mazindol); both warn of misuse or dependence",
     "dim": null,
     "note": "Centanafadine (for ADHD) and mazindol (appetite suppressant).",
     "sources": [
      {
       "label": "Simtriyo prescribing information, Otsuka (revised 10/2026)",
       "url": "https://otsuka-us.com/media/static/Simtriyo-PI.pdf"
      },
      {
       "label": "Sanorex 0.5 mg, Japanese product information (KEGG MEDICUS, revised August 2024)",
       "url": "https://www.kegg.jp/medicus-bin/japic_med?japic_code=00007131"
      }
     ]
    },
    {
     "target": "Alpha-2 adrenergic receptor (agonist)",
     "effect": "Sleepiness, low blood pressure and slow heart rate",
     "dim": null,
     "note": "Clonidine ER, and guanfacine ER at the alpha-2A subtype.",
     "sources": [
      {
       "label": "ONYDA XR label, DailyMed (revised 4/2025)",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=4a15c850-9da5-4bdc-a34d-7f740a6149b7"
      },
      {
       "label": "INTUNIV prescribing information, FDA (revised 11/2026)",
       "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/022037s021lbl.pdf"
      }
     ]
    },
    {
     "target": "Dopamine transporter (bound)",
     "effect": "Wakefulness without being an amphetamine",
     "dim": null,
     "note": "Modafinil binds it, but the exact mechanism is unknown. Armodafinil is the R-enantiomer of modafinil.",
     "sources": [
      {
       "label": "Provigil prescribing information, DailyMed (Cephalon/Teva, revised 12/2022)",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=e16c26ad-7bc2-d155-3a5d-da83ad6492c8"
      },
      {
       "label": "Nuvigil prescribing information, Teva (revised 12/2022)",
       "url": "https://nuvigilpp.tevapharm.com/globalassets/nuvigil-consumer/prescribinginformation.pdf"
      }
     ]
    },
    {
     "target": "Histamine H3 receptor (antagonist or inverse agonist)",
     "effect": "A stronger histamine wake signal",
     "dim": null,
     "note": "Pitolisant. Centrally acting H1 antihistamines may block its effect.",
     "sources": [
      {
       "label": "Wakix prescribing information, FDA (revised 2/2026)",
       "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/211150s006lbl.pdf"
      }
     ]
    },
    {
     "target": "Orexin OX2 receptor (agonist)",
     "effect": "Replaces a lost orexin wake signal",
     "dim": null,
     "note": "Oveporexton, for narcolepsy type 1.",
     "sources": [
      {
       "label": "Orzeyful prescribing information, Takeda (revised 11/2026)",
       "url": "https://content.takeda.com/?contenttype=PI&product=ORZ&language=ENG&country=USA&documentnumber=1"
      }
     ]
    },
    {
     "target": "Adenosine receptors (blocked)",
     "effect": "Alertness, with withdrawal after regular use",
     "dim": null,
     "note": "Caffeine, also a weak phosphodiesterase inhibitor.",
     "sources": [
      {
       "label": "Vivarin (caffeine) OTC label, DailyMed (updated 5/2026)",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=4537a56b-e875-4961-9fff-3f778746f126"
      }
     ]
    }
   ],
   "questions": [
    {
     "id": "st-q-01",
     "pool": "pre",
     "topic": "Boxed warnings: Stimulants and wake-promoting drugs",
     "kind": "fact",
     "stem": "The boxed warning on methylphenidate and amphetamine products is about which problem?",
     "options": [
      {
       "t": "Suicidal thoughts and behaviour"
      },
      {
       "t": "Abuse, misuse and addiction"
      },
      {
       "t": "Severe injury to the liver cells"
      },
      {
       "t": "Rebound rise in blood pressure"
      }
     ],
     "answer": 1,
     "why": "Misuse can cause overdose and death.",
     "whyNot": [
      "That is in the atomoxetine, viloxazine and centanafadine boxes.",
      "",
      "Liver injury is a serious warning for atomoxetine.",
      "That follows sudden stopping of clonidine ER or guanfacine ER."
     ],
     "from": [
      "methylphenidate",
      "dexmethylphenidate",
      "serdexmethylphenidate",
      "amphetamine",
      "dextroamphetamine",
      "lisdexamfetamine",
      "methamphetamine"
     ],
     "mk": "st-mk-01"
    },
    {
     "id": "st-q-02",
     "pool": "pre",
     "topic": "Contraindications: Stimulants and wake-promoting drugs",
     "kind": "fact",
     "stem": "Which of these is contraindicated with strong CYP3A inhibitors?",
     "options": [
      {
       "t": "Pitolisant",
       "drug": "pitolisant"
      },
      {
       "t": "Guanfacine ER",
       "drug": "guanfacine-er"
      },
      {
       "t": "Oveporexton",
       "drug": "oveporexton"
      },
      {
       "t": "Modafinil",
       "drug": "modafinil"
      }
     ],
     "answer": 2,
     "why": "Itraconazole raised oveporexton exposure 7.4-fold.",
     "whyNot": [
      "Its contraindications are severe liver impairment and hypersensitivity; it is cleared mainly by CYP2D6.",
      "With these the dose is halved.",
      "",
      "Strong CYP3A inducers or inhibitors may change its levels."
     ],
     "from": [
      "oveporexton",
      "pitolisant",
      "guanfacine-er",
      "modafinil"
     ],
     "mk": "st-mk-08"
    },
    {
     "id": "st-q-03",
     "pool": "pre",
     "topic": "Boxed warnings: Stimulants and wake-promoting drugs",
     "kind": "fact",
     "stem": "Which of these ADHD drugs has no boxed warning?",
     "options": [
      {
       "t": "Atomoxetine",
       "drug": "atomoxetine"
      },
      {
       "t": "Viloxazine ER",
       "drug": "viloxazine"
      },
      {
       "t": "Lisdexamfetamine",
       "drug": "lisdexamfetamine"
      },
      {
       "t": "Guanfacine ER",
       "drug": "guanfacine-er"
      }
     ],
     "answer": 3,
     "why": "It still needs pulse and blood pressure checks and a taper.",
     "whyNot": [
      "Boxed for suicidality in children and adolescents.",
      "Boxed for suicidal thoughts and behaviours.",
      "Boxed for abuse, misuse and addiction.",
      ""
     ],
     "from": [
      "guanfacine-er",
      "atomoxetine",
      "viloxazine",
      "lisdexamfetamine"
     ],
     "mk": "st-mk-07"
    },
    {
     "id": "st-q-04",
     "pool": "pre",
     "topic": "Contraception: Stimulants and wake-promoting drugs",
     "kind": "case",
     "stem": "A woman on a hormonal pill starts modafinil. After stopping it, how long do the UK regulator and the US label say contraception must continue?",
     "options": [
      {
       "t": "UK 2 months, US 1 month"
      },
      {
       "t": "UK 1 month, US 2 months"
      },
      {
       "t": "Both say 21 days"
      },
      {
       "t": "Neither asks for any cover"
      }
     ],
     "answer": 0,
     "why": "The combined pill, patch, ring, progestogen-only pill and implant are not reliable with it.",
     "whyNot": [
      "",
      "This swaps the two figures.",
      "21 days is the figure for pitolisant.",
      "Induction of CYP3A4/5 may make the pill fail, and the drug may harm the fetus."
     ],
     "from": [
      "modafinil",
      "pitolisant"
     ],
     "mk": "st-mk-08"
    },
    {
     "id": "st-q-05",
     "pool": "pre",
     "topic": "Monitoring: Stimulants and wake-promoting drugs",
     "kind": "fact",
     "stem": "What is followed over time in a child on a stimulant?",
     "options": [
      {
       "t": "Serum drug levels"
      },
      {
       "t": "Height and weight"
      },
      {
       "t": "Liver enzyme tests"
      },
      {
       "t": "QT and potassium"
      }
     ],
     "answer": 1,
     "why": "Long-term growth suppression is listed.",
     "whyNot": [
      "Levels are followed for clozapine or lithium after a big change in caffeine intake.",
      "",
      "Atomoxetine calls for these only if symptoms of injury appear.",
      "These are checks for pitolisant."
     ],
     "from": [
      "methylphenidate",
      "lisdexamfetamine",
      "atomoxetine",
      "pitolisant",
      "caffeine"
     ],
     "mk": "st-mk-03"
    },
    {
     "id": "st-q-06",
     "pool": "post",
     "topic": "Boxed warnings: Stimulants and wake-promoting drugs",
     "kind": "fact",
     "stem": "What does the stimulant box say happens with snorting or injection?",
     "options": [
      {
       "t": "The drug effect wears off"
      },
      {
       "t": "Liver injury becomes likely"
      },
      {
       "t": "Overdose and death risk rises"
      },
      {
       "t": "Only the patch is affected"
      }
     ],
     "answer": 2,
     "why": "Risk also rises with higher doses.",
     "whyNot": [
      "The box speaks of higher risk, not loss of effect.",
      "Liver injury is an atomoxetine warning.",
      "",
      "The box covers the oral products too."
     ],
     "from": [
      "methylphenidate",
      "dexmethylphenidate",
      "serdexmethylphenidate",
      "amphetamine",
      "dextroamphetamine",
      "lisdexamfetamine",
      "methamphetamine"
     ],
     "mk": "st-mk-01"
    },
    {
     "id": "st-q-07",
     "pool": "post",
     "topic": "Before starting: Stimulants and wake-promoting drugs",
     "kind": "fact",
     "stem": "Which item do several stimulant entries ask about before the first dose?",
     "options": [
      {
       "t": "Rashes from past medicines"
      },
      {
       "t": "Urinary symptoms at present"
      },
      {
       "t": "Low potassium or magnesium"
      },
      {
       "t": "Sudden death in the family"
      }
     ],
     "answer": 3,
     "why": "Family history of sudden death or ventricular arrhythmia, cardiac history and an exam.",
     "whyNot": [
      "Rash is the stop sign for modafinil and armodafinil.",
      "These are screened before oveporexton.",
      "These are checked before pitolisant.",
      ""
     ],
     "from": [
      "dexmethylphenidate",
      "lisdexamfetamine",
      "amphetamine"
     ],
     "mk": "st-mk-02"
    },
    {
     "id": "st-q-08",
     "pool": "post",
     "topic": "Growth: Stimulants and wake-promoting drugs",
     "kind": "fact",
     "stem": "Methylphenidate 7 days a week from ages 7 to 10: over 3 years, about how much less did children grow and gain than with no medication?",
     "options": [
      {
       "t": "2 cm and 2.7 kg"
      },
      {
       "t": "0.2 cm and 0.3 kg"
      },
      {
       "t": "8 cm and 9.5 kg"
      },
      {
       "t": "No difference at all"
      }
     ],
     "answer": 0,
     "why": "No rebound was seen. Monitor height and weight.",
     "whyNot": [
      "",
      "This is far smaller than the entry figure.",
      "This is far larger than the entry figure.",
      "The entry reports growth suppression."
     ],
     "from": [
      "methylphenidate"
     ],
     "mk": "st-mk-03"
    },
    {
     "id": "st-q-09",
     "pool": "post",
     "topic": "MAOIs: Stimulants and wake-promoting drugs",
     "kind": "case",
     "stem": "A man stopped an MAOI 5 days ago. What do the stimulant entries say about starting one now?",
     "options": [
      {
       "t": "Start at half the dose"
      },
      {
       "t": "It is contraindicated"
      },
      {
       "t": "No wait is needed now"
      },
      {
       "t": "Start with BP checks"
      }
     ],
     "answer": 1,
     "why": "They are contraindicated within 14 days of an MAOI.",
     "whyNot": [
      "A lower start is advised with serotonergic drugs on amphetamines, not with an MAOI.",
      "",
      "The bar lasts for 14 days after the MAOI.",
      "BP monitoring is the advice with antihypertensives."
     ],
     "from": [
      "methylphenidate",
      "dexmethylphenidate",
      "serdexmethylphenidate",
      "amphetamine",
      "dextroamphetamine",
      "lisdexamfetamine",
      "methamphetamine"
     ],
     "mk": "st-mk-04"
    },
    {
     "id": "st-q-10",
     "pool": "post",
     "topic": "Prodrugs: Stimulants and wake-promoting drugs",
     "kind": "fact",
     "stem": "Which of these is a prodrug that becomes dextroamphetamine?",
     "options": [
      {
       "t": "Methamphetamine",
       "drug": "methamphetamine"
      },
      {
       "t": "Dextroamphetamine",
       "drug": "dextroamphetamine"
      },
      {
       "t": "Lisdexamfetamine",
       "drug": "lisdexamfetamine"
      },
      {
       "t": "Dexmethylphenidate",
       "drug": "dexmethylphenidate"
      }
     ],
     "answer": 2,
     "why": "It is converted mainly in red blood cells.",
     "whyNot": [
      "An amphetamine-family stimulant, not listed as a prodrug.",
      "This is the active drug itself.",
      "",
      "This is the d-isomer of methylphenidate."
     ],
     "from": [
      "lisdexamfetamine",
      "methamphetamine",
      "dextroamphetamine",
      "dexmethylphenidate"
     ],
     "mk": "st-mk-05"
    },
    {
     "id": "st-q-11",
     "pool": "post",
     "topic": "Liver: Stimulants and wake-promoting drugs",
     "kind": "case",
     "stem": "A woman on atomoxetine develops jaundice. What does the entry say?",
     "options": [
      {
       "t": "Halve the daily dose now"
      },
      {
       "t": "Repeat tests in 4 weeks"
      },
      {
       "t": "Split it into two doses"
      },
      {
       "t": "Stop and do not restart"
      }
     ],
     "answer": 3,
     "why": "Jaundice or laboratory evidence of liver injury ends atomoxetine for good.",
     "whyNot": [
      "Half doses are for Child-Pugh B hepatic impairment.",
      "4 weeks is the wait between dose steps for poor metabolisers.",
      "Splitting is a dosing option, not a response to liver injury.",
      ""
     ],
     "from": [
      "atomoxetine"
     ],
     "mk": "st-mk-06"
    },
    {
     "id": "st-q-12",
     "pool": "post",
     "topic": "Stopping: Stimulants and wake-promoting drugs",
     "kind": "case",
     "stem": "A girl is coming off clonidine ER. What does the entry say?",
     "options": [
      {
       "t": "Taper it in small steps"
      },
      {
       "t": "Stop it all at one time"
      },
      {
       "t": "Skip it on alternate days"
      },
      {
       "t": "Stop after one half dose"
      }
     ],
     "answer": 0,
     "why": "No more than 0.1 mg every 3 to 7 days, to avoid rebound hypertension.",
     "whyNot": [
      "",
      "Atomoxetine needs no taper; clonidine ER does.",
      "The advice is a weekly-scale step down, not skipped days.",
      "One half dose is too short a taper."
     ],
     "from": [
      "clonidine-er",
      "atomoxetine"
     ],
     "mk": "st-mk-07"
    },
    {
     "id": "st-q-13",
     "pool": "post",
     "topic": "Rash: Stimulants and wake-promoting drugs",
     "kind": "case",
     "stem": "A man on modafinil notices a new rash in week 3. What does the entry say?",
     "options": [
      {
       "t": "Halve the daily dose"
      },
      {
       "t": "Stop at the first sign"
      },
      {
       "t": "Add an antihistamine"
      },
      {
       "t": "Wait until week 5"
      }
     ],
     "answer": 1,
     "why": "Serious rash including Stevens-Johnson syndrome is the concern.",
     "whyNot": [
      "Halving is for severe hepatic impairment.",
      "",
      "Antihistamines come up with pitolisant, where centrally acting H1 ones are avoided.",
      "Serious rash mostly starts in weeks 1 to 5; waiting is not advised."
     ],
     "from": [
      "modafinil"
     ],
     "mk": "st-mk-08"
    },
    {
     "id": "st-q-14",
     "pool": "post",
     "topic": "Tolerance: Stimulants and wake-promoting drugs",
     "kind": "case",
     "stem": "The appetite effect of phentermine has faded after some weeks. What does the entry say?",
     "options": [
      {
       "t": "Raise it to the next dose"
      },
      {
       "t": "Add fluoxetine to the drug"
      },
      {
       "t": "Stop it; do not raise it"
      },
      {
       "t": "Change to two doses a day"
      }
     ],
     "answer": 2,
     "why": "Tolerance develops within a few weeks.",
     "whyNot": [
      "The dose is not to be raised for tolerance.",
      "The label advises against SSRIs with it.",
      "",
      "Changing the schedule is not the advice for tolerance."
     ],
     "from": [
      "phentermine"
     ],
     "mk": "st-mk-09"
    },
    {
     "id": "st-q-15",
     "pool": "post",
     "topic": "Caffeine: Stimulants and wake-promoting drugs",
     "kind": "case",
     "stem": "A man on clozapine suddenly stops heavy coffee drinking. What may happen to clozapine levels?",
     "options": [
      {
       "t": "They may rise"
      },
      {
       "t": "They stay put"
      },
      {
       "t": "They double"
      },
      {
       "t": "They may fall"
      }
     ],
     "answer": 3,
     "why": "Check clozapine levels after any big change in intake.",
     "whyNot": [
      "Caffeine raises clozapine levels, so removing it lowers them.",
      "In 7 patients, stopping caffeine lowered levels by 47%.",
      "Doubling is what centanafadine did to caffeine exposure.",
      ""
     ],
     "from": [
      "caffeine",
      "centanafadine"
     ],
     "mk": "st-mk-10"
    },
    {
     "id": "st-q-16",
     "pool": "retest",
     "topic": "Misuse: Stimulants and wake-promoting drugs",
     "kind": "fact",
     "stem": "Which of these four is rated lowest for misuse potential?",
     "options": [
      {
       "t": "Viloxazine ER",
       "drug": "viloxazine"
      },
      {
       "t": "Methylphenidate",
       "drug": "methylphenidate"
      },
      {
       "t": "Lisdexamfetamine",
       "drug": "lisdexamfetamine"
      },
      {
       "t": "Centanafadine",
       "drug": "centanafadine"
      }
     ],
     "answer": 0,
     "why": "Viloxazine is rated none or minimal for misuse potential.",
     "whyNot": [
      "",
      "Rated high.",
      "Rated high.",
      "Rated moderate."
     ],
     "from": [
      "viloxazine",
      "methylphenidate",
      "lisdexamfetamine",
      "centanafadine"
     ],
     "mk": "st-mk-06",
     "cmp": "abuse"
    },
    {
     "id": "st-q-17",
     "pool": "retest",
     "topic": "Heart rate: Stimulants and wake-promoting drugs",
     "kind": "fact",
     "stem": "About what average heart rate rise do the methylphenidate and lisdexamfetamine entries give?",
     "options": [
      {
       "t": "About 2 to 4 bpm"
      },
      {
       "t": "About 3 to 6 bpm"
      },
      {
       "t": "About 15 to 30 bpm"
      },
      {
       "t": "No change at all"
      }
     ],
     "answer": 1,
     "why": "Some people rise much more.",
     "whyNot": [
      "2 to 4 is the blood pressure rise in mm Hg.",
      "",
      "Far above the average. A rise over 15 bpm was the day-1 threshold counted for oveporexton.",
      "A rise is listed."
     ],
     "from": [
      "methylphenidate",
      "lisdexamfetamine",
      "oveporexton"
     ],
     "mk": "st-mk-02"
    },
    {
     "id": "st-q-18",
     "pool": "retest",
     "topic": "Serotonin: Stimulants and wake-promoting drugs",
     "kind": "fact",
     "stem": "Which of these lists serotonin syndrome with CYP2D6 inhibitors?",
     "options": [
      {
       "t": "Dexmethylphenidate",
       "drug": "dexmethylphenidate"
      },
      {
       "t": "Clonidine ER",
       "drug": "clonidine-er"
      },
      {
       "t": "Lisdexamfetamine",
       "drug": "lisdexamfetamine"
      },
      {
       "t": "Modafinil",
       "drug": "modafinil"
      }
     ],
     "answer": 2,
     "why": "The amphetamine entries advise a lower start and monitoring.",
     "whyNot": [
      "Its list includes antihypertensives, anaesthetics and risperidone.",
      "Its list is about sedation, conduction and blood pressure.",
      "",
      "Its list is about CYP3A induction and CYP2C19."
     ],
     "from": [
      "lisdexamfetamine",
      "dexmethylphenidate",
      "clonidine-er",
      "modafinil"
     ],
     "mk": "st-mk-04"
    },
    {
     "id": "st-q-19",
     "pool": "retest",
     "topic": "CYP1A2: Stimulants and wake-promoting drugs",
     "kind": "fact",
     "stem": "Which of these is contraindicated with sensitive CYP1A2 substrates?",
     "options": [
      {
       "t": "Atomoxetine",
       "drug": "atomoxetine"
      },
      {
       "t": "Centanafadine",
       "drug": "centanafadine"
      },
      {
       "t": "Guanfacine ER",
       "drug": "guanfacine-er"
      },
      {
       "t": "Viloxazine ER",
       "drug": "viloxazine"
      }
     ],
     "answer": 3,
     "why": "Viloxazine is a strong CYP1A2 inhibitor.",
     "whyNot": [
      "It is itself cleared by CYP2D6.",
      "A moderate CYP1A2 inhibitor: monitor and consider lower doses.",
      "Its dose changes are for CYP3A4 drugs.",
      ""
     ],
     "from": [
      "viloxazine",
      "atomoxetine",
      "centanafadine",
      "guanfacine-er"
     ],
     "mk": "st-mk-06"
    },
    {
     "id": "st-q-20",
     "pool": "retest",
     "topic": "Contraception: Stimulants and wake-promoting drugs",
     "kind": "fact",
     "stem": "For which of these is 21 days the minimum time to keep non-hormonal contraception after stopping?",
     "options": [
      {
       "t": "Pitolisant",
       "drug": "pitolisant"
      },
      {
       "t": "Modafinil",
       "drug": "modafinil"
      },
      {
       "t": "Solriamfetol",
       "drug": "solriamfetol"
      },
      {
       "t": "Oveporexton",
       "drug": "oveporexton"
      }
     ],
     "answer": 0,
     "why": "Pitolisant is a weak CYP3A4 inducer.",
     "whyNot": [
      "",
      "Its figure is 2 months (UK; US label 1 month).",
      "Its entry lists no contraception interaction.",
      "Its entry lists no contraception interaction."
     ],
     "from": [
      "pitolisant",
      "modafinil",
      "solriamfetol",
      "oveporexton"
     ],
     "mk": "st-mk-08"
    },
    {
     "id": "st-q-21",
     "pool": "retest",
     "topic": "Anorectics: Stimulants and wake-promoting drugs",
     "kind": "fact",
     "stem": "Which of these is contraindicated in psychiatric disorders generally?",
     "options": [
      {
       "t": "Phentermine",
       "drug": "phentermine"
      },
      {
       "t": "Mazindol",
       "drug": "mazindol"
      },
      {
       "t": "Solriamfetol",
       "drug": "solriamfetol"
      },
      {
       "t": "Atomoxetine",
       "drug": "atomoxetine"
      }
     ],
     "answer": 1,
     "why": "The mazindol entry names depression, schizophrenia and anxiety among them.",
     "whyNot": [
      "Contraindicated in agitated states and past drug abuse.",
      "",
      "Care is advised with psychosis or bipolar disorder.",
      "Screen for bipolar disorder before starting."
     ],
     "from": [
      "mazindol",
      "phentermine",
      "solriamfetol",
      "atomoxetine"
     ],
     "mk": "st-mk-09"
    },
    {
     "id": "st-q-22",
     "pool": "retest",
     "topic": "Stopping: Stimulants and wake-promoting drugs",
     "kind": "fact",
     "stem": "What can sudden stopping of guanfacine ER cause?",
     "options": [
      {
       "t": "Serotonin syndrome"
      },
      {
       "t": "Severe liver injury"
      },
      {
       "t": "Rebound hypertension"
      },
      {
       "t": "Long QT interval"
      }
     ],
     "answer": 2,
     "why": "It can include hypertensive encephalopathy, so taper.",
     "whyNot": [
      "That is listed for drugs such as amphetamines and centanafadine.",
      "That is an atomoxetine warning.",
      "",
      "That is the pitolisant caution."
     ],
     "from": [
      "guanfacine-er"
     ],
     "mk": "st-mk-07"
    },
    {
     "id": "st-q-23",
     "pool": "retest",
     "topic": "Pregnancy: Stimulants and wake-promoting drugs",
     "kind": "fact",
     "stem": "What daily caffeine limit does EFSA advise in pregnancy?",
     "options": [
      {
       "t": "400 mg a day"
      },
      {
       "t": "100 mg a day"
      },
      {
       "t": "600 mg a day"
      },
      {
       "t": "200 mg a day"
      }
     ],
     "answer": 3,
     "why": "Count all sources.",
     "whyNot": [
      "That is the figure for healthy adults, from all sources.",
      "100 mg is a dose that may disturb sleep if taken near bedtime.",
      "This is above both advised figures.",
      ""
     ],
     "from": [
      "caffeine"
     ],
     "mk": "st-mk-10"
    }
   ],
   "monitoring": {
    "status": "reviewed",
    "reviewed": "2026-12-27",
    "tracks": [
     {
      "id": "stim",
      "label": "Stimulants",
      "title": "Methylphenidate and amphetamine drugs",
      "steps": [
       {
        "when": "Before starting",
        "what": "**Misuse risk**; cardiac history, family history of sudden death or ventricular arrhythmia, exam; **tics** and Tourette syndrome; MAOI use in the last 14 days"
       },
       {
        "when": "During treatment",
        "what": "**Blood pressure and pulse**; new psychosis, mania or aggression; tics"
       },
       {
        "when": "Throughout",
        "what": "**Misuse and diversion**; safe storage and disposal"
       },
       {
        "when": "Fingers and toes",
        "what": "Colour change or ulcers (**vasculopathy**, including Raynaud)"
       },
       {
        "when": "Eyes, if at risk",
        "what": "**Eye pressure** and angle-closure glaucoma"
       },
       {
        "when": "Patches",
        "what": "**Skin** at the application site"
       },
       {
        "when": "Any time",
        "what": "**Priapism** (listed for methylphenidate, dexmethylphenidate and serdexmethylphenidate; atomoxetine lists it too). The amphetamine entries list **frequent or prolonged erections**: a prolonged or painful one needs immediate medical attention"
       },
       {
        "when": "If a seizure happens",
        "what": "**Seizures** are listed for amphetamine, dextroamphetamine, methamphetamine and the Daytrana patch; the methamphetamine entry says to stop the drug"
       }
      ],
      "from": [
       "methylphenidate",
       "dexmethylphenidate",
       "serdexmethylphenidate",
       "amphetamine",
       "dextroamphetamine",
       "lisdexamfetamine",
       "methamphetamine",
       "atomoxetine"
      ]
     },
     {
      "id": "growth",
      "label": "Growth",
      "title": "Children: growth and appetite",
      "steps": [
       {
        "when": "During treatment",
        "what": "**Height and weight** (centanafadine: BMI too)"
       },
       {
        "when": "Growth lags",
        "what": "Consider or make a **break** in treatment"
       },
       {
        "when": "Under 6",
        "what": "Extended-release stimulants are **not recommended**: higher exposure and weight loss"
       },
       {
        "when": "Over 3 years (methylphenidate 7 days a week from ages 7 to 10)",
        "what": "About **2 cm and 2.7 kg** less than with no medication; no rebound seen"
       }
      ],
      "from": [
       "methylphenidate",
       "dexmethylphenidate",
       "serdexmethylphenidate",
       "amphetamine",
       "dextroamphetamine",
       "lisdexamfetamine",
       "methamphetamine",
       "atomoxetine",
       "centanafadine"
      ]
     },
     {
      "id": "atx",
      "label": "Atomoxetine",
      "title": "Atomoxetine: mood, liver and heart",
      "steps": [
       {
        "when": "Before starting",
        "what": "Screen for **bipolar disorder**; no MAOI in the last 14 days; narrow-angle glaucoma, pheochromocytoma and severe cardiac or vascular disorders are contraindications"
       },
       {
        "when": "Early and at dose changes",
        "what": "**Suicidal thoughts**, mood and behaviour, with daily observation by a caregiver for children and adolescents"
       },
       {
        "when": "Baseline, after increases, then periodically",
        "what": "**Blood pressure and heart rate**"
       },
       {
        "when": "Symptoms of liver injury",
        "what": "**Liver tests**; stop and do not restart after jaundice or laboratory evidence of injury"
       },
       {
        "when": "Throughout",
        "what": "Height and weight in children; urinary symptoms and priapism; new psychosis, mania or aggression"
       }
      ],
      "from": [
       "atomoxetine"
      ]
     },
     {
      "id": "newer",
      "label": "Viloxazine, centanafadine",
      "title": "Viloxazine and centanafadine",
      "steps": [
       {
        "when": "Before starting",
        "what": "**Bipolar or mania risk**; no MAOI in the last 14 days; with viloxazine no sensitive or narrow-therapeutic-index CYP1A2 substrate; with centanafadine also misuse risk, heart disease, pheochromocytoma, pulse, blood pressure and family history of tics"
       },
       {
        "when": "First months and dose changes",
        "what": "**Suicidal thoughts**; with viloxazine insomnia, irritability and agitation may be early signs"
       },
       {
        "when": "Before, after increases, then periodically",
        "what": "**Pulse and blood pressure**; weight with viloxazine"
       },
       {
        "when": "Viloxazine sleepiness",
        "what": "No driving or hazardous tasks until effects are known"
       },
       {
        "when": "Centanafadine",
        "what": "Misuse, psychosis, tics, growth, fingers and toes; rash and allergy"
       }
      ],
      "from": [
       "viloxazine",
       "centanafadine"
      ]
     },
     {
      "id": "a2",
      "label": "Alpha-2 agonists",
      "title": "Clonidine ER and guanfacine ER",
      "steps": [
       {
        "when": "Before starting",
        "what": "**Heart rate and blood pressure**; conduction disease, syncope"
       },
       {
        "when": "After each increase and periodically",
        "what": "**Heart rate and blood pressure**"
       },
       {
        "when": "Throughout",
        "what": "**Sleepiness**; care with driving and machinery"
       },
       {
        "when": "Adherence",
        "what": "Avoid **abrupt stopping** and missed runs of doses"
       },
       {
        "when": "Tapering and after",
        "what": "**Blood pressure and pulse** (guanfacine)"
       }
      ],
      "from": [
       "clonidine-er",
       "guanfacine-er"
      ]
     },
     {
      "id": "wake",
      "label": "Wake agents",
      "title": "Wake agents: what to watch",
      "head": [
       "Drug",
       "What to follow"
      ],
      "steps": [
       {
        "when": "Modafinil, armodafinil",
        "what": "**Rash**; mood, psychosis, mania and suicidal thoughts; blood pressure; sleepiness and driving; **pregnancy test before starting** and contraception at each prescription; INR with warfarin; ciclosporin levels"
       },
       {
        "when": "Solriamfetol",
        "what": "**Blood pressure and heart rate** before and during; anxiety, sleep, irritability, psychosis or mania; kidney function; misuse"
       },
       {
        "when": "Pitolisant",
        "what": "**QT history**, potassium and magnesium; mood and suicidal thoughts; contraception"
       },
       {
        "when": "Oveporexton",
        "what": "**Insomnia**, urinary symptoms, muscle pain or dark urine, blood pressure and pulse, CYP3A drugs, misuse"
       },
       {
        "when": "Caffeine",
        "what": "**Daily intake** from all sources; clozapine or lithium levels after a big change"
       }
      ],
      "from": [
       "armodafinil",
       "caffeine",
       "modafinil",
       "oveporexton",
       "pitolisant",
       "solriamfetol"
      ]
     },
     {
      "id": "ano",
      "label": "Anorectics",
      "title": "Phentermine and mazindol",
      "steps": [
       {
        "when": "Before starting",
        "what": "**Cardiac history**, blood pressure and pulse, psychiatric and substance use history, pregnancy status"
       },
       {
        "when": "New breathlessness, chest pain, fainting or leg swelling",
        "what": "**Stop** and investigate (pulmonary hypertension, valve disease)"
       },
       {
        "when": "Mazindol, first 3 months",
        "what": "Blood pressure and pulse at least every **2 weeks** (former Canadian label)"
       },
       {
        "when": "Mazindol at 1 month",
        "what": "**Stop if there is no effect**"
       },
       {
        "when": "Throughout",
        "what": "Mood, sleep, **misuse**; glucose in diabetes; kidney function with phentermine"
       }
      ],
      "from": [
       "mazindol",
       "phentermine"
      ]
     },
     {
      "id": "stop",
      "label": "Stopping",
      "title": "Stopping and breaks",
      "head": [
       "Drug",
       "What the entry says"
      ],
      "steps": [
       {
        "when": "Clonidine ER",
        "what": "Taper by **no more than 0.1 mg** every 3 to 7 days"
       },
       {
        "when": "Guanfacine ER",
        "what": "Taper by **no more than 1 mg** every 3 to 7 days"
       },
       {
        "when": "Atomoxetine",
        "what": "**No taper** needed"
       },
       {
        "when": "Methylphenidate",
        "what": "No taper schedule is given, but stopping suddenly after long use can cause **withdrawal** (low mood, fatigue, sleep changes)"
       },
       {
        "when": "Methamphetamine",
        "what": "Interrupt now and then to see whether **symptoms return** (Desoxyn label)"
       },
       {
        "when": "Caffeine",
        "what": "Cut down **gradually**"
       },
       {
        "when": "Phentermine",
        "what": "Extreme fatigue and depression can follow **abrupt stopping** of prolonged high doses"
       }
      ],
      "from": [
       "clonidine-er",
       "guanfacine-er",
       "atomoxetine",
       "methylphenidate",
       "methamphetamine",
       "caffeine",
       "phentermine"
      ]
     }
    ],
    "questions": [
     {
      "id": "st-mon-1",
      "pool": "part",
      "topic": "Monitoring: Stimulants and wake-promoting drugs",
      "kind": "fact",
      "stem": "When does the atomoxetine entry call for liver tests?",
      "options": [
       {
        "t": "Every month without fail"
       },
       {
        "t": "Only if symptoms appear"
       },
       {
        "t": "Before every dose step"
       },
       {
        "t": "Once a year for all"
       }
      ],
      "answer": 1,
      "why": "Liver tests are needed only if symptoms of liver injury appear.",
      "whyNot": [
       "",
       "",
       "",
       ""
      ],
      "from": [
       "atomoxetine"
      ]
     },
     {
      "id": "st-mon-2",
      "pool": "part",
      "topic": "Monitoring: Stimulants and wake-promoting drugs",
      "kind": "fact",
      "stem": "What is the largest taper step for guanfacine ER, every 3 to 7 days?",
      "options": [
       {
        "t": "0.1 mg"
       },
       {
        "t": "2 mg"
       },
       {
        "t": "1 mg"
       },
       {
        "t": "4 mg"
       }
      ],
      "answer": 2,
      "why": "No more than 1 mg every 3 to 7 days; 0.1 mg is the clonidine step.",
      "whyNot": [
       "",
       "",
       "",
       ""
      ],
      "from": [
       "guanfacine-er",
       "clonidine-er"
      ]
     },
     {
      "id": "st-mon-3",
      "pool": "part",
      "topic": "Monitoring: Stimulants and wake-promoting drugs",
      "kind": "case",
      "stem": "Insomnia on oveporexton lasts more than 7 days and impairs daytime life. What does the entry say?",
      "options": [
       {
        "t": "Add a sleeping tablet"
       },
       {
        "t": "Wait for three months"
       },
       {
        "t": "Raise the morning dose"
       },
       {
        "t": "Lower the dose or stop"
       }
      ],
      "answer": 3,
      "why": "The entry says to lower the dose or stop.",
      "whyNot": [
       "",
       "",
       "",
       ""
      ],
      "from": [
       "oveporexton"
      ]
     },
     {
      "id": "st-mon-4",
      "pool": "part",
      "topic": "Monitoring: Stimulants and wake-promoting drugs",
      "kind": "fact",
      "stem": "What is reviewed before starting pitolisant?",
      "options": [
       {
        "t": "QT history and electrolytes"
       },
       {
        "t": "Creatine kinase and lipids"
       },
       {
        "t": "Height, weight and BMI"
       },
       {
        "t": "Eye pressure and skin"
       }
      ],
      "answer": 0,
      "why": "QT history, potassium and magnesium.",
      "whyNot": [
       "",
       "",
       "",
       ""
      ],
      "from": [
       "pitolisant"
      ]
     },
     {
      "id": "st-mon-5",
      "pool": "part",
      "topic": "Monitoring: Stimulants and wake-promoting drugs",
      "kind": "case",
      "stem": "A man on phentermine has new breathlessness. What does the entry say?",
      "options": [
       {
        "t": "Lower the dose a little"
       },
       {
        "t": "Stop and investigate"
       },
       {
        "t": "Review in three months"
       },
       {
        "t": "Take it after meals"
       }
      ],
      "answer": 1,
      "why": "Primary pulmonary hypertension and valve disease are the concerns.",
      "whyNot": [
       "",
       "",
       "",
       ""
      ],
      "from": [
       "phentermine"
      ]
     },
     {
      "id": "st-mon-6",
      "pool": "part",
      "topic": "Monitoring: Stimulants and wake-promoting drugs",
      "kind": "fact",
      "stem": "For mazindol, how often did the former Canadian label ask for blood pressure in the first 3 months?",
      "options": [
       {
        "t": "At least every 6 weeks"
       },
       {
        "t": "Only at the 3 month visit"
       },
       {
        "t": "At least every 2 weeks"
       },
       {
        "t": "Only if headache starts"
       }
      ],
      "answer": 2,
      "why": "Before starting, then at least every 2 weeks for the first 3 months.",
      "whyNot": [
       "",
       "",
       "",
       ""
      ],
      "from": [
       "mazindol"
      ]
     }
    ]
   },
   "interactions": {
    "status": "reviewed",
    "reviewed": "2026-12-27",
    "lead": "The pairs worth knowing by heart. Each drug page lists more.",
    "pairs": [
     {
      "a": "Methylphenidate or amphetamine drugs",
      "b": "MAOIs",
      "text": "**Contraindicated**, also within 14 days of one.",
      "dir": "no",
      "from": [
       "methylphenidate",
       "dexmethylphenidate",
       "serdexmethylphenidate",
       "amphetamine",
       "dextroamphetamine",
       "lisdexamfetamine",
       "methamphetamine"
      ]
     },
     {
      "a": "Atomoxetine, viloxazine or centanafadine",
      "b": "MAOIs",
      "text": "**Contraindicated**, with a 14-day gap.",
      "dir": "no",
      "from": [
       "atomoxetine",
       "viloxazine",
       "centanafadine"
      ]
     },
     {
      "a": "Solriamfetol, phentermine or mazindol",
      "b": "MAOIs",
      "text": "**Contraindicated**, also within 14 days (2 weeks) of stopping one.",
      "dir": "no",
      "from": [
       "solriamfetol",
       "phentermine",
       "mazindol"
      ]
     },
     {
      "a": "Amphetamine drugs",
      "b": "serotonergic drugs or CYP2D6 inhibitors",
      "text": "**Serotonin syndrome** risk: start lower and monitor.",
      "dir": "risk",
      "from": [
       "amphetamine",
       "dextroamphetamine",
       "lisdexamfetamine",
       "methamphetamine"
      ]
     },
     {
      "a": "Amphetamine drugs",
      "b": "urine alkalinisers such as sodium bicarbonate",
      "text": "Levels **rise**: avoid. Acidifiers such as ascorbic acid lower them.",
      "dir": "up",
      "from": [
       "amphetamine",
       "dextroamphetamine",
       "lisdexamfetamine",
       "methamphetamine"
      ]
     },
     {
      "a": "Methylphenidate drugs",
      "b": "halogenated anaesthetics",
      "text": "**Do not take** on the day of surgery.",
      "dir": "no",
      "from": [
       "methylphenidate",
       "dexmethylphenidate",
       "serdexmethylphenidate"
      ]
     },
     {
      "a": "Methylphenidate drugs",
      "b": "risperidone",
      "text": "Watch for **extrapyramidal symptoms**.",
      "dir": "risk",
      "from": [
       "methylphenidate",
       "dexmethylphenidate",
       "serdexmethylphenidate"
      ]
     },
     {
      "a": "Atomoxetine",
      "b": "paroxetine or fluoxetine",
      "text": "Exposure **rises** about 6.5-fold with paroxetine and 6 to 8-fold with fluoxetine in extensive metabolisers.",
      "dir": "up",
      "from": [
       "atomoxetine"
      ]
     },
     {
      "a": "Viloxazine",
      "b": "sensitive or narrow-therapeutic-index CYP1A2 substrates",
      "text": "**Contraindicated**. The patient guide flags alosetron, duloxetine, ramelteon, tasimelteon, tizanidine and theophylline.",
      "dir": "no",
      "from": [
       "viloxazine"
      ]
     },
     {
      "a": "Viloxazine",
      "b": "moderately sensitive CYP1A2 substrates",
      "text": "**Not recommended**; if used, a lower dose of the other drug may be needed.",
      "dir": "no",
      "from": [
       "viloxazine"
      ]
     },
     {
      "a": "Centanafadine",
      "b": "clozapine, olanzapine or theophylline",
      "text": "Their levels can **rise**: monitor and consider lowering their dose.",
      "dir": "up",
      "from": [
       "centanafadine"
      ]
     },
     {
      "a": "Centanafadine",
      "b": "alcohol",
      "text": "**None with the dose or for at least 2 hours after**: the drug can be released too fast.",
      "dir": "no",
      "from": [
       "centanafadine"
      ]
     },
     {
      "a": "Guanfacine ER",
      "b": "CYP3A4 inhibitors or inducers",
      "text": "Strong or moderate inhibitor: **half dose**. Strong or moderate inducer: consider up to double.",
      "dir": "risk",
      "from": [
       "guanfacine-er"
      ]
     },
     {
      "a": "Clonidine ER or guanfacine ER",
      "b": "alcohol and other CNS depressants",
      "text": "**Sedation adds up**. The clonidine entry says to avoid them.",
      "dir": "risk",
      "from": [
       "clonidine-er",
       "guanfacine-er"
      ]
     },
     {
      "a": "Modafinil or armodafinil",
      "b": "hormonal contraceptives",
      "text": "The contraceptive **may fail**: pregnancy test first; other cover during treatment and until 2 months after (UK; US label 1 month).",
      "dir": "down",
      "from": [
       "modafinil",
       "armodafinil"
      ]
     },
     {
      "a": "Pitolisant",
      "b": "hormonal contraceptives",
      "text": "The contraceptive **may fail**: non-hormonal method during treatment and at least 21 days after.",
      "dir": "down",
      "from": [
       "pitolisant"
      ]
     },
     {
      "a": "Pitolisant",
      "b": "QT-prolonging drugs",
      "text": "**Avoid**.",
      "dir": "no",
      "from": [
       "pitolisant"
      ]
     },
     {
      "a": "Oveporexton",
      "b": "strong CYP3A inhibitors such as itraconazole",
      "text": "**Contraindicated**. With a moderate inhibitor, reduce to 1 mg a day.",
      "dir": "no",
      "from": [
       "oveporexton"
      ]
     },
     {
      "a": "Oveporexton",
      "b": "strong or moderate CYP3A inducers such as carbamazepine",
      "text": "Exposure **falls**: avoid.",
      "dir": "down",
      "from": [
       "oveporexton"
      ]
     },
     {
      "a": "Caffeine",
      "b": "fluvoxamine",
      "text": "Caffeine **accumulates**: half-life rose from about 5 to 56 hours in healthy volunteers.",
      "dir": "up",
      "from": [
       "caffeine"
      ]
     },
     {
      "a": "Caffeine",
      "b": "clozapine or lithium",
      "text": "A change in intake changes their levels: caffeine **raises clozapine**; cutting it sharply can **raise lithium** (case reports).",
      "dir": "risk",
      "from": [
       "caffeine"
      ]
     },
     {
      "a": "Phentermine",
      "b": "SSRIs",
      "text": "The label **advises against** combining (safety not established).",
      "dir": "no",
      "from": [
       "phentermine"
      ]
     },
     {
      "a": "Mazindol",
      "b": "antidepressants and other centrally acting psychiatric drugs",
      "text": "The former Canadian label **barred** them, with a 14-day gap (5 weeks after fluoxetine).",
      "dir": "no",
      "from": [
       "mazindol"
      ]
     },
     {
      "a": "Clonidine ER",
      "b": "digitalis, calcium channel blockers or beta-blockers",
      "text": "**Avoid**: they slow sinus or AV node conduction.",
      "dir": "no",
      "from": [
       "clonidine-er"
      ]
     }
    ],
    "questions": [
     {
      "id": "st-int-1",
      "pool": "part",
      "topic": "Interactions: Stimulants and wake-promoting drugs",
      "kind": "case",
      "stem": "A man on ciclosporin starts modafinil. What may happen to the ciclosporin level?",
      "options": [
       {
        "t": "It may rise"
       },
       {
        "t": "It may fall"
       },
       {
        "t": "It stays the same"
       },
       {
        "t": "It doubles"
       }
      ],
      "answer": 1,
      "why": "Modafinil induces CYP3A4/5.",
      "whyNot": [
       "",
       "",
       "",
       ""
      ],
      "from": [
       "modafinil"
      ]
     },
     {
      "id": "st-int-2",
      "pool": "part",
      "topic": "Interactions: Stimulants and wake-promoting drugs",
      "kind": "case",
      "stem": "A girl on guanfacine ER needs a strong CYP3A4 inhibitor. What does the entry say?",
      "options": [
       {
        "t": "Give twice the usual dose"
       },
       {
        "t": "Keep the usual dose as is"
       },
       {
        "t": "Give half the usual dose"
       },
       {
        "t": "Stop it with no taper"
       }
      ],
      "answer": 2,
      "why": "Half the usual dose, and return to it when the inhibitor stops.",
      "whyNot": [
       "",
       "",
       "",
       ""
      ],
      "from": [
       "guanfacine-er"
      ]
     },
     {
      "id": "st-int-3",
      "pool": "part",
      "topic": "Interactions: Stimulants and wake-promoting drugs",
      "kind": "fact",
      "stem": "What does sodium bicarbonate do to amphetamine levels?",
      "options": [
       {
        "t": "Lowers them"
       },
       {
        "t": "No effect"
       },
       {
        "t": "Blocks them"
       },
       {
        "t": "Raises them"
       }
      ],
      "answer": 3,
      "why": "Alkalinisers raise levels: avoid.",
      "whyNot": [
       "",
       "",
       "",
       ""
      ],
      "from": [
       "dextroamphetamine",
       "lisdexamfetamine"
      ]
     },
     {
      "id": "st-int-4",
      "pool": "part",
      "topic": "Interactions: Stimulants and wake-promoting drugs",
      "kind": "case",
      "stem": "A man on methylphenidate is booked for surgery with a halogenated anaesthetic. What does the entry say?",
      "options": [
       {
        "t": "Omit it on the day"
       },
       {
        "t": "Double it that day"
       },
       {
        "t": "Take it as usual"
       },
       {
        "t": "Add a second dose"
       }
      ],
      "answer": 0,
      "why": "Avoid methylphenidate on the day of surgery.",
      "whyNot": [
       "",
       "",
       "",
       ""
      ],
      "from": [
       "methylphenidate"
      ]
     },
     {
      "id": "st-int-5",
      "pool": "part",
      "topic": "Interactions: Stimulants and wake-promoting drugs",
      "kind": "fact",
      "stem": "What does fluoxetine do to atomoxetine exposure in extensive metabolisers?",
      "options": [
       {
        "t": "Raises it 1.2-fold only"
       },
       {
        "t": "Raises it 6 to 8-fold"
       },
       {
        "t": "Lowers it 6 to 8-fold"
       },
       {
        "t": "Leaves it unchanged"
       }
      ],
      "answer": 1,
      "why": "Fluoxetine is a strong CYP2D6 inhibitor.",
      "whyNot": [
       "",
       "",
       "",
       ""
      ],
      "from": [
       "atomoxetine"
      ]
     },
     {
      "id": "st-int-6",
      "pool": "part",
      "topic": "Interactions: Stimulants and wake-promoting drugs",
      "kind": "fact",
      "stem": "Which of these pairs is contraindicated?",
      "options": [
       {
        "t": "Caffeine and fluvoxamine"
       },
       {
        "t": "Modafinil and warfarin"
       },
       {
        "t": "Oveporexton and itraconazole"
       },
       {
        "t": "Clonidine ER and alcohol"
       }
      ],
      "answer": 2,
      "why": "Itraconazole is a strong CYP3A inhibitor.",
      "whyNot": [
       "",
       "",
       "",
       ""
      ],
      "from": [
       "oveporexton",
       "caffeine",
       "modafinil",
       "clonidine-er"
      ]
     }
    ]
   },
   "special": {
    "status": "reviewed",
    "reviewed": "2026-12-27",
    "cols": [
     {
      "id": "kidney",
      "label": "Kidney",
      "shared": "No specific advice does not mean no risk or no need to adjust. Read the entry.",
      "cats": [
       {
        "label": "Contraindicated if severe",
        "drugs": {
         "mazindol": "Severe impairment"
        }
       },
       {
        "label": "Lower dose, lower maximum or adjustment; some stages not recommended",
        "drugs": {
         "amphetamine": "XR and Mydayis: lower under GFR 30; not under 15. IR: exposure may last longer",
         "caffeine": "Caffeine citrate: caution and adjust",
         "clonidine-er": "Start dose set by degree of impairment",
         "dextroamphetamine": "Patch: lower maximum under GFR 30; no guidance for oral forms",
         "guanfacine-er": "Significant impairment: may need less",
         "lisdexamfetamine": "Maximum 50 mg (GFR 15 to under 30), 30 mg (under 15)",
         "phentermine": "Maximum 15 mg at eGFR 15 to 29; avoid below 15",
         "pitolisant": "Lower maximum under eGFR 60; not under 15",
         "solriamfetol": "Caps under eGFR 60; not under 15",
         "viloxazine": "eGFR under 30: start 100 mg, maximum 200 mg"
        }
       },
       {
        "label": "Avoid on dialysis; no change otherwise",
        "drugs": {
         "oveporexton": "eGFR below 15"
        }
       },
       {
        "label": "No specific dose advice",
        "drugs": {
         "armodafinil": "An acid metabolite rose about 9-fold in severe failure",
         "atomoxetine": "Not stated",
         "centanafadine": "Severe: exposure slightly lower",
         "dexmethylphenidate": "",
         "methamphetamine": "",
         "methylphenidate": "Not stated",
         "modafinil": "Not stated",
         "serdexmethylphenidate": "Not studied"
        }
       }
      ]
     },
     {
      "id": "liver",
      "label": "Liver",
      "shared": "No specific advice does not mean no risk or no need to adjust. Read the entry.",
      "cats": [
       {
        "label": "Contraindicated if severe",
        "drugs": {
         "mazindol": "Severe impairment",
         "pitolisant": "Child-Pugh C; moderate: slower steps, lower maximum"
        }
       },
       {
        "label": "Not recommended or avoided if severe",
        "drugs": {
         "centanafadine": "Moderate: similar or lower exposure",
         "oveporexton": "Mild or moderate: no change"
        }
       },
       {
        "label": "Lower dose or adjustment",
        "drugs": {
         "armodafinil": "Severe: reduce",
         "atomoxetine": "Child-Pugh B: 50%; C: 25%",
         "caffeine": "Caffeine citrate: caution and adjust",
         "guanfacine-er": "Significant impairment: may need less",
         "modafinil": "Severe: halve"
        }
       },
       {
        "label": "No specific dose advice",
        "drugs": {
         "amphetamine": "Exposure may last longer",
         "clonidine-er": "",
         "dexmethylphenidate": "",
         "dextroamphetamine": "",
         "lisdexamfetamine": "",
         "methamphetamine": "",
         "methylphenidate": "Not stated",
         "phentermine": "",
         "serdexmethylphenidate": "Not studied",
         "solriamfetol": "Very little is metabolised",
         "viloxazine": ""
        }
       }
      ]
     },
     {
      "id": "older",
      "label": "Older adults",
      "shared": "The rows group what each entry says about age. A drug in a lower row is not thereby recommended.",
      "cats": [
       {
        "label": "Lower dose or low start advised",
        "drugs": {
         "armodafinil": "Lower dose and monitor",
         "lisdexamfetamine": "Start at the low end",
         "modafinil": "Consider lower doses",
         "phentermine": "Start low; check kidneys",
         "pitolisant": "Start at the low end",
         "solriamfetol": "Consider lower; monitor"
        }
       },
       {
        "label": "More adverse effects or extra attention",
        "drugs": {
         "mazindol": "More adverse reactions",
         "caffeine": "Attend to sleep and palpitations"
        }
       },
       {
        "label": "Not studied, too few studied or not established",
        "drugs": {
         "amphetamine": "XR not studied",
         "atomoxetine": "",
         "centanafadine": "Not studied at 65 or older",
         "dexmethylphenidate": "",
         "dextroamphetamine": "Patch not studied over 65",
         "guanfacine-er": "",
         "methamphetamine": "",
         "methylphenidate": "Concerta is not indicated over 65",
         "oveporexton": "",
         "serdexmethylphenidate": "",
         "viloxazine": ""
        }
       },
       {
        "label": "No specific dose guidance",
        "drugs": {
         "clonidine-er": ""
        }
       }
      ]
     },
     {
      "id": "children",
      "label": "Under 18",
      "shared": "A labelled use at one age or for one purpose is not approval for another.",
      "cats": [
       {
        "label": "Contraindicated",
        "drugs": {
         "mazindol": "Children"
        }
       },
       {
        "label": "Not recommended",
        "drugs": {
         "phentermine": "At 16 or younger"
        }
       },
       {
        "label": "Labelled for ADHD from a set age; not below it",
        "drugs": {
         "amphetamine": "IR 3, XR 6, Mydayis 13",
         "atomoxetine": "From 6; suicidality box",
         "centanafadine": "From 6 and at least 20 kg; suicidality box",
         "clonidine-er": "6 to 17",
         "dexmethylphenidate": "From 6; XR not under 6",
         "dextroamphetamine": "Tablets and liquid from 3; ER and patch from 6",
         "guanfacine-er": "6 to 17",
         "lisdexamfetamine": "From 6; binge eating adults only",
         "methamphetamine": "From 6",
         "methylphenidate": "Not under 6",
         "serdexmethylphenidate": "From 6",
         "viloxazine": "From 6; suicidality box"
        }
       },
       {
        "label": "Labelled for another use from a set age",
        "drugs": {
         "caffeine": "OTC from 12; citrate for premature infants under specialist care",
         "pitolisant": "Narcolepsy from 6"
        }
       },
       {
        "label": "Not approved or not established",
        "drugs": {
         "armodafinil": "Serious rash seen with modafinil in children",
         "modafinil": "Not approved; serious rash seen in children",
         "oveporexton": "",
         "solriamfetol": ""
        }
       }
      ]
     },
     {
      "id": "pregnancy",
      "label": "Pregnancy",
      "shared": "Read the full entry before drawing any conclusion. The rows group what each one says.",
      "cats": [
       {
        "label": "Contraindicated",
        "drugs": {
         "mazindol": "Includes possible pregnancy",
         "phentermine": "No benefit; may harm the fetus"
        }
       },
       {
        "label": "Do not use (UK advice)",
        "drugs": {
         "armodafinil": "UK advice names modafinil; its registry covers both",
         "modafinil": "Registry: major malformations about 15%; pregnancy test before starting"
        }
       },
       {
        "label": "Only if benefit justifies the risk",
        "drugs": {
         "dextroamphetamine": "Premature delivery and low birth weight",
         "viloxazine": "Stop when pregnancy is recognised unless benefit outweighs risk"
        }
       },
       {
        "label": "Harm to the pregnancy or newborn is a stated concern",
        "drugs": {
         "amphetamine": "Premature delivery, low birth weight; withdrawal if the mother is dependent",
         "lisdexamfetamine": "Premature delivery, low birth weight",
         "methamphetamine": "Premature birth, low birth weight, neonatal withdrawal"
        }
       },
       {
        "label": "Limit the daily amount",
        "drugs": {
         "caffeine": "EFSA: 200 mg a day"
        }
       },
       {
        "label": "No drug-linked major birth defects shown; not the same as no risk",
        "drugs": {
         "methylphenidate": "Spina bifida in rabbits at a high dose",
         "dexmethylphenidate": "Vasoconstriction may reduce placental flow",
         "clonidine-er": "Fetal loss in animals",
         "guanfacine-er": "Experience is limited"
        }
       },
       {
        "label": "No or too few human data",
        "drugs": {
         "atomoxetine": "Animal developmental effects",
         "centanafadine": "Skeletal changes in rats",
         "oveporexton": "No harm seen in animals",
         "pitolisant": "Animal toxicity above human exposure",
         "serdexmethylphenidate": "Delayed bone formation in rats",
         "solriamfetol": "Animal malformations at high doses"
        }
       }
      ]
     }
    ]
   },
   "cases": {
    "status": "reviewed",
    "reviewed": "2026-12-27",
    "note": "A study question about drug profiles. It is not a treatment recommendation.",
    "questions": [
     {
      "id": "st-case-01",
      "pool": "part",
      "topic": "Profiles: Stimulants and wake-promoting drugs",
      "kind": "case",
      "stem": "Looking only at misuse potential in the app's profiles, which of these four drugs is rated lowest?",
      "options": [
       {
        "t": "Methylphenidate",
        "drug": "methylphenidate"
       },
       {
        "t": "Lisdexamfetamine",
        "drug": "lisdexamfetamine"
       },
       {
        "t": "Centanafadine",
        "drug": "centanafadine"
       },
       {
        "t": "Atomoxetine",
        "drug": "atomoxetine"
       }
      ],
      "answer": 3,
      "why": "**Atomoxetine** is rated none or minimal for misuse potential. It has its own boxed warning, for suicidality in children and adolescents.",
      "whyNot": [
       "Rated high.",
       "Rated high.",
       "Rated moderate.",
       ""
      ],
      "cmp": "abuse",
      "from": [
       "methylphenidate",
       "lisdexamfetamine",
       "centanafadine",
       "atomoxetine"
      ]
     },
     {
      "id": "st-case-02",
      "pool": "part",
      "topic": "Profiles: Stimulants and wake-promoting drugs",
      "kind": "case",
      "stem": "Looking only at misuse potential in the app's profiles, which of these four drugs is rated highest?",
      "options": [
       {
        "t": "Modafinil",
        "drug": "modafinil"
       },
       {
        "t": "Atomoxetine",
        "drug": "atomoxetine"
       },
       {
        "t": "Methamphetamine",
        "drug": "methamphetamine"
       },
       {
        "t": "Solriamfetol",
        "drug": "solriamfetol"
       }
      ],
      "answer": 2,
      "why": "**Methamphetamine** is rated high for misuse potential. It carries the abuse, misuse and addiction box.",
      "whyNot": [
       "Rated low.",
       "Rated none or minimal.",
       "",
       "Rated low."
      ],
      "cmp": "abuse",
      "from": [
       "modafinil",
       "atomoxetine",
       "methamphetamine",
       "solriamfetol"
      ]
     },
     {
      "id": "st-case-03",
      "pool": "part",
      "topic": "Profiles: Stimulants and wake-promoting drugs",
      "kind": "case",
      "stem": "Looking only at appetite loss in the app's profiles, which of these four drugs is rated lowest?",
      "options": [
       {
        "t": "Atomoxetine",
        "drug": "atomoxetine"
       },
       {
        "t": "Guanfacine ER",
        "drug": "guanfacine-er"
       },
       {
        "t": "Phentermine",
        "drug": "phentermine"
       },
       {
        "t": "Lisdexamfetamine",
        "drug": "lisdexamfetamine"
       }
      ],
      "answer": 1,
      "why": "**Guanfacine ER** is rated none or minimal for appetite loss.",
      "whyNot": [
       "Rated moderate.",
       "",
       "Rated high.",
       "Rated high."
      ],
      "cmp": "appetite",
      "from": [
       "atomoxetine",
       "guanfacine-er",
       "phentermine",
       "lisdexamfetamine"
      ]
     },
     {
      "id": "st-case-04",
      "pool": "part",
      "topic": "Profiles: Stimulants and wake-promoting drugs",
      "kind": "case",
      "stem": "Looking only at insomnia in the app's profiles, which of these four drugs is rated highest?",
      "options": [
       {
        "t": "Caffeine",
        "drug": "caffeine"
       },
       {
        "t": "Modafinil",
        "drug": "modafinil"
       },
       {
        "t": "Solriamfetol",
        "drug": "solriamfetol"
       },
       {
        "t": "Pitolisant",
        "drug": "pitolisant"
       }
      ],
      "answer": 0,
      "why": "**Caffeine** is rated high for insomnia. Even 100 mg near bedtime may disturb sleep.",
      "whyNot": [
       "",
       "Rated low.",
       "Rated low.",
       "Rated low."
      ],
      "cmp": "insomnia",
      "from": [
       "caffeine",
       "modafinil",
       "solriamfetol",
       "pitolisant"
      ]
     },
     {
      "id": "st-case-05",
      "pool": "part",
      "topic": "Profiles: Stimulants and wake-promoting drugs",
      "kind": "case",
      "stem": "Looking only at insomnia in the app's profiles, which of these four drugs is rated lowest?",
      "options": [
       {
        "t": "Dexmethylphenidate",
        "drug": "dexmethylphenidate"
       },
       {
        "t": "Mixed amphetamine salts",
        "drug": "amphetamine"
       },
       {
        "t": "Lisdexamfetamine",
        "drug": "lisdexamfetamine"
       },
       {
        "t": "Modafinil",
        "drug": "modafinil"
       }
      ],
      "answer": 3,
      "why": "**Modafinil** is rated low for insomnia.",
      "whyNot": [
       "Rated high.",
       "Rated high.",
       "Rated high.",
       ""
      ],
      "cmp": "insomnia",
      "from": [
       "dexmethylphenidate",
       "amphetamine",
       "lisdexamfetamine",
       "modafinil"
      ]
     },
     {
      "id": "st-case-06",
      "pool": "part",
      "topic": "Profiles: Stimulants and wake-promoting drugs",
      "kind": "case",
      "stem": "Looking only at heart rate and blood pressure rise in the app's profiles, which of these four drugs is rated lowest?",
      "options": [
       {
        "t": "Methylphenidate",
        "drug": "methylphenidate"
       },
       {
        "t": "Phentermine",
        "drug": "phentermine"
       },
       {
        "t": "Pitolisant",
        "drug": "pitolisant"
       },
       {
        "t": "Solriamfetol",
        "drug": "solriamfetol"
       }
      ],
      "answer": 2,
      "why": "**Pitolisant** is rated none or minimal for heart rate and blood pressure rise. Its own concern is the QT interval: avoid it in congenital long QT, arrhythmia or symptomatic bradycardia.",
      "whyNot": [
       "Rated moderate.",
       "Rated moderate.",
       "",
       "Rated moderate."
      ],
      "cmp": "cardio",
      "from": [
       "methylphenidate",
       "phentermine",
       "pitolisant",
       "solriamfetol"
      ]
     },
     {
      "id": "st-case-07",
      "pool": "part",
      "topic": "Profiles: Stimulants and wake-promoting drugs",
      "kind": "case",
      "stem": "Looking only at heart rate and blood pressure rise in the app's profiles, which of these four drugs is rated highest?",
      "options": [
       {
        "t": "Clonidine ER",
        "drug": "clonidine-er"
       },
       {
        "t": "Solriamfetol",
        "drug": "solriamfetol"
       },
       {
        "t": "Guanfacine ER",
        "drug": "guanfacine-er"
       },
       {
        "t": "Pitolisant",
        "drug": "pitolisant"
       }
      ],
      "answer": 1,
      "why": "**Solriamfetol** is rated moderate for heart rate and blood pressure rise. The rise is dose related.",
      "whyNot": [
       "Rated none or minimal.",
       "",
       "Rated none or minimal.",
       "Rated none or minimal."
      ],
      "cmp": "cardio",
      "from": [
       "clonidine-er",
       "solriamfetol",
       "guanfacine-er",
       "pitolisant"
      ]
     },
     {
      "id": "st-case-08",
      "pool": "part",
      "topic": "Profiles: Stimulants and wake-promoting drugs",
      "kind": "case",
      "stem": "Looking only at drug interactions in the app's profiles, which of these four drugs is rated highest?",
      "options": [
       {
        "t": "Viloxazine ER",
        "drug": "viloxazine"
       },
       {
        "t": "Methylphenidate",
        "drug": "methylphenidate"
       },
       {
        "t": "Serdexmethylphenidate–dexmethylphenidate",
        "drug": "serdexmethylphenidate"
       },
       {
        "t": "Solriamfetol",
        "drug": "solriamfetol"
       }
      ],
      "answer": 0,
      "why": "**Viloxazine ER** is rated high for drug interactions. It is a strong CYP1A2 inhibitor.",
      "whyNot": [
       "",
       "Rated low.",
       "Rated low.",
       "Rated low."
      ],
      "cmp": "interact",
      "from": [
       "viloxazine",
       "methylphenidate",
       "serdexmethylphenidate",
       "solriamfetol"
      ]
     },
     {
      "id": "st-case-09",
      "pool": "part",
      "topic": "Profiles: Stimulants and wake-promoting drugs",
      "kind": "case",
      "stem": "Looking only at drug interactions in the app's profiles, which of these four drugs is rated lowest?",
      "options": [
       {
        "t": "Atomoxetine",
        "drug": "atomoxetine"
       },
       {
        "t": "Pitolisant",
        "drug": "pitolisant"
       },
       {
        "t": "Viloxazine ER",
        "drug": "viloxazine"
       },
       {
        "t": "Methylphenidate",
        "drug": "methylphenidate"
       }
      ],
      "answer": 3,
      "why": "**Methylphenidate** is rated low for drug interactions. MAOIs are still contraindicated.",
      "whyNot": [
       "Rated high.",
       "Rated high.",
       "Rated high.",
       ""
      ],
      "cmp": "interact",
      "from": [
       "atomoxetine",
       "pitolisant",
       "viloxazine",
       "methylphenidate"
      ]
     }
    ]
   },
   "mnemonics": {
    "status": "reviewed",
    "reviewed": "2026-12-27",
    "items": [
     {
      "id": "st-mn-1",
      "kind": "app",
      "title": "Before a stimulant: four checks",
      "phrase": "Check Family, Pulse, Tics",
      "letters": [
       [
        "C",
        "Cardiac history and physical exam"
       ],
       [
        "F",
        "Family history of sudden death or ventricular arrhythmia"
       ],
       [
        "P",
        "Pulse and blood pressure"
       ],
       [
        "T",
        "Tics and Tourette syndrome"
       ]
      ],
      "note": "Not the full list: misuse risk and MAOI use matter too.",
      "from": [
       "methylphenidate",
       "dexmethylphenidate",
       "serdexmethylphenidate",
       "amphetamine",
       "dextroamphetamine",
       "lisdexamfetamine",
       "methamphetamine"
      ]
     },
     {
      "id": "st-mn-2",
      "kind": "app",
      "title": "Atomoxetine: four dangers",
      "phrase": "SLIM",
      "letters": [
       [
        "S",
        "Suicidal thoughts in children and adolescents (boxed)"
       ],
       [
        "L",
        "Liver injury: stop and do not restart"
       ],
       [
        "I",
        "Inhibitors of CYP2D6 raise levels sharply"
       ],
       [
        "M",
        "MAOIs are contraindicated"
       ]
      ],
      "note": "Not the full list. Also contraindicated in narrow-angle glaucoma, pheochromocytoma and severe heart or vascular disease. Screen for bipolar disorder first. Heart rate, blood pressure, psychosis and priapism are on the drug page.",
      "from": [
       "atomoxetine"
      ]
     },
     {
      "id": "st-mn-3",
      "kind": "app",
      "title": "Clonidine ER and guanfacine ER",
      "phrase": "Slow Down Slowly",
      "letters": [
       [
        "S",
        "Sleepiness"
       ],
       [
        "D",
        "Drop in blood pressure and pulse"
       ],
       [
        "S",
        "Stop only by tapering"
       ]
      ],
      "note": "Not the full list. Sudden stopping can cause rebound hypertension.",
      "from": [
       "clonidine-er",
       "guanfacine-er"
      ]
     },
     {
      "id": "st-mn-4",
      "kind": "app",
      "title": "Modafinil and armodafinil",
      "phrase": "Rash, Pill, Mind",
      "letters": [
       [
        "R",
        "Rash: stop at the first sign"
       ],
       [
        "P",
        "Pill and other hormonal contraception can fail"
       ],
       [
        "M",
        "Mind: psychiatric symptoms"
       ]
      ],
      "note": "Not the full list. Do not use in pregnancy (UK). Contraception cover applies during treatment and until 2 months after stopping (UK; US label 1 month). Both entries name mania, hallucinations, aggression, depression and suicidal thoughts.",
      "from": [
       "modafinil",
       "armodafinil"
      ]
     },
     {
      "id": "st-mn-5",
      "kind": "app",
      "title": "Phentermine limits",
      "phrase": "Short Term Only",
      "letters": [
       [
        "S",
        "Short term: a few weeks"
       ],
       [
        "T",
        "Tolerance: stop, do not raise the dose"
       ],
       [
        "O",
        "Off limits in heart disease, pregnancy, breastfeeding, past drug abuse, and with or within 14 days of MAOIs"
       ]
      ],
      "note": "Not the full list. Glaucoma, hyperthyroidism, agitated states and other contraindications are on the drug page.",
      "from": [
       "phentermine"
      ]
     },
     {
      "id": "st-mn-6",
      "kind": "app",
      "title": "Caffeine: three interactions to ask about",
      "phrase": "Cups Leave Footprints",
      "letters": [
       [
        "C",
        "Clozapine levels rise with caffeine"
       ],
       [
        "L",
        "Lithium levels can rise when caffeine is cut sharply (case reports)"
       ],
       [
        "F",
        "Fluvoxamine lets caffeine build up"
       ]
      ],
      "note": "Not the full list. Intake includes coffee, tea, cola, energy drinks and medicines.",
      "from": [
       "caffeine"
      ]
     }
    ]
   }
  },
  "cognitive": {
   "status": "reviewed",
   "reviewed": "2026-12-27",
   "rxActs": true,
   "boxed": {
    "sharedLabel": "No shared box",
    "shared": "There is **no box for the whole class**. 2 of the 7 drugs here have a US boxed warning: the two anti-amyloid antibodies. **No box does not mean no serious risk**: cholinesterase inhibitors can slow the heart and cause fainting and GI bleeding.",
    "exceptions": [
     {
      "drugs": [
       "lecanemab",
       "donanemab"
      ],
      "text": "**ARIA** (brain oedema and haemorrhage on MRI), including haemorrhage over 1 cm, **can be fatal**. **ApoE4 homozygotes** have a higher risk: **test ApoE4 before treatment**. ARIA can look like a stroke: **exclude ARIA first** before giving a thrombolytic. **In the EU** they are not used with two ApoE4 copies, and are not started in anyone on an anticoagulant."
     }
    ],
    "none": [
     "donepezil",
     "galantamine",
     "memantine",
     "memantine-donepezil",
     "rivastigmine"
    ],
    "sources": [
     {
      "label": "Leqembi and Leqembi Iqlik prescribing information, FDA (revised 7/2026)",
      "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/761375s001lbl.pdf"
     },
     {
      "label": "Kisunla label, DailyMed (revised 8/2026)",
      "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=190352d4-ef62-4679-b4fa-e846e2766afa"
     }
    ]
   },
   "mustKnow": [
    {
     "id": "cg-mk-01",
     "title": "What they do and which stages",
     "text": "Cholinesterase inhibitors raise {{acetylcholine}} in the brain. Labelled stages of Alzheimer dementia: donepezil {{mild, moderate and severe}}; galantamine {{mild to moderate}}; rivastigmine capsules and solution mild to moderate, but its patch {{mild to severe}}. Rivastigmine is also labelled for mild to moderate {{Parkinson disease}} dementia. Galantamine is {{not approved}} for mild cognitive impairment: its trials there had more deaths than placebo.",
     "drugs": [
      "donepezil",
      "galantamine",
      "rivastigmine"
     ],
     "sources": [
      {
       "label": "Aricept / Aricept ODT prescribing information (Eisai, DailyMed, revised 12/2021)",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=98e451e1-e4d7-4439-a675-c5457ba20975"
      },
      {
       "label": "Galantamine tablets (Upsher-Smith, DailyMed, highlights revised 7/2025)",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=10497273-d907-0514-e063-6294a90a1362"
      },
      {
       "label": "Exelon Patch prescribing information (Novartis, DailyMed, revised 5/2024)",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=07c12e14-bbd5-4ec8-84e4-fbe7b5ba10e0"
      }
     ]
    },
    {
     "id": "cg-mk-02",
     "title": "Gut effects and slow steps",
     "text": "{{Nausea}}, vomiting, diarrhoea or poor appetite are the usual problems; follow {{weight}}. Go up slowly: donepezil to 10 mg after {{4 to 6 weeks}}, galantamine after at least {{4 weeks}} per step, rivastigmine capsules at least {{2 weeks}} per step (4 in Parkinson dementia), patch after at least 4 weeks. The rivastigmine {{patch}} causes much less nausea than capsules.",
     "drugs": [
      "donepezil",
      "galantamine",
      "rivastigmine"
     ],
     "sources": [
      {
       "label": "Aricept / Aricept ODT prescribing information (Eisai, DailyMed, revised 12/2021)",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=98e451e1-e4d7-4439-a675-c5457ba20975"
      },
      {
       "label": "Galantamine tablets (Upsher-Smith, DailyMed, highlights revised 7/2025)",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=10497273-d907-0514-e063-6294a90a1362"
      },
      {
       "label": "Exelon Patch prescribing information (Novartis, DailyMed, revised 5/2024)",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=07c12e14-bbd5-4ec8-84e4-fbe7b5ba10e0"
      }
     ]
    },
    {
     "id": "cg-mk-03",
     "title": "Slow pulse, fainting and falls",
     "text": "These drugs can cause {{bradycardia}}, {{heart block}} and {{syncope}}; the combination label says even without known conduction disease. Check {{pulse}} and ask about fainting and {{falls}}. With rivastigmine, {{beta-blockers}} (especially cardioselective ones) add to this and are not recommended when there are signs of bradycardia. UK labels warn of added slowing with donepezil and galantamine too. Heart block was seen in one patient on galantamine and {{digoxin}}.",
     "drugs": [
      "donepezil",
      "galantamine",
      "rivastigmine",
      "memantine-donepezil"
     ],
     "sources": [
      {
       "label": "Aricept / Aricept ODT prescribing information (Eisai, DailyMed, revised 12/2021)",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=98e451e1-e4d7-4439-a675-c5457ba20975"
      },
      {
       "label": "Galantamine tablets (Upsher-Smith, DailyMed, highlights revised 7/2025)",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=10497273-d907-0514-e063-6294a90a1362"
      },
      {
       "label": "Exelon Patch prescribing information (Novartis, DailyMed, revised 5/2024)",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=07c12e14-bbd5-4ec8-84e4-fbe7b5ba10e0"
      },
      {
       "label": "Namzaric label, AbbVie (revised 3/2026)",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=90fedc32-19e5-480c-afc6-f35a5cf4b9aa"
      }
     ]
    },
    {
     "id": "cg-mk-04",
     "title": "Other cholinergic cautions",
     "text": "Watch for {{peptic ulcer and GI bleeding}} (especially with {{NSAIDs}} or a past ulcer), worse {{asthma or COPD}} or other lung disease, {{seizures}} and {{urinary obstruction}}. Effects add up with {{succinylcholine}}-type relaxants: tell the anaesthetist. {{Anticholinergic}} drugs and these drugs work against each other.",
     "drugs": [
      "donepezil",
      "galantamine",
      "rivastigmine",
      "memantine-donepezil"
     ],
     "sources": [
      {
       "label": "Aricept / Aricept ODT prescribing information (Eisai, DailyMed, revised 12/2021)",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=98e451e1-e4d7-4439-a675-c5457ba20975"
      },
      {
       "label": "Galantamine tablets (Upsher-Smith, DailyMed, highlights revised 7/2025)",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=10497273-d907-0514-e063-6294a90a1362"
      },
      {
       "label": "Exelon Patch prescribing information (Novartis, DailyMed, revised 5/2024)",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=07c12e14-bbd5-4ec8-84e4-fbe7b5ba10e0"
      },
      {
       "label": "Namzaric label, AbbVie (revised 3/2026)",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=90fedc32-19e5-480c-afc6-f35a5cf4b9aa"
      }
     ]
    },
    {
     "id": "cg-mk-05",
     "title": "Donepezil",
     "text": "Taken in the {{evening}}; half-life about {{70 hours}}. The {{23 mg}} tablet is only for moderate to severe disease after at least {{3 months}} on 10 mg; do not split, crush or chew it. It causes clearly more {{nausea}} than 10 mg, more so under {{55 kg}}. There is a weekly patch. {{QT prolongation}} and torsade de pointes have been reported with donepezil: consider an ECG if there is QT risk.",
     "drugs": [
      "donepezil",
      "memantine-donepezil"
     ],
     "sources": [
      {
       "label": "Aricept / Aricept ODT prescribing information (Eisai, DailyMed, revised 12/2021)",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=98e451e1-e4d7-4439-a675-c5457ba20975"
      },
      {
       "label": "Namzaric label, AbbVie (revised 3/2026)",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=90fedc32-19e5-480c-afc6-f35a5cf4b9aa"
      }
     ]
    },
    {
     "id": "cg-mk-06",
     "title": "Galantamine",
     "text": "Maximum {{16 mg a day}} in moderate liver impairment or CrCl {{9 to 59}}; not recommended in {{severe}} liver impairment or CrCl under 9. {{Serious skin reactions}} are a label warning: stop at the first sign of rash unless it is clearly not from the drug. Stopped for more than {{3 days}}: restart at the lowest dose. {{CYP2D6}} inhibitors lower its clearance; ketoconazole (CYP3A4) raises exposure.",
     "drugs": [
      "galantamine"
     ],
     "sources": [
      {
       "label": "Galantamine tablets (Upsher-Smith, DailyMed, highlights revised 7/2025)",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=10497273-d907-0514-e063-6294a90a1362"
      }
     ]
    },
    {
     "id": "cg-mk-07",
     "title": "Rivastigmine",
     "text": "Broken down by {{esterases}}, not liver CYP enzymes. Wear {{one patch}} at a time; extra patches have caused overdose. After more than {{3 days}} off, restart at {{4.6 mg/24 h}} (patch) or {{1.5 mg twice a day}} (capsules). A past allergic-type {{patch-site reaction}} is a contraindication (oral label: unless allergy testing is negative), as is hypersensitivity to {{carbamates}}.",
     "drugs": [
      "rivastigmine"
     ],
     "sources": [
      {
       "label": "Exelon Patch prescribing information (Novartis, DailyMed, revised 5/2024)",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=07c12e14-bbd5-4ec8-84e4-fbe7b5ba10e0"
      }
     ]
    },
    {
     "id": "cg-mk-08",
     "title": "Memantine and the combination",
     "text": "Memantine is an uncompetitive {{NMDA}} blocker for {{moderate to severe}} disease. In severe kidney impairment (CrCl 5 to 29) the target drops to {{5 mg twice a day}} (ER {{14 mg}}); UK labels also lower it at CrCl 30 to 49. {{Alkaline urine}} raises levels. The fixed capsule with donepezil is for moderate to severe disease in people already stable on {{donepezil 10 mg}}; donepezil cautions still apply.",
     "drugs": [
      "memantine",
      "memantine-donepezil"
     ],
     "sources": [
      {
       "label": "Memantine tablets (Zydus/Viona, DailyMed, revised 5/2024)",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=f05e381f-850d-42ea-9dd8-6d1f8dac4f62"
      },
      {
       "label": "Namzaric label, AbbVie (revised 3/2026)",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=90fedc32-19e5-480c-afc6-f35a5cf4b9aa"
      }
     ]
    },
    {
     "id": "cg-mk-09",
     "title": "Anti-amyloid: who and the box",
     "text": "Lecanemab and donanemab are for {{mild cognitive impairment or mild dementia}} with {{confirmed amyloid}}. Both are boxed for {{ARIA}}, which can be fatal. Test {{ApoE4}} before treatment: {{homozygotes}} have more ARIA. ARIA can mimic {{stroke}}: exclude ARIA first before a thrombolytic.",
     "drugs": [
      "lecanemab",
      "donanemab"
     ],
     "sources": [
      {
       "label": "Leqembi and Leqembi Iqlik prescribing information, FDA (revised 7/2026)",
       "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/761375s001lbl.pdf"
      },
      {
       "label": "Kisunla label, DailyMed (revised 8/2026)",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=190352d4-ef62-4679-b4fa-e846e2766afa"
      }
     ]
    },
    {
     "id": "cg-mk-10",
     "title": "Anti-amyloid: MRI, blood thinners and infusions",
     "text": "Both need a recent baseline MRI, and more for symptoms. Lecanemab: MRI at {{1, 2, 3 and 6 months}}. Donanemab: before infusions {{2, 3, 4 and 7}}. US labels: great or extra caution with {{anticoagulants}} and other antithrombotics; fatal brain haemorrhage has followed {{thrombolytics}}. Watch for {{infusion reactions}} and allergy. Lecanemab is IV {{every 2 weeks}} or weekly SC at the start; donanemab is IV every {{4 weeks}} and can be stopped when plaque is minimal. The EU is stricter: no start on an anticoagulant, none with two ApoE4 copies, and different lecanemab MRI timing.",
     "drugs": [
      "lecanemab",
      "donanemab"
     ],
     "sources": [
      {
       "label": "Leqembi and Leqembi Iqlik prescribing information, FDA (revised 7/2026)",
       "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/761375s001lbl.pdf"
      },
      {
       "label": "Kisunla label, DailyMed (revised 8/2026)",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=190352d4-ef62-4679-b4fa-e846e2766afa"
      }
     ]
    }
   ],
   "tags": [
    {
     "label": "US box for ARIA",
     "drugs": [
      "lecanemab",
      "donanemab"
     ]
    },
    {
     "label": "Contains a cholinesterase inhibitor",
     "drugs": [
      "donepezil",
      "galantamine",
      "rivastigmine",
      "memantine-donepezil"
     ]
    },
    {
     "label": "Has a form labelled for severe dementia",
     "drugs": [
      "donepezil",
      "memantine",
      "memantine-donepezil",
      "rivastigmine"
     ]
    },
    {
     "label": "Labelled for Parkinson disease dementia",
     "drugs": [
      "rivastigmine"
     ]
    },
    {
     "label": "Restart low after more than 3 days off",
     "drugs": [
      "galantamine",
      "rivastigmine"
     ]
    },
    {
     "label": "Lower maximum or target in kidney impairment",
     "drugs": [
      "galantamine",
      "memantine",
      "memantine-donepezil"
     ]
    }
   ],
   "familyRule": "**Cholinesterase inhibitors** raise acetylcholine: expect gut upset, and watch for a slow pulse, fainting, bleeding and weight loss. **Memantine** blocks NMDA receptors, is for moderate to severe disease and depends on the kidneys and urine pH. **Anti-amyloid antibodies** are only for early disease with confirmed amyloid, and bring ARIA, ApoE4 testing and repeat MRI. For antipsychotics in dementia and Lewy body disease, see the study guide.",
   "receptors": [
    {
     "target": "Cholinesterase enzyme (inhibited)",
     "effect": "More acetylcholine, with gut upset, slow pulse and other cholinergic effects",
     "dim": null,
     "note": "Donepezil, galantamine and rivastigmine, and the donepezil part of the fixed capsule. Rivastigmine also blocks butyrylcholinesterase.",
     "sources": [
      {
       "label": "Aricept / Aricept ODT prescribing information (Eisai, DailyMed, revised 12/2021)",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=98e451e1-e4d7-4439-a675-c5457ba20975"
      },
      {
       "label": "Galantamine tablets (Upsher-Smith, DailyMed, highlights revised 7/2025)",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=10497273-d907-0514-e063-6294a90a1362"
      },
      {
       "label": "Exelon Patch prescribing information (Novartis, DailyMed, revised 5/2024)",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=07c12e14-bbd5-4ec8-84e4-fbe7b5ba10e0"
      },
      {
       "label": "Namzaric label, AbbVie (revised 3/2026)",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=90fedc32-19e5-480c-afc6-f35a5cf4b9aa"
      }
     ]
    },
    {
     "target": "NMDA glutamate receptor (blocked)",
     "effect": "Treats moderate to severe disease; dizziness, headache, confusion and constipation can occur",
     "dim": null,
     "note": "Memantine, an uncompetitive antagonist. It is not a cholinesterase inhibitor.",
     "sources": [
      {
       "label": "Memantine tablets (Zydus/Viona, DailyMed, revised 5/2024)",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=f05e381f-850d-42ea-9dd8-6d1f8dac4f62"
      },
      {
       "label": "Namzaric label, AbbVie (revised 3/2026)",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=90fedc32-19e5-480c-afc6-f35a5cf4b9aa"
      }
     ]
    },
    {
     "target": "Aggregated amyloid beta (antibody)",
     "effect": "Less amyloid plaque, with ARIA and infusion reactions",
     "dim": null,
     "note": "Lecanemab.",
     "sources": [
      {
       "label": "Leqembi and Leqembi Iqlik prescribing information, FDA (revised 7/2026)",
       "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/761375s001lbl.pdf"
      }
     ]
    },
    {
     "target": "Modified amyloid beta in plaques (antibody)",
     "effect": "Plaque clearance, with ARIA and infusion reactions",
     "dim": null,
     "note": "Donanemab.",
     "sources": [
      {
       "label": "Kisunla label, DailyMed (revised 8/2026)",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=190352d4-ef62-4679-b4fa-e846e2766afa"
      }
     ]
    }
   ],
   "questions": [
    {
     "id": "cg-q-01",
     "pool": "pre",
     "topic": "Boxed warnings: Cognitive enhancers and anti-amyloid drugs",
     "kind": "fact",
     "stem": "The boxed warning on lecanemab and donanemab is about which problem?",
     "options": [
      {
       "t": "Slow pulse and heart block"
      },
      {
       "t": "Brain swelling and bleeding"
      },
      {
       "t": "Serious skin reactions"
      },
      {
       "t": "Overdose from extra patches"
      }
     ],
     "answer": 1,
     "why": "This is ARIA, which can be fatal.",
     "whyNot": [
      "A cholinergic effect of the cholinesterase inhibitors.",
      "",
      "A label warning for galantamine.",
      "A medication error listed for rivastigmine."
     ],
     "from": [
      "lecanemab",
      "donanemab"
     ],
     "mk": "cg-mk-09"
    },
    {
     "id": "cg-q-02",
     "pool": "pre",
     "topic": "Uses: Cognitive enhancers and anti-amyloid drugs",
     "kind": "fact",
     "stem": "Which of these drugs is labelled for Parkinson disease dementia?",
     "options": [
      {
       "t": "Donepezil",
       "drug": "donepezil"
      },
      {
       "t": "Galantamine",
       "drug": "galantamine"
      },
      {
       "t": "Rivastigmine",
       "drug": "rivastigmine"
      },
      {
       "t": "Memantine",
       "drug": "memantine"
      }
     ],
     "answer": 2,
     "why": "The patch, capsules and solution are labelled for it, mild to moderate.",
     "whyNot": [
      "Labelled for Alzheimer dementia at all stages.",
      "Labelled for mild to moderate Alzheimer dementia.",
      "",
      "Labelled for moderate to severe Alzheimer dementia."
     ],
     "from": [
      "rivastigmine",
      "donepezil",
      "galantamine",
      "memantine"
     ],
     "mk": "cg-mk-01"
    },
    {
     "id": "cg-q-03",
     "pool": "pre",
     "topic": "Mechanism: Cognitive enhancers and anti-amyloid drugs",
     "kind": "fact",
     "stem": "How does memantine act?",
     "options": [
      {
       "t": "Inhibits cholinesterase"
      },
      {
       "t": "Clears amyloid plaque"
      },
      {
       "t": "Activates NMDA receptors"
      },
      {
       "t": "Blocks NMDA receptors"
      }
     ],
     "answer": 3,
     "why": "It is an uncompetitive NMDA-receptor antagonist.",
     "whyNot": [
      "That is donepezil, galantamine and rivastigmine.",
      "That is lecanemab and donanemab.",
      "It blocks this receptor; it does not switch it on.",
      ""
     ],
     "from": [
      "memantine",
      "donepezil",
      "lecanemab",
      "memantine-donepezil"
     ],
     "mk": "cg-mk-08"
    },
    {
     "id": "cg-q-04",
     "pool": "pre",
     "topic": "Interactions: Cognitive enhancers and anti-amyloid drugs",
     "kind": "fact",
     "stem": "Which of these is expected to raise memantine levels markedly?",
     "options": [
      {
       "t": "Alkaline urine"
      },
      {
       "t": "Taking it with food"
      },
      {
       "t": "Mild kidney disease"
      },
      {
       "t": "Adding donepezil"
      }
     ],
     "answer": 0,
     "why": "At urine pH 8 clearance falls about 80%.",
     "whyNot": [
      "",
      "Food has no effect on the combination capsule.",
      "Exposure rises only about 4%.",
      "No pharmacokinetic interaction with donepezil."
     ],
     "from": [
      "memantine",
      "memantine-donepezil"
     ],
     "mk": "cg-mk-08"
    },
    {
     "id": "cg-q-05",
     "pool": "pre",
     "topic": "Before starting: Cognitive enhancers and anti-amyloid drugs",
     "kind": "fact",
     "stem": "Which test do the labels call for before an anti-amyloid antibody?",
     "options": [
      {
       "t": "Urine pH"
      },
      {
       "t": "ApoE4 genotype"
      },
      {
       "t": "Serum drug level"
      },
      {
       "t": "Liver enzymes"
      }
     ],
     "answer": 1,
     "why": "Homozygotes have a higher risk of ARIA.",
     "whyNot": [
      "Urine pH risk factors matter for memantine.",
      "",
      "No drug-level test is listed for these antibodies.",
      "No liver test is listed; the antibodies were not studied in liver disease."
     ],
     "from": [
      "lecanemab",
      "donanemab"
     ],
     "mk": "cg-mk-09"
    },
    {
     "id": "cg-q-06",
     "pool": "post",
     "topic": "Stages: Cognitive enhancers and anti-amyloid drugs",
     "kind": "fact",
     "stem": "Which of these is labelled for mild to moderate Alzheimer dementia only, in all its forms?",
     "options": [
      {
       "t": "Donepezil",
       "drug": "donepezil"
      },
      {
       "t": "Rivastigmine",
       "drug": "rivastigmine"
      },
      {
       "t": "Galantamine",
       "drug": "galantamine"
      },
      {
       "t": "Memantine ER–donepezil",
       "drug": "memantine-donepezil"
      }
     ],
     "answer": 2,
     "why": "Galantamine tablets and ER capsules are labelled for mild to moderate.",
     "whyNot": [
      "Labelled for mild, moderate and severe.",
      "Its patch is labelled up to severe.",
      "",
      "Labelled for moderate to severe."
     ],
     "from": [
      "galantamine",
      "donepezil",
      "rivastigmine",
      "memantine-donepezil"
     ],
     "mk": "cg-mk-01"
    },
    {
     "id": "cg-q-07",
     "pool": "post",
     "topic": "Titration: Cognitive enhancers and anti-amyloid drugs",
     "kind": "case",
     "stem": "A woman starts donepezil 5 mg. When may the dose go to 10 mg?",
     "options": [
      {
       "t": "After 1 week"
      },
      {
       "t": "After 3 months"
      },
      {
       "t": "After 1 to 2 weeks"
      },
      {
       "t": "After 4 to 6 weeks"
      }
     ],
     "answer": 3,
     "why": "Slow steps limit the gut effects.",
     "whyNot": [
      "A trial used a 1-week step; the label says 4 to 6 weeks.",
      "3 months on 10 mg is the wait before 23 mg.",
      "2 weeks is the minimum capsule step for rivastigmine in Alzheimer disease; donepezil needs 4 to 6.",
      ""
     ],
     "from": [
      "donepezil",
      "rivastigmine"
     ],
     "mk": "cg-mk-02"
    },
    {
     "id": "cg-q-08",
     "pool": "post",
     "topic": "Heart rate: Cognitive enhancers and anti-amyloid drugs",
     "kind": "case",
     "stem": "A man on rivastigmine shows signs of bradycardia. What does the entry say about atenolol?",
     "options": [
      {
       "t": "Not recommended"
      },
      {
       "t": "Fine with the patch"
      },
      {
       "t": "Preferred blocker"
      },
      {
       "t": "Only levels change"
      }
     ],
     "answer": 0,
     "why": "Additive bradycardia and syncope.",
     "whyNot": [
      "",
      "Bradycardia and heart block are listed for rivastigmine as a whole.",
      "Atenolol and other cardioselective ones are named especially.",
      "The concern is additive slowing of the heart."
     ],
     "from": [
      "rivastigmine"
     ],
     "mk": "cg-mk-03"
    },
    {
     "id": "cg-q-09",
     "pool": "post",
     "topic": "Anticholinergics: Cognitive enhancers and anti-amyloid drugs",
     "kind": "fact",
     "stem": "Which of these work against a cholinesterase inhibitor?",
     "options": [
      {
       "t": "Neuromuscular blockers"
      },
      {
       "t": "Anticholinergic drugs"
      },
      {
       "t": "Cholinergic agonists"
      },
      {
       "t": "Anti-inflammatory drugs"
      }
     ],
     "answer": 1,
     "why": "They act in opposite directions on acetylcholine.",
     "whyNot": [
      "Their effect adds up with these drugs.",
      "",
      "Bethanechol adds to the cholinergic effect.",
      "NSAIDs add to the risk of GI bleeding."
     ],
     "from": [
      "donepezil",
      "galantamine",
      "rivastigmine",
      "memantine-donepezil"
     ],
     "mk": "cg-mk-04"
    },
    {
     "id": "cg-q-10",
     "pool": "post",
     "topic": "Donepezil 23 mg: Cognitive enhancers and anti-amyloid drugs",
     "kind": "fact",
     "stem": "Which side effect is clearly more common with donepezil 23 mg than with 10 mg?",
     "options": [
      {
       "t": "Headache"
      },
      {
       "t": "Muscle cramps"
      },
      {
       "t": "Nausea"
      },
      {
       "t": "Constipation"
      }
     ],
     "answer": 2,
     "why": "Nausea was 12% with 23 mg and 3% with 10 mg.",
     "whyNot": [
      "Listed for the patch; not the main 23 mg difference.",
      "Listed for 10 mg against placebo.",
      "",
      "Listed among memantine effects."
     ],
     "from": [
      "donepezil",
      "memantine"
     ],
     "mk": "cg-mk-05"
    },
    {
     "id": "cg-q-11",
     "pool": "post",
     "topic": "Kidney limit: Cognitive enhancers and anti-amyloid drugs",
     "kind": "case",
     "stem": "A man with CrCl 30 takes galantamine. What daily dose is generally not exceeded?",
     "options": [
      {
       "t": "24 mg a day"
      },
      {
       "t": "32 mg a day"
      },
      {
       "t": "8 mg a day"
      },
      {
       "t": "16 mg a day"
      }
     ],
     "answer": 3,
     "why": "CrCl 9 to 59 mL/min: generally not above 16 mg.",
     "whyNot": [
      "That is the usual extended-release maximum.",
      "32 mg was less well tolerated and no more effective.",
      "That is the extended-release starting dose.",
      ""
     ],
     "from": [
      "galantamine"
     ],
     "mk": "cg-mk-06"
    },
    {
     "id": "cg-q-12",
     "pool": "post",
     "topic": "Restart rule: Cognitive enhancers and anti-amyloid drugs",
     "kind": "case",
     "stem": "A woman has had no rivastigmine patch for 5 days. At what strength does she restart?",
     "options": [
      {
       "t": "4.6 mg/24 h"
      },
      {
       "t": "9.5 mg/24 h"
      },
      {
       "t": "13.3 mg/24 h"
      },
      {
       "t": "Two 4.6 patches"
      }
     ],
     "answer": 0,
     "why": "After more than 3 days off, restart at the lowest strength.",
     "whyNot": [
      "",
      "That is the effective dose in mild to moderate disease, reached again by titration.",
      "That is the top strength.",
      "Only one patch is worn at a time."
     ],
     "from": [
      "rivastigmine"
     ],
     "mk": "cg-mk-07"
    },
    {
     "id": "cg-q-13",
     "pool": "post",
     "topic": "Combination: Cognitive enhancers and anti-amyloid drugs",
     "kind": "fact",
     "stem": "Who is the fixed memantine and donepezil capsule labelled for?",
     "options": [
      {
       "t": "Mild to moderate, on no treatment"
      },
      {
       "t": "Moderate to severe, on donepezil 10 mg"
      },
      {
       "t": "Mild to moderate, on galantamine 16 mg"
      },
      {
       "t": "Parkinson dementia, on rivastigmine"
      }
     ],
     "answer": 1,
     "why": "Patients must be stabilised on donepezil 10 mg once a day.",
     "whyNot": [
      "Cholinesterase inhibitors such as galantamine are labelled there.",
      "",
      "The label asks for stability on donepezil, not galantamine.",
      "Rivastigmine is the drug labelled for Parkinson dementia."
     ],
     "from": [
      "memantine-donepezil",
      "galantamine",
      "rivastigmine"
     ],
     "mk": "cg-mk-08"
    },
    {
     "id": "cg-q-14",
     "pool": "post",
     "topic": "Who qualifies: Cognitive enhancers and anti-amyloid drugs",
     "kind": "fact",
     "stem": "For which patients are lecanemab and donanemab labelled?",
     "options": [
      {
       "t": "Severe disease, amyloid confirmed"
      },
      {
       "t": "Early disease, amyloid not tested"
      },
      {
       "t": "Early disease, amyloid confirmed"
      },
      {
       "t": "Any stage, if ApoE4 is positive"
      }
     ],
     "answer": 2,
     "why": "MCI or mild dementia with confirmed amyloid.",
     "whyNot": [
      "The labelled stages are MCI or mild dementia.",
      "Amyloid pathology must be confirmed.",
      "",
      "ApoE4 is a risk test, not the entry ticket."
     ],
     "from": [
      "lecanemab",
      "donanemab"
     ],
     "mk": "cg-mk-09"
    },
    {
     "id": "cg-q-15",
     "pool": "post",
     "topic": "Stroke mimic: Cognitive enhancers and anti-amyloid drugs",
     "kind": "case",
     "stem": "A woman on lecanemab has stroke-like symptoms. What must be thought of before a thrombolytic?",
     "options": [
      {
       "t": "Infusion reaction"
      },
      {
       "t": "Alkaline urine"
      },
      {
       "t": "Cholinergic crisis"
      },
      {
       "t": "ARIA as the cause"
      }
     ],
     "answer": 3,
     "why": "A fatal brain haemorrhage followed a thrombolytic; exclude ARIA first.",
     "whyNot": [
      "An infusion reaction, mostly at the first infusion; it is not the stroke mimic warned about.",
      "That matters for memantine levels.",
      "That is overdose of a cholinesterase inhibitor.",
      ""
     ],
     "from": [
      "lecanemab"
     ],
     "mk": "cg-mk-10"
    },
    {
     "id": "cg-q-16",
     "pool": "retest",
     "topic": "Nausea: Cognitive enhancers and anti-amyloid drugs",
     "kind": "fact",
     "stem": "What is true of the rivastigmine patch compared with the capsules?",
     "options": [
      {
       "t": "Much less nausea"
      },
      {
       "t": "Taken with meals"
      },
      {
       "t": "Worn twice a day"
      },
      {
       "t": "No skin problems"
      }
     ],
     "answer": 0,
     "why": "Capsules had nausea 47% against 12% on placebo; the 9.5 mg patch 7% against 5%.",
     "whyNot": [
      "",
      "The capsules are taken with meals.",
      "The patch is once a day; capsules are twice a day.",
      "Skin reactions at the patch site are listed."
     ],
     "from": [
      "rivastigmine"
     ],
     "mk": "cg-mk-02"
    },
    {
     "id": "cg-q-17",
     "pool": "retest",
     "topic": "Fainting: Cognitive enhancers and anti-amyloid drugs",
     "kind": "case",
     "stem": "A man on donepezil faints twice. Which of its effects must be checked for?",
     "options": [
      {
       "t": "Brain oedema (ARIA)"
      },
      {
       "t": "Slow pulse or block"
      },
      {
       "t": "Kidney stone disease"
      },
      {
       "t": "Alkaline urine"
      }
     ],
     "answer": 1,
     "why": "Bradycardia, heart block and syncope are listed.",
     "whyNot": [
      "ARIA goes with the anti-amyloid antibodies.",
      "",
      "Not listed for any drug in this lesson.",
      "That raises memantine levels."
     ],
     "from": [
      "donepezil",
      "lecanemab",
      "memantine"
     ],
     "mk": "cg-mk-03"
    },
    {
     "id": "cg-q-18",
     "pool": "retest",
     "topic": "Surgery: Cognitive enhancers and anti-amyloid drugs",
     "kind": "case",
     "stem": "A woman on donepezil needs surgery. With which drug may the effect add up?",
     "options": [
      {
       "t": "Metoclopramide"
      },
      {
       "t": "Ketamine"
      },
      {
       "t": "Succinylcholine"
      },
      {
       "t": "Digoxin"
      }
     ],
     "answer": 2,
     "why": "Tell the anaesthetist before surgery.",
     "whyNot": [
      "The listed concern is with rivastigmine: movement side effects.",
      "An NMDA antagonist: caution with memantine.",
      "",
      "Heart block was seen with it and galantamine."
     ],
     "from": [
      "donepezil",
      "memantine-donepezil"
     ],
     "mk": "cg-mk-04"
    },
    {
     "id": "cg-q-19",
     "pool": "retest",
     "topic": "Skin: Cognitive enhancers and anti-amyloid drugs",
     "kind": "fact",
     "stem": "Which of these lists serious skin reactions as a label warning?",
     "options": [
      {
       "t": "Donepezil",
       "drug": "donepezil"
      },
      {
       "t": "Memantine",
       "drug": "memantine"
      },
      {
       "t": "Lecanemab",
       "drug": "lecanemab"
      },
      {
       "t": "Galantamine",
       "drug": "galantamine"
      }
     ],
     "answer": 3,
     "why": "Stop at the first sign of a rash, unless it is clearly not from the drug.",
     "whyNot": [
      "Its skin item is application-site reactions with the patch.",
      "It lists Stevens-Johnson syndrome among post-marketing reports, not as a label warning.",
      "Its listed reactions are infusion reactions and allergy; its box is about ARIA.",
      ""
     ],
     "from": [
      "galantamine",
      "donepezil",
      "memantine",
      "lecanemab"
     ],
     "mk": "cg-mk-06"
    },
    {
     "id": "cg-q-20",
     "pool": "retest",
     "topic": "Kidney: Cognitive enhancers and anti-amyloid drugs",
     "kind": "fact",
     "stem": "What is the immediate-release memantine target with CrCl 5 to 29?",
     "options": [
      {
       "t": "5 mg twice a day"
      },
      {
       "t": "10 mg twice a day"
      },
      {
       "t": "14 mg twice a day"
      },
      {
       "t": "28 mg once a day"
      }
     ],
     "answer": 0,
     "why": "Severe renal impairment lowers the target.",
     "whyNot": [
      "",
      "That is the usual target.",
      "14 mg is the ER target, once a day.",
      "That is the usual ER target."
     ],
     "from": [
      "memantine"
     ],
     "mk": "cg-mk-08"
    },
    {
     "id": "cg-q-21",
     "pool": "retest",
     "topic": "Patch site: Cognitive enhancers and anti-amyloid drugs",
     "kind": "fact",
     "stem": "How long before the same rivastigmine patch spot is used again?",
     "options": [
      {
       "t": "1 day"
      },
      {
       "t": "14 days"
      },
      {
       "t": "3 days"
      },
      {
       "t": "7 days"
      }
     ],
     "answer": 1,
     "why": "Rotate sites.",
     "whyNot": [
      "A new patch goes on each day, but on another spot.",
      "",
      "3 days is the limit in the restart rule.",
      "7 days is how often the donepezil patch is changed."
     ],
     "from": [
      "rivastigmine",
      "donepezil"
     ],
     "mk": "cg-mk-07"
    },
    {
     "id": "cg-q-22",
     "pool": "retest",
     "topic": "MRI: Cognitive enhancers and anti-amyloid drugs",
     "kind": "fact",
     "stem": "Before which donanemab infusions is a routine MRI done, after the baseline?",
     "options": [
      {
       "t": "1, 2, 3 and 6"
      },
      {
       "t": "3 and 5 only"
      },
      {
       "t": "2, 3, 4 and 7"
      },
      {
       "t": "1, 2, 3 and 4"
      }
     ],
     "answer": 2,
     "why": "An MRI is also done for any symptoms.",
     "whyNot": [
      "These are the lecanemab months.",
      "The lecanemab 1-month MRI is before the 3rd IV or 5th SC dose.",
      "",
      "Infusions 1 to 3 are the step-up doses; the routine MRIs are before 2, 3, 4 and 7."
     ],
     "from": [
      "lecanemab",
      "donanemab"
     ],
     "mk": "cg-mk-10"
    },
    {
     "id": "cg-q-23",
     "pool": "retest",
     "topic": "Stopping: Cognitive enhancers and anti-amyloid drugs",
     "kind": "fact",
     "stem": "Which drug may be stopped once amyloid PET shows plaque is minimal?",
     "options": [
      {
       "t": "Lecanemab",
       "drug": "lecanemab"
      },
      {
       "t": "Memantine",
       "drug": "memantine"
      },
      {
       "t": "Galantamine",
       "drug": "galantamine"
      },
      {
       "t": "Donanemab",
       "drug": "donanemab"
      }
     ],
     "answer": 3,
     "why": "The label says to consider stopping.",
     "whyNot": [
      "After 18 months it is continued or moved to maintenance.",
      "Not an amyloid-clearing drug; PET does not guide it.",
      "Not an amyloid-clearing drug; PET does not guide it.",
      ""
     ],
     "from": [
      "donanemab",
      "lecanemab",
      "memantine",
      "galantamine"
     ],
     "mk": "cg-mk-09"
    }
   ],
   "monitoring": {
    "status": "reviewed",
    "reviewed": "2026-12-27",
    "tracks": [
     {
      "id": "chei",
      "label": "Cholinesterase inhibitors",
      "title": "Cholinesterase inhibitors: gut, heart and bleeding",
      "steps": [
       {
        "when": "Before starting",
        "what": "Heart rhythm problems, fainting, **beta-blockers** and other drugs that slow the heart (such as digoxin), QT risk and QT-prolonging drugs (reported with all three; UK labels warn for donepezil and galantamine), **ulcer** history, NSAIDs, asthma or COPD, seizures, urinary obstruction; **anticholinergic** drugs; hypersensitivity (carbamates for rivastigmine; piperidine derivatives for donepezil); for galantamine, **kidney and liver** function"
       },
       {
        "when": "During titration",
        "what": "**Nausea, vomiting**, appetite, **weight** and fluid intake"
       },
       {
        "when": "At each review",
        "what": "**Pulse**; fainting, dizziness and **falls**; **ECG** if heart disease, QT risk or bradycardia"
       },
       {
        "when": "Throughout",
        "what": "**Black stools** or anaemia, especially with NSAIDs or past ulcer"
       },
       {
        "when": "Rash on galantamine",
        "what": "**Stop at the first sign** unless clearly not from the drug. Suspected serious reaction: do not restart; urgent senior review"
       },
       {
        "when": "Before surgery",
        "what": "**Tell the anaesthetist**"
       },
       {
        "when": "Laboratory tests",
        "what": "No laboratory monitoring required by the donepezil, galantamine or rivastigmine labels"
       }
      ],
      "from": [
       "donepezil",
       "galantamine",
       "rivastigmine",
       "memantine-donepezil"
      ]
     },
     {
      "id": "patch",
      "label": "Rivastigmine patch",
      "title": "Rivastigmine patch: one patch, healthy skin",
      "steps": [
       {
        "when": "Before starting",
        "what": "Past **allergic-type patch reaction** or carbamate hypersensitivity (contraindications)"
       },
       {
        "when": "Each day",
        "what": "**Remove the old patch** first; only **one patch** on; a caregiver checks"
       },
       {
        "when": "Skin",
        "what": "Rotate sites; do not reuse a spot for **14 days**; watch for reactions"
       },
       {
        "when": "Titration and 13.3 mg/24 h",
        "what": "**Nausea, vomiting**, weight and hydration"
       },
       {
        "when": "Mild to moderate liver impairment",
        "what": "Consider **4.6 mg/24 h** to start and for maintenance; no data if severe"
       },
       {
        "when": "Under 50 kg",
        "what": "Titrate carefully; consider **4.6 mg/24 h** if toxicity appears"
       },
       {
        "when": "Overdose",
        "what": "**Remove every patch**. With symptoms it is an emergency: **call for senior help**. No new patch for at least 24 hours, even if well"
       }
      ],
      "from": [
       "rivastigmine"
      ]
     },
     {
      "id": "mem",
      "label": "Memantine",
      "title": "Memantine: kidneys and urine pH",
      "steps": [
       {
        "when": "Before starting",
        "what": "**Creatinine clearance** (Cockcroft-Gault) to choose the target dose"
       },
       {
        "when": "CrCl 30 to 49",
        "what": "US: no change. UK: 10 mg a day, up to 20 mg after at least 7 days if tolerated"
       },
       {
        "when": "CrCl under 5 or on dialysis",
        "what": "No labelled dose: get **senior advice**"
       },
       {
        "when": "At each review",
        "what": "New **confusion**, dizziness or falls; **seizure** history"
       },
       {
        "when": "Urine pH",
        "what": "Severe UTI, renal tubular acidosis, diet change, **alkalinising drugs**"
       },
       {
        "when": "Laboratory tests",
        "what": "No laboratory monitoring required by the label"
       }
      ],
      "from": [
       "memantine"
      ]
     },
     {
      "id": "abstart",
      "label": "Antibody: before the first dose",
      "title": "Anti-amyloid antibodies: before the first dose",
      "head": [
       "Check",
       "What is needed"
      ],
      "steps": [
       {
        "when": "Stage",
        "what": "**MCI or mild dementia**"
       },
       {
        "when": "Amyloid",
        "what": "**Confirmed** amyloid pathology"
       },
       {
        "when": "Gene test",
        "what": "**ApoE4** status, with counselling. EU: not used with two copies"
       },
       {
        "when": "Scan",
        "what": "**Recent baseline MRI**"
       },
       {
        "when": "Medicines",
        "what": "**Anticoagulants** and other antithrombotics: great or extra caution (US labels). **EU: do not start** on an anticoagulant"
       },
       {
        "when": "Lecanemab trial exclusions",
        "what": "More than 4 microhaemorrhages, prior haemorrhage over 1 cm, superficial siderosis, vasogenic oedema, aneurysm or vascular malformation. The EU contraindicates several of these MRI findings"
       },
       {
        "when": "Allergy",
        "what": "**Contraindicated** after serious hypersensitivity to the drug or its excipients"
       }
      ],
      "from": [
       "lecanemab",
       "donanemab"
      ]
     },
     {
      "id": "aria",
      "label": "MRI and ARIA",
      "title": "Anti-amyloid MRI schedule and ARIA",
      "head": [
       "When or what",
       "What to do"
      ],
      "steps": [
       {
        "when": "Lecanemab (US label)",
        "what": "MRI at **1, 2, 3 and 6 months** (1 month: before the 3rd IV or 5th SC dose), reviewed before the next dose; extra vigilance in the **first 14 weeks**"
       },
       {
        "when": "Donanemab (US label)",
        "what": "MRI before infusions **2, 3, 4 and 7**; extra vigilance in the **first 24 weeks**"
       },
       {
        "when": "Headache, confusion, vision change, dizziness, nausea, gait difficulty, focal signs or seizure",
        "what": "**Urgent review and MRI**. Seizure or status epilepticus is an emergency: call for senior help"
       },
       {
        "when": "ARIA-E",
        "what": "Continue if asymptomatic and mild on MRI (mild symptoms: clinical judgment); **suspend** if MRI or symptoms are moderate or severe. Resume only after MRI resolution and symptoms gone"
       },
       {
        "when": "ARIA-H",
        "what": "Continue only if asymptomatic and mild; otherwise **suspend**. Resume only when stable and symptoms gone. Severe: also decide whether to stop for good"
       },
       {
        "when": "Haemorrhage over 1 cm",
        "what": "**Suspend**, then decide on stopping"
       },
       {
        "when": "Infusion reaction",
        "what": "**Slow or stop**; consider premedication"
       },
       {
        "when": "EU rules: MRI",
        "what": "Lecanemab: before the 3rd, 5th, 7th and 14th infusions. Donanemab: before 2, 3, 4 and 7, plus before the 12th in ApoE4 heterozygotes or after earlier ARIA"
       },
       {
        "when": "EU rules: stopping",
        "what": "Lecanemab: at moderate Alzheimer disease. Donanemab: once plaque is cleared, never beyond 18 months. EU rules for stopping after ARIA are also stricter: see the study guide"
       }
      ],
      "from": [
       "lecanemab",
       "donanemab"
      ]
     },
     {
      "id": "stop",
      "label": "Interruptions and stopping",
      "title": "Missed doses, restarts and stopping",
      "head": [
       "Drug",
       "What the entry says"
      ],
      "steps": [
       {
        "when": "Galantamine",
        "what": "Stopped for **more than 3 days**: restart at the lowest dose"
       },
       {
        "when": "Rivastigmine",
        "what": "3 days or fewer: same or lower dose. **More than 3 days**: 4.6 mg/24 h or 1.5 mg twice a day, then retitrate"
       },
       {
        "when": "Donepezil patch",
        "what": "Missed or fallen off: new patch at once, then change 7 days later"
       },
       {
        "when": "Fixed combination",
        "what": "Missed dose: next one as scheduled; **never double**"
       },
       {
        "when": "Lecanemab",
        "what": "Missed IV: as soon as possible. Missed SC: within 6 days, then the usual day"
       },
       {
        "when": "Donanemab",
        "what": "Missed: same dose as soon as possible, then every 4 weeks. **Consider stopping** when PET shows minimal plaque"
       }
      ],
      "from": [
       "galantamine",
       "rivastigmine",
       "donepezil",
       "memantine-donepezil",
       "lecanemab",
       "donanemab"
      ]
     }
    ],
    "questions": [
     {
      "id": "cg-mon-1",
      "pool": "part",
      "topic": "Monitoring: Cognitive enhancers and anti-amyloid drugs",
      "kind": "fact",
      "stem": "After the baseline, when are lecanemab MRIs done?",
      "options": [
       {
        "t": "Months 3, 6, 9 and 12"
       },
       {
        "t": "Months 1, 2, 3 and 6"
       },
       {
        "t": "Months 6, 12 and 18"
       },
       {
        "t": "Only with new symptoms"
       }
      ],
      "answer": 1,
      "why": "At 1, 2, 3 and 6 months, and urgently for symptoms.",
      "whyNot": [
       "",
       "",
       "",
       ""
      ],
      "from": [
       "lecanemab"
      ]
     },
     {
      "id": "cg-mon-2",
      "pool": "part",
      "topic": "Monitoring: Cognitive enhancers and anti-amyloid drugs",
      "kind": "fact",
      "stem": "For how long does the donanemab entry ask for extra ARIA vigilance?",
      "options": [
       {
        "t": "First 14 weeks"
       },
       {
        "t": "First 4 weeks"
       },
       {
        "t": "First 24 weeks"
       },
       {
        "t": "First 18 months"
       }
      ],
      "answer": 2,
      "why": "24 weeks for donanemab; 14 weeks is the lecanemab figure.",
      "whyNot": [
       "",
       "",
       "",
       ""
      ],
      "from": [
       "donanemab",
       "lecanemab"
      ]
     },
     {
      "id": "cg-mon-3",
      "pool": "part",
      "topic": "Monitoring: Cognitive enhancers and anti-amyloid drugs",
      "kind": "case",
      "stem": "A man on donepezil is seen for review. Which check is listed?",
      "options": [
       {
        "t": "Urine pH and drug level"
       },
       {
        "t": "ApoE4 and amyloid scan"
       },
       {
        "t": "Weekly blood counts"
       },
       {
        "t": "Pulse and fainting"
       }
      ],
      "answer": 3,
      "why": "Heart rate, and ask about fainting, dizziness or falls.",
      "whyNot": [
       "",
       "",
       "",
       ""
      ],
      "from": [
       "donepezil"
      ]
     },
     {
      "id": "cg-mon-4",
      "pool": "part",
      "topic": "Monitoring: Cognitive enhancers and anti-amyloid drugs",
      "kind": "fact",
      "stem": "What should a caregiver check with a rivastigmine patch?",
      "options": [
       {
        "t": "Only one patch is on"
       },
       {
        "t": "The patch site is shaved"
       },
       {
        "t": "The patch is cut to size"
       },
       {
        "t": "Lotion is under the patch"
       }
      ],
      "answer": 0,
      "why": "Extra patches have caused overdose.",
      "whyNot": [
       "",
       "",
       "",
       ""
      ],
      "from": [
       "rivastigmine"
      ]
     },
     {
      "id": "cg-mon-5",
      "pool": "part",
      "topic": "Monitoring: Cognitive enhancers and anti-amyloid drugs",
      "kind": "fact",
      "stem": "What is used to choose the memantine target dose?",
      "options": [
       {
        "t": "Liver enzyme levels"
       },
       {
        "t": "Creatinine clearance"
       },
       {
        "t": "Serum memantine level"
       },
       {
        "t": "ApoE4 genotype result"
       }
      ],
      "answer": 1,
      "why": "Severe renal impairment lowers the target.",
      "whyNot": [
       "",
       "",
       "",
       ""
      ],
      "from": [
       "memantine"
      ]
     },
     {
      "id": "cg-mon-6",
      "pool": "part",
      "topic": "Monitoring: Cognitive enhancers and anti-amyloid drugs",
      "kind": "case",
      "stem": "A woman on galantamine develops a rash. What does the entry advise?",
      "options": [
       {
        "t": "Raise the dose"
       },
       {
        "t": "Carry on as before"
       },
       {
        "t": "Stop and review"
       },
       {
        "t": "Add a second drug"
       }
      ],
      "answer": 2,
      "why": "Serious skin reactions are a label warning.",
      "whyNot": [
       "",
       "",
       "",
       ""
      ],
      "from": [
       "galantamine"
      ]
     }
    ]
   },
   "interactions": {
    "status": "reviewed",
    "reviewed": "2026-12-27",
    "lead": "The pairs worth knowing by heart. Every drug page has its own list.",
    "pairs": [
     {
      "a": "Donepezil, galantamine or rivastigmine (also the fixed capsule)",
      "b": "anticholinergic drugs",
      "text": "They **work against each other**. With rivastigmine, not recommended unless necessary.",
      "dir": "risk",
      "from": [
       "donepezil",
       "galantamine",
       "rivastigmine",
       "memantine-donepezil"
      ]
     },
     {
      "a": "Cholinesterase inhibitors",
      "b": "succinylcholine-type muscle relaxants",
      "text": "Effects **add up**. Tell the anaesthetist before surgery.",
      "dir": "risk",
      "from": [
       "donepezil",
       "galantamine",
       "rivastigmine",
       "memantine-donepezil"
      ]
     },
     {
      "a": "Cholinesterase inhibitors",
      "b": "bethanechol and other cholinergic drugs",
      "text": "Cholinergic effects **add up**. With rivastigmine, not recommended unless necessary. The galantamine entry includes other cholinesterase inhibitors.",
      "dir": "risk",
      "from": [
       "donepezil",
       "galantamine",
       "rivastigmine",
       "memantine-donepezil"
      ]
     },
     {
      "a": "Cholinesterase inhibitors",
      "b": "NSAIDs",
      "text": "More risk of **ulcer and GI bleeding**.",
      "dir": "risk",
      "from": [
       "donepezil",
       "galantamine",
       "rivastigmine",
       "memantine-donepezil"
      ]
     },
     {
      "a": "Rivastigmine",
      "b": "beta-blockers, especially atenolol and other cardioselective ones",
      "text": "**Bradycardia and syncope** add up. Not recommended when there are signs of bradycardia.",
      "dir": "risk",
      "from": [
       "rivastigmine"
      ]
     },
     {
      "a": "Donepezil, galantamine or the fixed capsule",
      "b": "beta-blockers",
      "text": "**Slowing of the heart** can add up (UK labels). Check the pulse and ask about fainting. Galantamine: also digoxin, some calcium channel blockers and amiodarone.",
      "dir": "risk",
      "from": [
       "donepezil",
       "galantamine",
       "memantine-donepezil"
      ]
     },
     {
      "a": "Donepezil (also the fixed capsule) or galantamine",
      "b": "drugs that can cause torsade de pointes, such as some antiarrhythmics, antipsychotics and macrolides",
      "text": "**QT risk** (UK labels): caution, and consider an ECG.",
      "dir": "risk",
      "from": [
       "donepezil",
       "galantamine",
       "memantine-donepezil"
      ]
     },
     {
      "a": "Rivastigmine",
      "b": "metoclopramide",
      "text": "**Not recommended**: extrapyramidal effects add up.",
      "dir": "no",
      "from": [
       "rivastigmine"
      ]
     },
     {
      "a": "Galantamine",
      "b": "digoxin",
      "text": "**Heart block** was seen in one patient on both. Levels showed no meaningful change.",
      "dir": "risk",
      "from": [
       "galantamine"
      ]
     },
     {
      "a": "Galantamine",
      "b": "CYP2D6 inhibitors such as fluoxetine or paroxetine",
      "text": "Exposure **rises**: clearance falls 25 to 33% with several; paroxetine raised bioavailability about 40%.",
      "dir": "up",
      "from": [
       "galantamine"
      ]
     },
     {
      "a": "Galantamine",
      "b": "ketoconazole, erythromycin or cimetidine",
      "text": "Exposure **rises**: about 30%, 10% and 16%.",
      "dir": "up",
      "from": [
       "galantamine"
      ]
     },
     {
      "a": "Donepezil (also the fixed capsule)",
      "b": "CYP3A or CYP2D6 inhibitors",
      "text": "Levels **can rise**. Ketoconazole raised exposure 36%.",
      "dir": "up",
      "from": [
       "donepezil",
       "memantine-donepezil"
      ]
     },
     {
      "a": "Donepezil (also the fixed capsule)",
      "b": "inducers such as carbamazepine, phenytoin or rifampin",
      "text": "Levels **can fall**.",
      "dir": "down",
      "from": [
       "donepezil",
       "memantine-donepezil"
      ]
     },
     {
      "a": "Memantine",
      "b": "urine alkalinisers (acetazolamide, sodium bicarbonate)",
      "text": "Levels **rise**: clearance falls about 80% at urine pH 8.",
      "dir": "up",
      "from": [
       "memantine",
       "memantine-donepezil"
      ]
     },
     {
      "a": "Memantine",
      "b": "amantadine, ketamine or dextromethorphan",
      "text": "Other NMDA antagonists: **use caution**.",
      "dir": "risk",
      "from": [
       "memantine",
       "memantine-donepezil"
      ]
     },
     {
      "a": "Lecanemab or donanemab",
      "b": "anticoagulants, antiplatelets or thrombolytics",
      "text": "**Brain haemorrhage** risk. US labels: great or extra caution; fatal haemorrhage has followed thrombolytics. **EU: do not start on an anticoagulant**, and avoid thrombolytics unless the need is immediately life-threatening with no alternative.",
      "dir": "risk",
      "from": [
       "lecanemab",
       "donanemab"
      ]
     }
    ],
    "questions": [
     {
      "id": "cg-int-1",
      "pool": "part",
      "topic": "Interactions: Cognitive enhancers and anti-amyloid drugs",
      "kind": "case",
      "stem": "A man on memantine starts acetazolamide. What happens to memantine clearance?",
      "options": [
       {
        "t": "It rises"
       },
       {
        "t": "It falls"
       },
       {
        "t": "It is unchanged"
       },
       {
        "t": "It doubles"
       }
      ],
      "answer": 1,
      "why": "Alkaline urine cuts clearance, by about 80% at pH 8.",
      "whyNot": [
       "",
       "",
       "",
       ""
      ],
      "from": [
       "memantine"
      ]
     },
     {
      "id": "cg-int-2",
      "pool": "part",
      "topic": "Interactions: Cognitive enhancers and anti-amyloid drugs",
      "kind": "case",
      "stem": "A woman on galantamine starts paroxetine. What is expected?",
      "options": [
       {
        "t": "Exposure falls"
       },
       {
        "t": "No change at all"
       },
       {
        "t": "Exposure rises"
       },
       {
        "t": "Effect is blocked"
       }
      ],
      "answer": 2,
      "why": "Paroxetine raised bioavailability about 40%.",
      "whyNot": [
       "",
       "",
       "",
       ""
      ],
      "from": [
       "galantamine"
      ]
     },
     {
      "id": "cg-int-3",
      "pool": "part",
      "topic": "Interactions: Cognitive enhancers and anti-amyloid drugs",
      "kind": "fact",
      "stem": "What can carbamazepine do to donepezil levels?",
      "options": [
       {
        "t": "Raise them"
       },
       {
        "t": "Keep them"
       },
       {
        "t": "Double them"
       },
       {
        "t": "Lower them"
       }
      ],
      "answer": 3,
      "why": "CYP3A inducers can lower donepezil.",
      "whyNot": [
       "",
       "",
       "",
       ""
      ],
      "from": [
       "donepezil"
      ]
     },
     {
      "id": "cg-int-4",
      "pool": "part",
      "topic": "Interactions: Cognitive enhancers and anti-amyloid drugs",
      "kind": "fact",
      "stem": "What does the rivastigmine entry say about metoclopramide?",
      "options": [
       {
        "t": "Not recommended"
       },
       {
        "t": "No interaction"
       },
       {
        "t": "Preferred choice"
       },
       {
        "t": "Halve the patch"
       }
      ],
      "answer": 0,
      "why": "Movement side effects add up.",
      "whyNot": [
       "",
       "",
       "",
       ""
      ],
      "from": [
       "rivastigmine"
      ]
     },
     {
      "id": "cg-int-5",
      "pool": "part",
      "topic": "Interactions: Cognitive enhancers and anti-amyloid drugs",
      "kind": "fact",
      "stem": "Which of these is named as not recommended with rivastigmine unless necessary?",
      "options": [
       {
        "t": "Warfarin"
       },
       {
        "t": "Oxybutynin"
       },
       {
        "t": "Diazepam"
       },
       {
        "t": "Fluoxetine"
       }
      ],
      "answer": 1,
      "why": "It is anticholinergic. No pharmacokinetic interaction was seen with the other three.",
      "whyNot": [
       "",
       "",
       "",
       ""
      ],
      "from": [
       "rivastigmine"
      ]
     },
     {
      "id": "cg-int-6",
      "pool": "part",
      "topic": "Interactions: Cognitive enhancers and anti-amyloid drugs",
      "kind": "case",
      "stem": "A man on an anticoagulant is being considered for lecanemab. What does the US label say?",
      "options": [
       {
        "t": "Contraindicated"
       },
       {
        "t": "No added risk"
       },
       {
        "t": "Use great caution"
       },
       {
        "t": "Halve the dose"
       }
      ],
      "answer": 2,
      "why": "Haemorrhage over 1 cm was seen in 2.5% of those on anticoagulants in the trial. The EU is stricter: starting it in someone on an anticoagulant is contraindicated.",
      "whyNot": [
       "",
       "",
       "",
       ""
      ],
      "from": [
       "lecanemab"
      ]
     }
    ]
   },
   "special": {
    "status": "reviewed",
    "reviewed": "2026-12-27",
    "cols": [
     {
      "id": "kidney",
      "label": "Kidney",
      "shared": "No specific advice does not mean no risk. Read the entry.",
      "cats": [
       {
        "label": "Lower maximum or target; galantamine not recommended at very low clearance",
        "drugs": {
         "galantamine": "Maximum 16 mg a day at CrCl 9 to 59; not recommended under 9",
         "memantine": "CrCl 5 to 29: target 5 mg twice a day or 14 mg ER; UK also lowers it at 30 to 49",
         "memantine-donepezil": "CrCl 5 to 29: maximum 14/10 mg"
        }
       },
       {
        "label": "Lower doses may be all that is tolerated",
        "drugs": {
         "rivastigmine": "Capsules, moderate to severe impairment; no patch study"
        }
       },
       {
        "label": "No dose change stated",
        "drugs": {
         "donepezil": "Clearance no different in 11 patients with CrCl under 18"
        }
       },
       {
        "label": "Not studied",
        "drugs": {
         "lecanemab": "Not expected to be cleared by the kidneys",
         "donanemab": "Not renally cleared"
        }
       }
      ]
     },
     {
      "id": "liver",
      "label": "Liver",
      "shared": "No specific advice does not mean no risk. Read the entry.",
      "cats": [
       {
        "label": "Not recommended if severe",
        "drugs": {
         "galantamine": "Moderate: maximum 16 mg a day"
        }
       },
       {
        "label": "Lower dose to consider",
        "drugs": {
         "rivastigmine": "Mild to moderate: consider the 4.6 mg/24 h patch; severe: no data"
        }
       },
       {
        "label": "No change if mild or moderate; severe not studied",
        "drugs": {
         "memantine": "Severe: use caution",
         "memantine-donepezil": ""
        }
       },
       {
        "label": "No dose change stated",
        "drugs": {
         "donepezil": "Clearance 20% lower in alcoholic cirrhosis"
        }
       },
       {
        "label": "Not studied",
        "drugs": {
         "lecanemab": "Not expected to be metabolised by the liver",
         "donanemab": "Not hepatically cleared"
        }
       }
      ]
     },
     {
      "id": "older",
      "label": "Older adults",
      "shared": "The rows group what each entry says about age. No difference seen is not the same as no risk.",
      "cats": [
       {
        "label": "Low body weight matters",
        "drugs": {
         "donepezil": "No important age difference; under 55 kg on 23 mg: more side effects and dropouts",
         "rivastigmine": "No overall age difference; low weight raises exposure"
        }
       },
       {
        "label": "Trial ages given; no age advice stated",
        "drugs": {
         "galantamine": "Trial average 75",
         "memantine": "Trial average about 76"
        }
       },
       {
        "label": "No age difference reported",
        "drugs": {
         "memantine-donepezil": "In most side effects",
         "lecanemab": "Most trial patients 65 or older",
         "donanemab": "Trial mean age 73"
        }
       }
      ]
     },
     {
      "id": "children",
      "label": "Under 18",
      "cats": [
       {
        "label": "Not recommended",
        "drugs": {
         "rivastigmine": "Not established"
        }
       },
       {
        "label": "Not established",
        "drugs": {
         "donepezil": "",
         "galantamine": "",
         "memantine": "Autism trials showed no benefit",
         "memantine-donepezil": "Memantine failed in autism trials",
         "lecanemab": "",
         "donanemab": ""
        }
       }
      ]
     },
     {
      "id": "pregnancy",
      "label": "Pregnancy",
      "shared": "Read the full entry before drawing any conclusion. None of these entries reports adequate human data.",
      "cats": [
       {
        "label": "No or too few human data",
        "drugs": {
         "donepezil": "More rat stillbirths with late dosing",
         "galantamine": "Animal developmental toxicity near or above the clinical dose",
         "rivastigmine": "No adequate human data; no embryo-fetal effects in rats or rabbits, tested only to 2 and 4 times the human dose",
         "memantine": "Rat fetal effects above the human dose",
         "memantine-donepezil": "Some animal fetal effects above the human dose",
         "lecanemab": "No data",
         "donanemab": "No data"
        }
       }
      ]
     }
    ]
   },
   "cases": {
    "status": "reviewed",
    "reviewed": "2026-12-27",
    "note": "A study question about drug profiles. It is not a treatment recommendation.",
    "questions": [
     {
      "id": "cg-case-01",
      "pool": "part",
      "topic": "Profiles: Cognitive enhancers and anti-amyloid drugs",
      "kind": "case",
      "stem": "Looking only at GI effects in the app's profiles, which of these four is rated highest?",
      "options": [
       {
        "t": "Memantine",
        "drug": "memantine"
       },
       {
        "t": "Lecanemab",
        "drug": "lecanemab"
       },
       {
        "t": "Donanemab",
        "drug": "donanemab"
       },
       {
        "t": "Donepezil",
        "drug": "donepezil"
       }
      ],
      "answer": 3,
      "why": "**Donepezil** is rated high for GI effects. Weight and food intake are followed with it.",
      "whyNot": [
       "Rated low.",
       "Rated none or minimal.",
       "Rated none or minimal.",
       ""
      ],
      "cmp": "gi",
      "from": [
       "memantine",
       "lecanemab",
       "donanemab",
       "donepezil"
      ]
     },
     {
      "id": "cg-case-02",
      "pool": "part",
      "topic": "Profiles: Cognitive enhancers and anti-amyloid drugs",
      "kind": "case",
      "stem": "Looking only at GI effects in the app's profiles, which of these four is rated lowest?",
      "options": [
       {
        "t": "Donepezil",
        "drug": "donepezil"
       },
       {
        "t": "Galantamine",
        "drug": "galantamine"
       },
       {
        "t": "Memantine",
        "drug": "memantine"
       },
       {
        "t": "Rivastigmine",
        "drug": "rivastigmine"
       }
      ],
      "answer": 2,
      "why": "**Memantine** is rated low for GI effects. Low is not none: vomiting and constipation are still listed.",
      "whyNot": [
       "Rated high.",
       "Rated high.",
       "",
       "Rated high."
      ],
      "cmp": "gi",
      "from": [
       "donepezil",
       "galantamine",
       "memantine",
       "rivastigmine"
      ]
     },
     {
      "id": "cg-case-03",
      "pool": "part",
      "topic": "Profiles: Cognitive enhancers and anti-amyloid drugs",
      "kind": "case",
      "stem": "Looking only at GI effects in the app's profiles, which of these four is rated lowest?",
      "options": [
       {
        "t": "Memantine ER–donepezil",
        "drug": "memantine-donepezil"
       },
       {
        "t": "Lecanemab",
        "drug": "lecanemab"
       },
       {
        "t": "Donepezil",
        "drug": "donepezil"
       },
       {
        "t": "Rivastigmine",
        "drug": "rivastigmine"
       }
      ],
      "answer": 1,
      "why": "**Lecanemab** is rated none or minimal for GI effects. It has its own boxed warning, for ARIA.",
      "whyNot": [
       "Rated moderate.",
       "",
       "Rated high.",
       "Rated high."
      ],
      "cmp": "gi",
      "from": [
       "memantine-donepezil",
       "lecanemab",
       "donepezil",
       "rivastigmine"
      ]
     },
     {
      "id": "cg-case-04",
      "pool": "part",
      "topic": "Profiles: Cognitive enhancers and anti-amyloid drugs",
      "kind": "case",
      "stem": "Looking only at bradycardia or syncope in the app's profiles, which of these four is rated lowest?",
      "options": [
       {
        "t": "Donanemab",
        "drug": "donanemab"
       },
       {
        "t": "Donepezil",
        "drug": "donepezil"
       },
       {
        "t": "Galantamine",
        "drug": "galantamine"
       },
       {
        "t": "Rivastigmine",
        "drug": "rivastigmine"
       }
      ],
      "answer": 0,
      "why": "**Donanemab** is rated none or minimal for bradycardia or syncope. This says nothing about its other dangers: it is boxed for ARIA.",
      "whyNot": [
       "",
       "Rated moderate.",
       "Rated moderate.",
       "Rated moderate."
      ],
      "cmp": "cardiac",
      "from": [
       "donanemab",
       "donepezil",
       "galantamine",
       "rivastigmine"
      ]
     },
     {
      "id": "cg-case-05",
      "pool": "part",
      "topic": "Profiles: Cognitive enhancers and anti-amyloid drugs",
      "kind": "case",
      "stem": "Looking only at bradycardia or syncope in the app's profiles, which of these four is rated lowest?",
      "options": [
       {
        "t": "Donepezil",
        "drug": "donepezil"
       },
       {
        "t": "Rivastigmine",
        "drug": "rivastigmine"
       },
       {
        "t": "Memantine ER–donepezil",
        "drug": "memantine-donepezil"
       },
       {
        "t": "Lecanemab",
        "drug": "lecanemab"
       }
      ],
      "answer": 3,
      "why": "**Lecanemab** is rated none or minimal for bradycardia or syncope. The fixed capsule counts because it contains donepezil. The antibody is not safe for that: it is boxed for ARIA.",
      "whyNot": [
       "Rated moderate.",
       "Rated moderate.",
       "Rated moderate.",
       ""
      ],
      "cmp": "cardiac",
      "from": [
       "donepezil",
       "rivastigmine",
       "memantine-donepezil",
       "lecanemab"
      ]
     },
     {
      "id": "cg-case-06",
      "pool": "part",
      "topic": "Profiles: Cognitive enhancers and anti-amyloid drugs",
      "kind": "case",
      "stem": "Looking only at monitoring burden in the app's profiles, which of these four is rated highest?",
      "options": [
       {
        "t": "Donepezil",
        "drug": "donepezil"
       },
       {
        "t": "Memantine",
        "drug": "memantine"
       },
       {
        "t": "Lecanemab",
        "drug": "lecanemab"
       },
       {
        "t": "Rivastigmine",
        "drug": "rivastigmine"
       }
      ],
      "answer": 2,
      "why": "**Lecanemab** is rated high for monitoring burden. It needs serial MRI.",
      "whyNot": [
       "Rated low.",
       "Rated low.",
       "",
       "Rated low."
      ],
      "cmp": "burden",
      "from": [
       "donepezil",
       "memantine",
       "lecanemab",
       "rivastigmine"
      ]
     },
     {
      "id": "cg-case-07",
      "pool": "part",
      "topic": "Profiles: Cognitive enhancers and anti-amyloid drugs",
      "kind": "case",
      "stem": "Looking only at monitoring burden in the app's profiles, which of these four is rated highest?",
      "options": [
       {
        "t": "Galantamine",
        "drug": "galantamine"
       },
       {
        "t": "Donanemab",
        "drug": "donanemab"
       },
       {
        "t": "Memantine ER–donepezil",
        "drug": "memantine-donepezil"
       },
       {
        "t": "Memantine",
        "drug": "memantine"
       }
      ],
      "answer": 1,
      "why": "**Donanemab** is rated high for monitoring burden. It needs serial MRI.",
      "whyNot": [
       "Rated low.",
       "",
       "Rated low.",
       "Rated low."
      ],
      "cmp": "burden",
      "from": [
       "galantamine",
       "donanemab",
       "memantine-donepezil",
       "memantine"
      ]
     },
     {
      "id": "cg-case-08",
      "pool": "part",
      "topic": "Profiles: Cognitive enhancers and anti-amyloid drugs",
      "kind": "case",
      "stem": "Looking only at GI effects in the app's profiles, which of these four is rated highest?",
      "options": [
       {
        "t": "Rivastigmine",
        "drug": "rivastigmine"
       },
       {
        "t": "Memantine",
        "drug": "memantine"
       },
       {
        "t": "Donanemab",
        "drug": "donanemab"
       },
       {
        "t": "Lecanemab",
        "drug": "lecanemab"
       }
      ],
      "answer": 0,
      "why": "**Rivastigmine** is rated high for GI effects. The patch causes much less nausea than the capsules.",
      "whyNot": [
       "",
       "Rated low.",
       "Rated none or minimal.",
       "Rated none or minimal."
      ],
      "cmp": "gi",
      "from": [
       "rivastigmine",
       "memantine",
       "donanemab",
       "lecanemab"
      ]
     }
    ]
   },
   "mnemonics": {
    "status": "reviewed",
    "reviewed": "2026-12-27",
    "items": [
     {
      "id": "cg-mn-1",
      "kind": "app",
      "title": "Cholinesterase inhibitors: four effects to ask about",
      "phrase": "Slow Pulse, Upset Gut",
      "letters": [
       [
        "S",
        "Syncope and falls"
       ],
       [
        "P",
        "Pulse slows; heart block can occur"
       ],
       [
        "U",
        "Ulcer and GI bleeding"
       ],
       [
        "G",
        "Gut upset and weight loss"
       ]
      ],
      "note": "Not the full list. Seizures, urinary obstruction, lung disease and anaesthetic relaxants also matter.",
      "from": [
       "donepezil",
       "galantamine",
       "rivastigmine",
       "memantine-donepezil"
      ]
     },
     {
      "id": "cg-mn-2",
      "kind": "app",
      "title": "Galantamine and rivastigmine after a break",
      "phrase": "Over Three, Start Low",
      "letters": [
       [
        "O",
        "Over 3 days off either drug: go back to the lowest dose"
       ],
       [
        "T",
        "Three days or fewer off rivastigmine: the same or a lower dose"
       ],
       [
        "S",
        "Start again with the usual slow steps"
       ],
       [
        "L",
        "Lowest doses: rivastigmine patch 4.6 mg/24 h or capsule 1.5 mg twice a day; galantamine 4 mg twice a day or ER 8 mg"
       ]
      ],
      "note": "The galantamine entry gives only the rule for more than 3 days off.",
      "from": [
       "galantamine",
       "rivastigmine"
      ]
     },
     {
      "id": "cg-mn-3",
      "kind": "app",
      "title": "Rivastigmine patch rules",
      "phrase": "One Clean Patch",
      "letters": [
       [
        "O",
        "Old patch comes off first; one at a time"
       ],
       [
        "C",
        "Clean, dry, hairless, intact skin with no lotion"
       ],
       [
        "P",
        "Pick a new spot: no reuse for 14 days"
       ]
      ],
      "note": "Not the full list. The patch is changed every 24 hours; a past allergic-type patch-site reaction is a contraindication. Upper or lower back is preferred; upper arm or chest if the back cannot be reached.",
      "from": [
       "rivastigmine"
      ]
     },
     {
      "id": "cg-mn-4",
      "kind": "app",
      "title": "Memantine: three things to check",
      "phrase": "Urine, Kidneys, NMDA",
      "letters": [
       [
        "U",
        "Urine made alkaline raises levels"
       ],
       [
        "K",
        "Kidneys: severe impairment needs a lower target"
       ],
       [
        "N",
        "NMDA antagonists such as amantadine and ketamine: caution"
       ]
      ],
      "note": "Not the full list. Seizure history and new confusion or falls also matter.",
      "from": [
       "memantine"
      ]
     },
     {
      "id": "cg-mn-5",
      "kind": "app",
      "title": "Before an anti-amyloid antibody",
      "phrase": "Prove Gene, Scan Thinners",
      "letters": [
       [
        "P",
        "Proof of amyloid, at MCI or mild dementia"
       ],
       [
        "G",
        "Genotype for ApoE4, with counselling"
       ],
       [
        "S",
        "Scan: a recent baseline MRI"
       ],
       [
        "T",
        "Thinners: anticoagulants, antiplatelets and clot busters call for great or extra care"
       ]
      ],
      "note": "Not the full list. Allergy and past bleeding or siderosis on MRI also matter. The thinners line is the US wording: the EU does not allow a start on an anticoagulant, or use with two ApoE4 copies.",
      "from": [
       "lecanemab",
       "donanemab"
      ]
     },
     {
      "id": "cg-mn-6",
      "kind": "app",
      "title": "Anti-amyloid MRI schedules",
      "phrase": "Lecanemab months, Donanemab doses",
      "letters": [
       [
        "L",
        "Lecanemab counts months: 1, 2, 3 and 6"
       ],
       [
        "D",
        "Donanemab counts doses: before infusions 2, 3, 4 and 7"
       ]
      ],
      "note": "These are US label timings. Both need a baseline MRI and an urgent MRI for new symptoms. Extra vigilance lasts 14 weeks with lecanemab and 24 weeks with donanemab.",
      "from": [
       "lecanemab",
       "donanemab"
      ]
     }
    ]
   }
  },
  "substance": {
   "status": "reviewed",
   "reviewed": "2026-12-27",
   "rxActs": true,
   "boxed": {
    "sharedLabel": "No shared box",
    "shared": "There is **no box for the whole class**. 7 of the 19 entries here have a US boxed warning. The four mu-agonist opioids overlap (**addiction, abuse and misuse**, **life-threatening respiratory depression**, **benzodiazepines and other depressants**) but their boxes are not the same, the buprenorphine injections have a different one, and disulfiram has its own. **No box does not mean no serious risk**: sublingual buprenorphine can depress breathing, naltrexone leaves a risk of fatal overdose when the block fades, and lofexidine can prolong the QT interval.",
    "exceptions": [
     {
      "drugs": [
       "methadone"
      ],
      "text": "Addiction, abuse and misuse; life-threatening respiratory depression; accidental ingestion; benzodiazepines and other depressants; neonatal opioid withdrawal syndrome; **life-threatening QT prolongation**; CYP450 interactions; and the conditions for giving it for opioid addiction (opioid treatment programme)."
     },
     {
      "drugs": [
       "morphine"
      ],
      "text": "Addiction, respiratory depression, depressants, accidental ingestion, neonatal withdrawal. Also: **swallow extended-release tablets whole**, **mg and mL mix-ups** with oral solution, and delayed respiratory depression after epidural or intrathecal use."
     },
     {
      "drugs": [
       "fentanyl"
      ],
      "text": "Addiction, respiratory depression, depressants and **CYP3A4** (adding an inhibitor or stopping an inducer can cause fatal overdose). Patch: **accidental exposure can kill**, **external heat** raises absorption, neonatal withdrawal."
     },
     {
      "drugs": [
       "tramadol"
      ],
      "text": "Addiction, respiratory depression, depressants, accidental ingestion, neonatal withdrawal, CYP450 interactions. **Children**: ultra-rapid metabolism can be fatal; contraindicated under 12, and under 18 after tonsil or adenoid surgery."
     },
     {
      "drugs": [
       "buprenorphine",
       "buprenorphine-er"
      ],
      "text": "**The injections only** (Sublocade, Brixadi): **serious harm or death if injected into a vein**; available only through a REMS. The sublingual tablets and film have no box."
     },
     {
      "drugs": [
       "disulfiram"
      ],
      "text": "**Never give it to a patient who is intoxicated, or without the patient's full knowledge.** The physician should instruct relatives."
     }
    ],
    "none": [
     "acamprosate",
     "buprenorphine-naloxone",
     "clonidine",
     "naltrexone-er",
     "guanfacine",
     "lofexidine",
     "nalmefene",
     "naloxone",
     "naltrexone",
     "nicotine",
     "thiamine",
     "varenicline"
    ],
    "sources": [
     {
      "label": "Methadone HCl tablets 5/10 mg, SpecGx, DailyMed (revised 4/2026)",
      "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=eddf7077-02fb-4771-9823-31984f4ff2bb"
     },
     {
      "label": "SUBOXONE film, Indivior, FDA label revised 05/2025",
      "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2025/022410s056lbl.pdf"
     },
     {
      "label": "SUBLOCADE prescribing information, Indivior (revised 12/2025)",
      "url": "https://www.indivior.com/dam/documents/our-products/country-medicines/us/Sublocade_PI.pdf"
     },
     {
      "label": "Morphine sulfate tablets label, DailyMed (revised 12/2025)",
      "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=3c847554-3b4b-4d24-a145-2ef7e9b83699"
     },
     {
      "label": "Fentanyl transdermal system label, DailyMed (revised 10/2025)",
      "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=73897c38-e4ec-40bc-9f41-3359ee23a5a8"
     },
     {
      "label": "Tramadol tablets prescribing information (generic), DailyMed (revised 6/2026)",
      "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=855905c7-1481-4b2d-a318-3254ad8ed73c"
     },
     {
      "label": "Disulfiram tablets USP, Sigmapharm Laboratories, label effective Aug 20, 2024 (FDALabel mirror)",
      "url": "https://nctr-crs.fda.gov/fdalabel/services/spl/set-ids/40f5497f-fe84-43b2-8ff4-32d59edf3917/spl-doc"
     }
    ]
   },
   "mustKnow": [
    {
     "id": "su-mk-01",
     "title": "Three actions at the mu receptor",
     "text": "**Mu agonists** switch the receptor on: methadone (a full agonist) treats {{opioid use disorder}} and severe pain; morphine (also full), fentanyl and tramadol are labelled for {{pain}}. Fentanyl is not a treatment for opioid use disorder, and in the US nor is morphine. **Buprenorphine** is a {{partial agonist}} for opioid use disorder. **Antagonists** block it: naloxone and nalmefene {{reverse overdose}}, and naltrexone helps {{prevent relapse}} after detoxification and treats alcohol dependence.",
     "drugs": [
      "methadone",
      "morphine",
      "fentanyl",
      "tramadol",
      "buprenorphine",
      "naloxone",
      "nalmefene",
      "naltrexone"
     ],
     "sources": [
      {
       "label": "Methadone HCl tablets 5/10 mg, SpecGx, DailyMed (revised 4/2026)",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=eddf7077-02fb-4771-9823-31984f4ff2bb"
      },
      {
       "label": "Morphine sulfate tablets label, DailyMed (revised 12/2025)",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=3c847554-3b4b-4d24-a145-2ef7e9b83699"
      },
      {
       "label": "Fentanyl transdermal system label, DailyMed (revised 10/2025)",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=73897c38-e4ec-40bc-9f41-3359ee23a5a8"
      },
      {
       "label": "Tramadol tablets prescribing information (generic), DailyMed (revised 6/2026)",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=855905c7-1481-4b2d-a318-3254ad8ed73c"
      },
      {
       "label": "SUBOXONE film, Indivior, FDA label revised 05/2025",
       "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2025/022410s056lbl.pdf"
      },
      {
       "label": "Naloxone hydrochloride injection label (Pfizer/Hospira, revised 3/2023)",
       "url": "https://labeling.pfizer.com/ShowLabeling.aspx?id=4543"
      },
      {
       "label": "Nalmefene hydrochloride injection label, DailyMed (revised 05/2026)",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=3abfbffc-9e52-4fc6-ae92-6e0a97f4afe7"
      },
      {
       "label": "Vivitrol prescribing information (Alkermes, revised 05/2026)",
       "url": "https://labeling.alkermes.com/uspi_vivitrol.pdf"
      }
     ]
    },
    {
     "id": "su-mk-02",
     "title": "Methadone",
     "text": "In the US, treatment of opioid addiction is dispensed only by certified {{opioid treatment programmes}}, by mouth (some exceptions). First dose a single 20 to 30 mg, supervised, not above {{30 mg}}; label: day 1 should not ordinarily exceed {{40 mg}} (2024 federal cap 50 mg unless a reason is documented; use less when tolerance is likely low; guideline figures are in the study guide). **Start low, titrate slowly**: respiratory depression can be fatal. Half-life {{8 to 59 hours}}. {{QT prolongation}}, mostly, not only, above 200 mg a day. {{CYP inhibitors}}, or stopping an inducer, raise levels. {{Benzodiazepines}} and other depressants can kill.",
     "drugs": [
      "methadone"
     ],
     "sources": [
      {
       "label": "Methadone HCl tablets 5/10 mg, SpecGx, DailyMed (revised 4/2026)",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=eddf7077-02fb-4771-9823-31984f4ff2bb"
      }
     ]
    },
    {
     "id": "su-mk-03",
     "title": "Buprenorphine: the first dose",
     "text": "Wait for objective {{moderate withdrawal}} (combination labels: at least {{6 hours}} after a short-acting opioid; that figure is not for methadone or other {{long-acting}} opioids, where buprenorphine alone is used on days 1 and 2, generally at least 24 hours after the last dose; hours alone do not make it safe). Given too early it can cause {{precipitated withdrawal}}. It has a {{ceiling}} on its effects, but breathing can still fail, especially with {{benzodiazepines or alcohol}}; people not used to opioids have died, and accidental ingestion by a {{child}} can be fatal.",
     "drugs": [
      "buprenorphine",
      "buprenorphine-naloxone"
     ],
     "sources": [
      {
       "label": "SUBOXONE film, Indivior, FDA label revised 05/2025",
       "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2025/022410s056lbl.pdf"
      },
      {
       "label": "Suboxone sublingual film prescribing information (revised 5/2025)",
       "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2025/022410s056lbl.pdf"
      }
     ]
    },
    {
     "id": "su-mk-04",
     "title": "Naloxone in the combination, and the injections",
     "text": "Naloxone is poorly absorbed {{under the tongue}} and is there to deter {{injection}}. Sublocade and Brixadi are subcutaneous depots, given by a {{healthcare provider}} under a {{REMS}} and never dispensed to the patient. The box: {{intravenous}} injection can cause serious harm or death. Both need a {{transmucosal}} buprenorphine dose first, or existing buprenorphine treatment.",
     "drugs": [
      "buprenorphine",
      "buprenorphine-naloxone",
      "buprenorphine-er"
     ],
     "sources": [
      {
       "label": "SUBOXONE film, Indivior, FDA label revised 05/2025",
       "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2025/022410s056lbl.pdf"
      },
      {
       "label": "Suboxone sublingual film prescribing information (revised 5/2025)",
       "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2025/022410s056lbl.pdf"
      },
      {
       "label": "SUBLOCADE prescribing information, Indivior (revised 12/2025)",
       "url": "https://www.indivior.com/dam/documents/our-products/country-medicines/us/Sublocade_PI.pdf"
      }
     ]
    },
    {
     "id": "su-mk-05",
     "title": "Naltrexone",
     "text": "The patient must be {{opioid-free}} first: at least {{7 to 10 days}} after short-acting opioids, and up to {{2 weeks}} after buprenorphine or methadone. Tolerance falls, so a lapse after stopping or a {{missed injection}} can be fatal. Do not use it in acute hepatitis or liver failure, and stop if {{acute hepatitis}} appears. Tablets are daily; the injection is every {{4 weeks}}.",
     "drugs": [
      "naltrexone",
      "naltrexone-er"
     ],
     "sources": [
      {
       "label": "Vivitrol prescribing information (Alkermes, revised 05/2026)",
       "url": "https://labeling.alkermes.com/uspi_vivitrol.pdf"
      },
      {
       "label": "Vivitrol prescribing information (Alkermes, revised 5/2026)",
       "url": "https://labeling.alkermes.com/uspi_vivitrol.pdf"
      }
     ]
    },
    {
     "id": "su-mk-06",
     "title": "Naloxone and nalmefene",
     "text": "Both can cause {{precipitated withdrawal}}. Support airway and breathing, {{call emergency services}} or senior help, and follow the hospital protocol or poison centre. Naloxone can {{wear off}} before the opioid does, so {{repeat}} it if drowsiness or slow breathing returns and keep the person {{under observation}}. Nalmefene is {{longer-acting}}, but breathing can still fail again. With {{buprenorphine}}, reversal may be incomplete.",
     "drugs": [
      "naloxone",
      "nalmefene"
     ],
     "sources": [
      {
       "label": "Naloxone hydrochloride injection label (Pfizer/Hospira, revised 3/2023)",
       "url": "https://labeling.pfizer.com/ShowLabeling.aspx?id=4543"
      },
      {
       "label": "Nalmefene hydrochloride injection label, DailyMed (revised 05/2026)",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=3abfbffc-9e52-4fc6-ae92-6e0a97f4afe7"
      }
     ]
    },
    {
     "id": "su-mk-07",
     "title": "Opioid painkillers",
     "text": "Morphine, fentanyl and tramadol are boxed for addiction and {{respiratory depression}}, made worse by {{benzodiazepines}} and other depressants. Fentanyl patches are only for {{opioid-tolerant}} patients, never near external {{heat}}, and a used or unused patch stuck to or mouthed by a child can kill. All three can cause {{serotonin syndrome}} with serotonergic drugs. Tramadol adds {{seizures}}, even at recommended doses, and its effect and toxicity depend on {{CYP2D6}}; it is contraindicated under 12.",
     "drugs": [
      "morphine",
      "fentanyl",
      "tramadol"
     ],
     "sources": [
      {
       "label": "Morphine sulfate tablets label, DailyMed (revised 12/2025)",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=3c847554-3b4b-4d24-a145-2ef7e9b83699"
      },
      {
       "label": "Fentanyl transdermal system label, DailyMed (revised 10/2025)",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=73897c38-e4ec-40bc-9f41-3359ee23a5a8"
      },
      {
       "label": "Tramadol tablets prescribing information (generic), DailyMed (revised 6/2026)",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=855905c7-1481-4b2d-a318-3254ad8ed73c"
      }
     ]
    },
    {
     "id": "su-mk-08",
     "title": "Alcohol: acamprosate, disulfiram, thiamine",
     "text": "Acamprosate needs a lower dose at CrCl 30 to 50 and is contraindicated at {{30}} or below. Disulfiram: never if intoxicated or without {{full knowledge}}; wait at least {{12 hours}} (US label) after alcohol. Its reaction with alcohol can be fatal, up to 14 days after the last dose; it can cause {{liver failure}}. Thiamine: anyone at risk who gets {{glucose}} needs it (ASAM 2020: either order or together; EFNS: before); {{never hold back glucose}} in hypoglycaemia. Suspected Wernicke: {{parenteral}} first, then oral; for this or hypoglycaemia, call for senior help and follow the hospital protocol.",
     "drugs": [
      "acamprosate",
      "disulfiram",
      "thiamine"
     ],
     "sources": [
      {
       "label": "Acamprosate calcium delayed-release tablets 333 mg, Major Pharmaceuticals/Glenmark, DailyMed (updated Feb 11, 2026; highlights revised 5/2025)",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=ae6e79c0-a307-4888-b647-1b7be4cb9127"
      },
      {
       "label": "Disulfiram tablets USP, Sigmapharm Laboratories, label effective Aug 20, 2024 (FDALabel mirror)",
       "url": "https://nctr-crs.fda.gov/fdalabel/services/spl/set-ids/40f5497f-fe84-43b2-8ff4-32d59edf3917/spl-doc"
      },
      {
       "label": "Thiamine HCl injection 100 mg/mL (Mylan Institutional), DailyMed, updated 2025-09-26",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=c006eca3-137a-493f-bbc4-f04e463d66f9"
      }
     ]
    },
    {
     "id": "su-mk-09",
     "title": "Alpha-2 agonists in opioid withdrawal",
     "text": "{{Lofexidine}} is the one labelled for it; clonidine and guanfacine are {{off-label}}, with weak evidence for guanfacine. Watch for {{low blood pressure}} and {{slow pulse}}. Do not stop suddenly: {{rebound}} hypertension can follow. Lofexidine also prolongs the {{QT interval}}, and it does not treat opioid use disorder. Tolerance falls during withdrawal, so going back to opioids can cause fatal overdose.",
     "drugs": [
      "clonidine",
      "lofexidine",
      "guanfacine"
     ],
     "sources": [
      {
       "label": "Clonidine hydrochloride tablets label, DailyMed (updated 1/2024)",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=22fbd302-46b5-4bdc-87e2-fda94cb22530"
      },
      {
       "label": "LUCEMYRA label, FDALabel (July 2026)",
       "url": "https://nctr-crs.fda.gov/fdalabel/services/spl/set-ids/b748f308-ba71-4fd9-84ec-ec7e0f210885/spl-doc"
      },
      {
       "label": "Guanfacine tablets label, DailyMed (updated 5/2026)",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=400be431-ad6c-4783-a513-ca8b47bf43ee"
      }
     ]
    },
    {
     "id": "su-mk-10",
     "title": "Stopping smoking",
     "text": "A patch plus a {{fast-acting}} form beats one form. Varenicline can start {{a week before}} the quit date (or the quit day can fall between days 8 and 35); {{nausea}} is its main side effect. Its neuropsychiatric box was removed in 2016, but {{mood and behaviour}} still need watching. Lower the dose in severe {{kidney}} impairment. Stopping smoking raises {{clozapine}} and olanzapine levels, because {{tobacco smoke}}, not nicotine, lowers them.",
     "drugs": [
      "nicotine",
      "varenicline"
     ],
     "sources": [
      {
       "label": "NicoDerm CQ patch Drug Facts (updated 7/2025)",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=93b2d1b9-83c1-40b5-b6af-90c38c8d6cef"
      },
      {
       "label": "Chantix prescribing information (Pfizer, revised 9/2025; Medication Guide 6/2025)",
       "url": "https://labeling.pfizer.com/showlabeling.aspx?id=557"
      }
     ]
    }
   ],
   "tags": [
    {
     "label": "US boxed warning (buprenorphine: injections only)",
     "drugs": [
      "methadone",
      "buprenorphine",
      "buprenorphine-er",
      "morphine",
      "fentanyl",
      "tramadol",
      "disulfiram"
     ]
    },
    {
     "label": "Mu-opioid agonist (not partial)",
     "drugs": [
      "methadone",
      "morphine",
      "fentanyl",
      "tramadol"
     ]
    },
    {
     "label": "Partial mu-opioid agonist",
     "drugs": [
      "buprenorphine",
      "buprenorphine-naloxone",
      "buprenorphine-er"
     ]
    },
    {
     "label": "Opioid antagonist",
     "drugs": [
      "naloxone",
      "nalmefene",
      "naltrexone",
      "naltrexone-er"
     ]
    },
    {
     "label": "Labelled for alcohol dependence (nalmefene tablet: EU and UK)",
     "drugs": [
      "acamprosate",
      "disulfiram",
      "naltrexone",
      "naltrexone-er",
      "nalmefene"
     ]
    },
    {
     "label": "Alpha-2 agonist, not an opioid",
     "drugs": [
      "clonidine",
      "lofexidine",
      "guanfacine"
     ]
    },
    {
     "label": "Rated none or minimal for misuse",
     "drugs": [
      "acamprosate",
      "disulfiram",
      "naltrexone-er",
      "guanfacine",
      "lofexidine",
      "nalmefene",
      "naloxone",
      "naltrexone",
      "thiamine",
      "varenicline"
     ]
    }
   ],
   "familyRule": "**Mu agonists** (methadone, morphine, fentanyl, tramadol) treat pain (methadone also opioid dependence) and can stop breathing. **Buprenorphine** is a partial agonist: a ceiling, but not safety with sedatives, and it can precipitate withdrawal. **Antagonists** reverse or block opioids: naloxone and nalmefene rescue, naltrexone needs an opioid-free patient and leaves lower tolerance. **Alcohol medicines** differ completely: acamprosate (kidney), disulfiram (consent and liver), thiamine (for deficiency, including Wernicke); naltrexone and nalmefene also have alcohol uses. **Alpha-2 agonists** ease withdrawal but lower pressure and pulse. **Stopping smoking** changes other drug levels.",
   "receptors": [
    {
     "target": "Mu opioid receptor (agonist)",
     "effect": "Pain relief and, with methadone, treatment of opioid dependence; breathing depression and dependence",
     "dim": null,
     "note": "Methadone and morphine (full agonists), fentanyl, and tramadol (whose M1 product binds much more strongly).",
     "sources": [
      {
       "label": "Methadone HCl tablets 5/10 mg, SpecGx, DailyMed (revised 4/2026)",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=eddf7077-02fb-4771-9823-31984f4ff2bb"
      },
      {
       "label": "Morphine sulfate tablets label, DailyMed (revised 12/2025)",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=3c847554-3b4b-4d24-a145-2ef7e9b83699"
      },
      {
       "label": "Fentanyl transdermal system label, DailyMed (revised 10/2025)",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=73897c38-e4ec-40bc-9f41-3359ee23a5a8"
      },
      {
       "label": "Tramadol tablets prescribing information (generic), DailyMed (revised 6/2026)",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=855905c7-1481-4b2d-a318-3254ad8ed73c"
      }
     ]
    },
    {
     "target": "Mu opioid receptor (partial agonist)",
     "effect": "Less withdrawal and craving, with a ceiling on effects; breathing can still fail, especially with other depressants or in people not used to opioids",
     "dim": null,
     "note": "Buprenorphine, alone, with naloxone or as a depot. It can precipitate withdrawal if started too early.",
     "sources": [
      {
       "label": "SUBOXONE film, Indivior, FDA label revised 05/2025",
       "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2025/022410s056lbl.pdf"
      },
      {
       "label": "Suboxone sublingual film prescribing information (revised 5/2025)",
       "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2025/022410s056lbl.pdf"
      },
      {
       "label": "SUBLOCADE prescribing information, Indivior (revised 12/2025)",
       "url": "https://www.indivior.com/dam/documents/our-products/country-medicines/us/Sublocade_PI.pdf"
      }
     ]
    },
    {
     "target": "Opioid receptors (antagonist)",
     "effect": "Opioid effects are blocked or reversed; withdrawal can be precipitated",
     "dim": null,
     "note": "Naloxone and nalmefene (overdose), naltrexone tablets and injection (relapse prevention and alcohol dependence); nalmefene 18 mg tablets (EU and UK, to reduce drinking).",
     "sources": [
      {
       "label": "Naloxone hydrochloride injection label (Pfizer/Hospira, revised 3/2023)",
       "url": "https://labeling.pfizer.com/ShowLabeling.aspx?id=4543"
      },
      {
       "label": "Nalmefene hydrochloride injection label, DailyMed (revised 05/2026)",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=3abfbffc-9e52-4fc6-ae92-6e0a97f4afe7"
      },
      {
       "label": "Vivitrol prescribing information (Alkermes, revised 05/2026)",
       "url": "https://labeling.alkermes.com/uspi_vivitrol.pdf"
      },
      {
       "label": "Vivitrol prescribing information (Alkermes, revised 5/2026)",
       "url": "https://labeling.alkermes.com/uspi_vivitrol.pdf"
      }
     ]
    },
    {
     "target": "Noradrenaline and serotonin reuptake (weakly inhibited)",
     "effect": "Serotonin syndrome risk with other serotonergic drugs",
     "dim": null,
     "note": "Tramadol, which is also a mu agonist.",
     "sources": [
      {
       "label": "Tramadol tablets prescribing information (generic), DailyMed (revised 6/2026)",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=855905c7-1481-4b2d-a318-3254ad8ed73c"
      }
     ]
    },
    {
     "target": "Alpha-2 adrenergic receptor (agonist)",
     "effect": "Calmer autonomic signs of withdrawal, with low blood pressure and slow pulse",
     "dim": null,
     "note": "Clonidine, lofexidine and guanfacine (alpha-2A). They are not opioids.",
     "sources": [
      {
       "label": "Clonidine hydrochloride tablets label, DailyMed (updated 1/2024)",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=22fbd302-46b5-4bdc-87e2-fda94cb22530"
      },
      {
       "label": "LUCEMYRA label, FDALabel (July 2026)",
       "url": "https://nctr-crs.fda.gov/fdalabel/services/spl/set-ids/b748f308-ba71-4fd9-84ec-ec7e0f210885/spl-doc"
      },
      {
       "label": "Guanfacine tablets label, DailyMed (updated 5/2026)",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=400be431-ad6c-4783-a513-ca8b47bf43ee"
      }
     ]
    },
    {
     "target": "Nicotinic acetylcholine receptor (agonist)",
     "effect": "Eases nicotine withdrawal and craving; raises dopamine in the reward pathway",
     "dim": null,
     "note": "Nicotine replacement (including at alpha-4 beta-2 receptors).",
     "sources": [
      {
       "label": "NicoDerm CQ patch Drug Facts (updated 7/2025)",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=93b2d1b9-83c1-40b5-b6af-90c38c8d6cef"
      }
     ]
    },
    {
     "target": "Nicotinic acetylcholine receptor (partial agonist)",
     "effect": "Aid to stopping smoking; nausea and abnormal dreams",
     "dim": null,
     "note": "Varenicline.",
     "sources": [
      {
       "label": "Chantix prescribing information (Pfizer, revised 9/2025; Medication Guide 6/2025)",
       "url": "https://labeling.pfizer.com/showlabeling.aspx?id=557"
      }
     ]
    },
    {
     "target": "Acetaldehyde dehydrogenase (blocked)",
     "effect": "A severe, unpleasant reaction if alcohol is drunk",
     "dim": null,
     "note": "Disulfiram.",
     "sources": [
      {
       "label": "Disulfiram tablets USP, Sigmapharm Laboratories, label effective Aug 20, 2024 (FDALabel mirror)",
       "url": "https://nctr-crs.fda.gov/fdalabel/services/spl/set-ids/40f5497f-fe84-43b2-8ff4-32d59edf3917/spl-doc"
      }
     ]
    },
    {
     "target": "No receptor target: cofactor for carbohydrate metabolism",
     "effect": "Replaces thiamine and corrects the deficiency behind Wernicke disease and beriberi",
     "dim": null,
     "note": "Thiamine.",
     "sources": [
      {
       "label": "Thiamine HCl injection 100 mg/mL (Mylan Institutional), DailyMed, updated 2025-09-26",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=c006eca3-137a-493f-bbc4-f04e463d66f9"
      }
     ]
    },
    {
     "target": "Glutamate and GABA signalling (modulated)",
     "effect": "Helps keep abstinence after drinking has stopped",
     "dim": null,
     "note": "Acamprosate. The mechanism is not fully understood.",
     "sources": [
      {
       "label": "Acamprosate calcium delayed-release tablets 333 mg, Major Pharmaceuticals/Glenmark, DailyMed (updated Feb 11, 2026; highlights revised 5/2025)",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=ae6e79c0-a307-4888-b647-1b7be4cb9127"
      }
     ]
    }
   ],
   "questions": [
    {
     "id": "su-q-01",
     "pool": "pre",
     "topic": "Mechanism: Drugs for substance use disorders",
     "kind": "fact",
     "stem": "Which of these is a partial agonist at the mu opioid receptor?",
     "options": [
      {
       "t": "Methadone",
       "drug": "methadone"
      },
      {
       "t": "Buprenorphine",
       "drug": "buprenorphine"
      },
      {
       "t": "Naltrexone",
       "drug": "naltrexone"
      },
      {
       "t": "Morphine",
       "drug": "morphine"
      }
     ],
     "answer": 1,
     "why": "It relieves withdrawal and craving with a ceiling on its effects, but can still depress breathing.",
     "whyNot": [
      "A full mu agonist.",
      "",
      "An opioid antagonist.",
      "A full agonist, mainly at the mu receptor."
     ],
     "from": [
      "buprenorphine",
      "methadone",
      "naltrexone",
      "morphine"
     ],
     "mk": "su-mk-01"
    },
    {
     "id": "su-q-02",
     "pool": "pre",
     "topic": "Before starting: Drugs for substance use disorders",
     "kind": "fact",
     "stem": "Which of these needs the patient to be opioid-free before the first dose?",
     "options": [
      {
       "t": "Methadone",
       "drug": "methadone"
      },
      {
       "t": "Acamprosate",
       "drug": "acamprosate"
      },
      {
       "t": "Naltrexone",
       "drug": "naltrexone"
      },
      {
       "t": "Lofexidine",
       "drug": "lofexidine"
      }
     ],
     "answer": 2,
     "why": "Otherwise withdrawal can be precipitated.",
     "whyNot": [
      "A full agonist used for opioid addiction maintenance and detoxification.",
      "It needs abstinence from alcohol; its entry asks for no opioid-free period.",
      "",
      "It eases withdrawal while opioids are stopped abruptly."
     ],
     "from": [
      "naltrexone",
      "methadone",
      "acamprosate",
      "lofexidine"
     ],
     "mk": "su-mk-05"
    },
    {
     "id": "su-q-03",
     "pool": "pre",
     "topic": "Boxed warnings: Drugs for substance use disorders",
     "kind": "fact",
     "stem": "The box on the buprenorphine injections is about which danger?",
     "options": [
      {
       "t": "QT prolongation"
      },
      {
       "t": "Heat on the skin"
      },
      {
       "t": "Use while drunk"
      },
      {
       "t": "Injection into a vein"
      }
     ],
     "answer": 3,
     "why": "Both injections can block vessels if given IV.",
     "whyNot": [
      "That is in the methadone tablet box.",
      "That is in the fentanyl patch box.",
      "That is the disulfiram box.",
      ""
     ],
     "from": [
      "buprenorphine-er",
      "methadone",
      "fentanyl",
      "disulfiram"
     ],
     "mk": "su-mk-04"
    },
    {
     "id": "su-q-04",
     "pool": "pre",
     "topic": "Kidney: Drugs for substance use disorders",
     "kind": "fact",
     "stem": "Which alcohol medicine is contraindicated at a creatinine clearance of 30 or below?",
     "options": [
      {
       "t": "Acamprosate",
       "drug": "acamprosate"
      },
      {
       "t": "Disulfiram",
       "drug": "disulfiram"
      },
      {
       "t": "Naltrexone",
       "drug": "naltrexone"
      },
      {
       "t": "Thiamine",
       "drug": "thiamine"
      }
     ],
     "answer": 0,
     "why": "It is cleared by the kidneys unchanged.",
     "whyNot": [
      "",
      "Its entry advises caution in nephritis, with no numbers.",
      "Its tablets carry a caution in kidney impairment.",
      "The UK injection entry gives no dose change."
     ],
     "from": [
      "acamprosate",
      "disulfiram",
      "naltrexone",
      "thiamine"
     ],
     "mk": "su-mk-08"
    },
    {
     "id": "su-q-05",
     "pool": "pre",
     "topic": "Smoking: Drugs for substance use disorders",
     "kind": "fact",
     "stem": "What lowers clozapine levels in someone who smokes?",
     "options": [
      {
       "t": "The nicotine"
      },
      {
       "t": "Tobacco smoke"
      },
      {
       "t": "Stopping smoking"
      },
      {
       "t": "Varenicline",
       "drug": "varenicline"
      }
     ],
     "answer": 1,
     "why": "Smoke induces CYP1A2, so levels rise after quitting.",
     "whyNot": [
      "Nicotine replacement does not keep levels down.",
      "",
      "That raises the levels.",
      "It helps people stop smoking; no entry here says it lowers clozapine."
     ],
     "from": [
      "nicotine",
      "varenicline"
     ],
     "mk": "su-mk-10"
    },
    {
     "id": "su-q-06",
     "pool": "post",
     "topic": "Mechanism: Drugs for substance use disorders",
     "kind": "fact",
     "stem": "Which drug blocks opioid receptors and is used for alcohol dependence and opioid relapse prevention?",
     "options": [
      {
       "t": "Methadone",
       "drug": "methadone"
      },
      {
       "t": "Buprenorphine",
       "drug": "buprenorphine"
      },
      {
       "t": "Naltrexone",
       "drug": "naltrexone"
      },
      {
       "t": "Acamprosate",
       "drug": "acamprosate"
      }
     ],
     "answer": 2,
     "why": "It gives no opioid effect of its own.",
     "whyNot": [
      "A full agonist: it switches the receptor on.",
      "A partial agonist, not a blocker alone.",
      "",
      "A glutamate and GABA modulator for alcohol abstinence."
     ],
     "from": [
      "naltrexone",
      "methadone",
      "buprenorphine",
      "acamprosate"
     ],
     "mk": "su-mk-01"
    },
    {
     "id": "su-q-07",
     "pool": "post",
     "topic": "Methadone: Drugs for substance use disorders",
     "kind": "fact",
     "stem": "What does the methadone label say the first day should not ordinarily exceed?",
     "options": [
      {
       "t": "20 mg"
      },
      {
       "t": "80 mg"
      },
      {
       "t": "200 mg"
      },
      {
       "t": "40 mg"
      }
     ],
     "answer": 3,
     "why": "The 2024 federal rule caps day 1 at 50 mg, with more only with a documented reason.",
     "whyNot": [
      "20 to 30 mg is the single first dose.",
      "80 to 120 mg a day is where maintenance stability is most often reached.",
      "QT cases were mostly above 200 mg a day.",
      ""
     ],
     "from": [
      "methadone"
     ],
     "mk": "su-mk-02"
    },
    {
     "id": "su-q-08",
     "pool": "post",
     "topic": "First dose: Drugs for substance use disorders",
     "kind": "case",
     "stem": "A man used a short-acting opioid 2 hours ago and asks to start buprenorphine-naloxone. What does the entry say?",
     "options": [
      {
       "t": "Wait for moderate withdrawal"
      },
      {
       "t": "Give a half dose now"
      },
      {
       "t": "Give naloxone first"
      },
      {
       "t": "Start the full dose right away"
      }
     ],
     "answer": 0,
     "why": "Objective moderate withdrawal, at least 6 hours after the last use.",
     "whyNot": [
      "",
      "Even a smaller early dose does not meet the wait.",
      "The entry asks for waiting, not an antagonist.",
      "Given too early it can precipitate withdrawal."
     ],
     "from": [
      "buprenorphine-naloxone"
     ],
     "mk": "su-mk-03"
    },
    {
     "id": "su-q-09",
     "pool": "post",
     "topic": "Injections: Drugs for substance use disorders",
     "kind": "fact",
     "stem": "Who gives the extended-release buprenorphine injections?",
     "options": [
      {
       "t": "The patient, at home"
      },
      {
       "t": "A healthcare provider"
      },
      {
       "t": "A relative who is trained"
      },
      {
       "t": "The patient, while watched"
      }
     ],
     "answer": 1,
     "why": "They are dispensed under a REMS.",
     "whyNot": [
      "They are never dispensed to the patient.",
      "",
      "The entry names a healthcare provider.",
      "Self-injection is not how they are given."
     ],
     "from": [
      "buprenorphine-er"
     ],
     "mk": "su-mk-04"
    },
    {
     "id": "su-q-10",
     "pool": "post",
     "topic": "Missed dose: Drugs for substance use disorders",
     "kind": "case",
     "stem": "A woman misses her monthly naltrexone injection and uses her old heroin dose. What risk does the entry stress?",
     "options": [
      {
       "t": "Liver failure"
      },
      {
       "t": "A strong high only"
      },
      {
       "t": "Fatal overdose"
      },
      {
       "t": "Rebound pressure"
      }
     ],
     "answer": 2,
     "why": "Tolerance is low after a missed dose.",
     "whyNot": [
      "Hepatitis is a naltrexone warning, but not the risk of a lapse.",
      "The risk is not limited to a stronger effect.",
      "",
      "Rebound hypertension follows stopping alpha-2 agonists."
     ],
     "from": [
      "naltrexone-er"
     ],
     "mk": "su-mk-05"
    },
    {
     "id": "su-q-11",
     "pool": "post",
     "topic": "Overdose: Drugs for substance use disorders",
     "kind": "case",
     "stem": "A man wakes after naloxone for a methadone overdose. What does the entry say?",
     "options": [
      {
       "t": "He can now go home"
      },
      {
       "t": "Give naltrexone now"
      },
      {
       "t": "Start disulfiram"
      },
      {
       "t": "Keep watching him"
      }
     ],
     "answer": 3,
     "why": "Breathing depression can return; repeat naloxone as needed, call for senior help and follow the hospital protocol or poison centre.",
     "whyNot": [
      "Long-acting opioids outlast naloxone.",
      "Naltrexone is not an overdose rescue drug.",
      "Disulfiram is for alcohol dependence.",
      ""
     ],
     "from": [
      "naloxone",
      "methadone"
     ],
     "mk": "su-mk-06"
    },
    {
     "id": "su-q-12",
     "pool": "post",
     "topic": "Patch: Drugs for substance use disorders",
     "kind": "fact",
     "stem": "What can raise the amount of fentanyl absorbed from a patch?",
     "options": [
      {
       "t": "External heat"
      },
      {
       "t": "A CYP3A4 inducer"
      },
      {
       "t": "A full stomach"
      },
      {
       "t": "Stopping smoking"
      }
     ],
     "answer": 0,
     "why": "No heating pads, saunas, hot baths or sunbathing.",
     "whyNot": [
      "",
      "Inducers lower fentanyl levels.",
      "A patch does not go through the stomach.",
      "That raises clozapine and olanzapine levels."
     ],
     "from": [
      "fentanyl",
      "nicotine"
     ],
     "mk": "su-mk-07"
    },
    {
     "id": "su-q-13",
     "pool": "post",
     "topic": "Disulfiram: Drugs for substance use disorders",
     "kind": "case",
     "stem": "A man arrives intoxicated and his family asks to start disulfiram. What does the label say?",
     "options": [
      {
       "t": "Start at half dose"
      },
      {
       "t": "Do not give it"
      },
      {
       "t": "Give it at bedtime"
      },
      {
       "t": "Wait for withdrawal"
      }
     ],
     "answer": 1,
     "why": "It also needs at least 12 hours without alcohol.",
     "whyNot": [
      "The box bars it at any dose while intoxicated.",
      "",
      "Bedtime is a timing choice after the alcohol-free wait.",
      "That is the rule before buprenorphine, not the disulfiram rule."
     ],
     "from": [
      "disulfiram",
      "buprenorphine"
     ],
     "mk": "su-mk-08"
    },
    {
     "id": "su-q-14",
     "pool": "post",
     "topic": "Withdrawal: Drugs for substance use disorders",
     "kind": "fact",
     "stem": "Which drug is labelled to ease opioid withdrawal and allow abrupt stopping?",
     "options": [
      {
       "t": "Clonidine",
       "drug": "clonidine"
      },
      {
       "t": "Guanfacine",
       "drug": "guanfacine"
      },
      {
       "t": "Lofexidine",
       "drug": "lofexidine"
      },
      {
       "t": "Varenicline",
       "drug": "varenicline"
      }
     ],
     "answer": 2,
     "why": "It is used for up to 14 days; watch blood pressure, pulse and QT.",
     "whyNot": [
      "Its opioid withdrawal use is off-label.",
      "Off-label for withdrawal, on weak evidence.",
      "",
      "It is for stopping smoking."
     ],
     "from": [
      "lofexidine",
      "clonidine",
      "guanfacine",
      "varenicline"
     ],
     "mk": "su-mk-09"
    },
    {
     "id": "su-q-15",
     "pool": "post",
     "topic": "Clozapine: Drugs for substance use disorders",
     "kind": "case",
     "stem": "A man on clozapine stops smoking and uses a nicotine patch. What happens to clozapine levels?",
     "options": [
      {
       "t": "They fall"
      },
      {
       "t": "They stay the same"
      },
      {
       "t": "Only olanzapine rises"
      },
      {
       "t": "They rise"
      }
     ],
     "answer": 3,
     "why": "Watch levels and side effects in the first week.",
     "whyNot": [
      "Smoking lowers levels, so stopping raises them.",
      "The patch does not keep levels down.",
      "Clozapine rises too.",
      ""
     ],
     "from": [
      "nicotine"
     ],
     "mk": "su-mk-10"
    },
    {
     "id": "su-q-16",
     "pool": "retest",
     "topic": "Breathing: Drugs for substance use disorders",
     "kind": "fact",
     "stem": "In the app's profiles, which of these four is rated lowest for breathing depression?",
     "options": [
      {
       "t": "Naltrexone",
       "drug": "naltrexone"
      },
      {
       "t": "Methadone",
       "drug": "methadone"
      },
      {
       "t": "Buprenorphine",
       "drug": "buprenorphine"
      },
      {
       "t": "Tramadol",
       "drug": "tramadol"
      }
     ],
     "answer": 0,
     "why": "Low rating is not safety: after the block fades, opioid overdose can be fatal.",
     "whyNot": [
      "",
      "Rated high.",
      "Rated moderate.",
      "Rated moderate."
     ],
     "from": [
      "naltrexone",
      "methadone",
      "buprenorphine",
      "tramadol"
     ],
     "mk": "su-mk-05",
     "cmp": "resp"
    },
    {
     "id": "su-q-17",
     "pool": "retest",
     "topic": "CYP2D6: Drugs for substance use disorders",
     "kind": "fact",
     "stem": "Which painkiller is changed by CYP2D6 into a much stronger mu binder?",
     "options": [
      {
       "t": "Morphine",
       "drug": "morphine"
      },
      {
       "t": "Tramadol",
       "drug": "tramadol"
      },
      {
       "t": "Fentanyl",
       "drug": "fentanyl"
      },
      {
       "t": "Methadone",
       "drug": "methadone"
      }
     ],
     "answer": 1,
     "why": "The product is M1.",
     "whyNot": [
      "Mainly glucuronidated, not CYP dependent.",
      "",
      "Metabolised mainly by CYP3A4.",
      "Several CYPs break it down; no stronger binder is named."
     ],
     "from": [
      "tramadol",
      "morphine",
      "fentanyl",
      "methadone"
     ],
     "mk": "su-mk-07"
    },
    {
     "id": "su-q-18",
     "pool": "retest",
     "topic": "QT: Drugs for substance use disorders",
     "kind": "fact",
     "stem": "Which of these carries a boxed warning for QT prolongation?",
     "options": [
      {
       "t": "Morphine",
       "drug": "morphine"
      },
      {
       "t": "Lofexidine",
       "drug": "lofexidine"
      },
      {
       "t": "Methadone",
       "drug": "methadone"
      },
      {
       "t": "Fentanyl",
       "drug": "fentanyl"
      }
     ],
     "answer": 2,
     "why": "Cases were mostly above 200 mg a day.",
     "whyNot": [
      "Its box does not name QT.",
      "It prolongs QT but has no box.",
      "",
      "Its box does not name QT."
     ],
     "from": [
      "methadone",
      "morphine",
      "lofexidine",
      "fentanyl"
     ],
     "mk": "su-mk-02"
    },
    {
     "id": "su-q-19",
     "pool": "retest",
     "topic": "Thiamine: Drugs for substance use disorders",
     "kind": "case",
     "stem": "An at-risk drinker is hypoglycaemic and thiamine is not yet at hand. What does the entry say?",
     "options": [
      {
       "t": "Wait for the thiamine"
      },
      {
       "t": "Give oral thiamine, then wait"
      },
      {
       "t": "Withhold glucose today"
      },
      {
       "t": "Do not delay the glucose"
      }
     ],
     "answer": 3,
     "why": "Give thiamine as well; ASAM 2020 allows either order or together. Call for senior help and follow the hospital protocol.",
     "whyNot": [
      "Glucose is never held back in hypoglycaemia.",
      "Oral thiamine is not a reason to delay glucose.",
      "This would leave hypoglycaemia untreated.",
      ""
     ],
     "from": [
      "thiamine"
     ],
     "mk": "su-mk-08"
    },
    {
     "id": "su-q-20",
     "pool": "retest",
     "topic": "Stopping: Drugs for substance use disorders",
     "kind": "fact",
     "stem": "What can sudden stopping of clonidine cause?",
     "options": [
      {
       "t": "Rebound hypertension"
      },
      {
       "t": "Precipitated withdrawal"
      },
      {
       "t": "Serotonin syndrome"
      },
      {
       "t": "QT prolongation"
      }
     ],
     "answer": 0,
     "why": "Taper over 2 to 4 days.",
     "whyNot": [
      "",
      "That follows antagonists or early buprenorphine.",
      "That is listed for serotonergic opioids and drugs.",
      "That is listed for methadone and lofexidine, not for stopping clonidine."
     ],
     "from": [
      "clonidine",
      "methadone",
      "lofexidine"
     ],
     "mk": "su-mk-09"
    },
    {
     "id": "su-q-21",
     "pool": "retest",
     "topic": "Varenicline: Drugs for substance use disorders",
     "kind": "fact",
     "stem": "Which is the main side effect of varenicline?",
     "options": [
      {
       "t": "Bradycardia"
      },
      {
       "t": "Nausea"
      },
      {
       "t": "Constipation"
      },
      {
       "t": "Liver failure"
      }
     ],
     "answer": 1,
     "why": "30% on 1 mg twice a day against 10% on placebo.",
     "whyNot": [
      "That is listed for alpha-2 agonists.",
      "",
      "Listed, but less often than the main one.",
      "That is a disulfiram warning."
     ],
     "from": [
      "varenicline",
      "disulfiram",
      "clonidine"
     ],
     "mk": "su-mk-10"
    },
    {
     "id": "su-q-22",
     "pool": "retest",
     "topic": "Reversal: Drugs for substance use disorders",
     "kind": "fact",
     "stem": "Reversal with naloxone may be incomplete for which opioid?",
     "options": [
      {
       "t": "Morphine",
       "drug": "morphine"
      },
      {
       "t": "Methadone",
       "drug": "methadone"
      },
      {
       "t": "Buprenorphine",
       "drug": "buprenorphine"
      },
      {
       "t": "Fentanyl",
       "drug": "fentanyl"
      }
     ],
     "answer": 2,
     "why": "Larger or repeated doses and ventilatory support may be needed: call for senior help and follow the hospital protocol or poison centre.",
     "whyNot": [
      "Naloxone reverses it, though it may wear off first.",
      "The concern is that methadone outlasts naloxone.",
      "",
      "Repeat doses may be needed; the entry names partial agonists for incomplete reversal."
     ],
     "from": [
      "buprenorphine",
      "naloxone",
      "morphine",
      "methadone",
      "fentanyl"
     ],
     "mk": "su-mk-06"
    },
    {
     "id": "su-q-23",
     "pool": "retest",
     "topic": "Morphine: Drugs for substance use disorders",
     "kind": "fact",
     "stem": "What does the morphine entry say about treating opioid use disorder?",
     "options": [
      {
       "t": "It is first-line"
      },
      {
       "t": "It is boxed for it"
      },
      {
       "t": "Only in certified programmes"
      },
      {
       "t": "Not so used in the US"
      }
     ],
     "answer": 3,
     "why": "In the US it is not a treatment for this. A 2024 Canadian guideline offers slow-release oral morphine second-line; low-certainty data suggest higher mortality.",
     "whyNot": [
      "The entry says it is not a treatment for this in the US.",
      "The box does not concern this use.",
      "That is the US rule for methadone for opioid addiction.",
      ""
     ],
     "from": [
      "morphine",
      "methadone"
     ],
     "mk": "su-mk-01"
    }
   ],
   "monitoring": {
    "status": "reviewed",
    "reviewed": "2026-12-27",
    "tracks": [
     {
      "id": "mtd",
      "label": "Methadone",
      "title": "Methadone: start, then maintain",
      "steps": [
       {
        "when": "Before starting",
        "what": "**Current opioid use and tolerance**; give only with withdrawal symptoms and no sedation or intoxication; **benzodiazepines and other CNS depressants**; QT risk factors (low potassium or magnesium, cardiac hypertrophy, diuretics, conduction abnormalities, other **QT drugs**); **breathing**, severe asthma, bowel obstruction; other medicines for CYP and serotonin interactions"
       },
       {
        "when": "Day 1",
        "what": "**Supervised** single first dose of 20 to 30 mg, not above **30 mg**; look again at 2 to 4 hours; label: the day should not ordinarily exceed **40 mg**; **use less if tolerance is likely low** (it may be lost after more than 5 days without opioids)"
       },
       {
        "when": "Start and titration",
        "what": "Close watch for **sedation and breathing**, which is depressed later and for longer than pain is relieved; steady state takes 3 to 5 days"
       },
       {
        "when": "ECG",
        "what": "The entry states **no schedule**; watch closely if there are QT risk factors; guidelines differ: see the study guide"
       },
       {
        "when": "Every change of medicines",
        "what": "Check **CYP and QT** interactions, including stopping an inducer"
       },
       {
        "when": "Safety at home",
        "what": "**Safe storage**; tell patient and carers about naloxone or nalmefene and strongly consider prescribing it; naloxone wears off sooner than methadone, so the person still needs emergency care and watching"
       }
      ],
      "from": [
       "methadone"
      ]
     },
     {
      "id": "bup",
      "label": "Sublingual buprenorphine",
      "title": "Buprenorphine: start and maintenance",
      "steps": [
       {
        "when": "Before the first dose",
        "what": "**Objective moderate withdrawal**; time and type of the last opioid; on methadone or other long-acting opioids, buprenorphine alone for induction, generally not less than 24 hours after the last dose (hours alone do not make it safe)"
       },
       {
        "when": "Before and periodically",
        "what": "**Liver tests**"
       },
       {
        "when": "Throughout",
        "what": "**Sedation and breathing**, benzodiazepines and alcohol; QTc risk factors"
       },
       {
        "when": "Visits",
        "what": "Weekly in the first month (monthly may do once stable); **urine drug testing**"
       },
       {
        "when": "Mouth",
        "what": "**Dental check-ups**; after the dose dissolves, rinse, swallow and wait at least 1 hour before brushing"
       },
       {
        "when": "Liver impairment",
        "what": "Severe: **avoid the combination**; moderate: not for induction"
       },
       {
        "when": "Overdose rescue",
        "what": "Offer **naloxone**"
       }
      ],
      "from": [
       "buprenorphine",
       "buprenorphine-naloxone"
      ]
     },
     {
      "id": "inj",
      "label": "Injections",
      "title": "Buprenorphine and naltrexone injections",
      "head": [
       "When or what",
       "What to do"
      ],
      "steps": [
       {
        "when": "Buprenorphine: before",
        "what": "Transmucosal dose first (or existing treatment); if new to buprenorphine, give it only in **objective withdrawal**; **liver tests**; QT risk factors; Brixadi: latex allergy"
       },
       {
        "when": "Buprenorphine: after",
        "what": "Watch **breathing**, **withdrawal and sedation**; liver tests at baseline, then monthly on Sublocade and periodically on Brixadi; injection site for infection or tampering"
       },
       {
        "when": "Buprenorphine: never",
        "what": "**Never IV**; a healthcare provider gives it under the REMS"
       },
       {
        "when": "Buprenorphine: after stopping",
        "what": "Watch for **withdrawal for several months**"
       },
       {
        "when": "Naltrexone: before each start or restart",
        "what": "Confirm **opioid-free** (history, urine screen, naloxone challenge if needed)"
       },
       {
        "when": "Naltrexone: follow-up",
        "what": "**Injection site** (severe reactions may need surgery); liver tests and hepatitis signs; **mood and suicidal thoughts**"
       },
       {
        "when": "Naltrexone: every injection",
        "what": "Teach **overdose risk** and how to get naloxone or nalmefene"
       }
      ],
      "from": [
       "buprenorphine",
       "buprenorphine-er",
       "naltrexone-er"
      ]
     },
     {
      "id": "ntx",
      "label": "Naltrexone tablets",
      "title": "Naltrexone tablets",
      "steps": [
       {
        "when": "Before the first dose",
        "what": "**Opioid-free** at least 7 to 10 days (up to 2 weeks after buprenorphine or methadone); urine screen or naloxone challenge if in doubt"
       },
       {
        "when": "Liver",
        "what": "**Not in acute hepatitis or liver failure**. Stop and investigate for **dark urine, jaundice, abdominal pain**; single doses above 50 mg carry more liver risk"
       },
       {
        "when": "At every visit",
        "what": "**Mood and suicidal thoughts**"
       },
       {
        "when": "Pain or surgery",
        "what": "**Opioid painkillers may not work** and are contraindicated with it; trying to override the block is dangerous. Use regional or non-opioid pain relief."
       },
       {
        "when": "After stopping or missed doses",
        "what": "**Overdose risk**: counsel on it and on reversal drugs"
       }
      ],
      "from": [
       "naltrexone",
       "naltrexone-er"
      ]
     },
     {
      "id": "dis",
      "label": "Disulfiram",
      "title": "Disulfiram: consent, liver and hidden alcohol",
      "steps": [
       {
        "when": "Before starting",
        "what": "**Full knowledge**, not intoxicated, at least **12 hours** without alcohol (US label); severe heart muscle disease, coronary occlusion and psychoses are contraindications"
       },
       {
        "when": "Liver",
        "what": "**Liver tests** at baseline and follow-up (label suggests 10 to 14 days); blood count and chemistry"
       },
       {
        "when": "During treatment",
        "what": "Watch for **psychosis, neuritis** and signs of hepatitis"
       },
       {
        "when": "Daily life",
        "what": "Identification card; avoid **hidden alcohol** (sauces, vinegars, cough mixtures, tonics, aftershave lotions, back rubs)"
       },
       {
        "when": "After the last dose",
        "what": "Reactions can still happen for up to **14 days**"
       }
      ],
      "from": [
       "disulfiram"
      ]
     },
     {
      "id": "aca",
      "label": "Acamprosate, thiamine",
      "title": "Acamprosate and thiamine",
      "head": [
       "Drug and when",
       "What to follow"
      ],
      "steps": [
       {
        "when": "Acamprosate: before and during",
        "what": "**Kidney function**, especially in older patients; abstinent at the start"
       },
       {
        "when": "Acamprosate: throughout",
        "what": "**Mood and suicidal thoughts**; tell family and carers"
       },
       {
        "when": "Thiamine: at risk and getting glucose",
        "what": "**Give thiamine** (EFNS: before carbohydrate; ASAM 2020: either order or together). **Never hold back glucose** in hypoglycaemia"
       },
       {
        "when": "Thiamine: by injection",
        "what": "**Anaphylaxis** is rare but can be fatal: have resuscitation facilities and watch for sneezing, wheeze or collapse. Do not withhold it over this fear when Wernicke is possible. If anaphylaxis happens, call for senior help and follow the hospital protocol"
       },
       {
        "when": "Thiamine: Pabrinex",
        "what": "IV product **IV only**, IM product **IM only**"
       }
      ],
      "from": [
       "acamprosate",
       "thiamine"
      ]
     },
     {
      "id": "a2",
      "label": "Alpha-2 agonists",
      "title": "Alpha-2 agonists in opioid withdrawal",
      "steps": [
       {
        "when": "Before starting (lofexidine)",
        "what": "**Avoid** with congenital long QT, severe coronary insufficiency, recent MI, cerebrovascular disease, chronic renal failure or marked bradycardia; **ECG** with heart failure, bradyarrhythmia, liver or kidney impairment, methadone or other QT drugs; correct electrolytes first"
       },
       {
        "when": "Clonidine patch",
        "what": "**Remove the patch** before MRI, cardioversion or defibrillation"
       },
       {
        "when": "Before doses and with changes",
        "what": "**Blood pressure and pulse**; dizziness, fainting"
       },
       {
        "when": "Throughout",
        "what": "**Sleepiness**; rise slowly; care with driving; keep hydrated"
       },
       {
        "when": "Stopping",
        "what": "**Taper** (clonidine and lofexidine over 2 to 4 days); guanfacine rebound can come 2 to 4 days later"
       },
       {
        "when": "At discharge",
        "what": "**Overdose education**: tolerance has fallen, and restarting opioids can be fatal"
       }
      ],
      "from": [
       "clonidine",
       "lofexidine",
       "guanfacine"
      ]
     },
     {
      "id": "smo",
      "label": "Stopping smoking",
      "title": "Smoking cessation",
      "steps": [
       {
        "when": "Nicotine: before",
        "what": "Heart disease, recent heart attack, arrhythmia, angina, high blood pressure, ulcer, diabetes, seizures, overactive thyroid, pheochromocytoma: **get medical advice**"
       },
       {
        "when": "Nicotine: during",
        "what": "Cigarettes used, craving and technique; add a **fast-acting form** if craving persists"
       },
       {
        "when": "Varenicline: during and on stopping",
        "what": "**Mood, behaviour and suicidal thoughts**: stop and call at once; rash or face swelling: stop"
       },
       {
        "when": "Varenicline: kidneys",
        "what": "Renal function in older patients and kidney disease; lower dose if severe"
       },
       {
        "when": "On clozapine",
        "what": "**Levels and side effects** in the first week after quitting, and again if smoking restarts"
       },
       {
        "when": "Other medicines",
        "what": "Olanzapine, theophylline, warfarin (INR), insulin, propranolol and methadone may need checking; benzodiazepines may sedate more"
       }
      ],
      "from": [
       "nicotine",
       "varenicline"
      ]
     },
     {
      "id": "od",
      "label": "Overdose reversal",
      "title": "Opioid overdose: recognise, reverse, keep watching",
      "head": [
       "Step",
       "What to do"
      ],
      "steps": [
       {
        "when": "Signs",
        "what": "**Slow or stopped breathing**, unresponsiveness or coma, pinpoint pupils (may widen with low oxygen)"
       },
       {
        "when": "First actions",
        "what": "No pulse or no normal breathing: start CPR and call the resuscitation team. Otherwise **airway and breathing**; **naloxone** (or nalmefene), which must not delay CPR or ventilation; call for senior help and follow the hospital protocol or poison centre"
       },
       {
        "when": "No response or drowsiness returns",
        "what": "**Repeat** the antagonist; with no response after repeated doses, question the diagnosis; call for senior help and follow the hospital protocol or poison centre"
       },
       {
        "when": "Afterwards",
        "what": "**Stay and observe**: the opioid can outlast the antagonist; after a fentanyl patch overdose monitor at least 72 to 96 hours"
       },
       {
        "when": "Patches",
        "what": "**Remove all patches**"
       },
       {
        "when": "Waking up",
        "what": "**Withdrawal** can be precipitated in dependent people; check blood pressure and heart rhythm; in newborns of dependent mothers it can be life-threatening"
       },
       {
        "when": "Tramadol or buprenorphine",
        "what": "Tramadol: the overdose can cause **seizures**, and naloxone may raise that risk: call senior help early and follow the hospital protocol or poison centre. Buprenorphine: reversal may be **incomplete** and breathing support may be needed: call for senior help and follow the hospital protocol or poison centre"
       }
      ],
      "from": [
       "naloxone",
       "nalmefene",
       "fentanyl",
       "morphine",
       "tramadol"
      ]
     }
    ],
    "questions": [
     {
      "id": "su-mon-1",
      "pool": "part",
      "topic": "Monitoring: Drugs for substance use disorders",
      "kind": "fact",
      "stem": "What does the methadone entry say about an ECG schedule?",
      "options": [
       {
        "t": "Every week"
       },
       {
        "t": "None is stated"
       },
       {
        "t": "Before each dose"
       },
       {
        "t": "Once a year only"
       }
      ],
      "answer": 1,
      "why": "It asks for close monitoring during start and titration, especially with QT risk factors.",
      "whyNot": [
       "",
       "",
       "",
       ""
      ],
      "from": [
       "methadone"
      ]
     },
     {
      "id": "su-mon-2",
      "pool": "part",
      "topic": "Monitoring: Drugs for substance use disorders",
      "kind": "fact",
      "stem": "Which test does the entry ask for before buprenorphine and again periodically?",
      "options": [
       {
        "t": "Serum drug levels"
       },
       {
        "t": "Serum lipid tests"
       },
       {
        "t": "Liver function tests"
       },
       {
        "t": "Thyroid function"
       }
      ],
      "answer": 2,
      "why": "Sublocade: baseline and monthly.",
      "whyNot": [
       "",
       "",
       "",
       ""
      ],
      "from": [
       "buprenorphine"
      ]
     },
     {
      "id": "su-mon-3",
      "pool": "part",
      "topic": "Monitoring: Drugs for substance use disorders",
      "kind": "case",
      "stem": "A woman is due her next naltrexone injection after missing one. What is checked first?",
      "options": [
       {
        "t": "That her ECG is normal"
       },
       {
        "t": "That her sodium is normal"
       },
       {
        "t": "That she has had glucose"
       },
       {
        "t": "That she is opioid-free"
       }
      ],
      "answer": 3,
      "why": "Opioid-free status is confirmed before every start or restart.",
      "whyNot": [
       "",
       "",
       "",
       ""
      ],
      "from": [
       "naltrexone-er"
      ]
     },
     {
      "id": "su-mon-4",
      "pool": "part",
      "topic": "Monitoring: Drugs for substance use disorders",
      "kind": "fact",
      "stem": "Which function is checked before and during acamprosate?",
      "options": [
       {
        "t": "Kidney function"
       },
       {
        "t": "Liver function"
       },
       {
        "t": "Thyroid function"
       },
       {
        "t": "Lung function"
       }
      ],
      "answer": 0,
      "why": "It is cleared by the kidneys.",
      "whyNot": [
       "",
       "",
       "",
       ""
      ],
      "from": [
       "acamprosate"
      ]
     },
     {
      "id": "su-mon-5",
      "pool": "part",
      "topic": "Monitoring: Drugs for substance use disorders",
      "kind": "case",
      "stem": "A man on lofexidine feels faint. What is checked before the next dose?",
      "options": [
       {
        "t": "Liver and kidney tests"
       },
       {
        "t": "Blood pressure and pulse"
       },
       {
        "t": "Urine pH and volume"
       },
       {
        "t": "Weight and height"
       }
      ],
      "answer": 1,
      "why": "Reduce, delay or skip the next dose and call the prescriber.",
      "whyNot": [
       "",
       "",
       "",
       ""
      ],
      "from": [
       "lofexidine"
      ]
     },
     {
      "id": "su-mon-6",
      "pool": "part",
      "topic": "Monitoring: Drugs for substance use disorders",
      "kind": "case",
      "stem": "A man on varenicline becomes agitated and low. What does the entry say?",
      "options": [
       {
        "t": "Add a nicotine patch"
       },
       {
        "t": "Finish the 12 weeks"
       },
       {
        "t": "Stop and call at once"
       },
       {
        "t": "Take it with a meal"
       }
      ],
      "answer": 2,
      "why": "Neuropsychiatric events need the drug stopped and the prescriber called.",
      "whyNot": [
       "",
       "",
       "",
       ""
      ],
      "from": [
       "varenicline"
      ]
     }
    ]
   },
   "interactions": {
    "status": "reviewed",
    "reviewed": "2026-12-27",
    "lead": "The pairs worth knowing by heart. Each drug page lists more.",
    "pairs": [
     {
      "a": "Opioid agonists, including buprenorphine",
      "b": "benzodiazepines, alcohol and other CNS depressants",
      "text": "**Sedation, respiratory depression, coma and death**.",
      "dir": "risk",
      "from": [
       "methadone",
       "buprenorphine",
       "buprenorphine-naloxone",
       "buprenorphine-er",
       "morphine",
       "fentanyl",
       "tramadol"
      ]
     },
     {
      "a": "Morphine or tramadol",
      "b": "MAOIs",
      "text": "**Contraindicated**, also within 14 days of one.",
      "dir": "no",
      "from": [
       "morphine",
       "tramadol"
      ]
     },
     {
      "a": "Buprenorphine products or fentanyl",
      "b": "MAOIs",
      "text": "**Not recommended**, also within 14 days of stopping one.",
      "dir": "no",
      "from": [
       "buprenorphine",
       "buprenorphine-naloxone",
       "buprenorphine-er",
       "fentanyl"
      ]
     },
     {
      "a": "Methadone, morphine, fentanyl, tramadol or buprenorphine products",
      "b": "SSRIs, SNRIs, tricyclics and other serotonergic drugs",
      "text": "**Serotonin syndrome** (methadone: avoid MAOIs within 14 days). With tramadol, SSRIs and tricyclics also add **seizure** risk.",
      "dir": "risk",
      "from": [
       "methadone",
       "morphine",
       "fentanyl",
       "tramadol",
       "buprenorphine",
       "buprenorphine-naloxone",
       "buprenorphine-er"
      ]
     },
     {
      "a": "Methadone",
      "b": "inhibitors of CYP3A4, 2B6, 2C19, 2C9 or 2D6",
      "text": "Levels **rise**; watch breathing and sedation, as overdose can be fatal.",
      "dir": "up",
      "from": [
       "methadone"
      ]
     },
     {
      "a": "Methadone",
      "b": "rifampicin, carbamazepine, phenytoin, phenobarbital or St John's wort (inducers)",
      "text": "Levels **fall** (withdrawal). **Stopping** one raises them and can cause **fatal breathing depression**.",
      "dir": "risk",
      "from": [
       "methadone"
      ]
     },
     {
      "a": "Methadone",
      "b": "antivirals such as efavirenz, nevirapine or ritonavir-boosted protease inhibitors",
      "text": "Levels **can fall**: watch for withdrawal. Do not assume a protease inhibitor raises them.",
      "dir": "down",
      "from": [
       "methadone"
      ]
     },
     {
      "a": "Buprenorphine products",
      "b": "CYP3A4 inhibitors or inducers",
      "text": "Inhibitors **raise** levels; inducers such as rifampicin or carbamazepine **lower** them. Monitor and adjust.",
      "dir": "risk",
      "from": [
       "buprenorphine",
       "buprenorphine-naloxone",
       "buprenorphine-er"
      ]
     },
     {
      "a": "Fentanyl",
      "b": "CYP3A4 inhibitors, including grapefruit juice",
      "text": "Levels **rise**, which can be fatal. Inducers lower them, and **stopping an inducer raises** them.",
      "dir": "up",
      "from": [
       "fentanyl"
      ]
     },
     {
      "a": "Tramadol",
      "b": "fluoxetine, paroxetine or bupropion (CYP2D6 inhibitors)",
      "text": "More tramadol and **less M1**; stopping the inhibitor can cause opioid toxicity.",
      "dir": "risk",
      "from": [
       "tramadol"
      ]
     },
     {
      "a": "Tramadol",
      "b": "carbamazepine",
      "text": "**Not recommended**: inducers lower levels.",
      "dir": "no",
      "from": [
       "tramadol"
      ]
     },
     {
      "a": "Methadone, morphine, fentanyl or tramadol",
      "b": "buprenorphine or other partial or mixed opioids",
      "text": "**Avoid**. Risk of less pain relief or **precipitated withdrawal**.",
      "dir": "no",
      "from": [
       "methadone",
       "morphine",
       "fentanyl",
       "tramadol"
      ]
     },
     {
      "a": "Naloxone or nalmefene",
      "b": "buprenorphine",
      "text": "Reversal **may be incomplete**; larger or repeated doses and breathing support may be needed. Call for senior help and follow the hospital protocol or poison centre.",
      "dir": "risk",
      "from": [
       "naloxone",
       "nalmefene"
      ]
     },
     {
      "a": "Naltrexone",
      "b": "opioid medicines, including some cough and diarrhoea remedies",
      "text": "**Contraindicated** with opioid painkillers; they are blocked, and trying to override the block is dangerous.",
      "dir": "no",
      "from": [
       "naltrexone",
       "naltrexone-er"
      ]
     },
     {
      "a": "Nalmefene tablet (Selincro)",
      "b": "opioids, including methadone and buprenorphine",
      "text": "**Contraindicated**. Stop it 1 week before planned opioid use.",
      "dir": "no",
      "from": [
       "nalmefene"
      ]
     },
     {
      "a": "Methadone",
      "b": "other QT-prolonging drugs, including lofexidine",
      "text": "**QT effects add up**: caution and ECG.",
      "dir": "risk",
      "from": [
       "methadone",
       "lofexidine"
      ]
     },
     {
      "a": "Lofexidine",
      "b": "oral naltrexone",
      "text": "Naltrexone may **work less well** if taken within 2 hours of lofexidine.",
      "dir": "down",
      "from": [
       "lofexidine"
      ]
     },
     {
      "a": "Lofexidine",
      "b": "paroxetine and other CYP2D6 inhibitors",
      "text": "Lofexidine exposure **rises** (about 28% with paroxetine).",
      "dir": "up",
      "from": [
       "lofexidine"
      ]
     },
     {
      "a": "Clonidine",
      "b": "beta-blockers, digoxin, diltiazem or verapamil",
      "text": "**Bradycardia and AV block**: monitor heart rate.",
      "dir": "risk",
      "from": [
       "clonidine"
      ]
     },
     {
      "a": "Clonidine, lofexidine or guanfacine",
      "b": "alcohol and other sedatives",
      "text": "**Sedation adds up**.",
      "dir": "risk",
      "from": [
       "clonidine",
       "lofexidine",
       "guanfacine"
      ]
     },
     {
      "a": "Disulfiram",
      "b": "alcohol (also hidden in sauces, cough mixtures, tonics or lotions), current or recent metronidazole, or paraldehyde",
      "text": "**Contraindicated**.",
      "dir": "no",
      "from": [
       "disulfiram"
      ]
     },
     {
      "a": "Disulfiram",
      "b": "phenytoin or warfarin",
      "text": "Phenytoin levels or clotting time **may rise**: check and adjust.",
      "dir": "up",
      "from": [
       "disulfiram"
      ]
     },
     {
      "a": "Disulfiram",
      "b": "isoniazid",
      "text": "Watch for unsteady gait or mental change; **stop disulfiram** if they occur.",
      "dir": "risk",
      "from": [
       "disulfiram"
      ]
     },
     {
      "a": "Stopping smoking, with or without nicotine replacement",
      "b": "clozapine or olanzapine",
      "text": "Levels **rise** (clozapine a mean of 72%).",
      "dir": "up",
      "from": [
       "nicotine"
      ]
     },
     {
      "a": "Morphine",
      "b": "P-gp inhibitors such as quinidine or verapamil",
      "text": "Exposure can **about double**.",
      "dir": "up",
      "from": [
       "morphine"
      ]
     },
     {
      "a": "Varenicline",
      "b": "alcohol",
      "text": "**Stronger intoxication**, sometimes with aggression and memory loss: drink less until the effect is known.",
      "dir": "risk",
      "from": [
       "varenicline"
      ]
     },
     {
      "a": "Varenicline",
      "b": "nicotine patch",
      "text": "**More side effects** (36% stopped against 6% with patch plus placebo).",
      "dir": "risk",
      "from": [
       "varenicline"
      ]
     }
    ],
    "questions": [
     {
      "id": "su-int-1",
      "pool": "part",
      "topic": "Interactions: Drugs for substance use disorders",
      "kind": "case",
      "stem": "A man on methadone stops carbamazepine. What may happen to his methadone level?",
      "options": [
       {
        "t": "It may fall"
       },
       {
        "t": "It may rise"
       },
       {
        "t": "It stays the same"
       },
       {
        "t": "It halves"
       }
      ],
      "answer": 1,
      "why": "Stopping an inducer can raise levels.",
      "whyNot": [
       "",
       "",
       "",
       ""
      ],
      "from": [
       "methadone"
      ]
     },
     {
      "id": "su-int-2",
      "pool": "part",
      "topic": "Interactions: Drugs for substance use disorders",
      "kind": "fact",
      "stem": "Which pair is contraindicated?",
      "options": [
       {
        "t": "Fentanyl and grapefruit juice"
       },
       {
        "t": "Varenicline and nicotine patch"
       },
       {
        "t": "Disulfiram and metronidazole"
       },
       {
        "t": "Acamprosate and naltrexone"
       }
      ],
      "answer": 2,
      "why": "The disulfiram label bars it.",
      "whyNot": [
       "",
       "",
       "",
       ""
      ],
      "from": [
       "disulfiram",
       "fentanyl",
       "varenicline",
       "acamprosate"
      ]
     },
     {
      "id": "su-int-3",
      "pool": "part",
      "topic": "Interactions: Drugs for substance use disorders",
      "kind": "case",
      "stem": "A woman takes naltrexone and needs pain relief. What will opioid painkillers do?",
      "options": [
       {
        "t": "Work as usual"
       },
       {
        "t": "Work doubly"
       },
       {
        "t": "Clear faster"
       },
       {
        "t": "Be blocked"
       }
      ],
      "answer": 3,
      "why": "Use regional or non-opioid analgesia; opioids only with anaesthesia-level monitoring.",
      "whyNot": [
       "",
       "",
       "",
       ""
      ],
      "from": [
       "naltrexone-er"
      ]
     },
     {
      "id": "su-int-4",
      "pool": "part",
      "topic": "Interactions: Drugs for substance use disorders",
      "kind": "fact",
      "stem": "What can fluoxetine do to tramadol?",
      "options": [
       {
        "t": "Cut its M1 product"
       },
       {
        "t": "Raise its M1 product"
       },
       {
        "t": "Block its serotonin"
       },
       {
        "t": "Remove all its risk"
       }
      ],
      "answer": 0,
      "why": "Serotonin syndrome and seizure risk also rise with SSRIs.",
      "whyNot": [
       "",
       "",
       "",
       ""
      ],
      "from": [
       "tramadol"
      ]
     },
     {
      "id": "su-int-5",
      "pool": "part",
      "topic": "Interactions: Drugs for substance use disorders",
      "kind": "case",
      "stem": "A man on methadone is offered buprenorphine as an extra. What does the methadone entry warn of?",
      "options": [
       {
        "t": "Rebound hypertension"
       },
       {
        "t": "Precipitated withdrawal"
       },
       {
        "t": "Disulfiram reaction"
       },
       {
        "t": "Wernicke disease"
       }
      ],
      "answer": 1,
      "why": "Partial and mixed opioids are to be avoided.",
      "whyNot": [
       "",
       "",
       "",
       ""
      ],
      "from": [
       "methadone"
      ]
     },
     {
      "id": "su-int-6",
      "pool": "part",
      "topic": "Interactions: Drugs for substance use disorders",
      "kind": "fact",
      "stem": "Which drug may make oral naltrexone work less well if taken within 2 hours of it?",
      "options": [
       {
        "t": "Clonidine",
        "drug": "clonidine"
       },
       {
        "t": "Guanfacine",
        "drug": "guanfacine"
       },
       {
        "t": "Lofexidine",
        "drug": "lofexidine"
       },
       {
        "t": "Varenicline",
        "drug": "varenicline"
       }
      ],
      "answer": 2,
      "why": "The lofexidine entry names this.",
      "whyNot": [
       "",
       "",
       "",
       ""
      ],
      "from": [
       "lofexidine",
       "clonidine",
       "guanfacine",
       "varenicline"
      ]
     }
    ]
   },
   "special": {
    "status": "reviewed",
    "reviewed": "2026-12-27",
    "cols": [
     {
      "id": "kidney",
      "label": "Kidney",
      "shared": "No specific advice does not mean no risk or no need to adjust. Read the entry.",
      "cats": [
       {
        "label": "Contraindicated if severe",
        "drugs": {
         "acamprosate": "CrCl 30 or below; lower dose at 30 to 50",
         "nalmefene": "Selincro tablet: eGFR under 30; overdose: no change for one episode"
        }
       },
       {
        "label": "Lower dose, slower start or adjustment",
        "drugs": {
         "clonidine": "Consider a lower start",
         "fentanyl": "Patch: half if mild or moderate; avoid if severe",
         "guanfacine": "Low end of the range",
         "lofexidine": "Lower at eGFR under 90; watch QT",
         "methadone": "Start lower, titrate slowly",
         "morphine": "Active metabolite builds up",
         "tramadol": "CrCl under 30: longer gap, lower maximum",
         "varenicline": "Lower maximum if severe or on dialysis"
        }
       },
       {
        "label": "Caution; no dose given",
        "drugs": {
         "disulfiram": "Nephritis",
         "naloxone": "Not established",
         "naltrexone": "Tablets: caution",
         "naltrexone-er": "Moderate or severe: not studied",
         "thiamine": "Aluminium can build up with long injection use"
        }
       },
       {
        "label": "Little or no study; no dose change given",
        "drugs": {
         "buprenorphine": "Small IV study on dialysis: no difference",
         "buprenorphine-naloxone": "Naloxone effect unknown on dialysis",
         "buprenorphine-er": "Not studied"
        }
       },
       {
        "label": "No specific dose advice",
        "drugs": {
         "nicotine": ""
        }
       }
      ]
     },
     {
      "id": "liver",
      "label": "Liver",
      "shared": "No specific advice does not mean no risk or no need to adjust. Read the entry.",
      "cats": [
       {
        "label": "Contraindicated if severe",
        "drugs": {
         "nalmefene": "Selincro tablet; overdose: no change for one episode"
        }
       },
       {
        "label": "Avoided or not recommended for some products or stages",
        "drugs": {
         "buprenorphine": "Moderate: not for induction; severe: avoid combination; injections: not for moderate or severe",
         "buprenorphine-naloxone": "Avoid if severe; moderate: not for induction",
         "buprenorphine-er": "Not recommended if moderate or severe",
         "fentanyl": "Patch: half if mild or moderate; avoid if severe",
         "naltrexone": "Not in acute hepatitis or liver failure; avoid in decompensated cirrhosis; tablet exposure rises 5 to 10-fold in cirrhosis"
        }
       },
       {
        "label": "Lower dose, slower start or adjustment",
        "drugs": {
         "lofexidine": "Lower by Child-Pugh score; watch QT",
         "methadone": "Start lower, titrate slowly",
         "morphine": "Start lower",
         "tramadol": "Severe: lower and less often"
        }
       },
       {
        "label": "Caution",
        "drugs": {
         "disulfiram": "Can cause liver failure",
         "guanfacine": "Chronic liver failure",
         "naloxone": "Not established"
        }
       },
       {
        "label": "No dose change stated (severe may be unstudied)",
        "drugs": {
         "acamprosate": "Child-Pugh A or B",
         "naltrexone-er": "A or B; stop if acute hepatitis; guidelines: not in liver failure",
         "thiamine": "Not formally studied",
         "varenicline": ""
        }
       },
       {
        "label": "No specific dose advice",
        "drugs": {
         "clonidine": "",
         "nicotine": ""
        }
       }
      ]
     },
     {
      "id": "older",
      "label": "Older adults",
      "shared": "The rows group what each entry says about age. A drug in a lower row is not thereby recommended.",
      "cats": [
       {
        "label": "Lower dose or low start advised",
        "drugs": {
         "clonidine": "Consider a lower start",
         "disulfiram": "Low end of the range",
         "fentanyl": "Start low; breathing",
         "guanfacine": "Start low; longer half-life",
         "lofexidine": "Not studied over 65; consider reduced doses",
         "methadone": "Start low, go slowly",
         "morphine": "Low end; breathing and kidneys",
         "tramadol": "Start low; lower maximum over 75"
        }
       },
       {
        "label": "Caution and monitoring",
        "drugs": {
         "buprenorphine": "Few studied",
         "buprenorphine-naloxone": "Sedation and breathing",
         "buprenorphine-er": "Few studied",
         "nalmefene": "Little studied"
        }
       },
       {
        "label": "Too few studied to say",
        "drugs": {
         "acamprosate": "Check kidney function",
         "naltrexone": "",
         "naltrexone-er": "Kidney function may need checking"
        }
       },
       {
        "label": "No dose change stated",
        "drugs": {
         "naloxone": "",
         "nicotine": "Check for heart disease",
         "thiamine": "",
         "varenicline": "Watch kidney function"
        }
       }
      ]
     },
     {
      "id": "children",
      "label": "Under 18",
      "shared": "A labelled use at one age or for one purpose is not approval for another.",
      "cats": [
       {
        "label": "Contraindicated at some ages",
        "drugs": {
         "tramadol": "Under 12; under 18 after tonsil or adenoid surgery; avoid at 12 to 18 with breathing risk; not for ultra-rapid metabolisers"
        }
       },
       {
        "label": "Not recommended",
        "drugs": {
         "varenicline": "Efficacy not shown at 16 and under"
        }
       },
       {
        "label": "Only on medical advice",
        "drugs": {
         "nicotine": ""
        }
       },
       {
        "label": "Labelled use in children for some forms or ages",
        "drugs": {
         "naloxone": "From birth; in newborns of dependent mothers withdrawal can be life-threatening",
         "nalmefene": "Spray and auto-injector from 12; injection not established; tablet not under 18",
         "morphine": "Some oral forms, for acute pain; IV not established; a swallowed extended-release dose can kill a child",
         "thiamine": "Age limits differ by product"
        }
       },
       {
        "label": "Not established below a set age",
        "drugs": {
         "fentanyl": "Under 2; a patch can kill a child",
         "guanfacine": "Under 12"
        }
       },
       {
        "label": "Not established",
        "drugs": {
         "methadone": "Under 18",
         "buprenorphine": "Sublingual labels; ASAM 2020 mentions age 16: check the current label and get specialist advice",
         "buprenorphine-naloxone": "A child swallowing it can die",
         "buprenorphine-er": "",
         "naltrexone": "",
         "naltrexone-er": "",
         "acamprosate": "",
         "disulfiram": "",
         "lofexidine": "",
         "clonidine": "Small amounts can poison a child"
        }
       }
      ]
     },
     {
      "id": "pregnancy",
      "label": "Pregnancy",
      "shared": "Read the full entry before drawing any conclusion. The rows group what each one says.",
      "cats": [
       {
        "label": "Neonatal opioid withdrawal expected or to be watched for; dose may need changing",
        "drugs": {
         "methadone": "Higher or divided doses may be needed; newborn withdrawal expected and treatable",
         "buprenorphine": "Dose may rise; newborn withdrawal expected and treatable",
         "buprenorphine-naloxone": "Dose may rise; watch the newborn"
        }
       },
       {
        "label": "Only if benefit justifies or outweighs the risk",
        "drugs": {
         "acamprosate": "Harm in animals",
         "disulfiram": "Safe use not established",
         "buprenorphine-er": "Brixadi label; neonatal withdrawal expected, treatable",
         "thiamine": "UK 125 mg/mL injection; US label also lists neuritis of pregnancy with severe vomiting"
        }
       },
       {
        "label": "Harm to the fetus or newborn is a stated concern",
        "drugs": {
         "morphine": "May harm the fetus; neonatal withdrawal",
         "fentanyl": "Neonatal withdrawal with prolonged use; patch not around labour",
         "tramadol": "Neonatal withdrawal; harm in animals"
        }
       },
       {
        "label": "Overdose rescue: see the fetal effects",
        "drugs": {
         "naloxone": "May cause fetal withdrawal; assess the fetus",
         "nalmefene": "Do not withhold overdose treatment (spray, auto-injector); injection: only if clearly needed; tablet not recommended"
        }
       },
       {
        "label": "Only if clearly needed",
        "drugs": {
         "clonidine": "",
         "guanfacine": ""
        }
       },
       {
        "label": "Medical advice first",
        "drugs": {
         "nicotine": "Spray label presumes fetal harm; US guidance: counselling without medicine first"
        }
       },
       {
        "label": "No or too few human data; safety not established",
        "drugs": {
         "lofexidine": "Pregnancy loss in animals",
         "naltrexone": "Early fetal loss in animals",
         "naltrexone-er": "",
         "varenicline": "Risk neither shown nor excluded"
        }
       }
      ]
     }
    ]
   },
   "cases": {
    "status": "reviewed",
    "reviewed": "2026-12-27",
    "note": "A study question about drug profiles. It is not a treatment recommendation.",
    "questions": [
     {
      "id": "su-case-01",
      "pool": "part",
      "topic": "Profiles: Drugs for substance use disorders",
      "kind": "case",
      "stem": "Looking only at misuse potential in the app's profiles, which of these four drugs is rated lowest?",
      "options": [
       {
        "t": "Methadone",
        "drug": "methadone"
       },
       {
        "t": "Morphine",
        "drug": "morphine"
       },
       {
        "t": "Buprenorphine",
        "drug": "buprenorphine"
       },
       {
        "t": "Naltrexone",
        "drug": "naltrexone"
       }
      ],
      "answer": 3,
      "why": "**Naltrexone** is rated none or minimal for misuse potential. Its own danger is opioid overdose once the block fades.",
      "whyNot": [
       "Rated high.",
       "Rated high.",
       "Rated moderate.",
       ""
      ],
      "cmp": "abuse",
      "from": [
       "methadone",
       "morphine",
       "buprenorphine",
       "naltrexone"
      ]
     },
     {
      "id": "su-case-02",
      "pool": "part",
      "topic": "Profiles: Drugs for substance use disorders",
      "kind": "case",
      "stem": "Looking only at misuse potential in the app's profiles, which of these four drugs is rated highest?",
      "options": [
       {
        "t": "Extended-release buprenorphine injection",
        "drug": "buprenorphine-er"
       },
       {
        "t": "Clonidine",
        "drug": "clonidine"
       },
       {
        "t": "Methadone",
        "drug": "methadone"
       },
       {
        "t": "Varenicline",
        "drug": "varenicline"
       }
      ],
      "answer": 2,
      "why": "**Methadone** is rated high for misuse potential. It carries the addiction, abuse and misuse box.",
      "whyNot": [
       "Rated low.",
       "Rated low.",
       "",
       "Rated none or minimal."
      ],
      "cmp": "abuse",
      "from": [
       "buprenorphine-er",
       "clonidine",
       "methadone",
       "varenicline"
      ]
     },
     {
      "id": "su-case-03",
      "pool": "part",
      "topic": "Profiles: Drugs for substance use disorders",
      "kind": "case",
      "stem": "Looking only at breathing depression in the app's profiles, which of these four drugs is rated highest?",
      "options": [
       {
        "t": "Naltrexone",
        "drug": "naltrexone"
       },
       {
        "t": "Fentanyl",
        "drug": "fentanyl"
       },
       {
        "t": "Acamprosate",
        "drug": "acamprosate"
       },
       {
        "t": "Lofexidine",
        "drug": "lofexidine"
       }
      ],
      "answer": 1,
      "why": "**Fentanyl** is rated high for breathing depression. A patch is for opioid-tolerant patients only.",
      "whyNot": [
       "Rated none or minimal.",
       "",
       "Rated none or minimal.",
       "Rated low."
      ],
      "cmp": "resp",
      "from": [
       "naltrexone",
       "fentanyl",
       "acamprosate",
       "lofexidine"
      ]
     },
     {
      "id": "su-case-04",
      "pool": "part",
      "topic": "Profiles: Drugs for substance use disorders",
      "kind": "case",
      "stem": "Looking only at sedation in the app's profiles, which of these four drugs is rated highest?",
      "options": [
       {
        "t": "Clonidine",
        "drug": "clonidine"
       },
       {
        "t": "Disulfiram",
        "drug": "disulfiram"
       },
       {
        "t": "Varenicline",
        "drug": "varenicline"
       },
       {
        "t": "Naltrexone",
        "drug": "naltrexone"
       }
      ],
      "answer": 0,
      "why": "**Clonidine** is rated high for sedation. Falls and driving are the worries.",
      "whyNot": [
       "",
       "Rated low.",
       "Rated low.",
       "Rated low."
      ],
      "cmp": "sedation",
      "from": [
       "clonidine",
       "disulfiram",
       "varenicline",
       "naltrexone"
      ]
     },
     {
      "id": "su-case-05",
      "pool": "part",
      "topic": "Profiles: Drugs for substance use disorders",
      "kind": "case",
      "stem": "Looking only at sedation in the app's profiles, which of these four drugs is rated lowest?",
      "options": [
       {
        "t": "Buprenorphine–naloxone",
        "drug": "buprenorphine-naloxone"
       },
       {
        "t": "Guanfacine",
        "drug": "guanfacine"
       },
       {
        "t": "Tramadol",
        "drug": "tramadol"
       },
       {
        "t": "Acamprosate",
        "drug": "acamprosate"
       }
      ],
      "answer": 3,
      "why": "**Acamprosate** is rated none or minimal for sedation. Watch mood and suicidal thoughts with it all the same.",
      "whyNot": [
       "Rated moderate.",
       "Rated moderate.",
       "Rated moderate.",
       ""
      ],
      "cmp": "sedation",
      "from": [
       "buprenorphine-naloxone",
       "guanfacine",
       "tramadol",
       "acamprosate"
      ]
     },
     {
      "id": "su-case-06",
      "pool": "part",
      "topic": "Profiles: Drugs for substance use disorders",
      "kind": "case",
      "stem": "Looking only at liver risk in the app's profiles, which of these four drugs is rated highest?",
      "options": [
       {
        "t": "Acamprosate",
        "drug": "acamprosate"
       },
       {
        "t": "Methadone",
        "drug": "methadone"
       },
       {
        "t": "Disulfiram",
        "drug": "disulfiram"
       },
       {
        "t": "Lofexidine",
        "drug": "lofexidine"
       }
      ],
      "answer": 2,
      "why": "**Disulfiram** is rated high for liver risk. Liver failure can occur even after months.",
      "whyNot": [
       "Rated none or minimal.",
       "Rated low.",
       "",
       "Rated none or minimal."
      ],
      "cmp": "liver",
      "from": [
       "acamprosate",
       "methadone",
       "disulfiram",
       "lofexidine"
      ]
     },
     {
      "id": "su-case-07",
      "pool": "part",
      "topic": "Profiles: Drugs for substance use disorders",
      "kind": "case",
      "stem": "Looking only at liver risk in the app's profiles, which of these four drugs is rated lowest?",
      "options": [
       {
        "t": "Buprenorphine",
        "drug": "buprenorphine"
       },
       {
        "t": "Acamprosate",
        "drug": "acamprosate"
       },
       {
        "t": "Naltrexone",
        "drug": "naltrexone"
       },
       {
        "t": "Disulfiram",
        "drug": "disulfiram"
       }
      ],
      "answer": 1,
      "why": "**Acamprosate** is rated none or minimal for liver risk. Its main limit is the kidney.",
      "whyNot": [
       "Rated moderate.",
       "",
       "Rated moderate.",
       "Rated high."
      ],
      "cmp": "liver",
      "from": [
       "buprenorphine",
       "acamprosate",
       "naltrexone",
       "disulfiram"
      ]
     },
     {
      "id": "su-case-08",
      "pool": "part",
      "topic": "Profiles: Drugs for substance use disorders",
      "kind": "case",
      "stem": "Looking only at drug interactions in the app's profiles, which of these four drugs is rated lowest?",
      "options": [
       {
        "t": "Acamprosate",
        "drug": "acamprosate"
       },
       {
        "t": "Methadone",
        "drug": "methadone"
       },
       {
        "t": "Disulfiram",
        "drug": "disulfiram"
       },
       {
        "t": "Morphine",
        "drug": "morphine"
       }
      ],
      "answer": 0,
      "why": "**Acamprosate** is rated none or minimal for drug interactions. It is not metabolised.",
      "whyNot": [
       "",
       "Rated high.",
       "Rated high.",
       "Rated moderate."
      ],
      "cmp": "interact",
      "from": [
       "acamprosate",
       "methadone",
       "disulfiram",
       "morphine"
      ]
     },
     {
      "id": "su-case-09",
      "pool": "part",
      "topic": "Profiles: Drugs for substance use disorders",
      "kind": "case",
      "stem": "Looking only at drug interactions in the app's profiles, which of these four drugs is rated highest?",
      "options": [
       {
        "t": "Naloxone",
        "drug": "naloxone"
       },
       {
        "t": "Thiamine",
        "drug": "thiamine"
       },
       {
        "t": "Varenicline",
        "drug": "varenicline"
       },
       {
        "t": "Methadone",
        "drug": "methadone"
       }
      ],
      "answer": 3,
      "why": "**Methadone** is rated high for drug interactions. Several CYP enzymes and QT drugs matter.",
      "whyNot": [
       "Rated low.",
       "Rated none or minimal.",
       "Rated low.",
       ""
      ],
      "cmp": "interact",
      "from": [
       "naloxone",
       "thiamine",
       "varenicline",
       "methadone"
      ]
     }
    ]
   },
   "mnemonics": {
    "status": "reviewed",
    "reviewed": "2026-12-27",
    "items": [
     {
      "id": "su-mn-1",
      "kind": "app",
      "title": "Methadone: three things to respect",
      "phrase": "Slow, Quiet, Mindful",
      "letters": [
       [
        "S",
        "Start low and titrate slowly: long, variable half-life"
       ],
       [
        "Q",
        "QT prolongation and torsades"
       ],
       [
        "M",
        "Mixing with benzodiazepines, other depressants or interacting drugs can kill"
       ]
      ],
      "note": "Not the full list. Breathing depression, addiction, accidental ingestion and neonatal opioid withdrawal are also boxed.",
      "from": [
       "methadone"
      ]
     },
     {
      "id": "su-mn-2",
      "kind": "app",
      "title": "Before the first sublingual buprenorphine",
      "phrase": "Wait For Signs",
      "letters": [
       [
        "W",
        "Withdrawal must be objective and moderate"
       ],
       [
        "F",
        "Formulation: after methadone or another long-acting opioid, buprenorphine without naloxone for induction"
       ],
       [
        "S",
        "Supervised start, in steps"
       ]
      ],
      "note": "Not the full list. Combination labels: at least 6 hours after a short-acting opioid. Buprenorphine-alone label: at least 4 hours after short-acting and 24 after long-acting. Objective withdrawal is needed either way; too early a dose can precipitate withdrawal.",
      "from": [
       "buprenorphine",
       "buprenorphine-naloxone"
      ]
     },
     {
      "id": "su-mn-3",
      "kind": "app",
      "title": "Naltrexone: three rules",
      "phrase": "Free, Blocked, Warned",
      "letters": [
       [
        "F",
        "Free of opioids before the first dose (at least 7 to 10 days after short-acting opioids, up to 2 weeks after buprenorphine or methadone)"
       ],
       [
        "B",
        "Blocked painkillers: opioids are contraindicated"
       ],
       [
        "W",
        "Warned that a lapse after stopping or a missed dose can be fatal"
       ]
      ],
      "note": "Not the full list. Liver, mood and injection-site checks also matter.",
      "from": [
       "naltrexone",
       "naltrexone-er"
      ]
     },
     {
      "id": "su-mn-4",
      "kind": "app",
      "title": "Disulfiram: before and during",
      "phrase": "Know, Dry, Liver",
      "letters": [
       [
        "K",
        "Knowledge: never without the patient's full knowledge, and never to an intoxicated patient"
       ],
       [
        "D",
        "Dry for at least 12 hours (US label) before the first dose"
       ],
       [
        "L",
        "Liver tests: liver failure can occur"
       ]
      ],
      "note": "Not the full list. Severe heart muscle disease, coronary occlusion, psychoses, metronidazole and paraldehyde are contraindications; hidden alcohol counts.",
      "from": [
       "disulfiram"
      ]
     },
     {
      "id": "su-mn-5",
      "kind": "app",
      "title": "Opioid overdose: after the first antagonist",
      "phrase": "Call, Repeat, Watch",
      "letters": [
       [
        "C",
        "Call emergency services or senior help"
       ],
       [
        "R",
        "Repeat if there is no response, or if drowsiness or slow breathing returns"
       ],
       [
        "W",
        "Watch until the opioid has worn off"
       ]
      ],
      "note": "Not the full list. Airway and breathing come first; call for senior help and follow the hospital protocol or poison centre.",
      "from": [
       "naloxone",
       "nalmefene",
       "morphine"
      ]
     },
     {
      "id": "su-mn-6",
      "kind": "app",
      "title": "Quitting smoking and clozapine",
      "phrase": "Smoke Leaves, Levels Climb",
      "letters": [
       [
        "S",
        "Smoke, not nicotine, induces CYP1A2"
       ],
       [
        "L",
        "Leaving tobacco raises clozapine and olanzapine levels, even on replacement"
       ],
       [
        "L",
        "Look at clozapine levels and side effects in the first week"
       ],
       [
        "C",
        "Check again if smoking restarts"
       ]
      ],
      "note": "Not the full list. Other medicines, such as theophylline, can be affected too.",
      "from": [
       "nicotine"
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
  },
  "clozapine-fever": {
   "status": "reviewed",
   "reviewed": "2026-12-27",
   "title": "Clozapine and fever",
   "lead": "Fever on clozapine is **never routine**: check the same day for **severe neutropenia and infection, myocarditis and neuroleptic malignant syndrome** before calling it harmless.",
   "numbers": [
    {
     "label": "Fever limit",
     "text": "At 38.5 °C or more the US label says interrupt clozapine and get an absolute neutrophil count (ANC)",
     "drugs": [
      "clozapine"
     ],
     "sources": [
      {
       "label": "Clozaril prescribing information (FDA label)",
       "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/019758Orig1s107lbl.pdf"
      }
     ]
    },
    {
     "label": "ANC limits",
     "text": "General population: 500 to 999/µL interrupt and get haematology advice; below 500/µL stop",
     "drugs": [
      "clozapine"
     ],
     "sources": [
      {
       "label": "Clozaril prescribing information (FDA label)",
       "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/019758Orig1s107lbl.pdf"
      }
     ]
    },
    {
     "label": "ANC in BEN",
     "text": "Benign ethnic neutropenia: 500 to 999/µL continue with haematology advice and test 3 times a week; below 500/µL stop",
     "drugs": [
      "clozapine"
     ],
     "sources": [
      {
       "label": "Clozaril prescribing information (FDA label)",
       "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/019758Orig1s107lbl.pdf"
      }
     ]
    },
    {
     "label": "Myocarditis timing",
     "text": "Mostly in the first 2 months (label), but it can happen at any time",
     "drugs": [
      "clozapine"
     ],
     "sources": [
      {
       "label": "Clozaril prescribing information (FDA label)",
       "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/019758Orig1s107lbl.pdf"
      }
     ]
    },
    {
     "label": "Troponin and CRP",
     "text": "Ronaldson protocol (not the US label): stop if troponin is over twice the upper limit or CRP over 100 mg/L; a smaller rise needs daily tests. If myocarditis is suspected clinically, stop whatever the figures (label)",
     "drugs": [
      "clozapine"
     ],
     "sources": [
      {
       "label": "Ronaldson 2011: monitoring protocol for clozapine-induced myocarditis (abstract)",
       "url": "https://pubmed.ncbi.nlm.nih.gov/21524186/"
      },
      {
       "label": "Clozapine-induced myocarditis: two cases and review (Mental Health Clinician 2018)",
       "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC6213891"
      },
      {
       "label": "Clozaril prescribing information (FDA label)",
       "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/019758Orig1s107lbl.pdf"
      }
     ]
    },
    {
     "label": "Benign fever",
     "text": "Usually in the first 3 weeks; WA Health says up to 20% of patients and generally self-limiting within 3 days. Exclude dangerous causes first",
     "drugs": [
      "clozapine"
     ],
     "sources": [
      {
       "label": "Clozaril prescribing information (FDA label)",
       "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/019758Orig1s107lbl.pdf"
      },
      {
       "label": "WA Health: common side effects related to clozapine",
       "url": "https://www.health.wa.gov.au/~/media/Files/Corporate/general%20documents/Quality/PDF/Common-side-effects-related-to-clozapine.pdf"
      }
     ]
    },
    {
     "label": "After missed doses",
     "text": "June 2025 label: 1 day missed, resume at 40 to 50% of the previous dose; 2 days, about 25%; longer, go back to the starting dose and re-titrate (not after a stop for myocarditis or severe neutropenia)",
     "drugs": [
      "clozapine"
     ],
     "sources": [
      {
       "label": "Clozaril prescribing information (FDA label)",
       "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/019758Orig1s107lbl.pdf"
      }
     ]
    }
   ],
   "groups": [
    {
     "label": "The drug",
     "ids": [
      "clozapine"
     ]
    },
    {
     "label": "Can raise clozapine levels",
     "ids": [
      "fluvoxamine",
      "fluoxetine",
      "caffeine",
      "centanafadine",
      "paroxetine",
      "sertraline",
      "bupropion"
     ],
     "note": "Also ciprofloxacin. Ask what was started, stopped or changed, including smoking."
    }
   ],
   "secTitles": {
    "monitor": "What to check",
    "todo": "What to do first"
   },
   "sections": {
    "recognise": [
     "**Infection or severe neutropenia**: fever, chills, mouth sores, flu-like feeling, or skin, throat, urine or chest infection (label).",
     "**Myocarditis**: chest pain, fast pulse, palpitations, breathlessness, low blood pressure, ECG changes or flu-like illness (label).",
     "**Neuroleptic malignant syndrome**: high fever, muscle rigidity, altered mental state and unstable pulse or blood pressure (label).",
     "**Pneumonia**: cough or breathlessness; drooling, sedation and poor swallowing may raise the risk of aspiration.",
     "**Bowel**: constipation, nausea, vomiting, abdominal pain or distension can mean ileus, obstruction or perforation, which can kill (label).",
     "**Pulmonary embolism**: sudden breathlessness, chest pain or a swollen leg; consider it too (clozapine).",
     "**Benign fever** is accepted only after neutropenia, infection, myocarditis and NMS are excluded. A normal white count does not prove it."
    ],
    "why": [
     "Clozapine can cause **severe neutropenia**, so an infection can become fatal (clozapine).",
     "It can cause **myocarditis** and cardiomyopathy (clozapine).",
     "**Infection or inflammation can RAISE clozapine levels**, partly because CYP1A2 works less.",
     "Watch for toxicity: drowsiness, confusion, low blood pressure, ileus and seizures. One case report suggests toxicity can blunt fever and the white cell rise.",
     "Pneumonia is strongly linked with clozapine."
    ],
    "risk": [
     "**The first weeks and months**: neutropenia risk is highest in the first 18 weeks; myocarditis is mostly in the first 2 months (clozapine).",
     "**Sedation and drooling**, which may add to aspiration and pneumonia.",
     "**Constipation** and other anticholinergic drugs, such as benztropine and diphenhydramine (clozapine).",
     "**Stopping smoking** or adding a strong CYP1A2 inhibitor such as fluvoxamine or ciprofloxacin (clozapine).",
     "Past clozapine myocarditis or cardiomyopathy: **generally do not rechallenge** (label)."
    ],
    "monitor": [
     "**Examine now**: temperature, pulse, blood pressure, breathing, oxygen level, chest, mouth, abdomen, bowels, rigidity and mental state.",
     "**Full blood count with ANC now** (same day at the latest) (clozapine).",
     "In the first 2 months especially: **troponin, CRP and ECG**; echocardiogram if the heart is in question.",
     "**CK** and kidney function if neuroleptic malignant syndrome is possible.",
     "Look for infection: urine, chest X-ray and blood cultures as the picture suggests.",
     "**Clozapine level** if infection, inflammation or toxicity is suspected."
    ],
    "todo": [
     "**Do not just give an antipyretic and wait.** WA Health says no paracetamol until a doctor knows and agranulocytosis and myocarditis are excluded.",
     "At 38.5 °C or more, **interrupt clozapine** and check ANC (clozapine).",
     "**Below 38.5 °C is not an all-clear**: still examine and check blood count, troponin and CRP the same day (WA Health acts above 38 °C).",
     "Suspected myocarditis or cardiomyopathy: **stop clozapine** and get cardiology (clozapine).",
     "ANC below the label limits: follow them and call **haematology** (clozapine).",
     "In pneumonia or other inflammation, ask a senior today about **lowering the dose, or holding it if toxic signs are present**, and check the level (de Leon 2020).",
     "After a break, do not restart at the old dose without checking the restart rule (clozapine)."
    ],
    "emergency": [
     "**Fever with ANC below 1,000/µL** (general population), or below 500 in benign ethnic neutropenia: interrupt clozapine (discontinue below 500), start infection work-up and treatment at once, and call haematology (label).",
     "**Low blood pressure, low oxygen or new drowsiness with fever**: treat as possible sepsis and call the emergency team now.",
     "**Suspected myocarditis** (chest pain, breathlessness, new or persisting fast pulse or flu-like illness, especially with raised troponin or CRP): stop clozapine and get urgent cardiac care (label).",
     "**Rigidity and confusion with fever**: stop antipsychotics and treat as neuroleptic malignant syndrome with intensive supportive care (clozapine).",
     "**Abdominal pain or distension with constipation**: get an urgent surgical or medical review.",
     "This is a medical emergency: call for senior help and follow your hospital's protocol or the poison centre."
    ]
   },
   "sectionSources": [
    {
     "label": "Clozaril prescribing information (FDA label)",
     "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/019758Orig1s107lbl.pdf"
    },
    {
     "label": "Ronaldson 2011: monitoring protocol for clozapine-induced myocarditis (abstract)",
     "url": "https://pubmed.ncbi.nlm.nih.gov/21524186/"
    },
    {
     "label": "Clozapine-induced myocarditis: two cases and review (Mental Health Clinician 2018)",
     "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC6213891"
    },
    {
     "label": "WA Health: common side effects related to clozapine",
     "url": "https://www.health.wa.gov.au/~/media/Files/Corporate/general%20documents/Quality/PDF/Common-side-effects-related-to-clozapine.pdf"
    },
    {
     "label": "Driver 2014: management of clozapine-induced fever (case and discussion)",
     "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC6594396"
    },
    {
     "label": "de Leon 2020: clozapine, pneumonia and inflammation",
     "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7199914"
    },
    {
     "label": "Bebawi 2021: clozapine toxicity during infection (case report)",
     "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7869193"
    },
    {
     "label": "Clozapine, fever and low level cardiotoxicity (case report)",
     "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC5354140"
    }
   ],
   "questions": [
    {
     "id": "cf-q-01",
     "pool": "any",
     "mk": null,
     "topic": "Clozapine fever: first step",
     "kind": "case",
     "stem": "In week 3 of clozapine a patient has a temperature of 38.7 °C. What should happen first?",
     "options": [
      {
       "t": "Give an antipyretic and recheck tomorrow"
      },
      {
       "t": "Continue clozapine and repeat the ANC next week"
      },
      {
       "t": "Interrupt clozapine and check the ANC today"
      },
      {
       "t": "Halve the dose and wait for it to settle"
      }
     ],
     "answer": 2,
     "why": "At 38.5 °C or more the label says interrupt clozapine and obtain an ANC.",
     "whyNot": [
      "An antipyretic treats the temperature only and can delay finding neutropenia or myocarditis.",
      "Weekly counts are the routine early schedule for a well patient.",
      "",
      "A lower dose is one thing considered for raised levels, not a substitute for urgent checks."
     ],
     "sources": [
      {
       "label": "Clozaril prescribing information (FDA label)",
       "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/019758Orig1s107lbl.pdf"
      },
      {
       "label": "WA Health: common side effects related to clozapine",
       "url": "https://www.health.wa.gov.au/~/media/Files/Corporate/general%20documents/Quality/PDF/Common-side-effects-related-to-clozapine.pdf"
      }
     ]
    },
    {
     "id": "cf-q-02",
     "pool": "any",
     "mk": null,
     "topic": "Clozapine fever: ANC limits",
     "kind": "fact",
     "stem": "In a general-population patient, at which ANC does the label say to stop clozapine?",
     "options": [
      {
       "t": "Below 500/µL"
      },
      {
       "t": "Below 1,500/µL"
      },
      {
       "t": "Below 1,000/µL"
      },
      {
       "t": "Below 2,000/µL"
      }
     ],
     "answer": 0,
     "why": "An ANC below 500/µL is severe neutropenia: stop.",
     "whyNot": [
      "",
      "1,500/µL is the baseline needed to start in the general population.",
      "From 500 to 999/µL the label says interrupt and get haematology advice.",
      "This is not a label stop limit."
     ],
     "sources": [
      {
       "label": "Clozaril prescribing information (FDA label)",
       "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/019758Orig1s107lbl.pdf"
      }
     ]
    },
    {
     "id": "cf-q-03",
     "pool": "any",
     "mk": null,
     "topic": "Clozapine fever: myocarditis",
     "kind": "case",
     "stem": "Two weeks into clozapine a man has fever, a fast pulse and chest pain. Which tests matter most with the blood count?",
     "options": [
      {
       "t": "Prolactin and fasting lipids"
      },
      {
       "t": "Troponin, CRP and an ECG"
      },
      {
       "t": "Thyroid function and HbA1c"
      },
      {
       "t": "Liver enzymes and vitamin B12"
      }
     ],
     "answer": 1,
     "why": "This picture in the early weeks suggests myocarditis.",
     "whyNot": [
      "These belong to metabolic and endocrine monitoring.",
      "",
      "These check thyroid and glucose, not heart injury.",
      "These do not look for heart muscle inflammation."
     ],
     "sources": [
      {
       "label": "Clozaril prescribing information (FDA label)",
       "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/019758Orig1s107lbl.pdf"
      },
      {
       "label": "Clozapine-induced myocarditis: two cases and review (Mental Health Clinician 2018)",
       "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC6213891"
      }
     ]
    },
    {
     "id": "cf-q-04",
     "pool": "any",
     "mk": null,
     "topic": "Clozapine fever: troponin and CRP",
     "kind": "fact",
     "stem": "Under the Ronaldson protocol, which result says to stop clozapine?",
     "options": [
      {
       "t": "CRP over 10 mg/L"
      },
      {
       "t": "Any rise in heart rate"
      },
      {
       "t": "Troponin just above normal"
      },
      {
       "t": "CRP over 100 mg/L"
      }
     ],
     "answer": 3,
     "why": "Stop if CRP is over 100 mg/L or troponin is more than twice the upper limit of normal.",
     "whyNot": [
      "This is far below the protocol's stop figure.",
      "A persistently fast pulse calls for daily testing, not stopping on its own.",
      "A mild rise calls for daily troponin and CRP.",
      ""
     ],
     "sources": [
      {
       "label": "Ronaldson 2011: monitoring protocol for clozapine-induced myocarditis (abstract)",
       "url": "https://pubmed.ncbi.nlm.nih.gov/21524186/"
      }
     ]
    },
    {
     "id": "cf-q-05",
     "pool": "any",
     "mk": null,
     "topic": "Clozapine fever: benign fever",
     "kind": "fact",
     "stem": "Which statement about benign fever on clozapine is correct?",
     "options": [
      {
       "t": "It can be assumed in any fever in month one"
      },
      {
       "t": "It is proven by a high white cell count"
      },
      {
       "t": "It usually begins after a year of treatment"
      },
      {
       "t": "It is accepted only after other causes are excluded"
      }
     ],
     "answer": 3,
     "why": "Benign fever is a diagnosis of exclusion.",
     "whyNot": [
      "The first month is also when myocarditis and neutropenia occur.",
      "The count may rise or fall, and a high count also occurs with infection.",
      "It mostly occurs in the first 3 weeks.",
      ""
     ],
     "sources": [
      {
       "label": "Clozaril prescribing information (FDA label)",
       "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/019758Orig1s107lbl.pdf"
      },
      {
       "label": "Driver 2014: management of clozapine-induced fever (case and discussion)",
       "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC6594396"
      }
     ]
    },
    {
     "id": "cf-q-06",
     "pool": "any",
     "mk": null,
     "topic": "Clozapine fever: levels",
     "kind": "case",
     "stem": "A stable patient on clozapine gets pneumonia and becomes very drowsy. What is the best explanation to check?",
     "options": [
      {
       "t": "Infection has lowered the clozapine level"
      },
      {
       "t": "Inflammation has raised the clozapine level"
      },
      {
       "t": "The clozapine has suddenly lost all its effect"
      },
      {
       "t": "The drowsiness shows a relapse of the psychosis"
      }
     ],
     "answer": 1,
     "why": "Infection and inflammation can raise clozapine levels, so check the level and review the dose.",
     "whyNot": [
      "Inflammation tends to reduce clearance, not speed it.",
      "",
      "Sedation suggests more drug effect, not less.",
      "Drowsiness with infection points to toxicity or illness first."
     ],
     "sources": [
      {
       "label": "de Leon 2020: clozapine, pneumonia and inflammation",
       "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7199914"
      },
      {
       "label": "Bebawi 2021: clozapine toxicity during infection (case report)",
       "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7869193"
      }
     ]
    },
    {
     "id": "cf-q-07",
     "pool": "any",
     "mk": null,
     "topic": "Clozapine fever: neuroleptic malignant syndrome",
     "kind": "case",
     "stem": "A patient on clozapine has fever, muscle rigidity, confusion and swinging blood pressure. What is most urgent to consider?",
     "options": [
      {
       "t": "Benign clozapine fever"
      },
      {
       "t": "Common hypersalivation"
      },
      {
       "t": "Neuroleptic malignant syndrome"
      },
      {
       "t": "Ordinary sedation from the dose"
      }
     ],
     "answer": 2,
     "why": "These are the signs of neuroleptic malignant syndrome: stop the antipsychotic and give intensive supportive care.",
     "whyNot": [
      "Benign fever does not cause rigidity or a changed mental state.",
      "Drooling is common and does not cause fever with rigidity.",
      "",
      "Sedation does not cause rigidity or unstable blood pressure."
     ],
     "sources": [
      {
       "label": "Clozaril prescribing information (FDA label)",
       "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/019758Orig1s107lbl.pdf"
      },
      {
       "label": "Driver 2014: management of clozapine-induced fever (case and discussion)",
       "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC6594396"
      }
     ]
    },
    {
     "id": "cf-q-08",
     "pool": "any",
     "mk": null,
     "topic": "Clozapine fever: rechallenge",
     "kind": "fact",
     "stem": "After confirmed clozapine myocarditis, what does the US label say about rechallenge?",
     "options": [
      {
       "t": "Generally do not rechallenge"
      },
      {
       "t": "Rechallenge after two weeks"
      },
      {
       "t": "Rechallenge at the old dose"
      },
      {
       "t": "Rechallenge once fever has gone"
      }
     ],
     "answer": 0,
     "why": "The label says these patients should generally not be rechallenged; any exception needs a cardiologist and a clear benefit.",
     "whyNot": [
      "",
      "No set waiting period makes it acceptable in the label.",
      "Returning at the old dose is not allowed here or after long breaks.",
      "Settled fever does not remove the risk of myocarditis returning."
     ],
     "sources": [
      {
       "label": "Clozaril prescribing information (FDA label)",
       "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/019758Orig1s107lbl.pdf"
      }
     ]
    }
   ]
  },
  "lithium": {
   "status": "reviewed",
   "reviewed": "2026-12-27",
   "title": "Lithium toxicity",
   "lead": "Lithium toxicity can start **close to the therapeutic level**, so treat the **patient, not the number**: hold lithium and check a level urgently when the signs appear.",
   "numbers": [
    {
     "label": "Label targets",
     "text": "Current US labels: acute 0.8 to 1.2 mEq/L, maintenance 0.8 to 1.0 mEq/L, sampled 12 hours after the last dose",
     "drugs": [
      "lithium"
     ],
     "sources": [
      {
       "label": "Lithium carbonate capsules 150/300/600 mg (Hetero/Camber), DailyMed, full PI rev 11/2022",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=582697c1-063f-366f-e063-6294a90a8d1b"
      }
     ]
    },
    {
     "label": "NICE range",
     "text": "NICE: 0.6 to 0.8 mmol/L as the usual optimum; above 0.8 carries more toxicity",
     "drugs": [
      "lithium"
     ],
     "sources": [
      {
       "label": "NICE QS95 quality statement 5: maintaining plasma lithium levels (from CG185)",
       "url": "https://www.nice.org.uk/guidance/qs95/chapter/Quality-statement-5-Maintaining-plasma-lithium-levels"
      }
     ]
    },
    {
     "label": "Toxic level",
     "text": "Toxic from about 1.5 mEq/L (label), but sensitive patients can be toxic below 1.0 mEq/L",
     "drugs": [
      "lithium"
     ],
     "sources": [
      {
       "label": "Lithium carbonate capsules 150/300/600 mg (Hetero/Camber), DailyMed, full PI rev 11/2022",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=582697c1-063f-366f-e063-6294a90a8d1b"
      },
      {
       "label": "Lithium carbonate ER tablets 450 mg (Hikma), DailyMed, older-format label, updated 11/2025",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=d276da3c-9952-4674-a54d-b1258df71b8a"
      }
     ]
    },
    {
     "label": "Brain damage",
     "text": "Above 3 mEq/L seizures, coma and irreversible brain damage are possible (label); lower levels do not rule out lasting harm",
     "drugs": [
      "lithium"
     ],
     "sources": [
      {
       "label": "Lithium carbonate capsules 150/300/600 mg (Hetero/Camber), DailyMed, full PI rev 11/2022",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=582697c1-063f-366f-e063-6294a90a8d1b"
      }
     ]
    },
    {
     "label": "Dialysis: recommended",
     "text": "EXTRIP 2015: kidney function impaired and level over 4.0 mEq/L; or reduced consciousness, seizures or life-threatening arrhythmia at any level",
     "drugs": [
      "lithium"
     ],
     "sources": [
      {
       "label": "EXTRIP 2015: extracorporeal treatment for lithium poisoning (systematic review and recommendations)",
       "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4422246"
      }
     ]
    },
    {
     "label": "Dialysis: suggested",
     "text": "EXTRIP 2015: level over 5.0 mEq/L, significant confusion, or more than 36 hours expected to fall below 1.0 mEq/L",
     "drugs": [
      "lithium"
     ],
     "sources": [
      {
       "label": "EXTRIP 2015: extracorporeal treatment for lithium poisoning (systematic review and recommendations)",
       "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4422246"
      }
     ]
    },
    {
     "label": "After dialysis",
     "text": "EXTRIP: stop when clinically better or level below 1.0 mEq/L (at least 6 hours if levels are not readily available); then check levels serially over 12 hours for rebound",
     "drugs": [
      "lithium"
     ],
     "sources": [
      {
       "label": "EXTRIP 2015: extracorporeal treatment for lithium poisoning (systematic review and recommendations)",
       "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4422246"
      }
     ]
    }
   ],
   "groups": [
    {
     "label": "The drug",
     "ids": [
      "lithium"
     ]
    },
    {
     "label": "Can change the lithium level",
     "ids": [
      "caffeine",
      "topiramate",
      "verapamil",
      "orlistat"
     ],
     "note": "Topiramate can raise it; cutting caffeine can raise it; verapamil may raise or lower it; orlistat has been reported to weaken its effect. Also raised by NSAIDs, ACE inhibitors, ARBs, diuretics such as thiazides, and metronidazole."
    },
    {
     "label": "Combination linked to brain toxicity in their entries",
     "ids": [
      "haloperidol",
      "chlorpromazine",
      "fluphenazine",
      "flupenthixol",
      "zuclopenthixol",
      "trifluoperazine",
      "prochlorperazine",
      "sulpiride",
      "carbamazepine",
      "verapamil"
     ],
     "note": "Any antipsychotic may add risk. Watch for new confusion or movement signs even at an ordinary level."
    }
   ],
   "secTitles": {
    "why": "Why the level can mislead",
    "monitor": "What to check",
    "todo": "What to do first"
   },
   "sections": {
    "recognise": [
     "**Early**: diarrhoea, vomiting, drowsiness, muscle weakness, poor coordination and **coarse tremor** (lithium).",
     "**Getting worse**: slurred speech, unsteadiness, muscle twitching, brisk reflexes, blurred vision, tinnitus (lithium).",
     "**Severe**: confusion, myoclonus or clonus, seizures, coma, arrhythmia (lithium).",
     "**Acute** overdose (no lithium before): stomach and bowel symptoms first; brain signs may come later.",
     "**Chronic** toxicity: mainly brain signs, often with few gut symptoms. It is the most common form.",
     "**Acute-on-chronic**: an extra large dose on top of long-term lithium; dangerous because the tissues already hold lithium.",
     "Lasting brain damage, especially cerebellar, may follow; one name is **SILENT** (syndrome of irreversible lithium-effectuated neurotoxicity)."
    ],
    "why": [
     "Lithium enters the brain slowly, so brain levels can lag blood levels by up to 24 hours (lithium).",
     "In **acute** overdose there may be few signs at first despite a high level: **signs can appear up to 24 hours later**.",
     "In **chronic** toxicity serious signs can occur at modest levels, even about 1.5 mEq/L.",
     "A single level is not enough: **repeat it**, and note the time of the last dose and the preparation (lithium).",
     "Signs can occur at a normal level, so do not let one reassure you (lithium)."
    ],
    "risk": [
     "**Low fluid or salt**: dehydration, vomiting, diarrhoea, fever, heat or a low-salt diet.",
     "**Kidney disease** or nephrogenic diabetes insipidus.",
     "**NSAIDs, ACE inhibitors, ARBs, thiazides and other diuretics**, and metronidazole (lithium).",
     "**Older age**, because kidney clearance falls (lithium).",
     "Hypothyroidism, and any recent overdose."
    ],
    "monitor": [
     "**Lithium level now, then repeated**, with time of last dose and whether it is sustained release.",
     "**Creatinine, electrolytes** (watch sodium) and urine output.",
     "**ECG and cardiac monitoring**: long QT, slow rhythms or a Brugada pattern.",
     "**Thyroid function** and blood glucose.",
     "The **whole drug list**, including painkillers bought over the counter.",
     "In overdose, check for other drugs, including paracetamol.",
     "If the overdose may be deliberate, keep close observation and **assess suicide risk** as soon as the patient is able."
    ],
    "todo": [
     "**Check airway, breathing, circulation and conscious level**; from a psychiatric ward, transfer to emergency medical care now.",
     "**Hold lithium** and the interacting drug, and take a level and electrolytes **at once; do not wait for the 12-hour time** (lithium).",
     "Restore fluid with **isotonic saline** under close watch of sodium and fluid balance.",
     "**Do not use thiazide or loop diuretics** to flush lithium out; forced diuresis is not recommended.",
     "**Activated charcoal does not bind lithium**; ask the poison centre if other drugs may have been taken.",
     "Large sustained-release overdose: consider **whole bowel irrigation**.",
     "Speak early to kidney specialists and the poison centre about **haemodialysis**."
    ],
    "emergency": [
     "**Reduced consciousness, seizures or dangerous arrhythmia**: arrange urgent haemodialysis, whatever the level (EXTRIP).",
     "**Also call kidney specialists urgently** for significant confusion, level over 5.0 mEq/L, or over 4.0 with impaired kidneys (EXTRIP).",
     "**Intermittent haemodialysis** is preferred; continuous therapy is an alternative. Peritoneal dialysis is not recommended.",
     "**Levels can rebound** after dialysis, more so with sustained release: keep checking and repeat dialysis if needed.",
     "Do not discharge or stop watching because the first level is modest or the patient looks well: repeat levels, especially with sustained release.",
     "This is a medical emergency: call for senior help and follow your hospital's protocol or the poison centre."
    ]
   },
   "sectionSources": [
    {
     "label": "Lithium carbonate capsules 150/300/600 mg (Hetero/Camber), DailyMed, full PI rev 11/2022",
     "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=582697c1-063f-366f-e063-6294a90a8d1b"
    },
    {
     "label": "Lithium carbonate ER tablets 450 mg (Hikma), DailyMed, older-format label, updated 11/2025",
     "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=d276da3c-9952-4674-a54d-b1258df71b8a"
    },
    {
     "label": "NHS Specialist Pharmacy Service: lithium monitoring, Dec 2024",
     "url": "https://www.sps.nhs.uk/monitorings/lithium-monitoring/"
    },
    {
     "label": "EXTRIP 2015: extracorporeal treatment for lithium poisoning (systematic review and recommendations)",
     "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4422246"
    },
    {
     "label": "Haussmann 2015: treatment of lithium intoxication (Int J Bipolar Disord)",
     "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4615994"
    },
    {
     "label": "LITFL: lithium toxicity",
     "url": "https://litfl.com/lithium-toxicity"
    },
    {
     "label": "EMCrit Internet Book of Critical Care: lithium",
     "url": "https://cmefix.emcrit.org/ibcc/lithium/"
    }
   ],
   "questions": [
    {
     "id": "li-q-01",
     "pool": "any",
     "mk": null,
     "topic": "Lithium toxicity: recognise",
     "kind": "fact",
     "stem": "Which tremor points towards lithium toxicity rather than a common side effect?",
     "options": [
      {
       "t": "A fine tremor"
      },
      {
       "t": "A coarse tremor"
      },
      {
       "t": "A tremor only when anxious"
      },
      {
       "t": "A tremor that stops on movement"
      }
     ],
     "answer": 1,
     "why": "A coarse or worsening tremor points to toxicity.",
     "whyNot": [
      "A fine tremor is also a common side effect at usual levels.",
      "",
      "Tremor with anxiety alone is not the toxicity sign described.",
      "A rest tremor that eases on movement suggests parkinsonism."
     ],
     "sources": [
      {
       "label": "Lithium carbonate capsules 150/300/600 mg (Hetero/Camber), DailyMed, full PI rev 11/2022",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=582697c1-063f-366f-e063-6294a90a8d1b"
      }
     ]
    },
    {
     "id": "li-q-02",
     "pool": "any",
     "mk": null,
     "topic": "Lithium toxicity: level and patient",
     "kind": "case",
     "stem": "A woman on long-term lithium is confused and unsteady after days of diarrhoea. Her level is 1.6 mEq/L. What is the best reading?",
     "options": [
      {
       "t": "The level is mild, so continue lithium"
      },
      {
       "t": "The level excludes lithium as the cause"
      },
      {
       "t": "This is a harmless absorption peak"
      },
      {
       "t": "This may be serious chronic toxicity"
      }
     ],
     "answer": 3,
     "why": "In chronic toxicity, serious signs can occur at levels about 1.5 mEq/L.",
     "whyNot": [
      "Continuing lithium would add to toxicity in a symptomatic patient.",
      "A modest level does not exclude toxicity.",
      "An early high level with few signs is typical of acute overdose, not this picture.",
      ""
     ],
     "sources": [
      {
       "label": "EXTRIP 2015: extracorporeal treatment for lithium poisoning (systematic review and recommendations)",
       "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4422246"
      },
      {
       "label": "Lithium carbonate capsules 150/300/600 mg (Hetero/Camber), DailyMed, full PI rev 11/2022",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=582697c1-063f-366f-e063-6294a90a8d1b"
      }
     ]
    },
    {
     "id": "li-q-03",
     "pool": "any",
     "mk": null,
     "topic": "Lithium toxicity: causes",
     "kind": "case",
     "stem": "A man stable on lithium starts a new painkiller for his knee and becomes toxic. Which is the most likely drug?",
     "options": [
      {
       "t": "An NSAID"
      },
      {
       "t": "Paracetamol"
      },
      {
       "t": "Codeine"
      },
      {
       "t": "A lidocaine patch"
      }
     ],
     "answer": 0,
     "why": "NSAIDs raise lithium levels.",
     "whyNot": [
      "",
      "Paracetamol is not among the drugs that raise lithium levels here.",
      "Codeine is not listed as raising lithium levels.",
      "A topical local anaesthetic is not listed as raising lithium levels."
     ],
     "sources": [
      {
       "label": "Lithium carbonate capsules 150/300/600 mg (Hetero/Camber), DailyMed, full PI rev 11/2022",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=582697c1-063f-366f-e063-6294a90a8d1b"
      }
     ]
    },
    {
     "id": "li-q-04",
     "pool": "any",
     "mk": null,
     "topic": "Lithium toxicity: decontamination",
     "kind": "fact",
     "stem": "Which statement about activated charcoal in lithium overdose is correct?",
     "options": [
      {
       "t": "It removes most of the lithium"
      },
      {
       "t": "It replaces the need for dialysis"
      },
      {
       "t": "It does not bind lithium"
      },
      {
       "t": "It works only on sustained release"
      }
     ],
     "answer": 2,
     "why": "Charcoal does not adsorb lithium.",
     "whyNot": [
      "Little lithium is taken up by charcoal.",
      "Severe poisoning still needs assessment for haemodialysis.",
      "",
      "Whole bowel irrigation is what is considered for sustained release."
     ],
     "sources": [
      {
       "label": "Haussmann 2015: treatment of lithium intoxication (Int J Bipolar Disord)",
       "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4615994"
      },
      {
       "label": "LITFL: lithium toxicity",
       "url": "https://litfl.com/lithium-toxicity"
      }
     ]
    },
    {
     "id": "li-q-05",
     "pool": "any",
     "mk": null,
     "topic": "Lithium toxicity: dialysis",
     "kind": "fact",
     "stem": "Under EXTRIP 2015, when is dialysis recommended whatever the lithium level?",
     "options": [
      {
       "t": "Seizures or reduced consciousness"
      },
      {
       "t": "Fine tremor with thirst"
      },
      {
       "t": "Mild nausea after a dose"
      },
      {
       "t": "A raised TSH without symptoms"
      }
     ],
     "answer": 0,
     "why": "Reduced consciousness, seizures or life-threatening arrhythmia are recommended indications at any level.",
     "whyNot": [
      "",
      "These are common effects at usual levels.",
      "Nausea alone is a common early effect.",
      "A raised TSH is a thyroid effect managed separately."
     ],
     "sources": [
      {
       "label": "EXTRIP 2015: extracorporeal treatment for lithium poisoning (systematic review and recommendations)",
       "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4422246"
      }
     ]
    },
    {
     "id": "li-q-06",
     "pool": "any",
     "mk": null,
     "topic": "Lithium toxicity: dialysis threshold",
     "kind": "fact",
     "stem": "With impaired kidney function, above which level does EXTRIP recommend dialysis?",
     "options": [
      {
       "t": "1.0 mEq/L"
      },
      {
       "t": "1.5 mEq/L"
      },
      {
       "t": "4.0 mEq/L"
      },
      {
       "t": "8.0 mEq/L"
      }
     ],
     "answer": 2,
     "why": "Dialysis is recommended if kidney function is impaired and the level is over 4.0 mEq/L.",
     "whyNot": [
      "Below 1.0 mEq/L is a point at which dialysis may stop.",
      "About 1.5 mEq/L is where toxicity is generally said to begin.",
      "",
      "This is far above the recommended threshold."
     ],
     "sources": [
      {
       "label": "EXTRIP 2015: extracorporeal treatment for lithium poisoning (systematic review and recommendations)",
       "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4422246"
      }
     ]
    },
    {
     "id": "li-q-07",
     "pool": "any",
     "mk": null,
     "topic": "Lithium toxicity: fluids and diuretics",
     "kind": "case",
     "stem": "A dehydrated patient with lithium toxicity has a falling urine output. Which plan fits?",
     "options": [
      {
       "t": "Start a thiazide to flush the kidneys"
      },
      {
       "t": "Restrict fluids and recheck next week"
      },
      {
       "t": "Give a loop diuretic to force diuresis"
      },
      {
       "t": "Give isotonic saline and watch sodium"
      }
     ],
     "answer": 3,
     "why": "Restore volume with isotonic saline and monitor sodium; diuretics are not used to force lithium out.",
     "whyNot": [
      "Thiazides raise lithium levels.",
      "Fluid restriction worsens lithium retention.",
      "Forced diuresis is not recommended and can deplete volume.",
      ""
     ],
     "sources": [
      {
       "label": "Haussmann 2015: treatment of lithium intoxication (Int J Bipolar Disord)",
       "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4615994"
      },
      {
       "label": "Lithium carbonate capsules 150/300/600 mg (Hetero/Camber), DailyMed, full PI rev 11/2022",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=582697c1-063f-366f-e063-6294a90a8d1b"
      }
     ]
    },
    {
     "id": "li-q-08",
     "pool": "any",
     "mk": null,
     "topic": "Lithium toxicity: rebound",
     "kind": "fact",
     "stem": "Why are lithium levels checked again after haemodialysis stops?",
     "options": [
      {
       "t": "The kidneys stop for good"
      },
      {
       "t": "The level can rebound"
      },
      {
       "t": "Dialysis removes no lithium"
      },
      {
       "t": "The first sample is always wrong"
      }
     ],
     "answer": 1,
     "why": "Lithium moves back from tissues, and ongoing absorption can add more.",
     "whyNot": [
      "Dialysis does not cause permanent loss of kidney function here.",
      "",
      "Haemodialysis removes lithium well.",
      "Earlier samples are not assumed wrong; the change afterwards matters."
     ],
     "sources": [
      {
       "label": "EXTRIP 2015: extracorporeal treatment for lithium poisoning (systematic review and recommendations)",
       "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4422246"
      }
     ]
    }
   ]
  },
  "nms": {
   "status": "reviewed",
   "reviewed": "2026-12-27",
   "title": "Neuroleptic malignant syndrome",
   "lead": "NMS is a rare, life-threatening reaction to **dopamine blockade** or to sudden loss of dopaminergic drugs, with **fever, rigidity, altered mental state and unstable vital signs**.",
   "numbers": [
    {
     "label": "Onset",
     "text": "Berman 2011 review: most cases start within 2 weeks of exposure and nearly all within 30 days",
     "drugs": [],
     "sources": [
      {
       "label": "Berman 2011, Neuroleptic malignant syndrome: a review for neurohospitalists (PMC)",
       "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC3726098"
      }
     ]
    },
    {
     "label": "Temperature",
     "text": "2011 international consensus criteria: above 38.0 °C by mouth on at least 2 occasions (an aid to diagnosis, not yet validated). A lower reading does not rule NMS out.",
     "drugs": [],
     "sources": [
      {
       "label": "Gurrera et al. 2011, international consensus study of NMS diagnostic criteria, J Clin Psychiatry",
       "url": "https://psychiatrist.com/PublishingImages/v72n0909.pdf"
      }
     ]
    },
    {
     "label": "Creatine kinase",
     "text": "Same consensus criteria: at least 4 times the upper limit of normal. A lower level does not rule NMS out.",
     "drugs": [],
     "sources": [
      {
       "label": "Gurrera et al. 2011, international consensus study of NMS diagnostic criteria, J Clin Psychiatry",
       "url": "https://psychiatrist.com/PublishingImages/v72n0909.pdf"
      }
     ]
    },
    {
     "label": "Exposure window",
     "text": "Consensus criteria: the person was exposed to a dopamine blocker, or lost a dopamine agonist, in the 72 hours before symptoms. A long-standing drug still counts; a depot keeps acting long after the injection.",
     "drugs": [],
     "sources": [
      {
       "label": "Gurrera et al. 2011, international consensus study of NMS diagnostic criteria, J Clin Psychiatry",
       "url": "https://psychiatrist.com/PublishingImages/v72n0909.pdf"
      },
      {
       "label": "Ware et al. 2018, neuroleptic malignant syndrome review, Prim Care Companion CNS Disord",
       "url": "https://www.psychiatrist.com/pcc/neuroleptic-malignant-syndrome/"
      }
     ]
    },
    {
     "label": "Recovery",
     "text": "Berman 2011: with early recognition most recover in 2 to 14 days; delay can mean weeks or longer",
     "drugs": [],
     "sources": [
      {
       "label": "Berman 2011, Neuroleptic malignant syndrome: a review for neurohospitalists (PMC)",
       "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC3726098"
      }
     ]
    },
    {
     "label": "Restarting",
     "text": "Wait at least 2 weeks after NMS resolves (Ware 2018); Berman 2011 gives about 2 weeks for oral and at least 6 weeks for depot drugs",
     "drugs": [],
     "sources": [
      {
       "label": "Ware et al. 2018, neuroleptic malignant syndrome review, Prim Care Companion CNS Disord",
       "url": "https://www.psychiatrist.com/pcc/neuroleptic-malignant-syndrome/"
      },
      {
       "label": "Berman 2011, Neuroleptic malignant syndrome: a review for neurohospitalists (PMC)",
       "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC3726098"
      }
     ]
    },
    {
     "label": "Deaths",
     "text": "Closer to 10% (Berman 2011); MSD Manual: about 5% at 30 days and 15% at 1 year in treated cases",
     "drugs": [],
     "sources": [
      {
       "label": "Berman 2011, Neuroleptic malignant syndrome: a review for neurohospitalists (PMC)",
       "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC3726098"
      },
      {
       "label": "MSD Manual Professional: neuroleptic malignant syndrome",
       "url": "https://www.msdmanuals.com/professional/injuries-poisoning/heat-illness/neuroleptic-malignant-syndrome"
      }
     ]
    }
   ],
   "groups": [
    {
     "label": "Antipsychotics (entries that list NMS)",
     "ids": [
      "haloperidol",
      "fluphenazine",
      "flupenthixol",
      "zuclopenthixol",
      "pipothiazine",
      "trifluoperazine",
      "thiothixene",
      "pimozide",
      "perphenazine",
      "loxapine",
      "molindone",
      "chlorpromazine",
      "levomepromazine",
      "cyamemazine",
      "thioridazine",
      "sulpiride",
      "risperidone",
      "paliperidone",
      "olanzapine",
      "olanzapine-samidorphan",
      "quetiapine",
      "clozapine",
      "aripiprazole",
      "brexpiprazole",
      "cariprazine",
      "ziprasidone",
      "lurasidone",
      "iloperidone",
      "lumateperone",
      "asenapine",
      "amisulpride",
      "sertindole",
      "zotepine",
      "perospirone",
      "blonanserin"
     ],
     "note": "First and second generation. A lower risk is still a risk."
    },
    {
     "label": "Other dopamine blockers: antiemetics and sedation",
     "ids": [
      "prochlorperazine",
      "promethazine",
      "droperidol"
     ],
     "note": "Metoclopramide is also a cause."
    },
    {
     "label": "Dopamine-depleting drugs for movement disorders",
     "ids": [
      "tetrabenazine",
      "deutetrabenazine",
      "valbenazine"
     ]
    },
    {
     "label": "When stopped or cut suddenly",
     "ids": [
      "carbidopa-levodopa",
      "pramipexole",
      "ropinirole",
      "amantadine",
      "trihexyphenidyl",
      "rasagiline",
      "safinamide"
     ],
     "note": "Restart a withdrawn dopaminergic drug promptly. Trihexyphenidyl (anticholinergic): NMS reported on stopping it."
    },
    {
     "label": "Other entries that list NMS",
     "ids": [
      "amoxapine",
      "clomipramine",
      "donepezil",
      "memantine-donepezil",
      "lithium"
     ],
     "note": "Lithium: with antipsychotics."
    }
   ],
   "contrast": {
    "caption": "NMS or serotonin syndrome",
    "head": [
     "",
     "NMS",
     "Serotonin syndrome"
    ],
    "rows": [
     [
      "Trigger",
      "Dopamine blocker, or a dopaminergic drug stopped suddenly",
      "Serotonergic drug started or raised, overdose, or a combination"
     ],
     [
      "Onset",
      "Slower: over days",
      "Often within 6 hours of a new drug, change or overdose; can be later than 24 hours after slow dose changes"
     ],
     [
      "Muscles",
      "**Lead-pipe rigidity** all over",
      "Raised tone, mostly in the legs; tremor, myoclonus"
     ],
     [
      "Reflexes",
      "Often reduced; no clonus",
      "**Brisk, with clonus** (rigidity can hide it)"
     ],
     [
      "Pupils",
      "Usually normal",
      "Dilated"
     ],
     [
      "Gut",
      "Bowel sounds normal or reduced",
      "Overactive bowel sounds; diarrhoea"
     ],
     [
      "Blood tests",
      "CK and white cells often raised",
      "CK can be raised too, so it does not separate them; severe cases have rhabdomyolysis"
     ],
     [
      "Named drug treatments",
      "Benzodiazepine, bromocriptine, amantadine, dantrolene",
      "Benzodiazepine, cyproheptadine (not bromocriptine: it can make it worse)"
     ],
     [
      "Course after stopping",
      "With early treatment often 2 to 14 days; can be weeks, longer with depots",
      "Often within 24 hours; mild to moderate cases 1 to 3 days; longer with long-acting drugs"
     ]
    ]
   },
   "secTitles": {
    "monitor": "What to check",
    "todo": "What to do first"
   },
   "sections": {
    "recognise": [
     "**Fever, lead-pipe rigidity, altered mental state and autonomic instability** (fast pulse, fast breathing, sweating, swinging blood pressure).",
     "Confusion or rigidity may appear first (sources differ) and fever follows. **Do not wait for the full picture**, which can take days.",
     "Mental change ranges from drowsiness, agitation or confusion to mutism, stupor or coma.",
     "**Raised creatine kinase** and white cells support it, but neither is specific or always present.",
     "Exclude: infection (including of the brain), serotonin syndrome, anticholinergic toxicity, heat stroke, malignant catatonia, malignant hyperthermia, and alcohol or sedative withdrawal."
    ],
    "why": [
     "A sudden fall in **dopamine D2 activity** in the brain, although the full mechanism is still debated.",
     "Block in the nigrostriatal pathway is linked to rigidity, and in the hypothalamus to fever.",
     "Loss of control over the sympathetic nervous system may drive the unstable vital signs.",
     "The same happens when levodopa or a dopamine agonist is stopped or cut suddenly (carbidopa-levodopa, pramipexole, ropinirole)."
    ],
    "risk": [
     "**High-potency** drugs, high doses and **rapid dose increases**.",
     "**Intramuscular, intravenous or depot** drugs, and more than one antipsychotic or lithium with one.",
     "**Dehydration**, exhaustion, malnutrition, heat, agitation, low sodium or low iron.",
     "**Past NMS**: Ware 2018 reports recurrence in 17% to 30% on rechallenge.",
     "Depot episodes may last about twice as long (Ware 2018).",
     "It can happen at **ordinary doses** and with any antipsychotic."
    ],
    "monitor": [
     "**Temperature, pulse, blood pressure, breathing, oxygen and consciousness**, repeatedly.",
     "**Creatine kinase**, repeated, with full blood count.",
     "**Kidney function and urine myoglobin**: muscle breakdown can injure the kidneys.",
     "**Electrolytes**, calcium, magnesium and glucose.",
     "Look for infection; cultures, brain imaging, lumbar puncture or EEG as the picture needs."
    ],
    "todo": [
     "**STOP every dopamine blocker**, including antiemetics and as-needed antipsychotics. If a dopaminergic drug was withdrawn, restart it promptly.",
     "**No antipsychotic for the agitation**, including as-needed doses.",
     "**Call senior medical help and arrange intensive care.**",
     "Cool actively, give fluids, protect the airway and correct electrolytes.",
     "Benzodiazepines (for example lorazepam) for agitation and milder cases.",
     "Specialist options: **bromocriptine, amantadine or dantrolene**, all off-label. Evidence for dantrolene is weak (dantrolene); bromocriptine can worsen psychosis (bromocriptine).",
     "**ECT** is an option for cases that do not respond, or if malignant catatonia cannot be ruled out.",
     "Afterwards: record NMS in the notes. A senior decides on any restart: after the waiting period, usually a different drug, slow titration and close checks."
    ],
    "emergency": [
     "Suspected NMS is an emergency now: **do not wait** for the CK result to stop the drug and call for help.",
     "Danger signs: very high or rising temperature, unstable pulse or blood pressure, falling consciousness, breathing or swallowing problems.",
     "Watch for kidney failure, arrhythmia, clotting failure (DIC) and breathing failure.",
     "Do not give the next depot or \"as needed\" antipsychotic dose: cross it off the chart.",
     "This is a medical emergency: call for senior help and follow your hospital's protocol or the poison centre."
    ]
   },
   "sectionSources": [
    {
     "label": "Berman 2011, Neuroleptic malignant syndrome: a review for neurohospitalists (PMC)",
     "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC3726098"
    },
    {
     "label": "Ware et al. 2018, neuroleptic malignant syndrome review, Prim Care Companion CNS Disord",
     "url": "https://www.psychiatrist.com/pcc/neuroleptic-malignant-syndrome/"
    },
    {
     "label": "MSD Manual Professional: neuroleptic malignant syndrome",
     "url": "https://www.msdmanuals.com/professional/injuries-poisoning/heat-illness/neuroleptic-malignant-syndrome"
    },
    {
     "label": "Gurrera et al. 2011, international consensus study of NMS diagnostic criteria, J Clin Psychiatry",
     "url": "https://psychiatrist.com/PublishingImages/v72n0909.pdf"
    },
    {
     "label": "Scotton et al. 2019, Serotonin syndrome: pathophysiology, clinical features and management, Int J Tryptophan Res (PMC)",
     "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC6734608"
    },
    {
     "label": "Tousi 2008, Movement disorder emergencies in the elderly, Cleve Clin J Med",
     "url": "https://www.ccjm.org/content/ccjom/75/6/449.full.pdf"
    },
    {
     "label": "Wang et al. 2016, Serotonin syndrome: preventing, recognizing, and treating it, Cleve Clin J Med",
     "url": "https://www.ccjm.org/content/83/11/810.full.pdf"
    },
    {
     "label": "Talton 2020, Serotonin syndrome/serotonin toxicity, Federal Practitioner (PMC)",
     "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7592898"
    },
    {
     "label": "StatPearls: serotonin syndrome",
     "url": "https://www.ncbi.nlm.nih.gov/sites/books/NBK482377/"
    },
    {
     "label": "MSD Manual Professional: serotonin syndrome",
     "url": "https://www.msdmanuals.com/en-gb/professional/injuries-poisoning/heat-illness/serotonin-syndrome"
    },
    {
     "label": "Ables and Nagubilli, serotonin syndrome, American Family Physician 2010",
     "url": "https://www.aafp.org/pubs/afp/issues/2010/0501/p1139.html"
    },
    {
     "label": "Reulbach 2007, dantrolene in NMS: reanalysis of case reports (Critical Care)",
     "url": "https://link.springer.com/doi/10.1186/cc5148"
    },
    {
     "label": "Parlodel prescribing information (revised 6/2026)",
     "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/017962s080s089lbl.pdf"
    },
    {
     "label": "Amantadine hydrochloride capsules label, DailyMed (updated 7/2025)",
     "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=8e578f11-6112-4a1f-8de4-a76870bb62c7"
    },
    {
     "label": "Sinemet tablets label, DailyMed (revised 7/2026)",
     "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=9b17b028-964a-473c-823d-81423535bd66"
    },
    {
     "label": "Pramipexole tablets label, Drugs.com copy (revised 3/2026)",
     "url": "https://drugs.com/pro/pramipexole.html"
    },
    {
     "label": "Ropinirole tablets label, DailyMed (revised 1/2022)",
     "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=febd4b37-6039-5522-e053-6394a90a855f"
    },
    {
     "label": "Trihexyphenidyl tablets (NATCO / Bionpharma) professional label, Drugs.com page updated Jul 7, 2025",
     "url": "https://www.drugs.com/pro/trihexyphenidyl.html"
    }
   ],
   "questions": [
    {
     "id": "nms-q-01",
     "pool": "any",
     "mk": null,
     "topic": "NMS: recognise",
     "kind": "case",
     "stem": "A man started haloperidol injections 5 days ago. He now has fever, stiff limbs, confusion and a swinging blood pressure. Which is the most likely cause?",
     "options": [
      {
       "t": "Serotonin syndrome"
      },
      {
       "t": "Neuroleptic malignant syndrome"
      },
      {
       "t": "Acute dystonic reaction"
      },
      {
       "t": "Anticholinergic drug toxicity syndrome"
      }
     ],
     "answer": 1,
     "why": "A dopamine blocker followed by fever, rigidity, altered mental state and autonomic instability is the NMS picture.",
     "whyNot": [
      "Serotonin syndrome follows serotonergic drugs and shows brisk reflexes and clonus.",
      "",
      "Acute dystonia is sustained muscle spasm, without this fever and confusion.",
      "Anticholinergic toxicity gives dry skin and large pupils without lead-pipe rigidity."
     ],
     "sources": [
      {
       "label": "Berman 2011, Neuroleptic malignant syndrome: a review for neurohospitalists (PMC)",
       "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC3726098"
      },
      {
       "label": "Tousi 2008, Movement disorder emergencies in the elderly, Cleve Clin J Med",
       "url": "https://www.ccjm.org/content/ccjom/75/6/449.full.pdf"
      },
      {
       "label": "Scotton et al. 2019, Serotonin syndrome: pathophysiology, clinical features and management, Int J Tryptophan Res (PMC)",
       "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC6734608"
      }
     ]
    },
    {
     "id": "nms-q-02",
     "pool": "any",
     "mk": null,
     "topic": "NMS: first step",
     "kind": "case",
     "stem": "A patient on a depot antipsychotic has suspected NMS. What comes first?",
     "options": [
      {
       "t": "Stop dopamine blockers and get urgent help"
      },
      {
       "t": "Give the next depot dose a little early"
      },
      {
       "t": "Give paracetamol and review next morning"
      },
      {
       "t": "Wait for the creatine kinase result first"
      }
     ],
     "answer": 0,
     "why": "Stop the cause, call senior help and start supportive care at once.",
     "whyNot": [
      "",
      "More dopamine blocker makes NMS worse.",
      "Fever with rigidity on an antipsychotic cannot wait, and physical cooling is the main way to lower it.",
      "CK helps the diagnosis but must not delay stopping the drug."
     ],
     "sources": [
      {
       "label": "Berman 2011, Neuroleptic malignant syndrome: a review for neurohospitalists (PMC)",
       "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC3726098"
      },
      {
       "label": "MSD Manual Professional: neuroleptic malignant syndrome",
       "url": "https://www.msdmanuals.com/professional/injuries-poisoning/heat-illness/neuroleptic-malignant-syndrome"
      }
     ]
    },
    {
     "id": "nms-q-03",
     "pool": "any",
     "mk": null,
     "topic": "NMS: risk",
     "kind": "fact",
     "stem": "Which of these raises the risk of NMS?",
     "options": [
      {
       "t": "A long-stable, low dose taken by mouth"
      },
      {
       "t": "Good fluid and food intake"
      },
      {
       "t": "Slow and careful dose titration"
      },
      {
       "t": "A rapid rise in antipsychotic dose"
      }
     ],
     "answer": 3,
     "why": "Starting or rapidly increasing the dose is a recognised risk factor.",
     "whyNot": [
      "This is not a listed risk factor; NMS can still occur on it.",
      "Dehydration and malnutrition are the risk factors, not good intake.",
      "Slow titration is what is advised to lower the risk on restarting.",
      ""
     ],
     "sources": [
      {
       "label": "Berman 2011, Neuroleptic malignant syndrome: a review for neurohospitalists (PMC)",
       "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC3726098"
      },
      {
       "label": "Ware et al. 2018, neuroleptic malignant syndrome review, Prim Care Companion CNS Disord",
       "url": "https://www.psychiatrist.com/pcc/neuroleptic-malignant-syndrome/"
      }
     ]
    },
    {
     "id": "nms-q-04",
     "pool": "any",
     "mk": null,
     "topic": "NMS: withdrawal",
     "kind": "case",
     "stem": "A woman with Parkinson disease has her levodopa stopped suddenly, then develops fever, rigidity and confusion. What has probably happened?",
     "options": [
      {
       "t": "An NMS-like syndrome from withdrawal"
      },
      {
       "t": "Serotonin syndrome from the levodopa"
      },
      {
       "t": "Expected tremor of Parkinson disease"
      },
      {
       "t": "Liver injury from the missed doses"
      }
     ],
     "answer": 0,
     "why": "Sudden withdrawal of dopaminergic drugs can cause an NMS-like syndrome.",
     "whyNot": [
      "",
      "Serotonin syndrome comes from too much serotonergic effect.",
      "Parkinson tremor alone does not bring fever and confusion.",
      "Missed levodopa doses are not a cause of liver injury here."
     ],
     "sources": [
      {
       "label": "Sinemet tablets label, DailyMed (revised 7/2026)",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=9b17b028-964a-473c-823d-81423535bd66"
      },
      {
       "label": "Berman 2011, Neuroleptic malignant syndrome: a review for neurohospitalists (PMC)",
       "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC3726098"
      }
     ]
    },
    {
     "id": "nms-q-05",
     "pool": "any",
     "mk": null,
     "topic": "NMS: tests",
     "kind": "fact",
     "stem": "Which pair of tests looks for muscle breakdown and the harm it does to the kidneys?",
     "options": [
      {
       "t": "Prolactin and thyroid function"
      },
      {
       "t": "Amylase and lipase levels"
      },
      {
       "t": "Creatine kinase and kidney function"
      },
      {
       "t": "Lipid profile and glycated haemoglobin"
      }
     ],
     "answer": 2,
     "why": "Check CK, kidney function and urine myoglobin.",
     "whyNot": [
      "These are endocrine tests, not tests of muscle breakdown.",
      "These look at the pancreas.",
      "",
      "These are long-term metabolic checks on antipsychotics."
     ],
     "sources": [
      {
       "label": "MSD Manual Professional: neuroleptic malignant syndrome",
       "url": "https://www.msdmanuals.com/professional/injuries-poisoning/heat-illness/neuroleptic-malignant-syndrome"
      },
      {
       "label": "Berman 2011, Neuroleptic malignant syndrome: a review for neurohospitalists (PMC)",
       "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC3726098"
      }
     ]
    },
    {
     "id": "nms-q-06",
     "pool": "any",
     "mk": null,
     "topic": "NMS: compare",
     "kind": "fact",
     "stem": "Which finding points to serotonin syndrome more than NMS?",
     "options": [
      {
       "t": "Lead-pipe rigidity in all limbs"
      },
      {
       "t": "Onset over several days"
      },
      {
       "t": "Reduced tendon reflexes"
      },
      {
       "t": "Clonus with brisk reflexes"
      }
     ],
     "answer": 3,
     "why": "Clonus and hyperreflexia are typical of serotonin syndrome.",
     "whyNot": [
      "Lead-pipe rigidity all over is typical of NMS.",
      "A build-up over days is typical of NMS.",
      "Reduced reflexes are described in NMS.",
      ""
     ],
     "sources": [
      {
       "label": "Tousi 2008, Movement disorder emergencies in the elderly, Cleve Clin J Med",
       "url": "https://www.ccjm.org/content/ccjom/75/6/449.full.pdf"
      },
      {
       "label": "Scotton et al. 2019, Serotonin syndrome: pathophysiology, clinical features and management, Int J Tryptophan Res (PMC)",
       "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC6734608"
      },
      {
       "label": "MSD Manual Professional: neuroleptic malignant syndrome",
       "url": "https://www.msdmanuals.com/professional/injuries-poisoning/heat-illness/neuroleptic-malignant-syndrome"
      }
     ]
    },
    {
     "id": "nms-q-07",
     "pool": "any",
     "mk": null,
     "topic": "NMS: restarting",
     "kind": "fact",
     "stem": "After NMS has resolved, how long should you wait at least before restarting an oral antipsychotic?",
     "options": [
      {
       "t": "About 24 hours"
      },
      {
       "t": "About 3 days"
      },
      {
       "t": "About 2 weeks"
      },
      {
       "t": "About 1 year"
      }
     ],
     "answer": 2,
     "why": "Ware 2018 and Berman 2011 give about 2 weeks; Berman gives at least 6 weeks for depot drugs.",
     "whyNot": [
      "This is far too soon and invites recurrence.",
      "This is still shorter than the advised wait.",
      "",
      "A year is not the advised minimum; waiting about 2 weeks is."
     ],
     "sources": [
      {
       "label": "Ware et al. 2018, neuroleptic malignant syndrome review, Prim Care Companion CNS Disord",
       "url": "https://www.psychiatrist.com/pcc/neuroleptic-malignant-syndrome/"
      },
      {
       "label": "Berman 2011, Neuroleptic malignant syndrome: a review for neurohospitalists (PMC)",
       "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC3726098"
      }
     ]
    },
    {
     "id": "nms-q-08",
     "pool": "any",
     "mk": null,
     "topic": "NMS: treatment",
     "kind": "case",
     "stem": "A patient with NMS stays very unwell despite stopping the drug and full supportive care. Which is a recognised further option?",
     "options": [
      {
       "t": "A second antipsychotic"
      },
      {
       "t": "Electroconvulsive therapy"
      },
      {
       "t": "A serotonergic antidepressant"
      },
      {
       "t": "An anticholinergic depot"
      }
     ],
     "answer": 1,
     "why": "ECT is reported to help cases that do not respond to standard care, and a team should decide.",
     "whyNot": [
      "Another dopamine blocker would worsen NMS.",
      "",
      "An antidepressant does not treat NMS.",
      "This is not a treatment for NMS."
     ],
     "sources": [
      {
       "label": "Berman 2011, Neuroleptic malignant syndrome: a review for neurohospitalists (PMC)",
       "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC3726098"
      },
      {
       "label": "Ware et al. 2018, neuroleptic malignant syndrome review, Prim Care Companion CNS Disord",
       "url": "https://www.psychiatrist.com/pcc/neuroleptic-malignant-syndrome/"
      }
     ]
    }
   ]
  },
  "serotonin": {
   "status": "reviewed",
   "reviewed": "2026-12-27",
   "title": "Serotonin syndrome",
   "lead": "Serotonin syndrome is **too much serotonergic effect**, usually soon after a new drug, a higher dose, an overdose or a combination: look for **clonus, agitation and sweating**.",
   "numbers": [
    {
     "label": "Onset",
     "text": "About 60% present within 6 hours of taking the drug (Scotton 2019 review; MSD: usually within 24 hours). After slow dose increases or cross-tapers it can start later than a day.",
     "drugs": [],
     "sources": [
      {
       "label": "Scotton et al. 2019, Serotonin syndrome: pathophysiology, clinical features and management, Int J Tryptophan Res (PMC)",
       "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC6734608"
      },
      {
       "label": "MSD Manual Professional: serotonin syndrome",
       "url": "https://www.msdmanuals.com/en-gb/professional/injuries-poisoning/heat-illness/serotonin-syndrome"
      }
     ]
    },
    {
     "label": "Hunter temperature",
     "text": "One Hunter rule: hypertonia with temperature above 38 °C plus ocular or inducible clonus",
     "drugs": [],
     "sources": [
      {
       "label": "Ables and Nagubilli, serotonin syndrome, American Family Physician 2010",
       "url": "https://www.aafp.org/pubs/afp/issues/2010/0501/p1139.html"
      }
     ]
    },
    {
     "label": "Extreme fever",
     "text": "Above 41.1 °C: paralyse and intubate at once (Scotton 2019). Do not wait for this figure: a fast-rising temperature or severe rigidity needs intensive care now.",
     "drugs": [],
     "sources": [
      {
       "label": "Scotton et al. 2019, Serotonin syndrome: pathophysiology, clinical features and management, Int J Tryptophan Res (PMC)",
       "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC6734608"
      }
     ]
    },
    {
     "label": "After an MAOI",
     "text": "Often at least 14 days after stopping an MAOI; some need longer (isocarboxazid: NHS advises 21 days before clomipramine or imipramine). Check both drugs.",
     "drugs": [
      "phenelzine",
      "sertraline",
      "clomipramine",
      "isocarboxazid"
     ],
     "sources": [
      {
       "label": "Nardil prescribing information (Pfizer, revised 11/2026)",
       "url": "https://labeling.pfizer.com/showlabeling.aspx?id=638"
      },
      {
       "label": "Zoloft prescribing information, revised 8/2023 (FDA); page notes it may not be the latest",
       "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2023/019839s108%2C20990s062lbl.pdf"
      },
      {
       "label": "Anafranil (clomipramine) capsules, Mallinckrodt, FDA label revised 03/2019 (may not be latest)",
       "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2019/019906s043lbl.pdf"
      },
      {
       "label": "NHS Specialist Pharmacy Service: switching from an MAOI",
       "url": "https://sps.nhs.uk/articles/maoi-to-other-antidepressants-switching-in-adults/"
      }
     ]
    },
    {
     "label": "Fluoxetine washout",
     "text": "At least 5 weeks after stopping fluoxetine before an MAOI",
     "drugs": [
      "fluoxetine",
      "phenelzine",
      "tranylcypromine"
     ],
     "sources": [
      {
       "label": "Prozac prescribing information (FDA label PDF), revised 8/2023",
       "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2023/018936%20s112lbl.pdf"
      },
      {
       "label": "PARNATE prescribing information, DailyMed (revised 11/2023; page updated 7/2025)",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=b72d8187-dfcc-4ea0-b5e9-c0be95b69a27"
      }
     ]
    },
    {
     "label": "Vortioxetine washout",
     "text": "At least 21 days after stopping vortioxetine before an MAOI",
     "drugs": [
      "vortioxetine"
     ],
     "sources": [
      {
       "label": "Trintellix (Takeda) label, DailyMed, revised 2/2025",
       "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=1a5b68e2-14d0-419d-9ec6-1ca97145e838"
      }
     ]
    },
    {
     "label": "Settling",
     "text": "Often settles within 24 hours (MSD, Scotton); mild to moderate cases can take 1 to 3 days (Talton); longer with long half-life drugs or active metabolites.",
     "drugs": [],
     "sources": [
      {
       "label": "MSD Manual Professional: serotonin syndrome",
       "url": "https://www.msdmanuals.com/en-gb/professional/injuries-poisoning/heat-illness/serotonin-syndrome"
      },
      {
       "label": "Scotton et al. 2019, Serotonin syndrome: pathophysiology, clinical features and management, Int J Tryptophan Res (PMC)",
       "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC6734608"
      },
      {
       "label": "Talton 2020, Serotonin syndrome/serotonin toxicity, Federal Practitioner (PMC)",
       "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7592898"
      }
     ]
    }
   ],
   "groups": [
    {
     "label": "MAOIs (the most dangerous partner)",
     "ids": [
      "phenelzine",
      "tranylcypromine",
      "isocarboxazid",
      "moclobemide",
      "selegiline-td",
      "rasagiline",
      "safinamide"
     ],
     "note": "Linezolid and methylene blue also act as MAOIs."
    },
    {
     "label": "SSRIs, SNRIs and other antidepressants",
     "ids": [
      "citalopram",
      "escitalopram",
      "fluoxetine",
      "fluvoxamine",
      "paroxetine",
      "sertraline",
      "vilazodone",
      "vortioxetine",
      "venlafaxine",
      "desvenlafaxine",
      "duloxetine",
      "levomilnacipran",
      "milnacipran",
      "mirtazapine",
      "trazodone",
      "reboxetine",
      "gepirone",
      "dextromethorphan-bupropion",
      "mianserin"
     ],
     "note": "Mianserin: in overdose."
    },
    {
     "label": "Tricyclics and related",
     "ids": [
      "clomipramine",
      "imipramine",
      "amitriptyline",
      "nortriptyline",
      "desipramine",
      "doxepin",
      "dothiepin",
      "lofepramine",
      "trimipramine",
      "cyclobenzaprine"
     ],
     "note": "Clomipramine and imipramine are dangerous with an MAOI."
    },
    {
     "label": "Opioids and cough medicines",
     "ids": [
      "tramadol",
      "fentanyl",
      "methadone",
      "morphine",
      "buprenorphine",
      "buprenorphine-naloxone",
      "buprenorphine-er",
      "dextromethorphan",
      "dextromethorphan-quinidine"
     ],
     "note": "Pethidine (meperidine) is a high-risk opioid."
    },
    {
     "label": "Stimulants and appetite suppressants",
     "ids": [
      "amphetamine",
      "dextroamphetamine",
      "lisdexamfetamine",
      "methamphetamine",
      "centanafadine",
      "mazindol"
     ],
     "note": "MDMA (ecstasy) is a cause too."
    },
    {
     "label": "Others",
     "ids": [
      "lithium",
      "buspirone",
      "ondansetron",
      "ziprasidone",
      "lumateperone"
     ],
     "note": "Triptans are also listed; the size of that risk is not known."
    },
    {
     "label": "Supplements and herbs",
     "ids": [
      "st-johns-wort",
      "hydroxytryptophan",
      "s-adenosylmethionine"
     ],
     "note": "Ask about these: patients may not mention them."
    }
   ],
   "contrast": {
    "caption": "NMS or serotonin syndrome",
    "head": [
     "",
     "NMS",
     "Serotonin syndrome"
    ],
    "rows": [
     [
      "Trigger",
      "Dopamine blocker, or a dopaminergic drug stopped suddenly",
      "Serotonergic drug started or raised, overdose, or a combination"
     ],
     [
      "Onset",
      "Slower: over days",
      "Often within 6 hours of a new drug, change or overdose; can be later than 24 hours after slow dose changes"
     ],
     [
      "Muscles",
      "**Lead-pipe rigidity** all over",
      "Raised tone, mostly in the legs; tremor, myoclonus"
     ],
     [
      "Reflexes",
      "Often reduced; no clonus",
      "**Brisk, with clonus** (rigidity can hide it)"
     ],
     [
      "Pupils",
      "Usually normal",
      "Dilated"
     ],
     [
      "Gut",
      "Bowel sounds normal or reduced",
      "Overactive bowel sounds; diarrhoea"
     ],
     [
      "Blood tests",
      "CK and white cells often raised",
      "CK can be raised too, so it does not separate them; severe cases have rhabdomyolysis"
     ],
     [
      "Named drug treatments",
      "Benzodiazepine, bromocriptine, amantadine, dantrolene",
      "Benzodiazepine, cyproheptadine (not bromocriptine: it can make it worse)"
     ],
     [
      "Course after stopping",
      "With early treatment often 2 to 14 days; can be weeks, longer with depots",
      "Often within 24 hours; mild to moderate cases 1 to 3 days; longer with long-acting drugs"
     ]
    ]
   },
   "secTitles": {
    "monitor": "What to check",
    "todo": "What to do first"
   },
   "sections": {
    "recognise": [
     "**Clonus, brisk reflexes and tremor**, mostly in the legs; also myoclonus and raised tone.",
     "**Agitation, restlessness or delirium**, with sweating, fast pulse, raised blood pressure, fever, shivering, diarrhoea and dilated pupils.",
     "**Hunter criteria**: a serotonergic drug has been taken, **plus any one** of the next rules.",
     "Spontaneous clonus; or inducible clonus with agitation or sweating; or ocular clonus with agitation or sweating.",
     "Or tremor with brisk reflexes; or hypertonia, temperature above 38 °C, and ocular or inducible clonus.",
     "**Do not wait to meet the rules**: they miss some cases, and severe rigidity can hide clonus.",
     "Also consider NMS, anticholinergic toxicity, stimulant toxicity, withdrawal and infection."
    ],
    "why": [
     "Excess serotonin activity, with **5-HT2A receptors** contributing substantially.",
     "The heat comes from **muscle activity**, so fever medicines do not work.",
     "**MAOIs** stop serotonin breaking down; with another serotonergic drug this causes the most severe cases.",
     "**Linezolid and methylene blue** act as MAOIs and are contraindicated or need the other drug stopped (vortioxetine, sertraline)."
    ],
    "risk": [
     "**MAOI plus an SSRI, SNRI, clomipramine, imipramine, pethidine or dextromethorphan**: the most dangerous mixes.",
     "A new drug, a dose rise, an overdose, or two serotonergic drugs together, for example an SSRI with tramadol.",
     "**Switching too fast**: allow the washout; fluoxetine needs 5 weeks before an MAOI (fluoxetine).",
     "Drugs that block metabolism, such as fluoxetine or paroxetine with dextromethorphan (dextromethorphan).",
     "Hidden sources: cough and cold products, opioids, St John's wort, MDMA."
    ],
    "monitor": [
     "**Temperature, pulse, blood pressure** and oxygen, often: patients can worsen suddenly.",
     "**Clonus, reflexes, muscle tone**, pupils, sweating, bowel sounds and mental state.",
     "A full drug list: prescribed, over the counter, herbal and recreational, with times of last doses.",
     "In severe illness: creatine kinase, kidney function, electrolytes and acid-base state."
    ],
    "todo": [
     "**STOP all serotonergic drugs** and take advice from a senior or a poison centre.",
     "Supportive care: fluids, oxygen and monitoring; **benzodiazepines** for agitation.",
     "**Add nothing serotonergic** while treating, for example fentanyl, tramadol, ondansetron, linezolid or methylene blue (fentanyl, ondansetron, tramadol).",
     "**Cyproheptadine** is the usual antidote, but its efficacy is not proven; its label lists MAOIs as a contraindication, so a specialist decides (cyproheptadine).",
     "**Avoid physical restraint**: straining against it raises heat; use sedation.",
     "**No antipyretics**: cool the body physically.",
     "**Do not give bromocriptine**: it can make this worse. Dantrolene has not been shown to help."
    ],
    "emergency": [
     "Severe signs: **high or rising temperature**, marked rigidity, unstable pulse or blood pressure, delirium, seizures. It can worsen quickly: call early, do not wait for tests.",
     "Severe hyperthermia needs **intensive care, cooling, paralysis and ventilation**.",
     "Watch for muscle breakdown, kidney injury and metabolic acidosis.",
     "Longer-acting drugs (fluoxetine, irreversible MAOIs) can prolong it: keep observing.",
     "This is a medical emergency: call for senior help and follow your hospital's protocol or the poison centre."
    ]
   },
   "sectionSources": [
    {
     "label": "Scotton et al. 2019, Serotonin syndrome: pathophysiology, clinical features and management, Int J Tryptophan Res (PMC)",
     "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC6734608"
    },
    {
     "label": "Wang et al. 2016, Serotonin syndrome: preventing, recognizing, and treating it, Cleve Clin J Med",
     "url": "https://www.ccjm.org/content/83/11/810.full.pdf"
    },
    {
     "label": "Tousi 2008, Movement disorder emergencies in the elderly, Cleve Clin J Med",
     "url": "https://www.ccjm.org/content/ccjom/75/6/449.full.pdf"
    },
    {
     "label": "StatPearls: serotonin syndrome",
     "url": "https://www.ncbi.nlm.nih.gov/sites/books/NBK482377/"
    },
    {
     "label": "MSD Manual Professional: serotonin syndrome",
     "url": "https://www.msdmanuals.com/en-gb/professional/injuries-poisoning/heat-illness/serotonin-syndrome"
    },
    {
     "label": "Ables and Nagubilli, serotonin syndrome, American Family Physician 2010",
     "url": "https://www.aafp.org/pubs/afp/issues/2010/0501/p1139.html"
    },
    {
     "label": "Talton 2020, Serotonin syndrome/serotonin toxicity, Federal Practitioner (PMC)",
     "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7592898"
    },
    {
     "label": "American Headache Society position paper on triptans with SSRIs or SNRIs, 2010 (PubMed abstract)",
     "url": "https://pubmed.ncbi.nlm.nih.gov/20618823/"
    },
    {
     "label": "Trintellix (Takeda) label, DailyMed, revised 2/2025",
     "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=1a5b68e2-14d0-419d-9ec6-1ca97145e838"
    },
    {
     "label": "Zoloft prescribing information, revised 8/2023 (FDA); page notes it may not be the latest",
     "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2023/019839s108%2C20990s062lbl.pdf"
    },
    {
     "label": "Prozac prescribing information (FDA label PDF), revised 8/2023",
     "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2023/018936%20s112lbl.pdf"
    },
    {
     "label": "StatPearls: dextromethorphan",
     "url": "https://www.ncbi.nlm.nih.gov/books/NBK538216/"
    },
    {
     "label": "Cyproheptadine tablets label, DailyMed (revised 10/2024)",
     "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=9c0b47c0-ecd2-450f-9dcb-c262db92866e"
    },
    {
     "label": "Serotonin syndrome treated with cyproheptadine: retrospective series",
     "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11142004"
    }
   ],
   "questions": [
    {
     "id": "sero-q-01",
     "pool": "any",
     "mk": null,
     "topic": "Serotonin syndrome: recognise",
     "kind": "case",
     "stem": "Hours after tramadol is added to sertraline, a woman is agitated and sweating, with ankle clonus and diarrhoea. What is most likely?",
     "options": [
      {
       "t": "Neuroleptic malignant syndrome"
      },
      {
       "t": "Serotonin syndrome"
      },
      {
       "t": "Sertraline withdrawal"
      },
      {
       "t": "Acute akathisia"
      }
     ],
     "answer": 1,
     "why": "Two serotonergic drugs, fast onset, clonus and agitation point to serotonin syndrome.",
     "whyNot": [
      "NMS follows dopamine blockers, builds over days and causes lead-pipe rigidity.",
      "",
      "Withdrawal follows stopping or cutting a drug, not adding one.",
      "Akathisia is restlessness without clonus or diarrhoea."
     ],
     "sources": [
      {
       "label": "Scotton et al. 2019, Serotonin syndrome: pathophysiology, clinical features and management, Int J Tryptophan Res (PMC)",
       "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC6734608"
      },
      {
       "label": "Tousi 2008, Movement disorder emergencies in the elderly, Cleve Clin J Med",
       "url": "https://www.ccjm.org/content/ccjom/75/6/449.full.pdf"
      },
      {
       "label": "MSD Manual Professional: serotonin syndrome",
       "url": "https://www.msdmanuals.com/en-gb/professional/injuries-poisoning/heat-illness/serotonin-syndrome"
      }
     ]
    },
    {
     "id": "sero-q-02",
     "pool": "any",
     "mk": null,
     "topic": "Serotonin syndrome: Hunter criteria",
     "kind": "fact",
     "stem": "With a serotonergic drug on board, which finding, on its own, meets the Hunter criteria?",
     "options": [
      {
       "t": "Mild tremor"
      },
      {
       "t": "Heavy sweating"
      },
      {
       "t": "Spontaneous clonus"
      },
      {
       "t": "Persistent nausea"
      }
     ],
     "answer": 2,
     "why": "Spontaneous clonus is enough on its own.",
     "whyNot": [
      "Tremor counts when there is also hyperreflexia.",
      "Sweating counts alongside inducible or ocular clonus.",
      "",
      "Nausea is not part of the Hunter rules."
     ],
     "sources": [
      {
       "label": "Ables and Nagubilli, serotonin syndrome, American Family Physician 2010",
       "url": "https://www.aafp.org/pubs/afp/issues/2010/0501/p1139.html"
      }
     ]
    },
    {
     "id": "sero-q-03",
     "pool": "any",
     "mk": null,
     "topic": "Serotonin syndrome: interactions",
     "kind": "fact",
     "stem": "Which combination is among the most dangerous?",
     "options": [
      {
       "t": "A statin with an SSRI"
      },
      {
       "t": "A thyroid hormone with an SNRI"
      },
      {
       "t": "An MAOI with an SSRI"
      },
      {
       "t": "An antacid with an SSRI"
      }
     ],
     "answer": 2,
     "why": "MAOIs with other serotonergic drugs cause the most severe cases.",
     "whyNot": [
      "A statin is not a serotonergic drug.",
      "Thyroid hormone is not the serotonergic partner of concern.",
      "",
      "An antacid is not a serotonergic drug."
     ],
     "sources": [
      {
       "label": "Scotton et al. 2019, Serotonin syndrome: pathophysiology, clinical features and management, Int J Tryptophan Res (PMC)",
       "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC6734608"
      },
      {
       "label": "Talton 2020, Serotonin syndrome/serotonin toxicity, Federal Practitioner (PMC)",
       "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7592898"
      }
     ]
    },
    {
     "id": "sero-q-04",
     "pool": "any",
     "mk": null,
     "topic": "Serotonin syndrome: washout",
     "kind": "case",
     "stem": "A patient has stopped fluoxetine and is due to start an MAOI. What is the minimum gap?",
     "options": [
      {
       "t": "1 week"
      },
      {
       "t": "2 weeks"
      },
      {
       "t": "3 weeks"
      },
      {
       "t": "5 weeks"
      }
     ],
     "answer": 3,
     "why": "Fluoxetine and its metabolite last a long time, so wait at least 5 weeks.",
     "whyNot": [
      "One week is far too short after fluoxetine.",
      "Two weeks is the usual gap after stopping an MAOI, not after fluoxetine.",
      "Three weeks (21 days) is the vortioxetine gap.",
      ""
     ],
     "sources": [
      {
       "label": "Prozac prescribing information (FDA label PDF), revised 8/2023",
       "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2023/018936%20s112lbl.pdf"
      }
     ]
    },
    {
     "id": "sero-q-05",
     "pool": "any",
     "mk": null,
     "topic": "Serotonin syndrome: first step",
     "kind": "case",
     "stem": "A man on venlafaxine started linezolid today and now has clonus and agitation. What is the first action?",
     "options": [
      {
       "t": "Add a second antidepressant to settle him"
      },
      {
       "t": "Restrain him firmly until it wears off"
      },
      {
       "t": "Give paracetamol and review next morning"
      },
      {
       "t": "Stop serotonergic drugs and call for help"
      }
     ],
     "answer": 3,
     "why": "Stop both serotonergic drugs, including linezolid, get senior help and start supportive care; the team chooses another antibiotic.",
     "whyNot": [
      "Another antidepressant may add serotonergic effect.",
      "Physical restraint adds muscle heat and is ill-advised.",
      "He can worsen quickly, and antipyretics do not work here.",
      ""
     ],
     "sources": [
      {
       "label": "Scotton et al. 2019, Serotonin syndrome: pathophysiology, clinical features and management, Int J Tryptophan Res (PMC)",
       "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC6734608"
      },
      {
       "label": "Wang et al. 2016, Serotonin syndrome: preventing, recognizing, and treating it, Cleve Clin J Med",
       "url": "https://www.ccjm.org/content/83/11/810.full.pdf"
      },
      {
       "label": "MSD Manual Professional: serotonin syndrome",
       "url": "https://www.msdmanuals.com/en-gb/professional/injuries-poisoning/heat-illness/serotonin-syndrome"
      }
     ]
    },
    {
     "id": "sero-q-06",
     "pool": "any",
     "mk": null,
     "topic": "Serotonin syndrome: fever",
     "kind": "fact",
     "stem": "Why are antipyretics not used for the fever of serotonin syndrome?",
     "options": [
      {
       "t": "The heat is made by muscle activity"
      },
      {
       "t": "They always cause a severe skin rash"
      },
      {
       "t": "The fever is a sign of bacterial infection"
      },
      {
       "t": "They block the effect of benzodiazepines"
      }
     ],
     "answer": 0,
     "why": "The temperature rise comes from muscle activity, so antipyretics are not indicated.",
     "whyNot": [
      "",
      "This is not the reason given.",
      "The fever here is drug-related, not from infection.",
      "This is not a recognised reason."
     ],
     "sources": [
      {
       "label": "Scotton et al. 2019, Serotonin syndrome: pathophysiology, clinical features and management, Int J Tryptophan Res (PMC)",
       "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC6734608"
      },
      {
       "label": "Wang et al. 2016, Serotonin syndrome: preventing, recognizing, and treating it, Cleve Clin J Med",
       "url": "https://www.ccjm.org/content/83/11/810.full.pdf"
      },
      {
       "label": "StatPearls: serotonin syndrome",
       "url": "https://www.ncbi.nlm.nih.gov/sites/books/NBK482377/"
      }
     ]
    },
    {
     "id": "sero-q-07",
     "pool": "any",
     "mk": null,
     "topic": "Serotonin syndrome: treatment",
     "kind": "fact",
     "stem": "Which drug is the usual named antidote, although its efficacy is not proven?",
     "options": [
      {
       "t": "Bromocriptine"
      },
      {
       "t": "Cyproheptadine"
      },
      {
       "t": "Dantrolene"
      },
      {
       "t": "Haloperidol"
      }
     ],
     "answer": 1,
     "why": "Cyproheptadine blocks serotonin receptors and is used off-label alongside supportive care.",
     "whyNot": [
      "Bromocriptine is used in NMS; it can make serotonin syndrome worse.",
      "",
      "Dantrolene acts on muscle and is used in malignant hyperthermia and sometimes NMS.",
      "Haloperidol is an antipsychotic and not the antidote."
     ],
     "sources": [
      {
       "label": "Serotonin syndrome treated with cyproheptadine: retrospective series",
       "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11142004"
      },
      {
       "label": "Scotton et al. 2019, Serotonin syndrome: pathophysiology, clinical features and management, Int J Tryptophan Res (PMC)",
       "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC6734608"
      }
     ]
    },
    {
     "id": "sero-q-08",
     "pool": "any",
     "mk": null,
     "topic": "Serotonin syndrome: course",
     "kind": "case",
     "stem": "A patient with mild serotonin syndrome stopped a short-acting drug this morning. Which course is typical?",
     "options": [
      {
       "t": "Settles within seconds"
      },
      {
       "t": "Often settles in one to three days"
      },
      {
       "t": "Usually lasts for several months or more"
      },
      {
       "t": "Usually leaves fixed rigidity"
      }
     ],
     "answer": 1,
     "why": "Mild cases usually settle in 1 to 3 days, often within 24 hours; keep observing.",
     "whyNot": [
      "Recovery takes hours at least.",
      "",
      "Months is not the expected course.",
      "Lasting rigidity is not the typical outcome."
     ],
     "sources": [
      {
       "label": "Scotton et al. 2019, Serotonin syndrome: pathophysiology, clinical features and management, Int J Tryptophan Res (PMC)",
       "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC6734608"
      },
      {
       "label": "MSD Manual Professional: serotonin syndrome",
       "url": "https://www.msdmanuals.com/en-gb/professional/injuries-poisoning/heat-illness/serotonin-syndrome"
      },
      {
       "label": "Talton 2020, Serotonin syndrome/serotonin toxicity, Federal Practitioner (PMC)",
       "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7592898"
      }
     ]
    }
   ]
  }
 }
};
