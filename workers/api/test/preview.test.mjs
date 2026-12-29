import test from 'node:test';
import assert from 'node:assert/strict';
import worker from '../src/preview.mjs';
const get = (path, options) => worker.fetch(new Request('https://review.invalid'+path,options));
test('health is local and reports disabled integration', async()=>{const r=await get('/api/health');assert.equal(r.status,200);assert.equal((await r.json()).integrations,'disabled');});
test('readiness fails closed',async()=>assert.equal((await get('/api/health/ready')).status,503));
test('credentials, uploads and processing cannot activate integrations', async()=>{for(const path of ['/api/auth/register','/api/projects/start','/api/jobs/retry','/api/assets/upload-url'])assert.equal((await get(path,{method:'POST',body:'{}'})).status,503);});
test('origin exact match only',async()=>{const ok=await get('/api/health',{headers:{Origin:'https://afrotoon-frontend.pages.dev'}});assert.equal(ok.headers.get('access-control-allow-origin'),'https://afrotoon-frontend.pages.dev');for(const bad of ['https://evil.invalid','https://afrotoon-frontend.pages.dev.evil.invalid','null']){const r=await get('/api/health',{headers:{Origin:bad}});assert.equal(r.status,403);assert.equal(r.headers.get('access-control-allow-origin'),null);}});
