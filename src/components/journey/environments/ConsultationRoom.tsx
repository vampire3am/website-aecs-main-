import { Fluting,ContactShade,ReadingTable } from '../architecture/Atelier';
import { Shape } from 'three';
import {
  BookStack, Label3D, LightStrip, LoungeChair, Monitor, Pendant, Planter, RoomShell, Slab,
} from '../architecture/InteriorKit';

// Rounded asymmetric desktop; the complete footprint stays outside the central aisle.
const deskProfile = new Shape();
deskProfile.moveTo(-2.35, -.7);
deskProfile.bezierCurveTo(-2.35, -1.5, 2.35, -1.5, 2.35, -.7);
deskProfile.lineTo(2.35, .65);
deskProfile.bezierCurveTo(2.35, 1.55, .8, 1.45, .1, 1.15);
deskProfile.bezierCurveTo(-.8, .8, -2.35, 1.5, -2.35, .65);
deskProfile.closePath();

function CounsellingDesk() {
  return <group position={[7, 0, -4]}>
    <mesh position={[0, 2.08, 0]} rotation={[-Math.PI / 2, 0, 0]} castShadow receiveShadow>
      <extrudeGeometry args={[deskProfile, { depth: .16, bevelEnabled: true, bevelSegments: 3, steps: 1, bevelSize: .06, bevelThickness: .04, curveSegments: 32 }]} />
      <meshStandardMaterial color="#eee9dd" roughness={.28} metalness={.08} />
    </mesh>
    <Slab position={[0, .22, 0]} size={[3.5, .18, 1.5]} material="metal" radius={.08} />
    <Slab position={[0, 1.1, 0]} size={[3.65, 1.7, 1.55]} material="wood" radius={.3} />
    <Slab position={[0, 1.1, .81]} size={[3.1, 1.35, .06]} material="navy" radius={.02} />
    {Array.from({ length: 13 }, (_, i) => <Slab key={i} position={[-1.5 + i * .25, 1.1, .86]} size={[.045, 1.25, .04]} material="wood" />)}
    <LightStrip position={[0, .34, .83]} size={[2.8, .035, .035]} color="#ffbb71" intensity={1.1} />
    <Monitor position={[.45, 2.3, -.35]} rotation={Math.PI + .12} />
    {/* Closed notebook: cover, paper edge, top cover and a separate pen. */}
    <Slab position={[-1.15, 2.31, .38]} size={[.86, .025, .65]} material="navy" rotation={[0, -.18, 0]} />
    <Slab position={[-1.14, 2.35, .4]} size={[.78, .045, .57]} color="#eae2ce" rotation={[0, -.18, 0]} />
    <Slab position={[-1.15, 2.39, .38]} size={[.86, .025, .65]} material="navy" rotation={[0, -.18, 0]} />
    <Slab position={[-.55, 2.33, .58]} size={[.045, .045, .57]} color="#c6914d" rotation={[0, -.2, 0]} />
    <BookStack position={[1.5, 2.3, -.45]} />
  </group>;
}

export default function ConsultationRoom({onConsultation}:{onConsultation:()=>void}) {
  return <group position={[0, 0, -152]}>
    <RoomShell width={32} depth={36} height={13} tone="light" />
    {/* Flush floor inlays mark the furnished zones beside the travel route. */}
    {[-1, 1].map(side => <group key={side}>
      <Slab position={[side * 9.4, .035, -4]} size={[9.6, .025, 18]} material="stone" color="#b4c2c7" />
      <LightStrip position={[side * 4.4, .04, 0]} size={[.035, .025, 33]} color="#f28a00" intensity={.45} />
      <Slab position={[side * 9.4, .055, 5.1]} size={[9.6, .025, .055]} material="metal" />
    </group>)}
    {/* Transparent office side screen with an opening between z=5.4 and z=8.1. */}
    {[-9.5, -3.5, 2.5, 11.5].map((z, i) => <group key={z} position={[12.9, 0, z]}>
      <Slab position={[0, 5.3, 0]} size={[.075, 9.6, i === 3 ? 6.8 : 5.7]} material="glass" />
      <Slab position={[0, .55, 0]} size={[.14, .16, i === 3 ? 6.8 : 5.7]} material="metal" />
      <Slab position={[0, 10.15, 0]} size={[.14, .16, i === 3 ? 6.8 : 5.7]} material="metal" />
      <Slab position={[0, 4.1, 0]} size={[.085, .15, i === 3 ? 6.8 : 5.7]} color="#b9cbd1" material="glass" />
    </group>)}
    {[-12.4, -6.5, -.5, 5.4, 8.1, 14.9].map(z => <Slab key={z} position={[12.9, 5.3, z]} size={[.14, 9.8, .14]} material="navy" />)}
    <Slab position={[12.9, 10.2, 6.75]} size={[.22, .28, 3]} material="wood" />
    {/* Rear storage and fluted wall panel stay beside the exit doorway. */}
    <Slab position={[9.5, 5.2, -16.9]} size={[10.5, 9.8, .22]} material="navy" />
    {Array.from({ length: 12 }, (_, i) => <Slab key={i} position={[4.6 + i * .88, 7.7, -16.71]} size={[.09, 4.4, .12]} material="wood" />)}
    <Label3D text="CONSULTATION" position={[9.3, 8.2, -16.52]} size={.48} color="#f4efe4" maxWidth={8} />
    <Label3D text="Your next chapter" position={[9.3, 7.15, -16.5]} size={.28} color="#e6b77b" maxWidth={8} />
    <Slab position={[9.6, 1.65, -15.7]} size={[9.3, 2.8, 1.65]} material="wood" radius={.12} />
    <Slab position={[9.6, 3.12, -15.7]} size={[9.6, .16, 1.85]} material="stone" />
    {[6.2, 8.45, 10.7, 12.95].map(x => <group key={x}>
      <Slab position={[x, 1.7, -14.84]} size={[2.1, 2.4, .1]} material="navy" radius={.04} />
      <Slab position={[x + .7, 2.15, -14.76]} size={[.05, .48, .06]} material="metal" />
    </group>)}
    <BookStack position={[6.2, 3.22, -15.5]} />
    <Planter position={[13.8, 0, -12.8]} scale={.8} />
    <group onClick={e=>{e.stopPropagation();onConsultation();}} onPointerOver={()=>{document.body.style.cursor="pointer";}} onPointerOut={()=>{document.body.style.cursor="";}}><CounsellingDesk /><Label3D text="PREPARE YOUR CONSULTATION" position={[7,3.1,-2.7]} size={.21} maxWidth={4}/></group><ContactShade position={[7,.03,-4]} size={[9,10]}/><ReadingTable position={[-9,0,8]}/><Fluting position={[9.5,3.4,-16.7]} width={10} height={6.2} count={52}/>
    <LoungeChair position={[7, 0, -7.3]} rotation={0} color="#16354d" />
    <LoungeChair position={[6.8, 0, -.3]} rotation={Math.PI} color="#c98a4e" />
    <LoungeChair position={[10.2, 0, -.9]} rotation={Math.PI - .35} color="#dfd7c8" />
    <Pendant position={[7, 9.5, -4]} radius={2.25} />
    
    {/* Upholstered waiting nook and layered acoustic panels on the left. */}
    {[-11, -5, 1, 7].map((z, i) => <group key={z} position={[-15.55, 0, z]}>
      <Slab position={[0, 5.5, 0]} size={[.24, 8.6, 4.8]} material="wood" />
      <Slab position={[.16, 5.5, 0]} size={[.16, 7.8, 4.1]} color={i % 2 ? '#d0c5b5' : '#28475b'} radius={.07} />
      <LightStrip position={[.3, 9.65, 0]} size={[.06, .045, 4.25]} color="#ffe1af" intensity={.8} />
    </group>)}
    <LoungeChair position={[-10.4, 0, -5.5]} rotation={Math.PI + .6} color="#d5c9b7" />
    <LoungeChair position={[-7.1, 0, -6.4]} rotation={Math.PI - .6} color="#24465e" />
    <Slab position={[-8.9, .85, -3.5]} size={[2.3, .2, 1.5]} material="wood" radius={.09} />
    {[-1, 1].map(side => <Slab key={side} position={[-8.9 + side * .7, .48, -3.5]} size={[.12, .7, 1]} material="metal" />)}
    <BookStack position={[-9, .97, -3.5]} />
    <Pendant position={[-9, 10, -4.5]} radius={1.5} />
    <Planter position={[-13, 0, -11.5]} scale={1.15} />
    <Planter position={[-12.5, 0, 11.7]} scale={1.1} />
    <Planter position={[14.3, 0, 12.5]} scale={.9} />
    {[-1, 1].map(side => <LightStrip key={side} position={[side * 6, 12.5, 0]} size={[.08, .06, 30]} color="#ffe7c6" intensity={1.1} />)}
    
  </group>;
}
