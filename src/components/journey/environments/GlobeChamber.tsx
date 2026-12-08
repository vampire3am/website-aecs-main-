import { useEffect,useMemo,useRef } from 'react';
import { Billboard } from '@react-three/drei';
import { useFrame,useThree,type ThreeEvent } from '@react-three/fiber';
import * as THREE from 'three';
import {useAtlasTexture,DestinationArc} from './AtlasSurface';
import {Arcade,Vault,Fluting} from '../architecture/Atelier';
import {isSceneObjectVisible} from '@/lib/scene-events';
import geometry from '@/data/globe-geometry.json';
import { destinations,type DestinationId } from '@/lib/destinations';
import { RoomShell,Slab,LightStrip,Label3D,ResourceTotem } from '../architecture/InteriorKit';
const spherical=(lat:number,lng:number,r=4.87):[number,number,number]=>{const p=lat*Math.PI/180,t=lng*Math.PI/180;return [r*Math.cos(p)*Math.sin(t),r*Math.sin(p),r*Math.cos(p)*Math.cos(t)];};
export default function GlobeChamber({selected,onCountry,turn,onExplore}:{selected:DestinationId;onCountry:(id:DestinationId)=>void;turn:number;onExplore:()=>void}){
 const globe=useRef<THREE.Group>(null);const atlas=useAtlasTexture();
 const {gl,invalidate}=useThree();const suppressClick=useRef(false);
 const drag=useRef<{x:number;y:number;distance:number}|null>(null),aim=useRef({x:.1,y:0});
 const land=useMemo(()=>new THREE.BufferGeometry().setAttribute('position',new THREE.Float32BufferAttribute(geometry.dots.map(n=>n*4.825),3)),[]);
 const borders=useMemo(()=>new THREE.BufferGeometry().setAttribute('position',new THREE.Float32BufferAttribute(geometry.lines.map(n=>n*4.83),3)),[]);
 useEffect(()=>()=>{land.dispose();borders.dispose();document.body.style.cursor='';},[land,borders]);
 useEffect(()=>{const d=destinations.find(d=>d.id===selected)!;aim.current={x:d.lat*Math.PI/180,y:-d.lng*Math.PI/180-.3};invalidate();},[selected,invalidate]);
 useEffect(()=>{if(turn){aim.current.y+=Math.PI/4;invalidate();}},[turn,invalidate]);
 useFrame((_,delta)=>{if(globe.current&&isSceneObjectVisible(globe.current)&&!drag.current){globe.current.rotation.y=THREE.MathUtils.damp(globe.current.rotation.y,aim.current.y,4,Math.min(delta,.05));globe.current.rotation.x=THREE.MathUtils.damp(globe.current.rotation.x,aim.current.x,4,Math.min(delta,.05));if(Math.abs(globe.current.rotation.y-aim.current.y)>.0001||Math.abs(globe.current.rotation.x-aim.current.x)>.0001)invalidate();}});
 useEffect(()=>{const cancel=()=>{drag.current=null;suppressClick.current=true;document.body.style.cursor='';};const lost=()=>{drag.current=null;document.body.style.cursor='';};gl.domElement.addEventListener('pointercancel',cancel);gl.domElement.addEventListener('lostpointercapture',lost);return()=>{gl.domElement.removeEventListener('pointercancel',cancel);gl.domElement.removeEventListener('lostpointercapture',lost);};},[gl]);
 const move=(e:ThreeEvent<PointerEvent>)=>{if(!drag.current||!globe.current)return;e.stopPropagation();const dx=e.clientX-drag.current.x,dy=e.clientY-drag.current.y;drag.current={x:e.clientX,y:e.clientY,distance:drag.current.distance+Math.abs(dx)+Math.abs(dy)};aim.current.y+=dx*.008;aim.current.x=THREE.MathUtils.clamp(aim.current.x+dy*.006,-1.4,1.4);globe.current.rotation.set(aim.current.x,aim.current.y,0);invalidate();};
 return <group position={[0,0,-72]}>
  <RoomShell width={36} depth={36} height={17} tone="dark" ceiling={false}/><Vault width={36} height={20} color="#25434b"/>{[-14,0,14].map(z=><Arcade key={z} position={[0,0,z]} width={35} height={20.3} color="#5f756f"/>)}<Fluting position={[-12,1,-14]} width={7} height={13} color="#7b8c81"/>
  <Label3D text="THE WORLD IS WITHIN REACH" position={[6,13,-15]} size={.4} maxWidth={18}/>
  <group position={[6,0,-4]}>
   <mesh position={[0,.3,0]} receiveShadow><cylinderGeometry args={[7.3,7.7,.6,80]}/><meshStandardMaterial color="#486779" roughness={.22} metalness={.7}/></mesh>
   <mesh position={[0,.65,0]} rotation={[Math.PI/2,0,0]}><torusGeometry args={[6.7,.045,8,100]}/><meshStandardMaterial color="#f28a00" emissive="#f28a00" emissiveIntensity={1.8}/></mesh>
   <mesh position={[0,1.1,0]}><cylinderGeometry args={[1.2,2.2,1,48]}/><meshStandardMaterial color="#173f5e" metalness={.8} roughness={.2}/></mesh>
   {[-1,1].map(side=><group key={side}><Slab position={[side*7,5.8,0]} size={[.3,10,.4]} material="metal"/><mesh position={[side*7,10.7,0]} rotation={[0,0,Math.PI/2]}><cylinderGeometry args={[.32,.32,1.2,24]}/><meshStandardMaterial color="#adc2d0" metalness={.9} roughness={.2}/></mesh></group>)}
   <mesh position={[0,7.5,0]} rotation={[0,0,.2]}><torusGeometry args={[6.7,.09,10,100]}/><meshStandardMaterial color="#6a8da3" roughness={.25} metalness={.8}/></mesh>
   <group ref={globe} position={[0,7.5,0]} onPointerDown={e=>{e.stopPropagation();suppressClick.current=false;drag.current={x:e.clientX,y:e.clientY,distance:0};(e.target as Element).setPointerCapture(e.pointerId);document.body.style.cursor='grabbing';}} onPointerMove={move} onPointerUp={e=>{suppressClick.current=(drag.current?.distance??0)>=6;drag.current=null;(e.target as Element).releasePointerCapture(e.pointerId);document.body.style.cursor='grab';}} onPointerCancel={()=>{drag.current=null;document.body.style.cursor='';}}>
    <mesh><sphereGeometry args={[4.8,64,48]}/><meshStandardMaterial map={atlas} roughness={.58} metalness={.18}/></mesh>
    <DestinationArc selected={selected}/><points geometry={land}><pointsMaterial color="#e4e1c7" size={.023} transparent opacity={.32} sizeAttenuation/></points>
    <lineSegments geometry={borders}><lineBasicMaterial color="#78b5d7" transparent opacity={.55}/></lineSegments>
    <mesh><sphereGeometry args={[4.81,40,24]}/><meshBasicMaterial color="#9bbfd7" wireframe transparent opacity={.035}/></mesh>
    <mesh><sphereGeometry args={[4.98,48,32]}/><shaderMaterial transparent side={THREE.BackSide} depthWrite={false} blending={THREE.AdditiveBlending} vertexShader={`varying vec3 n;varying vec3 v;void main(){vec4 p=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);v=normalize(-p.xyz);gl_Position=projectionMatrix*p;}`} fragmentShader={`varying vec3 n;varying vec3 v;void main(){float rim=pow(1.-abs(dot(normalize(n),normalize(v))),3.);gl_FragColor=vec4(.14,.46,.76,rim*.22);}`}/></mesh>
    {destinations.map(d=><group key={d.id} position={spherical(d.lat,d.lng)} onClick={e=>{e.stopPropagation();if(!suppressClick.current)onCountry(d.id);}} onPointerOver={()=>{if(!drag.current)document.body.style.cursor='pointer';}} onPointerOut={()=>{if(!drag.current)document.body.style.cursor='';}}>
     <mesh><sphereGeometry args={[d.id===selected?.13:.085,12,10]}/><meshBasicMaterial color={d.id===selected?'#ffad35':'#e4f4ff'}/></mesh>
     <Billboard><Label3D text={d.short} position={[0,.35,.06]} size={d.id===selected?.24:.18} color={d.id===selected?'#ffc261':'#d7e9f6'} maxWidth={3}/></Billboard>
     <mesh><sphereGeometry args={[.3,8,8]}/><meshBasicMaterial transparent opacity={0}/></mesh>
    </group>)}
   </group>
  </group>
  <Label3D text={destinations.find(d=>d.id===selected)!.name} position={[-10,5.7,-4]} size={.5} maxWidth={6} color="#f1d8ac"/><Label3D text="FROM KATHMANDU / EXPLORE YOUR POSSIBILITIES" position={[-10,4.7,-4]} size={.18} maxWidth={6}/><ResourceTotem position={[-10,0,-4]} title="Study destinations" subtitle="Explore your selection" onClick={onExplore}/>
  {[-1,1].map(side=><group key={side}><LightStrip position={[side*15,.05,0]} size={[.06,.03,30]} color="#84bbdd" intensity={.7}/>{Array.from({length:5},(_,i)=><Slab key={i} position={[side*16,8,-13+i*6]} size={[.4,16,.5]} material="metal"/>)}</group>)}
  
 </group>;
}
