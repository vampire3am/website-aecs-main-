import { Stone } from '../World';
import { universities } from '@/lib/universities';
export default function UniversityGallery({ selected, onUniversity }: { selected:string; onUniversity:(id:string)=>void }) {
  return <group position={[0,0,-112]}>
    <Stone position={[0,.15,0]} scale={[34,.4,33]}/>
    {universities.map((u,i)=><group key={u.id} position={[i%2===0?-10:10,0,10-Math.floor(i/2)*10]} onClick={e=>{e.stopPropagation();onUniversity(u.id);}} onPointerOver={()=>{document.body.style.cursor='pointer';}} onPointerOut={()=>{document.body.style.cursor='';}}>
      <Stone position={[0,.7,0]} scale={[7,1,6]} color="#9db4c2"/>
      <Stone position={[-2.5,5,0]} scale={[.45,8,3]}/><Stone position={[2.5,5,0]} scale={[.45,8,3]}/><Stone position={[0,9,0]} scale={[5.5,.45,3]}/>
      <mesh position={[0,5,0]}><boxGeometry args={[4.5,7.2,.1]}/><meshPhysicalMaterial color={u.id===selected?'#f28a00':'#6b9ab0'} transparent opacity={u.id===selected?.35:.18} roughness={.12} metalness={.5}/></mesh>
      <mesh position={[0,1.5,1.7]}><boxGeometry args={[4.7,.04,.04]}/><meshStandardMaterial color="#f28a00" emissive="#f28a00" emissiveIntensity={u.id===selected?3:.3}/></mesh>
    </group>)}
    {Array.from({length:8},(_,i)=><mesh key={i} position={[0,12,14-i*4]}><boxGeometry args={[31,.12,.15]}/><meshStandardMaterial color="#aac3d5" emissive="#aac3d5" emissiveIntensity={.3}/></mesh>)}
    <pointLight position={[0,8,0]} intensity={150} color="#d3e9ff" distance={35}/>
  </group>;
}
