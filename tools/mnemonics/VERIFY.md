# Mnemonic checker brief (PsychDrugs)

You are an independent checker. Someone else drafted mnemonics for a psychiatric drug study app. Check every
item of the files named in your task. Do NOT edit the draft files; write a report only.

How to look facts up (do not rely on memory for the verdict; memory is for raising flags only):
- `node /tmp/mn/show.js <drug id>` (whole entry), `node /tmp/mn/show.js <drug id> <field>`,
  `node /tmp/mn/show.js list <lesson>` (levels N/L/M/H, boxed yes/none), `node /tmp/mn/show.js lesson <lesson>`,
  `node /tmp/mn/show.js grep '<regex>' [lesson]`
- Library pages (for items with `lib`): `node /tmp/mn/show.js lib nt <id>`, `node /tmp/mn/show.js lib target <id>`
Lessons: antipsychotics, ssri-snri, tca-maoi, other-ad, mood-stabilizers.

For EVERY item check, in this order:
1. **Each letter line or point** against the entries in `from` (or the Library pages in `lib`). Is it stated
   there? Is any number, time, dose, age or test exactly as the entry gives it? Quote the supporting words
   briefly, or say "not found".
2. **The `fact` sentence and the `title`**: true as worded? Does a count in the title match the lines?
3. **Completeness**: for a list of "the drugs that do X", find with `list` or `grep` whether other usable drugs
   of that lesson (or, for cls null, of the five lessons) also qualify. If some are missing, the `note` must
   start with "Not the full list." and should not mislead.
4. **Honesty**: is something true only on a US label, only for one formulation, only in adults, or a
   simplification, without the `note` saying so? Could a resident be misled into an unsafe belief (for example
   thinking a check is not needed, a combination is safe, or an emergency sign can wait)?
5. **Wording**: study aid only (no instruction to a patient or prescriber such as "give", "you should");
   respectful (nothing crude, nothing that mocks patients, weight, age or any group); no em dashes; no book or
   product names; plain short sentences.
6. **The mnemonic itself**: do the letters match the phrase in order? Is the link between phrase and topic
   sensible, or is it forced or confusing (for example a letter standing for a filler word instead of the fact)?
   Would it be mistaken for something else?
7. **Originality flag**: if YOU recognise the phrase as a mnemonic printed in a book, course or commercial
   study product, say which kind (do not quote it). Otherwise say nothing.
8. **Outside-knowledge flag**: if the entry itself looks wrong or out of date to you, say so separately,
   marked "ENTRY". Do not count it against the item.

Report format: write a Markdown file at the path given in your task. One block per item:
```
### <id> <title>
verdict: OK | FIX | DROP
- [error|weak|style] what is wrong, with the entry words that show it, and the exact replacement text you propose
```
"error" = a fact is wrong, unsupported, or unsafe. "weak" = incomplete, misleading or forced. "style" = wording.
Use DROP only when the item cannot be repaired without a new mnemonic. End the file with a count line:
`items N, OK n, FIX n, DROP n, errors n`. Then reply with that count line and the three most important findings.
