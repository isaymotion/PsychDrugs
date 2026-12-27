// Lookup helper for mnemonic drafters and checkers (kept in the repo since 2026-12-27; BRIEF.md calls it /tmp/mn/show.js: copy or link it there).
// node show.js list <lesson> | lesson <lesson> | <drug id> [field] | grep '<regex>' [lesson] | lib nt|target <id>
const path=require('path'),A=process.env.PD_APP||'/home/claude/psychdrugs';global.window={};
['drugs','learn','library','library-more','mnemonics'].forEach(f=>{try{require(path.join(A,'data',f+'.js'));}catch(e){}});
const PD=window.PD,L=window.PD_LEARN.classes,a=process.argv.slice(2);
const usable=d=>d.status==='reviewed'&&!d.historical&&!d.kind;
const inLesson=(d,id)=>{const c=L[id];if(!c)return d.cls===id;return c.cls?d.cls===c.cls&&c.groups.includes(d.group):d.cls===id;};
const drugs=id=>PD.drugs.filter(d=>inLesson(d,id));
const P=o=>console.log(typeof o==='string'?o:JSON.stringify(o,null,1));
if(a[0]==='list'){drugs(a[1]).forEach(d=>P(d.id+' ['+d.group+'] '+(usable(d)?'':'NOT USABLE ')+Object.entries(d.profile||{}).map(([k,v])=>k+':'+v).join(' ')+' | boxed: '+((d.boxed||[]).length?'yes':'none')+(d.nonus?' | not sold in the US':'')));}
else if(a[0]==='lesson'){const c=L[a[1]];if(!c){P('no lesson yet: '+a[1]);process.exit(0);}P({boxed:c.boxed,mustKnow:c.mustKnow.map(m=>m.title+': '+m.text),interactions:(c.interactions||{}).pairs,mnemonics:((c.mnemonics||{}).items||[]).map(m=>[m.id,m.title,m.phrase,m.letters])});
 P('PAGE MNEMONICS OF THIS LESSON: '+JSON.stringify(((window.PD_MNEM||{}).items||[]).filter(m=>m.cls===a[1]).map(m=>[m.id,m.title,m.phrase])));}
else if(a[0]==='grep'){const re=new RegExp(a[1],'i');(a[2]?drugs(a[2]):PD.drugs).filter(usable).forEach(d=>{JSON.stringify(d,(k,v)=>{if(typeof v==='string'&&re.test(v))P(d.id+' . '+k+': '+v);return v;});});}
else if(a[0]==='lib'){const LB=window.PD_LIB,L2=window.PD_LIB2||{};const k=a[1]==='nt'?'nts':'targets';const f=[].concat(LB[k]||[],L2[k]||[]).filter(x=>x.id===a[2]);P(f.length?f:'not found');}
else{const d=PD.drugs.find(x=>x.id===a[0]);if(!d)P('no such drug id');else{if(!usable(d))P('NOT USABLE');P(a[1]?d[a[1]]:d);}}
