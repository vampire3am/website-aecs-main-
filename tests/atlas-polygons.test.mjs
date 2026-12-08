import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {atlasPolygons} from '../src/lib/atlas-polygons.ts';
import {chapterAtCameraZ} from '../src/lib/camera-path.ts';
const data=JSON.parse(readFileSync(new URL('../src/data/globe-geometry.json',import.meta.url),'utf8'));
test('all 287 source country rings survive projection without seam-spanning edges',()=>{
 const rings=atlasPolygons(data.lines);assert.equal(rings.length,287);
 for(const ring of rings){assert.ok(ring.length>3);for(let i=0;i<ring.length;i++){assert.ok(ring[i][1]>=0&&ring[i][1]<=1);if(i)assert.ok(Math.abs(ring[i][0]-ring[i-1][0])<=.5);}}
});
test('chapter labels follow the camera through actual architectural entrances',()=>{
 assert.equal(chapterAtCameraZ(40),0);assert.equal(chapterAtCameraZ(-11.9),0);assert.equal(chapterAtCameraZ(-12),1);assert.equal(chapterAtCameraZ(-53.9),1);assert.equal(chapterAtCameraZ(-61),2);assert.equal(chapterAtCameraZ(-223),6);
});
