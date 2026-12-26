/* PsychDrugs Library: transmitters, receptors and targets, class cheat sheets, drawings, symptoms and circuits, NbN names,
   monitoring checklists. Routes: #/library, #/library/<part>[/<id>]. Content: data/library.js (window.PD_LIB), plus sheets and
   the side-effect ring made from the reviewed entries in data/drugs.js. Parts carry a status; drafts show a tag.
   Uses the .lr classes of css/learn.css. Plain ES5, no storage. */
(function () {
  'use strict';
  var D = window.PD, V = window.PDView, L = window.PD_LIB || {}, DIA = window.PDDia; if (!D || !V) return;
  var fmt = V.fmt, T = 'Library', BY = {}, st = L.status || {};
  D.drugs.forEach(function (d) { if (d.status === 'reviewed' && !d.historical && !d.kind) BY[d.id] = d; });
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function find(a, id) { a = a || []; for (var i = 0; i < a.length; i++) if (a[i].id === id) return a[i]; return null; }
  function dl(id) { return BY[id] ? '<a href="#/drugs/d/' + esc(id) + '">' + esc(BY[id].name) + '</a>' : ''; }
  function dls(ids) { return ids.filter(function (i) { return BY[i]; }).sort(function (a, b) { return BY[a].name < BY[b].name ? -1 : 1; }).map(dl).join(', '); }
  function tl(id) { var t = find(L.targets, id); return t ? '<a class="filter" href="#/library/targets/' + id + '">' + esc(t.name.replace(/ \(.*\)$/, function (m) { return /^ \((SERT|NET|DAT|VMAT2|GAT-1|PDE5)\)$/.test(m) ? m : ''; })) + '</a>' : ''; }
  function nl(id) { var n = find(L.nts, id); return n ? '<a class="filter" href="#/library/nt/' + id + '">' + esc(n.name) + '</a>' : ''; }
  function chips(a) { return '<div class="lrchips">' + a.join('') + '</div>'; }
  function sources(keys, from) {
    var a = (keys || []).map(function (k) { var x = (L.src || {})[k]; return x ? '<li><a href="' + esc(x[1]) + '" target="_blank" rel="noopener">' + esc(x[0]) + '</a></li>' : ''; }).filter(Boolean), f = dls(from || []);
    if (f) a.push('<li>Drug entries: ' + f + '</li>');
    return a.length ? '<details class="lrsrc"><summary>Sources</summary><ul>' + a.join('') + '</ul></details>' : '';
  }
  var ICO = '<svg class="crumb__ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  function tag(k) { return st[k] && st[k] !== 'reviewed' ? ' <span class="lrtag lrtag--draft" title="Waiting for review">Draft</span>' : ''; }
  function dt(o) { return o && o.d ? ' <span class="lrtag lrtag--draft" title="Waiting for review">Draft</span>' : ''; }
  /* facts: each line carries links to its own sources */
  function refs(keys) { return (keys || []).map(function (k) { var x = (L.src || {})[k]; return x ? '<a class="libref" href="' + esc(x[1]) + '" target="_blank" rel="noopener">' + esc(x[0]) + '</a>' : ''; }).filter(Boolean).join(' '); }
  function facts(a) { return a && a.length ? '<ul class="dlist libfacts">' + a.map(function (f) { return '<li>' + fmt(f.t) + '<span class="librefs">' + refs(f.s) + '</span></li>'; }).join('') + '</ul>' : ''; }
  function parts2(h, a) { return a && a.length ? '<section class="lrcard"><h2>' + h + '</h2><dl class="libdl libdl--stack">' + a.map(function (p) { return '<dt>' + esc(p.n) + '</dt><dd>' + fmt(p.r) + '</dd>'; }).join('') + '</dl></section>' : ''; }
  function keysOf(m) { var o = []; if (!m) return o; [m.s].concat((m.facts || []).map(function (x) { return x.s; }), (m.paths || []).map(function (x) { return x.s; }), (m.receptors || []).map(function (x) { return x.s; })).forEach(function (a) { (a || []).forEach(function (k) { if (o.indexOf(k) < 0) o.push(k); }); }); return o; }
  function uni(a, b) { return (a || []).concat((b || []).filter(function (x) { return (a || []).indexOf(x) < 0; })); }
  function fold(name, n, body, open) { return '<details class="libgrp"' + (open ? ' open' : '') + '><summary><span>' + esc(name) + '</span><span class="libgrp__n">' + n + '</span></summary>' + body + '</details>'; }
  function page(title, sub, k, body, back, item) {
    T = title; back = back || ['#/library', 'Library'];
    return '<div class="wrap page lr lib"><p class="crumb"><a href="' + back[0] + '">' + ICO + esc(back[1]) + '</a></p><header class="page__head"><h1>' + esc(title) + (item ? dt(item) : tag(k)) + '</h1>' + (sub ? '<p>' + sub + '</p>' : '') + '</header>' + body + '<p class="dnote">A study aid, not a prescribing tool.</p></div>';
  }
  function row(href, t, s, o) { return '<a class="lrrow" href="' + href + '"><span class="lrrow__b"><span class="lrrow__t">' + esc(t) + dt(o) + '</span>' + (s ? '<span class="lrrow__s">' + esc(s) + '</span>' : '') + '</span><span class="lrrow__go" aria-hidden="true">&rsaquo;</span></a>'; }
  function lab(t) { return '<h2 class="lrlabel">' + esc(t) + '</h2>'; }
  function ul(a) { return '<ul class="dlist">' + a.map(function (x) { return '<li>' + fmt(x) + '</li>'; }).join('') + '</ul>'; }
  function groups(a, key) { var o = [], m = {}; a.forEach(function (x) { if (!m[x[key]]) { m[x[key]] = []; o.push(x[key]); } m[x[key]].push(x); }); return o.map(function (k) { return [k, m[k]]; }); }

  /* the parts, in menu order. has() is false when a store build has left a draft part out */
  var PARTS = [
    ['nt', 'Neurotransmitters', 'nts', 'How each is made, cleared and used by drugs', function () { return L.nts; }],
    ['targets', 'Receptors and targets', 'targets', 'What happens when each is switched on or blocked', function () { return L.targets; }],
    ['cheat', 'Cheat sheets', '', 'One printable sheet per drug class', function () { return sheets().length; }],
    ['diagrams', 'Diagrams', 'diagrams', 'Four drawings to slide, tap and compare', function () { return DIA && L.diagrams; }],
    ['circuits', 'Symptoms and circuits', 'circuits', 'From symptom to circuit to target', function () { return L.circuits; }],
    ['nbn', 'Nomenclature (NbN)', 'nbn', 'Drug names by mechanism, not by illness', function () { return L.nbn; }],
    ['monitoring', 'Monitoring checklists', 'monitoring', 'What to check, when, and what to act on', function () { return L.monitoring; }]];
  function parts() { return PARTS.filter(function (p) { return p[4](); }); }

  function hub() { return page('Library', 'The science behind the drug pages.', '', parts().map(function (p) { return '<a class="lrrow" href="#/library/' + p[0] + '"><span class="lrrow__b"><span class="lrrow__t">' + p[1] + tag(p[2]) + '</span><span class="lrrow__s">' + p[3] + '</span></span><span class="lrrow__go" aria-hidden="true">&rsaquo;</span></a>'; }).join(''), ['#/', 'Home']); }

  function nt(id) {
    if (!id) return page('Neurotransmitters', '', 'nts', L.nts.map(function (n) { return row('#/library/nt/' + n.id, n.name + (n.aka ? ' (' + n.aka + ')' : ''), n.sum, n); }).join(''));
    var n = find(L.nts, id); if (!n) return none();
    var cx = (L.circuits || []).filter(function (c) { return c.nts.indexOf(id) >= 0; }), m = n.more || {};
    function cr(a) { return a.map(function (c) { return row('#/library/circuits/' + c.id, c.sym, c.cir, c); }).join(''); }
    return page(n.name, esc(n.sum), 'nts', '<section class="lrcard"><dl class="libdl"><dt>Made from</dt><dd>' + esc(n.make) + '</dd><dt>How it ends</dt><dd>' + esc(n.end) + '</dd><dt>Receptors</dt><dd>' + esc(n.rec) + '</dd></dl></section>' +
      '<section class="lrcard"><h2>Why it matters</h2>' + ul(n.clinic) + '</section>' +
      parts2('Pathways' + dt(m), m.paths || n.paths) + parts2('Receptor types' + dt(m), m.receptors || n.receptors) + (m.facts || n.facts ? '<section class="lrcard"><h2>Worth knowing' + dt(m) + '</h2>' + facts(m.facts || n.facts) + '</section>' : '') +
      lab('Drug targets') + chips(L.targets ? uni(n.targets, L.targets.filter(function (t) { return t.nt === id; }).map(function (t) { return t.id; })).map(tl) : []) +
      (cx.length ? lab('Symptoms and circuits') + (cx.length > 6 ? cr(cx.slice(0, 5)) + fold('More symptoms', cx.length - 5, cr(cx.slice(5))) : cr(cx)) : '') + (window.PDLearn && PDLearn.libHook ? PDLearn.libHook('nt', id) : '') + sources(uni(n.src, uni(keysOf(n), keysOf(m))), n.from), ['#/library/nt', 'Neurotransmitters'], n);
  }

  function targets(id) {
    if (!id) {
      var ef = {}, eo = []; L.effects.forEach(function (e) { if (!ef[e.e]) { ef[e.e] = []; eo.push(e.e); } ef[e.e].push(e); });
      return page('Receptors and targets', '', 'targets', '<section class="lrcard"><h2>Side-effect mapper</h2><p>Start from the side effect and find the target behind it.</p><div class="libmap">' + eo.map(function (e) { return '<div><span>' + esc(e) + '</span><span>' + ef[e].map(function (x) { var t = find(L.targets, x.t); return '<a href="#/library/targets/' + x.t + '">' + esc((x.how === 'block' ? 'Blocking ' : 'Stimulating ') + short(t)) + '</a>'; }).join('<br>') + '</span></div>'; }).join('') + '</div>' + sources(['apt', 'apt2', 'ssri', 'adt', 'traz']) + '</section>' +
        groups(L.targets, 'fam').map(function (g) { return fold(g[0], g[1].length, g[1].slice().sort(function (x, y) { return x.name.toLowerCase() < y.name.toLowerCase() ? -1 : 1; }).map(function (t) { return row('#/library/targets/' + t.id, t.name, t.sum, t); }).join('')); }).join(''));
    }
    var t = find(L.targets, id); if (!t) return none();
    var m = t.more || (t.facts ? t : {}), by = {}, o = []; t.drugs = t.drugs || {}; Object.keys(t.drugs).forEach(function (d) { if (!BY[d]) return; var a = t.drugs[d]; if (!by[a]) { by[a] = []; o.push(a); } by[a].push(d); });
    var enz = t.fam === 'Transporters' || t.fam === 'Enzymes' || t.fam === 'Liver enzymes', dia = '';
    if (DIA && L.diagrams) { if (L.diagrams.occupancy[id]) dia += DIA.html({ kind: 'occupancy', target: id }); if (L.diagrams.spectrum.presets[id]) dia += DIA.html({ kind: 'spectrum', preset: id }); }
    return page(t.name, esc(t.sum), 'targets', (m.loc || m.signal ? '<section class="lrcard"><h2>Where and how' + (t.more ? dt(m) : '') + '</h2><dl class="libdl">' + (m.loc ? '<dt>Found in</dt><dd>' + fmt(m.loc) + '</dd>' : '') + (m.signal ? '<dt>How it works</dt><dd>' + fmt(m.signal) + '</dd>' : '') + '</dl></section>' : '') + (t.stim && t.stim.length ? '<section class="lrcard"><h2>When it is stimulated</h2>' + ul(t.stim) + '</section>' : '') + (t.block && t.block.length ? '<section class="lrcard"><h2>When it is ' + (id === 'a2d' ? 'bound by a drug' : enz ? 'inhibited' : 'blocked') + '</h2>' + ul(t.block) + '</section>' : '') +
      (m.facts && m.facts.length ? '<section class="lrcard"><h2>Worth knowing' + (t.more ? dt(m) : '') + '</h2>' + facts(m.facts) + '</section>' : '') +
      (o.length || (m.others || []).length ? '<section class="lrcard"><h2>Drugs that act here</h2>' + o.map(function (a) { return '<p><strong>' + esc(a) + ':</strong> ' + dls(by[a]) + '</p>'; }).join('') + ((m.others || []).length ? '<p><strong>Not in this app:</strong> ' + esc(m.others.join('; ')) + '</p>' : '') + '<p class="dnote">Drug lists come from the reviewed entries and the sources below. They are not complete.</p></section>' : '') + dia +
      (t.nt ? lab('Transmitter') + chips([nl(t.nt)]) : '') + (window.PDLearn && PDLearn.libHook ? PDLearn.libHook('target', id) : '') + sources(uni(t.src, keysOf(m)), Object.keys(t.drugs)), ['#/library/targets', 'Receptors and targets'], t);
  }
  function short(t) { var m = /\(([^),]+)\)$/.exec(t.name); return m && t.fam === 'Transporters' ? m[1] : /5-HT\S+|D2|H1|H3|Alpha-\d|Beta|NMDA|GABA-A|Mu-opioid/.exec(t.name) ? /5-HT\S+|D2|H1|H3|Alpha-\d|Beta|NMDA|GABA-A|Mu-opioid/.exec(t.name)[0].replace(/^(Alpha|Beta|Mu)/, function (x) { return x.toLowerCase(); }) : t.name.toLowerCase().replace('muscarinic acetylcholine', 'muscarinic'); }

  /* cheat sheets: made from the reviewed entries, so there is nothing extra to review */
  var LN = { H: 'High', M: 'Moderate', L: 'Low', N: 'None or minimal' };
  function sheets() { return D.classes.filter(function (c) { return D.drugs.some(function (d) { return BY[d.id] && d.cls === c.id; }); }); }
  function cheat(id, full) {
    if (!id) return page('Cheat sheets', 'One sheet per class, made from the reviewed drug entries.', '', sheets().map(function (c) { var n = D.drugs.filter(function (d) { return BY[d.id] && d.cls === c.id; }).length; return row('#/library/cheat/' + c.id, c.label, n + ' drug' + (n === 1 ? '' : 's')); }).join(''));
    var c = find(sheets(), id); if (!c) return none();
    full = full === 'full';
    var ds = D.drugs.filter(function (d) { return BY[d.id] && d.cls === id; }), dims = c.profile || [], base = '#/library/cheat/' + esc(id);
    function gs(f) { return c.groups.map(function (g) { var a = ds.filter(function (d) { return d.group === g.id; }).sort(function (x, y) { return x.name < y.name ? -1 : 1; }); return a.length ? f(g, a) : ''; }).join(''); }
    function line(k, v) { return v ? '<p><b>' + k + ':</b> ' + v + '</p>' : ''; }
    function join(a, n) { a = (a || []).map(function (x) { return x.replace(/\.$/, ''); }); return fmt((full ? a : a.slice(0, n)).join(full ? '. ' : '; ')) + (!full && a.length > n ? ' …' : ''); }
    var glance = dims.length ? '<section class="lrcard"><h2>Side effects at a glance</h2><div class="libmx" tabindex="0" role="region" aria-label="Side-effect levels, scrolls sideways"><table><thead><tr><th scope="col">Drug</th>' + dims.map(function (p) { return '<th scope="col">' + esc(p[1].replace(' and metabolic', '')) + '</th>'; }).join('') + '</tr></thead><tbody>' + gs(function (g, a) { return '<tr class="libmx__g"><th colspan="' + (dims.length + 1) + '" scope="colgroup">' + esc(g.short || g.label) + '</th></tr>' + a.map(function (d) { return '<tr><th scope="row">' + dl(d.id) + '</th>' + dims.map(function (p) { var l = (d.profile || {})[p[0]]; return '<td><span class="lv lv--' + (l || 'x') + '" title="' + (LN[l] || 'Not rated') + '">' + (l || '·') + '</span></td>'; }).join('') + '</tr>'; }).join(''); }) + '</tbody></table></div><p class="dnote">H high, M moderate, L low, N none or minimal, compared within this class.</p></section>' : '';
    return page(c.label + ' cheat sheet', ds.length + ' reviewed drugs. Check doses against current labeling.', '', '<div class="lracts libnoprint"><a class="btn btn--small' + (full ? '' : ' btn--solid') + '" href="' + base + '">Key points</a><a class="btn btn--small' + (full ? ' btn--solid' : '') + '" href="' + base + '/full">Everything</a><button type="button" class="btn btn--small" data-lib="print">Print or save as PDF</button></div>' + glance +
      gs(function (g, a) { return lab(g.label) + '<div class="libcards">' + a.map(function (d) { var x = d.dose || {};
        return '<section class="lrcard libdrug"><h2>' + dl(d.id) + '</h2><p>' + fmt(d.summary || '') + '</p>' + (d.boxed && d.boxed.length ? '<p class="libbox"><b>Boxed:</b> ' + join(d.boxed, 2) + '</p>' : '') + line('Used for', join((d.indications || {}).approved, 4)) + (full ? line('Mechanism', fmt(d.mechanism || '')) : '') + line('Start', fmt(x.start || '')) + line(d.cls === 'supplement' ? 'Studied dose' : 'Range', fmt(x.range || '')) + (full ? line('Maximum', fmt(x.max || '')) : '') + line('Common', join((d.effects || {}).common, 4)) + line('Serious', join((d.effects || {}).serious, 3)) + line('Monitor', join(d.monitoring, 2)) + (full ? line('Interactions', join(d.interactions, 9)) : '') + '</section>'; }).join('') + '</div>'; }), ['#/library/cheat', 'Cheat sheets']);
  }

  function diagrams(kind, arg) {
    if (!DIA) return none();
    var list = DIA.list(), cur = null; list.forEach(function (d) { if (d.kind === kind) cur = d; });
    if (!cur) return page('Diagrams', 'Four drawings to slide, tap and compare. All are schematic.', 'diagrams', list.map(function (d) { return row('#/library/diagrams/' + d.kind, d.title, d.blurb); }).join(''));
    var s = { kind: kind, full: true }, a = String(arg || '').split(',');
    if (kind === 'spectrum') s.preset = arg || null; if (kind === 'occupancy') { s.target = arg; s.pick = true; } if (kind === 'pathways') s.state = arg; if (kind === 'ring') { s.cls = a[0]; s.drug = a[1]; s.vs = a[2]; }
    return page(cur.title, esc(cur.blurb), kind === 'ring' ? '' : 'diagrams', (kind === 'spectrum' ? chips([['', 'Any receptor'], ['d2', 'D2 receptor']].map(function (x) { return '<a class="filter" href="#/library/diagrams/spectrum' + (x[0] ? '/' + x[0] : '') + '"' + ((arg || '') === x[0] ? ' aria-current="page"' : '') + '>' + x[1] + '</a>'; })) : '') + DIA.html(s), ['#/library/diagrams', 'Diagrams']);
  }

  function circuits(id) {
    if (!id) return page('Symptoms and circuits', 'Circuit models are simplified, and many are still debated.', 'circuits', (function () {
      var x = L.circuits.filter(function (c) { return c.full; }), core = L.circuits.filter(function (c) { return !c.full; });
      function rs(a) { return a.map(function (c) { return row('#/library/circuits/' + c.id, c.sym, c.cir, c); }).join(''); }
      if (!x.length) return groups(core, 'group').map(function (g) { return lab(g[0]) + rs(g[1]); }).join('');
      return fold('Start here: core circuits', core.length, rs(core), true) + lab('By disorder') + groups(x, 'group').map(function (g) { return fold(g[0], g[1].length, rs(g[1])); }).join('');
    })());
    var c = find(L.circuits, id); if (!c) return none();
    return page(c.sym, c.full ? esc(c.group) : '', 'circuits', '<ol class="libflow"><li><b>Circuit</b><span>' + fmt(c.cir) + '</span></li><li><b>What is thought to go wrong</b><span>' + fmt(c.idea) + '</span></li><li><b>What drugs aim for</b><span>' + fmt(c.aim) + '</span></li></ol>' + (c.nts.length ? lab('Transmitters') + chips(c.nts.map(nl)) : '') + (c.targets.length ? lab('Targets') + chips(c.targets.map(tl)) : '') + sources(uni(c.src, c.s), c.from) +
      (c.full ? lab('Same disorder') + L.circuits.filter(function (x) { return x.full && x.group === c.group && x.id !== id; }).map(function (x) { return row('#/library/circuits/' + x.id, x.sym, ''); }).join('') : ''), ['#/library/circuits', 'Symptoms and circuits'], c);
  }

  function nbn() {
    return page('Nomenclature (NbN)', 'Neuroscience-based Nomenclature names a drug by what it acts on and how, not by the illness it was first used for.', 'nbn', '<p class="lrshared">Example: olanzapine is “dopamine, serotonin: receptor antagonist”. That is easier to explain to someone who takes it for bipolar disorder than “antipsychotic”.</p>' +
      groups(L.nbn, 'old').map(function (g) { return '<section class="lrcard lrcard--table"><h2>' + esc(g[0]) + '</h2>' + g[1].map(function (r) { return '<div class="lrrx"><span class="lrrx__a">' + dls(r.drugs) + '</span><span class="lrrx__b"><span class="lrrx__e">' + esc(r.dom) + '</span><span class="lrrow__s">' + esc(r.mode) + (r.official === false ? ' <i>(described by mechanism)</i>' : '') + '</span>' + (r.d ? dt(r) : '') + '</span></div>'; }).join('') + '</section>'; }).join('') +
      '<p class="dnote">Left: drugs in this app. Right: NbN domain and mode of action. “Described by mechanism” means no open NbN list we could read names that drug, so the line is written from its reviewed entry and is not an official NbN name. NbN is revised, so later editions may differ.</p>' + sources(L.nbn.reduce(function (a, r) { return uni(a, r.s); }, ['nbn', 'nbn2', 'nbn3'])));
  }

  function monitoring(id) {
    if (!id) return page('Monitoring checklists', 'What to check, when, and what to act on.', 'monitoring', L.monitoring.map(function (m) { return row('#/library/monitoring/' + m.id, m.name, m.intro); }).join('') + '<p class="dnote"><a href="#/drugs/monitor">Build a sheet for any mix of drugs</a></p>');
    var m = find(L.monitoring, id); if (!m) return none();
    return page(m.name + ' monitoring', fmt(m.intro), 'monitoring', m.rows.map(function (r, i) {
      return '<section class="lrcard lrcard--tight"><label class="libchk"><input type="checkbox" id="lib-c' + i + '"><h2>' + esc(r.p) + dt(r) + '</h2></label><dl class="libdl">' + [['Before starting', r.b], ['Early', r.e], ['Ongoing', r.o], ['Act on', r.a]].map(function (x) { return x[1] ? '<dt>' + x[0] + '</dt><dd>' + fmt(x[1]) + '</dd>' : ''; }).join('') + '</dl>' + (r.s ? '<p class="librefs">' + refs(r.s) + '</p>' : '') + '</section>'; }).join('') +
      (m.note ? '<p class="lrshared">' + fmt(m.note) + '</p>' : '') + '<div class="lracts libnoprint"><button type="button" class="btn btn--small" data-lib="print">Print or save as PDF</button></div><p class="dnote">Ticks are for checking yourself and are not saved. Follow your hospital’s protocol.</p>' + sources([], m.from), ['#/library/monitoring', 'Monitoring checklists']);
  }
  function none() { return page('Not here yet', '', '', '<div class="empty"><p>That page is not in the app yet.</p></div>'); }

  function html(a) {
    var p = a[0] || '', ok = parts().some(function (x) { return x[0] === p; });
    if (!p) return hub(); if (!ok) return none();
    return { nt: nt, targets: targets, cheat: cheat, diagrams: diagrams, circuits: circuits, nbn: nbn, monitoring: monitoring }[p](a[1], a[2]);
  }
  if (DIA) DIA.fmt = fmt;
  window.PDLib = {
    html: html, title: function () { return T; },
    after: function () { var r = document.querySelector('.lib'); if (r) r.addEventListener('click', function (e) { if (e.target.closest && e.target.closest('[data-lib="print"]')) window.print(); }); },
    nav: function () { return parts().map(function (p) { return { label: p[1], href: '#/library/' + p[0], icon: 'book', group: 'Library', tile: false }; }); },
    index: function () {
      var o = [{ title: 'Library', text: parts().map(function (p) { return p[1]; }).join(' '), href: '#/library', kind: 'Page' }];
      function add(k, a, f) { (a || []).forEach(function (x) { var y = f(x); o.push({ title: y[0], text: y[1], href: '#/library/' + k + '/' + x.id, kind: 'Library' }); }); }
      function fx(x) { return ((x.more || x).facts || []).map(function (f) { return f.t; }).join(' '); }
      add('nt', L.nts, function (x) { return [x.name, [x.abbr, x.aka, x.sum, x.clinic.join(' '), fx(x)].join(' ')]; });
      add('targets', L.targets, function (x) { return [x.name, x.sum + ' ' + (x.stim || []).concat(x.block || [], x.others || []).join(' ') + ' ' + fx(x)]; });
      add('circuits', L.circuits, function (x) { return [(x.full ? x.group + ': ' : '') + x.sym, x.cir + ' ' + x.idea]; });
      add('monitoring', L.monitoring, function (x) { return [x.name + ' monitoring', x.intro]; });
      add('cheat', sheets(), function (x) { return [x.label + ' cheat sheet', 'one page summary print PDF']; });
      if (DIA && L.diagrams) DIA.list().forEach(function (x) { o.push({ title: x.title, text: 'diagram drawing ' + x.blurb, href: '#/library/diagrams/' + x.kind, kind: 'Library' }); });
      if (L.nbn) o.push({ title: 'Nomenclature (NbN)', text: 'neuroscience-based nomenclature mechanism names', href: '#/library/nbn', kind: 'Library' });
      return o;
    }
  };
})();
