import {mkdir,cp,rm} from 'node:fs/promises';
const output=new URL('./dist/',import.meta.url);
await rm(output,{recursive:true,force:true});
await mkdir(output,{recursive:true});
for(const f of ['index.html','assets','data.js','rooms.js','fallback.js','three.min.js','three-license.txt','architecture.js','signature.js','v3.css','signature.css','.nojekyll']){
 await cp(new URL('./'+f,import.meta.url),new URL('./dist/'+f,import.meta.url),{recursive:true});
}
console.log('Creative Elevator built to dist/');
