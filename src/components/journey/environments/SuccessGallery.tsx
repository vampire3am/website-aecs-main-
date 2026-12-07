import { useTexture } from '@react-three/drei';
import { studentStories, type StudentStory } from '@/content/students';
import { Stone } from '../World';
function Artwork({ story }: { story:StudentStory }) {
  const texture=useTexture(story.image);
  return <mesh position={[0,5,.18]}><planeGeometry args={[4.5,6]}/><meshBasicMaterial map={texture} toneMapped={false}/></mesh>;
}
export default function SuccessGallery({ onStory }: { onStory:(id:string)=>void }) {
  return <group position={[0,0,-192]}>
    <Stone position={[0,.15,0]} scale={[32,.4,35]} color="#99b2c4"/>
    {Array.from({length:6},(_,i)=>{
      const story=studentStories[i];
      return <group key={story?.id??i} position={[i%2===0?-10:10,0,10-Math.floor(i/2)*11]} rotation={[0,i%2===0?.2:-.2,0]} onClick={e=>{e.stopPropagation();onStory(story?.id??'');}}>
        <Stone position={[-2.7,5,0]} scale={[.3,8,.4]} color="#829eb2"/><Stone position={[2.7,5,0]} scale={[.3,8,.4]} color="#829eb2"/><Stone position={[0,9,0]} scale={[5.7,.3,.4]} color="#829eb2"/><Stone position={[0,1,0]} scale={[5.7,.3,.4]} color="#829eb2"/>
        <mesh position={[0,5,0]}><boxGeometry args={[5,7.6,.12]}/><meshPhysicalMaterial color="#bbd5e4" transparent opacity={.18} metalness={.6} roughness={.12}/></mesh>
        {story?.approved&&<Artwork story={story}/>}
        <Stone position={[0,11,0]} scale={[.025,4,.025]} color="#54728b"/>
      </group>;
    })}
    {Array.from({length:5},(_,i)=><mesh key={i} position={[0,13,12-i*6]}><boxGeometry args={[28,.06,.06]}/><meshStandardMaterial color="#dceaf5" emissive="#dceaf5" emissiveIntensity={1.5}/></mesh>)}
    <pointLight position={[3,8,0]} color="#bedfff" intensity={190} distance={30}/>
  </group>;
}
