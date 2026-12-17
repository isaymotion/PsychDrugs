/* Print every field of an entry: node show_entry_full.js <entry.js> */
var e=require(require('path').resolve(process.argv[2]));
function s(x){return typeof x==='string'?x:JSON.stringify(x)}
console.log('### '+e.name+' ['+e.cls+'/'+e.group+'] brands '+s(e.brands));
['summary','mechanism','ind','indications','boxed','forms','dose','lai','special','effects','profile','monitoring','interactions','pk','notes'].forEach(k=>console.log(k+': '+s(e[k])));
console.log('sources: '+e.sources.map(x=>x.label+' <'+x.url+'>').join(' | '));
