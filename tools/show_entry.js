/* Print an entry compactly for review: node show_entry.js <entry.js> (show_entry_full.js prints every field) */
var e=require(require('path').resolve(process.argv[2]));function s(x){return typeof x==='string'?x:JSON.stringify(x)}
console.log('### '+e.name+' brands '+s(e.brands)+'\nsum: '+e.summary+'\nmech: '+e.mechanism+'\nind: '+s(e.ind)+' '+s(e.indications)+'\nboxed: '+s(e.boxed)+'\ndose: '+s(e.dose)+'\nprofile: '+s(e.profile)+'\npk: '+s(e.pk.half)+'\nnotes: '+s(e.notes)+'\nsrc: '+e.sources.map(x=>x.label).join(' | '));
