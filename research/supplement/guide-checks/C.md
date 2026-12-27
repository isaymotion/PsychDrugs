# Checker C report: supplement guide, 13 sections (27 December 2026)

## ERROR

valerian, ginkgo, huperzine, ginseng, nac (and every other drug fold-out in this chapter) | ERROR | fold-out row "Usual range" (e.g. "200 micrograms twice daily ... or 400 micrograms twice daily", "Cannabis trials: 1,200 mg twice daily") | Trial doses are shown as usual doses, against the chapter rule "studied dose". The drug page already switches the label (`/home/claude/psychdrugs/js/drugs.js` line 201); the guide renderer does not (`js/guide.js` line 30, same in `/tmp/sup/app/js/guide.js`). | In `profile()` in guide.js replace `['Usual range', ...]` with `[d.cls === 'supplement' ? 'Studied dose' : 'Usual range', V.fmt(x.range || '')]`. Then check the built page.

ginkgo-risks | ERROR | "Surgery: stop 3 to 4 days before." and table cell "Ginkgo: stop 3 to 4 days before. Ask about surgery plans with omega-3" | Sources disagree and only the shorter interval is shown. The `surgery` section and cases give the SPAQI figure of 2 weeks (source spspaqi). A reader of this section alone could stop too late. | Bullet: "Surgery: stop at least 3 to 4 days before (EU monograph); a US perioperative society (SPAQI) says 2 weeks. Tell the anaesthetist early." Cell: "Ginkgo: stop 3 to 4 days before (EU monograph) or 2 weeks (SPAQI, US). Ask about surgery plans with omega-3".

ginkgo-risks | ERROR | EMERGENCY "Vomiting or a seizure after eating ginkgo seeds: ask how many and when. Airway, breathing, glucose." | The only trigger is symptoms. Onset is 1 to 12 hours, so a child who has just eaten seeds and looks well could be watched at home ("wait and see"). The opened source (https://pmc.ncbi.nlm.nih.gov/articles/PMC7007935) says children are mostly affected, heat does not destroy the toxin, and convulsions may recur. | "Ginkgo seeds eaten in quantity, or any by a child: call the poison centre now, even if the person looks well. Vomiting or a seizure: airway, breathing, glucose; ask how many and when. Vitamin B6 is named as the main treatment. Seizures can come back, so the person needs observation. Cooking does not make the seeds safe. Major bleeding on ginkgo, above all a sudden headache or weakness, is an emergency as well: stop the product. In both: call for senior help and follow the hospital protocol or poison centre."

nac-safety | ERROR | EMERGENCY "Flushing, wheeze, swelling or low blood pressure during an acetylcysteine infusion: tell the team at once, call for senior help and follow the hospital protocol. In paracetamol overdose the next step is a talk with the poison centre, not the end of the antidote." | Nothing says to pause the infusion or check the airway, and "not the end of the antidote" can be read as "keep it running". The US label (https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=d990ef51-ced2-4359-b99b-092334d2dc9b) says the infusion may be interrupted while the reaction is treated, then carefully restarted. | "Flushing, wheeze, swelling or low blood pressure during an acetylcysteine infusion: pause the infusion, check airway, breathing and circulation, call for senior help and follow the hospital protocol. A pause is not the end of the antidote: in paracetamol overdose it is usually restarted once the reaction is treated, as the protocol or poison centre advises."
(Also use "pause the infusion and call for help" in the table row "Reaction during the infusion".)

stimulant-herbs | ERROR | "With an MAOI these are not harmless extras. Yohimbine and other stimulants can set off a hypertensive crisis; the rules are in the TCAs and MAOIs guide." | A do-not-combine rule is softened. Entry yohimbine: "risk of hypertensive crisis; do not combine". No emergency instruction either. | "Do not combine yohimbine or other stimulant products with an MAOI: they can set off a hypertensive crisis. A sudden severe headache or very high blood pressure is an emergency: call for senior help and follow the hospital protocol. The rules are in the TCAs and MAOIs guide."

## OVERSTATED

stimulant-herbs | OVERSTATED | table cell Ephedra "Palpitations, tremor, insomnia, psychiatric effects" | Harm is understated. These are the mild to moderate effects; the same rule (https://www.govinfo.gov/content/pkg/FR-2004-02-11/html/04-2912.htm) also names stroke, heart attack, seizure and death. | "Stroke, heart attack, seizure and death reported; also palpitations, tremor, insomnia, psychiatric effects"

nac-evidence | OVERSTATED | "EXAM TIP Best psychiatric evidence for NAC: hair pulling in adults, from one small trial. Children: no." | The table just above gives the taskforce's highest NAC grade to schizophrenia negative symptoms (++) and only +/- to trichotillomania. The two views must both show. "Children: no" overstates one trial with "no clear benefit" (entry). | "Sources rank it differently: the entry puts adult hair pulling first (one small trial), while the 2022 taskforce grades negative symptoms of schizophrenia highest (++). Hair pulling in children: no clear benefit in one trial."

nac-evidence | OVERSTATED | "OCD, added on | Small effect at 5 to 8 weeks, none shown at 12 weeks or more (2024, 6 trials, 195 adults)" | The 5 to 8 week result is borderline (p = 0.05) and rests on 2 trials with 68 people (https://pmc.ncbi.nlm.nih.gov/articles/PMC11456833/); the entry says "borderline". | "Borderline effect at 5 to 8 weeks (2 trials, 68 people), none shown at 12 weeks or more (2024 meta-analysis; 6 trials, 195 adults in all)"

sleep-others | OVERSTATED | "Lavender | Taskforce 2022: ++ for generalised anxiety disorder | More sleepiness with sedatives. Choose a standardised form over a tea of unknown strength" | The grade rests mainly on a specialised lavender oil in capsules (dried flower as an alternative), per the taskforce (https://minerva-access.unimelb.edu.au/server/api/core/bitstreams/c0479e32-ea2c-47ef-aba4-de970707ac9e/content). Without this a reader may think of any oil or aromatherapy. "Choose" reads as prescribing. Swallowing ordinary essential oil as poisonous is outside knowledge. | Evidence: "Taskforce 2022: ++ for generalised anxiety disorder, mainly for one kind of oral capsule of lavender oil". Harm: "More sleepiness with sedatives. The result does not carry over to teas or household essential oil, which should not be swallowed"

ginkgo-evidence | OVERSTATED | "EXAM TIP Ginkgo: prevents nothing, treats little, and bleeds a few." | Only dementia prevention was tested. "Bleeds a few" contradicts `ginkgo-risks` (case reports only; large trials showed no more major bleeding than placebo; "rare and uncertain"). | "Ginkgo: does not prevent dementia, has a disputed effect in mild dementia, and has case reports of bleeding."

ginkgo | OVERSTATED | "The trials used one standardised extract, EGb 761, which contains flavonoids, ginkgolides and bilobalide." | The entry ties the main dementia and prevention trials to EGb 761, not every ginkgo trial (schizophrenia add-on and others are not stated). Outside knowledge that some used other extracts. | "The main dementia trials used one standardised extract, EGb 761, ..."

sedation-add | OVERSTATED | "More sedation, and with alcohol more risk to the liver" | Entry kava: "Alcohol may also add to liver risk". | "More sedation; alcohol may also add to the liver risk"

## GAP

sedation-add | GAP | EMERGENCY "... give naloxone if an opioid or kratom may be involved ..." | With kratom reversal may be partial and the effect can return (entry kratom; `kratom-emergency` says both). Without this, waking up may be read as safe. | "... give naloxone if an opioid or kratom may be involved; reversal may be partial or wear off, so keep watching breathing; and follow the hospital protocol or poison centre."

ginkgo-evidence | GAP | row "Tardive dyskinesia | Three Chinese trials positive at 240 mg a day for 12 weeks; better trials needed" | A guideline rating is missing: the American Academy of Neurology (2013) rates ginkgo level B, "probably improves" tardive syndromes (https://www.qxmd.com/r/23897874). The evidence is from Chinese patients with schizophrenia (https://pmc.ncbi.nlm.nih.gov/articles/PMC3899488). Needs a new src key; the entry also lacks it. | "Trials from China at 240 mg a day for 12 weeks were positive. American Academy of Neurology 2013: probably useful (level B). Trials outside this population are lacking."  (Verify the last sentence against the guideline or drop it.)

stimulant-herbs | GAP | "Caffeine and guarana | ... | Anxiety, insomnia; raises clozapine, lowers lithium" | The dangerous lithium direction is missing (entry caffeine: cutting caffeine sharply can raise lithium, one case to the toxic range). | "Anxiety, insomnia; raises clozapine levels. Starting heavy use can lower lithium; cutting down sharply can raise it, even to toxic levels"

stimulant-herbs | GAP | "Hidden sibutramine | Slimming products | In 84.9% of the weight-loss products on the FDA list. A withdrawn drug that nobody declared" | Column "What it can do" gives no effect. Raised pulse and pressure (https://pmc.ncbi.nlm.nih.gov/articles/PMC6324457); `not-supplements` adds psychosis and serotonin toxicity with an MAOI. Also 84.9% is of adulterated products. | "Raises pulse and blood pressure; psychosis; serotonin toxicity with an MAOI. Found in 84.9% of the adulterated weight-loss products in the FDA warnings; withdrawn, and not declared"

sleep-others | GAP | "Galphimia | Taskforce 2022: + for generalised anxiety disorder | (empty)" | An empty harm cell reads as no harm. | "No adequate safety data gathered here: unknown, not safe"

sleep-others | GAP | "Liver injury, rare. Avoid in pregnancy, when breastfeeding, with thyroid disease and before surgery. May add to sedatives and interact with antiseizure drugs." | NCCIH (https://nccih.nih.gov/health/ashwagandha) also says to avoid it with autoimmune disease and hormone-sensitive prostate cancer, and lists interactions with diabetes, blood pressure, immunosuppressant and thyroid medicines. | "Liver injury, rare. Avoid in pregnancy, breastfeeding, thyroid or autoimmune disease, hormone-sensitive prostate cancer and before surgery. May interact with sedatives, antiseizure, diabetes, blood pressure, thyroid and immunosuppressant drugs"

sleep-others | GAP | "Melatonin ... US products vary widely from the label. More in the hypnotics guide" | No effect of the product itself is named. Entry melatonin: drowsiness affecting driving; avoid fluvoxamine (about 17-fold exposure). | "Drowsiness and impaired driving; avoid with fluvoxamine. US products vary widely from the label. More in the hypnotics guide"

ginseng | GAP | "What to watch" list | Pregnancy and breastfeeding (entry: not recommended; MSD the same) and raised blood pressure or palpitations (MSD, https://www.msdmanuals.com/professional/special-subjects/dietary-supplements/ginseng?ruleredirectid=746) are absent from the section. | Add: "Pregnancy, breastfeeding, under 18: not recommended." and "Heart: raised blood pressure and palpitations are reported."

nac-evidence | GAP | table "NAC by disorder" | Unipolar depression is missing; the taskforce grades NAC +/- there. Readers will ask about it. | New row: "Unipolar depression | Not enough to support it | +/-"

nac-evidence | GAP | "So the drug may have needed the therapy, or the first result was chance." | The adult trial used contingency management in both groups and was still negative (entry), which counts against the first explanation; the reader is not told here. | Add: "Adults given the same kind of programme still showed no effect."

memory-others | GAP | "Vitamins B and E, polyunsaturated fatty acids and multi-complex supplements: not recommended" | A reader could stop treatment of a proven deficiency such as B12. Outside knowledge; the opened WHO summary (spwho) makes no remark on deficiency. | Add below the table: "This is about supplements to lower risk. A proven deficiency, such as of vitamin B12, still needs treatment."

## UNSOURCED

sleep-others | UNSOURCED | "Denmark has banned it" | A regulator decision with no date (chapter rule). Only the advocacy editorial is listed. A trade news page dated May 2023 refers to the ban (https://nutraingredients.com/Article/2023/05/17/Growing-concerns-over-safety-of-ashwagandha-in-EU-member-states) but gives no ban date. | "Denmark has banned it (in force by 2023)" and add that page as a source.

## STYLE

ginkgo-evidence | STYLE | "A family that wants to try it should hear both, and the entry's rule: look again after 3 months and stop if nothing has changed." | "The entry's rule" is internal wording, and it is the EU monograph's advice. | "... should hear both, together with the EU monograph's advice: review after 3 months and stop if nothing has changed."

sleep-others | STYLE | "++", "+/-", "+" in the table | The symbols are not explained in this section. | Add under the table: "++ provisionally recommended; + weakly recommended; +/- not currently recommended."

sleep-others | STYLE | "10,930 emergency visits in children aged 5 or under" | The CDC figure is for unsupervised swallowing of melatonin (https://www.cdc.gov/mmwr/volumes/73/wr/mm7309a5.htm). | "... emergency visits after children aged 5 or under swallowed melatonin unsupervised, 2019 to 2022"

## Length and repetition (sections over 350 words; all cuts keep the safety points)
- huperzine (532): in the table drop "Do not combine", "Cautions" and "Cholinergic poisoning" (each repeats the paragraph, fold-out or EMERGENCY). Keep "slow pulse" in the EMERGENCY.
- nac (492): shorten the mechanism paragraph; the table "Dose" row repeats the fold-out note.
- nac-safety (414): the two L-methylfolate rows belong in `methylfolate`; the "NAC, before" row repeats the list above it and the paracetamol rows repeat the EMERGENCY.
- ginkgo-risks (382): table rows "Major bleeding" and "Ginkgo seeds" repeat the paragraph and EMERGENCY; omega-3 rows repeat `omega3-risks` (if kept there).
- valerian (395): mostly the fold-out; no cut needed.
- ginkgo (389): no useful cut.
- sleep-others (383): no useful cut; the additions above add a few words.
- ginseng (372): "What to watch" overlaps the fold-out; acceptable.
- Across sections: the surgery intervals appear in `ginkgo-risks`, `surgery`, `mustknow` and mnemonics. `mustknow` and the ginkgo mnemonic also give only 3 to 4 days (outside my sections; fix the same way).

## Writer's doubts checked
- CDC 2022 (260,435; 530%; 84.4%; 5 ventilated; 2 deaths under 2) and the erratum: confirmed; the erratum does not change the text's figures. The CDC page itself has an internal mismatch with its table; no change needed.
- CDC 2024 (10,930; 93.5%; gummies 47.3%, of solid forms): confirmed.
- NCCIH ashwagandha: confirmed. Danish ban: see above.
- GEM: NIH news page confirms 3,069 people, 120 mg twice daily, about 6 years, no effect (277 vs 246 cases). I did not confirm the hazard ratio 1.12 from an opened page.
- GuidAge: confirmed negative (2,854 people; probable Alzheimer disease HR 0.84, 95% CI 0.60 to 1.18).
- WHO 2019 and NICE NG97 wording: confirmed (NICE recommendation number not shown on the page opened).
- Ginkgo seeds (48-year-old, about 80 fried seeds, 1 to 12 hours, anti-B6, B6 treatment): confirmed.
- Taskforce grades for NAC: bipolar depression +/- and trichotillomania +/-, OCD +, schizophrenia ++: the section table is right. The entry's "not recommended" for bipolar depression should read "not currently recommended".
- FDA 2022 NAC guidance: confirmed. Ephedra 2004, bitter orange (5 of 23), sibutramine 84.9% (269 of 317), 12 energy drink cases: confirmed.
- Paracetamol antidote: no sentence in my sections tells a reader to withhold it; `special` also says not to withhold it in pregnancy. The only weakness is the infusion-reaction wording (ERROR above).
- Reference app: no factual conflict that needs a change. It calls ginkgo a possible remedy for SSRI sexual dysfunction; our "not supported" follows the entry.

## Sections checked, sources
Checked: valerian, sleep-others, sedation-add, ginkgo, ginkgo-evidence, ginkgo-risks, huperzine, memory-others, ginseng, stimulant-herbs, nac, nac-evidence, nac-safety (13).

Opened: cdc.gov mm7122a1, mm7127a4, mm7309a5; nccih ashwagandha, bitterorange, anxiety digest; nutraingredients 2023; nih.gov/node/8756; pubmed 22959217; WHO summary PDF; NICE NG97 recommendations; PMC7007935; taskforce (Melbourne repository copy, first 100,000 of 150,527 characters); DailyMed acetylcysteine; FDA NAC 2022; PMC4892220; PMC6324457; FR 2004-02-11 (first part); PMC7585905 (first part); MSD ginseng; PMC3044191 (first part); PMC11456833; qxmd 23897874; PMC3899488.

Not opened or incomplete: GEM JAMA article (PMC2823569 not tried, as the writer reported a stall; the scispace redirect was not followed). Not re-opened: AASM 2017, Cochrane valerian, Lancet 2024 release, the trichotillomania review, and the Cochrane omega-3 dementia review (entry-based or general knowledge).

Sections with no problem in their written text: 2 (valerian, huperzine), apart from the shared "Usual range" fold-out label and the length note.
