global.window={};require(process.argv[2]);const D=window.PSD;
const blank=v=>v==null||v===""||v==="—"||v==="-"||(Array.isArray(v)&&v.length===0);
const txt=o=>JSON.stringify(o||"");
const rows=[];
for(const d of D.drugs){const k=d.k,s=d.s,all=txt(d);
 const popTxt=txt(k&&k.populations)+txt(k&&k.dose)+txt(k&&k.monitoring)+txt(k&&k.pearls)+txt(s&&s.pearls)+txt(s&&s.facts);
 const has=re=>re.test(popTxt);
 const r={id:d.id,name:d.name,books:k&&s?"Both":k?"Kaplan only":"Stahl only",cls:d.cls||(s&&s.group)||"",
  brands:!blank(k&&k.brands)||!blank(s&&s.brand),
  mechanism:!blank(k&&k.mechanism)||!blank(s&&s.mechanism),
  approved:!blank(k&&k.indications&&k.indications.approved)||!blank(s&&s.uses),
  forms:!blank(k&&k.forms),
  start:!blank(k&&k.dose&&k.dose.start),titration:!blank(k&&k.dose&&k.dose.titration),
  range:!blank(k&&k.dose&&k.dose.range),max:!blank(k&&k.dose&&k.dose.max),
  half:!blank(k&&k.half),pk:!blank(k&&k.pk),
  commonSE:!blank(k&&k.effects&&k.effects.common),seriousSE:!blank(k&&k.effects&&k.effects.serious),
  boxed:/boxed/i.test(all),
  monitoring:!blank(k&&k.monitoring),interactions:!blank(k&&k.interactions),
  pregnancy:has(/pregnan|teratogen/i),lactation:has(/lactat|breast/i),
  renal:has(/renal|kidney|CrCl|eGFR/i),hepatic:has(/hepatic|liver|cirrho|Child/i),
  elderly:has(/elderly|older|geriatric/i),peds:has(/child|pediatric|adolescen/i),
  bars:!!(k&&k.profile),
  updates:((k&&k.updates)||[]).length,
  lastUpdate:Math.max(0,...((k&&k.updates)||[]).map(u=>+String(u.year).slice(0,4)||0))||"",
  bookErr:(all.match(/the book (prints|gives|says)[^."]*/gi)||[]).slice(0,2).join(" | ")
 };rows.push(r);}
const F=["brands","mechanism","approved","forms","start","titration","range","max","half","pk","commonSE","seriousSE","monitoring","interactions","pregnancy","lactation","renal","hepatic","elderly","peds","bars"];
const sum={};for(const f of F)sum[f]=rows.filter(r=>!r[f]).length;
console.error(JSON.stringify(sum));
const by=b=>F.reduce((o,f)=>(o[f]=rows.filter(r=>r.books===b&&!r[f]).length,o),{});
console.error("Both",JSON.stringify(by("Both")));console.error("Konly",JSON.stringify(by("Kaplan only")));
console.error("noclass",rows.filter(r=>!r.cls).map(r=>r.name).join(", "));
console.error("bookErr count",rows.filter(r=>r.bookErr).length);
console.error("noUpdates (Kaplan drugs)",rows.filter(r=>r.books!=="Stahl only"&&!r.updates).length);
const rm=f=>rows.filter(r=>r.books!=="Stahl only"&&!r[f]).map(r=>r.name);
console.error("K no range:",rm("range").join(", "));console.error("K no half:",rm("half").join(", "));
console.error("K no max:",rm("max").length, "K no start:",rm("start").length);
console.error("Stahl only:",rows.filter(r=>r.books==="Stahl only").map(r=>r.name).join(", "));
require("fs").writeFileSync(process.argv[3],JSON.stringify({rows,F}));
