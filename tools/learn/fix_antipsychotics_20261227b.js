// One-off correction to the reviewed antipsychotics lesson, approved by Isay on 2026-12-27 ("Yes fix them").
// Run from PsychDrugs/: node ../pd-dev/tools/learn/fix_antipsychotics_20261227b.js   (safe to run twice)
// Depots: olanzapine now has two long-acting products. Weltruza (monthly, under the skin; label revised 10/2026) joins Zyprexa Relprevv.
// Facts are those of the olanzapine entry (batch01, patched the same day; research/fixes-2026-12-27c/).
const fs=require('fs'),path=require('path');global.window={};const root=process.cwd();
require(path.join(root,'data','learn.js'));
const L=window.PD_LEARN,r=L.classes.antipsychotics.depots.find(d=>d.drug==='olanzapine'),log=[];
const set=(k,v)=>{if(r[k]!==v){r[k]=v;log.push(k);}};
set('every','Relprevv (into muscle): every 2 or 4 weeks. Weltruza (under the skin): once a month');
set('cover','No oral overlap or loading dose for either');
set('extra','Relprevv: observe for at least 3 hours after every injection. Weltruza: no set observation period, but warn about the same syndrome each time');
const W={label:'Weltruza (olanzapine) prescribing information (FDA label), revised October 2026',url:'https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/219007Orig1s000lbl.pdf'};
if(!r.sources.some(s=>s.url===W.url)){r.sources.push(W);log.push('source');}
if(!log.length){console.log('nothing to change');process.exit(0);}
const f=path.join(root,'data/learn.js'),head=fs.readFileSync(f,'utf8').split('window.PD_LEARN')[0];
fs.writeFileSync(f,head+'window.PD_LEARN = '+JSON.stringify(L,null,1)+';\n');console.log('changed:',log.join(', '));
