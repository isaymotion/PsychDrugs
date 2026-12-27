// Emergency and side-effect pages: reads tools/learn/effects/<id>.json and writes them into data/learn.js (effects.<id>).
// Run from the app folder: node ../pd-dev/tools/learn/build_effects.js [--live] [--check]
// Keeps the status it finds; --live sets a NEW page to reviewed with today's date (Isay, 2026-12-26: no draft step).
// Shape: title, lead, numbers[{label,text,drugs[],sources[]}], groups[{label,ids[],note}], contrast{caption,head[],rows[][]},
// secTitles{}, sections{recognise,why,risk,monitor,todo,emergency}, sectionSources[], questions[8].
const fs = require('fs'), path = require('path'); global.window = {}; const root = process.cwd();
require(path.join(root, 'data/drugs.js')); require(path.join(root, 'data/learn.js'));
const L = window.PD_LEARN, BY = {}; window.PD.drugs.forEach(d => { if (d.status === 'reviewed' && !d.kind) BY[d.id] = d; });
const ARG = process.argv.slice(2), LIVE = ARG.includes('--live'), CHECK = ARG.includes('--check'), TODAY = new Date(Date.now() + 8 * 3600e3).toISOString().slice(0, 10);
const dir = path.join(__dirname, 'effects'), err = [], SEC = ['recognise', 'why', 'risk', 'monitor', 'todo', 'emergency'];
const BAN = /kaplan|sadock|stahl|maudsley|synopsis|\u2014|\d\s?(mg|mcg|micrograms?|mL|ml)\b(?!\/(dL|L))/i; // no textbook names, no em dash, no doses
const src = (a, tag) => { if (!Array.isArray(a) || !a.length) err.push(tag + ': no sources'); else a.forEach(s => { if (!s.label || !/^https:\/\//.test(s.url || '')) err.push(tag + ': bad source ' + JSON.stringify(s)); }); };
const taken = {}; Object.values(L.classes).concat(Object.values(L.effects)).forEach(c => (c.questions || []).forEach(q => { taken[q.id] = 1; }));
const out = {};
fs.readdirSync(dir).filter(f => f.endsWith('.json')).forEach(f => {
  const id = f.replace('.json', ''), e = JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8')), old = L.effects[id] || {};
  (old.questions || []).forEach(q => { delete taken[q.id]; });
  if (!e.title || !e.lead) err.push(id + ': title or lead');
  const dose = JSON.stringify([e.lead, e.sections, e.contrast, (e.questions || []).map(q => [q.stem, q.options, q.why, q.whyNot])]);
  const m = dose.match(BAN); if (m && !e.allowDose) err.push(id + ': banned text near "' + dose.substr(Math.max(0, m.index - 40), 90) + '"');
  if (/kaplan|sadock|stahl|maudsley|synopsis|\u2014/i.test(JSON.stringify(e))) err.push(id + ': banned name or em dash');
  (e.numbers || []).forEach((n, i) => { if (!n.label || !n.text) err.push(id + ' number ' + i); (n.drugs || []).forEach(d => { if (!BY[d]) err.push(id + ' number ' + i + ': drug ' + d); }); src(n.sources, id + ' number ' + i); });
  (e.groups || []).forEach(g => { if (!g.label) err.push(id + ': group label'); (g.ids || []).forEach(d => { if (!BY[d]) err.push(id + ' group ' + g.label + ': drug ' + d); }); });
  if (e.contrast) { const w = e.contrast.head.length; e.contrast.rows.forEach(r => { if (r.length !== w) err.push(id + ': contrast row width'); }); }
  SEC.forEach(k => { const a = (e.sections || {})[k]; if (!Array.isArray(a) || a.length < 3) err.push(id + ': section ' + k); });
  const last = ((e.sections || {}).emergency || []).join(' '); if (!/senior help/i.test(last) || !/protocol/i.test(last)) err.push(id + ': emergency section must say call for senior help and follow the protocol');
  src(e.sectionSources, id + ' sections');
  const qs = e.questions || []; if (qs.length !== 8) err.push(id + ': 8 questions, has ' + qs.length);
  let longest = 0; const pos = [0, 0, 0, 0];
  qs.forEach(q => {
    if (taken[q.id]) err.push('duplicate question id ' + q.id); taken[q.id] = 1;
    if (!q.stem || !Array.isArray(q.options) || q.options.length !== 4 || !(q.answer >= 0 && q.answer < 4)) { err.push(q.id + ': shape'); return; }
    if (!q.why || !Array.isArray(q.whyNot) || q.whyNot.length !== 4) err.push(q.id + ': why / whyNot');
    else q.whyNot.forEach((w, i) => { if (i !== q.answer && !w) err.push(q.id + ': whyNot ' + i); });
    if (/all of the above|none of the above/i.test(JSON.stringify(q.options))) err.push(q.id + ': all/none of the above');
    const len = q.options.map(o => o.t.length), mx = Math.max(...len); if (len[q.answer] === mx && len.filter(x => x === mx).length === 1) longest++;
    pos[q.answer]++; q.pool = 'any'; if (q.mk === undefined) q.mk = null; src(q.sources, q.id);
  });
  if (longest > 3) err.push(id + ': the right answer is the longest option in ' + longest + ' of 8');
  if (Math.max(...pos) > 4) err.push(id + ': answer positions ' + pos.join(','));
  out[id] = Object.assign({ status: old.status || (LIVE ? 'reviewed' : 'draft'), reviewed: old.reviewed || (LIVE ? TODAY : null) }, e);
  console.log(id, out[id].status, (e.numbers || []).length + ' numbers', (e.groups || []).reduce((n, g) => n + (g.ids || []).length, 0) + ' drugs', SEC.reduce((n, k) => n + e.sections[k].length, 0) + ' lines', qs.length + ' questions, longest ' + longest + ', positions ' + pos.join(','));
});
if (err.length) { console.error(err.join('\n')); process.exit(1); }
if (CHECK) { console.log('CHECK PASSED'); process.exit(0); }
Object.assign(L.effects, out);
const f = path.join(root, 'data/learn.js'), t = fs.readFileSync(f, 'utf8'), i = t.indexOf('window.PD_LEARN');
fs.writeFileSync(f, t.slice(0, i) + 'window.PD_LEARN = ' + JSON.stringify(L, null, 1) + ';\n');
console.log('written', Object.keys(L.effects).join(', '));
