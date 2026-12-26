# Flashcard drafting brief (PsychDrugs study guides)

You write study flashcards for psychiatry residents. Each card belongs to ONE guide section and may use
ONLY facts stated in that section's text file `/tmp/secs-<lesson id>/<sec>.txt` (already your own-words study guide; do not
add outside knowledge, do not name any textbook). British-style plain wording, as in the section text.

Style examples: `/home/claude/pd-dev/tools/cards/antipsychotics.json` (185 approved cards). Read the first 40 and match them.

## Output
One JSON file: `{"cls":"<lesson id>","cards":[ ... ]}` at the path given in your task (use only that file name: no shared scratch files). Card ids: `<prefix>-c-<sec>-<n>` (n from 1; lesson id and prefix are in your task).

- Recall card: `{"id","sec","kind":"recall","q","a"}`. `a` may use **bold** for key words. Short, one idea.
- Choice card: `{"id","sec","kind":"choice","stem","options":[4],"answer":0-3,"why","whyNot":[4]}`.
  `whyNot[answer]` is `""`. Every other `whyNot` line (>= 15 characters) says what that wrong option IS true of
  (a true statement from the same section, or from another section file in that folder if needed), not just "wrong".

## How many
Up to 5 cards per section (usually 2 recall + 3 choice). FEWER, or ZERO, if the section is thin: never pad.
A card must test something a resident needs on the ward or in an exam: a mechanism, a threshold, a first step,
a distinguishing feature, a named exception. No trivia ("how many people were in the study"), no cards on
wording, no card whose answer is obvious from the stem, no two cards testing the same fact.
For sections that are mostly drug profiles, ask what sets a drug apart, not lists of every dose.
Quote a number only if the section gives it, exactly as given, with its hedge ("about").

## Rules the checker enforces (run it until it prints CHECK PASSED)
`cd /home/claude/psychdrugs && node ../pd-dev/tools/cards/build_cards.js --check <your file>`
- 4 different options; alike in length (longest <= 1.4 x shortest, or <= 10 characters longer) and in form
  (all end the same way; all start with a capital or none do).
- The correct option is the single longest option in at most 30% of your choice cards. Aim for it to be the
  shortest or middle length about as often as the longest.
- Answer positions spread evenly over 0,1,2,3.
- No "all/none of the above", "both A and B". Avoid an absolute word (always, never, only, all) or a hedge
  (usually, may, often, can) in just one option of a card.
- No em dash. No `[[`. No book or author-of-textbook names.
- Not a repeat of an existing lesson question (the checker tells you; then write a different card).
Fix warnings too where you can.

## Also
- Wrong options must be plausible to someone who has not read the section, and unambiguously wrong to someone who has.
  Exactly one option is correct.
- Do not let the correct option stand out by being more specific, more hedged, or the only one of its kind.
- Stems stand alone (no "according to the section above"); "the guide" may be used sparingly.
- Study aid, not prescribing advice: ask what the guide/labels say, not "what should you prescribe".

## Report back
List, per section: number of cards, and any section you gave fewer than 5 or zero with a one-line reason.
Also list anything in a section text that looked wrong or self-contradictory.
