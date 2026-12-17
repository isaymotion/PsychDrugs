/* What's new. Newest entry FIRST. version = semver string (also the key for the unseen badge),
   date = ISO YYYY-MM-DD. Item type: feature | update | correction | content.
   Optional per item: href (an in-app '#/...' link) shown as "Open". Add an entry for every release,
   then bump APP_META.version, VERSION in sw.js, and "Latest version" in the footer / README. */
window.APP_CHANGELOG = [
  {
    version: '0.1.1',
    date: '2026-12-17',
    title: 'New app icon',
    items: [
      { type: 'update', text: 'New pixel-art icon: the PSYCH bottle, for the home screen, the app stores and the splash screen.' }
    ]
  },
  {
    version: '0.1.0',
    date: '2026-12-17',
    title: 'First build: drug pages, deck, compare and monitoring sheet',
    items: [
      { type: 'feature', text: 'One page per drug: dosing, special populations, side effects with level bars, monitoring, interactions, kinetics, recent changes and sources.', href: '#/drugs' },
      { type: 'feature', text: 'Filter by class, indication and side-effect profile (low weight gain, low EPS and more).', href: '#/drugs' },
      { type: 'feature', text: 'Drug deck with spaced repetition, Compare 2 to 4 drugs, and a printable monitoring sheet.', href: '#/drugs/deck' },
      { type: 'content', text: 'Development build: entries are being rewritten from current prescribing information and are marked until reviewed.', href: '#/sources' }
    ]
  }
];
