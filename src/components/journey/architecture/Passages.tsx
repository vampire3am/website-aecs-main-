import { Slab,LightStrip,Label3D } from './InteriorKit';
const connections=[{z:-7,depth:22,name:'WELCOME TO AECS'},{z:-52,depth:8,name:'GLOBAL DESTINATIONS'},{z:-92,depth:8,name:'UNIVERSITY RESEARCH'},{z:-132,depth:8,name:'YOUR CONSULTATION'},{z:-172,depth:8,name:'STUDENT PERSPECTIVES'},{z:-212,depth:8,name:'YOUR NEXT CHAPTER'}];
export default function Passages(){
 return <group>{connections.map(({z,depth,name})=><group key={z} position={[0,0,z]}>
  <Slab position={[0,-.18,0]} size={[11,.3,depth]} color="#758e9f"/>
  {[-1,1].map(side=><group key={side}><Slab position={[side*5.5,4.6,0]} size={[.12,9.2,depth]} material="glass"/><Slab position={[side*5.7,4.6,0]} size={[.22,9.2,depth]} material="navy"/><LightStrip position={[side*5.35,.12,0]} size={[.055,.045,depth]}/><LightStrip position={[side*5.35,8.8,0]} size={[.055,.045,depth]} color="#abcfe9"/></group>)}
  <Slab position={[0,9.4,0]} size={[11.6,.35,depth]} material="navy"/>
  {[-1,0,1].map(i=><group key={i} position={[0,0,i*depth*.4]}><Slab position={[-5.3,4.6,0]} size={[.3,9.2,.4]} material="metal"/><Slab position={[5.3,4.6,0]} size={[.3,9.2,.4]} material="metal"/><Slab position={[0,9.1,0]} size={[10.9,.3,.4]} material="metal"/></group>)}
  <Label3D text={name} position={[0,8.4,depth/2+.25]} size={.25} color="#d2e2ec" maxWidth={9}/>
 </group>)}</group>;
}
