import { Stone } from '../World';

export default function Reception({ onSelect }: { onSelect: (section: string) => void }) {
  return <group position={[0,0,-32]}>
    <Stone position={[0,.1,0]} scale={[30,.4,32]}/>
    {[-1,1].map(side=><group key={side}>
      {Array.from({length:6},(_,i)=><Stone key={i} position={[side*13,6,-13+i*5]} scale={[.7,12,.7]}/>)}
      <mesh position={[side*13,6,0]}><boxGeometry args={[.08,12,30]}/><meshPhysicalMaterial color="#6f9fb1" transparent opacity={.13} roughness={.1} metalness={.6} side={2}/></mesh>
    </group>)}
    <Stone position={[0,12,0]} scale={[27,.5,29]}/>
    <mesh rotation={[Math.PI/2,0,0]} position={[0,11.7,0]}><torusGeometry args={[6,.07,8,100]}/><meshStandardMaterial color="#f3f4ea" emissive="#c9e2ff" emissiveIntensity={2}/></mesh>
    <group onClick={e=>{e.stopPropagation();onSelect('about');}} onPointerOver={()=>{document.body.style.cursor='pointer';}} onPointerOut={()=>{document.body.style.cursor='';}}><Stone position={[3,1.4,-2]} scale={[8,2.4,3]} color="#adc1cc"/><mesh position={[3,2.7,-2]}><boxGeometry args={[8.5,.12,3.5]}/><meshStandardMaterial color="#143c53" roughness={.16} metalness={.8}/></mesh></group>
    {['about','team','achievements'].map((name,i)=><group key={name} position={[7,4,-9+i*8]} onClick={e=>{e.stopPropagation();onSelect(name);}}><Stone position={[0,0,0]} scale={[.25,5,4]} color="#234b66"/><mesh position={[-.2,0,0]}><boxGeometry args={[.04,4.6,3.6]}/><meshStandardMaterial color="#f28a00" emissive="#f28a00" emissiveIntensity={.25}/></mesh></group>)}
    <pointLight position={[1,7,-3]} color="#b8ddff" intensity={80} distance={30}/>
  </group>;
}
