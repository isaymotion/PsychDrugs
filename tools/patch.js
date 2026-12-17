/* node patch.js <entry.js> '<js that mutates e>'  — rewrites the file as module.exports = <json> */
var fs=require('fs'),path=require('path'),f=path.resolve(process.argv[2]);
var e=require(f); (new Function('e',process.argv[3]))(e);
fs.writeFileSync(f,'module.exports = '+JSON.stringify(e,null,1)+';\n');
