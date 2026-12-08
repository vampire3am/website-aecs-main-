import { Arcade,Fluting } from '../architecture/Atelier';
import { programmeResources } from '@/content/programmes';
import { universities } from '@/lib/universities';
import {
  Label3D, LightStrip, LoungeChair, Pendant, Planter, ResourceTotem, RoomShell, Slab,
} from '../architecture/InteriorKit';

// Abstract research pavilions, not representations of the named universities' campuses.
function ResearchPavilion({ variant }: { variant: number }) {
  return <group position={[0, 1.02, 0]}>
    <Slab position={[0, 0, 0]} size={[5.4, .16, 3.8]} material="stone" />
    {variant === 0 && <>
      {[-1.8, 0, 1.8].map(x => <group key={x} position={[x, 0, 0]}>
        <Slab position={[0, 1.05, -.3]} size={[1.3, 2, 2.5]} material="glass" />
        <Slab position={[0, 2.1, -.3]} size={[1.55, .18, 2.9]} color="#f1ede4" />
        {[-.54, .54].map(dx => <Slab key={dx} position={[dx, 1.1, .95]} size={[.1, 2, .1]} material="metal" />)}
      </group>)}
      <Slab position={[0, 1.3, -1.55]} size={[5.2, .18, .6]} material="navy" />
    </>}
    {variant === 1 && <>
      {[0, 1, 2].map(i => <group key={i} position={[-1.3 + i * 1.25, .45 + i * .62, 0]}>
        <Slab position={[0, 0, 0]} size={[2.3, .82, 2.6 - i * .3]} material="glass" />
        <Slab position={[0, .48, 0]} size={[2.7, .14, 3 - i * .3]} color="#f3eee3" />
        <Slab position={[0, .57, -.65]} size={[1.7, .06, .55]} color="#718b69" />
      </group>)}
      <Slab position={[-1.9, 1, -1.3]} size={[.25, 2, .25]} material="navy" />
    </>}
    {variant === 2 && <>
      {[-1.65, 1.65].map(x => <group key={x} position={[x, 0, 0]}>
        <Slab position={[0, 1, 0]} size={[1.25, 1.9, 2.6]} material="glass" />
        {[-.7, 0, .7].map(z => <Slab key={z} position={[0, 1.1, z]} size={[1.45, 2.2, .1]} material="wood" />)}
      </group>)}
      <Slab position={[0, 2.22, 0]} size={[5.2, .22, 3.2]} material="wood" />
      <Slab position={[0, 1.5, -.5]} size={[2.5, .22, 1]} material="navy" />
    </>}
    {variant === 3 && <>
      <Slab position={[0, .6, 0]} size={[4.6, 1.1, 2.8]} material="glass" />
      <Slab position={[0, 1.42, 0]} size={[5.1, .15, 3.5]} color="#ede2cf" />
      {[-1.8, -.9, 0, .9, 1.8].map(x => <Slab key={x} position={[x, 1.65, 0]} size={[.16, .14, 3.6]} material="wood" />)}
      <Slab position={[1.55, 1.1, -.7]} size={[.55, 2.15, .8]} material="navy" />
      <Slab position={[-.8, .08, 1.65]} size={[2.8, .08, .35]} color="#b3a18a" />
    </>}
    {variant === 4 && <>
      {[-1.6, 1.6].map(x => <Slab key={x} position={[x, 1.3, 0]} size={[1.1, 2.5, 2.4]} material="glass" />)}
      {[.65, 1.45, 2.25].map(y => <Slab key={y} position={[0, y, -.3]} size={[4.8, .12, 2.9]} material="metal" />)}
      {[-2.1, 2.1].map(x => <Slab key={x} position={[x, 1.3, 1.25]} size={[.12, 2.6, .12]} material="navy" />)}
      <Slab position={[0, 2.7, 0]} size={[5.2, .16, 3.2]} color="#f2f0e9" />
    </>}
    {variant === 5 && <>
      {[-1, 1].map(side => <group key={side} position={[side * 1.25, 0, 0]} rotation={[0, side * .16, 0]}>
        <Slab position={[0, .8, 0]} size={[2, 1.5, 2.5]} material="glass" />
        <Slab position={[0, 1.7, 0]} size={[2.5, .16, 3.2]} rotation={[0, 0, side * .16]} material="wood" />
        {[-.9, .9].map(x => <Slab key={x} position={[x, .8, 1.15]} size={[.12, 1.6, .12]} material="navy" />)}
      </group>)}
      <Slab position={[0, .12, 1.65]} size={[4.8, .18, .5]} color="#d3b896" />
    </>}
  </group>;
}

export default function UniversityGallery({ selected, onUniversity }: { selected: string; onUniversity: (id: string) => void }) {
  return <group position={[0, 0, -112]}>
    <RoomShell width={34} depth={36} height={13} tone="light" />
    {universities.map((university, index) => {
      const side = index % 2 === 0 ? -1 : 1;
      const active = selected === university.id;
      return <group key={university.id} position={[side * 10.5, 0, 8 - Math.floor(index / 2) * 10]}>
        {/* Recessed exhibition frame supported only at the outer side. */}
        <Slab position={[0, .35, 0]} size={[6.8, .5, 6.5]} material="navy" radius={.12} />
        <Slab position={[0, .74, 0]} size={[6.5, .28, 6.2]} material="stone" radius={.1} />
        <Slab position={[0, 4.2, -2.85]} size={[6.5, 6.6, .24]} material="navy" />
        <Slab position={[side * 3.05, 4.2, -.1]} size={[.22, 6.6, 5.7]} material="wood" />
        <Slab position={[0, 7.55, -.25]} size={[6.7, .25, 5.8]} color="#eef1ed" />
        <LightStrip position={[0, 7.38, .1]} size={[5.6, .06, .12]} color="#ffe4bc" intensity={1.8} />
        <LightStrip position={[0, .92, 3.05]} size={[5.8, .055, .055]} color={active ? '#f28a00' : '#adc9d9'} intensity={active ? 2.4 : .5} />
        <Label3D text={university.name} position={[0, 6.1, -2.66]} size={.38} maxWidth={5.6} color="#ffffff" />
        <Label3D text={university.city} position={[0, 5.15, -2.65]} size={.22} maxWidth={5.5} color="#bdcddd" />
        <Label3D text={`COURSES / ADMISSIONS`} position={[0, 4.45, -2.65]} size={.17} maxWidth={5.5} color="#f4ad58" />
        <ResearchPavilion variant={index} /><Fluting position={[side*3,1,-2.3]} width={4.5} height={6} count={16} rotation={Math.PI/2} color={["#7e6a52","#96a59b","#6f5b46","#b3966f","#a1adb0","#8c7b55"][index]}/>{index%2===0&&<Arcade position={[0,.8,-1.8]} width={5.5} height={6.4} depth={.18} color="#b4aa95"/>}{programmeResources[university.id]&&<Label3D text={programmeResources[university.id].name} position={[0,3.85,-2.65]} size={.2} maxWidth={5.4} color="#e7d0a8"/>}
        {/* Shared totem supplies pointer hover feedback and calls the existing HTML flow. */}
        <ResourceTotem position={[-side * 2.4, 0, 3.75]} title={university.name} subtitle="University resources" selected={active} onClick={() => onUniversity(university.id)} />
      </group>;
    })}
    {/* Luminous skylight recess above the unobstructed central route. */}
    <Slab position={[0, 12.62, 0]} size={[7.8, .12, 30]} material="navy" />
    <LightStrip position={[0, 12.52, 0]} size={[6.8, .06, 28]} color="#d8edff" intensity={.65} />
    {[-12, -6, 0, 6, 12].map(z => <Slab key={z} position={[0, 12.35, z]} size={[8, .22, .12]} material="metal" />)}
    {[-1, 1].map(side => <group key={side}>
      <LightStrip position={[side * 4.5, .04, 0]} size={[.035, .025, 33]} color="#f28a00" intensity={.6} />
      <LoungeChair position={[side * 11, 0, 14.4]} rotation={side * -.4} color="#24435a" />
      <Slab position={[side * 8, .8, 14]} size={[1.3, .16, 1.3]} material="wood" radius={.08} />
      <Slab position={[side * 8, .4, 14]} size={[.3, .7, .3]} material="metal" />
      <Planter position={[side * 14.6, 0, 14.3]} scale={.9} />
      <Pendant position={[side * 10.5, 10.5, 14]} radius={1} />
    </group>)}
    
    
  </group>;
}
