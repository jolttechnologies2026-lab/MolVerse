export function parseFormula(f:string):Record<string,number>{const st:Record<string,number>[]=[{}];const re=/([A-Z][a-z]?)(\d*)|(\()|(\))(\d*)/y;let i=0;
while(i<f.length){re.lastIndex=i;const m=re.exec(f);if(!m)throw new Error(`Invalid formula "${f}" at position ${i+1}`);i=re.lastIndex;const top=st[st.length-1];
if(m[1])top[m[1]]=(top[m[1]]||0)+Number(m[2]||1);else if(m[3])st.push({});else{if(st.length<2)throw new Error('Unmatched )');const g=st.pop()!,p=st[st.length-1];for(const k in g)p[k]=(p[k]||0)+g[k]*Number(m[5]||1)}}
if(st.length!==1||!f)throw new Error('Incomplete formula');return st[0]}
export function molecularWeight(f:string,w:Record<string,number>){let t=0;for(const [el,c] of Object.entries(parseFormula(f))){if(!(el in w))throw new Error('Unknown element '+el);t+=w[el]*c}return Math.round(t*1000)/1000}
