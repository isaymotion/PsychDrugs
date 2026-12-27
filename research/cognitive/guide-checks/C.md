# Checker C: chei, chei-evidence, memantine, combination, antibodies, antibody-evidence, boxed, history, not-drugs

## Findings
Format: section | class | text | problem and evidence | replacement

C1 | antibody-evidence | ERROR | "lecanemab may buy about 7.5 months over 18 months" | The 7.5 months is not over 18 months. Tarawneh: lecanemab needed 25.5 months to reach placebo's 18-month score (7.5 months saved); at 18 months the slowing is about 5 months. https://pmc.ncbi.nlm.nih.gov/articles/PMC10870501 | "at 18 months lecanemab had bought about 5 months (about 7.5 months when projected to 25 months, an extrapolation)"

C2 | antibody-evidence | ERROR (dated, out of date) | NICE cell "June 2025 final draft: not recommended. Appeals partly upheld; NICE said in March 2026 that it will reconsider" and "No later NICE decision was found." | Later events exist. 31 March 2026: new draft guidance consultation. 8 July 2026: committee met again. July 2026: publication held for price talks between the companies and NHS England (Eisai accepted the committee's assumptions as the basis; Lilly still in dialogue on 30 July); no deadline. https://pharmaceutical-journal.com/article/news/nice-opens-consultation-on-previously-rejected-alzheimers-treatments-donanemab-and-lecanemab ; https://pharmaceutical-journal.com/article/news/pharmaceutical-companies-in-talks-with-nice-about-access-to-alzheimers-drugs ; https://www.aol.com/articles/first-drugs-slow-alzheimer-could-190000000.html (Telegraph, 16 July 2026). Add the first two to src. | Cell: "Not recommended in June 2025. Appeals partly upheld (March 2026). Committee met again in July 2026; final guidance then held back for price talks with NHS England." Below the table: "No final NICE decision was found on 27 December 2026."

C3 | antibody-evidence | ERROR (misleading comparison, disagreement not shown) | Deaths row: "Three from brain haemorrhage in the extension were put down to lecanemab" v "Three linked to treatment, against one on placebo" | (a) Compares lecanemab's open-label extension with donanemab's placebo-controlled trial; in lecanemab's controlled 18 months NO death was put down to the drug (6 v 7 deaths). (b) Sources differ: Tarawneh says three lecanemab-related deaths in the extension; Knopman says three haemorrhage deaths "could be" due to lecanemab with anticoagulants; the trial's own safety paper (Honig 2024) counts 4 extension deaths possibly related, and only 2 lecanemab haemorrhage deaths, one after tPA and one on an anticoagulant. The cell drops the antithrombotic context, which is the safety point. https://pmc.ncbi.nlm.nih.gov/articles/PMC11084061/ (add to src) | Lecanemab cell: "None in the 18-month trial (6 deaths v 7 on placebo). Later, in the open-label extension, 3 to 4 deaths were thought possibly linked (reports differ); haemorrhage deaths followed a clot-buster or anticoagulant use". Donanemab cell unchanged.

C4 | antibodies | GAP (safety) | "Drug list | Anticoagulants above all" | Does not say what to do. EU: lecanemab must not be used on anticoagulants (EMA page); UK MHRA donanemab: contraindicated; both expert groups say do not treat (AUR lecanemab and donanemab). US labels only urge caution (fold-outs). https://www.ema.europa.eu/en/medicines/human/EPAR/leqembi | "Anticoagulants above all: the EU and expert advice say do not treat; US labels say use great caution. Ask about clot-busters too: think of ARIA first"

C5 | memantine | OVERSTATED | "Cochrane (2019, 44 trials, about 10,000 people) found a small benefit ... in moderate to severe Alzheimer disease." | 44 trials/10,000 is the whole review across all dementias; the moderate-to-severe result comes from up to 14 studies, about 3,700 people. https://pmc.ncbi.nlm.nih.gov/articles/PMC6425228/ | "Cochrane (2019) found, in up to 14 trials with about 3,700 people, a small benefit ..."

C6 | memantine | OVERSTATED | "Memantine is the drug for later disease and for people who cannot take a cholinesterase inhibitor." | Could be read as: use it in mild disease if an inhibitor is not tolerated. NICE limits that to moderate disease (and severe). https://www.nice.org.uk/guidance/ng97/chapter/Recommendations (add cgnice97 to this section's src) | "Memantine is the drug for severe disease, and for moderate disease when a cholinesterase inhibitor cannot be taken."

C7 | memantine | STYLE | "Swallow whole, or open onto applesauce. Never crush." | Stands in a general list; applies to the capsules only (memantine ER and the combination). | "Extended-release and combination capsules: swallow whole, or open onto applesauce. Never crush or chew."

C8 | combination | OVERSTATED | "Memantine's small benefit was much the same with or without a cholinesterase inhibitor" | Cochrane names an exception: with an inhibitor the behaviour effect was larger and the cognitive effect smaller. https://pmc.ncbi.nlm.nih.gov/articles/PMC6425228/ | "Much the same with or without an inhibitor overall (a little more on behaviour, a little less on thinking, with one)"

C9 | combination | OVERSTATED | "DOMINO-AD 2012 (295 people, 52 weeks) | No significant extra benefit over donepezil alone" | The 0.8 and 0.5 differences compare only the two arms that stayed on donepezil, 73 people each (146); 295 is the whole four-arm trial. https://discovery-pp.ucl.ac.uk/1366016/1/NEJMoa1106668.pdf | "DOMINO-AD 2012 (the two groups staying on donepezil, about 146 people, 52 weeks)"

C10 | history | OVERSTATED | "Aducanumab / The first anti-amyloid antibody, approved in June 2021" | Not the first such antibody (bapineuzumab, solanezumab were trialled earlier); it was the first approved. Outside knowledge; entry says "first anti-amyloid antibody for early Alzheimer disease" approval context. | "The first anti-amyloid antibody to be approved (June 2021), because it cleared plaque, without proof of benefit."

C11 | not-drugs | GAP | "Vitamin E, high dose | TEAM-AD (613 veterans): daily function declined about 19% a year more slowly..." | The reader cannot tell who was studied or that thinking did not improve, under a heading about thinking. Source: mild to moderate AD (MMSE 12 to 26), no significant difference on MMSE or ADAS-Cog. https://pmc.ncbi.nlm.nih.gov/articles/PMC4109898 | "TEAM-AD (613 veterans with mild to moderate Alzheimer disease): daily function declined about 19% a year more slowly, with no gain in thinking. But 42% did not finish and nearly all were men. NICE: do not offer"

C12 | not-drugs | STYLE | "GEM trial ... did not prevent dementia, hazard ratio 1.12. It can cause bleeding." | Reads as if GEM showed bleeding; GEM found no excess (8.9% v 9.2%). https://pmc.ncbi.nlm.nih.gov/articles/PMC2823569 ; ginkgo entry says case reports. | "Bleeding is reported (case reports), although this trial saw no excess."

C13 | chei (donepezil fold-out, from entry) | STYLE (rule) | "Overdose causes cholinergic crisis; atropine 1 to 2 mg IV is the initial treatment" | Chapter rule: emergencies carry no treatment doses; this shows one and lacks "call for senior help, follow protocol or poison centre". Fix in entry donepezil effects.serious. | "Overdose can cause cholinergic crisis: call for senior help and follow the hospital protocol or poison centre"

C14 | antibodies (lecanemab fold-out, entry) | note for entry owner | "ARIA-H (14% vs 8%)" | The 7/2026 label gives 17% v 9% in the ARIA section (5.1) and 14% v 8% in the adverse reaction table; both are in the label. Tarawneh also 17.3 v 9.0. https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/761375s001lbl.pdf | "ARIA-H (17% vs 9%)"

C15 | memantine (Namzaric fold-out, entry) | STYLE | "diarrhea 5% vs 4%", "Nausea, vomiting and diarrhea from donepezil" | US spelling in a British-spelling chapter. | "diarrhoea"

## Checked and matching the source
Clarity AD 0.45 / 27% / ARIA-E 13 v 2 / 1,795; TRAILBLAZER-ALZ 2 1,736 / 76 weeks / 0.70 / 29% / ARIA-E 24 v 2 / deaths 3 v 1; Cochrane April 2026 (9 antibodies, 17 trials, 20,342, "trivial", published 16 April 2026); Alzheimer's Society response; DOMINO-AD 1.9 / 3.0 / 1.4 / 3.5; NIHR HR 2.09 (post hoc); Cochrane donepezil and 23 mg; older review 2.37, marked out of date; Tariot figures; FDA 6 July 2023; donanemab 2 July 2024; EMA dates and ApoE4 limits, 18 months, MRI within 6 months; MHRA 2024; AUR MMSE and MRI timing; label dosing; evoke; Lancet 2024; AAN exercise; NICE NG97 lines.

## Cuts possible in sections over 350 words (no safety point lost)
- chei (about 1,230, mostly fold-outs): the "What sets each one apart" table or the 23 mg paragraph could shrink to two lines.
- memantine (730): "Step up weekly" and "Swallow whole" bullets repeat the fold-outs; keep the kidney and "contains donepezil" bullets.
- antibodies (700): "Two schedules" repeats the fold-outs.
- antibody-evidence (440): the "Do not compare" line and the take-home box.
- chei-evidence (356): "Is one better than another?". not-drugs (357): the ginseng row.
- history, boxed, combination are under 350.

## Sources
Opened (WebFetch, summaries, several stored copies): PMC10870501, PMC11084061, PMC10352931, PMC10040446, Cochrane CD016297, Alzheimer's Society blog, DOMINO-AD NEJM PDF, NIHR Evidence, NICE NG97, PMC6513124, Cochrane CD005593, PMC6425228, AAFP 2004, Aricept label 2012, Leqembi label 2026, DailyMed Kisunla, both AURs, EMA Leqembi, Kisunla and November 2024 news, FDA July 2023, Alzforum 3141081, MHRA donanemab, both Alzheimer Europe NICE items, NICE TA pages, Commons Library, Pharmaceutical Journal (2), Telegraph via AOL, a Substack timeline (used only as a lead), GEM, TEAM-AD, EurekAlert Lancet (gives only 5 of the 14 percentages), Alzheimer Europe evoke, AAN guideline.
Could not open: PubMed 36449413 (NEJM Clarity AD abstract); NICE TA consultation document.
Not opened: BMJ 2005, Gill 2009 (boxed section context lines only), galantamine DailyMed label (entry relied on), tacrine/aducanumab/physostigmine sources (entries relied on).

Sections with no problem in the written text: boxed (1 of 9). chei has only the fold-out issue (C13).
