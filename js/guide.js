/* PsychDrugs study guides (js/guide.js): one long, scrollable chapter per class at #/learn/class/<class>/guide[/<section>].
   Text comes from data/guide.js (window.PD_GUIDE). Drug profiles, grids, schedules and special groups are drawn from the reviewed
   drug entries and lesson parts, so nothing is typed twice. Section list: beside the text on wide screens, a drop-down elsewhere
   (Aa > Section list). Storage: pd:v1:learnGuide {<class>: {last, read:{<section>:1}}}. Plain ES5. */
(function () {
  'use strict';
  var G = window.PD_GUIDE, D = window.PD, V = window.PDView, LE = window.PD_LEARN || { classes: {} }, LB = window.PD_LIB || {}; if (!G || !D || !V) return;
  var BY = {}, CL = {}, KEY = 'pd:v1:learnGuide', T = 'Study guide', WIDE = '(min-width:1100px) and (orientation:landscape),(min-width:1280px)', spy = null;
  D.drugs.forEach(function (d) { if (d.status === 'reviewed' && !d.kind) BY[d.id] = d; }); D.classes.forEach(function (c) { CL[c.id] = c; });
  var LV = { H: 'High', M: 'Moderate', L: 'Low', N: 'None or minimal' };
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function nm(id) { var d = D.drugs.filter(function (x) { return x.id === id; })[0]; return d ? d.name : id; }
  function link(id, low) { var n = nm(id); if (low) n = n.charAt(0).toLowerCase() + n.slice(1); return BY[id] ? '<a href="#/drugs/d/' + esc(id) + '">' + esc(n) + '</a>' : esc(n); }
  function fmt(s) { return V.fmt(s).replace(/\[\[(\^?)([a-z0-9-]+)\]\]/g, function (m, up, id) { return link(id, !up); }); }   // [[id]] = linked name, [[^id]] = with a capital
  var fmt0 = fmt; fmt = function (s) { return fmt0(s).replace(/\[([^\[\]]+)\]\((#\/[^)\s]+)\)/g, '<a href="$2">$1</a>'); };
  function plain(s) { return String(s || '').replace(/\*\*?/g, '').replace(/\[\[\^?([a-z0-9-]+)\]\]/g, function (m, id) { return nm(id); }); }
  function load() { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } }
  function save(o) { try { localStorage.setItem(KEY, JSON.stringify(o)); } catch (e) {} }
  function mine(cls) { var o = load()[cls] || {}; return { last: o.last || '', read: o.read || {} }; }
  function put(cls, f) { var o = load(), m = o[cls] = mine(cls); f(m); save(o); }
  function secs(cls) { var a = [], n = 0; G.classes[cls].parts.forEach(function (p, pi) { p.sections.forEach(function (s) { n++; a.push({ s: s, n: n, p: p, pi: pi }); }); }); return a; }
  function base(cls) { return '#/learn/class/' + cls + '/guide'; }
  function classOf(cls) { var l = LE.classes[cls]; return CL[cls] || CL[(l || {}).cls]; }
  function label(cls) { var l = LE.classes[cls]; return (l && l.label) || (CL[cls] || {}).label || cls; }
  function drugs(cls) { var l = LE.classes[cls] || {}, b = l.cls || cls; return D.drugs.filter(function (d) { return BY[d.id] && !d.historical && d.cls === b && (!l.groups || l.groups.indexOf(d.group) >= 0); }); }

  /* ---------- blocks drawn from reviewed data ---------- */
  function profile(d) {
    var c = CL[d.cls], x = d.dose || {}, rows = [['Works by', V.fmt(d.mechanism || '')], ['Used for', ((d.indications || {}).approved || []).map(V.fmt).join('; ')], ['Boxed warning', (d.boxed || []).map(V.fmt).join(' ')],
      [d.cls === 'supplement' ? 'Studied starting dose' : 'Start', V.fmt(x.start || '')], [d.cls === 'supplement' ? 'Studied dose' : 'Usual range', V.fmt(x.range || '')], ['Maximum', V.fmt(x.max || '')], ['Common effects', ((d.effects || {}).common || []).map(V.fmt).join('; ')], ['Serious effects', ((d.effects || {}).serious || []).map(V.fmt).join('; ')], ['Half-life', V.fmt((d.pk || {}).half || '')]];
    return '<details class="gprof" id="gp-' + esc(d.id) + '"><summary><span class="gprof__n">' + esc(d.name) + (d.nonus ? ' <span class="dtag dtag--nonus" title="Not sold in the US">Not sold in the US</span>' : '') + '</span><span class="gprof__s">' + V.fmt(d.summary || '') + '</span></summary><div class="gprof__b"><p class="gprof__l">' +
      (c.profile || []).filter(function (p) { return d.profile && d.profile[p[0]]; }).map(function (p) { return '<span>' + V.pips(d.profile[p[0]], p[1]) + ' ' + esc(p[1]) + '</span>'; }).join('') + '</p><dl>' +
      rows.filter(function (r) { return r[1]; }).map(function (r) { return '<dt>' + r[0] + '</dt><dd>' + r[1] + '</dd>'; }).join('') + '</dl><p><a class="btn btn--small" href="#/drugs/d/' + esc(d.id) + '">Full page and sources</a></p></div></details>';
  }
  function table(head, rows, cap, note, cl) {
    return '<div class="table-wrap gtable' + (cl ? ' ' + cl : '') + '" tabindex="0" role="region" aria-label="' + esc(plain(cap || 'Table')) + '"><table>' + (cap ? '<caption>' + fmt(cap) + '</caption>' : '') + '<thead><tr>' + head.map(function (h) { return '<th scope="col">' + h + '</th>'; }).join('') + '</tr></thead><tbody>' +
      rows.map(function (r) { return typeof r === 'string' ? '<tr class="table-group"><td colspan="' + head.length + '">' + r + '</td></tr>' : '<tr>' + r.map(function (c, i) { return i ? '<td>' + c + '</td>' : '<th scope="row">' + c + '</th>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div>' + (note ? '<p class="gnote">' + fmt(note) + '</p>' : '');
  }
  function auto(b, cls) {
    var l = LE.classes[cls] || {}, c = classOf(cls), x;
    function ok(p) { return p && (!p.status || p.status === 'reviewed' || G.showDraft !== false); }
    if (b.type === 'drugs') return '<div class="gprofs">' + (b.ids ? b.ids.map(function (i) { return BY[i]; }).filter(Boolean) : drugs(cls).filter(function (d) { return d.group === b.group && (b.not || []).indexOf(d.id) < 0; })).map(profile).join('') + '</div>';
    if (b.type === 'families') return table(['Group', 'Drugs'], c.groups.filter(function (g) { return drugs(cls).some(function (d) { return d.group === g.id; }); }).map(function (g) { return [esc(g.label), drugs(cls).filter(function (d) { return d.group === g.id; }).map(function (d) { return link(d.id); }).join(', ')]; }), 'The drugs in this guide');
    if (b.type === 'grid') return table(['Drug'].concat(c.profile.map(function (p) { return esc(p[1]); })), c.groups.reduce(function (a, g) { var ds = drugs(cls).filter(function (d) { return d.group === g.id; }); return ds.length ? a.concat([esc(g.short || g.label)], ds.map(function (d) { return [link(d.id)].concat(c.profile.map(function (p) { var v = (d.profile || {})[p[0]]; return v ? '<span class="glv lv--' + v + '" title="' + LV[v] + '">' + v + '</span>' : ''; })); })) : a; }, []), b.caption, 'H high, M moderate, L low, N none or minimal. Levels compare drugs inside this class only, and they are judgement calls.', 'gtable--grid');
    if (b.type === 'boxed' && l.boxed) return '<p><strong>' + esc(l.boxed.sharedLabel || 'Shared warning') + ':</strong> ' + fmt(l.boxed.shared) + '</p><ul>' + l.boxed.exceptions.map(function (e) { return '<li><strong>' + e.drugs.map(function (i) { return link(i); }).join(', ') + ':</strong> ' + fmt(e.text) + '</li>'; }).join('') + '</ul>' + (l.boxed.none.length ? '<p><strong>None listed:</strong> ' + l.boxed.none.map(function (i) { return link(i); }).join(', ') + '.</p>' : '');
    if (b.type === 'receptors') return table(['What is hit', 'What you see', 'Note'], (l.receptors || []).map(function (r) { return [esc(r.target), esc(r.effect), fmt(r.note || '')]; }), b.caption);
    if (b.type === 'pathways' && LB.diagrams) { x = LB.diagrams.pathways; return table(['Pathway'].concat(x.states.map(function (s) { return esc(s.label); })), x.paths.map(function (p) { return ['<strong>' + esc(p.label) + '</strong><br><span class="gsub">' + esc(p.from) + ' to ' + esc(p.to) + '. ' + esc(p.role) + '</span>'].concat(x.states.map(function (s) { return fmt(s.p[p.id].text); })); }), b.caption, '', 'gtable--wide') + '<p class="gnote"><a href="#/library/diagrams/pathways">Open the interactive drawing</a></p>'; }
    if (b.type === 'depots') return table(['Drug', 'How often', 'Oral cover at the start', 'Remember'], (l.depots || []).map(function (r) { return [link(r.drug), fmt(r.every), fmt(r.cover), fmt(r.extra || '')]; }), b.caption, '', 'gtable--wide');
    if (b.type === 'short') return '<ul>' + (l.shortActing || []).map(function (r) { return '<li><strong>' + link(r.drug) + ':</strong> ' + fmt(r.text) + '</li>'; }).join('') + '</ul>';
    if (b.type === 'monitoring' && ok(l.monitoring)) return l.monitoring.tracks.filter(function (t) { return b.tracks.indexOf(t.id) >= 0; }).map(function (t) { return table(t.head || ['When', 'What'], t.steps.map(function (s) { return [esc(s.when), fmt(s.what)]; }), t.title, t.note); }).join('');
    if (b.type === 'interactions' && ok(l.interactions)) return table(['Pair', 'What happens and what to do'], l.interactions.pairs.map(function (p) { return [esc(p.a) + ' + ' + esc(p.b), fmt(p.text)]; }), b.caption);
    if (b.type === 'special' && ok(l.special)) return l.special.cols.map(function (k) { return '<details class="gprof"><summary><span class="gprof__n">' + esc(k.label) + '</span></summary><div class="gprof__b">' + (k.shared ? '<p>' + fmt(k.shared) + '</p>' : '') + '<dl>' + k.cats.map(function (q) { return '<dt>' + esc(q.label) + '</dt><dd>' + Object.keys(q.drugs).map(function (i) { return link(i) + (q.drugs[i] ? ' <span class="gsub">(' + esc(q.drugs[i]) + ')</span>' : ''); }).join('; ') + '</dd>'; }).join('') + '</dl></div></details>'; }).join('');
    if (b.type === 'mustknow') return '<ol>' + l.mustKnow.map(function (m) { return '<li><strong>' + esc(m.title) + '.</strong> ' + fmt(m.text.replace(/\{\{(.+?)\}\}/g, '**$1**')) + '</li>'; }).join('') + '</ol>';
    if (b.type === 'mnemonics' && ok(l.mnemonics)) { var mx = window.PD_MNEM && (PD_MNEM.status === 'reviewed' || G.showDraft !== false) ? PD_MNEM.items.filter(function (m) { return m.cls === cls && (m.from || []).every(function (i) { return BY[i] && !BY[i].historical; }); }) : [];
      return '<dl class="gdefs">' + l.mnemonics.items.concat(mx).map(function (m) { return '<dt>' + esc(m.title) + ': <span class="gphrase">' + esc(m.phrase) + '</span></dt><dd>' + (m.letters ? m.letters.map(function (q) { return '<b>' + esc(q[0]) + '</b> ' + esc(q[1]); }) : (m.points || []).map(esc)).join('; ') + (m.note ? ' <span class="gsub">(' + esc(m.note) + ')</span>' : '') + '</dd>'; }).join('') + '</dl><p><a href="#/learn/mnemonics/class/' + esc(cls) + '">Practise these mnemonics</a></p>'; }
    return '';
  }

  /* ---------- written blocks ---------- */
  var CT = { pearl: 'Clinical pearl', exam: 'Exam tip', caution: 'Watch for', key: 'Take-home point', emergency: 'Emergency' };
  function block(b, cls) {
    if (b.type === 'p') return '<p>' + fmt(b.text) + '</p>';
    if (b.type === 'h') return '<h4>' + fmt(b.text) + '</h4>';
    if (b.type === 'list') return (b.title ? '<h4>' + fmt(b.title) + '</h4>' : '') + '<' + (b.ordered ? 'ol' : 'ul') + '>' + b.items.map(function (i) { return '<li>' + fmt(i) + '</li>'; }).join('') + '</' + (b.ordered ? 'ol' : 'ul') + '>';
    if (b.type === 'defs') return (b.title ? '<h4>' + fmt(b.title) + '</h4>' : '') + '<dl class="gdefs">' + b.items.map(function (i) { return '<dt>' + fmt(i[0]) + '</dt><dd>' + fmt(i[1]) + '</dd>'; }).join('') + '</dl>';
    if (b.type === 'callout') return '<aside class="gcall gcall--' + b.kind + '"><p class="gcall__t">' + esc(b.title || CT[b.kind]) + '</p><p>' + fmt(b.text) + '</p></aside>';
    if (b.type === 'table') return table(b.head.map(fmt), b.rows.map(function (r) { return typeof r === 'string' ? fmt(r) : r.map(fmt); }), b.caption, b.note, b.wide ? 'gtable--wide' : '');
    if (b.type === 'flow') return '<figure class="gflow">' + (b.title ? '<figcaption>' + fmt(b.title) + '</figcaption>' : '') + '<ol>' + b.steps.map(function (s) { return '<li><b>' + fmt(s[0]) + '</b><span>' + fmt(s[1]) + '</span></li>'; }).join('') + '</ol></figure>';
    if (b.type === 'case') return '<details class="gcase"><summary><span class="gcase__k">Short case</span>' + fmt(b.text) + '</summary><p><b>Teaching point:</b> ' + fmt(b.point) + '</p></details>';
    return auto(b, cls);
  }
  function text(b) { return plain([b.text, b.title, b.caption, b.point, b.note].concat(b.head || [], [].concat.apply([], (b.rows || []).concat(b.steps || [])), [].concat.apply([], b.items || [])).filter(Boolean).join(' ')); }
  function sources(cls, s) {
    var a = (s.src || []).map(function (k) { return G.src[k]; }).filter(Boolean).map(function (x) { return '<li><a href="' + esc(x[1]) + '" target="_blank" rel="noopener">' + esc(x[0]) + '</a></li>'; }), f = (s.from || []).filter(function (i) { return BY[i]; });
    if (f.length) a.push('<li>Drug entries in this app, each with its own label sources: ' + f.map(function (i) { return link(i); }).join(', ') + '</li>');
    return a.length ? '<details class="lrsrc gsrc"><summary>Sources: ' + ((s.src || []).length + f.length) + '</summary><ul>' + a.join('') + '</ul></details>' : '';
  }
  function cardsLink(cls, id) {   // flashcards made from this section (data/cards.js), run by js/learn.js
    var PL = window.PDLearn, n = PL && PL.cards ? PL.cards(cls, id) : 0;
    return n ? '<p class="gcards"><a class="btn btn--small" href="#/learn/class/' + esc(cls) + '/cards/' + esc(id) + '">Flashcards for this section: ' + n + '</a>' + (PL.cardsDraft(cls) ? ' <span class="lrtag lrtag--draft">Draft</span>' : '') + '</p>' : '';
  }
  function body(cls, s) { return s.blocks.map(function (b) { return block(b, cls); }).join(''); }

  /* ---------- the page ---------- */
  function toc(cls, cl) {
    var m = mine(cls), last = -1;
    return '<nav class="' + cl + '" aria-label="Sections">' + secs(cls).map(function (x) { var h = x.pi !== last ? '<p class="gtoc__p">' + esc(x.p.title) + '</p>' : ''; last = x.pi; return h + '<a href="' + base(cls) + '/' + x.s.id + '" data-sec="' + x.s.id + '"' + (m.read[x.s.id] ? ' class="is-read"' : '') + '><span class="gtoc__n">' + x.n + '</span><span>' + esc(x.s.title) + '</span></a>'; }).join('') + '</nav>';
  }
  function html(cls) {
    var g = G.classes[cls]; if (!g) return ''; T = label(cls) + ' study guide';
    var all = secs(cls), m = mine(cls), last = -1, done = all.filter(function (x) { return m.read[x.s.id]; }).length, cont = all.filter(function (x) { return x.s.id === m.last; })[0];
    return '<div class="wrap page guide"><header class="page__head"><p class="crumb"><a href="#/learn/class/' + esc(cls) + '">&lsaquo; ' + esc(label(cls)) + '</a></p><h1>' + esc(label(cls)) + ' study guide' + (g.status !== 'reviewed' ? ' <span class="lrtag lrtag--draft">Draft</span>' : '') + '</h1><p>' + all.length + ' sections, about ' + mins(cls) + ' minutes. <span data-g-done>' + done + '</span> read.</p></header>' +
      '<div class="readgrid"><aside class="jumpnav jumpnav--side">' + toc(cls, 'gtoc') + '</aside><div class="gread">' +
      '<details class="jump"><summary><span class="jump__l">Jump to a section</span><span class="jump__n" data-g-at>1 of ' + all.length + '</span></summary>' + toc(cls, 'gtoc') + '</details>' +
      (cont && cont.n > 1 ? '<p class="gcont"><a class="btn btn--solid" href="' + base(cls) + '/' + cont.s.id + '" data-sec="' + cont.s.id + '">Continue at ' + cont.n + '. ' + esc(cont.s.title) + '</a></p>' : '') +
      '<p class="gintro">' + fmt(g.intro) + '</p><section class="gobj"><h2>By the end you should be able to</h2><ul>' + g.objectives.map(function (o) { return '<li>' + fmt(o) + '</li>'; }).join('') + '</ul></section>' +
      all.map(function (x) {
        var h = x.pi !== last ? '<div class="gpart"><p>Part ' + (x.pi + 1) + '</p><h2>' + esc(x.p.title) + '</h2></div>' : ''; last = x.pi;
        return h + '<section class="gsec" id="g-' + x.s.id + '" data-id="' + x.s.id + '"><h3 tabindex="-1"><span class="gsec__n">' + x.n + '</span>' + esc(x.s.title) + (x.s.draft && g.status === 'reviewed' ? ' <span class="lrtag lrtag--draft">Draft</span>' : '') + '</h3>' + body(cls, x.s) + sources(cls, x.s) + cardsLink(cls, x.s.id) + '<label class="gdone"><input type="checkbox" data-read="' + x.s.id + '"' + (m.read[x.s.id] ? ' checked' : '') + '> <span>I have read this section</span></label></section>';
      }).join('') +
      '<section class="lrcard gend"><h2>Now test yourself</h2><p>Reading feels like knowing. A test shows what stayed.</p><div class="lracts"><a class="btn btn--solid" href="#/learn/class/' + esc(cls) + '/essentials">Essentials: pre-test and post-test</a><a class="btn" href="#/learn/class/' + esc(cls) + '/exam">Exam mode</a></div></section>' +
      '<p class="dnote">A study aid, not a prescribing tool. Check doses against current labeling and follow your hospital protocol.</p></div></div></div>';
  }
  function mins(cls) { var w = 0; secs(cls).forEach(function (x) { x.s.blocks.forEach(function (b) { w += text(b).split(/\s+/).length; }); }); return Math.max(5, Math.round(w / 180 / 5) * 5); }
  function barH() { var t = document.querySelector('.topbar'), j = document.querySelector('.guide details.jump'); return (document.documentElement.classList.contains('focus-mode') ? 0 : t ? t.offsetHeight : 0) + (j && j.offsetParent ? j.querySelector('summary').offsetHeight + 8 : 0) + 10; }
  function go(id, focus) {
    var s = document.getElementById('g-' + id); if (!s) return;
    window.scrollTo(0, s.getBoundingClientRect().top + window.scrollY - barH());
    if (focus) s.querySelector('h3').focus({ preventScroll: true });
  }
  function after(cls, sec) {
    var root = document.querySelector('.guide'); if (!root || !G.classes[cls]) return;
    var all = secs(cls), cur = '';
    root.addEventListener('click', function (e) {
      var a = e.target.closest ? e.target.closest('a[data-sec]') : null; if (!a) return;   // stay on the page: scroll, and keep one history entry
      e.preventDefault(); var d = a.closest('details.jump'); if (d) d.open = false;
      try { history.replaceState(history.state, '', a.getAttribute('href')); } catch (x) {}
      go(a.getAttribute('data-sec'), true);
    });
    root.addEventListener('change', function (e) {
      var id = e.target.getAttribute && e.target.getAttribute('data-read'); if (!id) return;
      put(cls, function (m) { if (e.target.checked) m.read[id] = 1; else delete m.read[id]; });
      root.querySelectorAll('.gtoc a[data-sec="' + id + '"]').forEach(function (a) { a.classList.toggle('is-read', e.target.checked); });
      root.querySelector('[data-g-done]').textContent = Object.keys(mine(cls).read).length;
    });
    function at() {
      if (!document.body.contains(root)) { window.removeEventListener('scroll', spy); return; }
      var y = barH() + 40, hit = null, els = root.querySelectorAll('.gsec');
      for (var i = 0; i < els.length; i++) if (els[i].getBoundingClientRect().top <= y) hit = els[i]; else break;
      var id = hit ? hit.getAttribute('data-id') : '', n = id ? all.map(function (x) { return x.s.id; }).indexOf(id) + 1 : 1;
      if (id === cur) return; cur = id;
      root.querySelectorAll('.gtoc a').forEach(function (a) { var on = a.getAttribute('data-sec') === id; a.classList.toggle('is-current', on); if (on) { a.setAttribute('aria-current', 'true'); var box = a.closest('.jumpnav--side'); if (box) { var r = a.getBoundingClientRect(), b = box.getBoundingClientRect(); if (r.top < b.top || r.bottom > b.bottom) box.scrollTop += r.top - b.top - b.height / 2; } } else a.removeAttribute('aria-current'); });
      root.querySelector('[data-g-at]').textContent = n + ' of ' + all.length;
      if (id) put(cls, function (m) { m.last = id; });
    }
    if (spy) window.removeEventListener('scroll', spy);
    var wait = false; spy = function () { if (!wait) { wait = true; window.requestAnimationFrame(function () { wait = false; at(); }); } };
    window.addEventListener('scroll', spy, { passive: true });
    if (sec) window.requestAnimationFrame(function () { go(sec, false); });
  }

  window.PDGuide = {
    html: html, after: after, title: function () { return T; }, wide: WIDE,
    has: function (cls) { return !!G.classes[cls]; }, list: function () { return Object.keys(G.classes); }, label: label,
    draft: function (cls) { return G.classes[cls].status !== 'reviewed'; },
    sub: function (cls) { var a = secs(cls), m = mine(cls), n = a.filter(function (x) { return m.read[x.s.id]; }).length; return n ? n + ' of ' + a.length + ' sections read' : a.length + ' sections, about ' + mins(cls) + ' minutes'; },
    pct: function (cls) { var a = secs(cls), m = mine(cls); return Math.round(100 * a.filter(function (x) { return m.read[x.s.id]; }).length / a.length); },
    index: function () { var o = []; Object.keys(G.classes).forEach(function (cls) { secs(cls).forEach(function (x) { o.push({ title: x.s.title + ' (' + label(cls).toLowerCase() + ' guide)', text: 'study guide ' + x.s.blocks.map(text).join(' '), href: base(cls) + '/' + x.s.id, kind: 'Study guide' }); }); }); return o; },
    /* A reviewed guide can hold sections added later (draft: true). Only those are then listed for review. */
    review: function () { return Object.keys(G.classes).map(function (cls) {
      var added = G.classes[cls].status === 'reviewed' ? secs(cls).filter(function (x) { return x.s.draft; }) : null;
      if (added) return { cls: cls, status: added.length ? 'draft' : 'reviewed', label: label(cls), added: true, items: added.map(function (x) { return { id: x.s.id, t: x.n + '. ' + x.s.title, raw: x.s, h: x.s.blocks.filter(function (b) { return /^(p|h|list|defs|callout|table|flow|case)$/.test(b.type); }).map(function (b) { return block(b, cls); }).join('') + sources(cls, x.s) }; }) };
      return { cls: cls, status: G.classes[cls].status, label: label(cls), items: [{ id: 'intro', t: 'Introduction and objectives', raw: [G.classes[cls].intro, G.classes[cls].objectives], h: '<p>' + fmt(G.classes[cls].intro) + '</p><ul>' + G.classes[cls].objectives.map(function (o) { return '<li>' + fmt(o) + '</li>'; }).join('') + '</ul>' }].concat(secs(cls).map(function (x) { return { id: x.s.id, t: x.n + '. ' + x.s.title, raw: x.s, h: x.s.blocks.filter(function (b) { return /^(p|h|list|defs|callout|table|flow|case)$/.test(b.type); }).map(function (b) { return block(b, cls); }).join('') + sources(cls, x.s) }; })) }; }); },
    newDrafts: function (cls) { return G.classes[cls].status === 'reviewed' ? secs(cls).filter(function (x) { return x.s.draft; }).length : 0; }
  };
})();
