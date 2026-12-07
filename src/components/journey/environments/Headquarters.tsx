import { useMemo } from 'react';
import * as THREE from 'three';
import BlockInstances from '../architecture/BlockInstances';
const fins=Array.from({length:48},(_,i)=>({position:[i<24?-14.55:14.55,6,-9+(i%24)*.6] as [number,number,number],scale:[.15,12,.13] as [number,number,number]}));

function Block({ p, s, dark = false }: { p: [number,number,number]; s: [number,number,number]; dark?: boolean }) {
  return <mesh position={p} scale={s} castShadow receiveShadow><boxGeometry/><meshStandardMaterial color={dark?'#17374d':'#d6e1e7'} roughness={dark?.15:.3} metalness={dark?.7:.25}/></mesh>;
}
export default function Headquarters() {
  const arch = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(-11,0); shape.lineTo(-11,15); shape.quadraticCurveTo(-11,20,-6,20); shape.lineTo(6,20); shape.quadraticCurveTo(11,20,11,15); shape.lineTo(11,0); shape.lineTo(6,0); shape.lineTo(6,12); shape.quadraticCurveTo(6,15,3,15); shape.lineTo(-3,15); shape.quadraticCurveTo(-6,15,-6,12); shape.lineTo(-6,0); shape.closePath();
    return new THREE.ExtrudeGeometry(shape,{depth:8,bevelEnabled:true,bevelSegments:3,steps:1,bevelSize:.22,bevelThickness:.22});
  }, []);
  return <group position={[1,0,0]}>
    {[0,1,2].map(i=><Block key={i} p={[0,i*.18,2]} s={[31-i*2,.18,25-i*2]}/>)}
    <mesh geometry={arch} position={[0,.5,-4]} castShadow receiveShadow><meshStandardMaterial color="#d9e3e9" roughness={.26} metalness={.3}/></mesh>
    <Block p={[-12,6,-2]} s={[5,12,15]} dark/><Block p={[12,6,-2]} s={[5,12,15]} dark/>
    <BlockInstances transforms={fins}/>
    {Array.from({length:8},(_,i)=><Block key={i} p={[0,16.2+i*.45,4.28]} s={[13,.05,.1]} dark/>)}
    <mesh position={[0,8,-.8]}><boxGeometry args={[11.6,14,.15]}/><meshPhysicalMaterial color="#39728a" metalness={.75} roughness={.12} transparent opacity={.35}/></mesh>
    <Block p={[0,.7,7.5]} s={[5,.2,10]} dark/>
    <mesh position={[-3.2,4,4.9]}><boxGeometry args={[.09,7,.09]}/><meshStandardMaterial color="#f28a00" emissive="#f28a00" emissiveIntensity={3}/></mesh>
    <mesh position={[3.2,4,4.9]}><boxGeometry args={[.09,7,.09]}/><meshStandardMaterial color="#f28a00" emissive="#f28a00" emissiveIntensity={3}/></mesh>
    <mesh position={[0,7.5,4.9]}><boxGeometry args={[6.5,.09,.09]}/><meshStandardMaterial color="#f28a00" emissive="#f28a00" emissiveIntensity={3}/></mesh>
    <pointLight position={[0,5,6]} intensity={65} color="#ff9c40" distance={18}/>
    {[-1,1].map(side=><group key={side}><Block p={[side*11,.55,17]} s={[.15,.12,15]}/><mesh position={[side*11,.63,17]}><boxGeometry args={[.04,.03,15]}/><meshStandardMaterial color="#e6bc7f" emissive="#f28a00" emissiveIntensity={2}/></mesh></group>)}
    <mesh position={[0,6,-5]} rotation={[0,0,0]}><torusGeometry args={[3.8,.025,8,100]}/><meshStandardMaterial color="#f28a00" emissive="#f28a00" emissiveIntensity={2}/></mesh>
  </group>;
}
