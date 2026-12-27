# Guide check C (othermed): cyp2d6, dxm-products, pba, dxq, dxq-evidence, dxq-heart, dxq-interactions, dxq-agitation

Format: section id | class | exact sentence or cell | problem and evidence | replacement

## ERROR
dxq-heart | ERROR | Monitoring table: "Bruising, jaundice, fever | Check platelets and liver tests. Thrombocytopenia or immune reaction: stop and do not give again" | Softens the stop rule: reads as "test first, stop only if confirmed", and contradicts the paragraph above ("If you suspect one, stop, test, and do not restart"). Label 5.1: discontinue immediately if thrombocytopenia occurs. The row comes from the lesson track 'dxq', so fix lesson.json. https://www.otsuka-us.com/media/static/NUEDEXTA-PI.pdf | "Bruising, jaundice, fever | Stop the capsule and get senior help; check platelets and liver tests the same day. Thrombocytopenia or immune reaction: never give it again"

dxq-heart | ERROR | Flow, "The drug list": "No thioridazine or pimozide. No quinidine, quinine or mefloquine. No MAOI, 14 days either way. Then look for other QT drugs and for CYP3A4 blockers." | The contraindication is the class (any drug that prolongs QT AND is cleared by CYP2D6); thioridazine and pimozide are examples (entry dextromethorphan-quinidine, interactions; label section 4). As written, every other QT drug looks like an ECG-only matter. Linezolid and methylene blue are also not named as MAOIs here (outside knowledge; the paroxetine entry names them). | "No drug that both prolongs QT and is cleared by CYP2D6, such as thioridazine or pimozide. No quinidine, quinine or mefloquine. No MAOI, 14 days either way (linezolid and methylene blue count). Then look for other QT drugs and for moderate or strong CYP3A4 inhibitors: these need an ECG."

## OVERSTATED
pba | OVERSTATED | Pearl: "\"No, or not that sad\" points to PBA. \"Yes, all the time\" points to depression." (and table cell "Mood inside | Does not match the face") | PBA episodes can match the mood and only be out of proportion (the section's own definition; PMC6438102: episodes can be mood-congruent but disproportionate). Feeling sad during a bout does not rule PBA out, and the two co-exist. | Pearl: "Ask two questions: \"Does the crying match what you feel, in kind and in strength?\" and \"How is your mood between the bouts?\" Tears far bigger than the feeling, with sudden start and stop, point to PBA. Low mood that lasts between bouts points to depression. Both can be present." Cell: "Does not match, or is far stronger than, what is felt"

dxq-evidence | OVERSTATED | Cochrane cell: "7 small trials, 239 people. Antidepressants probably reduce tearfulness (moderate certainty)." | 7 trials/239 people were included, but only 5 (213) were analysed, and the tearfulness result rests on 3 trials, 164 people. https://www.cochrane.org/evidence/CD003690_medicines-emotionalism-after-stroke | "7 small trials, 239 people in all. Antidepressants probably reduce tearfulness (moderate certainty; 3 trials, 164 people). Whether they reduce outbursts of crying or laughing is uncertain"

## UNSOURCED
cyp2d6 | UNSOURCED | "Matter at higher doses or with sensitive partners." | Not in the FDA table (it only lists them as weak) or CPIC (says nothing on weak inhibitors). | "Usually a smaller effect; still check sensitive partners."

dxq-heart | UNSOURCED | "Tell cardiology that the capsule contains quinidine: many do not know it." | No source for "many do not know it". | "Tell the cardiology team that the capsule contains quinidine."

dxq-interactions | UNSOURCED | Table note "From the drug entries." over the row "Cough syrup with dextromethorphan | More of the same drug | Avoid" | No entry has this line (notes.md c2). | "From the drug entries; the cough-syrup row is added here: it is the same drug twice."

## GAP
dxq-heart | GAP | Emergency box: "Lay the patient flat, call the resuscitation team, ECG and continuous monitoring, potassium and magnesium at once." | No step for no pulse or shock, the most time-critical one. MSD: unsynchronised shock if haemodynamically unstable or degenerating to VF, and stop QT-prolonging drugs. Also "potassium and magnesium at once" can be read as "give both now without a level". https://www.msdmanuals.com/professional/cardiovascular-disorders/specific-cardiac-arrhythmias/torsades-de-pointes-ventricular-tachycardia | "Stop the capsule and every other QT-prolonging drug. Call the resuscitation team. No pulse: start CPR and defibrillate. Shock or collapse with a pulse: urgent unsynchronised cardioversion by the team. ECG and continuous monitoring; check potassium and magnesium at once and correct them."

dxq-heart | GAP | "The story of past reactions" box (and the flow as a whole) | Omits the contraindication of dextromethorphan hypersensitivity (entry; label section 4), so "Five checks" is not the full list. | Add: "Allergy to dextromethorphan: do not give."

dxq-interactions | GAP | "Codeine, hydrocodone | Not turned into the active form | Pain relief may fail." and the list "atomoxetine, haloperidol, brexpiprazole, deutetrabenazine and tetrabenazine" | Tramadol and tamoxifen are missing, and so are nortriptyline and amitriptyline levels. Tramadol entry: CYP2D6 inhibitors give more tramadol and less active metabolite (and stopping them can cause opioid toxicity); it is serotonergic. Fluoxetine/paroxetine entries: strong CYP2D6 inhibitors lower endoxifen. Neither is in the Nuedexta label (checked on drugs.com copy), so this rests on the entries. | Add rows: "Tramadol | More parent drug (serotonin, seizures), less pain relief; opioid effect can surge when the capsule stops | Avoid the pair if possible; ask the pain prescriber" and "Tamoxifen | Less of the active metabolite | Tell the oncologist before the first capsule". Add "nortriptyline, amitriptyline" to the list of others.

dxq-interactions | GAP | "SSRIs, tricyclics | Serotonin syndrome | Warn, watch, write down the date" | No action if it happens (an emergency in this chapter). | "Warn and watch. Signs of serotonin syndrome: stop the capsule, call for senior help, follow the hospital protocol or poison centre"

dxm-products | GAP | Table "Same drug, three medicines", row "Its own danger" | The danger all three share, MAOIs and serotonin syndrome, is nowhere in a section about not confusing them (all three entries; Nuedexta label contraindication). | Add a row or line: "All three: never with an MAOI or within 14 days of one; watch for serotonin syndrome with other serotonergic drugs."

pba | GAP | "The scale is the CNS-LS: ... with 13 as the usual cut-off." | It was validated in ALS and MS only; a resident may use it in stroke or dementia and trust the cut-off. PMC6065587; PMC3749118 (says not validated in the other conditions studied). | Add: "It was validated in ALS and multiple sclerosis, not in stroke, brain injury or dementia."

pba | GAP | "How to tell it apart" (PBA, depression, mania only) | Sudden, brief, stereotyped laughing or crying can be a seizure (gelastic or dacrystic); outside knowledge. | Add: "Bouts with loss of awareness, confusion afterwards or other movements: think of seizures and ask neurology."

## STYLE
dxq-evidence | STYLE | "It cuts the number of attacks by about half more than placebo does." | Garbled; can be read as "1.5 times". | "In the main trial, people on the capsule had about half as many attacks as people on placebo."

dxq-evidence | STYLE | "nearly three in ten were free of attacks without the drug." | Loses the time window. | "nearly three in ten on placebo had no attack in the last 14 days."

dxq-interactions | STYLE | "Give this capsule and you have changed the dose of half the psychiatric chart without touching it." | Hyperbole, "half" is not a fact. | "Give this capsule and you may change the effective dose of several drugs on the chart without touching them."

dxq-agitation | STYLE | "Approved for agitation in Alzheimer dementia (US, 2026):" | Reads as if both were approved in 2026 (brexpiprazole's approval is older: outside knowledge, 2023). | "US approvals for agitation in Alzheimer dementia, as of December 2026:"

dxq-heart, dxq, pba, dxq-evidence | STYLE | Length (over 350 words) and repetition | Possible cuts without losing a safety point: dxq-heart, the monitoring rows "Before the first dose" and "QT risk" repeat the Five checks (keep the During, Fainting, Bruising rows); dxq, the drug box repeats the opening paragraph (CYP2D6 and 20-fold, also in dxm-products and cyp2d6), so trim the paragraph; pba, the cause-model paragraph and the registry-author sentence; dxq-evidence, the 30/10 note and the two earlier trials. | (cuts as listed)

## Checked and matching
STAR figures (326; 49.0% and 46.9%; 51.4/47.3 v 29.4; CNS-LS 8.2 v 5.7; stopped 9.3 v 1.8), 30 mg quinidine in the two earlier trials; PRISM II (367, 72%, 90 days, company funded); PRISM registry (5,290; 36.7%; 9.3%); prevalence ranges; 44%; EU licence dates and reason; label contraindications, ECG at baseline and 3 to 4 hours, MAOI 14 days, desipramine, paroxetine, digoxin, memantine, dizziness 10 v 5, QTc about 7 ms (at the 30/10 dose); Beers 2023 both listings; NICE NG220 amitriptyline (GPnotebook); FDA CYP2D6 strengths and CPIC moderate x0.5; bupropion combination approvals (2022; 30 April 2026); AVP-786 (410, March 2019; 550, February 2024; stopped, announced 22 May 2024); 2015 trial (220, 10 weeks, 51 v 26, falls 8.6 v 3.9). No treatment doses in the emergency box.
Reference apps (Stahl ch07, ch12; Kaplan ch21-2): no conflicts. Kaplan also teaches the tamoxifen point.

## Sections, sources
Sections checked: all 8. Sections with no problem: 0 (cyp2d6 has one minor point only; dxq has only the length note).
Opened: Nuedexta PI (Otsuka) and drugs.com copy; Springer 2014 review; PRISM II (PMC4899919); Cochrane CD003690; PMC3737988; PMC3849173 (and Table 2); PMC3749118; PMC6438102; PMC6065587; PMC8563523; EMA Nuedexta; FDA CYP table; CPIC (PMC8249478); PMC9855940; FDA April 2026; NeurologyLive AVP-786; EurekAlert 2015; Beers 2023; GPnotebook; MSD Manual torsades. Several were extracts or stored copies; long pages (FDA CYP, Beers, PMC6065587, PMC9855940, PMC6438102) read in first part only.
Could not open: none. Not checked against a source: second AVP-786 trial year beyond "months after March 2019" (the page gives no date).
