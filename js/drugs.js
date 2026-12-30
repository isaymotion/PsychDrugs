/* PsychDrugs: the drug screens. Plain ES5, no dependencies. Data: window.PD (data/drugs.js).
   Routes (all under #/drugs):
     (none)              list, by class, with name/brand filter, class, indication and side-effect filters
     d/<id>              one drug
     compare/<a,b,c,d>   2 to 4 drugs side by side
     deck[/scope]        drug deck built from each entry's own fields, SM-2, stored under pd:v1:drugSRS
     monitor             printable monitoring sheet
   Every drug carries a status: seed (development copy, never shipped), draft (rewritten, awaiting review) or
   reviewed (checked against the sources it lists, with a date). Non-reviewed drugs show a banner. */
(function () {
  'use strict';
  var D = window.PD, PREFIX = 'pd:v1:';
  var store = {
    get: function (k, d) { try { var v = localStorage.getItem(PREFIX + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set: function (k, v) { try { localStorage.setItem(PREFIX + k, JSON.stringify(v)); } catch (e) {} }
  };
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function fmt(s) { return esc(s).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/(^|[^A-Za-z0-9*-])\*([^*\s](?:[^*]*?[^*\s])?)\*(?![A-Za-z0-9])/g, '$1<em>$2</em>'); }   // *italic* only at word edges, so HLA-B*1502 keeps its asterisk
  function plain(s) { return String(s || '').replace(/\*\*?/g, ''); }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

  var BY = {}, CLS = {};
  D.drugs.forEach(function (d) { BY[d.id] = d; });
  D.classes.forEach(function (c) { CLS[c.id] = c; });
  function clsOf(d) { return d.cls ? CLS[d.cls] : null; }
  function grpOf(d) { var c = clsOf(d); if (!c) return null; for (var i = 0; i < c.groups.length; i++) if (c.groups[i].id === d.group) return c.groups[i]; return null; }
  /* d.also (optional): other names that find the drug in search, e.g. allopregnanolone for brexanolone */
  function brands(d) { var b = (d.brands && d.brands.us) || []; return b.concat((d.brands && d.brands.ph) || []); }
  function drugLink(d) { return '<a href="#/drugs/d/' + esc(d.id) + '">' + esc(d.name) + '</a>'; }
  var ICO_BACK = '<svg class="crumb__ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  function head(title, sub, href, label) {
    return '<p class="crumb"><a href="' + href + '">' + ICO_BACK + esc(label) + '</a></p><header class="page__head"><h1>' + title + '</h1>' + (sub ? '<p>' + sub + '</p>' : '') + '</header>';
  }
  function tools(active) {
    return '<nav class="dtools" aria-label="Drug tools">' + [['', 'All drugs'], ['compare', 'Compare'], ['deck', 'Drug deck'], ['monitor', 'Monitoring sheet']].map(function (t) {
      return '<a class="filter" href="#/drugs' + (t[0] ? '/' + t[0] : '') + '"' + (active === t[0] ? ' aria-current="page"' : '') + '>' + t[1] + '</a>';
    }).join('') + '</nav>';
  }
  var STATUS = { seed: 'Not yet reviewed', draft: 'Draft: awaiting review', reviewed: 'Reviewed' };
  function statusChip(d) { return d.status === 'reviewed' ? '' : '<span class="dstat dstat--' + esc(d.status) + '">' + esc(STATUS[d.status] || d.status) + '</span>'; }

  /* Historical entries: drugs no longer marketed in the US. d.historical = {since, reason, replaced}. Study value only,
     so they get a tag, a callout, past-tense dosing headings, no dose card and no monitoring-sheet button. */
  function histTag(d) { return d.historical ? '<span class="dtag dtag--hist" title="No longer marketed in the US">Historical</span>' : ''; }
  function histBox(d) {
    var h = d.historical; if (!h) return '';
    return '<div class="callout dhist"><p class="callout__title">Historical entry: not marketed in the US' + (h.since ? ' since ' + esc(h.since) : '') + '</p>' + (h.reason ? '<p>' + fmt(h.reason) + '</p>' : '') +
      (h.replaced ? '<p><strong>Used instead:</strong> ' + fmt(h.replaced) + '</p>' : '') + '<p>Kept for study and exams. Any doses shown come from a former or foreign label, not current US advice.</p></div>';
  }

  /* Drugs not sold in the US (most never approved there; mazindol was, until 1999) but in use elsewhere. d.nonus = {where, label}: where it is licensed, and which
     country's product information the doses come from. An ordinary page otherwise (dose cards, monitoring sheet, compare). */
  function nonusTag(d) { return d.nonus ? '<span class="dtag dtag--nonus" title="Not sold in the US">Not sold in the US</span>' : ''; }
  function nonusBox(d) {
    var n = d.nonus; if (!n) return '';
    return '<div class="callout dhist"><p class="callout__title">Not sold in the US</p><p><strong>Used in:</strong> ' + fmt(n.where) + '</p><p><strong>Doses here come from:</strong> ' + fmt(n.label) + '. Check the product information where you work.</p></div>';
  }

  /* Page kinds other than an ordinary drug (d.kind). 'substance': drug of abuse, d.sub holds the clinical picture; no
     dose of any kind. 'trial': not approved anywhere, d.trial holds stage, date checked, studies. Both keep the usual keys. */
  var KIND = { substance: 'Substance', trial: 'In trials' };
  function kindTag(d) { return KIND[d.kind] ? '<span class="dtag dtag--' + d.kind + '">' + KIND[d.kind] + '</span>' : ''; }
  function trialBox(d) {
    var t = d.trial; if (d.kind !== 'trial' || !t) return '';
    return '<div class="callout dtrial"><p class="callout__title">Not approved: cannot be prescribed</p>' + dl([['Stage', t.stage], ['Studied for', t.target], ['Developer', t.maker], ['Status checked', t.asof]]) + '</div>';
  }
  function kindSections(d) {
    if (d.kind === 'substance') { var x = d.sub; return [
      ['de', 'Emergency', block('Danger signs', list(x.danger)) + block('First steps', list(x.care))],
      ['dt', 'Intoxication', block('Body', list(x.body)) + block('Mental state', list(x.mind))],
      ['dw', 'Withdrawal', dl([['Pattern', x.wd.pattern], ['Timing', x.wd.time]]) + block('Care', list(x.wd.care))],
      ['dp', 'In psychiatry', list(x.psych)],
      ['di', 'With psychiatric drugs', list(d.interactions)],
      ['dq', 'Use disorder treatment', list(x.treat)],
      ['dg', 'Drug test', list(x.test)],
      ['dm', 'Mechanism', d.mechanism ? '<p>' + fmt(d.mechanism) + '</p>' : ''],
      ['dsp', 'Special populations', dl(POP.map(function (p) { return [p[1], d.special && d.special[p[0]]]; }))],
      ['dl', 'Legal and medical status', dl([['Philippines', x.legal.ph], ['US', x.legal.us], ['Medical use', x.legal.medical]])]
    ]; }
    var t = d.trial; return [
      ['dm', 'Mechanism', d.mechanism ? '<p>' + fmt(d.mechanism) + '</p>' : ''],
      ['dr', 'Main trials', t.studies.map(function (s) { return '<aside class="dstudy"><p class="dstudy__h"><strong>' + esc(s.name) + '</strong><span class="dstudy__r dstudy__r--' + esc(s.result) + '">' + { met: 'Met its goal', missed: 'Missed its goal', running: 'Running' }[s.result] + '</span></p><p class="dstudy__w">' + fmt(s.who) + '</p><p>' + fmt(s.text) + '</p></aside>'; }).join('')],
      ['dx', 'Safety so far', list(t.safety)],
      ['dwhy', 'Why it matters', list(t.why)]
    ];
  }

  /* ---------- side-effect levels (N none/minimal, L low, M moderate, H high) ---------- */
  var LEVEL = { N: 'None or minimal', L: 'Low', M: 'Moderate', H: 'High' }, LV = { N: 0, L: 1, M: 2, H: 3 };
  function dims(d) { var c = clsOf(d); return (c && c.profile || []).filter(function (p) { return d.profile && d.profile[p[0]]; }); }
  function pips(l, label) {
    var n = LV[l]; if (n == null) return '';
    var o = '<span class="dpips dpips--' + n + '" role="img" aria-label="' + esc(label) + ': ' + esc(LEVEL[l]) + '" title="' + esc(LEVEL[l]) + '">';
    for (var i = 1; i <= 3; i++) o += '<i' + (i <= n ? ' class="on"' : '') + '></i>';
    return o + '</span>';
  }
  function lvl(l) { return l ? '<span class="dlvlw">' + pips(l, LEVEL[l]) + '<span class="dlvl dlvl--' + l + '">' + esc(LEVEL[l]) + '</span></span>' : ''; }
  function miniBars(d) {
    var ds = dims(d).slice(0, 4); if (!ds.length) return '';
    return '<span class="dmini">' + ds.map(function (p) { return '<span class="dmini__i"><span class="dmini__l">' + esc(p[1].replace(' and metabolic', '').replace(' or conduction', '')) + '</span>' + pips(d.profile[p[0]], p[1]) + '</span>'; }).join('') + '</span>';
  }
  var KEY = '<p class="dnote dkey"><span>Side-effect bars:</span> <span class="dkey__i">' + pips('L', 'Low') + ' low</span><span class="dkey__i">' + pips('M', 'Moderate') + ' moderate</span><span class="dkey__i">' + pips('H', 'High') + ' high</span><span class="dkey__i">' + pips('N', 'None') + ' none or minimal</span></p>';

  /* ---------- small renderers ---------- */
  function list(items) { return items && items.length ? '<ul class="dlist">' + items.map(function (x) { return '<li>' + fmt(x) + '</li>'; }).join('') + '</ul>' : ''; }
  function block(title, body) { return body ? '<div class="dblk"><p class="dblk__h"><span>' + esc(title) + '</span></p>' + body + '</div>' : ''; }
  function sec(id, title, body) { return body ? '<section class="dsec" id="' + id + '"><h2>' + esc(title) + '</h2>' + body + '</section>' : ''; }
  function dl(pairs) { pairs = pairs.filter(function (x) { return x[1]; }); return pairs.length ? '<dl class="ddl">' + pairs.map(function (x) { return '<div><dt>' + esc(x[0]) + '</dt><dd>' + fmt(x[1]) + '</dd></div>'; }).join('') + '</dl>' : ''; }
  var POP = [['pregnancy', 'Pregnancy'], ['lactation', 'Lactation'], ['renal', 'Renal impairment'], ['hepatic', 'Hepatic impairment'], ['elderly', 'Older adults'], ['pediatric', 'Children and adolescents'], ['other', 'Other']];

  /* ---------- list ---------- */
  function prefs() { var p = store.get('drugList', null) || {}; return { cls: p.cls || 'all', ind: p.ind || '', low: Array.isArray(p.low) ? p.low : [], pnf: !!p.pnf, mapmh: !!p.mapmh, nohist: !!p.nohist }; }
  var PH = window.PDPH || null;
  function lowSet(p) { var o = {}, L = []; D.classes.forEach(function (c) { if (p.cls === 'all' || p.cls === c.id) c.lowFilters.forEach(function (f) { if (!o[f[0]]) { o[f[0]] = 1; L.push(f); } }); }); return L; }
  function indSet(p) { var o = {}; D.classes.forEach(function (c) { if (p.cls === 'all' || p.cls === c.id) Object.keys(c.indications).forEach(function (k) { o[k] = c.indications[k]; }); }); return o; }
  function passes(d, p) {
    if (p.cls !== 'all' && d.cls !== p.cls) return false;
    if (p.ind && (d.ind || []).indexOf(p.ind) < 0) return false;
    if (p.nohist && d.historical) return false;
    if (PH && p.pnf && !PH.inPNF(d.id)) return false;
    if (PH && p.mapmh && !PH.mapmh(d.id)) return false;
    for (var i = 0; i < p.low.length; i++) { var v = d.profile && d.profile[p.low[i]]; if (!v || LV[v] > 1) return false; }
    return true;
  }
  function rowHTML(d) {
    var br = brands(d).join(', ');
    return '<li data-q="' + esc((d.name + ' ' + br + ' ' + (d.also || []).join(' ')).toLowerCase()) + '"><a class="drow" href="#/drugs/d/' + esc(d.id) + '"><span class="drow__t">' + esc(d.name) + histTag(d) + nonusTag(d) + kindTag(d) + (PH ? PH.badge(d.id) : '') + '</span>' + statusChip(d) +
      (br ? '<span class="drow__b">' + esc(br) + '</span>' : '') + (d.summary ? '<span class="drow__s">' + fmt(d.summary) + '</span>' : '') + miniBars(d) + '</a></li>';
  }
  function viewList() {
    T = 'Drugs';
    var p = prefs(), filtered = p.cls !== 'all' || p.ind || p.low.length || p.pnf || p.mapmh || p.nohist, pool = D.drugs.filter(function (d) { return passes(d, p); }), shown = 0;
    var body = D.classes.concat([{ id: null, label: 'Other', groups: [] }]).map(function (c) {
      if (p.cls !== 'all' && p.cls !== c.id) return '';
      var ds = pool.filter(function (d) { return c.id ? d.cls === c.id : !CLS[d.cls]; }); if (!ds.length) return '';
      shown += ds.length;
      var gl = c.groups.concat([{ id: null, label: c.groups.length ? 'Other' : '' }]);
      var inner = gl.map(function (g) {
        var gd = ds.filter(function (d) { return g.id ? d.group === g.id : !c.groups.some(function (x) { return x.id === d.group; }); });
        if (!gd.length) return '';
        var cmp = gd.filter(function (d) { return !d.kind; });
        var scope = g.id ? 'grp-' + c.id + ':' + g.id : 'cls-' + (c.id || 'other');
        return '<div class="dsub">' + (g.label ? '<div class="dsub__h"><h3>' + esc(g.label) + ' <small>(' + gd.length + ')</small></h3><div class="dsub__a">' +
          '<a class="btn btn--small" href="#/drugs/deck/' + esc(scope) + '">Drill</a>' +
          (cmp.length > 1 ? '<a class="btn btn--small" href="#/drugs/compare/' + cmp.slice(0, 4).map(function (d) { return esc(d.id); }).join(',') + '">Compare</a>' : '') + '</div></div>' : '') +
          '<ul class="drows">' + gd.map(rowHTML).join('') + '</ul></div>';
      }).join('');
      return '<section class="dgrp"><h2>' + esc(c.label) + ' <small>' + ds.length + '</small></h2>' + inner + '</section>';
    }).join('');
    var LS = lowSet(p), IS = indSet(p);
    return '<div class="wrap page dpage">' + head('Drugs', D.drugs.length + ' drugs. Doses, side effects, monitoring and interactions, each with its sources and the date it was last reviewed.', '#/', 'Home') + tools('') +
      '<div class="dbar"><label class="sr-only" for="dq">Filter drugs</label><input id="dq" class="dinput" type="search" placeholder="Filter by name or brand" autocomplete="off">' +
      '<div class="dsel"><label class="dscope"><span>Class</span><select class="dinput" id="dcls"><option value="all">All classes</option>' + D.classes.map(function (c) { return '<option value="' + esc(c.id) + '"' + (p.cls === c.id ? ' selected' : '') + '>' + esc(c.label) + '</option>'; }).join('') + '</select></label>' +
      '<label class="dscope"><span>Indication</span><select class="dinput" id="dind"><option value="">Any indication</option>' + Object.keys(IS).map(function (k) { return '<option value="' + esc(k) + '"' + (p.ind === k ? ' selected' : '') + '>' + esc(IS[k]) + '</option>'; }).join('') + '</select></label></div>' +
      (PH ? '<div class="filters dlow dphf" role="group" aria-label="Philippine formulary filters"><button type="button" class="filter" data-ph="pnf" aria-pressed="' + p.pnf + '">In the PNF</button><button type="button" class="filter" data-ph="mapmh" aria-pressed="' + p.mapmh + '">MAP-MH</button>' + (D.drugs.some(function (d) { return d.historical; }) ? '<button type="button" class="filter" data-ph="nohist" aria-pressed="' + p.nohist + '">Hide historical</button>' : '') + '<a class="dphf__a" href="#/ph">Philippine Formulary</a></div>' : '') +
      (LS.length ? '<div class="filters dlow" role="group" aria-label="Side-effect filters">' + LS.map(function (f) { return '<button type="button" class="filter" data-low="' + esc(f[0]) + '" aria-pressed="' + (p.low.indexOf(f[0]) >= 0) + '">' + esc(f[1]) + '</button>'; }).join('') + '</div>' : '') +
      (filtered ? '<p class="dkonly">' + shown + ' drug' + (shown === 1 ? '' : 's') + ' match. <button type="button" class="btn btn--small" id="dclear">Clear filters</button></p>' : '') + '</div>' +
      body + (shown ? '' : '<div class="empty"><h2>No drugs match</h2><p>Loosen a filter to see more.</p></div>') + '<p class="dempty" hidden>No drug matches that name.</p>' + KEY + '</div>';
  }
  function afterList() {
    var m = document.getElementById('main'), q = m.querySelector('#dq');
    q.addEventListener('input', function () {
      var v = q.value.trim().toLowerCase(), any = false;
      m.querySelectorAll('.dgrp').forEach(function (g) {
        var n = 0;
        g.querySelectorAll('.dsub').forEach(function (s) { var k = 0; s.querySelectorAll('li').forEach(function (li) { var on = !v || li.getAttribute('data-q').indexOf(v) >= 0; li.hidden = !on; if (on) k++; }); s.hidden = !k; n += k; });
        g.hidden = !n; if (n) any = true;
      });
      m.querySelector('.dempty').hidden = any;
    });
    function set(fn) { var p = prefs(); fn(p); store.set('drugList', p); rerender(); }
    m.querySelector('#dcls').addEventListener('change', function (e) { set(function (p) { p.cls = e.target.value; p.ind = ''; p.low = []; }); });
    m.querySelectorAll('[data-ph]').forEach(function (b) { b.addEventListener('click', function () { var k = b.getAttribute('data-ph'); set(function (p) { p[k] = !p[k]; }); }); });
    m.querySelector('#dind').addEventListener('change', function (e) { set(function (p) { p.ind = e.target.value; }); });
    m.querySelectorAll('[data-low]').forEach(function (b) { b.addEventListener('click', function () { var k = b.getAttribute('data-low'); set(function (p) { var j = p.low.indexOf(k); if (j >= 0) p.low.splice(j, 1); else p.low.push(k); }); }); });
    var cl = m.querySelector('#dclear'); if (cl) cl.addEventListener('click', function () { set(function (p) { p.cls = 'all'; p.ind = ''; p.low = []; p.pnf = false; p.mapmh = false; p.nohist = false; }); });
  }

  /* ---------- drug page ---------- */
  function viewDrug(id) {
    var d = BY[id]; if (!d) return missing();
    var c = clsOf(d), g = grpOf(d), us = (d.brands && d.brands.us) || [], ph = (d.brands && d.brands.ph) || [];
    var top = '<header class="page__head dhead"><h1>' + esc(d.name) + '</h1><p class="dhead__meta">' + statusChip(d) + histTag(d) + nonusTag(d) + kindTag(d) +
      (us.length ? '<span>US: ' + esc(us.join(', ')) + '</span>' : '') + (ph.length ? '<span>Philippines: ' + esc(ph.join(', ')) + '</span>' : '') + '</p>' +
      (c ? '<p class="bkd__tools"><a class="chip" href="#/drugs" data-cls="' + esc(c.id) + '">' + esc(c.label) + (g ? ' · ' + esc(g.short || g.label) : '') + '</a></p>' : '') +
      (d.summary ? '<p class="dlead">' + fmt(d.summary) + '</p>' : '') + (PH && !d.kind ? PH.drugLine(d.id) : '') + '</header>';
    var nDeck = deckCards('drug-' + d.id).length;
    var acts = '<p class="dacts">' + (nDeck ? '<a class="btn btn--solid btn--small" href="#/drugs/deck/drug-' + esc(d.id) + '">Drill ' + nDeck + ' card' + (nDeck === 1 ? '' : 's') + '</a>' : '') +
      (d.kind ? '' : '<a class="btn btn--small" href="#/drugs/compare/' + esc(d.id) + '">Compare with…</a>') +
      (window.PDLearn && PDLearn.quizCount && PDLearn.quizCount(d.id) ? '<a class="btn btn--small" href="#/learn/quiz/' + esc(d.id) + '">Quiz me: ' + PDLearn.quizCount(d.id) + '</a>' : '') +
      (window.PDLearn ? '<a class="btn btn--small" href="#/learn/notes/drug:' + esc(d.id) + '">My notes</a>' : '') +
      (window.PDLearn && PDLearn.mnCount && PDLearn.hasDrug(d.id) ? '<a class="btn btn--small" href="#/learn/mnemonics/drug/' + esc(d.id) + '">Mnemonics</a>' : '') +
      (window.PDNative && (PDNative.isNative || navigator.share) ? '<button type="button" class="btn btn--small" data-share>Share</button>' : '') +
      (d.historical || d.kind ? '' : '<button type="button" class="btn btn--small" data-mon-add="' + esc(d.id) + '">' + (monSel().indexOf(d.id) >= 0 ? 'On monitoring sheet' : 'Add to monitoring sheet') + '</button>') + '</p>';
    var warn = d.status !== 'reviewed' ? '<div class="callout dcall"><p class="callout__title">' + esc(STATUS[d.status]) + '</p>This entry has not yet been checked against current prescribing information. Do not rely on it.</div>' : '';
    var boxed = d.boxed && d.boxed.length ? '<div class="callout dbox"><p class="callout__title">Boxed warning</p>' + list(d.boxed) + '</div>' : '';
    var fx = dims(d);
    var sections = (d.kind ? kindSections(d) : [
      ['dm', 'Mechanism', d.mechanism ? '<p>' + fmt(d.mechanism) + '</p>' : ''],
      ['du', 'Uses', d.indications ? (d.indications.approved.length ? block(d.historical ? 'Former approved uses' : 'Approved', list(d.indications.approved)) : '') + (d.indications.other.length ? block('Other uses', list(d.indications.other)) : '') : ''],
      ['dd', d.historical ? 'Former dosing' : 'Dosing', block('Forms', d.forms ? '<p>' + fmt(d.forms) + '</p>' : '') +
        block('Dose', dl([['Start', d.dose.start], ['Titration', d.dose.titration], [d.cls === 'supplement' ? 'Studied dose' : 'Usual range', d.dose.range], ['Maximum', d.dose.max]]) + list(d.dose.notes)) +
        block('Long-acting injection', d.lai ? dl([['Product', d.lai.product], ['Start', d.lai.start], ['Maintenance', d.lai.maintenance], ['Oral overlap', d.lai.overlap], ['Missed dose', d.lai.missed]]) : '')],
      ['dsp', 'Special populations', dl(POP.map(function (x) { return [x[1], d.special && d.special[x[0]]]; }))],
      ['dx', 'Side effects', (fx.length ? '<div class="table-wrap"><table class="dtab"><thead><tr><th scope="col">Effect</th><th scope="col">Level</th></tr></thead><tbody>' + fx.map(function (p) { return '<tr><th scope="row">' + esc(p[1]) + '</th><td>' + lvl(d.profile[p[0]]) + '</td></tr>'; }).join('') + '</tbody></table></div>' : '') +
        block('Common', list(d.effects.common)) + block('Serious', list(d.effects.serious))],
      ['dn', 'Monitoring', list(d.monitoring)],
      ['di', 'Interactions', list(d.interactions)],
      ['dk', 'Kinetics', (d.pk.half ? '<p><strong>Half-life:</strong> ' + fmt(d.pk.half) + '</p>' : '') + list(d.pk.notes)]]).concat([
      ['dup', 'Recent changes', (d.notes || []).map(function (u) { return '<aside class="dupd"><p class="dupd__h"><span class="dupd__y">' + esc(u.year) + '</span>' + esc(u.title || 'Update') + '</p><p>' + fmt(u.text) + '</p>' + (u.source ? '<p class="dupd__src">Source: ' + esc(u.source) + '</p>' : '') + '</aside>'; }).join('')],
      ['dsrc', 'Sources', ((d.sources || []).length ? '<ul class="dlist">' + d.sources.map(function (s) { return '<li>' + (s.url ? '<a href="' + esc(s.url) + '" target="_blank" rel="noopener">' + esc(s.label) + '</a>' : esc(s.label)) + (s.date ? ' <span class="dnone">(' + esc(s.date) + ')</span>' : '') + '</li>'; }).join('') + '</ul>' : '<p class="dnone">Sources are added when this entry is reviewed.</p>') +
        '<p class="dnote">' + (d.reviewed ? 'Last reviewed ' + esc(d.reviewed) + '. ' : '') + (d.kind === 'substance' ? 'For study and clinical care. No amounts or ways of use are given.' : d.kind === 'trial' ? 'For study only. Status can change: check a trial registry or the regulator.' : 'For study and review. Check current prescribing information and your hospital’s protocols before prescribing.') + '</p>']
    ]).filter(function (x) { return x[2]; });
    T = d.name;
    return '<div class="wrap page dpage"><p class="crumb"><a href="#/drugs">' + ICO_BACK + 'Drugs</a></p>' + top + histBox(d) + nonusBox(d) + trialBox(d) + acts + warn + boxed + (window.PDLearn && PDLearn.hook ? PDLearn.hook(d.id) : '') +
      '<nav class="dtoc" aria-label="On this page">' + sections.map(function (x) { return '<a href="#/drugs/d/' + esc(d.id) + '" data-jump="' + x[0] + '">' + x[1] + '</a>'; }).join('') + '</nav>' +
      sections.map(function (x) { return sec(x[0], x[1], x[2]); }).join('') + (fx.length ? KEY : '') + '</div>';
  }
  function afterDrug() {
    var m = document.getElementById('main');
    m.querySelectorAll('[data-jump]').forEach(function (a) {
      a.addEventListener('click', function (e) { e.preventDefault(); var el = document.getElementById(a.getAttribute('data-jump')); if (el) { var t = document.querySelector('.topbar'); window.scrollTo({ top: el.getBoundingClientRect().top + window.pageYOffset - (t ? t.offsetHeight : 60) - 12 }); } });
    });
    var sh = m.querySelector('[data-share]'); if (sh) sh.addEventListener('click', function () { var h1 = m.querySelector('h1'); PDNative.share(h1 ? h1.textContent : 'PsychDrugs', (m.querySelector('.dlead') || {}).textContent || '', 'https://isaymotion.github.io/PsychDrugs/' + location.hash); });
    var ch = m.querySelector('[data-cls]'); if (ch) ch.addEventListener('click', function () { store.set('drugList', { cls: ch.getAttribute('data-cls'), ind: '', low: [] }); });
    var b = m.querySelector('[data-mon-add]');
    if (b) b.addEventListener('click', function () {
      var id = b.getAttribute('data-mon-add'), s = monSel();
      if (s.indexOf(id) < 0) { s.push(id); store.set('drugMonSheet', s); }
      b.outerHTML = '<a class="btn btn--small" href="#/drugs/monitor">On monitoring sheet: open it</a>';
    });
  }

  /* ---------- compare ---------- */
  function viewCompare(arg) {
    var ids = String(arg || '').split(',').filter(function (x) { return BY[x]; }).slice(0, 4);
    var opts = D.drugs.filter(function (d) { return !d.kind; }).map(function (d) { return '<option value="' + esc(d.id) + '">' + esc(d.name) + '</option>'; }).join('');
    var picker = '<div class="dpick">' + [0, 1, 2, 3].map(function (i) {
      return '<label><span class="sr-only">Drug ' + (i + 1) + '</span><select class="dinput" data-cmp="' + i + '"><option value="">' + (i < 2 ? 'Choose a drug' : 'Add a drug (optional)') + '</option>' + opts.replace('value="' + (ids[i] || '#') + '"', 'value="' + (ids[i] || '#') + '" selected') + '</select></label>';
    }).join('') + '</div>', body;
    if (ids.length >= 2) {
      var ds = ids.map(function (x) { return BY[x]; }), dd = [], seen = {};
      ds.forEach(function (d) { dims(d).forEach(function (p) { if (!seen[p[0]]) { seen[p[0]] = 1; dd.push(p); } }); });
      var row = function (label, fn) { var cells = ds.map(fn); if (!cells.some(Boolean)) return ''; return '<tr><th scope="row">' + esc(label) + '</th>' + cells.map(function (c) { return '<td>' + (c || '<span class="dnone">—</span>') + '</td>'; }).join('') + '</tr>'; };
      body = '<div class="table-wrap"><table class="dtab dtab--cmp"><thead><tr><th scope="col"><span class="sr-only">Field</span></th>' + ds.map(function (d) { return '<th scope="col">' + drugLink(d) + histTag(d) + nonusTag(d) + '</th>'; }).join('') + '</tr></thead><tbody>' +
        row('Class', function (d) { var c = clsOf(d), g = grpOf(d); return c ? esc(c.label) + (g ? '<br><span class="dnone">' + esc(g.short || g.label) + '</span>' : '') : ''; }) +
        row('Mechanism', function (d) { return fmt(d.mechanism); }) +
        dd.map(function (p) { return row(p[1], function (d) { var l = d.profile && d.profile[p[0]]; return l ? lvl(l) : ''; }); }).join('') +
        row('Usual dose', function (d) { return fmt(d.dose.range); }) +
        row('Maximum', function (d) { return fmt(d.dose.max); }) +
        row('Half-life', function (d) { return fmt(d.pk.half); }) +
        row('Serious side effects', function (d) { return d.effects.serious.slice(0, 3).map(fmt).join('<br>'); }) +
        row('Monitoring', function (d) { return d.monitoring.slice(0, 3).map(fmt).join('<br>'); }) +
        '</tbody></table></div>';
    } else body = '<p class="dnote">Choose two to four drugs. “Compare with…” on any drug page starts here with that drug filled in.</p>';
    T = 'Compare drugs';
    return '<div class="wrap page dpage">' + head('Compare drugs', 'Two to four drugs side by side.', '#/drugs', 'Drugs') + tools('compare') + picker + body + '</div>';
  }
  function afterCompare() {
    document.querySelectorAll('[data-cmp]').forEach(function (s) {
      s.addEventListener('change', function () {
        var v = [].map.call(document.querySelectorAll('[data-cmp]'), function (x) { return x.value; }).filter(Boolean);
        location.hash = '#/drugs/compare/' + v.filter(function (x, i) { return v.indexOf(x) === i; }).join(',');
      });
    });
  }

  /* ---------- deck: cards made from each entry's own fields ---------- */
  function firstSentence(s) { s = plain(s); var m = s.match(/^.*?[.;](\s|$)/); return (m ? m[0] : s).trim(); }
  function cardsFor(d) {
    var c = [], n = d.name;
    if (d.kind === 'substance') {
      c.push({ id: d.id + ':tox', q: 'Signs of **' + n + '** intoxication?', a: d.sub.body.concat(d.sub.mind).join('\n') });
      c.push({ id: d.id + ':care', q: 'First steps in **' + n + '** toxicity?', a: d.sub.care.join('\n') });
      c.push({ id: d.id + ':wd', q: '**' + n + '** withdrawal: pattern and timing?', a: d.sub.wd.pattern + '\n' + d.sub.wd.time });
    }
    if (d.mechanism) c.push({ id: d.id + ':mech', q: 'Mechanism of **' + n + '**?', a: d.mechanism });
    if (d.dose.range && !d.historical) c.push({ id: d.id + ':dose', q: (d.cls === 'supplement' ? 'Studied dose of **' : 'Usual dose range of **') + n + '**?', a: d.dose.range + (d.dose.max ? '\nMaximum: ' + d.dose.max : '') });
    if (d.effects.serious.length) c.push({ id: d.id + ':se', q: 'Serious side effects of **' + n + '**?', a: d.effects.serious.slice(0, 4).join('\n') });
    if (d.monitoring.length && !d.historical) c.push({ id: d.id + ':mon', q: 'What do you monitor on **' + n + '**?', a: d.monitoring.slice(0, 4).join('\n') });
    if (d.summary) c.push({ id: d.id + ':which', q: 'Which drug? ' + firstSentence(d.summary).replace(new RegExp(n.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi'), '___'), a: '**' + n + '**' });
    c.forEach(function (x) { x.drug = d.id; });
    return c;
  }
  var ALL = null;
  function allCards() { if (!ALL) { ALL = []; D.drugs.forEach(function (d) { ALL = ALL.concat(cardsFor(d)); }); } return ALL; }
  function scopeDrugs(scope) {
    if (!scope || scope === 'all') return D.drugs;
    if (scope.indexOf('drug-') === 0) return BY[scope.slice(5)] ? [BY[scope.slice(5)]] : [];
    if (scope.indexOf('cls-') === 0) { var c = scope.slice(4); return D.drugs.filter(function (d) { return c === 'other' ? !CLS[d.cls] : d.cls === c; }); }
    if (scope.indexOf('grp-') === 0) { var p = scope.slice(4).split(':'); return D.drugs.filter(function (d) { return d.cls === p[0] && d.group === p[1]; }); }
    return D.drugs;
  }
  function deckCards(scope) { var ids = {}; scopeDrugs(scope).forEach(function (d) { ids[d.id] = 1; }); return allCards().filter(function (c) { return ids[c.drug]; }); }
  function scopeLabel(scope) {
    if (!scope || scope === 'all') return 'All drugs';
    if (scope.indexOf('drug-') === 0) return BY[scope.slice(5)] ? BY[scope.slice(5)].name : scope;
    if (scope.indexOf('cls-') === 0) return CLS[scope.slice(4)] ? CLS[scope.slice(4)].label : 'Other drugs';
    var p = scope.slice(4).split(':'), c = CLS[p[0]]; if (!c) return scope;
    for (var i = 0; i < c.groups.length; i++) if (c.groups[i].id === p[1]) return c.label + ': ' + (c.groups[i].short || c.groups[i].label);
    return c.label;
  }
  function today() { var d = new Date(); return Math.floor((d.getTime() - d.getTimezoneOffset() * 60000) / 86400000); }
  function srs() { return store.get('drugSRS', {}); }
  function srsNext(s, g) {
    s = s || { i: 0, e: 2.5, r: 0, l: 0 };
    var e = s.e, i, r = s.r, l = s.l || 0;
    if (g === 1) { e = Math.max(1.3, e - 0.2); i = 0; r = 0; l++; }
    else if (g === 2) { e = Math.max(1.3, e - 0.15); i = r === 0 ? 1 : Math.max(s.i + 1, Math.round(s.i * 1.2)); r++; }
    else if (g === 3) { i = r === 0 ? 2 : r === 1 ? 5 : Math.max(s.i + 1, Math.round(s.i * e)); r++; }
    else { e = e + 0.15; i = r === 0 ? 4 : Math.max(s.i + 2, Math.round(s.i * e * 1.3)); r++; }
    return { i: i, e: Math.round(e * 100) / 100, r: r, l: l, d: today() + i };
  }
  function ivLabel(i) { return i === 0 ? 'Today' : i === 1 ? '1 day' : i < 30 ? i + ' days' : i < 365 ? Math.round(i / 30) + ' mo' : (i / 365).toFixed(1) + ' yr'; }
  function tally(cards) { var S0 = srs(), t = { total: cards.length, fresh: 0, due: 0, mastered: 0 }, td = today(); cards.forEach(function (c) { var s = S0[c.id]; if (!s) t.fresh++; else { if (s.d <= td) t.due++; if (s.i >= 21) t.mastered++; } }); return t; }
  function dueCount() { var S0 = srs(), td = today(), n = 0; Object.keys(S0).forEach(function (k) { if (S0[k].d <= td) n++; }); return n; }
  var deck = null;
  function newDeck(scope) {
    var S0 = srs(), td = today(), cards = deckCards(scope);
    var due = shuffle(cards.filter(function (c) { return S0[c.id] && S0[c.id].d <= td; }));
    var fresh = cards.filter(function (c) { return !S0[c.id]; }).slice(0, 20);
    deck = { scope: scope, queue: due.concat(fresh), shown: false, done: 0 };
  }
  function viewDeck(scope) {
    scope = scope || 'all';
    if (!deck || deck.scope !== scope) newDeck(scope);
    var t = tally(deckCards(scope));
    T = 'Drug deck';
    var opts = [['all', 'All drugs']].concat(D.classes.map(function (c) { return ['cls-' + c.id, c.label]; }));
    if (opts.every(function (o) { return o[0] !== scope; })) opts.push([scope, scopeLabel(scope)]);
    return '<div class="wrap page dpage">' + head('Drug deck', 'Mechanism, dose, serious side effects, monitoring and “which drug?” for every drug, with spaced repetition. New cards come 20 at a time.', '#/drugs', 'Drugs') + tools('deck') +
      '<div class="dbar"><label class="dscope"><span>Cards from</span><select class="dinput" id="dscope">' + opts.map(function (o) { return '<option value="' + esc(o[0]) + '"' + (o[0] === scope ? ' selected' : '') + '>' + esc(o[1]) + '</option>'; }).join('') + '</select></label></div>' +
      '<dl class="bkd__counts dtally"><div><dt>' + t.total + '</dt><dd>cards</dd></div><div><dt>' + t.due + '</dt><dd>due</dd></div><div><dt>' + t.fresh + '</dt><dd>new</dd></div><div><dt>' + t.mastered + '</dt><dd>mastered</dd></div></dl>' +
      '<div id="deck-area" aria-live="polite"></div>' +
      (window.PDNative && PDNative.isNative ? '<div class="card"><label class="dscope"><span>Daily reminder</span><select class="dinput" id="drem"><option value="">Off</option>' + [7, 12, 18, 20, 21].map(function (h) { return '<option value="' + h + '"' + (PDNative.reminderHour() === h ? ' selected' : '') + '>' + (h % 12 || 12) + ':00 ' + (h < 12 ? 'AM' : 'PM') + '</option>'; }).join('') + '</select></label></div>' : '') + '</div>';
  }
  function nl(s) { return fmt(s).replace(/\n/g, '<br>'); }
  function drawDeck() {
    var area = document.getElementById('deck-area'); if (!area) return;
    var c = deck.queue[0];
    if (!c) {
      area.innerHTML = '<div class="card dq"><h2>' + (deck.done ? 'Done for now' : 'Nothing due') + '</h2><p>' + (deck.done ? deck.done + ' card' + (deck.done === 1 ? '' : 's') + ' reviewed. ' : '') + 'Due cards come back on their day.</p><p class="dacts"><button type="button" class="btn btn--solid" id="deck-more">Study more new cards</button></p></div>';
      area.querySelector('#deck-more').addEventListener('click', function () { newDeck(deck.scope); if (!deck.queue.length) { area.querySelector('h2').textContent = 'You have seen every card here'; return; } drawDeck(); });
      return;
    }
    var s = srs()[c.id], d = BY[c.drug];
    area.innerHTML = '<div class="card dq dcard"><p class="dq__n">' + deck.queue.length + ' left in this session' + (s ? '' : ' · <b>new</b>') + '</p><p class="dq__stem">' + nl(c.q) + '</p>' +
      (deck.shown ? '<div class="dcard__a">' + nl(c.a) + '</div><p class="bkd__tools"><a class="chip" href="#/drugs/d/' + esc(d.id) + '">' + esc(d.name) + '</a></p>' +
        '<div class="drate" role="group" aria-label="How well did you know it?">' + [[1, 'Again'], [2, 'Hard'], [3, 'Good'], [4, 'Easy']].map(function (g) {
          return '<button type="button" class="btn drate__b drate__b--' + g[0] + '" data-g="' + g[0] + '">' + g[1] + '<small>' + ivLabel(srsNext(s, g[0]).i) + '</small></button>';
        }).join('') + '</div>' : '<p class="dacts"><button type="button" class="btn btn--solid" id="deck-show">Show answer</button></p>') + '</div>';
    var sh = area.querySelector('#deck-show'); if (sh) sh.addEventListener('click', function () { deck.shown = true; drawDeck(); var b = area.querySelector('[data-g="3"]'); if (b) b.focus(); });
    area.querySelectorAll('[data-g]').forEach(function (b) {
      b.addEventListener('click', function () {
        var g = +b.getAttribute('data-g'), all = srs(); if (window.PDNative) PDNative.haptic(); all[c.id] = srsNext(all[c.id], g); store.set('drugSRS', all);
        deck.queue.shift(); if (g === 1) deck.queue.splice(Math.min(3, deck.queue.length), 0, c);
        deck.shown = false; deck.done++; drawDeck();
      });
    });
  }
  function afterDeck() {
    document.getElementById('dscope').addEventListener('change', function (e) { location.hash = '#/drugs/deck/' + e.target.value; });
    var r = document.getElementById('drem'); if (r) r.addEventListener('change', function () { PDNative.setReminder(r.value === '' ? null : +r.value).then(function (ok) { if (!ok && r.value !== '') { r.value = ''; alert('Notifications are turned off for PsychDrugs. Turn them on in Settings to get a reminder.'); } }); });
    drawDeck();
  }

  /* ---------- monitoring sheet ---------- */
  function monSel() { return store.get('drugMonSheet', []).filter(function (x) { return BY[x]; }); }
  function viewMonitor() {
    var sel = monSel();
    var opts = D.drugs.filter(function (d) { return sel.indexOf(d.id) < 0 && d.monitoring.length && !d.historical && !d.kind; }).map(function (d) { return '<option value="' + esc(d.id) + '">' + esc(d.name) + '</option>'; }).join('');
    T = 'Monitoring sheet';
    return '<div class="wrap page dpage dmonpage"><div class="dnoprint">' + head('Monitoring sheet', 'Pick the drugs a patient is on and print one checklist.', '#/drugs', 'Drugs') + tools('monitor') +
      '<div class="dbar"><label class="dscope"><span>Add a drug</span><select class="dinput" id="dmon-add"><option value="">Choose…</option>' + opts + '</select></label>' +
      (sel.length ? '<p class="dacts"><button type="button" class="btn btn--solid btn--small" id="dmon-print">Print</button><button type="button" class="btn btn--small" id="dmon-clear">Clear</button></p>' : '') + '</div></div>' +
      (sel.length ? '<p class="dprint-only">Patient: ____________________ Date: __________</p>' : '<div class="empty"><h2>No drugs yet</h2><p>Add drugs here or from any drug page.</p></div>') +
      sel.map(function (id) {
        var d = BY[id];
        return '<section class="dmon card"><div class="dmon__h"><h2>' + drugLink(d) + '</h2><button type="button" class="link-btn dnoprint" data-mon-del="' + esc(id) + '">Remove</button></div>' +
          (d.monitoring.length ? '<ul class="dlist dlist--tick">' + d.monitoring.map(function (x) { return '<li>' + fmt(x) + '</li>'; }).join('') + '</ul>' : '<p class="dnone">No monitoring listed.</p>') + '</section>';
      }).join('') + '<p class="dnote">Check against your hospital’s protocol and current labeling.</p></div>';
  }
  function afterMonitor() {
    var a = document.getElementById('dmon-add');
    a.addEventListener('change', function () { var s = monSel(); if (a.value && s.indexOf(a.value) < 0) { s.push(a.value); store.set('drugMonSheet', s); } rerender(); });
    var p = document.getElementById('dmon-print'); if (p) p.addEventListener('click', function () { window.print(); });
    var c = document.getElementById('dmon-clear'); if (c) c.addEventListener('click', function () { store.set('drugMonSheet', []); rerender(); });
    document.querySelectorAll('[data-mon-del]').forEach(function (b) { b.addEventListener('click', function () { store.set('drugMonSheet', monSel().filter(function (x) { return x !== b.getAttribute('data-mon-del'); })); rerender(); }); });
  }

  function missing() { T = 'Not found'; return '<div class="wrap page">' + head('Not found', 'That drug or page is not here.', '#/drugs', 'Drugs') + '</div>'; }
  var rerender = function () {}, T = 'Drugs';
  window.PDView = {
    count: D.drugs.length,
    has: function (id) { return !!BY[id]; },
    reviewed: D.drugs.filter(function (d) { return d.status === 'reviewed'; }).length,
    due: dueCount,
    title: function () { return T; },
    index: function () {
      return D.drugs.map(function (d) { return { title: d.name, text: 'drug ' + d.name + ' ' + brands(d).join(' ') + ' ' + (d.also || []).join(' ') + ' ' + plain(d.summary), href: '#/drugs/d/' + d.id, kind: 'Drug' }; });
    },
    html: function (a) {
      var r = a[0] || '';
      if (!r) return viewList();
      if (r === 'd') return viewDrug(a[1]);
      if (r === 'compare') return viewCompare(a[1]);
      if (r === 'deck') return viewDeck(a[1]);
      if (r === 'monitor') return viewMonitor();
      return missing();
    },
    after: function (a, again) {
      rerender = again || rerender;
      var r = a[0] || '';
      if (!r) afterList(); else if (r === 'd') afterDrug(); else if (r === 'compare') afterCompare();
      else if (r === 'deck') afterDeck(); else if (r === 'monitor') afterMonitor();
    },
    /* hooks for js/learn.js (Learn section): level bars, text formatting, and the due deck cards for Mixed 10 */
    pips: pips, fmt: fmt,
    dueCards: function (n) { var S0 = srs(), td = today(); return shuffle(allCards().filter(function (c) { return S0[c.id] && S0[c.id].d <= td; })).slice(0, n); },
    rate: function (id, g) { var all = srs(); all[id] = srsNext(all[id], g); store.set('drugSRS', all); },
    nextLabel: function (id, g) { return ivLabel(srsNext(srs()[id], g).i); }
  };
})();
