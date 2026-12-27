// Builds data/cards.js (window.PD_CARDS) from tools/cards/<class>.json. Run from PsychDrugs/: node ../pd-dev/tools/cards/build_cards.js [--report]
// One deck per study guide. Every card belongs to one guide section (sec) and shows that section's sources.
// Keeps the status it finds; a new deck is draft. Isay, 2026-12-26 21:40: new cards no longer wait for her review (they pass at once, after a second-agent check), and thin sections may have fewer cards or none.
// Rules checked here (approved by Isay, 2026-12-26):
//  - recall cards {id,sec,kind:'recall',q,a} and choice cards {id,sec,kind:'choice',stem,options[4],answer,why,whyNot[4]}
//  - a whyNot line for every wrong option, saying what that option IS true of
//  - options alike in length (longest <= 1.4 x shortest, or <= 10 characters longer) and in form (all end the same way, all start with a capital or none)
//  - the correct option is the single longest in at most 30% of a deck's choice cards; answer positions spread evenly
//  - no "all of the above" style options; no absolute words in one option only
//  - no card repeats a lesson question (same answer and a stem sharing most of its words)
//  - no book names, no em dash
const fs=require('fs'),path=require('path');global.window={};const root=process.cwd();['drugs','learn','guide'].forEach(f=>require(path.join(root,'data',f+'.js')));
const G=window.PD_GUIDE,L=window.PD_LEARN,err=[],warn=[],report=process.argv.includes('--report');
const f=path.join(root,'data/cards.js');let old={decks:{}};if(fs.existsSync(f)){require(f);old=window.PD_CARDS;}
const lessonQs=[];Object.values(L.classes).forEach(c=>{let a=c.questions||[];['monitoring','interactions','cases'].forEach(p=>{if(c[p])a=a.concat(c[p].questions||[]);});a.forEach(q=>lessonQs.push(q));});// emergency and side-effect pages re-teach on purpose: a repeat of one of their questions is a warning, not an error
const effIds={};Object.values(L.effects).forEach(e=>(e.questions||[]).forEach(q=>{effIds[q.id]=1;lessonQs.push(q);}));
const STOP=new Set('a an the of in on for to is are was were which what who when how does do did with and or not this that these those it its as by at from be has have had one four most least best'.split(' '));
const words=s=>new Set(String(s).toLowerCase().replace(/[^a-z0-9 ]/g,' ').split(/\s+/).filter(w=>w.length>2&&!STOP.has(w)));
const nums=t=>(String(t).match(/\d+(?:[.,]\d+)?/g)||[]).join(' ');   // answers with different figures are not repeats (30 mL/min vs 50 mL/min)
const overlap=(a,b)=>{const A=words(a),B=words(b);let n=0;A.forEach(w=>{if(B.has(w))n++;});return n/Math.max(1,Math.min(A.size,B.size));};
// --check <file>: test one batch file (any path) against the rules and write nothing. --live: a NEW deck starts as reviewed (cards pass at once).
const ARG=process.argv.slice(2),ONE=ARG.indexOf('--check')>=0?path.resolve(ARG[ARG.indexOf('--check')+1]):null,LIVE=ARG.includes('--live'),TODAY=new Date(Date.now()+8*3600e3).toISOString().slice(0,10);
const out={decks:{}};
(ONE?[ONE]:fs.readdirSync(__dirname).filter(x=>x.endsWith('.json')).map(x=>path.join(__dirname,x))).forEach(X=>{
 const x=path.basename(X),d=JSON.parse(fs.readFileSync(X,'utf8')),cls=d.cls,g=G.classes[cls],o=old.decks[cls]||{},E=m=>err.push(x+': '+m),W=m=>warn.push(x+': '+m);
 if(!g){E('no guide for '+cls);return;}
 const secs={};g.parts.forEach(p=>p.sections.forEach(s=>{secs[s.id]=s;}));
 const ids={},choice=d.cards.filter(c=>c.kind==='choice'),pos=[0,0,0,0];let longest=0;
 d.cards.forEach(c=>{
  if(ids[c.id])E('dup '+c.id);ids[c.id]=1;
  if(!secs[c.sec])E(c.id+' unknown section '+c.sec);else if(!secs[c.sec].src.length&&!secs[c.sec].from.length)E(c.id+' section '+c.sec+' has no sources');
  if(/kaplan|sadock|stahl|\u2014|\[\[/i.test(JSON.stringify(c)))E(c.id+' banned text');
  if(c.kind==='recall'){if(!c.q||!c.a)E(c.id+' recall needs q and a');return;}
  if(c.kind!=='choice'){E(c.id+' kind');return;}
  const op=c.options||[];
  if(op.length!==4||new Set(op.map(t=>t.toLowerCase())).size!==4){E(c.id+' needs 4 different options');return;}
  if(!(c.answer>=0&&c.answer<4))E(c.id+' answer');
  if(!c.stem||!c.why)E(c.id+' needs stem and why');
  if(!c.whyNot||c.whyNot.length!==4)E(c.id+' whyNot needs 4 entries');
  else op.forEach((t,i)=>{if(i===c.answer){if(c.whyNot[i])E(c.id+' whyNot of the answer must be empty');}else if(!c.whyNot[i]||c.whyNot[i].length<15)E(c.id+' option '+(i+1)+' has no explanation');});
  if(op.some(t=>/\b(all|none|both|either|neither) of (the|these)|\babove\b|^[A-D] and [A-D]$/i.test(t)))E(c.id+' "all of the above" style option');
  const len=op.map(t=>t.length),mx=Math.max(...len),mn=Math.min(...len);
  if(mx>mn*1.4&&mx-mn>10)E(c.id+' option lengths differ too much: '+len.join(','));
  if(len[c.answer]===mx&&len.filter(n=>n===mx).length===1)longest++;
  const endDot=op.map(t=>/[.?!]$/.test(t)),cap=op.map(t=>/^[A-Z0-9]/.test(t));
  if(new Set(endDot).size>1)E(c.id+' options end differently');if(new Set(cap).size>1)W(c.id+' options start differently (capital or not)');
  const abs=op.map(t=>/\b(always|never|only|all|every|none)\b/i.test(t)),hed=op.map(t=>/\b(usually|may|might|often|sometimes|can)\b/i.test(t));
  if(abs.filter(Boolean).length===1)W(c.id+' one option alone has an absolute word: '+op[abs.indexOf(true)]);
  if(hed.filter(Boolean).length===1)W(c.id+' one option alone is hedged: '+op[hed.indexOf(true)]);
  pos[c.answer]++;
  lessonQs.forEach(q=>{const a=q.options[q.answer].t;if(nums(a)===nums(op[c.answer])&&overlap(a,op[c.answer])>=0.8&&overlap(q.stem,c.stem)>=0.6)(effIds[q.id]?(m=>warn.push(m)):E)(c.id+' repeats lesson question '+q.id);});
 });
 d.cards.forEach((a,i)=>d.cards.slice(i+1).forEach(b=>{if(a.sec===b.sec&&overlap(a.stem||a.q,b.stem||b.q)>=0.8)W(a.id+' and '+b.id+' look alike');}));
 if(choice.length&&longest/choice.length>0.3)E('correct option is the longest in '+longest+' of '+choice.length+' choice cards (limit 30%)');
 const want=choice.length/4;if(pos.some(n=>Math.abs(n-want)>Math.max(1,want*0.34)))E('answer positions uneven: '+pos.join(','));
 out.decks[cls]={status:o.status||(LIVE?'reviewed':'draft'),reviewed:o.reviewed||(LIVE?TODAY:null),note:d.note||'',cards:d.cards};
 console.log(cls,out.decks[cls].status,d.cards.length,'cards ('+choice.length+' choice, '+(d.cards.length-choice.length)+' recall) in',new Set(d.cards.map(c=>c.sec)).size,'sections; correct is longest in',longest,'of',choice.length+'; positions',pos.join(','));
 if(report)choice.forEach(c=>console.log(c.id,c.options.map((t,i)=>(i===c.answer?'*':'')+t.length).join(' ')));
});
warn.forEach(w=>console.warn('warn',w));
if(err.length){console.error(err.join('\n'));process.exit(1);}
if(ONE){console.log('CHECK PASSED');process.exit(0);}
fs.writeFileSync(f,'/* Flashcards for the study guides (js/learn.js). Built by tools/cards/build_cards.js on the learn-tools branch: edit there.\n   Written for this app from the guide sections; each card shows its section\'s sources. No textbook text. status: draft until Isay marks it reviewed. */\nwindow.PD_CARDS = '+JSON.stringify(out)+';\n');
