import SQLite from 'react-native-sqlite-storage';
SQLite.enablePromise(true);
export type Experiment={id:string;name:string;state:unknown};
let db:Promise<any>|undefined;
const open=()=>db??=SQLite.openDatabase({name:'molverse.db',location:'default'}).then(async(d:any)=>{await d.executeSql('CREATE TABLE IF NOT EXISTS exp(id TEXT PRIMARY KEY,name TEXT,state TEXT)');return d});
const run=async(q:string,a:unknown[]=[])=>(await (await open()).executeSql(q,a))[0];
export const saveExperiment=(e:Experiment)=>run('INSERT OR REPLACE INTO exp VALUES(?,?,?)',[e.id,e.name,JSON.stringify(e.state)]);
export const listExperiments=async():Promise<Experiment[]>=>{const r=await run('SELECT * FROM exp ORDER BY id DESC');return r.rows.raw().map((x:any)=>({...x,state:JSON.parse(x.state)}))};
export const deleteExperiment=(id:string)=>run('DELETE FROM exp WHERE id=?',[id]);
