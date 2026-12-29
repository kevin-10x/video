import test from 'node:test';
import assert from 'node:assert/strict';
import worker from '../src/preview.mjs';
test('consumer rejects all HTTP requests and has no queue entrypoint',async()=>{assert.equal((await worker.fetch(new Request('https://review.invalid'))).status,503);assert.equal(worker.queue,undefined);});
