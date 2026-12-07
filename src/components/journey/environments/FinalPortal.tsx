import { Label3D, LightStrip, LoungeChair, Planter, ResourceTotem, RoomShell, Slab } from '../architecture/InteriorKit';

function Aperture({ z, index }: { z: number; index: number }) {
  const halfWidth = 6.6 - index * .18;
  const height = 11.4 - index * .22;
  return <group position={[0, 0, z]}>
    {[-1, 1].map(side => <group key={side}>
      <Slab position={[side * halfWidth, height / 2, 0]} size={[.5, height, .9]} material="metal" color="#a5adb0" radius={.08} />
      <LightStrip position={[side * (halfWidth - .28), height / 2, .48]} size={[.055, height - .3, .055]} color="#ffcf91" intensity={2.2} />
      <Slab position={[side * (halfWidth + .6), height / 2, -.3]} size={[.16, height - .4, .45]} material="navy" />
    </group>)}
    <Slab position={[0, height, 0]} size={[halfWidth * 2 + .5, .5, .9]} material="metal" color="#bac1c0" radius={.08} />
    <LightStrip position={[0, height - .28, .48]} size={[halfWidth * 2 - .3, .055, .055]} color="#ffcf91" intensity={2.2} />
  </group>;
}

export default function FinalPortal({ onReturn,onContact }: { onReturn: () => void;onContact:()=>void }) {
  return <group position={[0, 0, -232]}>
    <group position={[0, 0, -4]}><RoomShell width={32} depth={40} height={13} tone="dark" /></group>
    {/* Nested openings express the return journey; the eight-unit aisle stays open. */}
    {[4, -1, -6, -11, -16].map((z, index) => <Aperture key={z} z={z} index={index} />)}
    <group onClick={event => { event.stopPropagation(); onReturn(); }}>
      <Aperture z={-21} index={5} />
      <Label3D text="Return" position={[0, 10.8, -20.4]} size={.48} color="#ffe0ac" />
    </group>
    {[-1, 1].map(side => <group key={side}>
      <LightStrip position={[side * 4.65, .06, -3]} size={[.045, .025, 37]} color="#ffd49a" intensity={1.8} />
      <Slab position={[side * 5, .045, -3]} size={[.12, .025, 37]} material="metal" />
      {[-17, -12, -7, -2, 3, 8].map(z => <Slab key={z} position={[side * 5.5, .055, z]} size={[1.1, .025, .1]} material="metal" color="#c6aa7a" />)}
      {[-4, -12].map(z => <group key={z}>
        <Slab position={[side * 8.3, 4.6, z]} size={[.12, 8, 6.5]} material="glass" />
        <Slab position={[side * 8.3, .65, z]} size={[.2, .14, 6.7]} material="metal" />
        <LightStrip position={[side * 8.3, 8.65, z]} size={[.06, .04, 6.7]} color="#c9e4ed" intensity={.8} />
      </group>)}
      <Slab position={[side * 12, 6.6, -17]} size={[5, 8.5, .3]} material="navy" />
      <Label3D text="AECS" position={[side * 12, 7.8, -16.8]} size={.65} color="#e0e8e8" maxWidth={4} />
      <LightStrip position={[side * 12, 3.4, -16.8]} size={[3.7, .035, .045]} color="#ffd49a" intensity={1.3} />
    </group>)}
    <LoungeChair position={[-11, 0, 6]} rotation={.4} color="#b8a78f" />
    <LoungeChair position={[-12, 0, 1]} rotation={.65} color="#b8a78f" />
    <Slab position={[-9.5, .85, 2.5]} size={[2, .22, 2]} material="stone" color="#d5c5ae" radius={.15} />
    <Slab position={[-9.5, .4, 2.5]} size={[.5, .7, .5]} material="metal" />
    <Planter position={[-13.5, 0, 10]} scale={1.1} />
    <Planter position={[13.5, 0, -1]} scale={.9} />
    <Slab position={[10.5, .22, 5]} size={[5, .3, 5]} material="stone" color="#51616a" radius={.15} />
    <ResourceTotem position={[10.5, .4, 5]} title="Contact AECS" subtitle="Start a conversation" onClick={onContact} rotation={-.25} />
    <Label3D text="Contact" position={[11, 6.2, 1]} size={.4} color="#d9e4e8" maxWidth={4} />
    <LightStrip position={[11, 5.5, 1]} size={[3.5, .035, .05]} color="#ffd49a" intensity={1.4} />
    <pointLight position={[-8, 9, 2]} color="#ffd7a1" intensity={100} distance={23} />
    <pointLight position={[0, 9, -17]} color="#ffcb88" intensity={130} distance={23} />
  </group>;
}
