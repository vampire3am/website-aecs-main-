import PortalLight from './PortalLight';
import { Slab,LightStrip,Label3D } from './InteriorKit';
import {Arcade,Vault} from './Atelier';
const connections=[{z:-7,depth:22,name:'WELCOME TO AECS'},{z:-52,depth:8,name:'GLOBAL DESTINATIONS'},{z:-92,depth:8,name:'UNIVERSITY RESEARCH'},{z:-132,depth:8,name:'YOUR CONSULTATION'},{z:-172,depth:8,name:'STUDENT PERSPECTIVES'},{z:-212,depth:8,name:'YOUR NEXT CHAPTER'}];
export default function Passages(){
 return <group>{connections.map(({z,depth,name},index)=><group key={z} position={[0,0,z]}>
  <Slab position={[0,-.18,0]} size={[11,.3,depth]} color="#a69f8e"/>
  <PortalLight z={0}/><Vault width={11.5} depth={depth} height={10.3} color={index%2?'#7c897f':'#b0a18b'}/>
  {[-1,1].map(side=><group key={side}>
   <Slab position={[side*5.55,4.3,0]} size={[.07,8.6,depth]} material="glass"/>
   <Slab position={[side*5.55,.45,0]} size={[.22,.9,depth]} color="#8d8e7e"/>
   <LightStrip position={[side*5.35,.12,0]} size={[.04,.025,depth]} color="#e6c48c" intensity={.65}/>
  </group>)}
  {[-1,0,1].map(i=><Arcade key={i} position={[0,0,i*depth*.43]} width={10.9} height={10.4} depth={.24} color="#a99a80"/>)}
  <Label3D text={name} position={[0,8.5,depth/2+.3]} size={.23} color="#f1e6d0" maxWidth={8}/>
 </group>)}</group>;
}
