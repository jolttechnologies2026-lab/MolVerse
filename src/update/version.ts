export type UpdateInfo={version:string;notes:string;apkUrl?:string;sha256Url?:string};
/** Compares "v1.2.3"-style versions. Returns >0 if a is newer. Throws on malformed input. */
export function compareVersions(a:string,b:string):number{const p=(v:string)=>{const m=/^v?(\d+)\.(\d+)\.(\d+)$/.exec(v.trim());if(!m)throw new Error(`Invalid version "${v}"`);return m.slice(1).map(Number)};const x=p(a),y=p(b);for(let i=0;i<3;i++)if(x[i]!==y[i])return x[i]-y[i];return 0}
/** Checks the latest STABLE GitHub release (drafts/prereleases excluded by the /latest endpoint). Returns null if up to date. */
export async function checkForUpdate(repo:string,installed:string,f:typeof fetch=fetch):Promise<UpdateInfo|null>{
let r:Response;try{r=await f(`https://api.github.com/repos/${repo}/releases/latest`,{headers:{Accept:'application/vnd.github+json'}})}catch{throw new Error('Offline or unreachable: update check skipped')}
if(!r.ok)throw new Error(`Update check failed (HTTP ${r.status})`);const j=await r.json();if(compareVersions(j.tag_name,installed)<=0)return null;
const as:{name:string;browser_download_url:string}[]=j.assets??[];return{version:String(j.tag_name).replace(/^v/,''),notes:j.body??'',apkUrl:as.find(a=>a.name.endsWith('.apk'))?.browser_download_url,sha256Url:as.find(a=>a.name.endsWith('.sha256'))?.browser_download_url}}
