/* Development seed only. Converts PsychStudy's drugs/data.js into PsychDrugs' own schema so the app can be built
   and tested while each entry is rewritten from FDA labeling. Every seeded drug gets status "seed"; release builds
   (tools/check_release.js) refuse to ship any drug that is not status "reviewed".
   Left out on purpose (book-specific): Stahl's cards, facts with page numbers, pearls, "clues", mnemonics, drill
   cards and chapter references. Kept: plain drug facts (forms, doses, half-life, effects, monitoring,
   interactions, populations, side-effect levels) and the post-publication updates, which already cite FDA,
   APA and other non-book sources.
   Usage: node tools/seed_from_psychstudy.js <PsychStudy>/drugs/data.js data/drugs.js */
var fs = require('fs');
global.window = {}; require(require('path').resolve(process.argv[2]));
var D = window.PSD, out = [];
function clean(s) { return s == null ? '' : String(s).replace(/\s*\((?:the )?book (?:text )?(?:also )?(?:prints|gives|says|lists)[^)]*\)/gi, '').replace(/\s*\((?:text; )?Table \d+[-–]\d+[^)]*\)/g, '').trim(); }
function arr(a) { return (a || []).map(clean).filter(function (x) { return x && x !== '—'; }); }
function v(s) { s = clean(s); return s === '—' || s === '-' ? '' : s; }
D.drugs.forEach(function (d) {
  var k = d.k; if (!k) return;                       // Stahl-only drugs have no dosing to seed; they are written fresh
  var pop = {};
  (k.populations || []).forEach(function (p) {
    var lab = Array.isArray(p) ? p[0] : '', txt = Array.isArray(p) ? p[1] : p;
    var key = /pregn/i.test(lab + txt) ? 'pregnancy' : /lactat|breast/i.test(lab + txt) ? 'lactation' : /renal|kidney/i.test(lab) ? 'renal' : /hepat|liver/i.test(lab) ? 'hepatic' : /elder|older|geriat/i.test(lab) ? 'elderly' : /child|pediat|adolesc/i.test(lab) ? 'pediatric' : 'other';
    pop[key] = (pop[key] ? pop[key] + ' ' : '') + clean(txt);
  });
  out.push({
    id: d.id, name: d.name, cls: k.cls || d.cls || null, group: k.group || null,
    status: 'seed', reviewed: null,
    brands: { us: arr(k.brands), ph: [] },
    summary: v(k.summary), mechanism: v(k.mechanism),
    ind: k.ind || [],
    indications: { approved: arr(k.indications && k.indications.approved), other: arr(k.indications && k.indications.other) },
    boxed: [],
    forms: v(k.forms),
    dose: { start: v(k.dose && k.dose.start), titration: v(k.dose && k.dose.titration), range: v(k.dose && k.dose.range), max: v(k.dose && k.dose.max), notes: arr(k.dose && k.dose.notes) },
    lai: null,
    special: pop,
    effects: { common: arr(k.effects && k.effects.common), serious: arr(k.effects && k.effects.serious) },
    profile: k.profile || null,
    monitoring: arr(k.monitoring),
    interactions: arr(k.interactions),
    pk: { half: v(k.half), notes: arr(k.pk) },
    notes: (k.updates || []).map(function (u) { return { year: String(u.year || ''), title: u.title || '', text: u.text || '', source: u.source || '' }; }),
    sources: []
  });
});
var classes = D.kClasses.map(function (c) { return { id: c.id, label: c.label, groups: c.groups || [], profile: c.profile || [], lowFilters: c.lowFilters || [], indications: c.indications || {} }; });
fs.writeFileSync(process.argv[3], '/* PsychDrugs drug data. Generated; edit the drug entries through review, not by hand in bulk.\n   status: "seed" = development copy from PsychStudy, not shippable; "draft" = rewritten, awaiting clinical review; "reviewed" = checked by Dr. Navarro against the sources listed. */\nwindow.PD = ' + JSON.stringify({ built: new Date().toISOString().slice(0, 10), classes: classes, drugs: out }) + ';\n');
console.log('seeded', out.length, 'drugs,', classes.length, 'classes');
