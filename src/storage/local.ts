import {run} from './experiments';
export type Settings={anim:boolean;mode:string;haptics:boolean;hints:boolean};export const DEF:Settings={anim:true,mode:'ball',haptics:true,hints:true};
export type Profile={full:string;display:string;level:string;inst:string;pref:string};
const init=()=>run('CREATE TABLE IF NOT EXISTS kv(k TEXT PRIMARY KEY,v TEXT)');/* migration v2: adds kv; the exp table is untouched */
export async function getKV<T>(k:string,d:T):Promise<T>{await init();const r=await run('SELECT v FROM kv WHERE k=?',[k]);return r.rows.length?JSON.parse(r.rows.item(0).v):d}
export const setKV=async(k:string,v:unknown)=>{await init();await run('INSERT OR REPLACE INTO kv VALUES(?,?)',[k,JSON.stringify(v)])};
export const delKV=async(k:string)=>{await init();await run('DELETE FROM kv WHERE k=?',[k])};
export const getSettings=()=>getKV<Settings>('settings',DEF).then(s=>({...DEF,...s}));export const getProfile=()=>getKV<Profile|null>('profile',null);
