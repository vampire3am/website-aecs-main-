import { Suspense } from 'react';
import { useTexture } from '@react-three/drei';
function Sign({position,width}:{position:[number,number,number];width:number}){
 const texture=useTexture('/brand/aecs-logo.png');
 return <mesh position={position}><planeGeometry args={[width,width*1492/1355]}/><meshBasicMaterial map={texture} transparent toneMapped={false}/></mesh>;
}
export default function BrandSign({position,width=2}:{position:[number,number,number];width?:number}){return <Suspense fallback={null}><Sign position={position} width={width}/></Suspense>;}
