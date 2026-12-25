import {parseFormula} from './formula';
/** true/false = atoms balanced or not; null = equation could not be parsed (not verified). */
export function checkBalanced(eq:string):boolean|null{try{const [l,r]=eq.replace('→','->').split('->');const side=(s:string)=>{const t:Record<string,number>={};for(const p of s.split('+')){const m=/^\s*(\d+)?\s*(.+?)\s*$/.exec(p)!;for(const [e,n] of Object.entries(parseFormula(m[2])))t[e]=(t[e]||0)+n*Number(m[1]||1)}return t};const a=side(l),b=side(r);return [...new Set([...Object.keys(a),...Object.keys(b)])].every(k=>a[k]===b[k])}catch{return null}}
