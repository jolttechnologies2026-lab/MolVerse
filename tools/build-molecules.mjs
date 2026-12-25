// Rebuilds data/molecules.json: connectivity from SMILES (kekule, ionic species as formula units), coordinates by relaxation (APPROXIMATE).
import fs from 'node:fs';import {loadTs} from '../tests/helper.mjs';
const {parseFormula}=loadTs('src/chemistry/formula.ts');
const old=JSON.parse(fs.readFileSync('data/molecules.json','utf8')),els=JSON.parse(fs.readFileSync('data/elements.json','utf8'));
const W=Object.fromEntries(els.map(e=>[e.symbol,e.standardAtomicWeight]));
const SMI=['[H][H]','O=O','N#N','O','O=C=O','[C]#[O]','N','C','[O]=[O]-[O]','CC','C=C','C#C','C1=CC=CC=C1','CC1=CC=CC=C1','CO','CCO','CC(=O)C','CC(=O)O','C=O','OCC1OC(O)C(O)C(O)C1O','NC(N)=O','Cl','OS(=O)(=O)O','ON(=O)=O','OP(=O)(O)O','[Na]O','[K]O','[NH4].[OH]','[Na]Cl','[Ca]1OC(=O)O1','[Na]OC(=O)O[Na]','[Na]OC(=O)O','[Ca]=O','[Mg]=O','O=[Fe]O[Fe]=O','[Cu]1OS(=O)(=O)O1','[K]O[Mn](=O)(=O)=O','[K]ON(=O)=O','NC1=NC=NC2=C1N=CN2C3OC(COP(=O)(O)OP(=O)(O)OP(=O)(O)O)C(O)C3O','NCC(=O)O','NC(C)C(=O)O','NC(CCC(=O)O)C(=O)O','NCC(=O)NCC(=O)O','OCC1OC(CO)(OC2OC(CO)C(O)C(O)C2O)C(O)C1O','OCC1(O)OC(CO)C(O)C1O','C1CCCCC1','C1=CCCCC1','OC1=CC=CC=C1','NC1=CC=CC=C1','ClC(Cl)Cl','CCOCC','O=CC1=CC=CC=C1','CC(=O)OCC','CC(=O)OC1=CC=CC=C1C(=O)O','CN1C=NC2=C1C(=O)N(C)C(=O)N2C','OCC1OC(O)C(O)C(O)C1O','NCC(=O)O','CC(O)C(=O)O','OC(=O)C(=O)O','N','CC(=O)O','OC1=CC=CC=C1'];
const VAL={B:[3],C:[4],N:[3,5],O:[2],P:[3,5],S:[2,4,6],F:[1],Cl:[1],Br:[1],I:[1],H:[1]},CR={H:.31,C:.76,N:.71,O:.66,P:1.07,S:1.05,Cl:1.02,Na:1.66,K:2.03,Ca:1.76,Mg:1.41,Fe:1.32,Cu:1.32,Mn:1.39};
function parse(s){const at=[],bd=[];let prev=-1,o=1,st=[],ring={},i=0;const add=(symbol,h)=>{at.push({symbol,h});const k=at.length-1;if(prev>=0)bd.push({a:prev,b:k,order:o});prev=k;o=1};
while(i<s.length){const c=s[i];if(c==='('){st.push(prev);i++}else if(c===')'){prev=st.pop();i++}else if(c==='.'){prev=-1;i++}else if(c==='='){o=2;i++}else if(c==='#'){o=3;i++}else if(c==='-')i++;
else if(/\d/.test(c)){if(ring[c]!==undefined){bd.push({a:ring[c],b:prev,order:1});delete ring[c]}else ring[c]=prev;i++}
else if(c==='['){const m=/^\[([A-Z][a-z]?)(?:H(\d?))?[^\]]*\]/.exec(s.slice(i));add(m[1],m[2]===undefined?0:m[2]===''?1:+m[2]);i+=m[0].length}
else{const m=/^(Cl|Br|[BCNOPSFIH])/.exec(s.slice(i));if(!m)throw new Error('SMILES '+s+' @'+i);add(m[1],null);i+=m[1].length}}
const sum=at.map(()=>0);bd.forEach(b=>{sum[b.a]+=b.order;sum[b.b]+=b.order});
at.forEach((a,k)=>{if(a.h===null){const v=(VAL[a.symbol]||[0]).find(v=>v>=sum[k]);a.h=v===undefined?0:v-sum[k]}});
const n=at.length;for(let k=0;k<n;k++)for(let j=0;j<at[k].h;j++){at.push({symbol:'H',h:0});bd.push({a:k,b:at.length-1,order:1})}return{atoms:at.map(a=>({symbol:a.symbol})),bonds:bd}}
function layout(at,bd){let seed=7;const r=()=>((seed=seed*16807%2147483647)/2147483647-.5)*3,P=at.map(()=>[r(),r(),r()]),B=new Set(bd.map(b=>b.a+','+b.b)),n=at.length;
for(let it=0;it<4000;it++){const F=P.map(()=>[0,0,0]);for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){const d=[0,1,2].map(k=>P[j][k]-P[i][k]),l=Math.hypot(...d)||1e-3,bonded=B.has(i+','+j)||B.has(j+','+i);const f=bonded?(l-(CR[at[i].symbol]+CR[at[j].symbol]))*3:-.15/(l*l);for(let k=0;k<3;k++){F[i][k]+=f*d[k]/l;F[j][k]-=f*d[k]/l}}
P.forEach((p,i)=>{for(let k=0;k<3;k++)p[k]+=Math.max(-.1,Math.min(.1,F[i][k]*.05))})}
const c=[0,1,2].map(k=>P.reduce((s,p)=>s+p[k],0)/n);return P.map(p=>({x:+(p[0]-c[0]).toFixed(3),y:+(p[1]-c[1]).toFixed(3),z:+(p[2]-c[2]).toFixed(3)}))}
const out=[],log=[];old.forEach((m,i)=>{const {atoms,bonds}=parse(SMI[i]);const P=layout(atoms,bonds),comp={};atoms.forEach(a=>comp[a.symbol]=(comp[a.symbol]||0)+1);
const want=parseFormula(m.formula),same=JSON.stringify(Object.entries(comp).sort())===JSON.stringify(Object.entries(want).sort());if(!same)log.push('MISMATCH '+i+' '+m.name);
let mass=0;for(const [e,c] of Object.entries(want))mass+=W[e]*c;mass=Math.round(mass*1000)/1000;
const name=i===42?'Glycylglycine':i===55?'Galactose':m.name,desc=i===55?'Galactose (ring connectivity only; stereochemistry not encoded).':m.description;
out.push({...m,name,description:desc,molecularWeight:mass,atoms:atoms.map((a,k)=>({symbol:a.symbol,...P[k]})),bonds,smiles:SMI[i],ionic:m.formula==='NH5O'||atoms.some(a=>['Na','K','Ca','Mg','Fe','Cu','Mn'].includes(a.symbol)),coordinatesApproximate:true,geometryVerified:false})});
fs.writeFileSync('data/molecules.json',JSON.stringify(out,null,1));console.log(out.length,'molecules; problems:',log.join('; ')||'none')
