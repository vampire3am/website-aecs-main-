type Point=[number,number];
/** Reassemble the closed Natural Earth rings and unwrap the map seam before rasterising. */
export function atlasPolygons(lines:number[]):Point[][] {
 const rings:Point[][]=[];let ring:Point[]=[],last:number[]|undefined;
 for(let i=0;i<lines.length;i+=6){
  const a=lines.slice(i,i+3),b=lines.slice(i+3,i+6);
  if(last&&a.some((v,j)=>Math.abs(v-last![j])>.0002)){if(ring.length>3)rings.push(ring);ring=[];}
  const project=(p:number[]):Point=>{
   let u=((Math.atan2(p[2],-p[0])/(Math.PI*2))%1+1)%1;
   if(ring.length){const previous=ring[ring.length-1][0];while(u-previous>.5)u--;while(u-previous<-.5)u++;}
   return [u,.5-Math.asin(Math.max(-1,Math.min(1,p[1])))/Math.PI];
  };
  if(!ring.length)ring.push(project(a));ring.push(project(b));last=b;
 }
 if(ring.length>3)rings.push(ring);return rings;
}
