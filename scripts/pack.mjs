import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { components } from './catalog.mjs';
const root=new URL('../',import.meta.url),out=new URL('artifacts/',root),p=fileURLToPath(out);
await rm(out,{recursive:true,force:true});await mkdir(out,{recursive:true});
const checks=[];
for(const name of ['',...components]){
  const cwd=new URL(name?name+'/':'./',root);
  const [result]=JSON.parse(execFileSync('npm',['pack','--ignore-scripts','--offline','--json','--pack-destination',p],{cwd,encoding:'utf8'}));
  const expected=name?['LICENSE','README.md','package.json',name+'.js']:['LICENSE','NOTICE','README.md','custom-elements.json','package.json','swatch-wave-ui.js',...components.flatMap(s=>[s+'/LICENSE',s+'/'+s+'.js',s+'/README.md'])];
  const actual=result.files.map(f=>f.path).sort();
  if(JSON.stringify(actual)!==JSON.stringify(expected.sort()))throw Error('Unexpected package contents: '+result.filename);
  const data=await readFile(new URL(result.filename,out));
  checks.push(createHash('sha256').update(data).digest('hex')+'  '+result.filename);
}
await writeFile(new URL('SHA256SUMS',out),checks.join('\n')+'\n');
console.log(checks.length+' deterministic packages written to artifacts/.');
