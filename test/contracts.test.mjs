import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { components } from '../scripts/catalog.mjs';
const read=path=>readFileSync(new URL('../'+path,import.meta.url),'utf8');
test('exact original root, immutable across Studio additions',()=>{
  assert.equal(createHash('sha256').update(read('index.html')).digest('hex'),'1cb332d0607c10224462fa2033af7580697f4cf5b39f3c1eb478c3fedc375037');
  assert.equal(existsSync(new URL('../src/',import.meta.url)),false);
});
for(const s of components)test(s+' has an independent package, demo, manifest and MIT notice',()=>{
  const p=JSON.parse(read(s+'/package.json'));
  assert.equal(p.name,'@brajesh31-dev/swatch-wave-ui-'+s);
  assert.equal(p.exports,'./'+s+'.js');
  assert.equal(p.license,'MIT');
  assert.equal(p.dependencies,undefined);
  assert.match(read(s+'/LICENSE'),/Brajesh Kumar/);
  assert.match(read(s+'/index.html'),new RegExp(s==='wave-rail'?'<swatch-wave-rail>':'<swatch-wave-'+s+'>'));
  assert.equal((read(s+'/'+s+'.js').match(/\bcustomElements\.define\(/g)||[]).length,1);
  assert.match(read('swatch-wave-ui.js'),new RegExp('/'+s+'/'+s+'\\.js'));
});
test('all tool tags occur once in manifest',()=>{
  const tags=JSON.parse(read('custom-elements.json')).modules.flatMap(m=>m.declarations.map(d=>d.tagName));
  assert.deepEqual(tags,components.map(s=>s==='wave-rail'?'swatch-wave-rail':'swatch-wave-'+s));
});
