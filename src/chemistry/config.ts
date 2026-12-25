/** Electron configuration by the Madelung filling rule, valid for Z<=40 (known exceptions in this range: Cr, Cu). */
const ORD:[number,string,number][]=[[1,'s',2],[2,'s',2],[2,'p',6],[3,'s',2],[3,'p',6],[4,'s',2],[3,'d',10],[4,'p',6],[5,'s',2],[4,'d',10]];
export function configOf(Z:number){let z=Z;const o:[number,string,number][]=[];for(const [n,l,c] of ORD){if(z<=0)break;const k=Math.min(c,z);o.push([n,l,k]);z-=k}
const set=(n:number,l:string,v:number)=>{const x=o.find(a=>a[0]===n&&a[1]===l);if(x)x[2]=v;else o.push([n,l,v])};
if(Z===24){set(4,'s',1);set(3,'d',5)}if(Z===29){set(4,'s',1);set(3,'d',10)}
o.sort((a,b)=>a[0]-b[0]||'spdf'.indexOf(a[1])-'spdf'.indexOf(b[1]));const shells:number[]=[];o.forEach(([n,,k])=>{shells[n-1]=(shells[n-1]||0)+k});
return{text:o.map(([n,l,k])=>`${n}${l}${k}`).join(' '),shells}}
