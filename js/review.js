/* PsychDrugs draft review (web only; tools/build_www.js --release leaves this file out).
   #/review lists every Learn and Library part still in draft; #/review/<part> shows each point beside the text of the reviewed
   drug entries it came from and its sources, with OK / Needs a change / note. "Copy my review" makes a text to paste into chat.
   It changes no content: status is set in data/learn.js and data/library.js. Storage: pd:v1:reviewMarks {<item id>: {s, n, h}};
   h is a hash of the item, so a mark clears itself when the wording changes. Plain ES5. */
(function () {
  'use strict';
  var D = window.PD, V = window.PDView, LE = window.PD_LEARN || {}, LB = window.PD_LIB || {}, KEY = 'pd:v1:reviewMarks'; if (!D || !V) return;
  var fmt = V.fmt, BY = {}, CL = {}, T = 'Review drafts';
  D.drugs.forEach(function (d) { BY[d.id] = d; }); D.classes.forEach(function (c) { CL[c.id] = c; });
  Object.keys(LE.classes || {}).forEach(function (id) { if (LE.classes[id].label) CL[id] = { label: LE.classes[id].label }; });
  function marks() { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } }
  function put(m) { try { localStorage.setItem(KEY, JSON.stringify(m)); } catch (e) {} }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function hash(o) { var s = JSON.stringify(o), h = 5381; for (var i = 0; i < s.length; i++) h = (h * 33 ^ s.charCodeAt(i)) >>> 0; return h.toString(36); }
  function nm(id) { return BY[id] ? BY[id].name : id; }
  function ul(a) { return '<ul class="dlist">' + a.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>'; }
  function ext(u, l) { return '<a href="' + esc(u) + '" target="_blank" rel="noopener">' + esc(l || u) + '</a>'; }
  function dl(rows) { return '<dl class="libdl">' + rows.filter(function (r) { return r[1]; }).map(function (r) { return '<dt>' + esc(r[0]) + '</dt><dd>' + r[1] + '</dd>'; }).join('') + '</dl>'; }
  var LN = { H: 'High', M: 'Moderate', L: 'Low', N: 'None or minimal' };

  /* ---------- what the entries say ---------- */
  var GET = {
    monitoring: ['Monitoring', function (d) { return d.monitoring; }], interactions: ['Interactions', function (d) { return d.interactions; }],
    approved: ['Approved for', function (d) { return (d.indications || {}).approved; }],
    boxed: ['Boxed warning', function (d) { return d.boxed; }], mechanism: ['Mechanism', function (d) { return [d.mechanism]; }],
    serious: ['Serious effects', function (d) { return (d.effects || {}).serious; }], dose: ['Dose notes', function (d) { return (d.dose || {}).notes; }],
    pk: ['Kinetics', function (d) { return (d.pk || {}).notes; }], lai: ['Long-acting injection', function (d) { return d.lai ? Object.keys(d.lai).map(function (k) { return d.lai[k]; }) : []; }]
  };
  ['renal:Kidney', 'hepatic:Liver', 'elderly:Older adults', 'pediatric:Under 18', 'pregnancy:Pregnancy'].forEach(function (x) { x = x.split(':'); GET[x[0]] = [x[1], function (d) { return [(d.special || {})[x[0]]]; }]; });
  function level(k) { return function (d) { var p = (CL[d.cls].profile || []).filter(function (x) { return x[0] === k; })[0]; return [(p ? p[1] : k) + ': **' + (LN[(d.profile || {})[k]] || 'not rated') + '**']; }; }
  function evidence(ids, fields) {
    ids = (ids || []).filter(function (id, i, a) { return BY[id] && a.indexOf(id) === i; }); if (!ids.length) return '';
    return '<details class="lrsrc rv__ev"><summary>What the drug entr' + (ids.length === 1 ? 'y says' : 'ies say') + ' (' + ids.length + ')</summary>' + ids.map(function (id) {
      var d = BY[id];
      return '<div class="rv__e"><p><a href="#/drugs/d/' + esc(id) + '"><strong>' + esc(d.name) + '</strong></a></p>' + fields.map(function (f) {
        var g = f.slice(0, 2) === 'p:' ? ['Rated', level(f.slice(2))] : GET[f], a = (g[1](d) || []).filter(Boolean);
        return a.length ? '<p class="rv__f">' + esc(g[0]) + '</p>' + ul(a.map(fmt)) : '';
      }).join('') + '<p class="rv__s">Label: ' + ((d.sources || []).filter(function (s) { return s.url; }).slice(0, 3).map(function (s) { return ext(s.url, s.label); }).join('; ') || 'none listed') + '</p></div>';
    }).join('') + '</details>';
  }
  function srcs(a) { a = (a || []).filter(function (s) { return s && s.url; }); return a.length ? '<p class="rv__s">Sources: ' + a.map(function (s) { return ext(s.url, s.label); }).join('; ') + '</p>' : ''; }
  function keys(k) { return srcs((k || []).map(function (x) { var s = (LB.src || {})[x]; return s && { label: s[0], url: s[1] }; })); }
  function ques(q, fields) {
    return { id: q.id, t: q.stem, raw: q, h: '<ol class="rv__o" type="A">' + q.options.map(function (o, i) { var w = (q.whyNot || [])[i]; return '<li' + (i === q.answer ? ' class="is-ans"' : '') + '>' + fmt(o.t) + (i === q.answer ? ' <b>(answer)</b>' : w ? ' <span class="lrsub">' + fmt(w) + '</span>' : '') + '</li>'; }).join('') + '</ol><p><b>Why:</b> ' + fmt(q.why || '') + '</p>' + srcs(q.sources) + evidence(q.from, q.cmp ? ['p:' + q.cmp] : fields) };
  }

  /* ---------- the parts ---------- */
  var PARTS = [];
  function part(id, group, name, status, see, tip, items) { if (status && status !== 'reviewed' && items.length) PARTS.push({ id: id, group: group, name: name, see: see, tip: tip, items: items }); }
  var COL = { kidney: 'renal', liver: 'hepatic', older: 'elderly', children: 'pediatric', pregnancy: 'pregnancy' };
  var MN = { 'ap-mn-1': ['boxed'], 'ap-mn-2': ['mechanism'], 'ap-mn-3': ['p:qtc'], 'ap-mn-4': ['p:prolactin'], 'ap-mn-5': ['interactions'], 'ap-mn-6': ['dose', 'pk'], 'ss-mn-1': ['dose', 'hepatic'], 'ss-mn-2': ['p:interact'], 'ss-mn-3': ['mechanism'], 'ss-mn-4': ['p:sexual'] };
  Object.keys(LE.classes || {}).forEach(function (cls) {
    var c = LE.classes[cls], g = 'Learn: ' + (CL[cls] ? CL[cls].label : cls), u = '#/learn/class/' + cls + '/', x, ess = [], ds = D.drugs.filter(function (d) { return d.cls === (c.cls || cls) && (!c.groups || c.groups.indexOf(d.group) >= 0) && d.status === 'reviewed' && !d.historical && !d.kind; }).map(function (d) { return d.id; });
    // the lesson itself: boxed card, family map, receptor rows, depots, must-know points, then the test questions
    if ((x = c.boxed)) ess.push({ id: 'boxed', t: 'Boxed warnings: shared and exceptions', raw: x, h: '<p>' + fmt(x.shared) + '</p>' + ul((x.exceptions || []).map(function (e) { return '<b>' + esc(e.drugs.map(nm).join(', ')) + ':</b> ' + fmt(e.text); })) + ((x.none || []).length ? '<p>None listed: ' + esc(x.none.map(nm).join(', ')) + '</p>' : '') + srcs(x.sources) + evidence(ds, ['boxed']) });
    if (c.familyRule || (c.tags || []).length) ess.push({ id: 'family', t: 'Family map: rule and labels', raw: [c.familyRule, c.tags], h: '<p>' + fmt(c.familyRule || '') + '</p>' + ul((c.tags || []).map(function (t) { return '<b>' + esc(t.label) + ':</b> ' + esc(t.drugs.map(nm).join(', ')); })) + evidence((c.tags || []).reduce(function (a, t) { return a.concat(t.drugs); }, []), ['mechanism', 'approved']) });
    if ((c.receptors || []).length) ess.push({ id: 'receptors', t: 'Receptor to effect', raw: c.receptors, h: ul(c.receptors.map(function (r) { return '<b>' + esc(r.target) + ':</b> ' + esc(r.effect) + '. ' + fmt(r.note || '') + srcs(r.sources); })) });
    if ((c.depots || []).length) ess.push({ id: 'depots', t: 'Depots and forms', raw: [c.depots, c.shortActing], h: ul(c.depots.map(function (r) { return '<b>' + esc(nm(r.drug)) + ':</b> ' + fmt(r.every) + '. ' + fmt(r.cover) + (r.extra ? '. ' + fmt(r.extra) : ''); }).concat((c.shortActing || []).map(function (r) { return '<b>' + esc(nm(r.drug)) + ':</b> ' + fmt(r.text); }))) + evidence(c.depots.map(function (r) { return r.drug; }), ['lai']) });
    (c.mustKnow || []).forEach(function (m, i) { ess.push({ id: m.id, t: 'Must-know ' + (i + 1) + ': ' + m.title, raw: m, h: '<p>' + fmt(m.text).replace(/\{\{(.+?)\}\}/g, '<u>$1</u>') + '</p>' + srcs(m.sources) + evidence(m.drugs, ['boxed', 'dose', 'serious', 'monitoring', 'interactions', 'pregnancy']) }); });
    part(cls + '-essentials', g, 'Essentials: the lesson', c.status, u + 'essentials/know/1', 'Are these the ten points worth knowing? Underlined words are hidden until tapped.', ess);
    part(cls + '-questions', g, 'Essentials: pre-test, post-test, re-test', c.status, u + 'essentials', 'Is there exactly one right answer, and is each reason fair?', (c.questions || []).map(function (q) { var o = ques(q, ['dose', 'monitoring', 'interactions', 'serious', 'boxed']); o.t = ({ pre: 'Pre-test', post: 'Post-test', retest: 'Re-test' }[q.pool] || 'Question') + ': ' + q.stem; return o; }));
    if ((x = c.monitoring)) part(cls + '-monitoring', g, 'Monitoring timeline', x.status, u + 'monitoring', 'Check the timing words: weekly, at 12 weeks, every year.', x.tracks.map(function (t) {
      return { id: 'track-' + t.id, t: t.title, raw: t, h: dl(t.steps.map(function (s) { return [s.when, fmt(s.what)]; })) + (t.note ? '<p>' + fmt(t.note) + '</p>' : '') + srcs(t.sources) + evidence(t.from, ['monitoring']) };
    }).concat(x.questions.map(function (q) { return ques(q, ['monitoring', 'boxed']); })));
    if ((x = c.interactions)) part(cls + '-interactions', g, 'Interactions that matter', x.status, u + 'interactions', 'Check the direction (level up or down) and the action asked for.', x.pairs.map(function (p, i) {
      return { id: 'pair-' + (i + 1), t: p.a + ' + ' + p.b, raw: p, h: '<p><b>' + ({ up: 'Level rises', down: 'Level falls', risk: 'Added risk', no: 'Do not combine' }[p.dir] || esc(p.dir)) + '.</b> ' + fmt(p.text) + '</p>' + srcs(p.sources) + evidence(p.from, ['interactions']) };
    }).concat(x.questions.map(function (q) { return ques(q, ['interactions']); })));
    if ((x = c.special)) { var it = []; x.cols.forEach(function (co) {
      if (co.shared) it.push({ id: co.id + '-shared', t: co.label + ': line for the whole class', raw: co.shared, h: '<p>' + fmt(typeof co.shared === 'string' ? co.shared : co.shared.text || '') + '</p>' });
      co.cats.forEach(function (ca, i) { it.push({ id: co.id + '-' + (i + 1), t: co.label + ': ' + ca.label, raw: ca, h: '<div class="rv__pairs">' + Object.keys(ca.drugs).map(function (id) { var e = BY[id] && (BY[id].special || {})[COL[co.id]]; return '<div><p><a href="#/drugs/d/' + esc(id) + '"><strong>' + esc(nm(id)) + '</strong></a>' + (ca.drugs[id] ? ': ' + fmt(ca.drugs[id]) : '') + '</p><p class="rv__f">Entry says</p><p>' + (e ? fmt(e) : 'Nothing listed.') + '</p></div>'; }).join('') + '</div>' }); });
    }); part(cls + '-special', g, 'Special groups', x.status, u + 'grid', 'Is each drug under the right heading? The entry text is printed under each one.', it); }
    if ((x = c.cases)) part(cls + '-cases', g, 'Short cases', x.status, u + 'cases', 'Is the answer the only defensible one, and does the case sound real?', x.questions.map(function (q) { return ques(q, ['monitoring', 'interactions']); }));
    if ((x = c.mnemonics)) part(cls + '-mnemonics', g, 'Mnemonics', x.status, u + 'mnemonics', 'Is it easy to say, and does it cover what it claims to?', x.items.map(function (m) {
      return { id: m.id, t: m.title + ': ' + m.phrase, raw: m, h: ul(m.letters.map(function (l) { return '<b>' + esc(l[0]) + '</b> ' + fmt(l[1]); })) + (m.note ? '<p>' + fmt(m.note) + '</p>' : '') + srcs(m.sources) + evidence(m.from, MN[m.id] || ['boxed', 'mechanism']) };
    }));
  });
  var CDK = (window.PD_CARDS || {}).decks || {}, GDT = window.PD_GUIDE || {};
  Object.keys(CDK).forEach(function (cls) {
    var d = CDK[cls], g = (GDT.classes || {})[cls], secs = {}; if (!g) return;
    g.parts.forEach(function (p) { p.sections.forEach(function (s) { secs[s.id] = s; }); });
    part(cls + '-cards', 'Study guides', (CL[cls] ? CL[cls].label : cls) + ' flashcards', d.status, '#/learn/class/' + cls + '/cards', 'For each card: is there exactly one right answer, does any choice give itself away, and is the line under each wrong choice true?', d.cards.filter(function (c) { return secs[c.sec]; }).map(function (c) {
      var s = secs[c.sec], from = '<p class="rv__s">From the guide section <a href="#/learn/class/' + esc(cls) + '/guide/' + esc(c.sec) + '">' + esc(s.title) + '</a>. ' + ((s.src || []).map(function (k) { var x = (GDT.src || {})[k]; return x ? ext(x[1], x[0]) : ''; }).filter(Boolean).join('; ') || 'Sources: the drug entries named in that section') + '</p>';
      if (c.kind === 'choice') { var o = ques({ id: c.id, stem: c.stem, options: c.options.map(function (t) { return { t: t }; }), answer: c.answer, why: c.why, whyNot: c.whyNot }, []); o.raw = c; o.h += from; return o; }
      return { id: c.id, t: c.q, raw: c, h: '<p><b>Answer:</b> ' + fmt(c.a) + '</p>' + from };
    }));
  });
  if (window.PDGuide && PDGuide.review) PDGuide.review().forEach(function (g) { part(g.cls + '-guide' + (g.added ? '-added' : ''), 'Study guides', g.label + ' study guide' + (g.added ? ': sections added after your review' : ''), g.status, '#/learn/class/' + g.cls + '/guide', 'Only the newly written text is shown. Tables and drug profiles taken from reviewed parts are left out. Is each section correct, and is anything important missing?', g.items); });
  var S = LB.status || {}, G = 'Library';
  part('monitoring', G, 'Monitoring checklists', S.monitoring, '#/library/monitoring', 'Start here in the Library: these are the numbers people may act on.', (LB.monitoring || []).map(function (m) {
    return { id: 'chk-' + m.id, t: m.name, raw: m, h: '<p>' + fmt(m.intro) + '</p>' + m.rows.map(function (r) { return '<h3>' + esc(r.p) + '</h3>' + dl([['Before starting', fmt(r.b || '')], ['Early', fmt(r.e || '')], ['Ongoing', fmt(r.o || '')], ['Act on', fmt(r.a || '')]]); }).join('') + (m.note ? '<p>' + fmt(m.note) + '</p>' : '') + evidence(m.from, ['monitoring', 'boxed']) };
  }));
  part('nts', G, 'Neurotransmitters', S.nts, '#/library/nt', 'General facts here rest partly on search extracts, because some NCBI Bookshelf pages could not be opened.', (LB.nts || []).map(function (n) {
    return { id: 'nt-' + n.id, t: n.name, raw: n, h: '<p>' + esc(n.sum) + '</p>' + dl([['Made from', esc(n.make)], ['How it ends', esc(n.end)], ['Receptors', esc(n.rec)]]) + ul(n.clinic.map(fmt)) + keys(n.src) + evidence(n.from, ['mechanism']) };
  }));
  part('targets', G, 'Receptors and targets', S.targets, '#/library/targets', 'Drug lists hold only drugs whose own entry names the target, so some you expect may be missing. Say which to add.', (LB.targets || []).map(function (t) {
    var by = {}; Object.keys(t.drugs).forEach(function (d) { (by[t.drugs[d]] = by[t.drugs[d]] || []).push(nm(d)); });
    return { id: 'tg-' + t.id, t: t.name, raw: t, h: '<p>' + esc(t.sum) + '</p>' + (t.stim ? '<p class="rv__f">When stimulated</p>' + ul(t.stim.map(fmt)) : '') + (t.block ? '<p class="rv__f">When blocked or inhibited</p>' + ul(t.block.map(fmt)) : '') + dl(Object.keys(by).map(function (a) { return [a, esc(by[a].join(', '))]; })) + keys(t.src) + evidence(Object.keys(t.drugs), t.fam === 'Liver enzymes' ? ['interactions', 'pk'] : ['mechanism']) };
  }).concat(LB.effects ? [{ id: 'mapper', t: 'Side-effect mapper', raw: LB.effects, h: ul(LB.effects.map(function (e) { var t = (LB.targets || []).filter(function (x) { return x.id === e.t; })[0]; return esc(e.e) + ': ' + (e.how === 'block' ? 'blocking ' : 'stimulating ') + '<b>' + esc(t ? t.name : e.t) + '</b>'; })) }] : []));
  part('circuits', G, 'Symptoms and circuits', S.circuits, '#/library/circuits', 'The models are simplified on purpose. Flag any that is too simple to be fair.', (LB.circuits || []).map(function (c) {
    return { id: 'cx-' + c.id, t: c.sym, raw: c, h: dl([['Circuit', esc(c.cir)], ['What goes wrong', esc(c.idea)], ['Drugs aim for', esc(c.aim)]]) + keys(c.src) };
  }));
  part('nbn', G, 'Nomenclature (NbN)', S.nbn, '#/library/nbn', 'Read by machine from an older edition of the glossary PDF. Spot-check a few rows against the PDF.', (LB.nbn || []).map(function (r, i) {
    return { id: 'nbn-' + (i + 1), t: r.drugs.map(nm).join(', '), raw: r, h: dl([['Old name', esc(r.old)], ['Domain', esc(r.dom)], ['Mode of action', esc(r.mode)]]) + keys(['nbn']) };
  }));
  if (LB.diagrams) { var X = LB.diagrams, di = [];
    di.push({ id: 'dg-spectrum', t: X.spectrum.title, raw: X.spectrum, h: ul(X.spectrum.zones.map(function (z) { return '<b>' + esc(z.label) + ':</b> ' + fmt(z.alone) + ' With an agonist present: ' + fmt(z.withAg); })) + Object.keys(X.spectrum.presets).map(function (k) { var p = X.spectrum.presets[k]; return '<p class="rv__f">' + esc(p.title) + '</p>' + ul(p.marks.map(function (m) { return '<b>' + esc(m.label) + ':</b> ' + fmt(m.text); })) + '<p>' + fmt(p.note) + '</p>' + keys(p.src); }).join('') + keys(X.spectrum.src) });
    Object.keys(X.occupancy).forEach(function (k) { var o = X.occupancy[k]; di.push({ id: 'dg-occ-' + k, t: o.title, raw: o, h: dl(o.bands.map(function (b) { return [b.from + ' to ' + b.to + '%', '<b>' + esc(b.label) + '.</b> ' + fmt(b.text)]; })) + '<p>' + fmt(o.note) + '</p>' + ul(o.notes.map(fmt)) + keys(o.src) }); });
    X.pathways.states.forEach(function (s) { di.push({ id: 'dg-path-' + s.id, t: X.pathways.title + ': ' + s.label, raw: s, h: dl(X.pathways.paths.map(function (p) { return [p.label, '<b>' + esc(X.pathways.levels[s.p[p.id].lv]) + '.</b> ' + fmt(s.p[p.id].text)]; })) + keys(X.pathways.src) }); });
    part('diagrams', G, 'Diagrams', S.diagrams, '#/library/diagrams', 'Occupancy numbers come from single studies, named under each drawing.', di);
  }
  /* the Library expansion (data/library-more.js): only its own items, marked d:1 by js/libmerge.js, are listed here */
  var X2 = window.PD_LIB2;
  if (X2) { var S2 = X2.status || {}, G2 = 'Library expansion';
    var fl = function (a) { return a && a.length ? ul(a.map(function (f) { return fmt(f.t) + keys(f.s); })) : ''; }, pr = function (h, a) { return a && a.length ? '<p class="rv__f">' + h + '</p>' + ul(a.map(function (p) { return '<b>' + esc(p.n) + ':</b> ' + fmt(p.r) + keys(p.s); })) : ''; };
    var extra = function (m) { return dl([['Found in', fmt(m.loc || '')], ['How it works', fmt(m.signal || '')], ['Not in this app', esc((m.others || []).join('; '))]]) + pr('Pathways', m.paths) + pr('Receptor types', m.receptors) + fl(m.facts); };
    var moreOf = function (sec, list) { var m = (X2.more || {})[sec] || {}; return Object.keys(m).map(function (id) { var t = (list || []).filter(function (x) { return x.id === id; })[0]; return { id: 'more-' + id, t: (t ? t.name : id) + ': added text', raw: m[id], h: extra(m[id]) + keys(m[id].s) }; }); };
    part('x-monitoring', G2, 'Monitoring: added rows', S2.monitoring, '#/library/monitoring', 'Start here: these are the lines people may act on.', Object.keys(X2.monitoring || {}).reduce(function (a, id) { return a.concat(X2.monitoring[id].map(function (r, i) { return { id: 'm-' + id + '-' + (i + 1), t: nm(id) + ': ' + r.p, raw: r, h: dl([['Before starting', fmt(r.b || '')], ['Early', fmt(r.e || '')], ['Ongoing', fmt(r.o || '')], ['Act on', fmt(r.a || '')]]) + keys(r.s) }; })); }, []));
    part('x-nts', G2, 'Neurotransmitters', S2.nts, '#/library/nt', 'Six new pages, and fuller text for the ten you reviewed.', (X2.nts || []).map(function (n) { return { id: 'nt-' + n.id, t: n.name, raw: n, h: '<p>' + esc(n.sum) + '</p>' + dl([['Made from', esc(n.make)], ['How it ends', esc(n.end)], ['Receptors', esc(n.rec)]]) + ul(n.clinic.map(fmt)) + extra(n) + keys(n.s) }; }).concat(moreOf('nts', LB.nts)));
    part('x-targets', G2, 'New receptors and targets', S2.targets, '#/library/targets', 'Check the clinical facts first: trial results, approvals and warnings.', (X2.targets || []).map(function (t) { var by = {}; Object.keys(t.drugs || {}).forEach(function (d) { (by[t.drugs[d]] = by[t.drugs[d]] || []).push(nm(d)); });
      return { id: 'tg-' + t.id, t: t.name, raw: t, h: '<p>' + esc(t.sum) + '</p>' + pr2('When stimulated', t.stim) + pr2('When blocked or inhibited', t.block) + dl(Object.keys(by).map(function (a) { return [a, esc(by[a].join(', '))]; })) + extra(t) + keys(t.s) + evidence(Object.keys(t.drugs || {}), t.fam === 'Liver enzymes' ? ['interactions', 'pk'] : ['mechanism']) }; }));
    part('x-targets-more', G2, 'Receptors and targets: added text', S2.targets, '#/library/targets', 'Extra text for the 33 targets you already reviewed.', moreOf('targets', LB.targets));
    part('x-circuits', G2, 'Symptoms and circuits by disorder', S2.circuits, '#/library/circuits', 'Is each theory worded as a theory, and is the drug line fair?', (X2.circuits || []).map(function (c) { return { id: 'cx-' + c.id, t: c.group + ': ' + c.sym, raw: c, h: dl([['Circuit', fmt(c.cir)], ['What goes wrong', fmt(c.idea)], ['Drugs aim for', fmt(c.aim)]]) + keys(c.s) + evidence(c.from, ['approved', 'mechanism']) }; }));
    part('x-nbn', G2, 'NbN: more drugs', S2.nbn, '#/library/nbn', '“Described by mechanism” rows are not official NbN names.', (X2.nbn || []).map(function (r, i) { return { id: 'nbn-' + (i + 1), t: r.drugs.map(nm).join(', '), raw: r, h: dl([['Old name', esc(r.old)], ['Domain', esc(r.dom)], ['Mode of action', esc(r.mode)], ['Status', r.official ? 'Listed in an NbN source' : 'Described by mechanism']]) + keys(r.s) + evidence(r.drugs, ['mechanism']) }; }));
    var dx = Object.keys(X2.occupancy || {}).map(function (k) { var o = X2.occupancy[k]; return { id: 'occ-' + k, t: o.title, raw: o, h: dl(o.bands.map(function (b) { return [b.from + ' to ' + b.to + '%', '<b>' + esc(b.label) + '.</b> ' + fmt(b.text)]; })) + '<p>' + fmt(o.note) + '</p>' + ul((o.notes || []).map(fmt)) + keys(o.src) }; });
    if (X2.pathway) dx.push({ id: 'path-thalamic', t: 'Fifth dopamine pathway: thalamic', raw: X2.pathway, h: '<p>' + esc(X2.pathway.path.from + ' to ' + X2.pathway.path.to) + '. ' + fmt(X2.pathway.path.role) + '</p><p>' + fmt(X2.pathway.text) + '</p>' + keys(X2.pathway.src) });
    part('x-diagrams', G2, 'Diagrams: more occupancy meters', S2.diagrams, '#/library/diagrams', 'Figures come from small imaging studies, named under each drawing.', dx);
  }
  function pr2(h, a) { return a && a.length ? '<p class="rv__f">' + h + '</p>' + ul(a.map(fmt)) : ''; }
  PARTS.forEach(function (p) { p.items.forEach(function (i) { i.k = p.id + '/' + i.id; i.sum = hash(i.raw); }); });

  /* ---------- screens ---------- */
  function mk(m, i) { var x = m[i.k]; return x && x.h === i.sum ? x : {}; }
  function tally(p, m) { var o = { ok: 0, fix: 0, n: p.items.length }; p.items.forEach(function (i) { var s = mk(m, i).s; if (s) o[s]++; }); o.left = o.n - o.ok - o.fix; return o; }
  function say(t) { return t.left === t.n ? t.n + ' to check' : t.left ? t.left + ' left of ' + t.n + (t.fix ? ', ' + t.fix + ' to change' : '') : t.fix ? 'All checked, ' + t.fix + ' to change' : 'All ' + t.n + ' OK'; }
  function report() {
    var m = marks(), out = ['PsychDrugs draft review, version ' + ((window.APP_META || {}).version || '')];
    PARTS.forEach(function (p) {
      var t = tally(p, m); if (t.left === t.n && !p.items.some(function (i) { return mk(m, i).n; })) { out.push(p.id + ': not started (' + t.n + ')'); return; }
      out.push(p.id + ': ' + t.ok + ' OK, ' + t.fix + ' to change, ' + t.left + ' not checked');
      p.items.forEach(function (i) { var x = mk(m, i); if (x.s === 'fix' || x.n) out.push('  - [' + (x.s === 'fix' ? 'CHANGE' : x.s === 'ok' ? 'OK, note' : 'note only') + '] ' + i.id + ' (' + i.t.slice(0, 70) + '): ' + (x.n || 'no note').replace(/\s+/g, ' ')); });
    });
    return out.join('\n');
  }
  var ICO = '<svg class="crumb__ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  function wrap(back, bl, title, sub, body) { T = title; return '<div class="wrap page lr lib rv"><p class="crumb"><a href="' + back + '">' + ICO + bl + '</a></p><header class="page__head"><h1>' + esc(title) + '</h1><p>' + sub + '</p></header>' + body + '</div>'; }
  var COPY = '<div class="lracts"><button type="button" class="btn btn--solid" data-rv="copy">Copy my review</button></div><p class="dnote" role="status" data-rv-msg></p><textarea class="rv__out" rows="8" readonly hidden aria-label="Review text"></textarea>';
  function hub() {
    if (!PARTS.length) return wrap('#/', 'Home', 'Review drafts', 'Nothing is waiting for review.', '');
    var m = marks(), last = '';
    return wrap('#/', 'Home', 'Review drafts', 'For Dr. Navarro. Each point sits beside the drug entry or source it came from. Marks stay on this device until you copy them.',
      PARTS.map(function (p) { var h = p.group !== last ? '<h2 class="lrlabel">' + esc(p.group) + '</h2>' : ''; last = p.group; return h + '<a class="lrrow" href="#/review/' + p.id + '"><span class="lrrow__b"><span class="lrrow__t">' + esc(p.name) + '</span><span class="lrrow__s">' + say(tally(p, m)) + '</span></span><span class="lrrow__go" aria-hidden="true">&rsaquo;</span></a>'; }).join('') + COPY);
  }
  function card(i, m) {
    var x = mk(m, i);
    function b(s, l) { return '<button type="button" class="btn btn--small" data-rv="' + s + '" aria-pressed="' + (x.s === s) + '">' + l + '</button>'; }
    return '<section class="lrcard rv__c" data-k="' + esc(i.k) + '" data-s="' + (x.s || '') + '"><h2>' + fmt(i.t) + '</h2>' + i.h + '<div class="lracts lracts--2">' + b('ok', 'OK') + b('fix', 'Needs a change') + '</div><label class="lrfield rv__n"' + (x.s === 'fix' || x.n ? '' : ' hidden') + '>What should change?<textarea rows="2" maxlength="600">' + esc(x.n || '') + '</textarea></label></section>';
  }
  function one(id) {
    var ix = -1; PARTS.forEach(function (p, i) { if (p.id === id) ix = i; }); if (ix < 0) return hub();
    var p = PARTS[ix], m = marks(), nx = PARTS[ix + 1];
    return wrap('#/review', 'Review drafts', p.name, esc(p.group) + '. <a href="' + p.see + '">See it in the app</a>', '<p class="lrshared">' + esc(p.tip) + '</p><div class="rv__bar"><span data-rv-count>' + say(tally(p, m)) + '</span><button type="button" class="btn btn--small" data-rv="hide" aria-pressed="false">Hide checked</button></div>' +
      p.items.map(function (i) { return card(i, m); }).join('') + '<div class="lracts"><button type="button" class="btn" data-rv="rest">Mark the rest OK</button>' + (nx ? '<a class="btn" href="#/review/' + nx.id + '">Next: ' + esc(nx.name) + '</a>' : '') + '</div>' + COPY);
  }
  function after(id) {
    var r = document.querySelector('.rv'), p = PARTS.filter(function (x) { return x.id === id; })[0]; if (!r) return;
    function item(k) { return p.items.filter(function (i) { return i.k === k; })[0]; }
    function set(c, s) { var m = marks(), i = item(c.getAttribute('data-k')), x = mk(m, i), ta = c.querySelector('textarea'); m[i.k] = { s: s === undefined ? x.s : s, n: ta.value.trim(), h: i.sum }; if (!m[i.k].s && !m[i.k].n) delete m[i.k]; put(m); paint(c, (m[i.k] || {}).s); r.querySelector('[data-rv-count]').textContent = say(tally(p, m)); }
    function paint(c, s) { c.setAttribute('data-s', s || ''); ['ok', 'fix'].forEach(function (b) { c.querySelector('[data-rv="' + b + '"]').setAttribute('aria-pressed', s === b); }); c.querySelector('.rv__n').hidden = s !== 'fix' && !c.querySelector('textarea').value.trim(); }
    r.addEventListener('input', function (e) { var c = e.target.closest('.rv__c'); if (c) set(c); });
    r.addEventListener('click', function (e) {
      var b = e.target.closest('[data-rv]'); if (!b) return;
      var a = b.getAttribute('data-rv'), c = b.closest('.rv__c');
      if (c) { set(c, b.getAttribute('aria-pressed') === 'true' ? '' : a); if (a === 'fix' && c.getAttribute('data-s') === 'fix') c.querySelector('textarea').focus(); }
      else if (a === 'hide') { var on = r.classList.toggle('is-hiding'); b.setAttribute('aria-pressed', on); }
      else if (a === 'rest') { if (window.confirm('Mark every point not checked yet in this part as OK?')) [].forEach.call(r.querySelectorAll('.rv__c[data-s=""]'), function (x) { set(x, 'ok'); }); }
      else if (a === 'copy') {
        var out = r.querySelector('.rv__out'), msg = r.querySelector('[data-rv-msg]'); out.value = report(); out.hidden = false;
        var no = function () { out.focus(); out.select(); msg.textContent = 'Select the text below and copy it, then paste it into the chat.'; };
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(out.value).then(function () { msg.textContent = 'Copied. Paste it into the chat with Claude.'; }, no); else no();
      }
    });
  }
  window.PDReview = {
    html: function (a) { return a[0] ? one(a[0]) : hub(); }, after: function (a) { after(a[0]); }, title: function () { return T; }, parts: PARTS, report: report,
    index: function () { return PARTS.length ? [{ title: 'Review drafts', text: 'review drafts waiting for review check', href: '#/review', kind: 'Page' }] : []; }
  };
})();
