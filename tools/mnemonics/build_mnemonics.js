/* Mnemonics builder. Run from the app folder:
     node ../pd-dev/tools/mnemonics/build_mnemonics.js [--live]      writes data/mnemonics.js
     node ../pd-dev/tools/mnemonics/build_mnemonics.js --check <file.json>   tests one batch file, writes nothing
   Source: tools/mnemonics/*.json (arrays of items, see BRIEF.md) and extra.json (topic, fact, note for the
   mnemonics that live inside the lessons of data/learn.js). A new data file is written as reviewed only with
   --live; otherwise the status and date already in data/mnemonics.js are kept.
   Optional originality check: set PD_MN_REPOS to a folder holding clones of memorablepsychiatry and stahl. */
var fs = require('fs'), path = require('path');
var args = process.argv.slice(2), LIVE = args.indexOf('--live') >= 0, ci = args.indexOf('--check'), ONE = ci >= 0 ? args[ci + 1] : null;
var ROOT = fs.existsSync(path.join(process.cwd(), 'data/drugs.js')) ? process.cwd() : '/home/claude/psychdrugs';
var HERE = __dirname;
global.window = {};
require(path.join(ROOT, 'data/drugs.js')); require(path.join(ROOT, 'data/learn.js')); require(path.join(ROOT, 'data/library.js'));
var D = window.PD, L = window.PD_LEARN, LIB = window.PD_LIB;
var TOPICS = [['boxed', 'Boxed warnings'], ['emergency', 'Emergencies and toxicity'], ['sidefx', 'Side effects'], ['interactions', 'Interactions'], ['monitoring', 'Monitoring'], ['names', 'Names and families'], ['use', 'How it is used'], ['special', 'Special groups'], ['science', 'Targets and transmitters'], ['symptoms', 'Symptoms to recognise']];
var TK = TOPICS.map(function (t) { return t[0]; });
var BY = {}; D.drugs.forEach(function (d) { BY[d.id] = d; });
function usable(d) { return d && d.status === 'reviewed' && !d.historical && !d.kind; }
function lessonDrugs(id) { var l = L.classes[id], c = l.cls || id; return D.drugs.filter(function (d) { return usable(d) && d.cls === c && (!l.groups || l.groups.indexOf(d.group) >= 0); }); }
function norm(s) { return String(s || '').toLowerCase().replace(/[^a-z0-9]/g, ''); }
var BANNED = /kaplan|sadock|stahl|memorable psych|first aid|sketchy|picmonic|osmosis|usmle|\u2014/i;

/* phrases that must not be matched: mnemonics already in the lessons, and (if the clones are there) the other apps */
var taken = {};
Object.keys(L.classes).forEach(function (k) { ((L.classes[k].mnemonics || {}).items || []).forEach(function (m) { taken[norm(m.phrase)] = 'lesson ' + k + ' ' + m.id; }); });
var foreign = {}, REPOS = process.env.PD_MN_REPOS || '/home/claude/isaymotion';
try {
  ['data/mnemonics.js', 'data/dsm-mnemonics.js'].forEach(function (f) {
    var p = path.join(REPOS, 'memorablepsychiatry', f); if (!fs.existsSync(p)) return;
    var w = {}; new Function('window', fs.readFileSync(p, 'utf8'))(w);
    Object.keys(w).forEach(function (k) { if (Array.isArray(w[k])) w[k].forEach(function (m) { [m.heading, m.entry, m.mnemonic, m.title, m.card && m.card.back].forEach(function (h) { if (h && norm(h).length >= 4) foreign[norm(h)] = 'the mnemonic reviewer app'; }); }); });
  });
} catch (e) { console.error('note: originality check against the other apps did not run (' + e.message + ')'); }

function initials(phrase) { return (phrase.match(/[A-Za-z0-9][A-Za-z0-9'’-]*/g) || []).filter(function (w) { return /^[A-Z0-9]/.test(w); }).map(function (w) { return w[0].toUpperCase(); }).join(''); }

function check(it, where, seen, errs) {
  function E(m) { errs.push(where + ' ' + (it.id || '?') + ': ' + m); }
  if (!/^[a-z]{2,4}-[a-z0-9-]+$/.test(it.id || '')) E('bad id');
  if (seen[it.id]) E('id used twice'); seen[it.id] = 1;
  var kind = it.kind || 'app';
  if (['app', 'published'].indexOf(kind) < 0) E('kind must be app or published');
  if (it.cls != null && !L.classes[it.cls]) E('cls is not a lesson id: ' + it.cls);
  if (TK.indexOf(it.topic) < 0) E('topic must be one of ' + TK.join(', '));
  if (['acronym', 'sentence', 'rule'].indexOf(it.form) < 0) E('form must be acronym, sentence or rule');
  if (!it.title || it.title.length > 60) E('title missing or over 60 characters');
  if (!it.phrase) E('no phrase');
  if (it.phrase && it.phrase.split(/\s+/).length > (it.form === 'rule' ? 12 : 8)) E('phrase too long');
  if (!it.fact || it.fact.length > 240) E('fact missing or over 240 characters');
  if (it.note && it.note.length > 340) E('note over 340 characters');
  var txt = JSON.stringify([it.title, it.phrase, it.letters, it.points, it.fact, it.note]);
  if (BANNED.test(txt)) E('banned name or an em dash in the text');
  if (it.form === 'rule') {
    if (!Array.isArray(it.points) || it.points.length < 2 || it.points.length > 5) E('a rule needs 2 to 5 points');
    if (it.letters) E('a rule has no letters');
  } else {
    var ls = it.letters;
    if (!Array.isArray(ls) || ls.length < 2 || ls.length > 8) { E('needs 2 to 8 letters'); ls = []; }
    ls.forEach(function (l, i) { if (!Array.isArray(l) || l.length !== 2 || !l[0] || !l[1]) return E('letter line ' + (i + 1) + ' is not ["X","text"]'); if (norm(l[1])[0] !== norm(l[0])[0]) E('line ' + (i + 1) + ' "' + l[1] + '" does not start with ' + l[0]); });
    var want = ls.map(function (l) { return String(l[0]).toUpperCase(); }).join('');
    var got = it.form === 'acronym' ? String(it.phrase || '').replace(/[^A-Za-z0-9]/g, '').toUpperCase() : initials(it.phrase || '');
    if (ls.length && want !== got) E('letters spell ' + want + ' but the phrase gives ' + got);
  }
  (it.from || []).forEach(function (id) { if (!BY[id]) E('unknown drug id ' + id); else if (!usable(BY[id])) E('drug not usable (not reviewed, historical or kind): ' + id); });
  (it.lib || []).forEach(function (k) { var p = String(k).split(':'), arr = p[0] === 'nt' ? LIB.nts : p[0] === 'target' ? LIB.targets : null; if (!arr || !arr.some(function (x) { return x.id === p[1]; })) E('unknown Library page ' + k); });
  if (kind === 'app') {
    if (!(it.from || []).length && !(it.lib || []).length) E('needs "from" drug ids (or "lib" pages for science)');
    var n = norm(it.phrase);
    if (taken[n]) E('same phrase as ' + taken[n]);
    if (foreign[n]) E('phrase matches one in ' + foreign[n] + ': write a new one');
  } else {
    var ss = it.sources || [];
    if (!ss.length || !ss.every(function (s) { return s && s.label && /^https:\/\//.test(s.url || ''); })) E('a published mnemonic needs sources with a label and an https url');
  }
  if (it.grid) {
    var g = it.grid;
    if (!L.classes[g.lesson]) E('grid.lesson is not a lesson');
    else {
      var set = lessonDrugs(g.lesson).filter(function (d) { return d.profile && d.profile[g.dim] === g.level; }).map(function (d) { return d.id; }).sort();
      var mine = (it.from || []).slice().sort();
      if (!set.length) E('grid: no drug has ' + g.dim + ' = ' + g.level);
      else if (set.join() !== mine.join() && !/^Not the full list/.test(it.note || '')) E('grid: the entries give [' + set.join(', ') + '] but "from" is [' + mine.join(', ') + ']; fix it or start the note with "Not the full list."');
    }
  }
}
function clean(it) {
  var o = { id: it.id, kind: it.kind || 'app', cls: it.cls || null, topic: it.topic, form: it.form, title: it.title, phrase: it.phrase };
  if (it.letters) o.letters = it.letters; if (it.points) o.points = it.points;
  o.fact = it.fact; if (it.note) o.note = it.note;
  if ((it.from || []).length) o.from = it.from; if ((it.lib || []).length) o.lib = it.lib; if ((it.sources || []).length) o.sources = it.sources;
  if (it.origin) o.origin = it.origin;
  return o;
}

var errs = [], seen = {};
if (ONE) {
  var arr = JSON.parse(fs.readFileSync(ONE, 'utf8'));
  arr.forEach(function (it) { check(it, path.basename(ONE), seen, errs); });
  if (errs.length) { console.error(errs.join('\n')); console.error(errs.length + ' error(s)'); process.exit(1); }
  console.log('OK: ' + arr.length + ' items in ' + ONE); process.exit(0);
}
var items = [];
fs.readdirSync(HERE).filter(function (f) { return /\.json$/.test(f) && f !== 'extra.json'; }).sort().forEach(function (f) {
  JSON.parse(fs.readFileSync(path.join(HERE, f), 'utf8')).forEach(function (it) { check(it, f, seen, errs); taken[norm(it.phrase)] = taken[norm(it.phrase)] || f + ' ' + it.id; items.push(clean(it)); });
});
var extra = JSON.parse(fs.readFileSync(path.join(HERE, 'extra.json'), 'utf8')), lessonIds = {};
Object.keys(L.classes).forEach(function (k) { ((L.classes[k].mnemonics || {}).items || []).forEach(function (m) { lessonIds[m.id] = 1; var x = extra[m.id]; if (!x) errs.push('extra.json: no line for ' + m.id + ' (' + m.title + ')'); else { if (TK.indexOf(x.topic) < 0) errs.push('extra.json ' + m.id + ': bad topic'); if (!x.fact) errs.push('extra.json ' + m.id + ': no fact'); if (BANNED.test(JSON.stringify(x))) errs.push('extra.json ' + m.id + ': banned name or em dash'); } }); });
Object.keys(extra).forEach(function (k) { if (!lessonIds[k]) errs.push('extra.json: ' + k + ' is not a lesson mnemonic'); });
if (errs.length) { console.error(errs.join('\n')); console.error(errs.length + ' error(s); nothing written'); process.exit(1); }

var out = path.join(ROOT, 'data/mnemonics.js'), status = 'draft', reviewed = '';
if (fs.existsSync(out)) { var w = {}; new Function('window', fs.readFileSync(out, 'utf8'))(w); status = w.PD_MNEM.status; reviewed = w.PD_MNEM.reviewed || ''; }
else if (LIVE) { status = 'reviewed'; reviewed = new Date(Date.now() + 8 * 3600000).toISOString().slice(0, 10); }
var data = { status: status, reviewed: reviewed, topics: TOPICS, extra: extra, items: items };
fs.writeFileSync(out, '/* Mnemonics shown at #/learn/mnemonics. Built by tools/mnemonics/build_mnemonics.js (branch learn-tools): do not edit by hand.\n   Written new for this app from the reviewed entries, or published classics with a named source. */\nwindow.PD_MNEM = ' + JSON.stringify(data, null, 1) + ';\n');
var by = {}; items.forEach(function (i) { var k = i.cls || 'across'; by[k] = (by[k] || 0) + 1; });
console.log('data/mnemonics.js: ' + items.length + ' items (' + Object.keys(by).map(function (k) { return k + ' ' + by[k]; }).join(', ') + '), ' + Object.keys(extra).length + ' lesson mnemonics tagged, status ' + status + (reviewed ? ' ' + reviewed : ''));
