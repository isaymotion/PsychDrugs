/* PsychDrugs Learn: class essentials, comparison grid, side-effect pages and one question engine.
   Routes: #/learn, #/learn/class/<cls>[/essentials|grid/<dim>|family|receptors|depots], #/learn/effect/<id>,
   #/learn/emergencies, #/learn/run (the session in progress), #/learn/results, #/learn/notes[/<key>].
   Class parts with their own review status: monitoring, interactions, special (grid columns), cases, mnemonics.
   Content comes from data/learn.js (window.PD_LEARN) and the reviewed, non-historical drugs in data/drugs.js.
   Storage (all under pd:v1:, so the backup covers it): learn (progress), learnSRS (question spacing), learnWeak (weak spots),
   learnNotes ({cls:<id>|drug:<id>|eff:<id>: {t,d}}), learnCards (the user's own cards), learnMine (the user's own mnemonics), learnMnStar (starred mnemonics).
   Flashcards: #/learn/class/<cls>/cards[/<section>], from data/cards.js (window.PD_CARDS), one deck per study guide. Choice cards run
   as questions and recall cards as flip cards in the same engine; both use learnSRS and learnWeak, so missed ones return in Mixed 10.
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
  D.drugs.forEach(function (d) { if (d.status === 'reviewed' && !d.historical && !d.kind) BY[d.id] = d;   /* d.kind: substances of use and drugs still in trials have a page, but no lesson is built from them */ });
  D.classes.forEach(function (c) { CLS[c.id] = c; });
  // a big class is taught in parts: a lesson with `cls` and `groups` behaves like a small class of its own (levels still compare the whole class)
  Object.keys(L.classes).forEach(function (id) {
    var l = L.classes[id], c = CLS[l.cls]; if (!l.cls || !c) return;
    CLS[id] = { id: id, base: c.id, baseLabel: c.label, label: l.label, name: l.label, profile: c.profile, groups: c.groups.filter(function (g) { return l.groups.indexOf(g.id) >= 0; }), also: c.groups.filter(function (g) { return (l.drillAlso || []).indexOf(g.id) >= 0; }) };
  });
  function baseId(cls) { return (CLS[cls] && CLS[cls].base) || cls; }
  function low(cls) { return CLS[cls].name || CLS[cls].label.toLowerCase(); }            // "antipsychotics", "SSRIs and SNRIs"
  function among(cls) { return (CLS[cls].baseLabel || CLS[cls].label).toLowerCase(); }   // the class its levels are relative to
  function lc(t) { return String(t).replace(/\b[A-Z](?=[a-z])/g, function (m) { return m.toLowerCase(); }); }   // lower case, but QTc, CYP, EPS and QRS stay as they are
  function nm(id) { return BY[id] ? BY[id].name : id; }
  function inPNF(id) { return !!(PH && PH.inPNF && PH.inPNF(id)); }
  function clsDrugs(cls) { var c = CLS[cls], b = baseId(cls), gs = c && c.base ? c.groups.map(function (g) { return g.id; }) : null; return D.drugs.filter(function (d) { return BY[d.id] && d.cls === b && (!gs || gs.indexOf(d.group) >= 0); }); }
  function dimLabel(cls, k) { var p = (CLS[cls] && CLS[cls].profile) || []; for (var i = 0; i < p.length; i++) if (p[i][0] === k) return p[i][1].replace(' and metabolic', ''); return k; }
  function dlink(id, bold) { var n = esc(nm(id)); return BY[id] ? '<a href="#/drugs/d/' + esc(id) + '">' + (bold ? '<strong>' + n + '</strong>' : n) + '</a>' : n; }
  var LEVELS = ['H', 'M', 'L', 'N'], LNAME = { H: 'High', M: 'Moderate', L: 'Low', N: 'None or minimal' }, LV = { N: 0, L: 1, M: 2, H: 3 };
  var ABBR = { weight: 'Wt', sedation: 'Sed', eps: 'EPS', prolactin: 'Prl', qtc: 'QT', ach: 'ACh', ortho: 'BP', sexual: 'Sex', overdose: 'OD', interact: 'Int', cognitive: 'Cog', rash: 'Rash', blood: 'Bld', liver: 'Liv', renal: 'Kid', teratogen: 'Preg', dependence: 'Dep', onset: 'Ons', complex: 'Cx', abuse: 'Abu', appetite: 'App', insomnia: 'Ins', cardio: 'CV', resp: 'Resp', gi: 'GI', cardiac: 'HR', burden: 'Mon', bleed: 'Ble', serotonin: 'Ser', psych: 'Psy', ae: 'AE', anticholinergic: 'ACh' };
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
    else if (g === 3) { i = r === 0 ? 2 : r === 1 ? 5 : Math.max(s.i + 1, Math.round(s.i * e)); r++; }
    else { e = e + 0.15; i = r === 0 ? 4 : Math.max(s.i + 2, Math.round(s.i * e * 1.3)); r++; }
    return { i: i, e: Math.round(e * 100) / 100, r: r, l: l, d: today() + i };
  }

  /* ---------- questions ---------- */
  function valid(q) { return q && q.options && q.options.length >= 2 && q.options[q.answer] && q.options.every(function (o) { return !o.drug || BY[o.drug]; }); }
  var PARTS = ['monitoring', 'interactions', 'cases'];
  function classQs(id) { var c = L.classes[id], a = c.questions || []; PARTS.forEach(function (k) { if (c[k]) a = a.concat(c[k].questions || []); }); return a; }
  var REG = null;
  function reg() {
    if (REG) return REG; REG = {};
    Object.keys(L.classes).forEach(function (id) { classQs(id).forEach(function (q) { if (valid(q)) REG[q.id] = q; }); });
    Object.keys(L.effects).forEach(function (id) { (L.effects[id].questions || []).forEach(function (q) { if (valid(q)) REG[q.id] = q; }); });
    Object.keys(CD).forEach(function (cls) { deck(cls).forEach(function (c) {
      var t = 'Flashcards: ' + gsec(cls, c.sec).title;
      if (c.kind === 'choice') { var q = { id: c.id, topic: t, stem: c.stem, options: c.options.map(function (o) { return { t: o }; }), answer: c.answer, why: c.why, whyNot: c.whyNot, sec: c.sec, gcls: cls }; if (valid(q)) REG[c.id] = q; }
      else RC[c.id] = { rc: true, id: c.id, q: c.q, a: c.a, sec: c.sec, gcls: cls, topic: t };
    }); });
    function key(t) { return String(t).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60); }
    Object.keys(L.classes).forEach(function (id) { if (!CLS[id]) return; ((L.classes[id].interactions || {}).pairs || []).forEach(function (p) {
      if ((p.from || []).length && !p.from.some(function (d) { return BY[d]; })) return;
      var k = 'ix:' + id + ':' + key(p.a + ' ' + p.b); RC[k] = { rc: true, ix: id, id: k, q: '**' + p.a + '** + **' + p.b + '**\nWhat happens, and what is done?', a: '**' + DIR[p.dir][0] + '.** ' + p.text, topic: 'Interactions: ' + low(id), from: p.from };
    }); });
    Object.keys(L.effects).forEach(function (id) { var e = L.effects[id]; (e.numbers || []).forEach(function (x) {
      if ((x.drugs || []).length && !x.drugs.some(function (d) { return BY[d]; })) return;
      var k = 'num:' + id + ':' + key(x.label); RC[k] = { rc: true, num: id, id: k, q: '**' + e.title + '**\n' + x.label + ': what are the figures, and whose are they?', a: x.text, topic: 'Numbers: ' + e.title, src: x.sources };
    }); });
    mnAll().forEach(function (x) { var ls = mnLines(x).join('\n'), part = x.letters ? 'each letter' : 'each point';
      RC['mn:' + x.id + ':a'] = { rc: true, mn: x.id, dir: 'a', id: 'mn:' + x.id + ':a', q: '**' + x.title + '**\nWhat is the mnemonic, and what does ' + part + ' stand for?', a: '**' + x.phrase + '**\n' + ls, topic: 'Mnemonics' };
      RC['mn:' + x.id + ':b'] = { rc: true, mn: x.id, dir: 'b', id: 'mn:' + x.id + ':b', q: 'Mnemonic: **' + x.phrase + '**\nWhat is it for, and what does ' + part + ' stand for?', a: '**' + x.title + '**\n' + ls, topic: 'Mnemonics' };
    });
    return REG;
  }
  /* flashcards (data/cards.js): one deck per study guide; a card whose guide section is missing (store build) is left out */
  var CD = (window.PD_CARDS || {}).decks || {}, GDT = window.PD_GUIDE || {}, RC = {};
  function gsec(cls, id) { var g = (GDT.classes || {})[cls], r = null; if (g) g.parts.forEach(function (p) { p.sections.forEach(function (s) { if (s.id === id) r = s; }); }); return r; }
  function deck(cls, sec) { var d = CD[cls]; return d && L.classes[cls] && CLS[cls] ? d.cards.filter(function (c) { return gsec(cls, c.sec) && (!sec || c.sec === sec); }) : []; }
  function itemOf(id) { var r = reg(); return r[id] ? { q: r[id] } : RC[id] ? { card: RC[id] } : null; }
  function secLine(cls, sec) {   // link back to the guide section a card came from, with that section's sources
    var s = gsec(cls, sec); if (!s) return '';
    return '<p class="lrlinks"><a href="#/learn/class/' + esc(cls) + '/guide/' + esc(sec) + '">Read the section: ' + esc(s.title) + '</a></p>' + srcList((s.src || []).map(function (k) { var x = (GDT.src || {})[k]; return x && { label: x[0], url: x[1] }; })) + fromSrc(s.from);
  }
  function cardFoot(cd) { return cd.ix ? '<p class="lrlinks"><a href="#/learn/class/' + esc(cd.ix) + '/interactions">Interactions that matter: ' + esc(low(cd.ix)) + '</a></p>' + fromSrc(cd.from) : cd.num ? '<p class="lrlinks"><a href="#/learn/effect/' + esc(cd.num) + '">' + esc(L.effects[cd.num].title) + '</a></p>' + srcList(cd.src) : cd.mn ? '<p class="lrlinks"><a href="#/learn/mnemonics/one/' + esc(cd.mn) + '">Open this mnemonic</a></p>' : cd.rc ? secLine(cd.gcls, cd.sec) : '<p class="lrlinks">' + (cd.own ? '<a href="#/learn/notes/' + esc(cd.k) + '">My notes: ' + esc(noteName(cd.k)) + '</a>' : '<a href="#/drugs/d/' + esc(cd.drug) + '">' + esc(nm(cd.drug)) + ' page</a>') + '</p>'; }
  function cardSecs(cls) { var by = {}, order = []; deck(cls).forEach(function (c) { if (!by[c.sec]) { by[c.sec] = []; order.push(c.sec); } by[c.sec].push(c); }); return order.map(function (id) { return { id: id, s: gsec(cls, id), cards: by[id] }; }); }
  function cardStat(cards) { var srs = store.get('learnSRS', {}), td = today(), seen = 0, due = 0; cards.forEach(function (c) { var x = srs[c.id]; if (x) { seen++; if (x.d <= td) due++; } }); return { seen: seen, due: due }; }
  function startCards(cls, sec) {
    var cs = deck(cls, sec), srs = store.get('learnSRS', {}), td = today();
    if (!sec) cs = shuffle(cs).sort(function (a, b) { function rank(c) { var x = srs[c.id]; return !x ? 0 : x.d <= td ? 1 : 2; } return rank(a) - rank(b); }).slice(0, 10);   // new cards first, then due ones
    reg(); start({ kind: 'cards', title: sec ? 'Flashcards: ' + gsec(cls, sec).title : 'Flashcards: ' + low(cls), items: shuffle(cs).map(function (c) { return itemOf(c.id); }), back: '#/learn/class/' + cls + '/cards' });
  }
  function pool(src, name) { return (src.questions || []).filter(function (q) { return valid(q) && (!name || q.pool === name); }); }
  function items(qs) { return qs.map(function (q) { return { q: q }; }); }
  function mk(cls, id) { var a = (L.classes[cls] && L.classes[cls].mustKnow) || []; for (var i = 0; i < a.length; i++) if (a[i].id === id) return { p: a[i], n: i + 1 }; return null; }

  /* generated drills: only clear gaps (two levels or more), so no question rests on a judgement call */
  function gridPool(cls) { var all = clsDrugs(cls), f = all.filter(function (d) { return inPNF(d.id); }); return pnfFirst() && f.length >= 4 ? f : all; }
  function genGrid(cls, dim, max) {
    var ds = gridPool(cls).filter(function (d) { return d.profile && d.profile[dim]; }), out = [], lab = lc(dimLabel(cls, dim)), cl = low(cls);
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
        why: '**' + a.name + '** is rated ' + LNAME[a.profile[dim]].toLowerCase() + ' for ' + lab + ' among ' + among(cls) + '.',
        whyNot: opts.map(function (d) { return d === a ? '' : 'Rated ' + LNAME[d.profile[dim]].toLowerCase() + '.'; }) });
    });
    return out;
  }
  function genFrom(list, stemFn, keyFn, labelFn, topic, max, extra) {   // "which label goes with this item?" from a list of {item -> label} pairs
    var labels = []; list.forEach(function (x) { var k = keyFn(x); if (labels.indexOf(k) < 0) labels.push(k); });
    (extra || []).forEach(function (k) { if (labels.indexOf(k) < 0) labels.push(k); });
    if (labels.length < 3) return [];
    return shuffle(list).slice(0, max || 6).map(function (x, n) {
      var right = keyFn(x), opts = shuffle([right].concat(shuffle(labels.filter(function (k) { return k !== right; })).slice(0, 3)));
      return { id: 'g:' + topic + ':' + n, gen: true, topic: topic, stem: stemFn(x), options: opts.map(function (k) { return { t: labelFn ? labelFn(k) : k }; }), answer: opts.indexOf(right), why: x.why || '', whyNot: [] };
    });
  }

  /* ---------- session engine ---------- */
  var S = null, R = null, T = 'Learn', rerender = function () {};
  function start(cfg, exam) {
    cfg.items = (cfg.items || []).filter(Boolean);
    if (!cfg.items.length) { alert('No questions are ready for this yet.'); return; }
    S = { cfg: cfg, i: 0, pick: null, sure: null, shown: false, flip: false, log: [], exam: exam || null };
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
  function ownNext(id, g) { var i = srsNext(store.get('learnSRS', {})[id], g).i; return i === 0 ? 'Today' : i === 1 ? '1 day' : i + ' days'; }
  function ownDue() { var srs = store.get('learnSRS', {}), td = today(); return store.get('learnCards', []).filter(function (c) { return !srs[c.id] || srs[c.id].d <= td; }); }
  function mixed() {
    var r = reg(), srs = store.get('learnSRS', {}), weak = store.get('learnWeak', {}), td = today(), ids = {};
    Object.keys(weak).forEach(function (id) { if (r[id] || RC[id]) ids[id] = 1; });
    Object.keys(srs).forEach(function (id) { if ((r[id] || RC[id]) && srs[id].d <= td) ids[id] = 1; });
    var qs = Object.keys(ids), deck = V.due(), own = ownDue().length;
    return { q: qs, deck: deck, own: own, total: Math.min(10, qs.length + deck + own) };
  }
  function startMixed() {
    var m = mixed(), r = reg(), own = shuffle(ownDue()).slice(0, 4).map(function (c) { return { card: { own: true, id: c.id, q: c.q, a: c.a, k: c.k } }; }), qs = shuffle(m.q).slice(0, 10 - own.length).map(itemOf);
    qs = qs.concat(own);
    var cards = V.dueCards(10 - qs.length).map(function (c) { return { card: c }; });
    start({ kind: 'mixed', title: 'Mixed 10', items: shuffle(qs.concat(cards)), back: '#/learn' });
  }

  /* ---------- quiz one drug: every question, flashcard and mnemonic that names it ---------- */
  var DQ = {}, DQ_ALIAS = { valproate: 'valproate|divalproex|valproic acid', liothyronine: 'liothyronine|T3', dothiepin: 'dosulepin|dothiepin', pipothiazine: 'pipotiazine|pipothiazine', 'sodium-oxybate': 'sodium oxybate|oxybate', kava: 'kava', ginkgo: 'ginkgo', 'omega-3': 'omega-3', hydroxytryptophan: '5-HTP|5-hydroxytryptophan|hydroxytryptophan', 's-adenosylmethionine': 'SAMe|S-adenosyl', 'n-acetylcysteine': 'acetylcysteine', 'st-johns-wort': "St\\.? John[’']?s wort", 'l-methylfolate': 'methylfolate', 'huperzine-a': 'huperzine', 'olanzapine-samidorphan': 'samidorphan', 'phentermine-topiramate': 'phentermine[– /-]+topiramate', 'memantine-donepezil': 'memantine[– /-]+(ER[– /-]+)?donepezil', phenylephrine: 'phenylephrine', 'selegiline-td': 'transdermal selegiline|selegiline patch', nicotine: 'nicotine' };
  function drugRe(d) { var t = DQ_ALIAS[d.id] || d.name.replace(/[.*+?^$()|[\]\\{}]/g, '\\$&'); return new RegExp('(^|[^A-Za-z0-9])(' + t + ')(?![A-Za-z0-9])', 'i'); }
  function drugItems(id) {
    if (DQ[id]) return DQ[id];
    var d = BY[id], r = reg(), re = drugRe(d), out = { q: [], c: [], m: [] };
    Object.keys(r).forEach(function (k) { var q = r[k]; if ((q.from || []).indexOf(id) >= 0 || q.options.some(function (o) { return o.drug === id; }) || re.test(q.stem + ' \n ' + q.options.map(function (o) { return o.t; }).join(' \n ') + ' \n ' + (q.why || ''))) (q.gcls ? out.c : out.q).push(k); });
    Object.keys(RC).forEach(function (k) { var c = RC[k]; if (c.mn) { if (c.dir === 'a' && (mnOne(c.mn).from || []).indexOf(id) >= 0) out.m.push(k); } else if ((c.from || []).indexOf(id) >= 0 || re.test(c.q + ' \n ' + c.a)) out.c.push(k); });
    out.all = out.q.concat(out.c, out.m);
    return (DQ[id] = out);
  }
  function quizPick(id, missed) {   // ten at a time: never-seen first, then due, then the rest
    var it = drugItems(id), srs = store.get('learnSRS', {}), weak = store.get('learnWeak', {}), td = today(), ids = it.all;
    if (missed) ids = ids.filter(function (k) { return weak[k]; });
    return pick10(ids);
  }
  function pick10(ids) { var srs = store.get('learnSRS', {}), td = today(); function rank(k) { var x = srs[k]; return !x ? 0 : x.d <= td ? 1 : 2; } return shuffle(ids).sort(function (a, b) { return rank(a) - rank(b); }).slice(0, 10); }
  var DRILLS = { ix: ['Interaction drill', 'A pair is shown. Say what happens and what is done, then check.', 'pairs from the lessons of every class'], num: ['Numbers drill', 'Onset times, cut-offs and intervals from the side-effect pages.', 'figures from the Numbers to know strips'] };
  function drillIds(kind, scope) { reg(); return Object.keys(RC).filter(function (k) { var v = RC[k][kind]; return v && (!scope || v === scope); }); }
  function startDrill(kind, scope, back) { start({ kind: 'drill', title: DRILLS[kind][0], items: pick10(drillIds(kind, scope)).map(itemOf), back: back || '#/learn/drill/' + kind }); }
  function viewDrill(kind) {
    var d = DRILLS[kind], ids = drillIds(kind), srs = store.get('learnSRS', {}), td = today(), seen = 0, due = 0;
    ids.forEach(function (k) { if (srs[k]) { seen++; if (srs[k].d <= td) due++; } });
    return '<div class="wrap page lr lr--narrow">' + head(d[0], d[1], '#/learn', 'Learn') +
      '<section class="lrcard"><p><strong>' + ids.length + ' ' + d[2] + '.</strong></p><p class="lrk">' + seen + ' of ' + ids.length + ' seen' + (due ? ', ' + due + ' due again' : '') + '</p>' + bar(pct(seen, ids.length)) +
      '<div class="lracts"><button type="button" class="btn btn--solid" data-act="rdrill" data-kind="' + kind + '">Start 10</button></div></section>' +
      '<p class="dnote">Say the answer in your head, tap Show answer, then rate yourself. New ones come first; the ones you miss come back in Mixed 10.</p></div>';
  }
  function viewQuiz(id) {
    var d = BY[id], it = drugItems(id), srs = store.get('learnSRS', {}), weak = store.get('learnWeak', {}), td = today(), seen = 0, due = 0, miss = 0;
    it.all.forEach(function (k) { if (srs[k]) { seen++; if (srs[k].d <= td) due++; } if (weak[k]) miss++; });
    function n(a, one, many) { return a + ' ' + (a === 1 ? one : many); }
    var parts = [it.q.length ? n(it.q.length, 'lesson question', 'lesson questions') : '', it.c.length ? n(it.c.length, 'flashcard', 'flashcards') : '', it.m.length ? n(it.m.length, 'mnemonic', 'mnemonics') : ''].filter(Boolean);
    return '<div class="wrap page lr lr--narrow">' + head('Quiz: ' + d.name, 'Everything in Learn that names this drug.', '#/drugs/d/' + esc(id), d.name) +
      (it.all.length ? '<section class="lrcard"><p><strong>' + parts.join(', ') + '.</strong></p><p class="lrk">' + seen + ' of ' + it.all.length + ' seen' + (due ? ', ' + due + ' due again' : '') + (miss ? ', ' + miss + ' missed or guessed' : '') + '</p>' + bar(pct(seen, it.all.length)) +
        '<div class="lracts"><button type="button" class="btn btn--solid" data-act="quiz" data-drug="' + esc(id) + '">Start ' + Math.min(10, it.all.length) + '</button>' + (miss ? '<button type="button" class="btn" data-act="quiz" data-drug="' + esc(id) + '" data-missed="1">Only the ' + miss + ' I missed</button>' : '') + '</div></section>' +
        '<p class="dnote">New ones come first, then the ones that are due. A question is listed here when it names ' + esc(d.name) + ', so some are mainly about a neighbouring drug.</p>'
        : '<div class="empty"><h2>Nothing yet</h2><p>No lesson question or flashcard names this drug yet.</p></div>') +
      '<p class="lrlinks"><a href="#/drugs/deck/drug-' + esc(id) + '">Drill the cards made from its own page</a></p></div>';
  }

  /* ---------- progress map: every class and side-effect page on one screen ---------- */
  function viewProgress() {
    var p = P(), r = reg(), srs = store.get('learnSRS', {}), weak = store.get('learnWeak', {}), td = today(), ids = Object.keys(L.classes).filter(function (id) { return CLS[id]; }), ownerOf = {};
    ids.forEach(function (id) { classQs(id).forEach(function (q) { ownerOf[q.id] = id; }); });
    Object.keys(r).forEach(function (k) { if (r[k].gcls) ownerOf[k] = r[k].gcls; });
    Object.keys(RC).forEach(function (k) { var c = RC[k]; if (c.gcls || c.ix) ownerOf[k] = c.gcls || c.ix; });
    var wk = {}, du = {}; Object.keys(weak).forEach(function (k) { var o = ownerOf[k]; if (o) wk[o] = (wk[o] || 0) + 1; });
    Object.keys(srs).forEach(function (k) { var o = ownerOf[k]; if (o && srs[k].d <= td) du[o] = (du[o] || 0) + 1; });
    function tag(t, c) { return ' <span class="lrtag lrtag--' + c + '">' + t + '</span>'; }
    var done = 0, rows = ids.map(function (id) {
      var e = essState(id), cards = deck(id), cs = cardStat(cards), st = p.c[id] || {}, started = !!st.pre || cs.seen > 0 || !!st.exam, part = [];
      var pc = Math.round(cards.length ? e.pct * 0.5 + 50 * cs.seen / cards.length : e.pct);
      if (e.step === 6) done++;
      part.push(e.step === 6 ? 'Lesson done' : st.pre ? 'Lesson step ' + Math.min(5, e.step) + ' of 5' : 'Lesson not started');
      if (cards.length) part.push('cards ' + cs.seen + ' of ' + cards.length);
      if (st.exam) part.push('exam ' + pct(st.exam.s, st.exam.n) + '%');
      return '<a class="lrprog lrprog--go" href="#/learn/class/' + esc(id) + '"><span class="lrrow__t">' + esc(CLS[id].label) + (wk[id] ? tag(wk[id] + ' weak', 'boxed') : '') + (du[id] ? tag(du[id] + ' due', 'draft') : '') + (!started ? tag('New', 'draft') : '') + '</span><span class="lrrow__s">' + esc(part.join(' · ')) + '</span>' + bar(pc) + '</a>';
    }).join('');
    var ef = Object.keys(L.effects), efDone = 0, erows = ef.map(function (id) { var x = p.e[id]; if (x) efDone++; return '<a class="lrprog lrprog--go" href="#/learn/effect/' + esc(id) + '"><span class="lrrow__t">' + esc(L.effects[id].title) + '</span><span class="lrrow__s">' + (x ? 'Quiz ' + x.s + ' of ' + x.n : 'Quiz not taken') + '</span>' + bar(x ? pct(x.s, x.n) : 0) + '</a>'; }).join('');
    var m = mixed();
    return '<div class="wrap page lr lr--narrow">' + head('My progress', 'Every class and side-effect page on one screen.', '#/learn', 'Learn') +
      '<section class="lrcard lrscore"><div class="lrscore__row"><div><b>' + done + '/' + ids.length + '</b><span>lessons done</span></div><div><b>' + efDone + '/' + ef.length + '</b><span>side-effect quizzes</span></div><div><b>' + m.total + '</b><span>to review today</span></div></div>' + (p.mock ? '<p class="lrk">Last mock exam: ' + pct(p.mock.s, p.mock.n) + '%' + (p.mock.low ? '. Weakest: ' + esc(p.mock.low) : '') + '</p>' : '') + (m.total ? '<div class="lracts"><button type="button" class="btn btn--solid" data-act="mixed">Start Mixed ' + m.total + '</button></div>' : '') + '</section>' +
      label('Classes') + rows + label('Side effects and emergencies') + erows +
      '<p class="dnote">The bar counts the lesson steps and the flashcards you have seen. <strong>Weak</strong> = missed or guessed. <strong>Due</strong> = ready to review again.</p></div>';
  }

  /* ---------- report a problem: kept on the device until the user sends it ---------- */
  function reports() { return store.get('learnReports', []); }
  function repBox(id, text) {
    var done = reports().some(function (r) { return r.id === id; });
    return '<details class="lrsrc lrrep"><summary>' + (done ? 'Reported. Add another note' : 'Report a problem') + '</summary><p>Wrong answer, unclear wording, out of date? Say what is wrong.</p><textarea class="lrrep__t" rows="3" aria-label="What is wrong" maxlength="600"></textarea><div class="lracts"><button type="button" class="btn btn--small" data-act="report" data-id="' + esc(id) + '" data-text="' + esc(String(text || '').replace(/\*\*/g, '').replace(/\s+/g, ' ').slice(0, 140)) + '">Save report</button></div><p class="dnote" role="status"></p></details>';
  }
  function repText() {
    var v = (window.APP_META || {}).version || '';
    return 'PsychDrugs ' + v + ': reports from Learn\n\n' + reports().map(function (r, i) { return (i + 1) + '. [' + r.id + '] ' + r.t + '\n   ' + (r.note || '(no note)') + '\n   v' + r.v + ', ' + r.on; }).join('\n\n');
  }
  function viewReports() {
    var a = reports();
    return '<div class="wrap page lr lr--narrow">' + head('My reports', 'Problems you flagged in questions and cards.', '#/learn', 'Learn') +
      (a.length ? '<section class="lrcard"><p>Reports stay on this device until you send them. Nothing is sent by itself.</p><div class="lracts"><a class="btn btn--solid" href="mailto:isaymotion@gmail.com?subject=' + encodeURIComponent('PsychDrugs: ' + a.length + ' report' + (a.length === 1 ? '' : 's')) + '&body=' + encodeURIComponent(repText().slice(0, 1800)) + '">Email to the author</a><button type="button" class="btn" data-act="rep-copy">Copy all</button></div><p class="dnote" role="status" id="lr-repmsg"></p><textarea id="lr-repout" class="lrrep__t" rows="4" readonly hidden></textarea></section>' +
        a.map(function (r, i) { return '<section class="lrcard lrcard--tight"><p class="lrk">' + esc(r.on) + ' · v' + esc(r.v) + '</p><p><strong>' + esc(r.t) + '</strong></p><p>' + esc(r.note || '(no note)') + '</p><div class="lracts"><button type="button" class="btn btn--small" data-act="rep-del" data-i="' + i + '">Remove</button></div></section>'; }).join('')
        : '<div class="empty"><h2>No reports</h2><p>After you answer a question or turn a card, tap <strong>Report a problem</strong> under it.</p></div>') + '</div>';
  }

  /* ---------- mock exam: every class in one timed paper ---------- */
  var MOCK_N = 50, MOCK_MIN = 50;
  function mockItems() {
    var out = [], grp = [], seen = {}, r = reg(), ids = Object.keys(L.classes).filter(function (id) { return CLS[id]; }), ef = Object.keys(L.effects);
    function add(q, g) { if (!q || seen[q.stem] || out.length >= MOCK_N) return 0; seen[q.stem] = 1; out.push(q); grp.push(g); return 1; }
    var per = ids.length ? Math.max(1, Math.floor((MOCK_N - Math.min(8, ef.length ? 8 : 0)) / ids.length)) : 0, cardsBy = {};
    Object.keys(r).forEach(function (k) { var q = r[k]; if (q.gcls) (cardsBy[q.gcls] = cardsBy[q.gcls] || []).push(q); });
    ids.forEach(function (id) {
      var own = shuffle(classQs(id).filter(function (q) { return valid(q) && q.pool !== 'retest'; })), cards = shuffle(cardsBy[id] || []), got = 0, lab = CLS[id].label;
      if (cards.length && per > 1) got += add(cards.shift(), lab);   // one flashcard from the guide, the rest from the lesson
      while (got < per && own.length) got += add(own.shift(), lab);
      while (got < per && cards.length) got += add(cards.shift(), lab);
    });
    var eq = []; ef.forEach(function (id) { eq = eq.concat(pool(L.effects[id])); });
    shuffle(eq).forEach(function (q) { add(q, 'Side effects and emergencies'); });
    var rest = shuffle(Object.keys(r).filter(function (k) { return r[k].gcls && CLS[r[k].gcls]; }));   // top up from the flashcards
    while (out.length < MOCK_N && rest.length) { var q = r[rest.shift()]; add(q, CLS[q.gcls].label); }
    var order = shuffle(out.map(function (_, i) { return i; }));
    return { items: order.map(function (i) { return { q: out[i] }; }), grp: order.map(function (i) { return grp[i]; }) };
  }
  function viewMock() {
    var on = S && S.exam && S.cfg.kind === 'mock', last = P().mock, n = Object.keys(L.classes).filter(function (id) { return CLS[id]; }).length;
    return '<div class="wrap page lr lr--narrow">' + head('Mock exam', MOCK_N + ' questions in ' + MOCK_MIN + ' minutes, from every class.', '#/learn', 'Learn') +
      '<section class="lrcard"><p>A mixed paper from all ' + n + ' lessons, their study guides and the side-effect pages. No feedback during the exam. You can go back, change an answer and flag a question.</p><p>At the end you get your score <strong>by class</strong>, weakest first, with every answer and its reason.</p>' +
      (last ? '<p class="lrk">Last time: ' + last.s + ' of ' + last.n + ' (' + pct(last.s, last.n) + '%)' + (last.low ? '. Weakest: ' + esc(last.low) : '') + '</p>' : '') +
      '<div class="lracts">' + (on ? '<a class="btn btn--solid" href="#/learn/run">Go back to the exam</a>' : '<button type="button" class="btn btn--solid" data-act="mock">Start the mock exam</button>') + '</div></section><p class="dnote">Closing the app ends the exam without a score. Missed questions come back in Mixed 10. The paper is different each time.</p></div>';
  }

  /* ---------- small renderers ---------- */
  var ICO_BACK = '<svg class="crumb__ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  function draftTag(src) { return src && src.status !== 'reviewed' ? ' <span class="lrtag lrtag--draft" title="Waiting for review">Draft</span>' : ''; }
  function head(title, sub, href, label, src) {
    T = title;
    return '<p class="crumb"><a href="' + href + '">' + ICO_BACK + esc(label) + '</a></p><header class="page__head"><h1>' + esc(title) + draftTag(src) + '</h1>' + (sub ? '<p>' + sub + '</p>' : '') + '</header>';
  }
  function bar(p) { return '<span class="lrbar" role="img" aria-label="' + p + ' percent"><i style="width:' + Math.max(0, Math.min(100, p)) + '%"></i></span>'; }
  function hubLabel(id, t, n) { return '<h2 class="lrlabel lrlabel--sec" id="' + id + '">' + esc(t) + (n ? ' <span class="lrcount">' + n + '</span>' : '') + '</h2>'; }
  function label(t, right) { return '<h2 class="lrlabel">' + esc(t) + (right || '') + '</h2>'; }
  function rowLink(href, title, sub, cls) { return '<a class="lrrow' + (cls ? ' ' + cls : '') + '" href="' + href + '"><span class="lrrow__b"><span class="lrrow__t">' + title + '</span>' + (sub ? '<span class="lrrow__s">' + esc(sub) + '</span>' : '') + '</span><span class="lrrow__go" aria-hidden="true">&rsaquo;</span></a>'; }
  function soonRow(title, sub) { return '<div class="lrrow lrrow--soon"><span class="lrrow__b"><span class="lrrow__t">' + esc(title) + '</span><span class="lrrow__s">' + esc(sub || 'Coming') + '</span></span></div>'; }
  function srcList(a) {
    a = (a || []).filter(function (s) { return s && s.url; });
    return a.length ? '<details class="lrsrc"><summary>Sources: ' + a.length + '</summary><ul>' + a.map(function (s) { return '<li><a href="' + esc(s.url) + '" target="_blank" rel="noopener">' + esc(s.label || s.url) + '</a></li>'; }).join('') + '</ul></details>' : '';
  }
  function fromSrc(ids) {   // the reviewed entries behind a line, with the sources those entries list
    var u = []; (ids || []).forEach(function (id) { if (BY[id] && u.indexOf(id) < 0) u.push(id); });
    if (!u.length) return '';
    return '<details class="lrsrc"><summary>From ' + u.length + ' drug entr' + (u.length === 1 ? 'y' : 'ies') + '</summary><ul>' + u.map(function (id) { return '<li>' + dlink(id, true) + ': ' + (BY[id].sources || []).filter(function (x) { return x.url; }).map(function (x) { return '<a href="' + esc(x.url) + '" target="_blank" rel="noopener">' + esc(x.label || x.url) + '</a>'; }).join('; ') + '</li>'; }).join('') + '</ul></details>';
  }
  function emergRow(sub) { return '<a class="lremerg" href="#/learn/emergencies"><span class="lrrow__b"><span class="lremerg__t">Emergencies</span><span class="lrrow__s">' + esc(sub) + '</span></span><span class="lremerg__go">Open</span></a>'; }
  function todayCard() {
    var m = mixed();
    if (!m.total) return '';
    var parts = []; if (m.own) parts.push(m.own + (m.own === 1 ? ' card of your own' : ' cards of your own')); if (m.deck) parts.push('your ' + m.deck + ' due Deck card' + (m.deck === 1 ? '' : 's')); if (m.q.length) parts.push(m.q.length + ' weak spot' + (m.q.length === 1 ? '' : 's') + ' and missed question' + (m.q.length === 1 ? '' : 's'));
    return '<button type="button" class="lrtoday" data-act="mixed"><span class="lrtoday__n">' + m.total + '</span><span class="lrrow__b"><span class="lrtoday__k">Today, one queue</span><span class="lrtoday__t">Mixed ' + m.total + '</span><span class="lrrow__s">' + esc(parts.join(' plus ').replace(/^y/, 'Y')) + '</span></span><span class="lrtoday__go">Start</span></button>';
  }
  var EMERG = [['qt', 'QT prolongation and torsades', 'Fainting or palpitations on a QT-prolonging drug'], ['nms', 'Neuroleptic malignant syndrome', 'Fever and rigidity on a dopamine blocker'], ['serotonin', 'Serotonin syndrome', 'Clonus and agitation on a serotonergic drug'], ['clozapine-fever', 'Clozapine and fever', 'Fever on clozapine: infection and the neutrophil count'], ['lithium', 'Lithium toxicity', 'Signs, causes and what to check']];
  var EFFECTS = [['qt', 'QT prolongation'], ['eps', 'EPS and akathisia'], ['weight', 'Weight and metabolic effects'], ['td', 'Tardive dyskinesia'], ['ach', 'Anticholinergic burden'], ['sodium', 'Low sodium'], ['blood', 'Blood problems'], ['rash', 'Serious rash'], ['sexual', 'Sexual side effects and priapism'], ['prolactin', 'Raised prolactin'], ['sedation', 'Sedation and breathing'], ['withdrawal', 'Withdrawal and stopping'], ['pregnancy', 'Pregnancy risk'], ['liver', 'Liver'], ['ortho', 'Dizziness on standing'], ['seizures', 'Seizures']];
  var EFF_DIM = { qt: 'qtc', eps: 'eps', weight: 'weight', ach: ['ach', 'anticholinergic'], blood: 'blood', rash: 'rash' }, EFF_RE = { qt: /QT|torsad/i };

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
    var p = P(), cl = Object.keys(L.classes).filter(function (id) { return CLS[id]; }), ef = Object.keys(L.effects), started = Object.keys(p.c).length || Object.keys(p.e).length || mixed().total;
    T = 'Learn';
    var h = '<div class="wrap page lr"><header class="page__head"><h1>Learn</h1><p>Short lessons that test you first, then teach.</p></header>';
    if (!started && cl.length) {
      var c0 = cl[0];
      h += '<section class="lrcard lrcard--start"><p class="lrk lrk--acc">Start here</p><h2>' + esc(CLS[c0].label) + ' essentials' + draftTag(L.classes[c0]) + '</h2><p>About 10 minutes: a pre-test, the must-know points, the comparison grid, then a post-test.</p>' +
        '<a class="btn btn--solid" href="#/learn/class/' + esc(c0) + '/essentials">Start the pre-test</a></section>';
    } else {
      h += todayCard();
    }
    if (mnAll().length) h += rowLink('#/learn/mnemonics', 'Mnemonics' + draftTag(MN), mnAll().length + ' memory hooks, by class, topic or drug');
    var gl = GU ? GU.list().filter(function (id) { return CLS[id]; }) : [];
    /* One list at a time: four tabs (classes, study guides, side effects, my study). Each lesson is one row; its tools are on the class page. */
    var tabs = [['classes', 'Classes'], ['guides', 'Guides'], ['effects', 'Side effects'], ['mine', 'My study']].filter(function (t) { return t[0] !== 'guides' || gl.length; });
    var cur = store.get('learnTab', 'classes'); if (!tabs.some(function (t) { return t[0] === cur; })) cur = 'classes';
    h += '<div class="lrtabs" role="tablist" aria-label="Parts of Learn">' + tabs.map(function (t) { return '<button type="button" role="tab" id="lrtab-' + t[0] + '" class="lrtab" data-act="tab" data-tab="' + t[0] + '" aria-controls="lrpanel-' + t[0] + '" aria-selected="' + (t[0] === cur) + '"' + (t[0] === cur ? '' : ' tabindex="-1"') + '>' + t[1] + '</button>'; }).join('') + '</div>';
    function panel(id, body) { return '<section class="lrpanel" role="tabpanel" id="lrpanel-' + id + '" aria-labelledby="lrtab-' + id + '"' + (id === cur ? '' : ' hidden') + '>' + body + '</section>'; }
    function lessonRow(id) {
      var e = essState(id);
      return '<a class="lrprog lrprog--go" href="#/learn/class/' + esc(id) + '"><span class="lrrow__t">' + esc(CLS[id].label) + draftTag(L.classes[id]) + '</span><span class="lrrow__s">' + esc(e.text) + (GU && GU.has(id) ? ' Has a study guide.' : '') + '</span>' + bar(e.pct) + '</a>';
    }
    function coming(list) { return list.length ? '<p class="lrnote lrnote--soon"><b>Coming next:</b> ' + esc(list.join(', ')) + '.</p>' : ''; }
    var body = '<p class="lrnote">Tap a class for its lesson, study guide, comparison table and exam.</p>', restC = [];
    D.classes.forEach(function (c) {
      if (L.classes[c.id]) { body += lessonRow(c.id); return; }
      var part = cl.filter(function (id) { return CLS[id].base === c.id; }), got = [];
      part.forEach(function (id) { got = got.concat(L.classes[id].groups); });
      if (!D.drugs.some(function (d) { return d.cls === c.id && !d.kind; })) return;   /* a class of d.kind entries only (substances of use) gets no lesson */
      if (!part.length) { restC.push(c.label.toLowerCase()); return; }
      var left = c.groups.filter(function (g) { return got.indexOf(g.id) < 0; });
      body += '<h2 class="lrsubh">' + esc(c.label) + '</h2>' + part.map(lessonRow).join('');
      if (left.length) restC.unshift('the other ' + c.label.toLowerCase());
    });
    h += panel('classes', body + coming(restC));
    if (gl.length) h += panel('guides', '<p class="lrnote">One chapter to read for each class. They are also in the menu.</p>' + gl.map(guideRow).join('') + coming(cl.filter(function (id) { return !GU.has(id); }).map(function (id) { return CLS[id].label; })));
    h += panel('effects', emergRow('The ones you must not miss') + ef.map(function (id) { var e = L.effects[id], s = p.e[id]; return '<a class="lrprog lrprog--go" href="#/learn/effect/' + esc(id) + '"><span class="lrrow__t">' + esc(e.title) + draftTag(e) + '</span><span class="lrrow__s">' + (s ? s.s + ' of ' + s.n + ' correct' : 'Not started') + '</span>' + bar(s ? pct(s.s, s.n) : 0) + '</a>'; }).join('') +
      coming(EFFECTS.filter(function (e) { return !L.effects[e[0]]; }).map(function (e) { return e[1]; })));
    var weak = store.get('learnWeak', {}), topics = {}; Object.keys(weak).forEach(function (id) { if (reg()[id] || RC[id]) topics[weak[id].t] = (topics[weak[id].t] || 0) + 1; });
    var tk = Object.keys(topics);
    h += panel('mine', (tk.length ? '<div>' + label('My weak spots') + '<div class="lrchips">' + tk.slice(0, 8).map(function (t) { return '<button type="button" class="filter" data-act="weak" data-topic="' + esc(t) + '">' + esc(t) + (topics[t] > 1 ? ' <small>' + topics[t] + '</small>' : '') + '</button>'; }).join('') + '</div></div>' : '<p class="lrnote">Questions you miss or guess are collected here as weak spots.</p>') +
      rowLink('#/learn/progress', 'My progress', 'Every class and side-effect page on one screen') +
      rowLink('#/learn/mock', 'Mock exam', MOCK_N + ' questions from every class, timed' + (p.mock ? '. Last time ' + pct(p.mock.s, p.mock.n) + '%' : '')) +
      rowLink('#/learn/drill/ix', 'Interaction drill', 'Say what happens when two drugs meet') +
      (drillIds('num').length ? rowLink('#/learn/drill/num', 'Numbers drill', 'Onset times, cut-offs and intervals') : '') +
      rowLink('#/learn/notes', 'My notes', 'Your own notes and cards') +
      (reports().length ? rowLink('#/learn/reports', 'My reports', reports().length + ' problem' + (reports().length === 1 ? '' : 's') + ' flagged, not sent yet') : '') +
      (PH ? '<label class="lrtoggle"><input type="checkbox" data-act="pnf"' + (pnfFirst() ? ' checked' : '') + '><span><span class="lrrow__t">Philippine formulary first</span><span class="lrrow__s">Drills and grids use PNF drugs before the rest</span></span></label>' : ''));
    return h + '<p class="dnote">' + (/lrtag--draft/.test(h) ? 'Lessons marked Draft are waiting for review. ' : '') + 'A study aid, not a prescribing tool.</p></div>';
  }

  var TOOLS = [['family', 'Family map', 'tree'], ['receptors', 'Receptor to effect', 'link'], ['grid', 'Compared', 'cmp'], ['depots', 'Depots and forms', 'inj'], ['monitoring', 'Monitoring timeline', 'clock'], ['interactions', 'Interactions that matter', 'swap'], ['cases', 'Which profile fits?', 'user'], ['names', 'Name drill', 'tag'], ['mnemonics', 'Mnemonics', 'bulb'], ['exam', 'Exam mode', 'exam'], ['notes', 'My notes', 'pen'], ['sheet', 'Printable sheet', 'exam']];
  var SOON = [];
  var TICO = { tree: '<path d="M12 4v6M6 14v-4h12v4M6 14v4M12 10v8M18 14v4"/>', link: '<path d="M10 14a4 4 0 0 0 6 0l3-3a4 4 0 0 0-6-6l-1 1M14 10a4 4 0 0 0-6 0l-3 3a4 4 0 0 0 6 6l1-1"/>', cmp: '<path d="M12 3v18M4 7h5v10H4zM15 7h5v10h-5z"/>', inj: '<path d="M18 3l3 3M19.5 4.5L16 8M14 6l4 4-8 8H6v-4zM6 18l-3 3M10 10l2 2"/>', clock: '<circle cx="12" cy="12" r="8"/><path d="M12 8v4l3 2"/>', swap: '<path d="M4 8h14M14 4l4 4-4 4M20 16H6M10 12l-4 4 4 4"/>', user: '<circle cx="12" cy="8" r="4"/><path d="M4 20c1-4 4-6 8-6s7 2 8 6"/>', tag: '<path d="M4 12V4h8l8 8-8 8z"/><path d="M8 8h.01"/>', bulb: '<path d="M9 18h6M10 21h4M8 14a6 6 0 1 1 8 0c-1 1-1 2-1 2H9s0-1-1-2z"/>', exam: '<path d="M6 3h12v18H6zM9 8h6M9 12h6M9 16h3"/>', pen: '<path d="M4 20l1-4L16 5l3 3L8 19z"/>' };
  function tico(k) { return '<span class="lrtile__i"><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + TICO[k] + '</svg></span>'; }
  function toolSub(cls, k) {
    var src = L.classes[cls], c = CLS[cls];
    if (k === 'family') return c.groups.length + ' groups, ' + clsDrugs(cls).length + ' drugs';
    if (k === 'receptors') return 'Why the grid looks so';
    if (k === 'grid') return c.profile.length + ' side effects';
    if (k === 'monitoring') return src.monitoring.tracks.length + ' schedules';
    if (k === 'interactions') return src.interactions.pairs.length + ' pairs';
    if (k === 'cases') { var cn = src.cases.questions.filter(valid).length; return cn + (cn === 1 ? ' short case' : ' short cases'); }
    if (k === 'names') return 'Brand, generic, group';
    if (k === 'mnemonics') { var mine = (store.get('learnMine', {})[cls] || []).length; return mnOf(cls).length + (mine ? ' and ' + mine + ' of yours' : ' to learn'); }
    if (k === 'sheet') return CLS[cls].base ? 'All ' + among(cls) : 'Print or save as PDF';
    if (k === 'exam') return EXAM_N + ' questions, timed';
    if (k === 'notes') return store.get('learnNotes', {})['cls:' + cls] ? 'Saved' : 'Add your own';
    return (src.depots || []).filter(function (x) { return BY[x.drug]; }).length + ' depots';
  }
  function hasTool(cls, k) { var s = L.classes[cls]; return k === 'family' || k === 'grid' || (k === 'receptors' && (s.receptors || []).length) || (k === 'depots' && (s.depots || []).length) || k === 'names' || k === 'exam' || k === 'notes' || (k === 'sheet' && window.PDLib) || (['monitoring', 'interactions', 'cases', 'mnemonics'].indexOf(k) >= 0 && s[k]); }
  var GU = window.PDGuide;
  function guideRow(cls) { return '<a class="lrprog" href="#/learn/class/' + esc(cls) + '/guide"><span class="lrrow__t">' + esc(GU.label(cls)) + ' study guide' + (GU.draft(cls) ? ' <span class="lrtag lrtag--draft">Draft</span>' : '') + '</span><span class="lrrow__s">' + esc(GU.sub(cls)) + '</span>' + bar(GU.pct(cls)) + '</a>'; }
  function viewClass(cls) {
    var src = L.classes[cls], e = essState(cls), base = '#/learn/class/' + esc(cls);
    return '<div class="wrap page lr">' + head(CLS[cls].label, '', '#/learn', 'Learn', src) +
      '<section class="lrcard lrcard--start"><div class="lrsplit"><h2>Essentials</h2><span class="lrrow__s">' + (e.step > 5 ? 'Done' : 'Step ' + e.step + ' of 5') + '</span></div><p>' + esc(e.text) + '</p>' + bar(e.pct) +
      '<a class="btn btn--solid" href="' + base + '/essentials">' + esc(e.go) + '</a></section>' +
      (GU && GU.has(cls) ? label('Read it') + guideRow(cls) + (deck(cls).length ? rowLink(base + '/cards', 'Flashcards' + draftTag(CD[cls]), deck(cls).length + ' cards from the study guide, section by section') : '') : '') + label('Study this class') + '<div class="lrtiles">' + TOOLS.filter(function (t) { return hasTool(cls, t[0]); }).map(function (t) {
        return '<a class="lrtile" href="' + (t[0] === 'notes' ? '#/learn/notes/cls:' + esc(cls) : t[0] === 'sheet' ? '#/library/cheat/' + esc(baseId(cls)) : base + '/' + t[0]) + '">' + tico(t[2]) + '<span class="lrrow__b"><span class="lrtile__t">' + t[1] + (src[t[0]] && src[t[0]].status ? draftTag(src[t[0]]) : '') + '</span><span class="lrtile__s">' + esc(toolSub(cls, t[0])) + '</span></span></a>';
      }).join('') + SOON.map(function (t) { return '<div class="lrtile lrtile--soon">' + tico('clock') + '<span class="lrrow__b"><span class="lrtile__t">' + t + '</span><span class="lrtile__s">Coming</span></span></div>'; }).join('') + '</div>' +
      '<p class="dnote"><a href="#/drugs/deck/cls-' + esc(baseId(cls)) + '">Drug deck for ' + (CLS[cls].base ? 'all ' + esc(among(cls)) : 'this class') + '</a></p></div>';
  }

  function viewCards(cls, sec) {
    var d = CD[cls], list = cardSecs(cls).filter(function (x) { return !sec || x.id === sec; }), base = '#/learn/class/' + esc(cls), all = deck(cls), st = cardStat(all);
    var h = '<div class="wrap page lr lr--narrow">' + head('Flashcards', esc(CLS[cls].label) + ' study guide', sec ? base + '/cards' : base, sec ? 'All flashcards' : CLS[cls].label, d) +
      '<section class="lrcard"><p>Each card comes from one section of the study guide. Some ask you to say the answer aloud. Others give four choices, and every wrong choice is explained. Cards you miss come back in <strong>Mixed 10</strong>.</p>' +
      (sec ? '' : '<div class="lracts"><button type="button" class="btn btn--solid" data-act="cards" data-sec="">Start ' + Math.min(10, all.length) + ' mixed cards</button></div><p class="dnote">' + all.length + ' cards. ' + st.seen + ' seen' + (st.due ? ', ' + st.due + ' due again' : '') + '.</p>') + '</section>' + label(sec ? 'This section' : 'By section');
    list.forEach(function (x) { var s = cardStat(x.cards);
      h += '<button type="button" class="lrrow lrrow--btn" data-act="cards" data-sec="' + esc(x.id) + '"><span class="lrrow__b"><span class="lrrow__t">' + esc(x.s.title) + '</span><span class="lrrow__s">' + x.cards.length + ' cards' + (s.seen ? ', ' + s.seen + ' seen' : '') + (s.due ? ', ' + s.due + ' due again' : '') + '</span></span><span class="lrtoday__go">Start</span></button>'; });
    if (sec) h += '<p class="dnote"><a href="' + base + '/guide/' + esc(sec) + '">Read this section in the study guide</a></p>';
    else if (GU && GU.has(cls)) h += '<p class="dnote">More sections get cards as they are written. <a href="' + base + '/guide">Open the study guide</a></p>';
    return h + '</div>';
  }

  function hideWords(text) {
    return fmt(text).replace(/\{\{(.+?)\}\}/g, function (m, w) { return '<button type="button" class="lrhide" data-act="reveal" aria-label="Hidden answer. Tap to show it."><span>' + w + '</span></button>'; });
  }
  function boxedCard(cls) {
    var b = L.classes[cls].boxed; if (!b) return '';
    var ex = (b.exceptions || []).map(function (x) { var ds = (x.drugs || []).filter(function (id) { return BY[id]; }); return ds.length ? '<p><strong>' + ds.map(function (id) { return dlink(id); }).join(', ') + ':</strong> ' + fmt(x.text) + '</p>' : ''; }).join('');
    var none = (b.none || []).filter(function (id) { return BY[id]; });
    return '<section class="lrcard"><h2>Boxed warnings: shared and exceptions</h2><p class="lrshared"><strong>' + esc(b.sharedLabel || 'Shared by most') + ':</strong> ' + fmt(b.shared) + '</p>' + (ex ? '<p class="lrk">Exceptions to remember</p>' + ex : '') +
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
    start({ kind: kind, cls: cls, title: { pre: 'Pre-test', post: 'Post-test', re: 'Re-test' }[kind] + ', ' + low(cls), items: items(qs), back: '#/learn/class/' + cls + '/essentials' });
  }

  function strip(d, cls, skip) {
    return '<span class="lrstrip" role="img" aria-label="' + esc(CLS[cls].profile.filter(function (p) { return p[0] !== skip && d.profile[p[0]]; }).map(function (p) { return dimLabel(cls, p[0]) + ' ' + LNAME[d.profile[p[0]]].toLowerCase(); }).join(', ')) + '">' +
      CLS[cls].profile.filter(function (p) { return p[0] !== skip; }).map(function (p) { var l = d.profile[p[0]] || ''; return '<span class="lrcell"><i>' + esc(abbr(p[0])) + '</i><b class="lv lv--' + (l || 'x') + '">' + (l || '·') + '</b></span>'; }).join('') + '</span>';
  }
  function viewGrid(cls, dim) {
    var c = CLS[cls], src = L.classes[cls], base = '#/learn/class/' + esc(cls);
    var sp = src.special, col = null;
    if (sp && dim) sp.cols.forEach(function (x) { if ('sp-' + x.id === dim) col = x; });
    if (!col && (!dim || !c.profile.some(function (p) { return p[0] === dim; }))) dim = c.profile[0][0];
    var all = clsDrugs(cls), f = all.filter(function (d) { return inPNF(d.id); }), only = pnfFirst() && f.length >= 4, ds = only ? f : all;
    var h = '<div class="wrap page lr">' + head(c.label + ' compared', '', base, c.label, src) +
      '<nav class="lrchips" aria-label="Side effect">' + c.profile.map(function (p) { return '<a class="filter" href="' + base + '/grid/' + p[0] + '"' + (p[0] === dim ? ' aria-current="page"' : '') + '>' + esc(dimLabel(cls, p[0])) + '</a>'; }).join('') + '</nav>' +
      (sp ? '<p class="lrk">Special groups' + draftTag(sp) + '</p><nav class="lrchips" aria-label="Special groups">' + sp.cols.map(function (x) { return '<a class="filter" href="' + base + '/grid/sp-' + esc(x.id) + '"' + (x === col ? ' aria-current="page"' : '') + '>' + esc(x.label) + '</a>'; }).join('') + '</nav>' : '') +
      '<div class="lrsplit">' + (PH && f.length >= 4 ? '<label class="dchk"><input type="checkbox" data-act="pnf"' + (only ? ' checked' : '') + '> PNF only (' + f.length + ' of ' + all.length + ')</label>' : '<span></span>') +
      (col || !genGrid(cls, dim, 1).length ? '' : '<button type="button" class="btn btn--solid" data-act="drill" data-dim="' + esc(dim) + '">Drill this column</button>') + '</div>';
    if (col) {
      var ok = {}; ds.forEach(function (d) { ok[d.id] = 1; });
      return h + (col.shared ? '<p class="lrshared">' + fmt(col.shared) + '</p>' : '') + col.cats.map(function (k) {
        var ids = Object.keys(k.drugs).filter(function (id) { return ok[id]; }).sort(function (a, b) { return nm(a) < nm(b) ? -1 : 1; });
        return ids.length ? '<h2 class="lrlvl">' + esc(k.label) + ' <small>' + ids.length + '</small></h2><div class="lrlist">' + ids.map(function (id) { return '<a class="lrdrug lrdrug--note" href="#/drugs/d/' + esc(id) + '"><span class="lrdrug__n">' + esc(nm(id)) + '</span>' + (k.drugs[id] ? '<span class="lrrow__s">' + esc(k.drugs[id]) + '</span>' : '') + '</a>'; }).join('') + '</div>' : '';
      }).join('') + '<p class="dnote">A short form of each drug entry. Open the drug for the full dose advice and its sources.</p></div>';
    }
    LEVELS.forEach(function (lv) {
      var rows = ds.filter(function (d) { return d.profile && d.profile[dim] === lv; }).sort(function (a, b) { return a.name < b.name ? -1 : 1; });
      if (!rows.length) return;
      h += '<h2 class="lrlvl">' + esc(LNAME[lv]) + ' ' + V.pips(lv, dimLabel(cls, dim)) + ' <small>' + rows.length + '</small></h2><div class="lrlist">' + rows.map(function (d) {
        return '<a class="lrdrug" href="#/drugs/d/' + esc(d.id) + '"><span class="lrdrug__n">' + esc(d.name) + '</span>' + strip(d, cls, dim) + '</a>';
      }).join('') + '</div>';
    });
    return h + '<p class="dnote">' + c.profile.filter(function (p) { return p[0] !== dim; }).map(function (p) { return '<b>' + esc(abbr(p[0])) + '</b> ' + esc(lc(dimLabel(cls, p[0]))); }).join(', ') + '. H high, M moderate, L low, N none or minimal. Levels compare ' + esc(among(cls)) + ' with each other only.' + (cls === 'supplement' ? ' For these products "none or minimal" often means that there are no adequate data: unknown, not proven safe.' : '') + '</p></div>';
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
      '<section class="lrcard lrcard--table"><div class="lrrx lrrx--h"><span class="lrrx__a">' + (src.rxActs ? 'Where it acts' : 'What is blocked') + '</span><span class="lrrx__b">What you see</span></div>' + rows + '</section>' +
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
    var dims = [].concat(EFF_DIM[id] || []), dim, re = EFF_RE[id], h = '', other = [];
    function boxed(d) { return re && (d.boxed || []).some(function (b) { return re.test(b); }); }
    function names(ds) { return ds.map(function (d) { return dlink(d.id) + (boxed(d) ? ' <span class="lrtag lrtag--boxed">Boxed</span>' : ''); }).join(', '); }
    D.classes.forEach(function (c) {
      var ds = clsDrugs(c.id), has = c.profile.some(function (p) { if (dims.indexOf(p[0]) < 0) return false; dim = p[0]; return true; });
      if (!has) { other = other.concat(ds.filter(boxed)); return; }
      var hi = ds.filter(function (d) { return d.profile && d.profile[dim] === 'H'; }), mo = ds.filter(function (d) { return d.profile && d.profile[dim] === 'M'; });
      if (!hi.length && !mo.length) return;
      h += '<h3>' + esc(c.label) + '</h3>' + (hi.length ? '<p>' + V.pips('H', 'Level') + ' <strong>High:</strong> ' + names(hi) + '</p>' : '') + (mo.length ? '<p>' + V.pips('M', 'Level') + ' <strong>Moderate:</strong> ' + names(mo) + '</p>' : '');
    });
    if (other.length) h += '<h3>Other classes with a boxed warning</h3><p>' + names(other) + '</p>';
    return h ? '<section class="lrcard" id="lr-drugs"><div class="lrsplit"><h2>Which drugs, by class</h2>' + (re ? '<span class="lrrow__s"><span class="lrtag lrtag--boxed">Boxed</span> = boxed warning in the US label</span>' : '') + '</div><p class="dnote">Levels compare drugs within one class only.</p>' + h + '</section>' : '';
  }
  /* Emergency pages name their drugs by group (e.groups) and can carry one two-way table (e.contrast). */
  function effGroups(e, more) {
    var h = (e.groups || []).map(function (g) { var ds = (g.ids || []).filter(function (i) { return BY[i]; }); return ds.length || g.note ? '<h3>' + esc(g.label) + '</h3>' + (ds.length ? '<p>' + ds.map(function (i) { return dlink(i); }).join(', ') + '</p>' : '') + (g.note ? '<p class="dnote">' + fmt(g.note) + '</p>' : '') : ''; }).join('');
    return h ? '<section class="lrcard" id="' + (more ? 'lr-drugs2' : 'lr-drugs') + '"><h2>' + (more ? 'Beyond the levels, and what is used' : 'Which drugs') + '</h2>' + h + '</section>' : '';
  }
  function effContrast(e) {
    var c = e.contrast; if (!c || !(c.rows || []).length) return '';
    return '<section class="lrcard" id="lr-contrast"><h2>' + esc(c.caption || 'Tell them apart') + '</h2><div class="table-wrap lrctr" tabindex="0" role="region" aria-label="' + esc(c.caption || 'Comparison') + '"><table><thead><tr>' + c.head.map(function (x) { return '<th scope="col">' + esc(x) + '</th>'; }).join('') + '</tr></thead><tbody>' +
      c.rows.map(function (r) { return '<tr>' + r.map(function (x, i) { return i ? '<td>' + fmt(x) + '</td>' : '<th scope="row">' + fmt(x) + '</th>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div>' + (c.note ? '<p class="dnote">' + fmt(c.note) + '</p>' : '') + '</section>';
  }
  var SECS = [['recognise', 'Recognise it'], ['why', 'Why it happens'], ['risk', 'Who is at risk'], ['monitor', 'What to monitor'], ['todo', 'What the labels ask'], ['emergency', 'When it is an emergency']];
  function viewEffect(id) {
    var e = L.effects[id], s = e.sections || {}, nums = (e.numbers || []).filter(function (x) { return !(x.drugs || []).length || x.drugs.some(function (d) { return BY[d]; }); }), srcs = (e.sectionSources || []).slice();
    nums.forEach(function (x) { (x.sources || []).forEach(function (y) { if (!srcs.some(function (z) { return z.url === y.url; })) srcs.push(y); }); });
    var st = e.secTitles || {}, lev = EFF_DIM[id] ? effDrugs(id) : '', grp = lev ? lev + effGroups(e, true) : effGroups(e), ctr = effContrast(e);
    var jump = [['lr-num', 'Numbers', nums.length], ['lr-drugs', 'Which drugs', 1], ['lr-contrast', (e.contrast && e.contrast.chip) || 'Tell them apart', ctr ? 1 : 0]].concat(SECS.map(function (x) { return ['lr-' + x[0], st[x[0]] || x[1], (s[x[0]] || []).length]; })).filter(function (x) { return x[2]; });
    return '<div class="wrap page lr">' + head(e.title, fmt(e.lead || ''), '#/learn', 'Learn', e) +
      '<nav class="lrchips" aria-label="Jump to">' + jump.map(function (j) { return '<button type="button" class="filter" data-act="jump" data-to="' + j[0] + '">' + esc(j[1]) + '</button>'; }).join('') + '</nav>' +
      (nums.length ? '<section class="lrcard lrcard--table" id="lr-num"><h2>Numbers to know</h2>' + nums.map(function (x) { return '<div class="lrrx"><span class="lrrx__a">' + esc(x.label) + '</span><span class="lrrx__b"><span>' + fmt(x.text) + '</span></span></div>'; }).join('') + '<div class="lracts"><button type="button" class="btn btn--small" data-act="rdrill" data-kind="num" data-scope="' + esc(id) + '" data-back="#/learn/effect/' + esc(id) + '">Drill these numbers</button></div></section>' : '') +
      (grp || effDrugs(id)) + ctr +
      SECS.map(function (x) { var a = s[x[0]] || []; return a.length ? '<section class="lrcard' + (x[0] === 'emergency' ? ' lrcard--red' : '') + '" id="lr-' + x[0] + '"><h2>' + esc(st[x[0]] || x[1]) + '</h2><ul class="dlist">' + a.map(function (t) { return '<li>' + fmt(t) + '</li>'; }).join('') + '</ul></section>' : ''; }).join('') +
      '<div class="lracts"><button type="button" class="btn btn--solid" data-act="start-eff" data-eff="' + esc(id) + '">Test yourself: 5 questions</button><a class="btn" href="#/learn/notes/eff:' + esc(id) + '">My notes</a></div>' + srcList(srcs) +
      '<p class="dnote">Follow your hospital’s protocol. A study aid, not a prescribing tool.</p></div>';
  }
  function viewEmerg() {
    T = 'Emergencies';
    return '<div class="wrap page lr lr--narrow"><p class="crumb"><a href="#/learn">' + ICO_BACK + 'Learn</a></p><header class="page__head"><h1 class="lrred">Emergencies</h1><p>The ones you must not miss. Follow your hospital’s protocol.</p></header>' +
      EMERG.map(function (x, i) { var e = L.effects[x[0]];
        return (e ? '<a class="lrem" href="#/learn/effect/' + esc(x[0]) + '">' : '<div class="lrem lrem--soon">') + '<span class="lrem__n">' + (i + 1) + '</span><span class="lrrow__b"><span class="lrrow__t">' + esc(x[1]) + '</span><span class="lrrow__s">' + esc(x[2]) + '</span></span>' + (e ? draftTag(e) || '<span class="lrrow__go" aria-hidden="true">&rsaquo;</span>' : '<span class="lrrow__s">Coming</span>') + (e ? '</a>' : '</div>'); }).join('') +
      '<div class="lracts"><button type="button" class="btn btn--solid" data-act="drill-red">Drill the red set</button></div><p class="dnote">More will be added. A study aid, not a prescribing tool.</p></div>';
  }

  /* ---------- pass 2: timeline, interactions, cases, names, mnemonics, exam, notes ---------- */
  function partHead(cls, k, title, sub) { return head(title, sub, '#/learn/class/' + esc(cls), CLS[cls].label, k ? L.classes[cls][k] : null); }
  function viewMonitoring(cls, tab) {
    var m = L.classes[cls].monitoring, tr = m.tracks[0];
    m.tracks.forEach(function (t) { if (t.id === tab) tr = t; });
    return '<div class="wrap page lr lr--narrow">' + partHead(cls, 'monitoring', 'Monitoring timeline') +
      '<nav class="lrchips" aria-label="Schedule">' + m.tracks.map(function (t) { return '<a class="filter" href="#/learn/class/' + esc(cls) + '/monitoring/' + esc(t.id) + '"' + (t === tr ? ' aria-current="page"' : '') + '>' + esc(t.label) + '</a>'; }).join('') + '</nav>' +
      '<section class="lrcard"><h2>' + esc(tr.title) + '</h2><ol class="lrtime">' + tr.steps.map(function (x) { return '<li><b>' + esc(x.when) + '</b><span>' + fmt(x.what) + '</span></li>'; }).join('') + '</ol>' + (tr.note ? '<p class="lrshared">' + fmt(tr.note) + '</p>' : '') + fromSrc(tr.from) + '</section>' +
      '<div class="lracts"><button type="button" class="btn btn--solid" data-act="drill-part" data-part="monitoring">Drill: when is it due?</button><a class="btn" href="#/drugs/monitor">Printable monitoring sheet</a></div><p class="dnote">Local schedules differ. Follow your hospital’s protocol.</p></div>';
  }
  var DIR = { up: ['Level rises', 'M'], down: ['Level falls', 'M'], risk: ['Added risk', 'H'], no: ['Do not combine', 'H'] };
  function viewInteractions(cls) {
    var x = L.classes[cls].interactions, ids = [];
    return '<div class="wrap page lr lr--narrow">' + partHead(cls, 'interactions', 'Interactions that matter', esc(x.lead)) +
      x.pairs.map(function (p) { var d = DIR[p.dir]; ids = ids.concat(p.from || []); return '<section class="lrcard lrcard--tight"><h2>' + esc(p.a) + ' <span class="lrplus">+</span> ' + esc(p.b) + '</h2><p><span class="lrdir lv--' + d[1] + '">' + d[0] + '</span></p><p>' + fmt(p.text) + '</p></section>'; }).join('') +
      '<div class="lracts"><button type="button" class="btn btn--solid" data-act="drill-part" data-part="interactions">Drill the pairs</button><button type="button" class="btn" data-act="rdrill" data-kind="ix" data-scope="' + esc(cls) + '" data-back="#/learn/class/' + esc(cls) + '/interactions">Say it, then check</button></div>' + fromSrc(ids) + '</div>';
  }
  function viewCases(cls) {
    var x = L.classes[cls].cases, n = x.questions.filter(valid).length;
    return '<div class="wrap page lr lr--narrow">' + partHead(cls, 'cases', 'Which profile fits?', n + (n === 1 ? ' short case. It asks' : ' short cases. Each asks') + ' about one column of the comparison grid only.') +
      '<section class="lrcard"><p>Read the case, then choose the drug whose profile answers the question. The levels come from the comparison grid.</p><p class="dnote">' + esc(x.note) + '</p><div class="lracts">' + (n > 6 ? '<button type="button" class="btn btn--solid" data-act="drill-part" data-part="cases" data-n="6">Start 6 cases</button><button type="button" class="btn" data-act="drill-part" data-part="cases" data-n="99">All ' + n + '</button>' : '<button type="button" class="btn btn--solid" data-act="drill-part" data-part="cases" data-n="99">' + (n === 1 ? 'Start the case' : 'Start ' + n + ' cases') + '</button>') + '</div></section></div>';
  }
  function brandList(cls) {   // brands that name one drug: no "(generic)" lines, no combination products, no brand that repeats the generic name
    var out = [];
    clsDrugs(cls).forEach(function (d) { ['ph', 'us'].forEach(function (k) { ((d.brands && d.brands[k]) || []).forEach(function (b) {
      if (/generic|\bwith\b|discontinued|former/i.test(b) || b.toLowerCase().indexOf(d.name.toLowerCase()) >= 0) return;
      var t = b.replace(/\s*\(.*?\)/g, '').trim();
      if (!out.some(function (x) { return x.b === t; })) out.push({ d: d, b: t, ph: k === 'ph' });
    }); }); });
    return out;
  }
  function genGroups(cls, topic, max) {
    var c = CLS[cls];
    return genFrom(gridPool(cls).map(function (d) { return { d: d, why: '**' + d.name + '** is in the group: ' + groupName(c, d.group) + '.' }; }), function (x) { return 'Which group does **' + x.d.name + '** belong to?'; }, function (x) { return x.d.group; }, function (g) { return groupName(c, g); }, topic, max, (c.also || []).map(function (g) { return g.id; }));
  }
  function genNames(cls, mode, max) {
    var c = CLS[cls], topic = 'Names: ' + low(cls);
    if (mode === 'group') return genGroups(cls, topic, max);
    var bl = brandList(cls), a = shuffle(bl.filter(function (x) { return x.ph; })).concat(shuffle(bl.filter(function (x) { return !x.ph; })));
    if (!PH) a = shuffle(a);
    return a.slice(0, max).map(function (x, n) {
      var used = {}, others = []; used[x.d.id] = 1;
      shuffle(bl).forEach(function (y) { if (others.length < 3 && !used[y.d.id]) { used[y.d.id] = 1; others.push(y); } });
      if (others.length < 3) return null;
      var o = shuffle([x].concat(others)), toG = mode === 'generic';
      return { id: 'g:name:' + mode + ':' + n, gen: true, topic: topic, stem: toG ? '**' + x.b + '** (brand sold in ' + (x.ph ? 'the Philippines' : 'the US') + '). Which drug is this?' : 'Which of these is a brand of **' + x.d.name + '**?',
        options: o.map(function (y) { return toG ? { t: y.d.name, drug: y.d.id } : { t: y.b }; }), answer: o.indexOf(x), why: '**' + x.b + '** is ' + x.d.name + '.', whyNot: o.map(function (y) { return y === x ? '' : toG ? 'Brand: ' + y.b + '.' : 'This is ' + y.d.name + '.'; }) };
    }).filter(Boolean);
  }
  function groupName(c, g) { var a = c.groups.concat(c.also || []); for (var i = 0; i < a.length; i++) if (a[i].id === g) return a[i].short || a[i].label; return g; }
  function viewNames(cls) {
    var bl = brandList(cls), ph = bl.filter(function (x) { return x.ph; }).length;
    function b(m, t, sub) { return '<button type="button" class="lrrow lrrow--btn" data-act="names" data-mode="' + m + '"><span class="lrrow__b"><span class="lrrow__t">' + t + '</span><span class="lrrow__s">' + sub + '</span></span><span class="lrrow__go" aria-hidden="true">&rsaquo;</span></button>'; }
    return '<div class="wrap page lr lr--narrow">' + partHead(cls, '', 'Name drill', 'Up to 15 questions, a new set each time.') +
      b('generic', 'Brand to generic', bl.length + ' brands' + (ph ? ', the ' + ph + ' Philippine ones first' : '')) + b('brand', 'Generic to brand', 'Pick the brand that belongs to the drug') + b('group', 'Generic to group', CLS[cls].groups.slice(0, 2).map(function (g) { return esc(g.short || g.label); }).join(', ') + (CLS[cls].groups.length > 2 ? ' and so on' : '')) +
      '<p class="dnote">' + (ph ? 'Philippine brands are only those confirmed in the drug entries. The rest are US brands.' : 'US brands. No Philippine brand is confirmed in these drug entries yet.') + '</p></div>';
  }
  /* ---------- mnemonics: every one in the app on one page (#/learn/mnemonics), by class, topic or drug ----------
     Sources: the lessons' own mnemonics (data/learn.js; topic and fact come from PD_MNEM.extra) and data/mnemonics.js.
     Storage: learnMnStar {id:1}; learnMine {<lesson id> | drug:<id> | all: [{t,x}]}. Practice cards are RC entries
     'mn:<id>:a' (topic to mnemonic) and 'mn:<id>:b' (mnemonic to meaning), so misses reach Mixed 10 and the weak spots. */
  var MN = window.PD_MNEM || { status: 'reviewed', items: [], extra: {}, topics: [] }, MNALL = null, LIBD = window.PD_LIB || {};
  function mnAll() {
    if (MNALL) return MNALL; var a = [];
    Object.keys(L.classes).forEach(function (cls) {
      var m = L.classes[cls].mnemonics; if (!CLS[cls] || !m) return;
      m.items.forEach(function (x) { var e = (MN.extra || {})[x.id] || {}; a.push({ id: x.id, kind: x.kind, cls: cls, topic: e.topic || 'sidefx', title: x.title, phrase: x.phrase, letters: x.letters, fact: e.fact || '', note: x.note || e.note || '', from: x.from, sources: x.sources, draft: m.status !== 'reviewed' }); });
    });
    (MN.items || []).forEach(function (x) { if (!x.cls || (CLS[x.cls] && L.classes[x.cls])) a.push(MN.status === 'reviewed' ? x : Object.assign({ draft: true }, x)); });
    MNALL = a.filter(function (x) { return !x.from || x.from.every(function (id) { return BY[id]; }); });
    return MNALL;
  }
  function mnOne(id) { return mnAll().filter(function (x) { return x.id === id; })[0]; }
  function mnOf(cls) { return mnAll().filter(function (x) { return (x.cls || 'across') === cls; }); }
  function mnLines(x) { return x.letters ? x.letters.map(function (l) { return l[0] + ': ' + l[1]; }) : (x.points || []); }
  function mnStars() { return store.get('learnMnStar', {}); }
  function mnMine(key) { return store.get('learnMine', {})[key] || []; }
  function mnTopic(id) { var t = (MN.topics || []).filter(function (y) { return y[0] === id; })[0]; return t ? t[1] : 'Other'; }
  function mnClsLabel(c) { return c === 'across' ? 'Across classes' : CLS[c] ? CLS[c].label : c; }
  function mnScope(sc) {
    var p = String(sc || 'all').split(':'), all = mnAll(), s = mnStars();
    if (p[0] === 'class') return mnOf(p[1]);
    if (p[0] === 'topic') return all.filter(function (x) { return x.topic === p[1]; });
    if (p[0] === 'drug') return all.filter(function (x) { return (x.from || []).indexOf(p[1]) >= 0; });
    if (p[0] === 'starred') return all.filter(function (x) { return s[x.id]; });
    return all;
  }
  function libLink(k) { var p = String(k).split(':'), it = null; ((p[0] === 'nt' ? LIBD.nts : LIBD.targets) || []).forEach(function (y) { if (y.id === p[1]) it = y; }); return it && window.PDLib ? '<a href="#/library/' + (p[0] === 'nt' ? 'nt' : 'targets') + '/' + esc(p[1]) + '">' + esc(it.name) + '</a>' : ''; }
  function mnRows(x, lead) {   // the letters or points, each one hidden until tapped; `lead` hides the letter too (topic-to-mnemonic practice)
    return '<ul class="lrletters' + (x.letters ? '' : ' lrletters--pts') + '">' + (x.letters ? x.letters.map(function (l, i) { return '<li><b>' + (lead ? i + 1 : esc(l[0])) + '</b>' + hideWords('{{' + (lead ? l[0] + ': ' : '') + l[1] + '}}') + '</li>'; }) : (x.points || []).map(function (p, i) { return '<li><b>' + (i + 1) + '</b>' + hideWords('{{' + p + '}}') + '</li>'; })).join('') + '</ul>';
  }
  function mnCard(x) {
    var on = !!mnStars()[x.id], drugs = (x.from || []).filter(function (id) { return BY[id]; }), libs = (x.lib || []).map(libLink).filter(Boolean), g = x.cls && GU && GU.has(x.cls) && gsec(x.cls, 'mnemonics');
    var more = (x.fact ? '<p>' + fmt(x.fact) + '</p>' : '') + (x.origin ? '<p>' + esc(x.origin) + '</p>' : '') +
      (drugs.length ? '<p><strong>Drug pages:</strong> ' + drugs.map(function (id) { return dlink(id); }).join(', ') + '</p>' : '') +
      (libs.length ? '<p><strong>Library:</strong> ' + libs.join(', ') + '</p>' : '') +
      (g ? '<p><a href="#/learn/class/' + esc(x.cls) + '/guide/mnemonics">Study guide: ' + esc(CLS[x.cls].label) + '</a></p>' : '') +
      ((x.sources || []).length ? '<p><strong>' + (x.kind === 'published' ? 'Published in' : 'Sources') + ':</strong></p><ul>' + x.sources.map(function (s) { return '<li><a href="' + esc(s.url) + '" target="_blank" rel="noopener">' + esc(s.label || s.url) + '</a></li>'; }).join('') + '</ul>' : '<p class="lrrow__s">' + (drugs.length ? 'Written from the reviewed drug pages above. Each page lists its sources.' : 'Written from the Library pages above. Each page lists its sources.') + '</p>');
    return '<section class="lrcard mn" data-q="' + esc((x.title + ' ' + x.phrase + ' ' + mnLines(x).join(' ') + ' ' + drugs.map(nm).join(' ') + ' ' + mnTopic(x.topic) + ' ' + mnClsLabel(x.cls || 'across')).toLowerCase()) + '">' +
      '<p class="lrk">' + (x.kind === 'published' ? 'Classic' : 'Written for PsychDrugs') + ' &middot; ' + esc(mnTopic(x.topic)) + (x.draft ? draftTag({}) : '') + '</p><h2>' + esc(x.title) + '</h2><p class="lrphrase">' + esc(x.phrase) + '</p>' + mnRows(x) +
      (x.note ? '<p class="mnnote"><strong>Note:</strong> ' + esc(x.note) + '</p>' : '') +
      '<div class="lracts"><button type="button" class="btn btn--small" data-act="reveal-all">Show all</button><button type="button" class="btn btn--small mnstar" data-act="mn-star" data-id="' + esc(x.id) + '" aria-pressed="' + on + '">' + (on ? 'Starred' : 'Star') + '</button></div>' +
      '<details class="lrsrc"><summary>Fact and sources</summary>' + more + '</details></section>';
  }
  function mnMineCards(key) { return mnMine(key).map(function (x, i) { return '<section class="lrcard mn"><p class="lrk">Mine</p><h2>' + esc(x.t) + '</h2><p class="lrown">' + esc(x.x) + '</p><div class="lracts"><button type="button" class="btn btn--small" data-act="mine-del" data-key="' + esc(key) + '" data-i="' + i + '">Delete</button></div></section>'; }).join(''); }
  function mnAdd(key) { return '<section class="lrcard"><h2>Add my own</h2><label class="lrfield">What it is for<input type="text" id="lr-mt" maxlength="80"></label><label class="lrfield">The mnemonic<textarea id="lr-mx" rows="3" maxlength="600"></textarea></label><div class="lracts"><button type="button" class="btn btn--solid" data-act="mine-add" data-key="' + esc(key) + '">Save</button></div><p class="lrrow__s">Yours stay on this device and are in your backup.</p></section>'; }
  function mnPractice(sc, n) { return n ? '<section class="lrcard"><h2>Practise</h2><p>Say it aloud, then check, one part at a time. The ones you miss come back in <strong>Mixed 10</strong>.</p><div class="lracts"><button type="button" class="btn btn--solid" data-act="mn-run" data-dir="a" data-scope="' + esc(sc) + '">Topic to mnemonic</button><button type="button" class="btn" data-act="mn-run" data-dir="b" data-scope="' + esc(sc) + '">Mnemonic to meaning</button></div></section>' : ''; }
  var MN_FOOT = '<p class="dnote">Tap a blank to check yourself. None are copied from textbooks. Classics name where they were published. A study aid, not a prescribing tool.</p>';
  function mnList(o) {   // one set of mnemonics: {title, sub, back, backLabel, scope, mine (storage key), tail}
    var its = mnScope(o.scope);
    return '<div class="wrap page lr lr--narrow">' + head(o.title, o.sub || '', o.back, o.backLabel, MN) + mnPractice(o.scope, its.length) + its.map(mnCard).join('') +
      (!its.length && !o.mine ? '<div class="empty"><h2>Nothing here yet</h2><p>' + esc(o.empty || 'No mnemonics for this yet.') + '</p></div>' : '') +
      (o.mine ? mnMineCards(o.mine) + mnAdd(o.mine) : '') + (o.tail || '') + MN_FOOT + '</div>';
  }
  function viewMnemonics(cls) {   // the class tile
    return mnList({ title: 'Mnemonics', sub: esc(CLS[cls].label), back: '#/learn/class/' + esc(cls), backLabel: CLS[cls].label, scope: 'class:' + cls, mine: cls, tail: '<p class="lrlinks"><a href="#/learn/mnemonics">All mnemonics, by class, topic or drug</a></p>' });
  }
  function viewMn(v, id) {
    var all = mnAll(), base = '#/learn/mnemonics', stars = mnStars(), nStar = all.filter(function (x) { return stars[x.id]; }).length, mineAll = store.get('learnMine', {}), nMine = 0;
    Object.keys(mineAll).forEach(function (k) { nMine += (mineAll[k] || []).length; });
    if (v === 'one') { var x = mnOne(id); if (!x) return missing(); return '<div class="wrap page lr lr--narrow">' + head(x.title, esc(mnClsLabel(x.cls || 'across')), base, 'Mnemonics', MN) + mnCard(x) + '<p class="lrlinks"><a href="' + base + '/class/' + esc(x.cls || 'across') + '">More for ' + esc(mnClsLabel(x.cls || 'across').toLowerCase() === 'across classes' ? 'all classes' : mnClsLabel(x.cls)) + '</a></p>' + MN_FOOT + '</div>'; }
    if (v === 'class' && id) { if (id !== 'across' && !(CLS[id] && L.classes[id])) return missing(); return mnList({ title: mnClsLabel(id), sub: 'Mnemonics', back: base, backLabel: 'Mnemonics', scope: 'class:' + id, mine: id === 'across' ? null : id }); }
    if (v === 'topic' && id) { if (!(MN.topics || []).some(function (t) { return t[0] === id; })) return missing(); return mnList({ title: mnTopic(id), sub: 'Mnemonics, all classes', back: base + '/topic', backLabel: 'By topic', scope: 'topic:' + id }); }
    if (v === 'drug' && id) { if (!BY[id]) return missing(); return mnList({ title: nm(id), sub: 'Mnemonics that include this drug', back: base + '/drug', backLabel: 'By drug', scope: 'drug:' + id, mine: 'drug:' + id, tail: '<p class="lrlinks"><a href="#/drugs/d/' + esc(id) + '">' + esc(nm(id)) + ' page</a></p>' }); }
    if (v === 'starred') return mnList({ title: 'Starred', sub: 'Mnemonics you marked', back: base, backLabel: 'Mnemonics', scope: 'starred', empty: 'Tap Star on a mnemonic to keep it here.' });
    if (v === 'mine') return '<div class="wrap page lr lr--narrow">' + head('Mine', 'Your own mnemonics', base, 'Mnemonics') + Object.keys(mineAll).filter(function (k) { return (mineAll[k] || []).length; }).map(function (k) { var dn = k.indexOf('drug:') === 0 ? nm(k.slice(5)) : k === 'all' ? 'General' : mnClsLabel(k); return label(dn) + mnMineCards(k); }).join('') + mnAdd('all') + '<p class="dnote">To file one under a class or a drug, add it from that class or drug list. Leave out patient details.</p></div>';
    v = v === 'topic' || v === 'drug' ? v : '';
    var rows = '';
    if (!v) rows = Object.keys(L.classes).filter(function (c) { return CLS[c] && mnOf(c).length; }).concat(mnOf('across').length ? ['across'] : []).map(function (c) { var n = mnOf(c).length; return rowLink(base + '/class/' + esc(c), esc(mnClsLabel(c)), n + ' mnemonic' + (n === 1 ? '' : 's')); }).join('');
    if (v === 'topic') rows = (MN.topics || []).map(function (t) { var n = mnScope('topic:' + t[0]).length; return n ? rowLink(base + '/topic/' + esc(t[0]), esc(t[1]), n + ' mnemonic' + (n === 1 ? '' : 's')) : ''; }).join('');
    if (v === 'drug') { var cnt = {}; all.forEach(function (y) { (y.from || []).forEach(function (d) { cnt[d] = (cnt[d] || 0) + 1; }); }); Object.keys(mineAll).forEach(function (k) { if (k.indexOf('drug:') === 0 && BY[k.slice(5)] && mineAll[k].length) cnt[k.slice(5)] = (cnt[k.slice(5)] || 0) + mineAll[k].length; });
      rows = Object.keys(cnt).sort(function (p, q) { return nm(p).toLowerCase() < nm(q).toLowerCase() ? -1 : 1; }).map(function (d) { return rowLink(base + '/drug/' + esc(d), esc(nm(d)), cnt[d] + ' mnemonic' + (cnt[d] === 1 ? '' : 's')); }).join(''); }
    return '<div class="wrap page lr lr--narrow">' + head('Mnemonics', all.length + ' memory hooks for the drugs in this app.', '#/learn', 'Learn', MN) +
      '<label class="mnsearch"><span class="sr-only">Search the mnemonics</span><input type="search" id="mn-q" placeholder="Search by drug, topic or word" autocomplete="off" enterkeyhint="search"></label><p class="lrrow__s" id="mn-n" role="status" hidden></p>' +
      '<div id="mn-browse">' + mnPractice('all', all.length) +
      '<nav class="lrchips" aria-label="Show">' + [['', 'By class'], ['topic', 'By topic'], ['drug', 'By drug'], ['starred', 'Starred (' + nStar + ')'], ['mine', 'Mine (' + nMine + ')']].map(function (c) { return '<a class="filter" href="' + base + (c[0] ? '/' + c[0] : '') + '"' + (c[0] === v ? ' aria-current="page"' : '') + '>' + c[1] + '</a>'; }).join('') + '</nav>' + rows + '</div>' +
      '<div id="mn-hits" hidden>' + all.map(mnCard).join('') + '</div>' + MN_FOOT + '</div>';
  }
  function mnFilter(e) {
    if (!e.target || e.target.id !== 'mn-q') return;
    var q = e.target.value.trim().toLowerCase().split(/\s+/).filter(Boolean), hits = document.getElementById('mn-hits'), n = 0, out = document.getElementById('mn-n');
    document.getElementById('mn-browse').hidden = !!q.length; hits.hidden = !q.length; out.hidden = !q.length;
    if (!q.length) return;
    [].forEach.call(hits.querySelectorAll('.mn'), function (c) { var t = c.getAttribute('data-q'), ok = q.every(function (w) { return t.indexOf(w) >= 0; }); c.hidden = !ok; if (ok) n++; });
    out.textContent = n ? n + ' found' : 'Nothing found. Try a drug name or a side effect.';
  }
  function mnBlanks(cd) {   // practice card front: each part is a blank to tap, one at a time
    var x = mnOne(cd.mn); if (!x) return '';
    return '<section class="lrcard mn"><p class="lrrow__s">Say each part, then tap its blank to check.</p>' + (cd.dir === 'a' ? '<p class="lrphrase">' + hideWords('{{' + x.phrase + '}}') + '</p>' + mnRows(x, true) : '<p>It is for: ' + hideWords('{{' + x.title + '}}') + '</p>' + mnRows(x)) + '</section>';
  }

  /* My notes: one note per class, drug or side effect, and the user's own cards, which join Mixed 10 */
  function noteName(key) { var p = String(key).split(':'), id = p[1]; if (p[0] === 'cls' && CLS[id]) return CLS[id].label; if (p[0] === 'drug') { var hit = D.drugs.filter(function (d) { return d.id === id; })[0]; return hit ? hit.name : ''; } if (p[0] === 'eff' && L.effects[id]) return L.effects[id].title; return ''; }
  function noteHref(key) { var p = key.split(':'); return p[0] === 'drug' ? '#/drugs/d/' + p[1] : '#/learn/' + (p[0] === 'cls' ? 'class/' : 'effect/') + p[1]; }
  function ownCards(key) { return store.get('learnCards', []).filter(function (c) { return !key || c.k === key; }); }
  function viewNotes(key) {
    var all = store.get('learnNotes', {}), name = key ? noteName(key) : '';
    if (key && !name) return missing();
    var h = '<div class="wrap page lr lr--narrow">' + (key ? head('My notes: ' + name, '', esc(noteHref(key)), name) : head('My notes', '', '#/learn', 'Learn'));
    h += '<p class="lrshared">Your own words stick best. Notes stay on this device and are included in your backup. Do not write patient details here.</p>';
    if (key) {
      var n = all[key], cs = ownCards(key);
      h += '<section class="lrcard"><label class="lrfield">Note<textarea id="lr-note" rows="7" maxlength="4000">' + esc(n ? n.t : '') + '</textarea></label><div class="lracts"><button type="button" class="btn btn--solid" data-act="note-save" data-key="' + esc(key) + '">Save note</button></div><p class="dnote" role="status" id="lr-saved">' + (n ? 'Saved.' : '') + '</p></section>' +
        '<section class="lrcard"><h2>Make it a card</h2><p>Your card comes back in Mixed 10, starting today.</p><label class="lrfield">Question<input type="text" id="lr-cq" maxlength="200"></label><label class="lrfield">Answer<textarea id="lr-ca" rows="3" maxlength="1000"></textarea></label><div class="lracts"><button type="button" class="btn btn--solid" data-act="card-add" data-key="' + esc(key) + '">Add card</button></div></section>' +
        (cs.length ? label('My cards here') + cs.map(function (c) { return '<section class="lrcard lrcard--tight"><h2>' + esc(c.q) + '</h2><p class="lrown">' + esc(c.a) + '</p><div class="lracts"><button type="button" class="btn btn--small" data-act="card-del" data-id="' + esc(c.id) + '">Delete</button></div></section>'; }).join('') : '') +
        '<p class="dnote"><a href="#/learn/notes">All my notes</a></p>';
    } else {
      var keys = Object.keys(all); ownCards().forEach(function (c) { if (keys.indexOf(c.k) < 0) keys.push(c.k); });
      keys = keys.filter(noteName);
      h += keys.length ? keys.map(function (k) { var c = ownCards(k).length; return rowLink('#/learn/notes/' + esc(k), esc(noteName(k)), (all[k] ? all[k].t.replace(/\s+/g, ' ').slice(0, 70) : 'No note') + (c ? ' · ' + c + ' card' + (c === 1 ? '' : 's') : '')); }).join('') : '<div class="empty"><h2>No notes yet</h2><p>Open a class, a drug or a side effect and choose My notes.</p></div>';
    }
    return h + '</div>';
  }

  /* Exam mode: 20 questions, 20 minutes, no feedback until the end. Re-test questions are left out so the re-test stays new. */
  var EXAM_N = 20, EXAM_MIN = 20, clock = null;
  function examItems(cls) {
    var src = L.classes[cls], main = shuffle(pool(src, 'pre').concat(pool(src, 'post'))).slice(0, 9), seen = {}, out = [];
    function add(a) { a.forEach(function (q) { if (out.length < EXAM_N && !seen[q.stem]) { seen[q.stem] = 1; out.push(q); } }); }
    function part(ks, n) { var a = []; ks.forEach(function (k) { if (src[k]) a = a.concat(pool(src[k])); }); return shuffle(a).slice(0, n); }
    add(main); add(part(['cases'], 3)); add(part(['monitoring', 'interactions'], 4));
    shuffle(CLS[cls].profile).forEach(function (p) { add(genGrid(cls, p[0], 1)); });
    add(genNames(cls, 'group', EXAM_N));   // tops the set up to 20
    return shuffle(out);
  }
  function viewExam(cls) {
    var on = S && S.exam && S.cfg.cls === cls, last = (P().c[cls] || {}).exam;
    return '<div class="wrap page lr lr--narrow">' + partHead(cls, '', 'Exam mode', EXAM_N + ' questions in ' + EXAM_MIN + ' minutes.') +
      '<section class="lrcard"><p>No feedback during the exam. You can go back, change an answer and flag a question. Answers, reasons and your score by topic come at the end.</p>' + (last ? '<p class="lrk">Last time: ' + last.s + ' of ' + last.n + '</p>' : '') +
      '<div class="lracts">' + (on ? '<a class="btn btn--solid" href="#/learn/run">Go back to the exam</a>' : '<button type="button" class="btn btn--solid" data-act="exam">Start the exam</button>') + '</div></section><p class="dnote">Closing the app ends the exam without a score.</p></div>';
  }
  function left() { return Math.max(0, Math.ceil((S.exam.end - Date.now()) / 1000)); }
  function mmss(n) { return Math.floor(n / 60) + ':' + ('0' + n % 60).slice(-2); }
  function tick() {
    clearInterval(clock);
    clock = setInterval(function () {
      if (!S || !S.exam) return clearInterval(clock);
      var el = document.getElementById('lr-clock'); if (!el) return;
      el.textContent = mmss(left());
      if (!left()) { clearInterval(clock); finishExam(); }
    }, 500);
  }
  function viewExamRun() {
    var c = S.cfg, x = S.exam, q = c.items[S.i].q, n = c.items.length, done = x.pick.filter(function (p) { return p != null; }).length, fl = x.flag.filter(Boolean).length;
    T = c.title;
    var top = '<div class="wrap page lr lr--narrow lrrun"><div class="lrsplit lrrun__top"><span>' + esc(c.title) + '</span><span id="lr-clock" class="lrclock" role="timer" aria-label="Time left">' + mmss(left()) + '</span></div>' + bar(Math.round(100 * done / n));
    if (x.review) {
      return top + '<h1 class="lrstem">Ready to hand it in?</h1><p>' + done + ' of ' + n + ' answered' + (fl ? ', ' + fl + ' flagged' : '') + '.</p><div class="lrqs">' + c.items.map(function (_, i) { return '<button type="button" class="lrqn' + (x.pick[i] != null ? ' is-done' : '') + (x.flag[i] ? ' is-flag' : '') + '" data-act="ex-go" data-i="' + i + '" aria-label="Question ' + (i + 1) + (x.pick[i] != null ? ', answered' : ', not answered') + (x.flag[i] ? ', flagged' : '') + '">' + (i + 1) + '</button>'; }).join('') + '</div><p class="dnote">Filled = answered. Thick border = flagged.</p>' +
        '<div class="lracts"><button type="button" class="btn btn--solid lrwide" data-act="ex-end">Hand in and see results</button></div></div>';
    }
    return top + '<p class="lrk">Question ' + (S.i + 1) + ' of ' + n + ' · ' + done + ' answered' + (fl ? ', ' + fl + ' flagged' : '') + '</p><p class="lrstem">' + fmt(q.stem) + '</p><div class="lropts" role="group" aria-label="Answers">' +
      q.options.map(function (o, i) { var on = x.pick[S.i] === i; return '<button type="button" class="lropt' + (on ? ' is-pick' : '') + '" data-act="ex-pick" data-i="' + i + '" aria-pressed="' + on + '"><span>' + esc(o.t) + '</span>' + (on ? '<small>Your answer</small>' : '') + '</button>'; }).join('') + '</div>' +
      '<div class="lracts"><button type="button" class="btn" data-act="ex-flag" aria-pressed="' + !!x.flag[S.i] + '">' + (x.flag[S.i] ? 'Flagged. Remove flag' : 'Flag for review') + '</button></div>' +
      '<div class="lracts lracts--2"><button type="button" class="btn" data-act="ex-go" data-i="' + (S.i - 1) + '"' + (S.i ? '' : ' disabled') + '>Previous</button>' + (S.i + 1 < n ? '<button type="button" class="btn btn--solid" data-act="ex-go" data-i="' + (S.i + 1) + '">Next</button>' : '<button type="button" class="btn btn--solid" data-act="ex-review">Review</button>') + '</div>' +
      '<p class="dnote lrend"><button type="button" class="link-btn" data-act="ex-review">See all questions</button></p></div>';
  }
  function finishExam() {
    var c = S.cfg, x = S.exam, srs = store.get('learnSRS', {}), weak = store.get('learnWeak', {}), p = P(), s = 0;
    var rows = c.items.map(function (it, i) {
      var q = it.q, ok = x.pick[i] === q.answer; if (ok) s++;
      if (!q.gen) { srs[q.id] = srsNext(srs[q.id], ok ? 3 : 1); if (!ok) weak[q.id] = { t: q.topic || c.title, d: today() }; }
      return { q: q, pick: x.pick[i], ok: ok };
    });
    store.set('learnSRS', srs); store.set('learnWeak', weak);
    if (c.kind === 'mock') { var by = {}, lowK = '', lowV = 2; rows.forEach(function (r, i) { var g = x.grp[i]; by[g] = by[g] || [0, 0]; by[g][1]++; if (r.ok) by[g][0]++; r.grp = g; }); Object.keys(by).forEach(function (g) { var v = by[g][0] / by[g][1]; if (v < lowV) { lowV = v; lowK = g; } }); p.mock = { s: s, n: rows.length, day: today(), low: lowV < 1 ? lowK : '' }; } else cp(p, c.cls).exam = { s: s, n: rows.length, day: today() };
    save(p);
    R = { kind: 'exam', mock: c.kind === 'mock', title: c.title, cls: c.cls, back: c.back, s: s, n: rows.length, rows: rows, late: !left(), log: [] }; S = null; clearInterval(clock);
    location.hash = '#/learn/results';
  }
  function viewExamResults() {
    var t = {}, order = [];
    R.rows.forEach(function (r) { var k = R.mock ? r.grp : String(r.q.topic || 'Other').replace(/: .*/, ''); if (!t[k]) { t[k] = [0, 0]; order.push(k); } t[k][1]++; if (r.ok) t[k][0]++; });
    order.sort(function (a, b) { return t[a][0] / t[a][1] - t[b][0] / t[b][1]; });
    var added = R.rows.filter(function (r) { return !r.ok && !r.q.gen; }).length;
    return '<div class="wrap page lr lr--narrow"><p class="crumb"><a href="' + R.back + '">' + ICO_BACK + 'Back</a></p><header class="page__head"><h1>' + esc(R.title) + ': results</h1></header>' +
      '<section class="lrcard lrscore"><div class="lrscore__row"><div><b>' + pct(R.s, R.n) + '%</b><span>' + R.s + ' of ' + R.n + '</span></div></div>' + (R.late ? '<p class="lrgain lrgain--wait">Time ran out</p>' : '') + (added ? '<p>' + added + ' missed question' + (added === 1 ? '' : 's') + ' will come back in Mixed 10.</p>' : '') + '</section>' +
      '<section class="lrcard"><p class="lrk">' + (R.mock ? 'By class' : 'By topic') + ', weakest first</p>' + order.map(function (k) { return '<div class="lrtopic"><span>' + esc(k) + '</span><b>' + t[k][0] + ' of ' + t[k][1] + '</b>' + bar(pct(t[k][0], t[k][1])) + '</div>'; }).join('') + '</section>' + label('Answers and reasons') +
      R.rows.map(function (r, i) { return '<details class="lrcard lrans"' + (r.ok ? '' : ' open') + '><summary><b class="' + (r.ok ? 'is-ok' : 'is-bad') + '">' + (r.ok ? 'Right' : r.pick == null ? 'Blank' : 'Wrong') + '</b> ' + (i + 1) + '. ' + fmt(r.q.stem) + '</summary>' + (r.ok || r.pick == null ? '' : '<p>You chose: ' + esc(r.q.options[r.pick].t) + '</p>') + '<p>Answer: <strong>' + esc(r.q.options[r.q.answer].t) + '</strong></p><p>' + fmt(r.q.why || '') + '</p>' + srcList(r.q.sources) + fromSrc(r.q.from) + (r.q.gen ? '' : repBox(r.q.id, r.q.stem)) + '</details>'; }).join('') +
      '<div class="lracts"><a class="btn btn--solid lrwide" href="' + R.back + '">Continue</a></div></div>';
  }

  function viewRun() {
    T = 'Learn';
    if (!S) return '<div class="wrap page lr lr--narrow"><p class="crumb"><a href="#/learn">' + ICO_BACK + 'Learn</a></p><div class="empty"><h2>No session in progress</h2><p>Start a lesson or a drill from the Learn page.</p></div></div>';
    if (S.exam) { if (!left()) { setTimeout(finishExam, 0); } return viewExamRun(); }
    var c = S.cfg, it = c.items[S.i], total = c.items.length; T = c.title;
    var h = '<div class="wrap page lr lr--narrow lrrun"><div class="lrsplit lrrun__top"><span>' + esc(c.title) + '</span><span>' + (S.i + 1) + ' of ' + total + '</span></div>' + bar(Math.round(100 * S.i / total));
    if (it.card) {
      var cd = it.card;
      h += '<p class="lrk">' + (cd.own ? 'My card' : cd.mn ? 'Mnemonic: say it, then check' : cd.rc ? 'Flashcard: say it, then check' : 'Drug deck card') + '</p><p class="lrstem">' + fmt(cd.q).replace(/\n/g, '<br>') + '</p>' + (S.flip
        ? '<section class="lrcard"><p>' + fmt(cd.a).replace(/\n/g, '<br>') + '</p>' + cardFoot(cd) + (cd.own ? '' : repBox(cd.id, cd.q)) + '</section><div class="drate" role="group" aria-label="How well did you know it?">' + [[1, 'Again'], [2, 'Hard'], [3, 'Good'], [4, 'Easy']].map(function (g) { return '<button type="button" class="btn drate__b drate__b--' + g[0] + '" data-act="rate" data-g="' + g[0] + '">' + g[1] + '<small>' + (cd.own || cd.rc ? ownNext(cd.id, g[0]) : V.nextLabel(cd.id, g[0])) + '</small></button>'; }).join('') + '</div>'
        : (cd.mn ? mnBlanks(cd) : '') + '<div class="lracts"><button type="button" class="btn btn--solid" data-act="flip">' + (cd.mn ? 'Show it all and rate' : 'Show answer') + '</button></div>');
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
          '<p class="lrlinks">' + (ad && BY[ad] ? '<a href="#/drugs/d/' + esc(ad) + '">' + esc(nm(ad)) + ' page</a>' : '') + '</p>' + srcList(q.sources) + fromSrc(q.from) + (q.sec ? secLine(q.gcls, q.sec) : '') + (q.gen ? '' : repBox(q.id, q.stem)) + '</section>' +
          '<div class="lracts"><button type="button" class="btn btn--solid lrwide" data-act="next">' + (S.i + 1 < total ? 'Next question' : 'See results') + '</button></div>';
      }
    }
    return h + '<p class="dnote lrend"><button type="button" class="link-btn" data-act="end">End this session</button></p></div>';
  }

  function viewResults() {
    T = 'Results';
    if (R && R.kind === 'exam') { T = R.title + ' results'; return viewExamResults(); }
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
    if (R.cards) h += '<section class="lrcard"><p>' + R.cards + ' card' + (R.cards === 1 ? '' : 's') + ' reviewed.</p></section>';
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
      if (t === 'guide') { if (!GU || !GU.has(a[1])) return missing(); var gh = GU.html(a[1]); T = GU.title(); return gh; }
      if (t === 'essentials') return viewEss(a[1], a[3], a[4]);
      if (t === 'cards') return deck(a[1], a[3]).length ? viewCards(a[1], a[3]) : missing();
      if (t === 'grid') return viewGrid(a[1], a[3]);
      if (!hasTool(a[1], t)) return missing();
      if (t === 'family') return viewFamily(a[1]);
      if (t === 'receptors') return viewReceptors(a[1]);
      if (t === 'depots') return viewDepots(a[1]);
      if (t === 'monitoring') return viewMonitoring(a[1], a[3]);
      if (t === 'interactions') return viewInteractions(a[1]);
      if (t === 'cases') return viewCases(a[1]);
      if (t === 'names') return viewNames(a[1]);
      if (t === 'mnemonics') return viewMnemonics(a[1]);
      if (t === 'exam') return viewExam(a[1]);
      return missing();
    }
    if (r === 'effect') return L.effects[a[1]] ? viewEffect(a[1]) : missing();
    if (r === 'mnemonics') return viewMn(a[1] || '', a[2] ? decodeURIComponent(a[2]) : '');
    if (r === 'emergencies') return viewEmerg();
    if (r === 'quiz') return BY[a[1]] ? viewQuiz(a[1]) : missing();
    if (r === 'mock') return viewMock();
    if (r === 'reports') return viewReports();
    if (r === 'progress') return viewProgress();
    if (r === 'drill') return DRILLS[a[1]] && drillIds(a[1]).length ? viewDrill(a[1]) : missing();
    if (r === 'notes') return viewNotes(a[1] ? decodeURIComponent(a[1]) : '');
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
    if (k === 'tab') {
      var id = b.getAttribute('data-tab'); store.set('learnTab', id);
      [].forEach.call(document.querySelectorAll('.lrtab'), function (x) { var on = x === b; x.setAttribute('aria-selected', on); if (on) x.removeAttribute('tabindex'); else x.setAttribute('tabindex', '-1'); });
      [].forEach.call(document.querySelectorAll('.lrpanel'), function (x) { x.hidden = x.id !== 'lrpanel-' + id; });
      return;
    }
    if (k === 'jump') { var t = document.getElementById(b.getAttribute('data-to')); if (t) t.scrollIntoView({ behavior: window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' }); return; }
    if (k === 'mixed') return startMixed();
    if (k === 'quiz') { var qd = b.getAttribute('data-drug'); return start({ kind: 'drill', title: 'Quiz: ' + nm(qd), items: quizPick(qd, b.getAttribute('data-missed')).map(itemOf), back: '#/learn/quiz/' + qd }); }
    if (k === 'report') { var box = b.closest('.lrrep'), ta = box.querySelector('textarea'), ra = reports(), dt = new Date(); ra.push({ id: b.getAttribute('data-id'), t: b.getAttribute('data-text'), note: ta.value.trim().slice(0, 600), v: (window.APP_META || {}).version || '', on: dt.getFullYear() + '-' + ('0' + (dt.getMonth() + 1)).slice(-2) + '-' + ('0' + dt.getDate()).slice(-2) }); store.set('learnReports', ra.slice(-200)); ta.value = ''; box.querySelector('[role=status]').textContent = 'Saved on this device. Send your reports from Learn, My study, My reports.'; box.querySelector('summary').textContent = 'Reported. Add another note'; return; }
    if (k === 'rep-del') { var rd = reports(); rd.splice(+b.getAttribute('data-i'), 1); store.set('learnReports', rd); return rerender(); }
    if (k === 'rep-copy') { var out = document.getElementById('lr-repout'), msg = document.getElementById('lr-repmsg'); out.value = repText(); var no = function () { out.hidden = false; out.focus(); out.select(); msg.textContent = 'Select the text below and copy it.'; }; if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(out.value).then(function () { msg.textContent = 'Copied.'; }, no); else no(); return; }
    if (k === 'rdrill') return startDrill(b.getAttribute('data-kind'), b.getAttribute('data-scope') || '', b.getAttribute('data-back') || '');
    if (k === 'mock') { var mo = mockItems(); start({ kind: 'mock', title: 'Mock exam', items: mo.items, back: '#/learn/mock' }, { end: Date.now() + MOCK_MIN * 60000, pick: mo.items.map(function () { return null; }), flag: [], review: false, grp: mo.grp }); return tick(); }
    if (k === 'weak') { var tp = b.getAttribute('data-topic'), w = store.get('learnWeak', {}), r = reg(); return start({ kind: 'drill', title: tp, items: shuffle(Object.keys(w).filter(function (id) { return (r[id] || RC[id]) && w[id].t === tp; })).map(itemOf), back: '#/learn' }); }
    if (k === 'cards') return startCards(cls, b.getAttribute('data-sec') || '');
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
    if (k === 'drill-family') return start({ kind: 'drill', title: 'Which group?', back: '#/learn/class/' + cls + '/family', items: items(genGroups(cls, 'Groups: ' + low(cls), 8)) });
    if (k === 'drill-rx') { var rx = L.classes[cls].receptors || []; return start({ kind: 'drill', title: 'Effect to cause', back: '#/learn/class/' + cls + '/receptors', items: items(genFrom(rx.map(function (r) { return { r: r, why: r.note || '' }; }), function (x) { return (L.classes[cls].rxActs ? 'Action on which target explains **' : 'Blocking which target explains **') + lc(x.r.effect) + '**?'; }, function (x) { return x.r.target; }, null, 'Receptors: ' + low(cls), 6)) }); }
    if (k === 'drill-depot') { var dp = (L.classes[cls].depots || []).filter(function (x) { return BY[x.drug]; }); return start({ kind: 'drill', title: 'Depot intervals', back: '#/learn/class/' + cls + '/depots', items: items(genFrom(dp.map(function (x) { return { x: x, why: x.cover || '' }; }), function (y) { return 'How often is the **' + nm(y.x.drug) + '** depot usually given?'; }, function (y) { return y.x.every; }, null, 'Depots: ' + low(cls), 6)) }); }
    if (k === 'start-eff') { var ef = b.getAttribute('data-eff'); return start({ kind: 'effect', eff: ef, title: L.effects[ef].title, items: items(shuffle(pool(L.effects[ef])).slice(0, 5)), back: '#/learn/effect/' + ef }); }
    if (k === 'drill-red') { var qs = []; EMERG.forEach(function (x) { if (L.effects[x[0]]) qs = qs.concat(pool(L.effects[x[0]])); }); return start({ kind: 'drill', title: 'The red set', items: items(shuffle(qs).slice(0, 8)), back: '#/learn/emergencies' }); }
    if (k === 'reveal-all') { var card = b.closest('.lrcard'); [].forEach.call(card.querySelectorAll('.lrhide'), function (x) { x.classList.add('is-open'); x.setAttribute('aria-label', x.textContent); }); return; }
    if (k === 'drill-part') { var pk = b.getAttribute('data-part'), pt = { monitoring: 'When is it due?', interactions: 'Interactions drill', cases: 'Which profile fits?' }[pk]; return start({ kind: 'drill', title: pt, items: items(shuffle(pool(L.classes[cls][pk])).slice(0, +(b.getAttribute('data-n') || 8))), back: '#/learn/class/' + cls + '/' + pk }); }
    if (k === 'names') { var md = b.getAttribute('data-mode'); return start({ kind: 'drill', title: 'Name drill', items: items(genNames(cls, md, 15)), back: '#/learn/class/' + cls + '/names' }); }
    if (k === 'exam') { var ex = items(examItems(cls)); start({ kind: 'exam', cls: cls, title: 'Exam: ' + low(cls), items: ex, back: '#/learn/class/' + cls + '/exam' }, { end: Date.now() + EXAM_MIN * 60000, pick: ex.map(function () { return null; }), flag: [], review: false }); return tick(); }
    if (k === 'mine-add') { var mt = val('lr-mt'), mx = val('lr-mx'), mk0 = b.getAttribute('data-key') || cls; if (!mt || !mx) return say('Fill in both boxes first.'); var mm = store.get('learnMine', {}); (mm[mk0] = mm[mk0] || []).push({ t: mt, x: mx }); store.set('learnMine', mm); return rerender(); }
    if (k === 'mn-star') { var sid = b.getAttribute('data-id'), ss = mnStars(), son = !ss[sid]; if (son) ss[sid] = 1; else delete ss[sid]; store.set('learnMnStar', ss); [].forEach.call(document.querySelectorAll('.mnstar[data-id="' + sid + '"]'), function (x) { x.setAttribute('aria-pressed', son); x.textContent = son ? 'Starred' : 'Star'; }); return; }
    if (k === 'mn-run') { reg(); var mdir = b.getAttribute('data-dir'), msrs = store.get('learnSRS', {}), mtd = today(), mids = shuffle(mnScope(b.getAttribute('data-scope')).map(function (x) { return 'mn:' + x.id + ':' + mdir; }));
      function mrank(id) { var y = msrs[id]; return !y ? 0 : y.d <= mtd ? 1 : 2; }   // new ones first, then those due again
      mids.sort(function (p1, p2) { return mrank(p1) - mrank(p2); });
      return start({ kind: 'cards', title: 'Mnemonics: ' + (mdir === 'a' ? 'topic to mnemonic' : 'mnemonic to meaning'), items: shuffle(mids.slice(0, 10)).map(itemOf), back: location.hash }); }
    if (k === 'mine-del') { if (!confirm('Delete this mnemonic?')) return; var md2 = store.get('learnMine', {}), mk2 = b.getAttribute('data-key') || cls; (md2[mk2] || []).splice(+b.getAttribute('data-i'), 1); store.set('learnMine', md2); return rerender(); }
    if (k === 'note-save') { var nk = b.getAttribute('data-key'), ns = store.get('learnNotes', {}), nt = val('lr-note'); if (nt) ns[nk] = { t: nt, d: today() }; else delete ns[nk]; store.set('learnNotes', ns); document.getElementById('lr-saved').textContent = nt ? 'Saved.' : 'Note removed.'; return; }
    if (k === 'card-add') { var cq = val('lr-cq'), ca = val('lr-ca'); if (!cq || !ca) return say('Write a question and an answer first.'); keepNote(b.getAttribute('data-key')); var cc = store.get('learnCards', []); cc.push({ id: 'own:' + Date.now().toString(36), k: b.getAttribute('data-key'), q: cq, a: ca }); store.set('learnCards', cc); return rerender(); }
    if (k === 'card-del') { if (!confirm('Delete this card?')) return; var di = b.getAttribute('data-id'), sr = store.get('learnSRS', {}); store.set('learnCards', store.get('learnCards', []).filter(function (c) { return c.id !== di; })); delete sr[di]; store.set('learnSRS', sr); return rerender(); }
    if (!S) return;
    if (S.exam) {
      var bi = +b.getAttribute('data-i');
      if (k === 'ex-pick') { S.exam.pick[S.i] = bi; rerender(); var pk2 = document.querySelectorAll('.lropt')[bi]; if (pk2) pk2.focus({ preventScroll: true }); return; }
      if (k === 'ex-flag') { S.exam.flag[S.i] = !S.exam.flag[S.i]; rerender(); return focusAct('ex-flag'); }
      if (k === 'ex-go') { S.i = bi; S.exam.review = false; rerender(); window.scrollTo(0, 0); return; }
      if (k === 'ex-review') { S.exam.review = true; rerender(); window.scrollTo(0, 0); return; }
      if (k === 'ex-end') return finishExam();
      return;
    }
    if (k === 'pick') { S.pick = +b.getAttribute('data-i'); rerender(); focusAct('sure'); return; }
    if (k === 'sure') { S.sure = b.getAttribute('data-v') === '1'; rerender(); focusAct('check'); return; }
    if (k === 'check') { if (S.pick == null || S.sure == null) return; check(); rerender(); focusAct('next'); return; }
    if (k === 'flip') { S.flip = true; rerender(); return; }
    if (k === 'rate') { var rc = S.cfg.items[S.i].card, rg = +b.getAttribute('data-g'); if (rc.own || rc.rc) { var rs = store.get('learnSRS', {}); rs[rc.id] = srsNext(rs[rc.id], rg); store.set('learnSRS', rs); if (rc.rc) { var rw = store.get('learnWeak', {}); if (rg <= 2) rw[rc.id] = { t: rc.topic, d: today() }; else delete rw[rc.id]; store.set('learnWeak', rw); } } else V.rate(rc.id, rg); return next(); }
    if (k === 'next') return next();
    if (k === 'end') { if (S.log.length || S.i) finish(); else { var bk = S.cfg.back || '#/learn'; S = null; location.hash = bk; } }
  }
  function val(id) { var el = document.getElementById(id); return el ? el.value.trim() : ''; }
  function say(t) { alert(t); }
  function keepNote(key) { var ns = store.get('learnNotes', {}), nt = val('lr-note'); if (nt) { ns[key] = { t: nt, d: today() }; store.set('learnNotes', ns); } }
  function focusAct(k) { var el = document.querySelector('.lr [data-act="' + k + '"]:not([disabled])'); if (el) el.focus({ preventScroll: true }); }
  function next() {
    if (S.i + 1 >= S.cfg.items.length) return finish();
    S.i++; S.pick = null; S.sure = null; S.shown = false; S.flip = false; rerender(); window.scrollTo(0, 0);
  }
  function after(a, again) {
    rerender = again || rerender;
    if (a[0] === 'class' && a[2] === 'guide') { if (GU) GU.after(a[1], a[3]); return; }
    var root = document.querySelector('.lr'); if (!root) return;
    root.addEventListener('click', function (e) { act(e, a); });
    root.addEventListener('change', function (e) { act(e, a); });
    root.addEventListener('input', mnFilter);
  }

  window.PDLearn = {
    html: html, after: after, hasClass: function (id) { return !!CLS[id]; },
    cards: function (cls, sec) { return deck(cls, sec).length; }, cardsDraft: function (cls) { return !!CD[cls] && CD[cls].status !== 'reviewed'; },
    title: function () { return T; }, hasDrug: function (id) { return !!BY[id]; },
    mnCount: function () { return mnAll().length; },
    quizCount: function (id) { return BY[id] ? drugItems(id).all.length : 0; },
    /* drug page: up to two mnemonics that include the drug (those about this drug alone first) */
    hook: function (id) {
      if (!BY[id]) return ''; var a = mnAll().filter(function (x) { return (x.from || []).indexOf(id) >= 0; }).sort(function (p, q) { return p.from.length - q.from.length; }), mine = mnMine('drug:' + id).length;
      if (!a.length && !mine) return '';
      return '<aside class="dhook"><p class="dhook__k">Memory hook</p>' + a.slice(0, 2).map(function (x) { return '<p><a href="#/learn/mnemonics/one/' + esc(x.id) + '"><strong>' + esc(x.phrase) + '</strong></a> <span>' + esc(x.title) + '</span></p>'; }).join('') +
        '<p class="dhook__m"><a href="#/learn/mnemonics/drug/' + esc(id) + '">' + (a.length > 2 ? 'All ' + a.length + ' for this drug' : mine ? 'Yours for this drug' : 'Practise, or add your own') + '</a></p></aside>';
    },
    /* Library page of a transmitter ('nt') or target: the mnemonics written from that page */
    libHook: function (kind, id) {
      var a = mnAll().filter(function (x) { return (x.lib || []).indexOf(kind + ':' + id) >= 0; });
      return a.length ? '<section class="lrcard"><h2>Memory hook' + (a.length === 1 ? '' : 's') + '</h2>' + a.map(function (x) { return '<p><a href="#/learn/mnemonics/one/' + esc(x.id) + '"><strong>' + esc(x.phrase) + '</strong></a><br><span class="lrrow__s">' + esc(x.title) + '</span></p>'; }).join('') + '</section>' : '';
    },
    meta: function () { var m = mixed(); return m.total ? m.total + ' to review today' : 'Classes and side effects'; },
    homeCards: function () { return Object.keys(L.classes).length || Object.keys(L.effects).length ? '<div class="lr lr--home">' + todayCard() + emergRow(EMERG.slice(0, 4).map(function (x) { return x[1].replace(' and torsades', '').replace('Neuroleptic malignant syndrome', 'NMS').replace('QT prolongation', 'QT'); }).join(', ')) + '</div>' : ''; },
    index: function () {
      var out = [{ title: 'Learn', text: 'learn lessons class essentials side effects pre-test post-test quiz drill emergencies', href: '#/learn', kind: 'Page' }];
      Object.keys(L.classes).forEach(function (id) { if (CLS[id]) out.push({ title: CLS[id].label + ' essentials', text: (CLS[id].baseLabel ? CLS[id].baseLabel.toLowerCase() + ' ' : '') + 'lesson class comparison grid family map receptor depots must-know boxed warnings monitoring timeline interactions name drill mnemonics exam mode notes special groups kidney liver pregnancy ' + CLS[id].label, href: '#/learn/class/' + id, kind: 'Lesson' }); });
      Object.keys(L.effects).forEach(function (id) { out.push({ title: L.effects[id].title, text: 'side effect lesson ' + (L.effects[id].lead || ''), href: '#/learn/effect/' + id, kind: 'Lesson' }); });
      if (GU) out = out.concat(GU.index());
      Object.keys(CD).forEach(function (id) { if (deck(id).length) out.push({ title: CLS[id].label + ' flashcards', text: 'flashcards flash cards study guide recall choice quiz ' + cardSecs(id).map(function (x) { return x.s.title; }).join(' '), href: '#/learn/class/' + id + '/cards', kind: 'Lesson' }); });
      out.push({ title: 'Mock exam', text: 'mock exam mixed paper timed test all classes score by class board review', href: '#/learn/mock', kind: 'Page' });
      out.push({ title: 'My progress', text: 'progress map overview done due weak classes side effects', href: '#/learn/progress', kind: 'Page' });
      out.push({ title: 'Interaction drill', text: 'interactions pairs drill recall what happens two drugs combine', href: '#/learn/drill/ix', kind: 'Page' });
      out.push({ title: 'Numbers drill', text: 'numbers to know drill figures onset cut-offs thresholds intervals side effects', href: '#/learn/drill/num', kind: 'Page' });
      out.push({ title: 'My notes', text: 'my notes own cards mnemonic', href: '#/learn/notes', kind: 'Page' });
      if (mnAll().length) out.push({ title: 'Mnemonics', text: 'mnemonics memory hooks aids acronyms by class topic drug starred mine practise', href: '#/learn/mnemonics', kind: 'Page' });
      mnAll().forEach(function (x) { out.push({ title: x.title + ': ' + x.phrase, text: 'mnemonic memory hook ' + mnLines(x).join(' ') + ' ' + (x.from || []).map(nm).join(' ') + ' ' + mnClsLabel(x.cls || 'across'), href: '#/learn/mnemonics/one/' + x.id, kind: 'Mnemonic' }); });
      return out;
    }
  };
})();
