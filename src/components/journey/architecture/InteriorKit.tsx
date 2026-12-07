import { Suspense, useMemo, useState } from 'react';
import { RoundedBox, Text } from '@react-three/drei';
import type { ThreeElements } from '@react-three/fiber';
import BlockInstances from './BlockInstances';

type Vec3=[number,number,number];
type Material='stone'|'navy'|'metal'|'wood'|'glass';
const finishes={stone:{color:'#c6d1d5',roughness:.43,metalness:.08},navy:{color:'#082e53',roughness:.26,metalness:.3},metal:{color:'#8b9da5',roughness:.23,metalness:.85},wood:{color:'#98714e',roughness:.78,metalness:0},glass:{color:'#78a8bb',roughness:.07,metalness:.2}};
export function Slab({position,size,color,material='stone',rotation,radius=0,...props}:{position:Vec3;size:Vec3;color?:string;material?:Material;rotation?:Vec3;radius?:number}&Pick<ThreeElements['mesh'],'onClick'|'onPointerOver'|'onPointerOut'|'visible'>){
  const finish=finishes[material];
  const surface=material==='glass'?<meshPhysicalMaterial {...finish} color={color??finish.color} transparent opacity={.22} clearcoat={.8} envMapIntensity={.7}/>:<meshStandardMaterial {...finish} color={color??finish.color} envMapIntensity={material==='metal'?1.3:.7}/>;
  return radius>0?<RoundedBox args={size} radius={Math.min(radius,...size.map(v=>v/2-.001))} smoothness={2} position={position} rotation={rotation} castShadow receiveShadow {...props}>{surface}</RoundedBox>:<mesh position={position} scale={size} rotation={rotation} castShadow={material!=='glass'} receiveShadow {...props}><boxGeometry/>{surface}</mesh>;
}
export function LightStrip({position,size,color='#ffad47',intensity=2}:{position:Vec3;size:Vec3;color?:string;intensity?:number}){
  return <mesh position={position} scale={size}><boxGeometry/><meshStandardMaterial color={color} emissive={color} emissiveIntensity={intensity} toneMapped={false}/></mesh>;
}
export function Label3D({text,position,size=.4,color='#dce8ee',rotation,maxWidth=10}:{text:string;position:Vec3;size?:number;color?:string;rotation?:Vec3;maxWidth?:number}){
  return <Suspense fallback={null}><Text font="/fonts/urbanist.ttf" characters="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789 .—/&" position={position} rotation={rotation} fontSize={size} color={color} maxWidth={maxWidth} anchorX="center" anchorY="middle" textAlign="center" lineHeight={1.25} material-toneMapped={false}>{text}</Text></Suspense>;
}
export function RoomShell({width=32,depth=36,height=13,tone='light',openSides=false,ceiling=true}:{width?:number;depth?:number;height?:number;tone?:'light'|'dark';openSides?:boolean;ceiling?:boolean}){
  const dark=tone==='dark';
  const grout=useMemo(()=>{
    const result:{position:Vec3;scale:Vec3}[]=[];
    for(let x=-width/2+2;x<width/2;x+=2)result.push({position:[x,.025,0],scale:[.018,.012,depth]});
    for(let z=-depth/2+2;z<depth/2;z+=2)result.push({position:[0,.025,z],scale:[width,.012,.018]});
    return result;
  },[width,depth]);
  const slats=useMemo(()=>Array.from({length:Math.floor(depth/1.2)},(_,i)=>({position:[0,height-.25,-depth/2+i*1.2] as Vec3,scale:[width-.5,.24,.12] as Vec3})),[width,depth,height]);
  return <group>
    <Slab position={[0,-.25,0]} size={[width,.5,depth]} color={dark?'#17364c':'#aabac3'}/>
    <BlockInstances transforms={grout} color={dark?'#284a60':'#7d94a1'}/>
    {[-1,1].map(side=><group key={side}>
      <Slab position={[side*(width/2),height/2,0]} size={[.35,height,depth]} material="glass"/>
      {!openSides&&<Slab position={[side*(width/2+.15),height/2,0]} size={[.18,height,depth]} color={dark?'#0d263d':'#506c7b'}/>}
      {Array.from({length:Math.ceil(depth/4)},(_,i)=><group key={i}><Slab position={[side*(width/2-.2),height/2,-depth/2+i*4]} size={[.24,height,.24]} material="metal"/>{!openSides&&i%2===0&&<Slab position={[side*(width/2-.3),height*.52,-depth/2+i*4+1.9]} size={[.12,height*.7,3.4]} material="navy"/>}</group>)}
      <Slab position={[side*(width/2-.3),.3,0]} size={[.14,.6,depth]} material="navy"/>
      <LightStrip position={[side*(width/2-.4),height-.7,0]} size={[.07,.045,depth-.3]} color="#c4e5fa" intensity={1.4}/>
      {[-1,1].map(end=><Slab key={end} position={[side*(width/4+2.4),height/2,end*depth/2]} size={[width/2-4.8,height,.45]} color={dark?'#18354a':'#bccad1'}/>)}
    </group>)}
    {[-1,1].map(end=><group key={end}><Slab position={[0,height-1.5,end*depth/2]} size={[9.6,3,.55]} material="navy"/><LightStrip position={[0,height-3.05,end*(depth/2-.3)]} size={[9.2,.055,.07]}/>{[-1,1].map(side=><Slab key={side} position={[side*4.9,(height-3)/2,end*depth/2]} size={[.35,height-3,.65]} material="metal"/>)}</group>)}
    {ceiling&&<><Slab position={[0,height+.1,0]} size={[width,.35,depth]} color={dark?'#102b42':'#879ca9'}/><BlockInstances transforms={slats} color={dark?'#27465b':'#afbec5'}/>{[-1,1].map(side=><LightStrip key={side} position={[side*5,height-.4,0]} size={[.12,.04,depth-3]} color="#d5e9f8" intensity={1.1}/>)}</>}
  </group>;
}
export function LoungeChair({position,rotation=0,color='#b7814d'}:{position:Vec3;rotation?:number;color?:string}){
  return <group position={position} rotation={[0,rotation,0]}>
    <Slab position={[0,1.05,0]} size={[2.1,.5,1.9]} radius={.22} color={color}/>
    <Slab position={[0,1.95,-.82]} size={[2.1,1.65,.38]} radius={.17} color={color} rotation={[-.12,0,0]}/>
    {[-1,1].map(side=><group key={side}><Slab position={[side*1,1.55,0]} size={[.25,.75,1.9]} radius={.1} color={color}/>{[-1,1].map(end=><Slab key={end} position={[side*.8,.45,end*.65]} size={[.1,.8,.1]} material="metal" rotation={[0,0,side*.1]}/>)}</group>)}
    <Slab position={[0,1.34,0]} size={[1.65,.08,1.45]} radius={.03} color={color}/>
  </group>;
}
export function Planter({position,scale=1}:{position:Vec3;scale?:number}){
  return <group position={position} scale={scale}><mesh position={[0,.7,0]} castShadow><cylinderGeometry args={[.65,.48,1.4,24]}/><meshStandardMaterial color="#78909a" roughness={.8}/></mesh><mesh position={[0,1.41,0]}><cylinderGeometry args={[.59,.59,.04,24]}/><meshStandardMaterial color="#26372e"/></mesh>{Array.from({length:7},(_,i)=><group key={i} rotation={[0,i*2.4,0]}><mesh position={[.15,2.2+i*.12,0]} rotation={[0,0,-.18+i*.05]}><cylinderGeometry args={[.025,.04,2.2,5]}/><meshStandardMaterial color="#46594a"/></mesh><mesh position={[.35,2.9+i*.12,0]} rotation={[.3,i*.3,-.5]} scale={[.35,1,.09]}><sphereGeometry args={[1,10,8]}/><meshStandardMaterial color={i%2?'#476e5b':'#63846c'} roughness={.8}/></mesh></group>)}</group>;
}
export function Pendant({position,radius=2}:{position:Vec3;radius?:number}){
  return <group position={position}><Slab position={[0,1.5,0]} size={[.025,3,.025]} material="metal"/><mesh rotation={[Math.PI/2,0,0]}><torusGeometry args={[radius,.1,8,64]}/><meshStandardMaterial color="#8d775b" roughness={.22} metalness={.9}/></mesh><mesh position={[0,-.08,0]} rotation={[Math.PI/2,0,0]}><torusGeometry args={[radius,.04,6,64]}/><meshStandardMaterial color="#ffd49e" emissive="#ffd49e" emissiveIntensity={2} toneMapped={false}/></mesh></group>;
}
export function ResourceTotem({position,title,subtitle,onClick,selected=false,rotation=0}:{position:Vec3;title:string;subtitle?:string;onClick:()=>void;selected?:boolean;rotation?:number}){
  const [hover,setHover]=useState(false);
  return <group position={position} rotation={[0,rotation,0]} onClick={e=>{e.stopPropagation();onClick();}} onPointerOver={e=>{e.stopPropagation();setHover(true);document.body.style.cursor='pointer';}} onPointerOut={()=>{setHover(false);document.body.style.cursor='';}}>
    <Slab position={[0,1.5,0]} size={[3,3,.55]} material="navy" radius={.12}/><Slab position={[0,.1,0]} size={[3.3,.2,1.2]} material="metal"/>
    <LightStrip position={[0,2.93,.3]} size={[2.7,.045,.045]} intensity={hover||selected?3:.5}/>
    <Label3D text={title} position={[0,1.8,.29]} size={.28} maxWidth={2.6}/>{subtitle&&<Label3D text={subtitle} position={[0,.9,.29]} size={.17} color={hover||selected?'#ffb447':'#9fbacb'} maxWidth={2.5}/>}
  </group>;
}
export function BookStack({position}:{position:Vec3}){
  return <group position={position}>{[0,1,2].map(i=><Slab key={i} position={[i*.05,i*.13,0]} size={[.9,.11,.65]} color={['#d2d5cd','#264c69','#ab7e4a'][i]} rotation={[0,i*.08,0]}/>)}</group>;
}
export function Monitor({position,rotation=0}:{position:Vec3;rotation?:number}){
  return <group position={position} rotation={[0,rotation,0]}><Slab position={[0,.55,0]} size={[.1,1.1,.12]} material="metal"/><Slab position={[0,.05,0]} size={[.8,.08,.5]} material="metal"/><Slab position={[0,1.1,0]} size={[1.7,1.05,.12]} radius={.04} material="navy"/><LightStrip position={[0,1.1,.07]} size={[1.55,.9,.01]} color="#6a92a8" intensity={.3}/><LightStrip position={[0,1.05,.08]} size={[1.1,.025,.01]} color="#d3e6f1" intensity={.5}/></group>;
}
