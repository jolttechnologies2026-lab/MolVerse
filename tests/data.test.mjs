import test from 'node:test';import assert from 'node:assert';import fs from 'node:fs';import {loadTs} from './helper.mjs';
const {parseFormula}=loadTs('src/chemistry/formula.ts'),M=JSON.parse(fs.readFileSync('data/molecules.json','utf8')),E=JSON.parse(fs.readFileSync('data/elements.json','utf8'));
test('library size',()=>{assert.ok(M.length>=60&&E.length===40)});
test('atoms agree with formula, mass agrees',()=>{const W=Object.fromEntries(E.map(e=>[e.symbol,e.standardAtomicWeight]));for(const m of M){const c={};m.atoms.forEach(a=>c[a.symbol]=(c[a.symbol]||0)+1);assert.deepStrictEqual(c,parseFormula(m.formula),m.name);const w=Object.entries(c).reduce((s,[k,n])=>s+W[k]*n,0);assert.ok(Math.abs(w-m.molecularWeight)<.01,m.name)}});
test('bond references valid, no duplicates, connected except ionic pairs',()=>{for(const m of M){const seen=new Set();for(const b of m.bonds){assert.ok(b.a!==b.b&&m.atoms[b.a]&&m.atoms[b.b]&&[1,2,3].includes(b.order),m.name);const k=Math.min(b.a,b.b)+','+Math.max(b.a,b.b);assert.ok(!seen.has(k),m.name);seen.add(k)}
assert.ok(m.atoms.length-1<=m.bonds.length||m.formula==='NH5O',m.name+' disconnected')}});
test('coordinates are finite and atoms do not overlap',()=>{for(const m of M)m.atoms.forEach((a,i)=>{assert.ok([a.x,a.y,a.z].every(Number.isFinite));m.atoms.slice(i+1).forEach(b=>assert.ok(Math.hypot(a.x-b.x,a.y-b.y,a.z-b.z)>.5,m.name+' overlap'))})});
