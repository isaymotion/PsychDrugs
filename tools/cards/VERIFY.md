# Flashcard verification brief
You are an independent checker. The cards in the file named in your task were drafted by someone else for psychiatry
residents. Nobody will review them after you, so be strict. Each card has `sec`; the ONLY permitted source of facts is
`/tmp/secs-<lesson id>/<sec>.txt` (a wrong-option `whyNot` line may draw on another file in that folder).

For EVERY card check:
1. The answer (`a`, or `options[answer]` plus `why`) is stated in the section text, with the same numbers and hedges.
2. Choice cards: exactly one option is correct per the section text; no other option is also defensible, from the text
   or from general clinical knowledge.
3. Every `whyNot` line is a true statement supported by the section files (grep that folder to confirm).
4. The stem does not give the answer away; the card is not trivia; it does not duplicate another card in the file.
5. Clinically safe: nothing that a resident could misread as a wrong action.
Also flag any card where the fact is in the section but conflicts with what you know clinically (say so explicitly as
"outside knowledge").

Do not edit any file. Report ONLY problems, one per line: `<card id> | severity (ERROR / WEAK) | what is wrong | suggested fix (exact new wording)`.
End with the count of cards checked and the count with no problem.
