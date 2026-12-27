// Apply reviewed patches to drug entries through their batch files, then merge.
// Run from PsychDrugs/: node ../pd-dev/tools/apply_patches.js <patches.json> [--dry]
// Patch: {id, path, op:'replace'|'append', old, new}. path is dotted (dose.notes, special.elderly, lai.start, profile.overdose).
// replace on a string field: old must occur exactly once in it (or equal it). replace on an array: old must equal one item.
// append on an array adds an item; append on a string adds ' ' + new. Review dates are not changed.
const fs = require('fs'), path = require('path'), cp = require('child_process');
const patches = JSON.parse(fs.readFileSync(process.argv[2], 'utf8')), dry = process.argv.includes('--dry');
const dir = 'build/batches', files = {}, where = {}, err = [];
fs.readdirSync(dir).filter(f => f.endsWith('.json')).forEach(f => { files[f] = JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8')); files[f].forEach(d => { where[d.id] = f; }); });
const touched = new Set();
patches.forEach((p, n) => {
  const tag = '#' + n + ' ' + p.id + ' ' + p.path, f = where[p.id];
  if (!f) { err.push(tag + ': no batch file'); return; }
  const d = files[f].find(x => x.id === p.id), keys = p.path.split('.');
  let o = d; for (let i = 0; i < keys.length - 1; i++) { if (o[keys[i]] == null || typeof o[keys[i]] !== 'object') { err.push(tag + ': no ' + keys[i]); return; } o = o[keys[i]]; }
  const k = keys[keys.length - 1], cur = o[k];
  if (p.op === 'append') {
    if (Array.isArray(cur)) { if (cur.some(x => JSON.stringify(x) === JSON.stringify(p.new))) { err.push(tag + ': already there'); return; } cur.push(p.new); }
    else if (typeof cur === 'string') o[k] = cur + ' ' + p.new;
    else { err.push(tag + ': cannot append'); return; }
  } else if (p.op === 'replace') {
    if (Array.isArray(cur)) { const i = cur.findIndex(x => (typeof x === 'string' ? x : JSON.stringify(x)) === (typeof p.old === 'string' ? p.old : JSON.stringify(p.old))); if (i < 0) { err.push(tag + ': old item not found'); return; } cur[i] = p.new; }
    else if (typeof cur === 'string') { if (typeof p.old !== 'string' || cur.split(p.old).length !== 2) { err.push(tag + ': old text not found exactly once'); return; } o[k] = cur.replace(p.old, () => p.new); }
    else if (cur === null && p.old === null) o[k] = p.new;
    else { err.push(tag + ': cannot replace ' + typeof cur); return; }
  } else { err.push(tag + ': op'); return; }
  touched.add(f);
});
if (err.length) { console.error(err.join('\n')); process.exit(1); }
console.log(patches.length + ' patches fit; batch files: ' + [...touched].join(', '));
if (dry) process.exit(0);
touched.forEach(f => { fs.writeFileSync(path.join(dir, f), JSON.stringify(files[f], null, 1) + '\n'); });
touched.forEach(f => { console.log(cp.execSync('node tools/merge_batch.js ' + path.join(dir, f)).toString().trim().split('\n').pop()); });
