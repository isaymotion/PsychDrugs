# Expansion plan: every PsychStudy drug goes in the app
Isay's decision, 2026-12-23: all drugs should be in the app; next 50 in batches of 10, the rest in future updates, also in batches.

## Next 50 (batches 10-14)
- **Batch 10**: perphenazine, trifluoperazine, thioridazine, pimozide, loxapine, iloperidone, lumateperone, pimavanserin, xanomeline-trospium, olanzapine-samidorphan
- **Batch 11**: prochlorperazine, desipramine, doxepin, phenelzine, tranylcypromine, selegiline-td, moclobemide, vilazodone, levomilnacipran, ketamine
- **Batch 12**: dextromethorphan-bupropion, zuranolone, oxazepam, temazepam, triazolam, phenobarbital, flumazenil, eszopiclone, suvorexant, lemborexant
- **Batch 13**: ramelteon, prazosin, lisdexamfetamine, amphetamine, guanfacine-er, clonidine-er, viloxazine, buprenorphine-naloxone, naltrexone-er, naloxone
- **Batch 14**: clonidine, valbenazine, deutetrabenazine, amantadine, bromocriptine, metformin, gabapentin, pregabalin, lecanemab, donanemab

valbenazine and deutetrabenazine have no seed: a class/group must be chosen (sideeffect).

## After that: 83 seeds already in data/drugs.js (38 left after batch 18)
- **Batch 15 (reviewed 0.3.1)**: phenytoin, levetiracetam, tramadol, carbidopa-levodopa, promethazine, metoprolol, liothyronine, sildenafil, armodafinil, semaglutide
- **Batch 17 (reviewed 0.4.1)**: tadalafil, vardenafil, avanafil, pramipexole, ropinirole, cyproheptadine, orlistat, zonisamide, amlodipine, solriamfetol
- **Batch 18 (drafted 0.5.0, awaits review)**: amoxapine, maprotiline, protriptyline, trimipramine, nefazodone, isocarboxazid, gepirone, milnacipran, pitolisant, tasimelteon
- **Historical (drafted 0.5.0, awaits review)**: mesoridazine, chlorprothixene, tacrine, chloral-hydrate, brexanolone
- **Batch 16 (reviewed 0.3.3)**: dexmethylphenidate, dextroamphetamine, daridorexant, zaleplon, buprenorphine-er, nalmefene, lofexidine, guanfacine, verapamil, atenolol

Full list by class (batch 15 to 17 drugs still shown):
- supplement (12): 5-Hydroxytryptophan, Ginkgo biloba, Ginseng, Huperzine A, Kava kava, Kratom, L-methylfolate, N-acetylcysteine, Omega-3 fatty acids, S-adenosyl-L-methionine, St. John's wort, Valerian
- mood-stabilizers (8): Amlodipine, Isradipine, Levetiracetam, Nimodipine, Phenytoin, Tiagabine, Verapamil, Zonisamide
- anxiolytics (13): Amobarbital, Atenolol, Chloral hydrate, Clorazepate, Estazolam, Flurazepam, Meprobamate, Methohexital, Metoprolol, Nadolol, Pentobarbital, Pindolol, Quazepam
- antidepressants (10): Amoxapine, Brexanolone, Gepirone ER, Isocarboxazid, Liothyronine (T3), Maprotiline, Milnacipran, Nefazodone, Protriptyline, Trimipramine
- stimulants (8): Armodafinil, Dexmethylphenidate, Dextroamphetamine, Methamphetamine, Phentermine, Pitolisant, Serdexmethylphenidate–dexmethylphenidate, Solriamfetol
- sexual (8): Avanafil, Bremelanotide, Flibanserin, Phenylephrine (priapism), Sildenafil, Tadalafil, Vardenafil, Yohimbine
- sideeffect (9): Carbidopa–levodopa, Cyproheptadine, Orlistat, Phentermine–topiramate ER, Physostigmine, Pramipexole, Promethazine, Ropinirole, Semaglutide
- antipsychotics (4): Chlorprothixene, Mesoridazine, Molindone, Thiothixene
- hypnotics (4): Daridorexant, Sodium oxybate (GHB), Tasimelteon, Zaleplon
- substance (5): Extended-release buprenorphine injection, Guanfacine, Lofexidine, Nalmefene, Tramadol
- cognitive (2): Memantine ER–donepezil, Tacrine

## Then: 53 entries only in PsychStudy (no seed, no dosing there)
Aducanumab, Alcohol (ethanol), Allopregnanolone, Blonanserin, Caffeine, Cannabidiol (CBD), Cannabis, Centanafadine, Cocaine, Cyamemazine, Cyclobenzaprine, Dantrolene, Dextromethadone, Dextromethorphan, Dothiepin, Doxylamine, Dronabinol, Eslicarbazepine, Fentanyl, Iproniazid, Lidocaine, Lofepramine, LSD (lysergic acid diethylamide), Mazindol, MDMA, MDPV (“bath salts”), Mescaline, Mianserin, Morphine, Nabilone, Nabiximols, Nicotine, Ondansetron, Oveporexton, Perospirone, Phencyclidine (PCP), Pipothiazine, Psilocybin, Quinidine, Rasagiline, Reboxetine, Reserpine, Riluzole, Roluperidone, Safinamide, Sertindole, Sulpiride, Tetrabenazine, Thyroid hormones, Tianeptine, Ulotaront (SEP-363856), Zopiclone, Zotepine

Drugs of abuse and withdrawn or investigational agents have no label dosing: they need a different entry shape (effects, intoxication, withdrawal, status) before batching. Ask Isay to approve that layout first.
