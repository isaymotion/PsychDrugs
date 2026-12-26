/* PsychDrugs Learn: class essentials, comparison grid, side-effect pages and one question engine.
   Routes: #/learn, #/learn/class/<cls>[/essentials|grid/<dim>|family|receptors|depots], #/learn/effect/<id>,
   #/learn/emergencies, #/learn/run (the session in progress), #/learn/results.
   Content comes from data/learn.js (window.PD_LEARN) and the reviewed, non-historical drugs in data/drugs.js.
   Storage (all under pd:v1:, so the backup covers it): learn (progress), learnSRS (question spacing), learnWeak (weak spots).
   Plain ES5, no dependencies. A lesson that names a drug id missing from the data still works (release builds). */
(function () {
  'use strict';
  var D = window.PD, V = window.PDView, L = window.PD_LEARN || {}, PH = window.PDPH || null, PREFIX = 'pd:v1:';
  if (!D || !V) return;
  L.classes = L.classes || {}; L.effects = L.effects || {};
  var store = {
    get: function (k, d) { try { var v = localStorage.getItem(PREFIX + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set: function (k, v) { try { localStorage.setItem(PREFIX + k, JSON.stringify(v)); } catch (e) {} }
  };
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  var fmt = V.fmt;
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function today() { var d = new Date(); return Math.floor((d.getTime() - d.getTimezoneOffset() * 60000) / 86400000); }
  function pct(s, n) { return n ? Math.round(100 * s / n) : 0; }
  function days(n) { return n <= 0 ? 'today' : n === 1 ? 'tomorrow' : 'in ' + n + ' days'; }

  /* ---------- data helpers: reviewed, current drugs only ---------- */
  var BY = {}, CLS = {};
  D.drugs.forEach(function (d) { if (d.status === 'reviewed' && !d.historical) BY[d.id] = d; });
  D.classes.forEach(function (c) { CLS[c.id] = c; });
  function nm(id) { return BY[id] ? BY[id].name : id; }
  function inPNF(id) { return !!(PH && PH.inPNF && PH.inPNF(id)); }
  function clsDrugs(cls) { return D.drugs.filter(function (d) { return BY[d.id] && d.cls === cls; }); }
  function dimLabel(cls, k) { var p = (CLS[cls] && CLS[cls].profile) || []; for (var i = 0; i < p.length; i++) if (p[i][0] === k) return p[i][1].replace(' and metabolic', ''); return k; }
  function dlink(id, bold) { var n = esc(nm(id)); return BY[id] ? '<a href="#/drugs/d/' + esc(id) + '">' + (bold ? '<strong>' + n + '</strong>' : n) + '</a>' : n; }
  var LEVELS = ['H', 'M', 'L', 'N'], LNAME = { H: 'High', M: 'Moderate', L: 'Low', N: 'None or minimal' }, LV = { N: 0, L: 1, M: 2, H: 3 };
  var ABBR = { weight: 'Wt', sedation: 'Sed', eps: 'EPS', prolactin: 'Prl', qtc: 'QT', ach: 'ACh', ortho: 'BP', sexual: 'Sex', overdose: 'OD', interact: 'Int', cognitive: 'Cog', rash: 'Rash', blood: 'Bld', liver: 'Liv', renal: 'Kid', teratogen: 'Preg', dependence: 'Dep', onset: 'Ons', complex: 'Cx', abuse: 'Abu', appetite: 'App', insomnia: 'Ins', cardio: 'CV', resp: 'Resp' };
  function abbr(k) { return ABBR[k] || k.slice(0, 3); }

  /* ---------- progress ---------- */
  function P() { var p = store.get('learn', null) || {}; p.c = p.c || {}; p.e = p.e || {}; return p; }
  function save(p) { store.set('learn', p); }
  function cp(p, cls) { return p.c[cls] || (p.c[cls] = { mk: {}, at: 0 }); }
  function pnfFirst() { return P().pnf !== false; }
  function srsNext(s, g) {   // same spacing as the Drug deck (js/drugs.js)
    s = s || { i: 0, e: 2.5, r: 0, l: 0 };
    var e = s.e, i, r = s.r, l = s.l || 0;
    if (g === 1) { e = Math.max(1.3, e - 0.2); i = 0; r = 0; l++; }
    else if (g === 2) { e = Math.max(1.3, e - 0.15); i = r === 0 ? 1 : Math.max(s.i + 1, Math.round(s.i * 1.2)); r++; }
    else { i = r === 0 ? 2 : r === 1 ? 5 : Math.max(s.i + 1, Math.round(s.i * e)); r++; }
    return { i: i, e: Math.round(e * 100) / 100, r: r, l: l, d: today() + i };
  }

  /* ---------- questions ---------- */
  function valid(q) { return q && q.options && q.options.length >= 2 && q.options[q.answer] && q.options.every(function (o) { return !o.drug || BY[o.drug]; }); }
  var REG = null;
  function reg() {
    if (REG) return REG; REG = {};
    Object.keys(L.classes).forEach(function (id) { (L.classes[id].questions || []).forEach(function (q) { if (valid(q)) REG[q.id] = q; }); });
    Object.keys(L.effects).forEach(function (id) { (L.effects[id].questions || []).forEach(function (q) { if (valid(q)) REG[q.id] = q; }); });
    return REG;
  }
  function pool(src, name) { return (src.questions || []).filter(function (q) { return valid(q) && (!name || q.pool === name); }); }
  function items(qs) { return qs.map(function (q) { return { q: q }; }); }
  function mk(cls, id) { var a = (L.classes[cls] && L.classes[cls].mustKnow) || []; for (var i = 0; i < a.length; i++) if (a[i].id === id) return { p: a[i], n: i + 1 }; return null; }

  /* generated drills: only clear gaps (two levels or more), so no question rests on a judgement call */
  function gridPool(cls) { var all = clsDrugs(cls), f = all.filter(function (d) { return inPNF(d.id); }); return pnfFirst() && f.length >= 4 ? f : all; }
  function genGrid(cls, dim, max) {
    var ds = gridPool(cls).filter(function (d) { return d.profile && d.profile[dim]; }), out = [], lab = dimLabel(cls, dim).toLowerCase(), cl = CLS[cls].label.toLowerCase();
    shuffle(ds).forEach(function (a) {
      if (out.length >= (max || 5)) return;
      var la = LV[a.profile[dim]], most = la === 3, least = la <= 1;
      if (!most && !least) return;
      var others = shuffle(ds.filter(function (d) { var l = LV[d.profile[dim]]; return most ? l <= 1 : l - la >= 2; })).slice(0, 3);
      if (others.length < 3) return;
      var opts = shuffle([a].concat(others));
      out.push({ id: 'g:' + cls + ':' + dim + ':' + a.id, gen: true, topic: dimLabel(cls, dim) + ': ' + cl,
        stem: 'Which of these four is rated ' + (most ? 'highest' : 'lowest') + ' for ' + lab + '?',
        options: opts.map(function (d) { return { t: d.name, drug: d.id }; }), answer: opts.indexOf(a),
        why: '**' + a.name + '** is rated ' + LNAME[a.profile[dim]].toLowerCase() + ' for ' + lab + ' among ' + cl + '.',
        whyNot: opts.map(function (d) { return d === a ? '' : 'Rated ' + LNAME[d.profile[dim]].toLowerCase() + '.'; }) });
    });
    return out;
  }
  function genFrom(list, stemFn, keyFn, labelFn, topic, max) {   // "which label goes with this item?" from a list of {item -> label} pairs
    var labels = []; list.forEach(function (x) { var k = keyFn(x); if (labels.indexOf(k) < 0) labels.push(k); });
    if (labels.length < 3) return [];
    return shuffle(list).slice(0, max || 6).map(function (x, n) {
      var right = keyFn(x), opts = shuffle([right].concat(shuffle(labels.filter(function (k) { return k !== right; })).slice(0, 3)));
      return { id: 'g:' + topic + ':' + n, gen: true, topic: topic, stem: stemFn(x), options: opts.map(function (k) { return { t: labelFn ? labelFn(k) : k }; }), answer: opts.indexOf(right), why: x.why || '', whyNot: [] };
    });
  }

  /* ---------- session engine ---------- */
  var S = null, R = null, T = 'Learn', rerender = function () {};
  function start(cfg) {
    cfg.items = (cfg.items || []).filter(Boolean);
    if (!cfg.items.length) { alert('No questions are ready for this yet.'); return; }
    S = { cfg: cfg, i: 0, pick: null, sure: null, shown: false, flip: false, log: [] };
    if (location.hash === '#/learn/run') rerender(); else location.hash = '#/learn/run';
  }
  function check() {
    var q = S.cfg.items[S.i].q, right = S.pick === q.answer, sure = S.sure === true;
    S.shown = true;
    S.log.push({ id: q.id, ok: right, sure: sure, mk: q.mk || null, topic: q.topic || S.cfg.title, gen: !!q.gen });
    if (!q.gen) {
      var srs = store.get('learnSRS', {}), weak = store.get('learnWeak', {});
      srs[q.id] = srsNext(srs[q.id], right ? (sure ? 3 : 2) : 1);
      if (right && sure) delete weak[q.id]; else weak[q.id] = { t: q.topic || S.cfg.title, d: today() };
      store.set('learnSRS', srs); store.set('learnWeak', weak);
    }
    if (window.PDNative && PDNative.haptic) PDNative.haptic();
  }
  function finish() {
    var c = S.cfg, log = S.log, s = log.filter(function (x) { return x.ok; }).length, n = log.length, p = P(), td = today();
    R = { kind: c.kind, title: c.title, cls: c.cls, eff: c.eff, back: c.back, s: s, n: n, log: log, cards: S.cfg.items.length - n };
    if (c.cls && n) {
      var st = cp(p, c.cls);
      if (c.kind === 'pre') st.pre = { s: s, n: n, day: td };
      if (c.kind === 'post') { st.post = { s: s, n: n, day: td, missed: log.filter(function (x) { return !x.ok && x.mk; }).map(function (x) { return x.mk; }) }; delete st.re; delete st.reAt; delete st.done; }
      if (c.kind === 're') { st.re = { s: s, n: n, day: td }; if (s / n >= 0.8) st.done = td; else st.reAt = td + 3; }
      R.st = st;
    }
    if (c.eff && c.kind === 'effect' && n) p.e[c.eff] = { s: s, n: n, day: td };
    save(p); S = null;
    location.hash = '#/learn/results';
  }
  function mixed() {
    var r = reg(), srs = store.get('learnSRS', {}), weak = store.get('learnWeak', {}), td = today(), ids = {};
    Object.keys(weak).forEach(function (id) { if (r[id]) ids[id] = 1; });
    Object.keys(srs).forEach(function (id) { if (r[id] && srs[id].d <= td) ids[id] = 1; });
    var qs = Object.keys(ids), deck = V.due();
    return { q: qs, deck: deck, total: Math.min(10, qs.length + deck) };
  }
  function startMixed() {
    var m = mixed(), r = reg(), qs = shuffle(m.q).slice(0, 10).map(function (id) { return { q: r[id] }; });
    var cards = V.dueCards(10 - qs.length).map(function (c) { return { card: c }; });
    start({ kind: 'mixed', title: 'Mixed 10', items: shuffle(qs.concat(cards)), back: '#/learn' });
  }

  /* ---------- small renderers ---------- */
  var ICO_BACK = '<svg class="crumb__ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  function draftTag(src) { return src && src.status !== 'reviewed' ? ' <span class="lrtag lrtag--draft" title="Waiting for review">Draft</span>' : ''; }
  function head(title, sub, href, label, src) {
    T = title;
    return '<p class="crumb"><a href="' + href + '">' + ICO_BACK + esc(label) + '</a></p><header class="page__head"><h1>' + esc(title) + draftTag(src) + '</h1>' + (sub ? '<p>' + sub + '</p>' : '') + '</header>';
  }
  function bar(p) { return '<span class="lrbar" role="img" aria-label="' + p + ' percent"><i style="width:' + Math.max(0, Math.min(100, p)) + '%"></i></span>'; }
  function label(t, right) { return '<h2 class="lrlabel">' + esc(t) + (right || '') + '</h2>'; }
  function rowLink(href, title, sub, cls) { return '<a class="lrrow' + (cls ? ' ' + cls : '') + '" href="' + href + '"><span class="lrrow__b"><span class="lrrow__t">' + title + '</span>' + (sub ? '<span class="lrrow__s">' + esc(sub) + '</span>' : '') + '</span><span class="lrrow__go" aria-hidden="true">&rsaquo;</span></a>'; }
  function soonRow(title, sub) { return '<div class="lrrow lrrow--soon"><span class="lrrow__b"><span class="lrrow__t">' + esc(title) + '</span><span class="lrrow__s">' + esc(sub || 'Coming') + '</span></span></div>'; }
  function srcList(a) {
    a = (a || []).filter(function (s) { return s && s.url; });
    return a.length ? '<details class="lrsrc"><summary>Sources: ' + a.length + '</summary><ul>' + a.map(function (s) { return '<li><a href="' + esc(s.url) + '" target="_blank" rel="noopener">' + esc(s.label || s.url) + '</a></li>'; }).join('') + '</ul></details>' : '';
  }
  function emergRow(sub) { return '<a class="lremerg" href="#/learn/emergencies"><span class="lrrow__b"><span class="lremerg__t">Emergencies</span><span class="lrrow__s">' + esc(sub) + '</span></span><span class="lremerg__go">Open</span></a>'; }
  function todayCard() {
    var m = mixed();
    if (!m.total) return '';
    var parts = []; if (m.deck) parts.push('your ' + m.deck + ' due Deck card' + (m.deck === 1 ? '' : 's')); if (m.q.length) parts.push(m.q.length + ' weak spot' + (m.q.length === 1 ? '' : 's') + ' and missed question' + (m.q.length === 1 ? '' : 's'));
    return '<button type="button" class="lrtoday" data-act="mixed"><span class="lrtoday__n">' + m.total + '</span><span class="lrrow__b"><span class="lrtoday__k">Today, one queue</span><span class="lrtoday__t">Mixed ' + m.total + '</span><span class="lrrow__s">' + esc(parts.join(' plus ').replace(/^y/, 'Y')) + '</span></span><span class="lrtoday__go">Start</span></button>';
  }
  var EMERG = [['qt', 'QT prolongation and torsades', 'Fainting or palpitations on a QT-prolonging drug'], ['nms', 'Neuroleptic malignant syndrome', 'Taught side by side with serotonin syndrome'], ['serotonin', 'Serotonin syndrome', 'Taught side by side with NMS'], ['clozapine-fever', 'Clozapine and fever', 'Fever on clozapine: infection and the neutrophil count'], ['lithium', 'Lithium toxicity', 'Signs, causes and what to check']];
  var EFFECTS = [['qt', 'QT prolongation'], ['eps', 'EPS and akathisia'], ['nms-ss', 'NMS and serotonin syndrome'], ['weight', 'Weight and metabolic effects'], ['td', 'Tardive dyskinesia'], ['ach', 'Anticholinergic burden'], ['sodium', 'Low sodium'], ['blood', 'Blood problems'], ['rash', 'Serious rash'], ['sexual', 'Sexual side effects and priapism'], ['prolactin', 'Raised prolactin'], ['sedation', 'Sedation and breathing'], ['withdrawal', 'Withdrawal and stopping'], ['pregnancy', 'Pregnancy risk'], ['liver', 'Liver'], ['ortho', 'Dizziness on standing'], ['seizures', 'Seizures']];
  var EFF_DIM = { qt: 'qtc' }, EFF_RE = { qt: /QT|torsad/i };

  /* ---------- class status ---------- */
  function essState(cls) {
    var src = L.classes[cls], st = P().c[cls] || { mk: {}, at: 0 }, n = (src.mustKnow || []).length, td = today(), step, text, go;
    if (!st.pre) { step = 1; text = 'Not started. About 10 minutes.'; go = 'Start'; }
    else if ((st.at || 0) <= n) { step = 2; text = 'Must-know points: ' + Math.max(0, (st.at || 0) - 1) + ' of ' + n + ' done.'; go = 'Continue'; }
    else if (!st.grid) { step = 3; text = 'Next: the comparison grid.'; go = 'Continue'; }
    else if (!st.post) { step = 4; text = 'Next: the post-test, 10 questions.'; go = 'Start the post-test'; }
    else if (st.done) { step = 6; text = 'Done. Re-test ' + pct(st.re.s, st.re.n) + '%.'; go = 'Review'; }
    else {
      var open = st.reAt || st.post.day + 3, w = open - td;
      step = 5; text = (st.pre.n ? pct(st.pre.s, st.pre.n) + '% → ' : '') + pct(st.post.s, st.post.n) + '%. Re-test ' + (w > 0 ? 'opens ' + days(w) : 'is ready') + '.'; go = w > 0 ? 'Re-test opens ' + days(w) : 'Start the re-test';
    }
    return { st: st, step: step, text: text, go: go, n: n, wait: st.post && !st.done ? (st.reAt || st.post.day + 3) - td : 0, pct: Math.round(100 * Math.min(5, step - 1) / 5) };
  }

  /* ---------- views ---------- */
  function viewHub() {
    var p = P(), cl = Object.keys(L.classes).filter(function (id) { return CLS[id]; }), ef = Object.keys(L.effects), started = Object.keys(p.c).length || Object.keys(p.e).length;
    T = 'Learn';
    var h = '<div class="wrap page lr"><header class="page__head"><h1>Learn</h1><p>Short lessons that test you first, then teach.</p></header>';
    if (!started && cl.length) {
      var c0 = cl[0];
      h += '<section class="lrcard lrcard--start"><p class="lrk lrk--acc">Start here</p><h2>' + esc(CLS[c0].label) + ' essentials' + draftTag(L.classes[c0]) + '</h2><p>About 10 minutes: a pre-test, the must-know points, the comparison grid, then a post-test.</p>' +
        '<a class="btn btn--solid" href="#/learn/class/' + esc(c0) + '/essentials">Start the pre-test</a></section>';
    } else {
      h += todayCard();
      var weak = store.get('learnWeak', {}), topics = {}; Object.keys(weak).forEach(function (id) { if (reg()[id]) topics[weak[id].t] = (topics[weak[id].t] || 0) + 1; });
      var tk = Object.keys(topics);
      if (tk.length) h += '<div>' + label('My weak spots') + '<div class="lrchips">' + tk.slice(0, 8).map(function (t) { return '<button type="button" class="filter" data-act="weak" data-topic="' + esc(t) + '">' + esc(t) + (topics[t] > 1 ? ' <small>' + topics[t] + '</small>' : '') + '</button>'; }).join('') + '</div></div>';
    }
    h += label('By class') + cl.map(function (id) { var e = essState(id); return '<a class="lrprog" href="#/learn/class/' + esc(id) + '"><span class="lrrow__t">' + esc(CLS[id].label) + draftTag(L.classes[id]) + '</span><span class="lrrow__s">' + esc(e.text) + '</span>' + bar(e.pct) + '</a>'; }).join('');
    var restC = D.classes.filter(function (c) { return !L.classes[c.id]; });
    if (restC.length) h += '<details class="lrmore"><summary>Show all ' + D.classes.length + ' classes</summary>' + restC.map(function (c) { return soonRow(c.label, 'Coming'); }).join('') + '</details>';
    h += label('By side effect') + ef.map(function (id) { var e = L.effects[id], s = p.e[id]; return '<a class="lrprog" href="#/learn/effect/' + esc(id) + '"><span class="lrrow__t">' + esc(e.title) + draftTag(e) + '</span><span class="lrrow__s">' + (s ? s.s + ' of ' + s.n + ' correct' : 'Not started') + '</span>' + bar(s ? pct(s.s, s.n) : 0) + '</a>'; }).join('');
    var restE = EFFECTS.filter(function (e) { return !L.effects[e[0]]; });
    if (restE.length) h += '<details class="lrmore"><summary>Show all ' + EFFECTS.length + ' side effects</summary>' + restE.map(function (e) { return soonRow(e[1], 'Coming'); }).join('') + '</details>';
    h += emergRow('The ones you must not miss');
    if (PH) h += '<label class="lrtoggle"><input type="checkbox" data-act="pnf"' + (pnfFirst() ? ' checked' : '') + '><span><span class="lrrow__t">Philippine formulary first</span><span class="lrrow__s">Drills and grids use PNF drugs before the rest</span></span></label>';
    return h + '<p class="dnote">' + (/lrtag--draft/.test(h) ? 'Lessons marked Draft are waiting for review. ' : '') + 'A study aid, not a prescribing tool.</p></div>';
  }

  var TOOLS = [['family', 'Family map', 'tree'], ['receptors', 'Receptor to effect', 'link'], ['grid', 'Compared', 'cmp'], ['depots', 'Depots and forms', 'inj']];
  var SOON = ['Monitoring timeline', 'Interactions that matter', 'Which profile fits?', 'Name drill', 'Mnemonics', 'Exam mode', 'My notes', 'One-page sheet'];
  var TICO = { tree: '<path d="M12 4v6M6 14v-4h12v4M6 14v4M12 10v8M18 14v4"/>', link: '<path d="M10 14a4 4 0 0 0 6 0l3-3a4 4 0 0 0-6-6l-1 1M14 10a4 4 0 0 0-6 0l-3 3a4 4 0 0 0 6 6l1-1"/>', cmp: '<path d="M12 3v18M4 7h5v10H4zM15 7h5v10h-5z"/>', inj: '<path d="M18 3l3 3M19.5 4.5L16 8M14 6l4 4-8 8H6v-4zM6 18l-3 3M10 10l2 2"/>', clock: '<circle cx="12" cy="12" r="8"/><path d="M12 8v4l3 2"/>' };
  function tico(k) { return '<span class="lrtile__i"><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + TICO[k] + '</svg></span>'; }
  function toolSub(cls, k) {
    var src = L.classes[cls], c = CLS[cls];
    if (k === 'family') return c.groups.length + ' groups, ' + clsDrugs(cls).length + ' drugs';
    if (k === 'receptors') return 'Why the grid looks so';
    if (k === 'grid') return c.profile.length + ' side effects';
    return (src.depots || []).filter(function (x) { return BY[x.drug]; }).length + ' depots';
  }
  function hasTool(cls, k) { var s = L.classes[cls]; return k === 'family' || k === 'grid' || (k === 'receptors' && (s.receptors || []).length) || (k === 'depots' && (s.depots || []).length); }
  function viewClass(cls) {
    var src = L.classes[cls], e = essState(cls), base = '#/learn/class/' + esc(cls);
    return '<div class="wrap page lr">' + head(CLS[cls].label, '', '#/learn', 'Learn', src) +
      '<section class="lrcard lrcard--start"><div class="lrsplit"><h2>Essentials</h2><span class="lrrow__s">' + (e.step > 5 ? 'Done' : 'Step ' + e.step + ' of 5') + '</span></div><p>' + esc(e.text) + '</p>' + bar(e.pct) +
      '<a class="btn btn--solid" href="' + base + '/essentials">' + esc(e.go) + '</a></section>' +
      label('Study this class') + '<div class="lrtiles">' + TOOLS.filter(function (t) { return hasTool(cls, t[0]); }).map(function (t) {
        return '<a class="lrtile" href="' + base + '/' + t[0] + '">' + tico(t[2]) + '<span class="lrrow__b"><span class="lrtile__t">' + t[1] + '</span><span class="lrtile__s">' + esc(toolSub(cls, t[0])) + '</span></span></a>';
      }).join('') + SOON.map(function (t) { return '<div class="lrtile lrtile--soon">' + tico('clock') + '<span class="lrrow__b"><span class="lrtile__t">' + t + '</span><span class="lrtile__s">Coming</span></span></div>'; }).join('') + '</div>' +
      '<p class="dnote"><a href="#/drugs/deck/cls-' + esc(cls) + '">Drug deck for this class</a></p></div>';
  }

  function hideWords(text) {
    return fmt(text).replace(/\{\{(.+?)\}\}/g, function (m, w) { return '<button type="button" class="lrhide" data-act="reveal" aria-label="Hidden answer. Tap to show it."><span>' + w + '</span></button>'; });
  }
  function boxedCard(cls) {
    var b = L.classes[cls].boxed; if (!b) return '';
    var ex = (b.exceptions || []).map(function (x) { var ds = (x.drugs || []).filter(function (id) { return BY[id]; }); return ds.length ? '<p><strong>' + ds.map(function (id) { return dlink(id); }).join(', ') + ':</strong> ' + fmt(x.text) + '</p>' : ''; }).join('');
    var none = (b.none || []).filter(function (id) { return BY[id]; });
    return '<section class="lrcard"><h2>Boxed warnings: shared and exceptions</h2><p class="lrshared"><strong>Shared by most:</strong> ' + fmt(b.shared) + '</p>' + (ex ? '<p class="lrk">Exceptions to remember</p>' + ex : '') +
      (none.length ? '<p class="lrk">No boxed warning listed</p><p>' + none.map(function (id) { return dlink(id); }).join(', ') + '</p>' : '') + srcList(b.sources) + '</section>';
  }
  function viewEss(cls, arg, nArg) {
    var src = L.classes[cls], e = essState(cls), st = e.st, base = '#/learn/class/' + esc(cls), n = e.n;
    var view = arg && ['pre', 'know', 'grid', 'post', 're'].indexOf(arg) >= 0 ? arg : ['pre', 'know', 'grid', 'post', 're', 're'][e.step - 1];
    var names = [['pre', 'Pre-test'], ['know', 'Must-know'], ['grid', 'Grid'], ['post', 'Post-test'], ['re', 'Re-test']];
    var h = '<div class="wrap page lr lr--narrow">' + head(CLS[cls].label + ' essentials', '', base, CLS[cls].label, src) +
      '<ol class="lrsteps">' + names.map(function (s, i) { var done = i + 1 < e.step, cur = s[0] === view; return '<li><a href="' + base + '/essentials/' + s[0] + '" class="' + (cur ? 'is-cur' : done ? 'is-done' : '') + '"' + (cur ? ' aria-current="step"' : '') + '>' + (i + 1) + ' ' + s[1] + '</a></li>'; }).join('') + '</ol>';
    if (view === 'pre') {
      h += '<section class="lrcard"><h2>Pre-test: 5 questions</h2><p>Answer before you read anything. Getting them wrong now is what makes the lesson stick. Nothing here is graded.</p>' +
        (st.pre ? '<p class="lrk">' + (st.pre.n ? 'Your pre-test: ' + st.pre.s + ' of ' + st.pre.n : 'You skipped the pre-test') + '</p>' : '') +
        '<div class="lracts"><button type="button" class="btn btn--solid" data-act="start" data-kind="pre">' + (st.pre ? 'Take it again' : 'Start the pre-test') + '</button>' + (st.pre ? '<a class="btn" href="' + base + '/essentials">Continue</a>' : '<button type="button" class="btn" data-act="skip">Skip the pre-test</button>') + '</div></section>';
    } else if (view === 'know') {
      var at = nArg != null && nArg !== '' ? Math.max(0, Math.min(n, +nArg || 0)) : ((st.at || 0) > n ? 0 : (st.at || 0));
      if (at === 0) h += boxedCard(cls) + '<div class="lracts"><button type="button" class="btn btn--solid" data-act="know" data-at="1">Next: the ' + n + ' must-know points</button></div>';
      else {
        var pt = src.mustKnow[at - 1];
        h += '<section class="lrcard"><div class="lrsplit"><p class="lrk">Must-know ' + at + ' of ' + n + '</p><span class="lrk lrk--acc">Say it, then tap</span></div><h2>' + esc(pt.title || '') + '</h2><p class="lrpoint">' + hideWords(pt.text) + '</p>' + srcList(pt.sources) + '</section>' +
          '<div class="lracts lracts--2"><button type="button" class="btn" data-act="know" data-at="' + (at + 1) + '" data-mk="' + esc(pt.id) + '" data-got="0">I missed one</button><button type="button" class="btn btn--solid" data-act="know" data-at="' + (at + 1) + '" data-mk="' + esc(pt.id) + '" data-got="1">Got it, next</button></div>' +
          (at > 1 ? '<p class="dnote"><button type="button" class="link-btn" data-act="know" data-at="' + (at - 1) + '">Back one point</button></p>' : '');
      }
    } else if (view === 'grid') {
      h += '<section class="lrcard"><h2>The comparison grid</h2><p>See the whole class side by side. Sort it by each side effect and notice which drugs sit at the extremes. Then come back for the post-test.</p>' +
        '<div class="lracts"><a class="btn btn--solid" href="' + base + '/grid">Open the grid</a><button type="button" class="btn" data-act="griddone">Go to the post-test</button></div></section>';
    } else if (view === 'post') {
      h += '<section class="lrcard"><h2>Post-test: 10 questions</h2><p>On the must-know points and the grid. Missed questions come back in Mixed 10 until you know them.</p>' + (st.post ? '<p class="lrk">Last time: ' + st.post.s + ' of ' + st.post.n + '</p>' : '') +
        '<div class="lracts"><button type="button" class="btn btn--solid" data-act="start" data-kind="post">' + (st.post ? 'Take it again' : 'Start the post-test') + '</button></div></section>';
    } else {
      var dots = [['Pre-test', st.pre && st.pre.n ? pct(st.pre.s, st.pre.n) + '%' : ''], ['Lesson', ''], ['Post-test', st.post ? pct(st.post.s, st.post.n) + '%' : ''], ['Re-test', st.re ? pct(st.re.s, st.re.n) + '%' : ''], ['Done', '']];
      h += '<ol class="lrdots">' + dots.map(function (d, i) { var s = st.done ? 'done' : i < 3 && st.post ? 'done' : i === 3 && st.post ? 'now' : ''; return '<li class="' + (s ? 'is-' + s : '') + '"><span>' + (i + 1) + '</span>' + d[0] + (d[1] ? '<br>' + d[1] : '') + '</li>'; }).join('') + '</ol>';
      if (!st.post) h += '<section class="lrcard"><h2>Re-test</h2><p>This opens 3 days after your post-test.</p></section>';
      else if (st.done) h += '<section class="lrcard"><h2>Class done</h2><p>You held ' + st.re.s + ' of ' + st.re.n + ' three days later. Missed questions still come back in Mixed 10.</p><div class="lracts"><a class="btn btn--solid" href="' + base + '">Back to ' + esc(CLS[cls].label) + '</a><button type="button" class="btn" data-act="start" data-kind="post">Take the post-test again</button></div></section>';
      else if (e.wait > 0) h += '<section class="lrcard"><h2>Re-test opens ' + days(e.wait) + '</h2><p>Waiting is part of the method: recalling it after a gap is what moves it into long-term memory. Five new questions on the same points, about 2 minutes.</p><div class="lracts"><a class="btn btn--solid" href="' + base + '">Back to ' + esc(CLS[cls].label) + '</a></div></section>';
      else h += '<section class="lrcard"><h2>Three days later: does it still hold?</h2><p>Five new questions on the same ' + n + ' must-know points, weighted to the ones you missed. Score 4 or 5 and this class is marked done. Below that, the re-test reopens in 3 days.</p><div class="lracts"><button type="button" class="btn btn--solid" data-act="start" data-kind="re">Start the re-test</button></div></section>';
    }
    return h + '</div>';
  }
  function startEss(cls, kind) {
    var src = L.classes[cls], st = P().c[cls] || {}, qs;
    if (kind === 'pre') qs = shuffle(pool(src, 'pre')).slice(0, 5);
    else if (kind === 'post') qs = shuffle(pool(src, 'post')).slice(0, 10);
    else {
      var missed = (st.post && st.post.missed) || [], all = shuffle(pool(src, 'retest'));
      var hit = function (q) { return [q.mk].concat(q.also || []).some(function (m) { return missed.indexOf(m) >= 0; }); };
      qs = all.filter(hit).concat(all.filter(function (q) { return !hit(q); })).slice(0, 5);
      qs = shuffle(qs);
    }
    start({ kind: kind, cls: cls, title: { pre: 'Pre-test', post: 'Post-test', re: 'Re-test' }[kind] + ', ' + CLS[cls].label.toLowerCase(), items: items(qs), back: '#/learn/class/' + cls + '/essentials' });
  }

  function strip(d, cls, skip) {
    return '<span class="lrstrip" role="img" aria-label="' + esc(CLS[cls].profile.filter(function (p) { return p[0] !== skip && d.profile[p[0]]; }).map(function (p) { return dimLabel(cls, p[0]) + ' ' + LNAME[d.profile[p[0]]].toLowerCase(); }).join(', ')) + '">' +
      CLS[cls].profile.filter(function (p) { return p[0] !== skip; }).map(function (p) { var l = d.profile[p[0]] || ''; return '<span class="lrcell"><i>' + esc(abbr(p[0])) + '</i><b class="lv lv--' + (l || 'x') + '">' + (l || '·') + '</b></span>'; }).join('') + '</span>';
  }
  function viewGrid(cls, dim) {
    var c = CLS[cls], src = L.classes[cls], base = '#/learn/class/' + esc(cls);
    if (!dim || !c.profile.some(function (p) { return p[0] === dim; })) dim = c.profile[0][0];
    var all = clsDrugs(cls), f = all.filter(function (d) { return inPNF(d.id); }), only = pnfFirst() && f.length >= 4, ds = only ? f : all;
    var h = '<div class="wrap page lr">' + head(c.label + ' compared', '', base, c.label, src) +
      '<nav class="lrchips" aria-label="Side effect">' + c.profile.map(function (p) { return '<a class="filter" href="' + base + '/grid/' + p[0] + '"' + (p[0] === dim ? ' aria-current="page"' : '') + '>' + esc(dimLabel(cls, p[0])) + '</a>'; }).join('') + '</nav>' +
      '<div class="lrsplit">' + (PH && f.length >= 4 ? '<label class="dchk"><input type="checkbox" data-act="pnf"' + (only ? ' checked' : '') + '> PNF only (' + f.length + ' of ' + all.length + ')</label>' : '<span></span>') +
      '<button type="button" class="btn btn--solid" data-act="drill" data-dim="' + esc(dim) + '">Drill this column</button></div>';
    LEVELS.forEach(function (lv) {
      var rows = ds.filter(function (d) { return d.profile && d.profile[dim] === lv; }).sort(function (a, b) { return a.name < b.name ? -1 : 1; });
      if (!rows.length) return;
      h += '<h2 class="lrlvl">' + esc(LNAME[lv]) + ' ' + V.pips(lv, dimLabel(cls, dim)) + ' <small>' + rows.length + '</small></h2><div class="lrlist">' + rows.map(function (d) {
        return '<a class="lrdrug" href="#/drugs/d/' + esc(d.id) + '"><span class="lrdrug__n">' + esc(d.name) + '</span>' + strip(d, cls, dim) + '</a>';
      }).join('') + '</div>';
    });
    return h + '<p class="dnote">' + c.profile.filter(function (p) { return p[0] !== dim; }).map(function (p) { return '<b>' + esc(abbr(p[0])) + '</b> ' + esc(dimLabel(cls, p[0]).toLowerCase()); }).join(', ') + '. H high, M moderate, L low, N none or minimal. Levels compare ' + esc(c.label.toLowerCase()) + ' with each other only.</p></div>';
  }

  function viewFamily(cls) {
    var c = CLS[cls], src = L.classes[cls], base = '#/learn/class/' + esc(cls), all = clsDrugs(cls);
    function names(ds) { return ds.map(function (d) { return dlink(d.id, inPNF(d.id)); }).join(', '); }
    var h = '<div class="wrap page lr">' + head('Family map', esc(c.label) + ': ' + c.groups.length + ' groups, ' + all.length + ' drugs.' + (PH ? ' <strong>Bold</strong> = in the PNF.' : ''), base, c.label, src) +
      (src.familyRule ? '<p class="lrshared">' + fmt(src.familyRule) + '</p>' : '');
    c.groups.forEach(function (g) {
      var ds = all.filter(function (d) { return d.group === g.id; }); if (!ds.length) return;
      h += '<section class="lrcard lrcard--tight"><div class="lrsplit"><h2>' + esc(g.short || g.label) + '</h2><span class="lrrow__s">' + ds.length + ' drug' + (ds.length === 1 ? '' : 's') + '</span></div><p>' + names(ds) + '</p>' +
        (src.tags || []).map(function (t) { var td = (t.drugs || []).filter(function (id) { return BY[id] && BY[id].group === g.id; }); return td.length ? '<p class="lrsub"><span>' + esc(t.label) + ':</span> ' + td.map(function (id) { return dlink(id, inPNF(id)); }).join(', ') + '</p>' : ''; }).join('') + '</section>';
    });
    return h + '<div class="lracts"><button type="button" class="btn btn--solid" data-act="drill-family">Drill: which group?</button></div></div>';
  }

  function viewReceptors(cls) {
    var c = CLS[cls], src = L.classes[cls], base = '#/learn/class/' + esc(cls), pool0 = gridPool(cls), srcs = [];
    var rows = (src.receptors || []).map(function (r) {
      (r.sources || []).forEach(function (s) { if (!srcs.some(function (x) { return x.url === s.url; })) srcs.push(s); });
      var ex = r.dim ? pool0.filter(function (d) { return d.profile && d.profile[r.dim] === 'H'; }).slice(0, 3) : [];
      return '<div class="lrrx"><span class="lrrx__a">' + esc(r.target) + '</span><span class="lrrx__b"><span class="lrrx__e">' + esc(r.effect) + (r.dim ? ' <a class="lrtag" href="' + base + '/grid/' + esc(r.dim) + '">' + esc(dimLabel(cls, r.dim)) + '</a>' : '') + '</span>' +
        (r.note ? '<span class="lrrow__s">' + fmt(r.note) + '</span>' : '') + (ex.length ? '<span class="lrrow__s">High: ' + ex.map(function (d) { return dlink(d.id); }).join(', ') + '</span>' : '') + '</span></div>';
    }).join('');
    return '<div class="wrap page lr">' + head('Receptor to effect', 'Each column of the grid has a cause. Learn the cause and the grid stops being a list to memorise.', base, c.label, src) +
      '<section class="lrcard lrcard--table"><div class="lrrx lrrx--h"><span class="lrrx__a">What is blocked</span><span class="lrrx__b">What you see</span></div>' + rows + '</section>' +
      '<div class="lracts"><button type="button" class="btn btn--solid" data-act="drill-rx">Drill: effect to cause</button></div>' + srcList(srcs) + '</div>';
  }

  function viewDepots(cls) {
    var c = CLS[cls], src = L.classes[cls], base = '#/learn/class/' + esc(cls), srcs = [];
    var rows = (src.depots || []).filter(function (x) { return BY[x.drug]; }).map(function (x) {
      (x.sources || []).forEach(function (s) { if (!srcs.some(function (y) { return y.url === s.url; })) srcs.push(s); });
      return '<a class="lrrx lrrx--link" href="#/drugs/d/' + esc(x.drug) + '"><span class="lrrx__a">' + esc(nm(x.drug)) + (x.pnf ? '<br><span class="lrtag">PNF</span>' : '') + '</span><span class="lrrx__b"><span class="lrrx__e">' + fmt(x.every) + '</span><span class="lrrow__s">' + fmt(x.cover) + '</span>' + (x.extra ? '<span class="lrrow__s lrrow__s--warn">' + fmt(x.extra) + '</span>' : '') + '</span></a>';
    }).join('');
    var sa = (src.shortActing || []).filter(function (x) { return BY[x.drug]; });
    return '<div class="wrap page lr">' + head('Depots and forms', 'Long-acting injections: how often they are given and whether the oral drug must continue at the start. Full schedules are on each drug page.', base, c.label, src) +
      '<section class="lrcard lrcard--table"><div class="lrrx lrrx--h"><span class="lrrx__a">Depot</span><span class="lrrx__b">How often, oral cover</span></div>' + rows + '</section>' +
      (sa.length ? '<section class="lrcard lrcard--table"><div class="lrrx lrrx--h"><span class="lrrx__a">Short-acting injection</span><span class="lrrx__b">Use</span></div>' + sa.map(function (x) { return '<a class="lrrx lrrx--link" href="#/drugs/d/' + esc(x.drug) + '"><span class="lrrx__a">' + esc(nm(x.drug)) + '</span><span class="lrrx__b"><span class="lrrow__s">' + fmt(x.text) + '</span></span></a>'; }).join('') + '</section>' : '') +
      '<div class="lracts"><button type="button" class="btn btn--solid" data-act="drill-depot">Drill the intervals</button></div>' + srcList(srcs) + '</div>';
  }

  function effDrugs(id) {
    var dim = EFF_DIM[id], re = EFF_RE[id], h = '', other = [];
    function boxed(d) { return re && (d.boxed || []).some(function (b) { return re.test(b); }); }
    function names(ds) { return ds.map(function (d) { return dlink(d.id) + (boxed(d) ? ' <span class="lrtag lrtag--boxed">Boxed</span>' : ''); }).join(', '); }
    D.classes.forEach(function (c) {
      var ds = clsDrugs(c.id), has = dim && c.profile.some(function (p) { return p[0] === dim; });
      if (!has) { other = other.concat(ds.filter(boxed)); return; }
      var hi = ds.filter(function (d) { return d.profile && d.profile[dim] === 'H'; }), mo = ds.filter(function (d) { return d.profile && d.profile[dim] === 'M'; });
      if (!hi.length && !mo.length) return;
      h += '<h3>' + esc(c.label) + '</h3>' + (hi.length ? '<p>' + V.pips('H', 'Level') + ' <strong>High:</strong> ' + names(hi) + '</p>' : '') + (mo.length ? '<p>' + V.pips('M', 'Level') + ' <strong>Moderate:</strong> ' + names(mo) + '</p>' : '');
    });
    if (other.length) h += '<h3>Other classes with a boxed warning</h3><p>' + names(other) + '</p>';
    return h ? '<section class="lrcard" id="lr-drugs"><div class="lrsplit"><h2>Which drugs, by class</h2><span class="lrrow__s"><span class="lrtag lrtag--boxed">Boxed</span> = boxed warning in the US label</span></div><p class="dnote">Levels compare drugs within one class only.</p>' + h + '</section>' : '';
  }
  var SECS = [['recognise', 'Recognise it'], ['why', 'Why it happens'], ['risk', 'Who is at risk'], ['monitor', 'What to monitor'], ['todo', 'What the labels ask'], ['emergency', 'When it is an emergency']];
  function viewEffect(id) {
    var e = L.effects[id], s = e.sections || {}, nums = (e.numbers || []).filter(function (x) { return !(x.drugs || []).length || x.drugs.some(function (d) { return BY[d]; }); }), srcs = (e.sectionSources || []).slice();
    nums.forEach(function (x) { (x.sources || []).forEach(function (y) { if (!srcs.some(function (z) { return z.url === y.url; })) srcs.push(y); }); });
    var jump = [['lr-num', 'Numbers', nums.length], ['lr-drugs', 'Which drugs', 1]].concat(SECS.map(function (x) { return ['lr-' + x[0], x[1], (s[x[0]] || []).length]; })).filter(function (x) { return x[2]; });
    return '<div class="wrap page lr">' + head(e.title, fmt(e.lead || ''), '#/learn', 'Learn', e) +
      '<nav class="lrchips" aria-label="Jump to">' + jump.map(function (j) { return '<button type="button" class="filter" data-act="jump" data-to="' + j[0] + '">' + esc(j[1]) + '</button>'; }).join('') + '</nav>' +
      (nums.length ? '<section class="lrcard lrcard--table" id="lr-num"><h2>Numbers to know</h2>' + nums.map(function (x) { return '<div class="lrrx"><span class="lrrx__a">' + esc(x.label) + '</span><span class="lrrx__b">' + fmt(x.text) + '</span></div>'; }).join('') + '</section>' : '') +
      effDrugs(id) +
      SECS.map(function (x) { var a = s[x[0]] || []; return a.length ? '<section class="lrcard' + (x[0] === 'emergency' ? ' lrcard--red' : '') + '" id="lr-' + x[0] + '"><h2>' + x[1] + '</h2><ul class="dlist">' + a.map(function (t) { return '<li>' + fmt(t) + '</li>'; }).join('') + '</ul></section>' : ''; }).join('') +
      '<div class="lracts"><button type="button" class="btn btn--solid" data-act="start-eff" data-eff="' + esc(id) + '">Test yourself: 5 questions</button></div>' + srcList(srcs) +
      '<p class="dnote">Follow your hospital’s protocol. A study aid, not a prescribing tool.</p></div>';
  }
  function viewEmerg() {
    T = 'Emergencies';
    return '<div class="wrap page lr lr--narrow"><p class="crumb"><a href="#/learn">' + ICO_BACK + 'Learn</a></p><header class="page__head"><h1 class="lrred">Emergencies</h1><p>The ones you must not miss. Follow your hospital’s protocol.</p></header>' +
      EMERG.map(function (x, i) { var e = L.effects[x[0]];
        return (e ? '<a class="lrem" href="#/learn/effect/' + esc(x[0]) + '">' : '<div class="lrem lrem--soon">') + '<span class="lrem__n">' + (i + 1) + '</span><span class="lrrow__b"><span class="lrrow__t">' + esc(x[1]) + '</span><span class="lrrow__s">' + esc(x[2]) + '</span></span>' + (e ? draftTag(e) || '<span class="lrrow__go" aria-hidden="true">&rsaquo;</span>' : '<span class="lrrow__s">Coming</span>') + (e ? '</a>' : '</div>'); }).join('') +
      '<div class="lracts"><button type="button" class="btn btn--solid" data-act="drill-red">Drill the red set</button></div><p class="dnote">More will be added. A study aid, not a prescribing tool.</p></div>';
  }

  function viewRun() {
    T = 'Learn';
    if (!S) return '<div class="wrap page lr lr--narrow"><p class="crumb"><a href="#/learn">' + ICO_BACK + 'Learn</a></p><div class="empty"><h2>No session in progress</h2><p>Start a lesson or a drill from the Learn page.</p></div></div>';
    var c = S.cfg, it = c.items[S.i], total = c.items.length; T = c.title;
    var h = '<div class="wrap page lr lr--narrow lrrun"><div class="lrsplit lrrun__top"><span>' + esc(c.title) + '</span><span>' + (S.i + 1) + ' of ' + total + '</span></div>' + bar(Math.round(100 * S.i / total));
    if (it.card) {
      var cd = it.card;
      h += '<p class="lrk">Drug deck card</p><p class="lrstem">' + fmt(cd.q).replace(/\n/g, '<br>') + '</p>' + (S.flip
        ? '<section class="lrcard"><p>' + fmt(cd.a).replace(/\n/g, '<br>') + '</p><p class="lrlinks"><a href="#/drugs/d/' + esc(cd.drug) + '">' + esc(nm(cd.drug)) + ' page</a></p></section><div class="drate" role="group" aria-label="How well did you know it?">' + [[1, 'Again'], [2, 'Hard'], [3, 'Good'], [4, 'Easy']].map(function (g) { return '<button type="button" class="btn drate__b drate__b--' + g[0] + '" data-act="rate" data-g="' + g[0] + '">' + g[1] + '<small>' + V.nextLabel(cd.id, g[0]) + '</small></button>'; }).join('') + '</div>'
        : '<div class="lracts"><button type="button" class="btn btn--solid" data-act="flip">Show answer</button></div>');
    } else {
      var q = it.q;
      h += '<p class="lrstem">' + fmt(q.stem) + '</p><div class="lropts" role="group" aria-label="Answers">' + q.options.map(function (o, i) {
        var cl = S.shown ? (i === q.answer ? ' is-ok' : i === S.pick ? ' is-bad' : '') : (i === S.pick ? ' is-pick' : '');
        var tag = S.shown ? (i === q.answer ? 'Correct' : i === S.pick ? 'Your answer' : '') : (i === S.pick ? 'Your answer' : '');
        return '<button type="button" class="lropt' + cl + '" data-act="pick" data-i="' + i + '"' + (S.shown ? ' disabled' : '') + ' aria-pressed="' + (i === S.pick) + '"><span>' + esc(o.t) + '</span>' + (tag ? '<small>' + tag + '</small>' : '') + '</button>';
      }).join('') + '</div>';
      if (!S.shown) {
        if (S.pick != null) h += '<section class="lrcard lrconf"><h2>How sure are you?</h2><p>Asked before the answer shows, so it is honest. A guess goes to your weak spots even when it is right.</p><div class="lracts" role="group" aria-label="How sure are you?"><button type="button" class="btn' + (S.sure === true ? ' btn--solid' : '') + '" data-act="sure" data-v="1" aria-pressed="' + (S.sure === true) + '">Sure</button><button type="button" class="btn' + (S.sure === false ? ' btn--solid' : '') + '" data-act="sure" data-v="0" aria-pressed="' + (S.sure === false) + '">Guess</button></div></section>';
        h += '<div class="lracts"><button type="button" class="btn btn--solid lrwide" data-act="check"' + (S.pick == null || S.sure == null ? ' disabled' : '') + '>Check answer</button></div><p class="dnote">' + (S.pick == null ? 'Pick an answer.' : S.sure == null ? 'Now say how sure you are.' : 'You can change your answer until you check it.') + '</p>';
      } else {
        var last = S.log[S.log.length - 1], right = last.ok, ad = q.options[q.answer].drug;
        h += '<p class="lrverdict ' + (right ? 'is-ok' : 'is-bad') + '" role="status">' + (right ? 'Correct.' : 'Not this time.') + ' You said <strong>' + (last.sure ? 'Sure' : 'Guess') + '</strong>.' + (q.gen ? '' : right && last.sure ? '' : ' Added to your weak spots.') + '</p>' +
          '<section class="lrcard lrwhy"><p class="lrk">Why</p><p>' + fmt(q.why || '') + '</p>' +
          ((q.whyNot || []).some(Boolean) ? '<p class="lrk">Why not the others</p>' + q.options.map(function (o, i) { return i !== q.answer && q.whyNot[i] ? '<p class="lrnot">' + (q.whyNot[i].toLowerCase().indexOf(o.t.toLowerCase()) === 0 ? '' : '<strong>' + esc(o.t) + ':</strong> ') + fmt(q.whyNot[i]) + '</p>' : ''; }).join('') : '') +
          '<p class="lrlinks">' + (ad && BY[ad] ? '<a href="#/drugs/d/' + esc(ad) + '">' + esc(nm(ad)) + ' page</a>' : '') + '</p>' + srcList(q.sources) + '</section>' +
          '<div class="lracts"><button type="button" class="btn btn--solid lrwide" data-act="next">' + (S.i + 1 < total ? 'Next question' : 'See results') + '</button></div>';
      }
    }
    return h + '<p class="dnote lrend"><button type="button" class="link-btn" data-act="end">End this session</button></p></div>';
  }

  function viewResults() {
    T = 'Results';
    if (!R) return '<div class="wrap page lr lr--narrow"><p class="crumb"><a href="#/learn">' + ICO_BACK + 'Learn</a></p><div class="empty"><h2>No results to show</h2><p>Results appear here after a test or drill.</p></div></div>';
    var back = R.back || '#/learn', st = R.st, p = pct(R.s, R.n), miss = R.log.filter(function (x) { return !x.ok; }), lucky = R.log.filter(function (x) { return x.ok && !x.sure && !x.gen; }).length, added = miss.filter(function (x) { return !x.gen; }).length;
    var h = '<div class="wrap page lr lr--narrow"><p class="crumb"><a href="' + back + '">' + ICO_BACK + 'Back</a></p><header class="page__head"><h1>' + esc(R.title) + ': results</h1></header>';
    if (R.n) {
      var pre = R.kind === 'post' && st && st.pre && st.pre.n ? st.pre : null, gain = pre ? p - pct(pre.s, pre.n) : 0;
      h += '<section class="lrcard lrscore"><div class="lrscore__row">' + (pre ? '<div><b>' + pct(pre.s, pre.n) + '%</b><span>Pre-test (' + pre.s + ' of ' + pre.n + ')</span></div><i aria-hidden="true">&rarr;</i>' : '') + '<div><b>' + p + '%</b><span>' + esc(R.kind === 'post' ? 'Post-test' : 'Score') + ' (' + R.s + ' of ' + R.n + ')</span></div></div>' +
        (pre && gain > 0 ? '<p class="lrgain">Up ' + gain + ' points in one sitting</p>' : '') +
        (R.kind === 're' ? '<p class="lrgain' + (st && st.done ? '' : ' lrgain--wait') + '">' + (st && st.done ? 'It held. This class is marked done.' : 'Not yet. The re-test reopens in 3 days.') + '</p>' : '') + '</section>';
      if (miss.length) {
        var seen = {}, rows = '';
        miss.forEach(function (x) { var m = x.mk && R.cls ? mk(R.cls, x.mk) : null, key = m ? x.mk : x.topic; if (seen[key]) return; seen[key] = 1;
          rows += m ? '<a class="lrmiss" href="#/learn/class/' + esc(R.cls) + '/essentials/know/' + m.n + '"><span class="lrrow__t">' + esc(m.p.title || 'Must-know ' + m.n) + '</span><span class="lrrow__s">Must-know point ' + m.n + '</span></a>' : '<div class="lrmiss"><span class="lrrow__t">' + esc(x.topic) + '</span></div>'; });
        h += '<section class="lrcard"><p class="lrk">What you missed (' + miss.length + ')</p>' + rows + '</section>';
      }
      var nx = '';
      if (added) nx += '<p><strong>' + added + ' question' + (added === 1 ? '' : 's') + '</strong> will come back in Mixed 10 until you know ' + (added === 1 ? 'it' : 'them') + '.</p>';
      if (lucky) nx += '<p><strong>' + lucky + ' lucky guess' + (lucky === 1 ? '' : 'es') + '</strong> (right, but you said Guess) went to your weak spots.</p>';
      if (R.kind === 'pre') nx += '<p><strong>Next:</strong> the must-know points. Your pre-test score is only a starting line.</p>';
      if (R.kind === 'post') nx += '<p><strong>Re-test in 3 days:</strong> 5 new questions. The class counts as done only after that.</p>';
      if (nx) h += '<section class="lrcard"><p class="lrk">What happens next</p>' + nx + '</section>';
    }
    if (R.cards) h += '<section class="lrcard"><p>' + R.cards + ' Drug deck card' + (R.cards === 1 ? '' : 's') + ' reviewed.</p></section>';
    return h + '<div class="lracts"><a class="btn btn--solid lrwide" href="' + back + '">' + (R.kind === 'pre' ? 'Go to the must-know points' : 'Continue') + '</a></div></div>';
  }

  function missing() { T = 'Not found'; return '<div class="wrap page lr"><p class="crumb"><a href="#/learn">' + ICO_BACK + 'Learn</a></p><div class="empty"><h2>Not here yet</h2><p>That lesson is not in the app yet.</p></div></div>'; }
  function html(a) {
    var r = a[0] || '';
    if (!r) return viewHub();
    if (r === 'class') {
      if (!L.classes[a[1]] || !CLS[a[1]]) return missing();
      var t = a[2] || '';
      if (!t) return viewClass(a[1]);
      if (t === 'essentials') return viewEss(a[1], a[3], a[4]);
      if (t === 'grid') return viewGrid(a[1], a[3]);
      if (!hasTool(a[1], t)) return missing();
      if (t === 'family') return viewFamily(a[1]);
      if (t === 'receptors') return viewReceptors(a[1]);
      if (t === 'depots') return viewDepots(a[1]);
      return missing();
    }
    if (r === 'effect') return L.effects[a[1]] ? viewEffect(a[1]) : missing();
    if (r === 'emergencies') return viewEmerg();
    if (r === 'run') return viewRun();
    if (r === 'results') return viewResults();
    return missing();
  }

  /* ---------- events ---------- */
  function act(e, a) {
    var b = e.target.closest ? e.target.closest('[data-act]') : null; if (!b) return;
    var k = b.getAttribute('data-act'), cls = a[0] === 'class' ? a[1] : null, p, st;
    if (k === 'pnf') { p = P(); p.pnf = !!b.checked; save(p); rerender(); return; }
    if (e.type !== 'click') return;
    if (k === 'reveal') { b.classList.add('is-open'); b.setAttribute('aria-label', 'Answer shown'); return; }
    if (k === 'jump') { var t = document.getElementById(b.getAttribute('data-to')); if (t) t.scrollIntoView({ behavior: window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' }); return; }
    if (k === 'mixed') return startMixed();
    if (k === 'weak') { var tp = b.getAttribute('data-topic'), w = store.get('learnWeak', {}), r = reg(); return start({ kind: 'drill', title: tp, items: items(shuffle(Object.keys(w).filter(function (id) { return r[id] && w[id].t === tp; }).map(function (id) { return r[id]; }))), back: '#/learn' }); }
    if (k === 'start') return startEss(cls, b.getAttribute('data-kind'));
    if (k === 'skip') { p = P(); cp(p, cls).pre = { s: 0, n: 0, day: today() }; save(p); return rerender(); }
    if (k === 'know') {
      p = P(); st = cp(p, cls); var at = +b.getAttribute('data-at'), id = b.getAttribute('data-mk');
      if (id) st.mk[id] = b.getAttribute('data-got') === '1' ? 1 : 0;
      st.at = Math.max(st.at || 0, at); save(p);
      var to = '#/learn/class/' + cls + '/essentials' + (at <= (L.classes[cls].mustKnow || []).length ? '/know/' + at : '');
      if (location.hash === to) { rerender(); window.scrollTo(0, 0); } else location.hash = to;
      return;
    }
    if (k === 'griddone') { p = P(); cp(p, cls).grid = 1; save(p); location.hash = '#/learn/class/' + cls + '/essentials'; return rerender(); }
    if (k === 'drill') { var dim = b.getAttribute('data-dim'); return start({ kind: 'drill', cls: null, title: dimLabel(cls, dim) + ' drill', items: items(genGrid(cls, dim, 6)), back: '#/learn/class/' + cls + '/grid/' + dim }); }
    if (k === 'drill-family') { var c = CLS[cls]; return start({ kind: 'drill', title: 'Which group?', back: '#/learn/class/' + cls + '/family', items: items(genFrom(gridPool(cls).map(function (d) { return { d: d, why: '' }; }), function (x) { return 'Which group does **' + x.d.name + '** belong to?'; }, function (x) { return x.d.group; }, function (g) { for (var i = 0; i < c.groups.length; i++) if (c.groups[i].id === g) return c.groups[i].short || c.groups[i].label; return g; }, 'Groups: ' + c.label.toLowerCase(), 8)) }); }
    if (k === 'drill-rx') { var rx = L.classes[cls].receptors || []; return start({ kind: 'drill', title: 'Effect to cause', back: '#/learn/class/' + cls + '/receptors', items: items(genFrom(rx.map(function (r) { return { r: r, why: r.note || '' }; }), function (x) { return 'Blocking which target explains **' + x.r.effect.toLowerCase() + '**?'; }, function (x) { return x.r.target; }, null, 'Receptors: ' + CLS[cls].label.toLowerCase(), 6)) }); }
    if (k === 'drill-depot') { var dp = (L.classes[cls].depots || []).filter(function (x) { return BY[x.drug]; }); return start({ kind: 'drill', title: 'Depot intervals', back: '#/learn/class/' + cls + '/depots', items: items(genFrom(dp.map(function (x) { return { x: x, why: x.cover || '' }; }), function (y) { return 'How often is the **' + nm(y.x.drug) + '** depot usually given?'; }, function (y) { return y.x.every; }, null, 'Depots: ' + CLS[cls].label.toLowerCase(), 6)) }); }
    if (k === 'start-eff') { var ef = b.getAttribute('data-eff'); return start({ kind: 'effect', eff: ef, title: L.effects[ef].title, items: items(shuffle(pool(L.effects[ef])).slice(0, 5)), back: '#/learn/effect/' + ef }); }
    if (k === 'drill-red') { var qs = []; EMERG.forEach(function (x) { if (L.effects[x[0]]) qs = qs.concat(pool(L.effects[x[0]])); }); return start({ kind: 'drill', title: 'The red set', items: items(shuffle(qs).slice(0, 8)), back: '#/learn/emergencies' }); }
    if (!S) return;
    if (k === 'pick') { S.pick = +b.getAttribute('data-i'); rerender(); focusAct('sure'); return; }
    if (k === 'sure') { S.sure = b.getAttribute('data-v') === '1'; rerender(); focusAct('check'); return; }
    if (k === 'check') { if (S.pick == null || S.sure == null) return; check(); rerender(); focusAct('next'); return; }
    if (k === 'flip') { S.flip = true; rerender(); return; }
    if (k === 'rate') { V.rate(S.cfg.items[S.i].card.id, +b.getAttribute('data-g')); return next(); }
    if (k === 'next') return next();
    if (k === 'end') { if (S.log.length || S.i) finish(); else { var bk = S.cfg.back || '#/learn'; S = null; location.hash = bk; } }
  }
  function focusAct(k) { var el = document.querySelector('.lr [data-act="' + k + '"]:not([disabled])'); if (el) el.focus({ preventScroll: true }); }
  function next() {
    if (S.i + 1 >= S.cfg.items.length) return finish();
    S.i++; S.pick = null; S.sure = null; S.shown = false; S.flip = false; rerender(); window.scrollTo(0, 0);
  }
  function after(a, again) {
    rerender = again || rerender;
    var root = document.querySelector('.lr'); if (!root) return;
    root.addEventListener('click', function (e) { act(e, a); });
    root.addEventListener('change', function (e) { act(e, a); });
  }

  window.PDLearn = {
    html: html, after: after,
    title: function () { return T; },
    meta: function () { var m = mixed(); return m.total ? m.total + ' to review today' : 'Classes and side effects'; },
    homeCards: function () { return Object.keys(L.classes).length || Object.keys(L.effects).length ? '<div class="lr lr--home">' + todayCard() + emergRow(EMERG.slice(0, 4).map(function (x) { return x[1].replace(' and torsades', '').replace('Neuroleptic malignant syndrome', 'NMS').replace('QT prolongation', 'QT'); }).join(', ')) + '</div>' : ''; },
    index: function () {
      var out = [{ title: 'Learn', text: 'learn lessons class essentials side effects pre-test post-test quiz drill emergencies', href: '#/learn', kind: 'Page' }];
      Object.keys(L.classes).forEach(function (id) { if (CLS[id]) out.push({ title: CLS[id].label + ' essentials', text: 'lesson class comparison grid family map receptor depots must-know boxed warnings ' + CLS[id].label, href: '#/learn/class/' + id, kind: 'Lesson' }); });
      Object.keys(L.effects).forEach(function (id) { out.push({ title: L.effects[id].title, text: 'side effect lesson ' + (L.effects[id].lead || ''), href: '#/learn/effect/' + id, kind: 'Lesson' }); });
      return out;
    }
  };
})();
