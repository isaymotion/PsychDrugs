/* PsychDrugs: Philippine formulary layer. Plain ES5. Data: window.PH_FORMULARY (data/ph-formulary.js), kept separate
   from data/drugs.js so batch merges never touch it.
     PH_FORMULARY = {asOf, sources:[{label,url,date}], sections:[label…],
                     items:[{name, id|null, section, forms:[…], note, pnf:true|false, mapmh:true|false, src:[source index…]}]}
   id = the app's drug id (null when the drug is not in the app). One drug can have several items (e.g. oral and depot).
   Exposes window.PDPH: lookups for js/drugs.js (filter chips, drug-page line, MAP-MH badge) and the #/ph page. */
(function () {
  'use strict';
  var F = window.PH_FORMULARY || { asOf: '', sources: [], sections: [], items: [] };
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  var BY = {};
  F.items.forEach(function (it) { if (it.id) (BY[it.id] = BY[it.id] || []).push(it); });
  function items(id) { return BY[id] || []; }
  var GEN = F.general || {};
  function inPNF(id) { return !!GEN[id] || items(id).some(function (it) { return it.pnf !== false; }); }
  function mapmh(id) { return items(id).some(function (it) { return it.mapmh; }); }
  function srcLinks(idx) {
    return (idx || []).map(function (i) { var s = F.sources[i]; return s ? '<a href="' + esc(s.url) + '" target="_blank" rel="noopener">' + esc(s.short || s.label) + '</a>' : ''; }).filter(Boolean).join(', ');
  }
  var BADGE = '<span class="dtag dtag--mapmh" title="On the DOH Medicine Access Program for Mental Health list">MAP-MH</span>';
  function badge(id) { return mapmh(id) ? BADGE : ''; }

  /* One line for the drug page. */
  function drugLine(id) {
    var its = items(id), pnf = its.filter(function (it) { return it.pnf !== false; }), src = [];
    its.forEach(function (it) { (it.src || []).forEach(function (i) { if (src.indexOf(i) < 0) src.push(i); }); });
    if (!src.length) src = [0];
    var forms = [], notes = [];
    pnf.forEach(function (it) { it.forms.forEach(function (f) { if (forms.indexOf(f) < 0) forms.push(f); }); if (it.note && notes.indexOf(it.note) < 0) notes.push(it.note); });
    var g = !pnf.length && GEN[id];
    if (g) { forms = g.forms; notes = ['Listed as a general medicine, not for a psychiatric use.'].concat(g.note || []); }
    return '<div class="dph"><p class="dph__l"><strong>Philippine National Formulary:</strong> ' + (pnf.length || g ? 'listed' : 'not found in the PNF list') + (mapmh(id) ? ' ' + BADGE : '') + '</p>' +
      (forms.length ? '<p class="dph__f">' + esc(forms.join('; ')) + '</p>' : '') + (notes.length ? '<p class="dph__n">' + esc(notes.join(' ')) + '</p>' : '') +
      '<p class="dph__s">Source: ' + srcLinks(src) + ' · <a href="#/ph">Philippine Formulary</a></p></div>';
  }

  /* ---------- #/ph page ---------- */
  var KEY = 'pd:v1:phView';
  function pref() { try { return localStorage.getItem(KEY) || 'all'; } catch (e) { return 'all'; } }
  function setPref(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }
  function view(hasDrug) {
    var mode = pref(), n = { all: 0, mapmh: 0, app: 0 };
    F.items.forEach(function (it) { n.all++; if (it.mapmh) n.mapmh++; if (it.id && hasDrug(it.id)) n.app++; });
    var shown = F.items.filter(function (it) { return mode === 'mapmh' ? it.mapmh : mode === 'app' ? it.id && hasDrug(it.id) : true; });
    var secs = (F.sections || []).slice();
    shown.forEach(function (it) { if (secs.indexOf(it.section) < 0) secs.push(it.section); });
    var body = secs.map(function (s) {
      var rows = shown.filter(function (it) { return it.section === s; }); if (!rows.length) return '';
      return '<section class="phsec"><h2>' + esc(s) + ' <small>' + rows.length + '</small></h2><div class="table-wrap"><table class="dtab phtab"><thead><tr>' +
        '<th scope="col">Medicine</th><th scope="col">PNF forms</th><th scope="col">Notes</th><th scope="col">MAP-MH</th></tr></thead><tbody>' +
        rows.map(function (it) {
          var inApp = it.id && hasDrug(it.id);
          return '<tr' + (inApp ? '' : ' class="is-out"') + '><th scope="row">' + (inApp ? '<a href="#/drugs/d/' + esc(it.id) + '">' + esc(it.name) + '</a>' : esc(it.name)) + (it.mapmh ? '<span class="phtab__m">' + BADGE + '</span>' : '') + (inApp ? '' : '<span class="phtab__out">not yet in the app</span>') + '</th>' +
            '<td data-l="PNF forms">' + (it.pnf === false ? '<span class="dnone">Not in the PNF</span>' : esc(it.forms.join('; '))) + '</td>' +
            '<td' + (it.note ? ' data-l="Notes"' : ' class="phtab__empty"') + '>' + (it.note ? esc(it.note) : '') + (it.src && it.src.length ? '<span class="phtab__src">' + srcLinks(it.src) + '</span>' : '') + '</td>' +
            '<td class="phtab__mc">' + (it.mapmh ? BADGE : '<span class="sr-only">No</span>') + '</td></tr>';
        }).join('') + '</tbody></table></div></section>';
    }).join('');
    var chips = [['all', 'All', n.all], ['mapmh', 'MAP-MH', n.mapmh], ['app', 'In the app', n.app]];
    return '<div class="wrap page dpage phpage"><p class="crumb"><a href="#/">' + '<svg class="crumb__ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>Home</a></p>' +
      '<header class="page__head"><h1>Philippine Formulary</h1><p>Psychiatric medicines in the Philippine National Formulary (PNF), with the forms it lists, and those on the DOH Medicine Access Program for Mental Health (MAP-MH).</p></header>' +
      '<div class="callout"><p class="callout__title">' + esc(F.asOf) + '</p>' + esc(F.intro || '') + ' Check the current PNF and your hospital’s formulary before ordering.</div>' +
      '<div class="filters" role="group" aria-label="Show">' + chips.map(function (c) { return '<button type="button" class="filter" data-ph="' + c[0] + '" aria-pressed="' + (mode === c[0]) + '">' + c[1] + ' <small>' + c[2] + '</small></button>'; }).join('') + '</div>' +
      (body || '<div class="empty"><h2>Nothing to show</h2></div>') +
      '<section class="phsec"><h2>Sources</h2><ul class="dlist">' + F.sources.map(function (s) { return '<li><a href="' + esc(s.url) + '" target="_blank" rel="noopener">' + esc(s.label) + '</a>' + (s.date ? ' <span class="dnone">(' + esc(s.date) + ')</span>' : '') + '</li>'; }).join('') + '</ul>' +
      (F.notes || []).map(function (x) { return '<p class="dnote">' + esc(x) + '</p>'; }).join('') +
      '<p class="dnote">The PNF lists generic names only. Brand names shown elsewhere in the app come from Philippine FDA records.</p></section></div>';
  }
  function after(again) {
    document.querySelectorAll('[data-ph]').forEach(function (b) { b.addEventListener('click', function () { setPref(b.getAttribute('data-ph')); again(); }); });
  }
  window.PDPH = {
    data: F, items: items, inPNF: inPNF, mapmh: mapmh, badge: badge, drugLine: drugLine, view: view, after: after,
    index: function () {
      return [{ title: 'Philippine Formulary', text: 'Philippine National Formulary PNF MAP-MH Medicine Access Program for Mental Health DOH PhilHealth ' + F.items.map(function (i) { return i.name; }).join(' '), href: '#/ph', kind: 'Page' }];
    }
  };
})();
