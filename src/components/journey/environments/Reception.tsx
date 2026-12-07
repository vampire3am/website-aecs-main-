import BrandSign from '../architecture/BrandSign';
import { RoomShell,Slab,LightStrip,LoungeChair,Planter,Pendant,ResourceTotem,Monitor,BookStack,Label3D } from '../architecture/InteriorKit';
export default function Reception({onSelect}:{onSelect:(section:string)=>void}){
 return <group position={[0,0,-32]}>
  <RoomShell depth={36} width={33} openSides/>
  <Slab position={[7,5,-11.9]} size={[13,9,.35]} material="navy" radius={.15}/>
  <BrandSign position={[7,6.3,-11.65]} width={2.5}/>
  <Label3D text="ABROAD EDUCATION CONSULTANCY SERVICES" position={[7,3.7,-11.6]} size={.26} maxWidth={10}/>
  <group position={[7,0,-6]} onClick={e=>{e.stopPropagation();onSelect('about');}}>
   <Slab position={[0,1.5,0]} size={[9.5,2.8,3.2]} radius={.45} color="#bdcbd3"/><Slab position={[0,2.96,0]} size={[9.8,.18,3.5]} radius={.08} material="navy"/>
   <LightStrip position={[0,.5,1.62]} size={[8.6,.04,.04]} intensity={1.4}/><Monitor position={[-2,3.1,-.4]}/><BookStack position={[2,3.1,.4]}/>
   <Label3D text="RECEPTION" position={[0,1.65,1.63]} size={.34} color="#173b59"/>
  </group>
  <Pendant position={[7,9,-5]} radius={3.8}/>
  <group position={[-10,0,0]}><LoungeChair position={[-1.8,0,1]} rotation={.45}/><LoungeChair position={[1.8,0,1]} rotation={-.45}/><Slab position={[0,.75,3.5]} size={[2.8,.17,1.6]} radius={.2} material="wood"/><Slab position={[0,.37,3.5]} size={[.5,.7,.5]} material="metal"/><BookStack position={[0,.9,3.5]}/></group>
  <Planter position={[-13,0,-11]} scale={1.4}/><Planter position={[13,0,10]} scale={1.3}/>
  {['About AECS','Our team','Achievements'].map((title,i)=><ResourceTotem key={title} position={[7+i*3.5,0,7]} title={title} subtitle="Select to explore" onClick={()=>onSelect(['about','team','achievements'][i])}/>)}
  <Label3D text="GLOBAL DESTINATION CENTRE" position={[0,10,-17.7]} size={.3} color="#cfdee7" maxWidth={8}/>
  <pointLight position={[7,7,-4]} intensity={110} color="#ffe4c2" distance={24}/><pointLight position={[-10,7,2]} intensity={65} color="#c3ddf2" distance={20}/>
 </group>;
}
