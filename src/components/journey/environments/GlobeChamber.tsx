import { useEffect, useMemo, useRef } from 'react';
import { useFrame, type ThreeEvent } from '@react-three/fiber';
import * as THREE from 'three';
import geometry from '@/data/globe-geometry.json';
import { destinations, type DestinationId } from '@/lib/destinations';
import { Stone } from '../World';

const spherical = (lat:number,lng:number,r=5.08):[number,number,number] => {
  const phi=lat*Math.PI/180,theta=lng*Math.PI/180;
  return [r*Math.cos(phi)*Math.sin(theta),r*Math.sin(phi),r*Math.cos(phi)*Math.cos(theta)];
};
export default function GlobeChamber({ selected, onCountry, turn }: { selected: DestinationId; onCountry: (id: DestinationId)=>void; turn: number }) {
  const globe = useRef<THREE.Group>(null);
  const drag = useRef<{x:number;y:number}|null>(null);
  const interacted = useRef(false);
  const aim = useRef(0);
  const land = useMemo(()=>new THREE.BufferGeometry().setAttribute('position',new THREE.Float32BufferAttribute(geometry.dots.map(n=>n*5.025),3)),[]);
  const borders = useMemo(()=>new THREE.BufferGeometry().setAttribute('position',new THREE.Float32BufferAttribute(geometry.lines.map(n=>n*5.035),3)),[]);
  useEffect(()=>()=>{land.dispose();borders.dispose();document.body.style.cursor='';},[land,borders]);
  useEffect(()=>{ const d=destinations.find(d=>d.id===selected)!; aim.current=-d.lng*Math.PI/180+.55; interacted.current=true; },[selected]);
  useEffect(()=>{aim.current+=turn===0?0:Math.PI/5;},[turn]);
  useFrame((_,delta)=>{if(globe.current&&!drag.current){globe.current.rotation.y=THREE.MathUtils.damp(globe.current.rotation.y,aim.current,3,delta);if(!interacted.current)aim.current+=delta*.045;}});
  const move=(e:ThreeEvent<PointerEvent>)=>{if(!drag.current||!globe.current)return;aim.current+=(e.clientX-drag.current.x)*.008;globe.current.rotation.x=THREE.MathUtils.clamp(globe.current.rotation.x+(e.clientY-drag.current.y)*.004,-.5,.5);drag.current={x:e.clientX,y:e.clientY};};
  return <group position={[0,0,-72]}>
    <Stone position={[0,.1,0]} scale={[34,.4,34]} color="#163750"/>
    <mesh position={[3,.5,0]}><cylinderGeometry args={[7.5,7.5,.35,80]}/><meshStandardMaterial color="#adc3d0" roughness={.2} metalness={.65}/></mesh>
    {[9,12].map(r=><mesh key={r} position={[3,8,0]} rotation={[Math.PI/2,0,0]}><torusGeometry args={[r,.07,8,100]}/><meshStandardMaterial color="#72899b" metalness={.9} roughness={.2}/></mesh>)}
    {[-1,1].map(side=><Stone key={side} position={[side*16,9,0]} scale={[1,18,26]} color="#49697e"/>)}
    <group ref={globe} position={[3,8,0]} rotation={[-.15,.5,0]} onPointerDown={e=>{e.stopPropagation();interacted.current=true;drag.current={x:e.clientX,y:e.clientY};(e.target as Element).setPointerCapture(e.pointerId);}} onPointerMove={move} onPointerUp={e=>{drag.current=null;(e.target as Element).releasePointerCapture(e.pointerId);}} onPointerCancel={()=>{drag.current=null;}}>
      <mesh><sphereGeometry args={[5,64,48]}/><meshStandardMaterial color="#0a294a" roughness={.55} metalness={.45}/></mesh>
      <mesh><sphereGeometry args={[5.015,32,24]}/><meshBasicMaterial color="#7491a8" wireframe transparent opacity={.08}/></mesh>
      <points geometry={land}><pointsMaterial color="#d5e3ec" size={.055} sizeAttenuation/></points>
      <lineSegments geometry={borders}><lineBasicMaterial color="#8cabc1" transparent opacity={.45}/></lineSegments>
      {destinations.map(d=><group key={d.id} position={spherical(d.lat,d.lng)} onClick={e=>{e.stopPropagation();onCountry(d.id);}} onPointerOver={()=>{document.body.style.cursor='pointer';}} onPointerOut={()=>{document.body.style.cursor='';}}><mesh><sphereGeometry args={[d.id===selected?.14:.1,12,12]}/><meshBasicMaterial color={d.id===selected?'#ff9e22':'#d3e6ff'}/></mesh><mesh><sphereGeometry args={[.3,8,8]}/><meshBasicMaterial transparent opacity={0}/></mesh></group>)}
    </group>
    <pointLight position={[4,10,5]} color="#e0ecff" intensity={120} distance={30}/>
  </group>;
}
