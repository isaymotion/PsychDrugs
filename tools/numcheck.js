/* Review aid: list numbers in a drafted entry that do not appear in its fact sheet.
   Usage: node numcheck.js <entry.js> <facts.md>   (prints suspicious numbers with context) */
var fs=require('fs'),path=require('path');
var e=require(path.resolve(process.argv[2])), f=fs.readFileSync(process.argv[3],'utf8').replace(/,(\d{3})/g,'$1');
var skip=new Set(['2026','12']);
function walk(o,k,out){ if(typeof o==='string') out.push([k,o]); else if(o&&typeof o==='object') for(var x in o) if(x!=='sources'&&x!=='id') walk(o[x],k+'.'+x,out); return out;}
var miss=[];
walk(e,'',[]).forEach(function(p){ var t=p[1].replace(/,(\d{3})/g,'$1'); var m=t.match(/\d+(\.\d+)?/g)||[];
  m.forEach(function(n){ if(skip.has(n)) return; var re=new RegExp('(^|[^\\d.])'+n.replace('.','\\.')+'(?![\\d])'); if(!re.test(f)){ var i=t.indexOf(n); miss.push(p[0]+': '+n+'  …'+t.slice(Math.max(0,i-50),i+30)+'…'); }});});
console.log(miss.length? miss.join('\n') : 'all numbers found in fact sheet');
