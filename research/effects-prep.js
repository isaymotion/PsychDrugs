// node prep.js <topic> <regex> <sec list: cls/id,cls/id,...>
const fs=require('fs'),path=require('path'),{execSync}=require('child_process');
const [topic,reS,secS]=process.argv.slice(2),R='/tmp/'+topic,A='/home/claude/psychdrugs',D='/home/claude/pd-dev';
execSync(`mkdir -p ${R}/app ${R}/tools && cd ${A} && tar --exclude=.git --exclude=www -cf - . | tar -xf - -C ${R}/app && cp -r ${D}/tools/learn ${R}/tools/ && cp ${D}/tools/learn/effects/qt.json ${R}/qt.json 2>/dev/null || true`);
global.window={};['drugs','guide','learn','cards'].forEach(f=>require(path.join(A,'data',f+'.js')));
const PD=window.PD,G=window.PD_GUIDE,L=window.PD_LEARN,re=new RegExp(reS,'i');
if(!fs.existsSync(R+'/qt.json'))fs.writeFileSync(R+'/qt.json',JSON.stringify(L.effects.qt,null,1));
const usable=d=>d.status==='reviewed'&&!d.historical&&!d.kind;
const secs=[];for(const k of secS.split(',')){const [c,id]=k.split('/');let f=null;for(const p of G.classes[c].parts)for(const s of p.sections)if(s.id===id)f=s;if(!f){console.error('no section '+k);continue;}
 secs.push({guide:c,id,title:f.title,blocks:f.blocks,sources:(f.src||[]).map(x=>G.src[x]?{label:G.src[x][0],url:G.src[x][1]}:{key:x})});}
fs.writeFileSync(R+'/guide-sections.json',JSON.stringify(secs,null,1));
const cls=Object.fromEntries(PD.classes.map(c=>[c.id,c]));
const mention=[];PD.drugs.filter(usable).forEach(d=>{const hits=[];JSON.stringify(d,(k,v)=>{if(typeof v==='string'&&re.test(v)&&k!=='url'&&k!=='label')hits.push(k);return v;});if(hits.length)mention.push({id:d.id,cls:d.cls,group:d.group,profile:d.profile,fields:[...new Set(hits)]});});
fs.writeFileSync(R+'/hits.json',JSON.stringify({note:'mention = usable entries whose text matches /'+reS+'/i, with the fields that match and the profile levels (levels compare drugs WITHIN one class only). usable = every id a page may name.',mention,usable:PD.drugs.filter(usable).map(d=>d.id)},null,1));
let q=[];for(const [id,c] of Object.entries(L.classes)){const all=[].concat(c.questions||[],(c.cases&&c.cases.items)||c.cases||[]);all.forEach(x=>{if(x&&x.stem)q.push('['+id+'] '+x.stem+' => '+((x.options||[])[x.answer]||{}).t);});}
for(const [id,e] of Object.entries(L.effects))(e.questions||[]).forEach(x=>q.push('[effect '+id+'] '+x.stem+' => '+x.options[x.answer].t));
fs.writeFileSync(R+'/existing-questions.txt',q.filter(x=>re.test(x)).join('\n'));
// lesson monitoring tracks that match
const mon={};for(const [id,c] of Object.entries(L.classes)){const m=c.monitoring;if(m){const t=JSON.stringify(m);if(re.test(t))mon[id]=m;}}
fs.writeFileSync(R+'/lesson-monitoring.json',JSON.stringify(mon,null,1));
console.log(topic,'sections',secs.length,'mention',mention.length,'questions',q.filter(x=>re.test(x)).length,'monitoring lessons',Object.keys(mon).join(','));
