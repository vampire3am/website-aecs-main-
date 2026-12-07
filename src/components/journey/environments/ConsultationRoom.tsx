import { Stone } from '../World';
export default function ConsultationRoom() {
  return <group position={[0,0,-152]}>
    <Stone position={[0,.1,0]} scale={[31,.4,32]} color="#c4d2d8"/>
    {[0,1,2,3,4].map(i=><group key={i} position={[0,0,-12+i*6]}><Stone position={[-13,6,0]} scale={[.6,12,.6]}/><Stone position={[13,6,0]} scale={[.6,12,.6]}/><Stone position={[0,12,0]} scale={[26,.6,.6]}/></group>)}
    <mesh position={[4,2.5,0]}><cylinderGeometry args={[4.5,4.5,.22,64]}/><meshStandardMaterial color="#a2bdcc" roughness={.15} metalness={.5}/></mesh>
    <mesh position={[4,1.2,0]}><cylinderGeometry args={[1.1,1.5,2.3,32]}/><meshStandardMaterial color="#3b5d77" roughness={.25} metalness={.6}/></mesh>
    {[-1,1].map(side=><group key={side} position={[4+side*5,0,0]} rotation={[0,side*Math.PI/2,0]}><mesh position={[0,1.3,0]} scale={[1.6,.35,1.6]}><sphereGeometry args={[1,24,16]}/><meshStandardMaterial color="#d59649" roughness={.85}/></mesh><mesh position={[0,2.1,-1]} scale={[1.6,1.4,.3]}><sphereGeometry args={[1,24,16]}/><meshStandardMaterial color="#d59649" roughness={.85}/></mesh><Stone position={[0,.7,0]} scale={[.35,1,.35]} color="#123550"/></group>)}
    <mesh position={[4,9,0]} rotation={[Math.PI/2,0,0]}><torusGeometry args={[4,.06,8,80]}/><meshStandardMaterial color="#f28a00" emissive="#f28a00" emissiveIntensity={2}/></mesh>
    <pointLight position={[4,7,0]} intensity={180} distance={25} color="#ffddb5"/>
    <mesh position={[13,6,0]}><boxGeometry args={[.08,11,27]}/><meshPhysicalMaterial color="#d4e4ec" transparent opacity={.18} metalness={.3} roughness={.1}/></mesh>
  </group>;
}
