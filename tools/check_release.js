/* Release gate for the store builds. Fails (exit 1) unless every drug that will ship is status "reviewed", has a
   review date, at least one source with a URL, and no leftover placeholders or book-specific markers.
   Usage: node tools/check_release.js data/drugs.js */
global.window = {}; require(require('path').resolve(process.argv[2] || 'data/drugs.js'));
var bad = [], D = window.PD;
D.drugs.forEach(function (d) {
  var p = [];
  if (d.status !== 'reviewed') p.push('status ' + d.status);
  if (!d.reviewed) p.push('no review date');
  if (!(d.sources || []).some(function (s) { return s.url; })) p.push('no source URL');
  var s = JSON.stringify(d);
  if (/Kaplan|Stahl|Sadock|Synopsis|the book|Table 21/i.test(s)) p.push('book reference in text');
  if (/"—"|"-"/.test(s)) p.push('placeholder dash');
  if (p.length) bad.push(d.name + ': ' + p.join(', '));
});
if (bad.length) { console.error(bad.length + ' of ' + D.drugs.length + ' drugs are not ready to ship:\n  ' + bad.slice(0, 30).join('\n  ') + (bad.length > 30 ? '\n  …' : '')); process.exit(1); }
console.log('All ' + D.drugs.length + ' drugs ready to ship.');
