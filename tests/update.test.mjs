import test from 'node:test';import assert from 'node:assert';import {loadTs} from './helper.mjs';
const u=loadTs('src/update/version.ts');
test('version comparison',()=>{assert.ok(u.compareVersions('v1.10.0','1.9.9')>0);assert.ok(u.compareVersions('1.0.0','1.0.1')<0);assert.strictEqual(u.compareVersions('2.0.0','v2.0.0'),0);assert.throws(()=>u.compareVersions('1.0','1.0.0'))});
test('update check: newer, current, offline, http error',async()=>{const ok=b=>async()=>({ok:true,json:async()=>b});
const n=await u.checkForUpdate('o/r','1.0.0',ok({tag_name:'v1.1.0',body:'notes',assets:[{name:'a.apk',browser_download_url:'https://x/a.apk'},{name:'a.apk.sha256',browser_download_url:'https://x/s'}]}));assert.strictEqual(n.version,'1.1.0');assert.strictEqual(n.apkUrl,'https://x/a.apk');
assert.strictEqual(await u.checkForUpdate('o/r','1.1.0',ok({tag_name:'v1.1.0'})),null);
await assert.rejects(u.checkForUpdate('o/r','1.0.0',async()=>{throw new Error('net')}),/Offline/);await assert.rejects(u.checkForUpdate('o/r','1.0.0',async()=>({ok:false,status:404})),/404/)});
