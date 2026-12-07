// Natural Earth country geometry is public domain. No remote textures at runtime.
import { readFileSync, writeFileSync } from 'node:fs';
const source = JSON.parse(readFileSync(process.argv[2], 'utf8'));
const polygons = source.features.flatMap(f => f.geometry.type === 'Polygon' ? [f.geometry.coordinates] : f.geometry.coordinates);
const inside = (x,y,ring) => {
  let hit = false;
  for(let i=0,j=ring.length-1;i<ring.length;j=i++) {
    const [xi,yi]=ring[i], [xj,yj]=ring[j];
    if(((yi>y)!==(yj>y)) && x<(xj-xi)*(y-yi)/(yj-yi)+xi) hit=!hit;
  }
  return hit;
};
const spherical = (lng,lat) => {
  const p=lat*Math.PI/180,t=lng*Math.PI/180;
  return [Math.cos(p)*Math.sin(t),Math.sin(p),Math.cos(p)*Math.cos(t)].map(n=>+n.toFixed(4));
};
const dots=[];
for(let lat=-58;lat<84;lat+=1.8) {
  const step=1.8/Math.max(.2,Math.cos(lat*Math.PI/180));
  for(let lng=-180;lng<180;lng+=step) if(polygons.some(p=>inside(lng,lat,p[0])&&!p.slice(1).some(h=>inside(lng,lat,h)))) dots.push(...spherical(lng,lat));
}
const lines=[];
for(const poly of polygons) for(const ring of poly) for(let i=1;i<ring.length;i++) {
  const a=ring[i-1],b=ring[i];
  if(Math.abs(a[0]-b[0])>180)continue;
  lines.push(...spherical(...a),...spherical(...b));
}
writeFileSync('src/data/globe-geometry.json',JSON.stringify({dots,lines}));
console.log(`Prepared ${dots.length/3} land dots and ${lines.length/6} border segments.`);
