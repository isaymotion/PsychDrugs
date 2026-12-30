/* How to Use: this app's own guide topics and tour steps. Shared topics (menu, Aa, backup, offline, install, updates) come from js/tour.js.
   Format and writing rules: app-howto-tour skill. Test after any change: python scripts/check_howto.py <app>. */
window.HOWTO = {
  prefix: 'pd:v1:',
  shared: window.Capacitor ? ['around', 'display', 'backup', 'updates'] : ['around', 'display', 'backup', 'offline', 'install', 'updates'],   // the store build has no Offline copy panel and is already installed
  quick: ['around', 'find', 'learn', 'deck', 'compare', 'display', 'backup'],
  topics: [
    {
      id: 'find', title: 'Look up a drug', summary: 'Doses, side effects, monitoring, interactions',
      body: [
        { steps: ['Tap **Drugs** and type a generic or brand name.', 'Or choose a class or an indication, or a button such as **Low weight gain**.', 'Tap a drug to open its page. The links near the top jump to dosing, side effects, monitoring and more.'] },
        '**In the PNF** shows drugs listed in the Philippine National Formulary. **MAP-MH** shows those in the DOH Medicine Access Program for Mental Health. The forms and sources are in **Philippine Formulary**, in the menu.',
        { note: 'This is a study aid, not a prescribing tool. A banner marks entries that have not been reviewed yet. Check current labeling and your hospital’s protocols.' }
      ],
      tour: [
        { quick: true, home: true, target: ['.tabbar a[href="#/drugs"]', { sel: '#sidenav a[href="#/drugs"]', text: 'Every drug in the app is here. Click to search by generic or brand name, class or indication.' }], title: 'Look up a drug', text: 'Every drug in the app is here. Search by generic or brand name, class or indication.' },
        { at: '#/drugs', target: '#dq', title: 'Search and filter', text: 'Type a name here, or use the class, indication and side effect filters below.' },
        { quick: true, at: '#/drugs/d/aripiprazole', target: 'main h1', title: 'One page per drug', text: 'Doses, side effects, monitoring, interactions and sources are all on this page.' },
        { at: '#/drugs/d/aripiprazole', target: 'main a[href="#/drugs/deck/drug-aripiprazole"]', title: 'Drill this drug', text: 'Practice cards about this drug only. The buttons beside it compare it or add it to a monitoring sheet.' },
        { at: '#/ph', target: 'main .filter', title: 'What is available here', text: 'See which medicines are in the Philippine formulary and the DOH access program, with their forms.' }
      ]
    },
    {
      id: 'learn', title: 'Study a class in Learn', summary: 'Short lessons that test you first',
      body: [
        { steps: ['Tap **Learn** and choose a class.', 'Under **Essentials**, take the pre-test, read the must-know points, look at the grid, then take the post-test.', 'Come back after 3 days for the re-test. A score of 4 or 5 marks the class as done.'] },
        'On each question, pick an answer, say **Sure** or **Guess**, then tap **Check answer**. Missed questions and guesses come back in **Mixed 10**, on Home and at the top of Learn.',
        'Each class page also has a monitoring timeline, key interactions, short cases, a name drill and mnemonics. **Compared** has columns for kidney, liver, older adults, under 18 and pregnancy.',
        '**Exam mode** gives 20 questions in 20 minutes. Answers and reasons come at the end.',
        '**Mnemonics** has every memory hook in one place: tap **Mnemonics** at the top of Learn or in the menu. Look by class, by topic or by drug, or type in the search box. Tap a blank to check one part at a time. **Practise** tests you both ways, and the ones you miss come back in **Mixed 10**. Tap **Star** to keep one, and use **Add my own** under a class or a drug. Each one says if it was written for this app or is a classic with its source.',
        '**Flashcards** come from the study guide, section by section. Open them from the class page, or tap **Flashcards for this section** under a guide section. Some cards ask you to say the answer aloud, others give four choices with every wrong choice explained. Cards you miss come back in **Mixed 10**.',
        '**Quiz me** on a drug page starts ten questions, flashcards and mnemonics that name that drug, new ones first.',
        '**Mock exam** (Learn, **My study**) is one timed paper of 50 questions from every class. At the end you see your score by class, weakest first.',
        '**Interaction drill** and **Numbers drill** (also in **My study**) show a pair of drugs or a figure from a side-effect page. Say the answer, tap **Show answer**, then rate yourself.',
        '**My progress** (in **My study**) shows every class and side-effect page on one screen, with what is weak and what is due.',
        'Found a mistake? After you answer a question or turn a card, tap **Report a problem** and write a line. Reports stay on your device; send them from **My study**, **My reports**.',
        'The Learn page shows one list at a time. Tap **Classes**, **Guides**, **Side effects** or **My study** under the top card. Tap a class to open its page: the lesson, the study guide, **Compared**, **Exam mode** and the other tools are all there.',
        '**Study guides** are also in the menu: tap **More** on a phone, or use the menu on the left on a wide screen.',
        '**My notes** keeps your own words for a class, drug or side effect. Add a card there and it comes back in Mixed 10. Do not write patient details in notes.',
        'The side effect lessons show the numbers to know, which drugs cause the problem, who is at risk and what to monitor.',
        { note: 'The levels in a grid compare drugs of the same class only. High sedation in one class is not the same as high sedation in another.' }
      ],
      tour: [
        { quick: true, home: true, target: ['.tabbar a[href="#/learn"]', { sel: '#sidenav a[href="#/learn"]', text: 'Short lessons for each drug class and side effect. They test you first, then teach.' }], title: 'Learn a class', text: 'Short lessons for each drug class and side effect. They test you first, then teach.' },
        { at: '#/learn/class/antipsychotics', target: 'main .lrcard--start', title: 'Start with Essentials', text: 'Five steps, about 10 minutes: pre-test, must-know points, grid, post-test, and a re-test 3 days later.' },
        { at: '#/learn/class/antipsychotics/grid/weight', target: 'main .lrchips', title: 'Compare the whole class', text: 'Choose a side effect to sort the class from high to low.' },
        { at: '#/learn/class/antipsychotics/exam', target: 'main .lrcard', title: 'Try an exam', text: '20 questions in 20 minutes. Your score by topic and the reasons come at the end.' },
        { at: '#/learn/mnemonics', target: 'main .mnsearch', title: 'Find a mnemonic', text: 'Every memory hook is here. Search by drug or topic, or practise them both ways.' },
        { at: '#/learn/notes/cls:antipsychotics', target: '#lr-note', title: 'Write your own notes', text: 'Notes stay on this device and are in your backup. Leave out patient details.' },
        { at: '#/learn/effect/qt', target: 'main h1', title: 'One page per side effect', text: 'Numbers to know, which drugs, who is at risk and what to monitor, then five questions.' }
      ]
    },
    {
      id: 'library', title: 'Look up the science', summary: 'Receptors, circuits, cheat sheets, drawings',
      body: [
        { steps: ['Open **Library** from the menu or from Home.', 'Choose a part, such as **Receptors and targets** or **Symptoms and circuits**.', 'Tap a target, transmitter or drug to follow the links between them.'] },
        'In **Receptors and targets**, the side-effect mapper starts from a side effect and shows the target behind it.',
        'In **Symptoms and circuits**, start with the core circuits, then open a disorder to see each symptom, its circuit and what drugs aim for.',
        'Each line under **Worth knowing** has its own source link. Tap it to read the original.',
        '**Cheat sheets** has one sheet for each class. Tap **Print or save as PDF** to keep a copy.',
        { note: 'Pages marked Draft are waiting for review. The drawings are schematic and are not for choosing doses.' }
      ],
      tour: [
        { at: '#/library', target: 'main .lrrow', title: 'Seven parts', text: 'Transmitters, targets, cheat sheets, diagrams, circuits, NbN names and monitoring checklists.' },
        { at: '#/library/targets', target: 'main .libmap', title: 'Side-effect mapper', text: 'Start from a side effect and see which receptor or transporter explains it.' },
        { at: '#/library/diagrams/ring', target: 'main .dia__ctl', title: 'Compare two drugs', text: 'Choose a class and two drugs to see their side-effect levels next to each other.' },
        { at: '#/library/cheat/antipsychotics', target: 'main [data-lib="print"]', title: 'Print a cheat sheet', text: 'Key points or everything, on paper or as a PDF.' }
      ]
    },
    {
      id: 'deck', title: 'Memorize with the drug deck', summary: 'Spaced cards on dose, mechanism and more',
      body: [
        { steps: ['Tap **Deck**. Choose one class under **Cards from**, or keep all drugs.', 'Answer in your head, then tap **Show answer**.', 'Rate yourself **Again**, **Hard**, **Good** or **Easy**.'] },
        'Cards you find hard come back sooner. New cards come 20 at a time.'
      ],
      tour: [
        { quick: true, at: '#/drugs/deck', target: '#deck-area', title: 'Learn a few a day', text: 'Answer in your head, tap Show answer, then rate yourself. Cards you find hard come back sooner.' },
        { at: '#/drugs/deck', target: ['#deck-show', { sel: '#deck-area', text: 'The answer is already open on this card.', look: true }], title: 'Check your answer', text: 'The answer opens under the question.', act: 'Tap Show answer.', try: true },
        { at: '#/drugs/deck', target: ['#deck-area .drate', '#deck-area'], title: 'Rate how well you knew it', text: 'Again brings the card back in this session. Good and Easy save it for later.' },
        { at: '#/drugs/deck', target: '#dscope', title: 'Study one class', text: 'Choose a class here if you do not want cards from every drug.' }
      ]
    },
    {
      id: 'compare', title: 'Compare drugs', summary: 'Two to four, side by side',
      body: ['Open **Compare** from the menu or from Home and choose two to four drugs. **Compare with…** on a drug page starts with that drug already filled in.'],
      tour: [
        { quick: true, at: '#/drugs/compare', target: 'main select', title: 'Compare drugs', text: 'Choose two to four drugs and see them side by side.' }
      ]
    },
    {
      id: 'monitor', title: 'Print a monitoring sheet', summary: 'One checklist for all the drugs',
      body: [
        { steps: ['Open **Monitoring sheet** from the menu or from Home.', 'Add each drug the patient is on.', 'Print the checklist.'] },
        { note: 'Check the list against your hospital’s protocol and current labeling.' }
      ],
      tour: [
        { at: '#/drugs/monitor', target: '#dmon-add', title: 'Add the drugs', text: 'Pick each drug the patient is on, then print one checklist for all of them.' }
      ]
    }
  ]
};
