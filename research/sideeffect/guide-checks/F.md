# Checker F, lesson sideeffect (families, grid, receptors, boxed, special, pregnancy, interactions, before, stopping, compare, cases, mustknow, mnemonics)

## Findings

stopping | ERROR | "Fever, rigidity or confusion within days of stopping a dopaminergic drug or trihexyphenidyl: treat it as neuroleptic malignant syndrome. Call for senior help and follow the hospital protocol or poison centre." | The key action is missing: restart what was stopped. "Treat as NMS" reads as "stop drugs, give dantrolene or bromocriptine". Sections da-withdrawal, nms-drugs and case 4 all say to restart the dopaminergic drug. | "Fever, rigidity or confusion within days of stopping a dopaminergic drug or trihexyphenidyl: treat it as an emergency like neuroleptic malignant syndrome. The stopped drug usually has to be restarted, by nasogastric tube or another route if needed. Do not give a dopamine blocker. Call for senior help and follow the hospital protocol or poison centre."

families | ERROR | "The **weight** drugs mostly act on the gut and the kidney, except the one that contains a stimulant." | None acts on the kidney. Metformin only leaves through it (entry metformin). Semaglutide also lowers appetite (entry semaglutide; glp1 and receptors sections). | "The **weight** drugs work in different places: orlistat stays in the gut, semaglutide slows the stomach and quietens appetite, phentermine-topiramate suppresses appetite. How metformin limits weight is not settled, but the kidney decides whether it is safe."

cases | ERROR (chapter rule) | Case 7: "**Diphenhydramine overdose: anticholinergic toxicity with sodium channel block.**" | The case never says it is an emergency. | "**Diphenhydramine overdose, an emergency: anticholinergic toxicity with sodium channel block.**"

cases | ERROR (chapter rule) | Case 1: "**Acute dystonia with oculogyric crisis.**" | Oculogyric crisis is on the chapter's emergency list, but only stridor is called an emergency here. | "**Acute dystonia with oculogyric crisis, an emergency.**"

compare | GAP | Table rows NMS, serotonin syndrome, anticholinergic delirium, acute dystonia, clozapine constipation | The page lists emergencies with drug answers and never says they are emergencies or to call for help. | Add under the table: "NMS, serotonin syndrome, anticholinergic delirium, laryngeal dystonia or oculogyric crisis, and clozapine ileus are emergencies: call for senior help and follow the hospital protocol or poison centre."

mustknow | STYLE (lesson block se-mk-01) | "**Akathisia**: cyproheptadine is {{not recommended}} by a network meta-analysis; prolonged-release biperiden (Irish label) lists it." | Garbled: "lists it" reads as if the biperiden label lists cyproheptadine. It also gives no first step for akathisia (sections akathisia-drugs, compare). | "**Akathisia**: lower or switch the causing drug first; add-ons include propranolol or low-dose mirtazapine. Cyproheptadine is {{not recommended}}. Akathisia is a listed use of prolonged-release biperiden (Irish label)."

mustknow | GAP | Callout and block, whole page | Clozapine gut hypomotility, the deadliest harm taught in this chapter (section bowel: 27.5% of 102 suspected life-threatening cases died), is absent apart from ondansetron "hide ileus". | Add a callout: "**Clozapine constipation can kill.** Ask about bowels at every visit. A swollen or painful abdomen, vomiting, or no stool and no wind is an emergency: call for senior help."

special | GAP (conflict) | Older adults rows: "Benztropine (Small doses only); Biperiden (...); Trihexyphenidyl (Start low; cognition); Hydroxyzine (Start low; confusion); Promethazine (Reduce from about age 60)" under "Lower dose, low start or cautious dosing" | Sections older, anticholinergic-how-long and antihistamine-risks say Beers 2023: avoid benztropine, trihexyphenidyl and all first-generation antihistamines. A reader of this block alone would think a low dose is the advice. The rows copy the entries, so add written text. | After the block: "These rows come from the entries and do not all include Beers 2023, which says to avoid benztropine, trihexyphenidyl and first-generation antihistamines (hydroxyzine and promethazine among them) in older adults. See Older adults and dementia."

pregnancy | GAP | Semaglutide: "May harm. **Stop 2 months before** a planned pregnancy" | Entry semaglutide also says stop when pregnancy is recognised (weight or heart use). That is the action for an unplanned pregnancy. | "May harm. For weight or heart risk: **stop once pregnancy is recognised**, and **2 months before** a planned one"

pregnancy | GAP | Table lacks dantrolene breastfeeding | Entry dantrolene: "Do not breastfeed on capsules; after IV Ryanodex, wait 3 days after the last dose." The written text covers only pregnancy. | Add row: "Dantrolene | Never withhold IV treatment of malignant hyperthermia; capsules only if clearly needed | No breastfeeding on capsules; after IV Ryanodex wait 3 days"

pregnancy | GAP | "Other dopaminergic drugs | Too few human data; harm in animals with several | Agonists may reduce milk" | Entry amantadine: passes into milk, immediate-release label advises against breastfeeding. Entry carbidopa-levodopa: levodopa passes into milk. | Breastfeeding cell: "Amantadine: label advises against. Levodopa passes into milk. Agonists may reduce milk"

pregnancy | STYLE (misreadable) | "[[biperiden]] passes into milk; [[trihexyphenidyl]] may reduce it" | "it" reads as trihexyphenidyl reducing biperiden's passage. Entry trihexyphenidyl: "may suppress lactation". | "Biperiden passes into milk and may affect the infant; trihexyphenidyl may suppress milk supply"

pregnancy | GAP | Orlistat breastfeeding: "No data; US shop label: do not use" | Entry orlistat: contraindicated in the UK label; the footnote says "US labels unless said". | "No data. UK label: contraindicated; US shop label: do not use"

pregnancy | GAP | No row for deutetrabenazine or tetrabenazine | Only valbenazine is listed, so the other two may look safer. Entries: no adequate human data; tetrabenazine, more stillbirths in rats; breastfeeding, no data. | Add row: "Deutetrabenazine, tetrabenazine | No adequate human data (tetrabenazine: stillbirths in rats) | No data"

interactions | GAP (misreadable) | Safinamide pair: "..., certain opioids, MAOIs" (lesson pair) | In a "know by heart" table the reader cannot tell which opioids. Entry safinamide: pethidine and related, methadone, tramadol, propoxyphene. | "..., dextromethorphan, pethidine and related opioids, methadone, tramadol, MAOIs including linezolid"

interactions | GAP | No pair for phentermine-topiramate with valproate | Entry phentermine-topiramate: hyperammonaemia and hypothermia with valproate, a very common psychiatric partner. | Add pair: "Phentermine-topiramate + valproate: high ammonia and low body temperature reported."

interactions | OVERSTATED | "The commonest interaction here is not in any enzyme table. ... Two prescriptions, no effect, both sets of side effects." | "Commonest" has no source; opposing drugs blunt each other rather than always giving "no effect". | "An interaction that is easy to miss is not in any enzyme table. It is **pushing and pulling the same receptor**: a dopamine agonist with an antipsychotic, or an anticholinergic with a dementia drug. Each blunts the other, and both sets of side effects remain."

before | GAP | "Kidney, liver, heart, glaucoma, prostate, bowel, pregnancy, past psychosis or gambling" | Depression and suicidality are missing, though they decide VMAT2 inhibitors (boxed, contraindication), amantadine, phentermine-topiramate and dronabinol. Breastfeeding too. | "Kidney, liver, heart, glaucoma, prostate, bowel, pregnancy or breastfeeding, depression or suicidal thoughts, past psychosis or gambling"

before | STYLE | "A shop-bought sleep aid: doubt it after 2 weeks." | Vague; entry doxylamine says see a doctor if sleeplessness lasts more than 2 weeks. | "A shop-bought sleep aid: see a doctor if sleeplessness lasts more than 2 weeks."

stopping | GAP | "**When the causing drug goes, ask about the fix.**" paragraph | A reader may stop the anticholinergic the same day the antipsychotic is changed. Parkinsonism can outlast the drug by weeks to months (section parkinsonism, source sedip; also a point in the reference app, ch21-0). | Add: "Do not stop it the same day: the old drug lingers, above all a depot. Check for stiffness, then taper."

compare | GAP | Restless legs: "[[gabapentin]] or [[pregabalin]]" | Iron, the step the page tells the reader to test for, is missing from the answer (section rls: AASM advises iron at ferritin 75 or below). | "Iron if stores are low; [[gabapentin]] or [[pregabalin]]"

compare | STYLE (misreadable) | Parkinsonism danger: "Bowel and memory; kidneys and hallucinations" | Reads as if amantadine harms the kidneys. | "Bowel and memory; amantadine builds up in kidney disease, hallucinations"

compare | STYLE | Clozapine drooling danger: "Less to the gut, not none" | Unreadable as a danger. | "Some may still reach the gut: check bowels"

cases | GAP | Case 5: "Clozapine is not restarted without the bowel plan it should have had." | Holding clozapine changes the restart dose. Entry clozapine (related.json), June 2025 label: 1 day missed, 40 to 50% of the dose; 2 days, about 25%; longer, 12.5 mg once or twice a day. A resident could restart the full dose. | Add: "If doses were missed, do not restart at the old dose: follow the clozapine re-titration rule."

cases | GAP | Case 6: "Do not stop it suddenly: plan a slow taper, warn of withdrawal (anxiety, low mood, craving), protect the money, check ferritin..." | No question about suicide after heavy gambling loss and before a withdrawal that brings low mood; section da-withdrawal says follow mood and suicide risk, with a neurologist. | "Ask about suicidal thoughts. Do not stop it suddenly: plan a slow taper with a neurologist, warn of withdrawal (anxiety, low mood, craving), ..."

cases | STYLE | Case 7 stem: "Empty packets of a sleep aid are in her bag." | The answer names diphenhydramine, but the sleep aid could be doxylamine (the Unisom SleepTabs cited in this chapter is doxylamine). | "Empty packets of a diphenhydramine sleep aid are in her bag."

## Length (sections over 350 words)
- boxed: the WATCH FOR callout repeats the block's "No shared box" paragraph almost word for word; it can be cut (STYLE).
- interactions: the "By mechanism" list could lose the CYP2D6 bullet (the table has it); keep the serotonin, load and QT bullets.
- receptors (about 385), grid (about 350): no useful cut.
- special, cases, mustknow, mnemonics: length is the automatic blocks or the eight cases; no cut that keeps every safety point.

## Checked and found consistent
Grid levels against all entry profiles; boxed count (7) and every box against entries; VMAT2 gap rules and phentermine stop rule against entries; "judge akathisia add-on within 4 weeks" (BJPsych Advances); Cochrane 2004 "insufficient data" (3 trials, 51 people); metformin stop with the antipsychotic (Carolan); anticholinergic withdrawal symptoms (Chiappini); no doses in any case or emergency callout; classic FEVER mnemonic and the classic anticholinergic sayings do exist in the app as the mnemonics lead-in says.

## Sources
Opened: cambridge.org BJPsych Advances akathisia PDF; cochrane.org CD001946; PMC12414565 (first 100,000 characters only); PMC8962297 (Chiappini, first 100,000); PMC10948402 (umbrella review, first 100,000; it mentions return of menstruation, not contraception, so the pregnancy "Think ahead" contraception advice is plain advice without its own source).
Not opened: the drug labels (entries taken as reviewed); other case sources (BMJ 1999, tardive review, hyperpyrexia review, FDA clozapine, Weill Cornell, AASM, Jang, Melbourne, APA), left to the checkers of the sections that teach those facts; the cases were checked against those sections.

## Count
Sections checked: 13. Without any problem: 4 (grid, receptors, boxed apart from the optional length cut, mnemonics).
ERROR: 4 (two are chapter-rule emergency wording). OVERSTATED: 1. UNSOURCED: 0. GAP: 15. STYLE: 6.
