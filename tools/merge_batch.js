/* Merge a batch of rewritten drug entries into data/drugs.js.
   Usage: node tools/merge_batch.js build/batches/batch01.json [data/drugs.js]
   The batch file is a JSON array of full drug entries (schema in README / HANDOFF). An entry replaces the drug with the
   same id, or is added. Each entry is checked: status draft|reviewed, sources with URLs, no textbook names, all keys
   present. Nothing is written if any entry fails.
   Optional key: historical {since, reason, replaced} for drugs no longer marketed in the US (tag, callout, former dosing).
   Optional key: nonus {where, label} for drugs in use elsewhere but not sold in the US (tag and box).
   Optional key: also ["other name"] = extra search words. Optional key: kind "substance" (+ sub) or "trial" (+ trial), see js/drugs.js. */
var fs = require('fs'), path = require('path');
var batch = JSON.parse(fs.readFileSync(process.argv[2], 'utf8')), file = path.resolve(process.argv[3] || 'data/drugs.js');
global.window = {}; require(file);
var D = window.PD, KEYS = ['id', 'name', 'cls', 'group', 'status', 'reviewed', 'brands', 'summary', 'mechanism', 'ind', 'indications', 'boxed', 'forms', 'dose', 'lai', 'special', 'effects', 'profile', 'monitoring', 'interactions', 'pk', 'notes', 'sources'];
var errs = [];
batch.forEach(function (d) {
  var e = [];
  KEYS.forEach(function (k) { if (!(k in d)) e.push('missing ' + k); });
  if (['draft', 'reviewed'].indexOf(d.status) < 0) e.push('status must be draft or reviewed');
  if (d.status === 'reviewed' && !d.reviewed) e.push('reviewed needs a date');
  if (!(d.sources || []).some(function (s) { return s.url; })) e.push('no source URL');
  if (/Kaplan|Stahl|Sadock|Synopsis|the book/i.test(JSON.stringify(d))) e.push('textbook name in text');
  if (d.cls && !D.classes.some(function (c) { return c.id === d.cls; })) e.push('unknown class ' + d.cls);
  if (d.nonus && (!d.nonus.where || !d.nonus.label)) e.push('nonus needs where and label');
  if (d.nonus && d.historical) e.push('nonus and historical cannot both be set');
  if (d.kind && ['substance', 'trial'].indexOf(d.kind) < 0) e.push('unknown kind ' + d.kind);
  if (d.kind === 'substance') {
    var u = d.sub || {}; ['danger', 'care', 'body', 'mind', 'psych', 'treat', 'test'].forEach(function (k) { if (!Array.isArray(u[k]) || !u[k].length) e.push('sub.' + k + ' empty'); });
    if (!u.wd || !u.wd.pattern || !Array.isArray(u.wd.care)) e.push('sub.wd incomplete'); if (!u.legal) e.push('sub.legal missing');
    if (d.dose && (d.dose.start || d.dose.range || d.dose.max)) e.push('substance pages carry no dose');
  }
  if (d.kind === 'trial') {
    var t = d.trial || {}; ['stage', 'target', 'maker', 'asof'].forEach(function (k) { if (!t[k]) e.push('trial.' + k + ' missing'); });
    if (!(t.studies || []).length || t.studies.some(function (s) { return ['met', 'missed', 'running'].indexOf(s.result) < 0; })) e.push('trial.studies: result must be met, missed or running');
  }
  if (e.length) errs.push((d.id || '?') + ': ' + e.join(', '));
});
if (errs.length) { console.error('Not merged:\n  ' + errs.join('\n  ')); process.exit(1); }
batch.forEach(function (d) { var i = D.drugs.findIndex(function (x) { return x.id === d.id; }); if (i >= 0) D.drugs[i] = d; else D.drugs.push(d); });
D.drugs.sort(function (a, b) { return a.name.localeCompare(b.name); });
D.built = new Date().toISOString().slice(0, 10);
var head = fs.readFileSync(file, 'utf8').split('window.PD = ')[0];
fs.writeFileSync(file, head + 'window.PD = ' + JSON.stringify(D) + ';\n');
var c = {}; D.drugs.forEach(function (x) { c[x.status] = (c[x.status] || 0) + 1; });
console.log('Merged ' + batch.length + '. Status counts: ' + JSON.stringify(c));
