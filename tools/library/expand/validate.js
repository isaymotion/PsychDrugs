const fs=require('fs');const f=process.argv[2];const J=JSON.parse(fs.readFileSync(f,'utf8'));const I=__dirname+'/in/';
const lines=n=>fs.readFileSync(I+n,'utf8').split('\n').map(x=>x.split(' ')[0]).filter(Boolean);
const drugs=new Set(lines('drug-ids.txt')),tid=new Set(lines('target-ids.txt')),nid=new Set(lines('nt-ids.txt'));const E=[],used=new Set();
const S=J.sources||{};for(const k in S){if(!Array.isArray(S[k])||!/^https:\/\//.test(S[k][1]||''))E.push('source '+k);if(/stahl|kaplan|sadock/i.test(S[k].join(' ')))E.push('banned source '+k)}
const src=(a,w)=>{if(!Array.isArray(a)||!a.length)E.push(w+': no source');(a||[]).forEach(k=>{used.add(k);if(!S[k])E.push(w+': unknown source '+k)})};
const need=(o,ks,w)=>ks.forEach(k=>{if(!o[k]||typeof o[k]!='string')E.push(w+': missing '+k)});
const facts=(o,w,lo)=>{const a=o.facts||[];if(a.length<lo)E.push(w+': facts '+a.length);a.forEach((x,i)=>{if(!x.t)E.push(w+' fact');else if(x.t.split(/\s+/).length>30)E.push(w+' fact '+i+' too long');src(x.s,w+' fact '+i);if(!x.ev)E.push(w+' fact '+i+' no ev')})};
const FAM=['Transporters','Receptors','Ion channels','Enzymes','Liver enzymes','Signals and other targets'];const seen=new Set();
(J.items||[]).forEach(o=>{const w=(o.kind||'?')+' '+(o.id||'?');if(seen.has(w))E.push('dup '+w);seen.add(w);
 const t=JSON.stringify(o);if(/—|–\s/.test(t))E.push(w+': dash');if(/stahl|kaplan|sadock/i.test(t))E.push(w+': banned name');if(/undefined/.test(t))E.push(w+': undefined');
 if(['circuit','target','nt','more'].includes(o.kind))src(o.s,w);
 if(o.kind=='target'){need(o,['id','name','fam','sum'],w);if(!FAM.includes(o.fam))E.push(w+' fam');if(o.nt&&!nid.has(o.nt))E.push(w+' nt');if(!tid.has(o.id))E.push(w+' id not in list');facts(o,w,2);['stim','block'].forEach(k=>{if(!Array.isArray(o[k]))E.push(w+' '+k)});for(const d in o.drugs||{})if(!drugs.has(d))E.push(w+' drug '+d)}
 else if(o.kind=='more'){facts(o,w,2);if(o.of=='nt')(o.paths||[]).concat(o.receptors||[]).forEach(p=>{need(p,['n','r'],w);src(p.s,w+' '+p.n)})}
 else if(o.kind=='nt'){need(o,['id','name','abbr','sum','make','end','rec'],w);facts(o,w,2);(o.targets||[]).forEach(x=>{if(!tid.has(x))E.push(w+' target '+x)});(o.paths||[]).concat(o.receptors||[]).forEach(p=>{need(p,['n','r'],w);src(p.s,w+' '+p.n)})}
 else if(o.kind=='circuit'){need(o,['id','group','sym','cir','idea','aim','ev'],w);(o.nts||[]).forEach(x=>{if(!nid.has(x))E.push(w+' nt '+x)});(o.targets||[]).forEach(x=>{if(!tid.has(x))E.push(w+' target '+x)})}
});for(const k in S)if(!used.has(k)&&!process.argv.includes('--loose'))E.push('unused source '+k);
console.log((J.items||[]).length+' items, '+Object.keys(S).length+' sources');console.log(E.length?E.join('\n'):'OK');process.exit(E.length?1:0);
