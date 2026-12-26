/* Copies the web app into www/ for Capacitor. With --release, ships only drugs with status "reviewed" and runs the
   release gate on the result; the build fails if any shipped drug is not ready or none is reviewed yet.
   The service worker is left out of www/: the native apps load from the device, so it is not needed there. */
var fs = require('fs'), path = require('path'), cp = require('child_process');
var release = process.argv.indexOf('--release') >= 0, root = path.resolve(__dirname, '..'), out = path.join(root, 'www');
var FILES = ['index.html', 'manifest.webmanifest', 'privacy.html', 'css', 'js', 'data', 'icons'];
fs.rmSync(out, { recursive: true, force: true }); fs.mkdirSync(out);
FILES.forEach(function (f) { var s = path.join(root, f); if (fs.existsSync(s)) fs.cpSync(s, path.join(out, f), { recursive: true }); });
// no service worker inside the native shell
var idx = path.join(out, 'index.html');
fs.writeFileSync(idx, fs.readFileSync(idx, 'utf8').replace(/<script src="js\/offline\.js"[^>]*><\/script>\s*/, ''));
fs.rmSync(path.join(out, 'js', 'offline.js'), { force: true });
if (release) {
  // the draft review page is a web tool only
  fs.rmSync(path.join(out, 'js', 'review.js'), { force: true });
  fs.writeFileSync(idx, fs.readFileSync(idx, 'utf8').replace(/<script src="js\/review\.js"[^>]*><\/script>\s*/, ''));
  global.window = {}; require(path.join(root, 'data', 'drugs.js'));
  var D = window.PD, keep = D.drugs.filter(function (d) { return d.status === 'reviewed'; });
  if (!keep.length) { console.error('Release build refused: no drug is reviewed yet.'); process.exit(1); }
  D.drugs = keep;
  fs.writeFileSync(path.join(out, 'data', 'drugs.js'), 'window.PD = ' + JSON.stringify(D) + ';\n');
  // Learn content: store builds ship only lessons Isay has marked reviewed (classes and side effects alike)
  var lp = path.join(root, 'data', 'learn.js');
  if (fs.existsSync(lp)) {
    require(lp); var L = window.PD_LEARN || {};
    ['classes', 'effects'].forEach(function (k) { Object.keys(L[k] || {}).forEach(function (id) { if (L[k][id].status !== 'reviewed') delete L[k][id]; else Object.keys(L[k][id]).forEach(function (part) { var x = L[k][id][part]; if (x && x.status && x.status !== 'reviewed') delete L[k][id][part]; }); }); });
    fs.writeFileSync(path.join(out, 'data', 'learn.js'), 'window.PD_LEARN = ' + JSON.stringify(L) + ';\n');
    console.log('Learn lessons shipped: ' + Object.keys(L.classes || {}).concat(Object.keys(L.effects || {})).join(', ') || 'none');
  }
  // Study guides: only reviewed ones
  var gp = path.join(root, 'data', 'guide.js');
  if (fs.existsSync(gp)) {
    require(gp); var GD = window.PD_GUIDE; Object.keys(GD.classes).forEach(function (k) { if (GD.classes[k].status !== 'reviewed') { delete GD.classes[k]; return; } GD.classes[k].parts.forEach(function (p) { p.sections = p.sections.filter(function (x) { return !x.draft; }); }); GD.classes[k].parts = GD.classes[k].parts.filter(function (p) { return p.sections.length; }); });
    if (!Object.keys(GD.classes).length) GD.src = {};
    fs.writeFileSync(path.join(out, 'data', 'guide.js'), 'window.PD_GUIDE = ' + JSON.stringify(GD) + ';\n');
    console.log('Study guides shipped: ' + (Object.keys(GD.classes).join(', ') || 'none yet'));
  }
  // Flashcards: only decks marked reviewed, and only cards whose guide section ships
  var kp = path.join(root, 'data', 'cards.js');
  if (fs.existsSync(kp)) {
    require(kp); var KD = window.PD_CARDS, GS = (window.PD_GUIDE || { classes: {} }).classes;
    Object.keys(KD.decks).forEach(function (k) { var ok = {}; if (GS[k]) GS[k].parts.forEach(function (p) { p.sections.forEach(function (x) { ok[x.id] = 1; }); }); if (KD.decks[k].status !== 'reviewed' || !GS[k]) delete KD.decks[k]; else KD.decks[k].cards = KD.decks[k].cards.filter(function (c) { return ok[c.sec]; }); });
    fs.writeFileSync(path.join(out, 'data', 'cards.js'), 'window.PD_CARDS = ' + JSON.stringify(KD) + ';\n');
    console.log('Flashcard decks shipped: ' + (Object.keys(KD.decks).join(', ') || 'none yet (all draft)'));
  }
  // Mnemonics: only when reviewed; an item goes with its lesson and its drugs
  var np = path.join(root, 'data', 'mnemonics.js');
  if (fs.existsSync(np)) {
    require(np); var MNM = window.PD_MNEM, LC = (window.PD_LEARN || {}).classes || {}, kept = {}; keep.forEach(function (d) { if (!d.historical && !d.kind) kept[d.id] = 1; });
    if (MNM.status !== 'reviewed') { MNM.items = []; }
    MNM.items = MNM.items.filter(function (m) { return (!m.cls || LC[m.cls]) && (m.from || []).every(function (id) { return kept[id]; }); });
    fs.writeFileSync(path.join(out, 'data', 'mnemonics.js'), 'window.PD_MNEM = ' + JSON.stringify(MNM) + ';\n');
    console.log('Mnemonics shipped: ' + MNM.items.length + ' (plus those inside the lessons)');
  }
  // Library: parts still in draft are left out; the menu, search and pages follow what is there
  var bp = path.join(root, 'data', 'library.js');
  if (fs.existsSync(bp)) {
    require(bp); var B = window.PD_LIB || {}, S = B.status || {};
    Object.keys(S).forEach(function (k) { if (S[k] !== 'reviewed') { delete B[k]; if (k === 'targets') delete B.effects; } });
    fs.writeFileSync(path.join(out, 'data', 'library.js'), 'window.PD_LIB = ' + JSON.stringify(B) + ';\n');
    console.log('Library parts shipped: ' + (Object.keys(S).filter(function (k) { return S[k] === 'reviewed'; }).join(', ') || 'cheat sheets only'));
  }
  // Library expansion: the same rule, section by section
  var mp = path.join(root, 'data', 'library-more.js');
  if (fs.existsSync(mp)) {
    require(mp); var M = window.PD_LIB2 || {}, S2 = M.status || {}, own = { diagrams: ['occupancy', 'pathway'] };
    Object.keys(S2).forEach(function (k) { if (S2[k] !== 'reviewed') { (own[k] || [k]).forEach(function (x) { delete M[x]; }); if (M.more) delete M.more[k]; } });
    var left = JSON.stringify(Object.assign({}, M, { src: null })); Object.keys(M.src || {}).forEach(function (k) { if (left.indexOf('"' + k + '"') < 0) delete M.src[k]; });
    fs.writeFileSync(path.join(out, 'data', 'library-more.js'), 'window.PD_LIB2 = ' + JSON.stringify(M) + ';\n');
    console.log('Library expansion shipped: ' + (Object.keys(S2).filter(function (k) { return S2[k] === 'reviewed'; }).join(', ') || 'nothing yet (all draft)'));
  }
  cp.execFileSync(process.execPath, [path.join(root, 'tools', 'check_release.js'), path.join(out, 'data', 'drugs.js')], { stdio: 'inherit' });
  console.log('Release www/ built with ' + keep.length + ' reviewed drugs.');
} else console.log('Development www/ built (all drugs, including unreviewed).');
