import { useMemo } from 'react';

import * as THREE from 'three';
import BlockInstances from '../architecture/BlockInstances';
import { Arcade,Fluting } from '../architecture/Atelier';
import BrandSign from '../architecture/BrandSign';
import { Slab,LightStrip,Label3D,Planter } from '../architecture/InteriorKit';
const fins=Array.from({length:68},(_,i)=>{const side=i<34?-1:1,t=-Math.PI/2+(i%34)/33*Math.PI;return {position:[side*12.2+Math.sin(t)*7.5,7,-3.4+Math.cos(t)*8.2] as [number,number,number],scale:[.09,13.2,.45] as [number,number,number],rotation:[0,t,0] as [number,number,number]};});
const pavers=Array.from({length:12},(_,i)=>({position:[0,-.015,5+i*1.8] as [number,number,number],scale:[8,.12,1.72] as [number,number,number]}));
export default function Headquarters(){
 const arch=useMemo(()=>{
  const s=new THREE.Shape();s.moveTo(-7,0);s.lineTo(-7,14);s.quadraticCurveTo(-7,18,-3,18);s.lineTo(3,18);s.quadraticCurveTo(7,18,7,14);s.lineTo(7,0);s.lineTo(5.7,0);s.lineTo(5.7,13.7);s.quadraticCurveTo(5.7,16.5,2.8,16.5);s.lineTo(-2.8,16.5);s.quadraticCurveTo(-5.7,16.5,-5.7,13.7);s.lineTo(-5.7,0);s.closePath();
  return new THREE.ExtrudeGeometry(s,{depth:2.2,bevelEnabled:true,bevelSegments:4,bevelSize:.15,bevelThickness:.15,curveSegments:24});
 },[]);
 return <group>
  <Arcade position={[0,0,11]} width={11.6} height={16} depth={1.1} color="#b5a58b"/>
  <Fluting position={[0,10.3,6.5]} width={12} height={1.4} color="#8f7657"/>
  <Slab position={[0,-.5,-1]} size={[38,.75,33]} color="#8b9386"/>
  <Slab position={[0,-.15,0]} size={[36,.15,30]} color="#c2b9a5"/>
  <BlockInstances transforms={pavers} color="#a0b0bb"/>
  {[-1,1].map(side=><group key={side}>
   <mesh position={[side*12.2,7,-3.4]} castShadow receiveShadow><cylinderGeometry args={[7.4,7.4,14,48]}/><meshStandardMaterial color="#1d3e4b" roughness={.2} metalness={.65}/></mesh><mesh position={[side*12.2,7,-3.4]}><cylinderGeometry args={[7.7,7.7,13.7,48,1,true,-Math.PI/2,Math.PI]}/><meshPhysicalMaterial color="#8daeb4" roughness={.1} metalness={.55} clearcoat={.8} transparent opacity={.55}/></mesh>
   {[1.1,5.4,9.7,13.8].map(y=><group key={y}><Slab position={[side*12.2,y,4.8]} size={[10.8,.23,1.2]}/><LightStrip position={[side*12.2,y-.17,4.85]} size={[10.2,.035,.04]} color="#bfd9ea" intensity={.6}/></group>)}
   {[3.2,7.5,11.7].map(y=><mesh key={y} position={[side*12.2,y,4.58]}><planeGeometry args={[10,3.7]}/><meshPhysicalMaterial color="#4f819a" roughness={.08} metalness={.68} clearcoat={1} envMapIntensity={1.8}/></mesh>)}
   <mesh position={[side*12.2,14.2,-3.4]} castShadow><cylinderGeometry args={[8.1,8.1,.6,64]}/><meshStandardMaterial color="#ded4bd" roughness={.65}/></mesh><mesh position={[side*12.2,14.6,-3.4]}><cylinderGeometry args={[6.8,6.8,.22,48]}/><meshStandardMaterial color="#53685b" roughness={1}/></mesh>
   <Planter position={[side*8.5,.1,10]} scale={1.4}/><Planter position={[side*16,.1,9]} scale={1.2}/>
   <Slab position={[side*5.2,.12,17]} size={[.14,.2,20]} material="metal"/><LightStrip position={[side*5.2,.24,17]} size={[.05,.03,20]} intensity={1.3}/>
   <Slab position={[side*10,.05,21]} size={[7,.1,10]} material="navy"/>
   <mesh rotation={[-Math.PI/2,0,0]} position={[side*10,.12,21]}><planeGeometry args={[6.6,9.6]}/><meshStandardMaterial roughness={.16} color="#133c58" metalness={.8} envMapIntensity={1.5}/></mesh>
   {Array.from({length:4},(_,i)=><group key={i}><Slab position={[side*5.8,.65,10+i*5]} size={[.22,1.3,.22]} material="navy"/><LightStrip position={[side*5.8,1.05,10+i*5]} size={[.24,.05,.24]} intensity={2}/></group>)}
  </group>)}
  <BlockInstances transforms={fins} color="#a89172"/>
  {[0,1,2].map(i=><mesh key={i} geometry={arch} position={[0,0,4.2-i*2.2]} castShadow receiveShadow><meshStandardMaterial color={i===0?'#e2dac8':'#b5ab97'} roughness={.32} metalness={.2}/></mesh>)}
  <Slab position={[0,10,6.8]} size={[15,.4,7]} material="navy" radius={.12}/>
  {[-4,-2,0,2,4].map(x=><LightStrip key={x} position={[x,9.76,7]} size={[.045,.035,5.5]} color="#d4e5f3" intensity={1.3}/>)}
  <BrandSign position={[0,13.2,6.6]} width={2.2}/>
  <Label3D text="ABROAD EDUCATION" position={[0,8.8,7.1]} size={.37} maxWidth={8}/>
  <Label3D text="Your global journey begins here" position={[0,8.1,7.1]} size={.2} color="#c5d5e2"/>
  {[-1,1].map(side=><group key={side}><Slab position={[side*4.9,3.8,4.4]} size={[.12,7.6,.15]} material="metal"/><Slab position={[side*4.4,3.8,4.4]} size={[.9,7.5,.06]} material="glass"/><LightStrip position={[side*5.55,4.6,4.4]} size={[.045,9.2,.045]} intensity={1.3}/></group>)}
  
  <Label3D text="AECS / KATHMANDU" position={[13.5,2,5]} size={.32} maxWidth={7}/>
 </group>;
}
