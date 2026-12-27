# Independent check: nms.json and serotonin.json

Web readings are WebFetch small-model readings, not raw pages. "Both" = make the change in both files.

Source keys (all opened in this check):
- SCOTTON = Scotton, Hill, Williams, Barnes 2019, "Serotonin Syndrome: Pathophysiology, Clinical Features, Management, and Potential Future Directions", Int J Tryptophan Res (first 100,000 of 167,141 characters read), https://pmc.ncbi.nlm.nih.gov/articles/PMC6734608
- WANG = Wang, Vashistha, Kaur, Houchens 2016, "Serotonin syndrome: Preventing, recognizing, and treating it", Cleve Clin J Med, https://www.ccjm.org/content/83/11/810.full.pdf
- TOUSI = Tousi 2008, "Movement disorder emergencies in the elderly: Recognizing and treating an often-iatrogenic problem", Cleve Clin J Med, https://www.ccjm.org/content/ccjom/75/6/449.full.pdf (Table 3 is NMS against serotonin syndrome)
- STATPEARLS = StatPearls, serotonin syndrome, https://www.ncbi.nlm.nih.gov/sites/books/NBK482377/

## A. Contrast table (identical in both files: confirmed by script, 9 rows). Change both.

| page | where | class | finding | replacement |
|---|---|---|---|---|
| both | Onset / SS | ERROR | "usually within 24 hours" is not true after slow titration or cross-taper: SCOTTON says presentation after 24 hours then rose to more than 60%. A tired reader would exclude it on day 2. | "Often within 6 hours of a new drug, change or overdose; can be later than 24 hours after slow dose changes" |
| both | Blood tests / SS | ERROR | "Not usually a feature" about CK. SCOTTON: raised CK is often seen; STATPEARLS: CK raise is nonspecific, severe cases markedly raised. Invites using CK to rule in NMS against SS. | "CK can be raised too, so it does not separate them; severe cases have rhabdomyolysis" |
| both | Reflexes / NMS | OVERSTATED | "Reduced". TOUSI: bradyreflexia; MSD: "tend to be decreased". | "Often reduced; no clonus" (no clonus: WANG) |
| both | Course / NMS | OVERSTATED | Berman's 2 to 14 days applies when recognised and treated early. | "With early treatment often 2 to 14 days; can be weeks, longer with depots" |
| both | Named drug treatments | GAP | Nothing warns that the NMS drug can harm in SS. PMC7592898 (Talton): bromocriptine may exacerbate serotonin syndrome. | SS cell: "Benzodiazepine, cyproheptadine (not bromocriptine: it can make it worse)" |
| both | Trigger, Onset/NMS, Muscles, Pupils, Gut | OK | Match TOUSI Table 3, SCOTTON and MSD. | Cite TOUSI and SCOTTON |
| both | Reflexes / SS "(rigidity can hide it)" | OK | SCOTTON: severe rigidity can mask clonus and hyperreflexia. | |

## B. Replacing the Boyer and Shannon university copy (both files; sectionSources and every number/question citing it)

Do not swap in the other university copy that search returns (cuanschutz.edu): same licence doubt.

| fact | open source that states it |
|---|---|
| about 60% within 6 hours | SCOTTON ("just more than 60% presented within 6 hours of ingestion", meta-analysis); WANG (61% within 6 hours) |
| above 41.1 C: paralyse and intubate | SCOTTON (see finding on wording) |
| settles often within 24 hours; longer with long-acting | SCOTTON, WANG; MSD for long half-life/active metabolites |
| pupils, bowel sounds, tone in legs, onset NMS vs SS (contrast; nms-q-01, nms-q-06, ss-q-01) | TOUSI Table 3; SCOTTON |
| heat from muscle activity; antipyretics not indicated | SCOTTON; WANG; STATPEARLS |
| no physical restraint | WANG ("ill-advised"); STATPEARLS |
| bromocriptine, dantrolene | Talton (PMC7592898); WANG (dantrolene) |
| 5-HT2A; MAOI combinations most severe | SCOTTON; Talton |
| cyproheptadine usual antidote, unproven | PMC11142004; SCOTTON |

## C. serotonin.json

| page | where | class | finding | replacement |
|---|---|---|---|---|
| serotonin | numbers "Onset" | ERROR | Gives only early figures; misses that after gradual titration or cross-taper most present after 24 hours (SCOTTON). | "About 60% present within 6 hours of taking the drug (Scotton 2019 review; MSD: usually within 24 hours). After slow dose increases or cross-tapers it can start later than a day." |
| serotonin | numbers "Extreme fever" | ERROR | "above 41.1 C, paralyse and ventilate at once" reads as: below 41.1, wait. SCOTTON describes 41.1 as the severe case; AAFP and WANG tie paralysis to severe toxicity or hyperthermia, not to a cut-off. | "Above 41.1 C: paralyse and intubate at once (Scotton 2019). Do not wait for this figure: a fast-rising temperature or severe rigidity needs intensive care now." |
| serotonin | numbers "After an MAOI" | OVERSTATED / GAP | phenelzine, sertraline, clomipramine entries say 14 days. But tranylcypromine entry says at least 1 week before another MAOI or contraindicated antidepressant, and isocarboxazid entry gives NHS 21 days before clomipramine or imipramine. | "Often at least 14 days after stopping an MAOI; some need longer (isocarboxazid: NHS advises 21 days before clomipramine or imipramine). Check both drugs." drugs: add isocarboxazid |
| serotonin | numbers "Fluoxetine washout", "Vortioxetine washout" | OK | Match fluoxetine, phenelzine, tranylcypromine, vortioxetine entries (5 weeks; 21 days). | |
| serotonin | numbers "Settling" and ss-q-08 why | OVERSTATED | Sources differ: MSD says usually 24 hours but mild cases 24 to 72 hours; AAFP mild 24 to 72 hours; Talton 1 to 3 days. ss-q-08 is about a mild case. | number: "Often settles within 24 hours (MSD, Scotton); mild to moderate cases can take 1 to 3 days (Talton); longer with long half-life drugs or active metabolites." ss-q-08 option B "Often settles in one to three days"; why: "Mild cases usually settle in 1 to 3 days, often within 24 hours; keep observing." |
| serotonin | numbers "Hunter temperature" | OK | Matches PMC3603624 table rule 5. | |
| serotonin | sections recognise, Hunter lines | OK | Compared word by word with PMC3603624 table ("Presence of a serotonergic agent and 1 of 5": spontaneous clonus; inducible clonus and agitation or diaphoresis; ocular clonus and agitation or diaphoresis; tremor and hyperreflexia; hypertonia and temperature >38 C and ocular or inducible clonus) and with MSD. All five match. | |
| serotonin | sections recognise, after Hunter | GAP | Rules miss cases (MSD: sensitivity almost 85%) and severe rigidity hides clonus (SCOTTON). | "**Do not wait to meet the rules**: they miss some cases, and severe rigidity can hide clonus." |
| serotonin | sections todo "Bromocriptine and dantrolene are not useful here (Boyer...)" | OVERSTATED (too weak for bromocriptine) | Talton: bromocriptine may exacerbate symptoms. | "**Do not give bromocriptine**: it can make this worse. Dantrolene has not been shown to help." |
| serotonin | sections todo | GAP | No warning against adding more serotonergic drugs while treating: fentanyl, ondansetron, tramadol, linezolid, methylene blue are likely choices at 3 am (entries fentanyl, ondansetron, tramadol). | "**Add nothing serotonergic** while treating, for example fentanyl, tramadol, ondansetron, linezolid or methylene blue (fentanyl, ondansetron, tramadol)." |
| serotonin | sections emergency | GAP | Speed of deterioration only under monitor. SCOTTON: progression can be rapid. | first line add: "It can worsen quickly: call early, do not wait for tests." |
| serotonin | groups "SSRIs, SNRIs and other antidepressants" | GAP | mianserin entry names serotonin toxicity in overdose and is not listed. | add "mianserin" (note "in overdose") |
| serotonin | groups "Tricyclics and related" note | OK with note | imipramine entry supports only the MAOI contraindication; "strongly serotonergic" for clomipramine/imipramine is not in the entry. SCOTTON Table 2 lists imipramine + tranylcypromine as causing moderate to severe cases. | cite SCOTTON |
| serotonin | ss-q-02 | STYLE | Three options end "alone"; the key is the only one without and is longest. | options: "Mild tremor", "Heavy sweating", "Spontaneous clonus", "Persistent nausea"; adjust stem "which finding, on its own, meets..." |
| serotonin | ss-q-05 why / whyNot | STYLE | "the team also switches the antibiotic" reads as if linezolid is separate from the serotonergic drugs. | why: "Stop both serotonergic drugs, including linezolid, get senior help and start supportive care; the team chooses another antibiotic." |
| serotonin | ss-q-07 whyNot Bromocriptine | GAP | Should say it can harm. | "Bromocriptine is used in NMS; it can make serotonin syndrome worse." |

## D. nms.json

| page | where | class | finding | replacement |
|---|---|---|---|---|
| nms | numbers "Exposure window" | ERROR (reading risk) | "a dopamine blocker given... within the past 72 hours" beside "starts within 2 weeks ... 30 days": reads as "started more than 3 days ago, so not NMS". The Gurrera item is exposure (being on it) in the 72 hours before symptoms. | "Consensus criteria: the person was exposed to a dopamine blocker, or lost a dopamine agonist, in the 72 hours before symptoms. A long-standing drug still counts; a depot keeps acting long after the injection." (depot sentence: Ware 2018, longer episodes) |
| nms | numbers "Temperature", "Creatine kinase" | GAP (reading risk) | Gurrera says the criteria need validation and must not be the sole basis for excluding NMS. A tired reader may use them as cut-offs. | add to Temperature: "A lower reading does not rule NMS out." |
| nms | numbers Onset, Recovery, Restarting | OK | Match Berman, Ware. | |
| nms | numbers "Deaths" | STYLE | Berman wording is "closer to 10%" (earlier reports over 30%); MSD also gives 15% at 1 year. | "Closer to 10% (Berman 2011); MSD Manual: about 5% at 30 days and 15% at 1 year in treated cases" |
| nms | sections todo "Benzodiazepines for agitation and milder cases (lorazepam)" | ERROR (false attribution) | lorazepam entry has no NMS text (checked). | drop "(lorazepam)"; write "Benzodiazepines (for example lorazepam) for agitation and milder cases." and rest on Berman/Ware |
| nms | sections recognise "Rigidity often comes first..." | OVERSTATED | Berman says rigidity usually first; MSD says altered mental state usually first. A reader may wait for rigidity. | "Confusion or rigidity may appear first (sources differ) and fever follows. **Do not wait for the full picture**, which can take days." |
| nms | sections recognise "Mental change ranges from agitated delirium to mutism..." | STYLE | Berman: drowsiness, agitation or confusion up to severe delirium or coma; TOUSI: alert to stupor, mutism, coma. | "Mental change ranges from drowsiness, agitation or confusion to mutism, stupor or coma." |
| nms | sections risk | GAP | Ware: NMS usually occurs within the usual dose range. Missing, so a normal dose may feel reassuring. | add "It can happen at **ordinary doses** and with any antipsychotic." (first half Ware 2018; "any" from the entries) |
| nms | sections todo | GAP | No line that agitation must not be treated with another antipsychotic; only implied by "STOP". | "**No antipsychotic for the agitation**, including as-needed doses." (and STOP line) |
| nms | groups "When stopped or cut suddenly" | GAP | rasagiline entry (NMS-like fever and confusion on withdrawal) and safinamide entry (same) are missing. | add "rasagiline", "safinamide" |
| nms | groups same, note | ERROR (minor) | trihexyphenidyl is anticholinergic, not "the missing dopaminergic drug". | "Restart a withdrawn dopaminergic drug promptly. Trihexyphenidyl (anticholinergic): NMS reported on stopping it." |
| nms | groups other rows | OK | Every listed id has NMS wording in its reviewed entry (grep). deutetrabenazine's is "reported with tetrabenazine". | |
| nms | sections emergency last bullets | OK | Ends with the required line. | |
| nms | nms-q-03 whyNot 1 | OVERSTATED | "A long-stable dose with good adherence makes NMS less likely" is unsupported as worded and contradicts Ware (usual doses). | "Dose change is the recognised trigger; a long-stable dose can still, less often, be followed by NMS." or simply "This is not a listed risk factor; NMS can still occur on it." |
| nms | nms-q-01 whyNot anticholinergic; nms-q-06 sources | OK after relink | Replace Boyer link with TOUSI (and SCOTTON). | |
| nms | nms-q-02, -04, -05, -07, -08 | OK | Keys correct and only one right; no real-patient advice. | |

## E. House rules
No em dashes, textbook names, "synopsis", "mnemonic" or mg/mL in either file (script). No section line over 35 words or number text over 30 words. Longest-option keys: nms 1 of 8, serotonin 2 of 8 (ss-q-02, ss-q-07), within the limit. Answer positions spread. NMS has no statement on restraint or antipyretics: no open source found in this check either (Ware, Berman, MSD silent); leave out.

## Items with no problem (approximate counts)
- nms: numbers 3 of 7 untouched (Onset, Recovery, Restarting); group rows 4 of 5 need no id change; section lines about 26 of 31; questions 7 of 8.
- serotonin: numbers 3 of 7 (Hunter temperature and both washouts); group rows 6 of 7 need no id change; section lines about 28 of 30; questions 4 of 8 apart from relinking (01, 03, 04, 06).

## Sources opened
PMC3603624 table 1; PMC11155509; AAFP 2010/0501/p1139 (Hunter figure is an image; text partial); MSD serotonin syndrome (en-gb); MSD NMS; SCOTTON; WANG; TOUSI; STATPEARLS; PMC7592898 (Talton); PMC11142004; PubMed 20618823 (triptans: statement in the page is consistent); PMC3726098 (Berman); Gurrera 2011 PDF; Ware 2018 page; cuanschutz copy of Boyer (opened only to compare; not recommended as a link: its Table 2 and 60% sentence agree with the page).

## Sources not opened
Original Dunkley 2003 (not tried beyond search); the Buffalo copy of Boyer (not returned by my searches); emcrit IBCC serotonin (robots unreadable); ACLP guide (redirect loop); drug label links and StatPearls dextromethorphan (copied from entries: only the entry text was checked); Reulbach 2007.
