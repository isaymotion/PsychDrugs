/* Assemble per-drug entry modules into a batch JSON and check them against the class.
   Usage (from the PsychDrugs folder): node ../pd-dev/tools/build_batch.js <dir with <id>.js files> build/batches/batchNN.json id1 id2 ...
   Each <id>.js does `module.exports = { …full drug entry… }`. Checks: ind keys exist in the class indications map,
   profile keys are class profile dims, group exists. Then run: node tools/merge_batch.js build/batches/batchNN.json */
var fs = require('fs'), path = require('path');
var dir = path.resolve(process.argv[2]), out = process.argv[3], ids = process.argv.slice(4);
global.window = {}; require(path.resolve('data/drugs.js'));
var bad = [], batch = ids.map(function (i) { return require(path.join(dir, i + '.js')); });
batch.forEach(function (d) {
  var c = window.PD.classes.find(function (c) { return c.id === d.cls; });
  if (!c) return bad.push(d.id + ': unknown class ' + d.cls);
  var pk = c.profile.map(function (p) { return p[0]; });
  d.ind.forEach(function (i) { if (!c.indications[i]) bad.push(d.id + ': bad ind ' + i); });
  Object.keys(d.profile).forEach(function (k) { if (pk.indexOf(k) < 0) bad.push(d.id + ': bad profile key ' + k); });
  if (!c.groups.some(function (g) { return g.id === d.group; })) bad.push(d.id + ': bad group ' + d.group);
});
if (bad.length) { console.error(bad.join('\n')); process.exit(1); }
fs.writeFileSync(out, JSON.stringify(batch, null, 1)); console.log('Wrote ' + batch.length + ' entries to ' + out);
