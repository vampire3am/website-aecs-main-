import {useEffect,useMemo,useRef} from 'react';
import {useFrame,useThree} from '@react-three/fiber';
import * as THREE from 'three';
import {atlasPolygons} from '@/lib/atlas-polygons';
import data from '@/data/globe-geometry.json';
import {destinations,type DestinationId} from '@/lib/destinations';
import {isSceneObjectVisible} from '@/lib/scene-events';

/** Procedural cartographic material, derived from the existing Natural Earth geometry. */
export function useAtlasTexture() {
 const texture=useMemo(()=>{
  const w=1024,h=512,canvas=document.createElement('canvas');canvas.width=w;canvas.height=h;
  const ctx=canvas.getContext('2d')!;ctx.fillStyle='#153749';ctx.fillRect(0,0,w,h);
  const land=ctx.createLinearGradient(0,0,0,h);land.addColorStop(0,'#dce1d0');land.addColorStop(.18,'#8fa48f');land.addColorStop(.4,'#b4b18c');land.addColorStop(.6,'#7c9980');land.addColorStop(.85,'#8b9c83');land.addColorStop(1,'#dce1d0');ctx.fillStyle=land;
  ctx.beginPath();for(const ring of atlasPolygons(data.lines)){for(const shift of [-1,0,1]){ring.forEach(([u,v],i)=>{if(i===0)ctx.moveTo((u+shift)*w,v*h);else ctx.lineTo((u+shift)*w,v*h);});ctx.closePath();}}ctx.fill('evenodd');
  const map=new THREE.CanvasTexture(canvas);map.colorSpace=THREE.SRGBColorSpace;map.anisotropy=4;map.wrapS=THREE.RepeatWrapping;return map;
 },[]);
 useEffect(()=>()=>texture.dispose(),[texture]);return texture;
}

export function DestinationArc({selected}:{selected:DestinationId}) {
 const dot=useRef<THREE.Mesh>(null),elapsed=useRef(0),{invalidate}=useThree();
 const points=useMemo(()=>{
  const d=destinations.find(d=>d.id===selected)!;
  const unit=(lat:number,lng:number)=>new THREE.Vector3(Math.cos(lat)*Math.sin(lng),Math.sin(lat),Math.cos(lat)*Math.cos(lng));
  const start=unit(27.7*Math.PI/180,85.3*Math.PI/180),end=unit(d.lat*Math.PI/180,d.lng*Math.PI/180),angle=Math.acos(THREE.MathUtils.clamp(start.dot(end),-1,1));
  return Array.from({length:65},(_,i)=>{const t=i/64;return start.clone().multiplyScalar(Math.sin((1-t)*angle)/Math.sin(angle)).addScaledVector(end,Math.sin(t*angle)/Math.sin(angle)).normalize().multiplyScalar(4.92+Math.sin(t*Math.PI)*1.25);});
 },[selected]);
 const line=useMemo(()=>new THREE.Line(new THREE.BufferGeometry().setFromPoints(points),new THREE.LineBasicMaterial({color:'#efbc73',transparent:true,opacity:.75})),[points]);
 useEffect(()=>{elapsed.current=0;invalidate();return()=>{line.geometry.dispose();line.material.dispose();};},[line,invalidate]);
 useFrame((_,dt)=>{if(!dot.current||!isSceneObjectVisible(dot.current)||elapsed.current>=1)return;elapsed.current=Math.min(1,elapsed.current+Math.min(dt,.05)/1.6);const p=elapsed.current*64,i=Math.min(63,Math.floor(p));dot.current.position.lerpVectors(points[i],points[i+1],p-i);invalidate();});
 return <group><primitive object={line}/><mesh ref={dot}><sphereGeometry args={[.065,10,8]}/><meshBasicMaterial color="#ffe0a4"/></mesh></group>;
}
