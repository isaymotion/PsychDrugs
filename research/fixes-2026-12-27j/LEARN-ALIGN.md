# Learn alignment with the sexual drug-page corrections (/tmp/fix37/FINAL.json)

## Changes

### tools/learn/pass3_sexual.js

1. line 30, item `const boxed`
   - old: carries a boxed warning for **fetal harm** and is contraindicated in pregnancy. **No box does not mean no serious risk**: PDE-5 inhibitors are contraindicated with nitrates, phenylephrine injection can cause hypertensive crisis, bremelanotide raises blood pressure, and yohimbine can provoke panic.',
 exceptions:[{drugs:FLI,text:'**Low blood pressure and fainting.** **Alcohol:** wait at least 2 hours after 1 to 2 standard drinks before the bedtime dose, skip the dose after 3 or more, and take no alcohol after the dose until the next day. **Contraindicated with moderate or strong CYP3A4 inhibitors** and **in hepatic impairment**. FDA ended the REMS in January 2025; **the boxed warning and Medication Guide remain**. Fainting: call for senior help and follow the hospital protocol.'}],
 none:ALL.filter(i=>!BOX.includes(i)),sources:src(BOX).concat([sx(
   - new: carries a boxed warning for **embryo-fetal toxicity** (animal data) and is contraindicated in pregnancy; tadalafil\'s page lists it for Opsynvi only. **No box does not mean no serious risk**: PDE-5 inhibitors are contraindicated with nitrates, phenylephrine injection can cause hypertensive crisis, bremelanotide raises blood pressure, and yohimbine can provoke panic.',
 exceptions:[{drugs:FLI,text:'**Low blood pressure and fainting.** **Alcohol:** wait at least 2 hours after 1 to 2 standard drinks before the bedtime dose, skip the dose after 3 or more, and take no alcohol after the dose until the next day. **Contraindicated with moderate or strong CYP3A4 inhibitors** and **in hepatic impairment**. FDA ended the REMS in January 2025; **the boxed warning and Medication Guide remain**. Fainting: call for senior help and follow the hospital protocol.'},
  {drugs:['tadalafil'],text:'**Applies to the Opsynvi combination (macitentan with tadalafil) only**, not to tadalafil on its own: **embryo-fetal toxicity** (animal data). **Contraindicated in pregnancy.** If pregnancy is possible: exclude it before starting; effective contraception before, during and for 1 month after. Pregnancy suspected: contact the doctor at once; stop as soon as it is confirmed.'}],
 none:ALL.filter(i=>!BOX.includes(i)&&i!=='tadalafil'),sources:src(BOX).concat([sx(

2. line 36, item `must-know sx-mk-1`
   - old: {{smooth muscle}} relaxation. All four are labelled for {{er
   - new: {{smooth muscle}} relaxation. For erections the drug needs {{sexual stimulation}} to work; it does not raise sexual desire. All four are labelled for {{er

3. line 37, item `must-know sx-mk-2`
   - old: contraindicated with {{nitrates}} and with {{riociguat}}. Ask before every prescription, including recreational {{nitrites}}. Life-threatening emergency needing a nitrate: wait at least {{12 hours}} after avanafil and {{48 hours}} after tadalafil, and monitor closely. Sildenafil and vardenafil: {{no safe interval}} is established. The sildenafil and vardenafil pages add nitric oxide donors in any form; guidelines name further medicines. The hour figures are US label figures; guidelines give others (see the study guide). No interval makes a nitrate safe: it is then given only under close medical supervision. Chest pain after one of these drugs is an emergency: say which drug and when, call
   - new: contraindicated with {{nitrates}}, with {{nicorandil}} (EAU) and with {{riociguat}}; the sildenafil and vardenafil pages add nitric oxide donors in any form. Ask before every prescription, including recreational {{nitrites}}. Princeton IV: no nitrate within {{24 hours}} of sildenafil, vardenafil or avanafil, or within {{48 hours}} of tadalafil. US labels: {{no safe interval}} established for sildenafil and vardenafil; at least 48 hours for tadalafil and 12 hours for avanafil. **24 hours is not a safe mark:** any nitrate is for the emergency team only, under close monitoring. Chest pain after one of these drugs is an emergency: call emergency help, say which drug and when, call

4. line 41, item `must-know sx-mk-6`
   - old: {{vision}} (possible {{NAION}}): stop and get same-day emergency care. Sudden {{hearing}} loss: stop the drug and get same-day emergency care. For either, call for senior help and follow the hospital protocol. For a lasting erection, call urology too. The avanafil, tadalafil and vardenafil pages list caution with {{sickle cell}} disease, myeloma, leukaemia, penile deformity or past NAION; treat sildenafil the same way: its page does not list them yet.',PDE),
   - new: {{vision}} (possible {{NAION}}): seek immediate medical attention. Sudden decrease or loss of {{hearing}}: seek prompt medical attention. Erectile or BPH use: stop the drug. Sildenafil or tadalafil for {{pulmonary}} arterial hypertension: get urgent advice before stopping. Call for senior help and follow the hospital protocol; for a lasting erection, call urology too. All four pages list caution with {{sickle cell}} disease, myeloma, leukaemia, penile deformity or past NAION; the sildenafil page also adds a bleeding disorder or active peptic ulcer (safety unknown).',PDE),

5. line 52, item `sx-q-04`
   - old: hour.'],['12 hours','That is the wait before a nitrate after avanafil.'],['36 hours','Beyond this,
   - new: hour.'],['12 hours','That is the US label nitrate figure for avanafil, not an erection limit.'],['36 hours','Beyond this,

6. line 56, item `sx-q-07`
   - old: hours',[['At least 12 hours','That is the avanafil figure.'],['At least 4 hours','4 hours is the priapism threshold.'],['None is established','That is the wording for sildenafil and vardenafil.']],'A US label figure; guidelines give others (see the study guide). No interval makes a nitrate safe: it is given only under close medical supervision. Call for senior help and fol
   - new: hours',[['At least 12 hours','That is the US label figure for avanafil; Princeton IV gives 24 hours for it.'],['At least 4 hours','4 hours is the priapism threshold.'],['None is established','That is the US label wording for sildenafil and vardenafil.']],'The US label and Princeton IV both give at least 48 hours. Even then a nitrate is only for a life-threatening emergency, by the emergency team with close monitoring. Call for senior help and fol

7. line 60, item `sx-q-11`
   - old: Q('sx-q-11','post','Vision','A man on sildenafil suddenly loses vision. What does the entry say to do?','Stop and seek care',[['Halve the next dose','A lower dose is not the advice for this.'],['Wait for four hours','4 hours applies to a lasting erection.'],['Stop only if painful','The entry says to stop and seek care; it sets no condition about pain.']],'This may be NAION: emergency care the same day. Call for senior help and fol
   - new: Q('sx-q-11','post','Vision','A man taking sildenafil for erections suddenly loses vision. What does the entry say to do?','Stop and seek care',[['Halve the next dose','A lower dose is not the advice for this.'],['Wait for four hours','4 hours applies to a lasting erection.'],['Stop only if painful','For erectile use the entry says to stop the drug and seek immediate attention, painful or not.']],'This may be NAION: seek immediate medical attention. With sildenafil for pulmonary arterial hypertension, get urgent advice before stopping. Call for senior help and fol

8. line 86, item `{'pdebefore`
   - old: including recreational nitrites, and **riociguat** (contraindic
   - new: including recreational nitrites, **nicorandil** (EAU) and **riociguat** (contraindic

9. line 90, item `{'pdebefore`
   - old: {when:'Eyes, penis, blood',what:'The avanafil, tadalafil and vardenafil pages list caution with past **NAION**, penile deformity, sickle cell disease, myeloma and leukaemia, and do not recommend use in **retinitis pigmentosa**. Treat **sildenafil** the same way: its page does not list these yet'},
   - new: {when:'Eyes, penis, blood',what:'All four: caution with penile deformity, sickle cell disease, myeloma and leukaemia. Past **NAION**: caution (sildenafil: only if benefit outweighs risk). **Retinitis pigmentosa**: avanafil, tadalafil and vardenafil not recommended; sildenafil has no controlled data, use caution'},
   {when:'Sildenafil',what:'**Bleeding disorder or active peptic ulcer**: safety unknown; weigh the risk and ask about bleeding'},

10. line 95, item `{'pdeon`
   - old: {when:'Sudden loss of vision',what:'**Stop and get same-day emergency care** (possible NAION); call for senior help and follow
   - new: {when:'Sudden loss of vision',what:'**Seek immediate medical attention** (possible NAION). Erectile or BPH use: stop the drug. Sildenafil or tadalafil for pulmonary arterial hypertension: get urgent advice before stopping. Call for senior help and follow

11. line 96, item `{'pdeon`
   - old: {when:'Sudden loss of hearing',what:'**Stop the drug and get same-day emergency care** (eye or ear specialist); call for senior help and follow
   - new: {when:'Sudden decrease or loss of hearing',what:'**Seek prompt medical attention** (may come with tinnitus and dizziness). Erectile or BPH use: stop the drug. Sildenafil or tadalafil for pulmonary arterial hypertension: get urgent advice before stopping. Call for senior help and follow

12. line 97, item `{'pdeon`
   - old: {when:'Chest pain',what:'**Emergency**: say which drug and when it was
   - new: {when:'Chest pain',what:'**Emergency**: call emergency help and say which drug and when it was

13. line 136, item `const interactions`
   - old: form',text:'**Contraindicated**. Nitrate wait in a life-threatening emergency: avanafil at least **12 hours**, tadalafil at least **48 hours**; sildenafil and vardenafil: **no safe interval established**. These are US label figures; guidelines give other figures and name further medicines: see the study guide. No interval makes a nitrate safe: it is then given only under close medical supervision.',dir:'no',from:PDE},
   - new: form',text:'**Contraindicated**, nicorandil included (EAU). Princeton IV: no nitrate within **24 hours** of sildenafil, vardenafil or avanafil, or within **48 hours** of tadalafil. US labels: **no safe interval established** for sildenafil and vardenafil; at least 48 hours for tadalafil, 12 for avanafil. **24 hours is not a safe mark:** any nitrate is for the emergency team only, under close monitoring.',dir:'no',from:PDE},

14. line 188, item `{'pregnancy`
   - old: is contraindicated (fetal harm)',phenylephrine:'IV, caesarea
   - new: is contraindicated (fetal harm in animal data)',phenylephrine:'IV, caesarea

15. line 210, item `sx-mn-1`
   - old: retinitis pigmentosa; ask with all four, though the sildenafil page does not list them yet'],['P','Pills and sprays: nitrates (and recreational nitrites), riociguat, alpha-blockers, CYP3A4 inhibitors']],note:'Not the full list. Kidney and liver function also matter. The avanafil, tadalafil and vardenafil pages also list penile deformity and blood disorders; treat sildenafil the same way: its page does not list them yet.',from:PDE},
   - new: retinitis pigmentosa; ask with all four'],['P','Pills and sprays: nitrates (and recreational nitrites), nicorandil, riociguat, alpha-blockers, CYP3A4 inhibitors']],note:'Not the full list. Kidney and liver function also matter. All four pages also list penile deformity and blood disorders.',from:PDE},

16. line 211, item `sx-mn-2`
   - old: Clock',letters:[['S','Sight suddenly lost: stop, emergency care the same day'],['H','Hearing suddenly lost: stop, medical care the same day'],['C','Clock past 4 hours of erection: urgent care, call urology']],note:'Not the full list. Chest pain or fainting is al
   - new: Clock',letters:[['S','Sight suddenly lost: immediate medical attention; erectile use: stop the drug'],['H','Hearing suddenly lost: prompt medical attention; erectile use: stop the drug'],['C','Clock past 4 hours of erection: urgent care, call urology']],note:'Not the full list. Pulmonary hypertension use of sildenafil or tadalafil: get urgent advice before stopping. Chest pain or fainting is al

17. line 212, item `sx-mn-3`
   - old: sildenafil), at least 12 hours'],['L','Long wait: tadalafil,
   - new: sildenafil), at least 12 hours by the US label; Princeton IV says 24'],['L','Long wait: tadalafil,

18. line 227, item `const lesson`
   - old: nitrates, check the heart, and stop and get same-day care for sudden loss of sight or hearing. **Desire drugs** are differe
   - new: nitrates, check the heart, and get urgent medical care for sudden loss of sight or hearing (erectile use: stop the drug). **Desire drugs** are differe

19. line 249, item `const sp`
   - old: same('boxed',ALL.filter(i=>(BY[i].boxed||[]).length),BOX);
   - new: same('boxed',ALL.filter(i=>(BY[i].boxed||[]).length),BOX.concat('tadalafil'));
if(BY.tadalafil.boxed.length!==1||!/^Opsynvi \(macitentan \+ tadalafil\) only:/.test(BY.tadalafil.boxed[0]))err.push('tadalafil box is not Opsynvi only');

20. line 252, item `const sp`
   - old: if(ALL.length!==8||boxed.none.length!==7)err.push('group counts');
   - new: if(ALL.length!==8||boxed.none.length!==6)err.push('group counts');

21. line 253, item `const sp`
   - old: drinks/,/skip the dose after 3 or more/,/No alcohol after the dose/,/moderate or strong CYP3A4/,/
   - new: drinks/,/skip the dose after 3 or more/,/no alcohol after the dose/i,/moderate or strong CYP3A4/,/

22. line 259, item `const sp`
   - old: all(['avanafil'],'interactions',/at least 12 hours/,'avanafil wait');all(['tadalafil'],'interacti
   - new: all(['avanafil'],'interactions',/No nitrate within 24 hours.*US label says at least 12/,'avanafil wait');
all(NOSAFE,'interactions',/no nitrate within 24 hours of a dose.*24 hours is not a safe mark/,'24 hour wording');
all(PDE,'interactions',/nicorandil/,'nicorandil');
PDE.forEach(i=>{if(!/sexual stimulation.*does not raise sexual desire/i.test(BY[i].dose.notes.join(' ').replace(/\*/g,'')))err.push('stimulation '+i);});
PAH.forEach(i=>{if(BY[i].effects.serious.filter(t=>/PAH \(.*urgent advice.*before stopping/.test(t)).length!==2)err.push('PAH stop advice '+i);});
all(['sildenafil'],'monitoring',/Bleeding disorder or active peptic ulcer/,'bleeding');
same('cardiac high',ALL.filter(i=>BY[i].profile.cardiac==='H'),['phenylephrine','vardenafil','yohimbine']);all(['tadalafil'],'interacti

23. line 265, item `const sp`
   - old: loss/)),PDE);same('hearing',ALL.filter(i=>eff(i,/Sudden hearing loss/)),PDE);
same('sickle',ALL.filter(i=>has(i,'monitoring',/sickle cell/)),['avanafil','tadalafil','vardenafil']);
same('retinitis',ALL.filter(i=>has(i,'monitoring',/retinitis pigmentosa/)),['avan
   - new: loss/)),PDE);same('hearing',ALL.filter(i=>eff(i,/Sudden decrease or loss of hearing/)),PDE);
same('sickle',ALL.filter(i=>has(i,'monitoring',/sickle cell/)),PDE);
same('retinitis',ALL.filter(i=>has(i,'monitoring',/retinitis pigmentosa/i)),PDE);
same('retinitis not recommended',ALL.filter(i=>has(i,'monitoring',/Not recommended in retinitis pigmentosa/)),['avan

24. line 286, item `const sp`
   - old: deformity/)&&has(i,'monitoring',/NAION/)),['avanafil','tadalafil','vardenafil']);
   - new: deformity/)&&has(i,'monitoring',/NAION/)),PDE);

### tools/guide/sexual.js

1. line 150, item `section heart`
   - old: disease, myeloma and leukaemia, although the table below names only three drugs. In retinitis pigmentosa avan
   - new: disease, myeloma and leukaemia. In retinitis pigmentosa avan

2. line 167, item `section pde5-risks`
   - old: to stopping: a person who loses hearing on [[sildenafil]] for **pulmonary hypertension** (Revatio) seeks care at once but does not stop the drug on their own.`),
   - new: to stopping: a person who loses sight or hearing on [[sildenafil]] (Revatio) or [[tadalafil]] (Adcirca, Tadliq) for **pulmonary hypertension** seeks care at once but gets urgent advice before stopping the drug.`),

3. line 366, item `section grid`
   - old: [[yohimbine]] for pressure and rhythm. The others are moderate, **w
   - new: [[yohimbine]] for pressure and rhythm, [[phenylephrine]] for pressure. The others are moderate, **w

### tools/cards/sexual.json

1. line 508, item `sx-c-pde5-3`
   - old: (possible NAION) **or hearing** (stop the drug, same-day emergency care by an eye or ear specialist); **low blood pressure** or f
   - new: (possible NAION) **or hearing** (same-day emergency care by an eye or ear specialist; stop the drug, but in pulmonary hypertension use get urgent advice before stopping); **low blood pressure** or f

2. line 852, item `sx-c-pde5-risks-1`
   - old: and follow the hospital protocol."
   - new: and follow the hospital protocol. If the drug is for **pulmonary hypertension**, get urgent advice before stopping it."

### tools/mnemonics/sexual.json

1. line 71, item `mnsx-3`
   - old: only: not before 12 hours (avanafil) or 48 (tadalafil), then only
   - new: only: not before 12 hours (avanafil; Princeton IV: 24) or 48 (tadalafil), then only

### tools/mnemonics/extra.json

1. line 268, item `sx-mn-3`
   - old: least 12 hours after avanafil and 48 after tadalafil, with n
   - new: least 12 hours after avanafil (Princeton IV: 24) and 48 after tadalafil, with n

Counted as changed lines or blocks. In pass3_sexual.js, items 19 to 24 are the builder's own checks, not lesson text. All ids and counts unchanged (10 must-know, 5 pre, 10 post, 8 retest, 36 questions); status and date kept (reviewed 2026-12-27).

## Looked at and left unchanged

- pass3_sexual.js must-know 5 (heart check): its general wording still holds for the new sildenafil and tadalafil heart lines.
- pass3_sexual.js must-know 8: "see the study guide" for what to try first is a pointer, not a workaround; the sildenafil women's trial line still agrees.
- pass3_sexual.js must-know 7, 9, 10 and the flibanserin track, questions and interaction pairs: already name the harm; no CYP2C19 wording in the lesson.
- pass3_sexual.js remaining questions, mnemonics sx-mn-4 to 6, receptor rows: nothing in them was changed by the patches.
- pass3_sexual.js yohimbine special cells and monitoring track: not contradicted by the new dose note ("may be unsafe" sits under "Avoid or stop"; the note's "never in pregnancy" is stronger and is not repeated in the cell).
- pass3_sexual.js profile cases and grid: phenylephrine H leaves only H and M for cardiac, so no new two-level case; the one case is on monitoring burden. No "highest cardiovascular risk" claim in the lesson.
- guide/sexual.js line 148 (label heart limits): still agrees; it does not mention tadalafil's new "uncontrolled high blood pressure" wording, which is an omission only.
- guide/sexual.js nitrate table, emergency box, lines 399, 428, 436, 441: label and Princeton IV figures already stand together and no figure is called safe.
- guide/sexual.js stimulation, desire, nicorandil, Opsynvi and flibanserin passages: agree with the entries. No other sentence says a page lacks something.
- guide/sexual.src.json: source records only.
- cards/sexual.json nitrate, NAION, heart, stimulation, boxed, flibanserin and yohimbine cards: agree. sx-c-pde5-risks-2 already gives the pulmonary hypertension exception for sildenafil.
- mnemonics/sexual.json mnsx-1, 2, 4 to 9: agree (mnsx-2 does not name nicorandil: omission only).
- mnemonics/extra.json sx-mn-1, 2, 4, 6: agree.
- learn builders pass2_antipsychotics, pass3_hypnotics, sideeffect, ssri_snri, tca_maoi; guides cognitive, hypnotics, other-ad, sideeffect, ssri-snri, stimulants, tca-maoi; cards cognitive, hypnotics, sideeffect, ssri-snri, substance, tca-maoi: their mentions (never with nitrates, lowest dose with prazosin, phenylephrine as a pressor, unrelated hearing loss) are not affected. No hits in learn/effects/*.json.
- library/build_library.js and library/expand/*.json: outside the named list; a skim of their PDE5 and nitrate hits showed nothing contradictory.

## Checks

- learn/pass3_sexual.js --force --keep: `ok 8 drugs, 36 questions`
- guide/build_guides.js --check sexual: `OK sexual 43 sections`
- cards/build_cards.js --check sexual.json: `CHECK PASSED`
- mnemonics/build_mnemonics.js --check sexual.json: `OK: 9 items`
- extra.json is an object, so `--check` cannot read it; checked by a full mnemonics build in /tmp/fx/app: `data/mnemonics.js: 126 items ... 70 lesson mnemonics tagged`

data/learn.js and data/mnemonics.js were rebuilt only in /tmp/fx/app; the other app copies still need rebuilding from these tool files.
