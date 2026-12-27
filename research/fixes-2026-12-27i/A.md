# Writer A notes

## Move (reviewer)
doxylamine pk.notes, two items that are not pharmacokinetics:
1. "**Sleep guideline:** AASM 2017 advises against diphenhydramine for insomnia (weak recommendation); the same anticholinergic concerns reasonably extend to doxylamine, a related drug."
   Move to dose.notes. The second half is an inference by the entry writer, not part of the guideline.
2. "**Overdose:** restlessness, dry mouth, large pupils, sleepiness, confusion, fast pulse, seizures; signs may be delayed with modified-release tablets. Check CK and kidney function; supportive care, activated charcoal where appropriate, poison centre."
   Move to effects.serious, merged with the existing "**Overdose:**" item (seizures, rhabdomyolysis, death). Consider adding "call for senior help and follow the hospital protocol".

## Placement and apply
- hydroxyzine "**Contraindicated (EU, UK):**" item should go first in interactions.
- doxylamine special.renal and special.hepatic are empty strings, so the patches use op "append".

## Judgement calls for the reviewer
- benztropine: the label states 6 mg in the opening paragraph of Dosage and Administration, not inside the drug-induced EPS paragraph. Reading it as covering EPS is an inference (a reasonable one). Titration already stays within 6 mg, so it is unchanged.
- The benztropine label also lists emesis or lavage and a short-acting barbiturate; left out as dated.
- Misuse: the review does not mention early refill requests, so that wording was not used. "Withdraw gradually with senior advice" rests on some cases in the review being tapered; it gives no protocol. "Mostly in people with schizophrenia" describes the reported cases, not a measured risk.
- Biperiden 16 mg: the Desma SmPC copy is undated (revision date blank), names no country beyond the holder's German address, and is hosted by e-lactancia, not a regulator. The Drugs.com monograph (archived, US) also gives 16 mg; not added as a source.

## Not done / not verified
- No profile levels changed.
- Current US benztropine injection label was not reopened.
- MSF figures and Swedish SmPC "no maximum" were kept from the entry, not reopened.
- Doxylamine renal/hepatic: nothing opened for the OTC sleep aid alone; the text is limited to the pyridoxine combination.
- Optional, not patched (outside the task): hydroxyzine special.elderly could add "Beers Criteria 2023: avoid (strongly anticholinergic; strong, moderate-quality evidence)." Source: the Hawaii copy of Beers 2023, which lists hydroxyzine in the first-generation antihistamine row.

## Other things that look wrong
- diphenhydramine dose.notes gives rescue-drug doses (lorazepam and diazepam mg/kg) for acute dystonia; this conflicts with this round's rule on emergency doses.
- hydroxyzine dose.range: children under 6, 50 mg a day, is far above 2 mg/kg in a small child (only dose.max now says so).
- hydroxyzine dose.start: adult anxiety 50 to 100 mg four times a day is 2 to 4 times the EU/UK maximum (flagged in dose.max only).
- biperiden effects.common includes "Listed as rare in the Swedish SmPC", so "common" is the wrong heading for those.
- Meta text in entries: trihexyphenidyl brands "(Artane brand discontinued, not verified)" and forms "(strength not verified)"; hydroxyzine forms "but was not reviewed"; benztropine effects.common "(the label does not give percentages)"; biperiden monitoring "in the sources used"; diphenhydramine notes "No boxed warning or shortage verified".
