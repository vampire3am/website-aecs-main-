import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { Stone } from '../World';
import Headquarters from './Headquarters';
export default function FinalPortal({ onReturn }: { onReturn:()=>void }) {
  const inner=useRef<THREE.Mesh>(null);
  useFrame((state)=>{if(inner.current)inner.current.rotation.z=state.clock.elapsedTime*.04;});
  return <group position={[0,0,-232]}>
    <Stone position={[0,.15,-8]} scale={[33,.4,50]} color="#afc8da"/>
    {[0,1,2,3,4].map(i=><group key={i} position={[4,7,-i*5]}><mesh rotation={[0,0,Math.PI/4]}><torusGeometry args={[8-i*.35,.17,6,4]}/><meshStandardMaterial color="#9ab2c5" metalness={.8} roughness={.18}/></mesh><mesh><torusGeometry args={[6.5-i*.3,.045,8,100]}/><meshStandardMaterial color="#f28a00" emissive="#f28a00" emissiveIntensity={2}/></mesh></group>)}
    <mesh ref={inner} position={[4,7,-25]} onClick={e=>{e.stopPropagation();onReturn();}}><torusGeometry args={[5,.16,12,100]}/><meshStandardMaterial color="#e4f0fa" emissive="#c6e1ff" emissiveIntensity={3}/></mesh>
    <pointLight position={[4,7,-15]} intensity={350} distance={45} color="#ffc36b"/>
    <group position={[4,0,-56]} scale={.34}><Headquarters/></group>
    {[-1,1].map(side=><Stone key={side} position={[side*16,10,-10]} scale={[.4,20,42]} color="#3d6080"/>)}
  </group>;
}
