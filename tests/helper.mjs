import fs from 'node:fs';import path from 'node:path';import ts from 'typescript';
export const loadTs=f=>{const m={};new Function('exports','require',ts.transpileModule(fs.readFileSync(f,'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2020}}).outputText)(m,p=>loadTs(path.join(path.dirname(f),p+'.ts')));return m};
