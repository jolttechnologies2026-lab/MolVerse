export type A={symbol:string};export type B={a:number;b:number;order:number};
const OK:Record<string,number[]>={H:[1],C:[4],N:[3,5],O:[2],F:[1],Cl:[1],Br:[1],S:[2,4,6],P:[3,5],B:[3]};
export function hill(c:Record<string,number>){const k=Object.keys(c).sort(),o=c.C?['C',...(c.H?['H']:[]),...k.filter(x=>x!=='C'&&x!=='H')]:k;return o.map(x=>x+(c[x]>1?c[x]:'')).join('')}
export function analyse(at:A[],bd:B[],W:Record<string,number>){const c:Record<string,number>={},s=at.map(()=>0),issues:string[]=[];at.forEach(a=>c[a.symbol]=(c[a.symbol]||0)+1);bd.forEach(b=>{s[b.a]+=b.order;s[b.b]+=b.order});
at.forEach((a,i)=>{const al=OK[a.symbol];if(al&&!al.includes(s[i]))issues.push(`${a.symbol}${i+1} has ${s[i]} bond(s); expected ${al.join(' or ')} (formal charges are not modelled)`)});
return{formula:hill(c),mass:Math.round(at.reduce((t,a)=>t+(W[a.symbol]??0),0)*1000)/1000,issues,metal:at.some(a=>!OK[a.symbol])}}
const h=(s:string)=>{let x=5381;for(let i=0;i<s.length;i++)x=((x*33)^s.charCodeAt(i))>>>0;return x.toString(36)};
/** Weisfeiler-Lehman style graph fingerprint (4 rounds): same connectivity+bond orders => same fingerprint. Not a proof of isomorphism; ignores stereochemistry. */
export function fingerprint(at:A[],bd:B[]){let l=at.map(a=>a.symbol);const nb=at.map(()=>[] as [number,number][]);bd.forEach(b=>{nb[b.a].push([b.b,b.order]);nb[b.b].push([b.a,b.order])});
for(let r=0;r<4;r++){const p=l;l=p.map((x,i)=>h(x+'|'+nb[i].map(([j,o])=>o+p[j]).sort().join(',')))}return l.slice().sort().join('.')}
export const identify=(at:A[],bd:B[],lib:{name:string;atoms:A[];bonds:B[]}[])=>{const f=fingerprint(at,bd);return [...new Set(lib.filter(m=>m.atoms.length===at.length&&fingerprint(m.atoms,m.bonds)===f).map(m=>m.name))]};
