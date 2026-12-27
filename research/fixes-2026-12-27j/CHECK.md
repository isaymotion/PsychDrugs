# Check of the 46 patches (indices 0 to 45)

## Findings

#5 sildenafil | effects.serious | ERROR | The page also covers PAH (Revatio). The Viagra label says stop; the Revatio label (2026 FDA PDF, 5.5) says only seek prompt medical attention, and its patient text says do not stop Revatio without talking to the provider. A PAH patient could be told to stop PAH therapy. | "**Sudden decrease or loss of hearing** (may come with tinnitus and dizziness): seek prompt medical attention. Erectile use: stop the PDE5 inhibitor. PAH (Revatio): get urgent advice before stopping"
#19 tadalafil | effects.serious | ERROR | Same problem. The Adcirca label (drugs.com/pro copy) has no instruction to stop; it advises prompt medical attention. | "**Sudden decrease or loss of hearing** (may come with tinnitus and dizziness): seek prompt medical attention. Erectile or BPH use: stop the PDE5 inhibitor. PAH (Adcirca, Tadliq): get urgent advice from the PAH team before stopping"
#0 sildenafil | interactions | ERROR | "Even later, only in a life-threatening emergency ... close monitoring" follows "Princeton IV:" and reads as that paper's wording. The paper (both halves of the text read) has only the 24 h / 48 h figures; no such hedge. The Viagra label does not carry it either, and says it is unknown whether a nitrate is safe even at 24 hours. | "**Contraindicated:** nitrates or nitric oxide donors in any form, regular or intermittent, including nicorandil (EAU). **US label: no safe interval established.** Princeton IV: no nitrate within 24 hours of a dose. **24 hours is not a safe mark:** any nitrate is for the emergency team only, under close monitoring. Chest pain: call emergency help and say what was taken and when."
#25 vardenafil | interactions | ERROR | Same misattribution. The vardenafil label (Zydus, 1/2026, 4.1) says no suitable interval has been determined. | "**Contraindicated:** nitrates or nitric oxide donors in any form, including nicorandil (EAU). **US label: no safe interval established.** Princeton IV: no nitrate within 24 hours of a dose. **24 hours is not a safe mark:** any nitrate is for the emergency team only, under close monitoring. Chest pain: call emergency help and say what was taken and when."
#1 sildenafil | interactions | WEAK | Viagra 5.1 says it should generally not be used where sexual activity is inadvisable; "do not use" drops the hedge. The item is the Viagra wording on a page that also covers Revatio, so it needs a scope. | "Heart (Viagra): **generally not for men in whom sexual activity is inadvisable.** No controlled data after heart attack, stroke or life-threatening arrhythmia within 6 months, or with resting BP below 90/50 or above 170/110, heart failure or unstable angina: if prescribed, use caution."
#2 sildenafil | monitoring | WEAK | The closing "(no controlled data)" reads as covering sickle cell, penile deformity and NAION; the label says it only of retinitis pigmentosa. It also drops the NAION condition "only if benefit outweighs risk" (FDA 2017 label 5.3). | "Vision, hearing and prolonged erections; **caution** with sickle cell disease, myeloma, leukaemia or penile deformity (including Peyronie disease). Past NAION: only if benefit outweighs risk; a \"crowded\" optic disc also raises the risk. Retinitis pigmentosa: no controlled data, use caution"
#4 sildenafil | dose.notes | WEAK | Unscoped on a page that also covers PAH; "needs sexual stimulation to work" is false for Revatio's effect. | "**For erections:** needs sexual stimulation to work; it does not raise sexual desire."
#18 tadalafil | dose.notes | WEAK | Unscoped on a page that also covers PAH (Adcirca, Tadliq) and BPH. | "**For erections:** needs sexual stimulation to work; it does not raise sexual desire."
#22 tadalafil | sources | WEAK | DailyMed set 6a6aa912 is a repackager label (Aphena Pharma Solutions), not Eli Lilly's own listing. The page already cites a newer Lilly label (6/2026) and another repackager copy. | {"label":"Cialis repackager label (Aphena), DailyMed (revised 4/2016)","url":"https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=6a6aa912-9a5d-4614-a2ce-53afb212aa12","date":"2026-12"}
#36 flibanserin | interactions | WEAK | No action given; Addyi Table 3 (12/2025) says to discuss use of a strong CYP2C19 inhibitor when prescribing. "FDA's examples are" reads as the whole list, and the FDA table I read was truncated. The groups, fluvoxamine/fluoxetine/fluconazole as strong, and the caveat are all fair. | "**Strong CYP2C19 inhibitors** may raise levels (hypotension, syncope, CNS depression): discuss before prescribing. The label names whole groups (proton pump inhibitors, SSRIs, benzodiazepines, antifungals), but **not every member is a strong inhibitor**. FDA's strong examples include **fluvoxamine, fluoxetine and fluconazole** (fluconazole is contraindicated: it also inhibits CYP3A4)."
#41 yohimbine | dose.notes | WEAK | Faithful to the label (RxList Yocon and Aphrodyne), but "heart and kidney patients with a history of ulcer" can be read as: heart disease without ulcer is fine. effects.serious on the same page says it may worsen angina, heart disease and high blood pressure. | "Old product labels: **contraindicated in kidney disease** or sensitivity to the drug. **Never in pregnancy.** Not for children, older people, psychiatric patients, or cardio-renal patients with past gastric or duodenal ulcer (heart disease without ulcer is not safe either). Not with antidepressants or other mood-modifying drugs. Generally not for women."
#45 phenylephrine | profile.interact | WEAK | Disagree with M to H; keep M. The US label has no contraindicated combination (hypersensitivity only). The one "do not use together" (EAU, MAOIs) is milder in AUA/SMSNA as the entry reports. The interactions are additive pressor effects during a short, monitored procedure; the H drugs in this class carry formal contraindications or boxed interaction warnings. H is arguable from the long pressor list; reviewer decides. | drop the patch (profile.interact stays "M")
#14 tadalafil, #30 avanafil | interactions | STYLE | "say when it was taken": "it" has no clear referent. | "Chest pain: call emergency help and say what was taken and when."

## Answers to the extra questions
- (a) The Princeton IV text shows no emergency or monitoring hedge (characters 0 to 200,000 of 201,042 read). On tadalafil (#14) and avanafil (#30) the hedge is backed by the Cialis and Stendra labels (read), and neither line attributes it to Princeton in a misleading way. On #0 and #25 it does: see above. No line reads as outright permission; the avanafil 12-hour label figure is kept.
- (b) Confirmed. FDA letter S-031 / Opsynvi S-002 removed the macitentan REMS, effective 2 April 2025; the FDA REMS page agrees. The Opsynvi label (4/2025) has a boxed warning for embryo-fetal toxicity (animal data) and no REMS or monthly test. #16 and #17 are correct.
- (c) Confirmed. Full approval letter NDA 210858 dated 16 December 2025; DailyMed: VYBRIQUE (sildenafil) oral film, IBSA, 25, 50, 75, 100 mg, revised 12/2025. #7 and #8 are correct.
- (d) None of the other three pages carries the outflow-obstruction caution, so the condition for a sildenafil-only patch is not met. All four labels do carry it; optional patches are given below.
- (e) No better source found. Yohimbine tablets are unapproved; the DailyMed results seen were bulk powder and a homeopathic "Yohimbinum" (not opened). The RxList copies of Yocon and Aphrodyne agree with each other and with #41.
- Phenylephrine cardiac M to H (#44): agree. The label has severe bradycardia, angina, heart failure and hypertensive crisis; EAU requires pulse and blood pressure every 15 minutes for an hour and contraindicates cerebrovascular disease and significant hypertension.

## Patches with no problem
3, 6, 7, 8, 9 (text fine but unused, below), 10, 11, 12, 13, 14 and 30 (style only), 15, 16, 17, 20, 21, 23, 24, 26, 27, 28, 29, 31, 32, 33, 34, 35, 37, 38, 39, 40, 42, 43, 44

## Unused source patches
- #9 (UK Viagra SmPC): no new page text rests on it; nicorandil is attributed to EAU. Content checked and correct (4.5, revised December 2025). Keep as a second source or drop.

## Extra patches proposed
Needed (same PAH problem in the existing vision line):
```json
[
{"id":"sildenafil","path":"effects.serious","op":"replace","old":"**Sudden vision loss** (possible NAION): stop and seek care","new":"**Sudden vision loss** (possible NAION): seek immediate medical attention. Erectile use: stop the drug. PAH (Revatio): get urgent advice before stopping","why":"Do not tell a PAH patient to stop on their own","evidence":[{"url":"https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/021845s030lbl.pdf","says":"5.4: seek immediate medical attention for sudden loss of vision; no instruction to stop. Patient text: do not stop Revatio without talking to the provider."}]},
{"id":"tadalafil","path":"effects.serious","op":"replace","old":"**Sudden vision loss** (possible NAION): stop and seek care","new":"**Sudden vision loss** (possible NAION): seek immediate medical attention. Erectile or BPH use: stop the drug. PAH (Adcirca, Tadliq): get urgent advice from the PAH team before stopping","why":"Do not tell a PAH patient to stop on their own","evidence":[{"url":"https://drugs.com/pro/adcirca.html","says":"Adcirca: seek immediate medical attention for sudden loss of vision; the warning does not say to stop."}]}
]
```
Optional (outside the approved points; outflow obstruction, all four labels read):
```json
[
{"id":"sildenafil","path":"monitoring","op":"append","old":null,"new":"**Aortic stenosis, hypertrophic obstructive cardiomyopathy** or severely impaired autonomic blood pressure control: use caution (extra sensitive to vasodilators)","why":"Label 5.1 caution","evidence":[{"url":"https://drugs.com/pro/viagra.html","says":"5.1: use caution with left ventricular outflow obstruction and severely impaired autonomic control of blood pressure."}]},
{"id":"tadalafil","path":"monitoring","op":"append","old":null,"new":"**Aortic stenosis or hypertrophic obstructive cardiomyopathy:** can be extra sensitive to vasodilators; use caution","why":"Label 5.1 caution","evidence":[{"url":"https://www.accessdata.fda.gov/drugsatfda_docs/label/2016/021368s027lbl.pdf","says":"5.1: left ventricular outflow obstruction can be sensitive to vasodilators including PDE5 inhibitors."}]},
{"id":"vardenafil","path":"monitoring","op":"append","old":null,"new":"**Aortic stenosis or hypertrophic obstructive cardiomyopathy:** can be extra sensitive to vasodilators; use caution","why":"Label 5.1 caution","evidence":[{"url":"https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=5876e062-e604-42a7-99c3-5da30b8dac06","says":"5.1: left ventricular outflow obstruction can be sensitive to vasodilators including PDE5 inhibitors."}]},
{"id":"avanafil","path":"monitoring","op":"append","old":null,"new":"**Aortic stenosis, hypertrophic obstructive cardiomyopathy** or severely impaired autonomic blood pressure control: use caution (extra sensitive to vasodilators)","why":"Label 5.1 caution","evidence":[{"url":"https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=1d04e17d-7399-430a-a8bb-fa1912b155e9","says":"5.1: outflow obstruction and severely impaired autonomic control may be especially sensitive to vasodilators."}]}
]
```
Also for the reviewer, not proposed as a patch: the Viagra label says 24-hour sildenafil levels can be 3 to 8 times higher over age 65, with hepatic or severe renal impairment, or with erythromycin or strong CYP3A4 inhibitors.

## Sources opened
- Viagra: labeling.pfizer.com id=652; FDA 2017 PDF 020895s048; drugs.com/pro/viagra (revised 12/2017)
- Revatio FDA PDF 021845s030; Adcirca on drugs.com/pro/adcirca
- Cialis: DailyMed 6a6aa912; FDA 2016 PDF 021368s027
- Vardenafil DailyMed 5876e062; avanafil DailyMed 1d04e17d
- Opsynvi FDA PDF 218490s002 and jnjlabels PI; FDA REMS removal letter; FDA ERA REMS page
- Vybrique DailyMed 9213fec1; FDA approval letter 210858
- Princeton IV (soar.suny.edu); EAU erectile dysfunction and priapism chapters; UK Viagra SmPC 7980
- MedlinePlus sildenafil and avanafil; ScienceDaily 2008; womensmentalhealth.org summary of the women's trial
- Addyi PI 12/2025; FDA CYP examples page (first part only)
- RxList Yocon and Aphrodyne; phenylephrine DailyMed e1a7ab4b (web page)

## Sources not opened
- GlobalRPh Yocon page (#42): checked against RxList Yocon instead
- J&J Medical Connect REMS page (#24): fact confirmed from the FDA letter instead
- JAMA 2008 abstract itself (figures matched in two summaries: 98 women, 73% vs 28% no improvement)
- Phenylephrine DailyMed PDF (getFile link): web page of the same set ID read
- AUA/SMSNA guideline (not reopened, as instructed); the second FDA CYP table page cited in #36
- Current (6/2026) Cialis label
