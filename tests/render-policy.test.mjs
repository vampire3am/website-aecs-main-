import {test} from 'node:test';
import assert from 'node:assert/strict';
import {initialPixelRatio,adjustedPixelRatio,percentile} from '../src/lib/render-policy.ts';
test('quality budgets retain desktop detail and respect physical pixel density',()=>{
 assert.equal(initialPixelRatio(1440,2,'high'),1.5);
 assert.equal(initialPixelRatio(1440,1,'high'),1);
 assert.equal(initialPixelRatio(390,3,'auto'),1);
 assert.equal(initialPixelRatio(1440,2,'auto',4),.85);
});
test('only sustained slow motion lowers adaptive quality',()=>{
 assert.equal(adjustedPixelRatio(1.25,Array(90).fill(16.7),'auto'),1.25);
 assert.equal(adjustedPixelRatio(1.25,Array(90).fill(34),'auto'),1.1);
 assert.equal(adjustedPixelRatio(1.25,Array(90).fill(2000),'auto'),1.25);
 assert.equal(adjustedPixelRatio(1.5,Array(90).fill(34),'high'),1.5);
 assert.equal(adjustedPixelRatio(.7,Array(90).fill(34),'auto'),.7);
});
test('diagnostics percentiles handle empty windows and preserve source order',()=>{
 const samples=[30,10,20];assert.equal(percentile(samples,.95),20);assert.equal(percentile([], .95),0);assert.deepEqual(samples,[30,10,20]);
});
