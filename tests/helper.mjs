import fs from 'node:fs';import ts from 'typescript';
export const loadTs=f=>{const m={};new Function('exports',ts.transpileModule(fs.readFileSync(f,'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2020}}).outputText)(m);return m};
