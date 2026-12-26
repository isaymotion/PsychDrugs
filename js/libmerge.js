/* Joins data/library-more.js (window.PD_LIB2, the expansion) onto data/library.js (window.PD_LIB) before the Library loads.
   The reviewed text in PD_LIB is never changed: new items are added after it, and extra text for an existing item goes in `more`.
   Items from a section still in draft carry d:1, so the screens show a Draft tag and js/review.js lists them. Plain ES5. */
(function () {
  'use strict';
  var L = window.PD_LIB, X = window.PD_LIB2; if (!L || !X) return;
  var st = X.status || {}, k;
  function dr(sec) { return st[sec] !== 'reviewed' ? 1 : 0; }
  function mark(a, sec) { (a || []).forEach(function (x) { if (dr(sec)) x.d = 1; }); return a || []; }
  function find(a, id) { a = a || []; for (var i = 0; i < a.length; i++) if (a[i].id === id) return a[i]; return null; }
  for (k in X.src || {}) L.src[k] = X.src[k];
  ['nts', 'targets', 'circuits', 'nbn'].forEach(function (s) { if (L[s]) L[s] = L[s].concat(mark(X[s], s)); });
  ['nts', 'targets'].forEach(function (s) { var m = (X.more || {})[s] || {}; Object.keys(m).forEach(function (id) { var t = find(L[s], id); if (t) { t.more = m[id]; if (dr(s)) t.more.d = 1; } }); });
  Object.keys(X.monitoring || {}).forEach(function (id) { var t = find(L.monitoring, id); if (t) t.rows = t.rows.concat(mark(X.monitoring[id], 'monitoring')); });
  if (L.diagrams) {
    Object.keys(X.occupancy || {}).forEach(function (id) { L.diagrams.occupancy[id] = X.occupancy[id]; if (dr('diagrams')) X.occupancy[id].d = 1; });
    if (X.pathway) { var P = L.diagrams.pathways; P.title = 'Dopamine pathways'; P.levels.unknown = 'Not known'; P.paths.push(X.pathway.path); P.src = P.src.concat(X.pathway.src);
      P.states.forEach(function (s) { s.p[X.pathway.path.id] = { lv: 'unknown', text: X.pathway.text }; }); if (dr('diagrams')) P.d = 1; }
  }
})();
