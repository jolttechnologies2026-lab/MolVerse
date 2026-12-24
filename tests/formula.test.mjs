import test from 'node:test';import assert from 'node:assert';import {loadTs} from './helper.mjs';
const m=loadTs('src/chemistry/formula.ts');
test('grouped formulas',()=>{assert.deepStrictEqual(m.parseFormula('Al2(SO4)3'),{Al:2,S:3,O:12});assert.deepStrictEqual(m.parseFormula('Ca(OH)2'),{Ca:1,O:2,H:2})});
test('invalid input throws',()=>{for(const f of ['','h2o','H2)','(OH'])assert.throws(()=>m.parseFormula(f))});
