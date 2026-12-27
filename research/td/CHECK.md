# CHECK of td.json (Tardive dyskinesia)

Counts: ERROR 7, OVERSTATED 4, GAP 8, STYLE 7.

Line format: page | where | class | what is wrong | proposed replacement

## A. Entry, guide and finished-page comparisons (no web needed)

td | section monitor, "Use activation..." ("Check gum, teeth and dentures") | ERROR | Guide sideeffect/scales and the MSD procedure mean REMOVE CHEWING GUM (and ill-fitting dentures). As written it reads as examining the gums. | "Ask them to remove chewing gum; note teeth and dentures. Then tap thumb to each finger and watch face and legs."

td | section todo (whole), first two lines | GAP | No step for the non-antipsychotic cause. Guide sideeffect/td-first: "Antiemetics first: stop metoclopramide". The US metoclopramide label says stop at once if TD signs appear. The page only says to list anti-nausea drugs and then turns to the antipsychotic. | Add: "**Anti-nausea dopamine blocker** (metoclopramide, prochlorperazine): tell the prescriber and stop it (metoclopramide label: at once)."

td | section emergency, "Stridor or a throat spasm: treat as laryngeal dystonia" | ERROR | Stridor has another cause named lower on the same page: valbenazine angioedema (entry, guide vmat2-safety: can be fatal). A tired reader gives an anticholinergic and waits. eps.json itself says swelling, rash or no response means think anaphylaxis. | "**Stridor or throat spasm:** airway emergency, get help now. Likely laryngeal dystonia, but with swelling or rash, or on valbenazine, think angioedema or anaphylaxis. See the EPS and akathisia page."

td | section emergency, "Rigidity with fever or confusion..." | GAP | No first action. Labels say stop at once (valbenazine, deutetrabenazine, Xenazine NMS sections); guide motor-map: stop the dopamine blocker, call for senior help. | "**Rigidity with fever or confusion:** NMS until proven otherwise. Stop the VMAT2 inhibitor and any dopamine blocker and call for senior help now. See the NMS page."

td | section emergency, "New depression or suicidal thoughts..." | GAP | "urgent review" gives no first action; "All three" has no antecedent in the line. All three entries do have `boxed` (Huntington), so the fact is correct. | "New **depression or suicidal thoughts** on a VMAT2 inhibitor: do not leave the person alone if at risk; call a senior now about stopping or lowering it. All three VMAT2 inhibitors carry a Huntington boxed warning; deutetrabenazine and tetrabenazine are contraindicated there if suicidal or depression is undertreated."

td | section emergency, first line | OVERSTATED (reassuring) | "Seldom an emergency ... choking, aspiration ... need urgent senior review" sits against the last line ("Trouble breathing or swallowing is an emergency"). Choking must not read as review-level. | "**Choking or struggling to breathe: emergency now.** Grunting, irregular breathing, swallowing trouble or weight loss: senior review the same day, and look for chest and heart causes too."

td | section monitor (whole) | GAP | Nothing about monitoring a VMAT2 inhibitor, and nowhere does the page say these drugs can cause parkinsonism, akathisia or sleepiness (all three entries; lesson track vmat "At visits"; guide vmat2-safety; eps.json why line). | Add: "**On a VMAT2 inhibitor:** ask about mood and suicidal thoughts each visit; watch for sleepiness, falls, new stiffness or restlessness."

td | contrast, row "Withdrawal dyskinesia" | GAP | "movements that fade" promises fading and gives no rule for when they do not. | "Similar movements; **usually fade** in 4 to 8 weeks (one review: under a month). If not, think tardive"

td | section todo, "Valbenazine or deutetrabenazine..." (a) | GAP | Guide td-first: also "when a milder form troubles the person". Page gives only moderate to severe. | "(APA: moderate to severe or disabling; a milder form if it troubles the person)"
td | same line (b) | GAP | "liver" does not say deutetrabenazine is contraindicated in liver impairment (entry); valbenazine: strong CYP3A4 inducers not recommended (entry, guide) is missing, e.g. carbamazepine. | "Check first: depression, suicidal thoughts, QT, liver disease (deutetrabenazine: contraindicated), strong CYP2D6 inhibitors (valbenazine: CYP3A4 inhibitors and inducers too), MAOIs, reserpine, another VMAT2 inhibitor."

td | group "Do not help, or can make it worse", note | ERROR (entry) | trihexyphenidyl entry: "Not for tardive dyskinesia unless parkinsonism is also present". The group drops the exception. | "Anticholinergics. Do not add one for tardive dyskinesia (the trihexyphenidyl label allows it only if parkinsonism is also present). A Swedish biperiden label contraindicates it here. Tardive dystonia is a specialist exception."

td | group "Off-label, weaker evidence", note | OVERSTATED | Judgement on writer point 2: listing clonazepam and amantadine on the guide's evidence table alone is acceptable (the page agrees with the guide), but the note is not hedged enough. "Reviews disagree" hides that the 2019 review discourages routine benzodiazepines, calls ginkgo insufficient and keeps amantadine for when better options fail. "Off-label" does not fit ginkgo, a supplement. | label "Weaker evidence (not approved for it)"; note "Not equals of the approved two. A 2019 review discourages routine benzodiazepines, finds ginkgo evidence insufficient and keeps amantadine for when better drugs fail or cannot be used."

td | group "Other dopamine blockers", note | STYLE | Judgement on writer point 3: the heading after "Every ... antipsychotic" suggests prochlorperazine is not one. It is (cls antipsychotics, first generation). Keeping it here is useful for the drug chart, but say so. | "Prochlorperazine is itself a first-generation antipsychotic, used mostly for nausea; amoxapine is an antidepressant. ..."

td | section risk, "Mood disorder, brain damage, diabetes..." | GAP | The cited review also lists intellectual disability ("intellectual disability and brain damage") and alcohol. "same review" after a list is unclear. | "Mood disorder, brain damage, **intellectual disability**, diabetes (about 2 times in one review)." and "Smoking, alcohol or substance misuse, anticholinergic use."

td | section risk, last line | ERROR (meaning) | "check people on a dopamine blocker for depression or nausea too" reads as screening them for depression or nausea. | "The risk goes with the drug, not the diagnosis: also examine people who take a dopamine blocker for depression or nausea."

td | section why, "A teaching model: taking acetylcholine away..." | OVERSTATED (weakens) | It labels a clinical warning (APA: anticholinergics may worsen TD) as a mere model. Only the explanation is the model. | "Anticholinergics can make it worse. A teaching model: they take away acetylcholine, tipping the balance further towards dopamine."

td | question td-q-02, options 3 and 4 | STYLE | Option 3 ("Proof that ... can now be ruled out") and option 4 ("coming back after the drug") are not believable, so the key is given away. | option 3 "Akathisia that began with the stop"; option 4 "Parkinsonism uncovered by withdrawal" with matching whyNot ("Akathisia is an inner urge to move." / "Parkinsonism is slowness and stiffness, and usually eases when the blocker goes.")
td | question td-q-04 | STYLE | Very easy: only option 4 has any long exposure (A first week, C one dose). No change needed for accuracy. | optional: give option 2 "years of treatment" (a man of 30 on a low dose for two years) and keep the whyNot accordingly.

## B. Checks against opened sources

td | number "Does it go away?" | ERROR | Writer point 1: not fairly worded. Opened the primary study (Zutshi, Cloud, Factor 2014, https://pmc.ncbi.nlm.nih.gov/articles/PMC4219112). It is 108 people with TARDIVE SYNDROMES (mixed types 45%, also dystonia and akathisia), not tardive dyskinesia alone; drug permanently stopped; movement-disorder clinic, retrospective, no rating scale; mood disorder 38%, GI illness 38%, psychotic disorder 6.5%. 13% (14 people) reversed; abstract: 2% from withdrawal alone (the paper's text also gives 2.8%, 3 people). "it cleared" reads as TD. The 1 to 62% range is confirmed (PMC7851276) and belongs first. | "Often not. Reported remission varies widely (1 to 62%). In one movement clinic study of 108 people with tardive syndromes (dyskinesia, dystonia and others; few had psychosis) whose drug was stopped for good, 13% reversed, only 2% from stopping alone." Add the PMC4219112 source.
td | number "New cases each year", second sentence | ERROR | "StatPearls gives about 0.8 to 3% a year": the cited StatPearls page (NBK534115, asked twice) has no 0.8 and no annual figure; StatPearls TD (NBK448207) has none either. The figure is in Debrey 2021 (PMC8412148): "cumulative annual incidence of 0.8%-3.0%" for second-generation drugs, against 5.4%-7.7% for first-generation. | "A 2021 review gives 0.8 to 3% a year with second-generation and 5.4 to 7.7% with first-generation drugs." Source: Debrey 2021, PMC8412148. Also for the main session: guide antipsychotics/td states the same figure with StatPearls listed among its sources (Debrey is listed too).
td | number "New cases each year", first sentence | OVERSTATED | Carbon 2018 (PMC6127753) says these are probable, not persistent, TD by rating scales; with clinical reporting only the rates were 3.8% and 0.9%. | "Carbon 2018 meta-analysis (probable, not confirmed persistent, cases): 6.5% ... 2.6% ..."
td | number "Time on the drug" | ERROR | Gives only DSM-IV, which is superseded, as the rule. PMC7851276: DSM-IV "previously provided" these durations; DSM-5 asks for at least a few months of use (shorter in older people, PMC8412148) and movements lasting at least a few weeks. The first cited source (Caroff PDF) was opened: it has Schooler-Kane 3 months only, no DSM-IV and no older-age rule. | "DSM-5: after at least a few months on the drug, less in older people. Older DSM-IV and research rules: 3 months, 1 month in older people. One review: cases have followed very few doses, so no period is risk-free." Sources: PMC7851276, PMC8412148. (Guide scales and td sections quote DSM-IV, labelled as such; no contradiction.)
td | number "Older adults" | STYLE | Woerner figures are cumulative (abstract confirmed). | "... cumulative new cases: 25% after 1 year, 34% by 2, 53% by 3."
td | number "What treatment gained" | STYLE | Trial figures confirmed (KINECT 3 abstract; HCPLive). The valbenazine 3.2 is the higher of two doses (the lower gave 1.9), but only deutetrabenazine is marked so. Separate trials. | "valbenazine, higher dose, 3.2 against 0.1 (...); deutetrabenazine ... A partial gain; separate trials, not a comparison."
td | section todo, "Weak evidence ... Vitamin E: none that it improves movements" | STYLE | Hard to parse; Cochrane evidence on slowing worsening is low quality (confirmed on cochrane.org). | "Weak evidence: tetrabenazine (same mood risks), clonazepam, ginkgo, amantadine. Vitamin E: no evidence it improves movements; weak trials suggest it may slow worsening."
td | section emergency, last line | STYLE | Matches the writer's required sentence but the checker's house rule also names the poison centre. | "Trouble breathing or swallowing is an emergency: call for senior help and follow your hospital's protocol or poison centre."

## Writer's point 4
No problem: valbenazine, deutetrabenazine and tetrabenazine entries each have `boxed` for depression and suicidality in Huntington disease; the Ingrezza (revised 04/2026), Austedo and Xenazine labels opened agree. Contraindication wording for the last two also agrees. Only the wording finding above applies.

## Items with no problem
- Numbers: 2 of 7 (Affected at one time; AIMS how often).
- Groups: membership of every listed id is supported by entry or guide table; no obvious app drug missing (grep tardive; promethazine entry and the Phenergan label do not state TD, rightly left out). Groups with no finding: 2 of 5 (Every antipsychotic; Approved). Metoclopramide note confirmed on DailyMed.
- Contrast: 4 of 5 rows.
- Section lines: 28 of 39.
- Questions: 6 of 8 (keys correct in all 8; why-nots true; none repeats an existing lesson question; no doses; length rule met). Minor: answers run 0,1,2,3,0,1,2,3, predictable if the app does not shuffle.
- No em dashes, textbook names, "synopsis" or doses found. No contradiction found with eps.json or the lesson tracks; the guide differences are the omissions listed above.

## Sources opened (WebFetch, URLs from this session's own searches)
PMC7851276, PMC8412148, PMC7609206, PMC4219112, PMC6127753, Carbon 2017 abstract (psychiatrist.com), Woerner 1998 abstract, PMC7725154 and its T1 and T4, StatPearls NBK448207 and NBK534115, DailyMed metoclopramide, prochlorperazine (86ac7223) and Austedo, Ingrezza PI (Neurocrine), Xenazine (drugs.com), amoxapine label text (drugcentral copy, same setid), Phenergan (drugs.com), KINECT 3 abstract (ajp copy), HCPLive AIM-TD, Caroff PDF, Ricciardi PMC6591749, Cochrane CD000209, AAN review PMC3899488, INTEGRATE (UNC copy), Testini and Factor, PMC6007670 (antipsychotic dysphagia, not TD: supports only the swallowing complications), MSD AIMS, UW AIMS form, rabbit syndrome abstract (DOAJ), desvenlafaxine case report, Carlat TD article.
Only parts of long pages were read (PMC7851276 first 100,000 characters, and others likewise).

## Sources not opened
- PubMed 40179920 (INTEGRATE): browser check page; UNC copy used instead.
- PMC11355986 (rabbit syndrome full text): fetch stalled; not retried; DOAJ abstract used.
- APA psychiatryonline statements, amitriptyline, doxepin, amoxapine DailyMed, prochlorperazine injection, benztropine, trihexyphenidyl, Seroquel labels, ginkgo meta-analysis, van Harten, Shin and Chung, ARM-TD (not cited by the page): not opened; judged against entries and guide.
