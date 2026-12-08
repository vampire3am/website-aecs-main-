import { Arcade,Vault } from '../architecture/Atelier';
import { Suspense, useMemo } from 'react';
import { useTexture } from '@react-three/drei';
import { Object3D } from 'three';
import { studentStories, type StudentStory } from '@/content/students';
import { Label3D, LightStrip, Pendant, Planter, RoomShell, Slab } from '../architecture/InteriorKit';

function Artwork({ imageUrl, width }: { imageUrl: string; width: number }) {
  const texture = useTexture(imageUrl);
  const image = texture.image as { width?: number; height?: number } | undefined;
  const aspect = image?.width && image?.height ? image.width / image.height : 3 / 4;
  const height = Math.min(5.2, width / aspect);
  return <mesh position={[0, 5.6, .18]}>
    <planeGeometry args={[Math.min(width, height * aspect), height]} />
    <meshBasicMaterial map={texture} toneMapped={false} />
  </mesh>;
}

function ExhibitionBay({ story, width, onStory }: {
  story: StudentStory; width: number; onStory: (id: string) => void;
}) {
  return <group onClick={event => { event.stopPropagation(); onStory(story.id); }}>
    <Slab position={[0, 5.6, -.12]} size={[width + .5, 5.9, .24]} material="navy" />
    {[-1, 1].map(side => <group key={side}>
      <Slab position={[side * (width / 2 + .3), 5.6, .04]} size={[.08, 6.1, .16]} material="metal" />
      <Slab position={[0, 5.6 + side * 3.05, .04]} size={[width + .68, .08, .16]} material="metal" />
      <Slab position={[side * width * .3, 10, -.1]} size={[.025, 2.6, .025]} material="metal" />
    </group>)}
    {story.image ? <Suspense fallback={null}><Artwork imageUrl={story.image} width={width} /></Suspense> : <>
      <Slab position={[0, 5.6, .05]} size={[width, 5.2, .1]} material="stone" color="#e7dfcf" />
      <Label3D
        text={story.quote.length > 190 ? `${story.quote.slice(0, 190).trimEnd()}…` : story.quote}
        position={[0, 5.6, .13]} size={.22} maxWidth={width - .5} color="#263e4b"
      />
    </>}
    <Slab position={[0, .95, .65]} size={[width + .5, 1.5, 1.5]} material="stone" color="#d5ccbc" />
    <Label3D text={story.name} position={[0, 2.35, .2]} size={.3} maxWidth={width} color="#243b49" />
    <Label3D text={story.topic ?? story.destination} position={[0, 1.95, .2]} size={.2} maxWidth={width} color="#526572" />
    <LightStrip position={[0, 8.9, .25]} size={[width + .4, .035, .08]} color="#ffe2ae" intensity={1.6} />
  </group>;
}

function GallerySpotlight({ side }: { side: number }) {
  const target = useMemo(() => {
    const object = new Object3D();
    object.position.set(side * 14, 5, 0);
    return object;
  }, [side]);
  return <>
    <primitive object={target} />
    
  </>;
}

function RecognitionPanel({ imageUrl, x }: { imageUrl: string; x: number }) {
  return <group position={[x, 0, -15]}>
    <Slab position={[0, 5.6, 0]} size={[4.7, 6, .22]} material="metal" />
    <Slab position={[0, 5.6, .12]} size={[4.4, 5.7, .04]} material="navy" />
    <Suspense fallback={null}><Artwork imageUrl={imageUrl} width={4.2} /></Suspense>
    <Label3D text="Pearson recognition" position={[0, 2.2, .2]} size={.27} maxWidth={4.4} color="#334c5c" />
    <LightStrip position={[0, 8.7, .15]} size={[4.5, .04, .06]} color="#ffe2ae" intensity={1.4} />
  </group>;
}

export default function SuccessGallery({ onStory }: { onStory: (id: string) => void }) {
  const approvedStories = studentStories.filter(story => story.approved);
  const rows = Math.max(3, Math.ceil(approvedStories.length / 2));
  const spacing = 27 / rows;
  const artworkWidth = Math.max(.6, Math.min(4.2, spacing - 1.2));

  return <group position={[0, 0, -192]}>
    <RoomShell width={32} depth={36} height={13} tone="light" ceiling={false}/><Vault width={32} height={16} color="#cec2ac"/>{[-14,0,14].map(z=><Arcade key={z} position={[0,0,z]} width={31} height={16.2} color="#c3b699"/>)}
    {/* Rails and wall bays are architecture, never empty testimonials. */}
    {[-1, 1].map(side => <group key={side}>
      <Slab position={[side * 14.5, 10.8, 0]} size={[.12, .16, 29]} material="metal" />
      <LightStrip position={[side * 14.3, 11.7, 0]} size={[.06, .05, 30]} color="#ffe6be" intensity={1.5} />
      {[-10, 0, 10].map(z => <group key={z}>
        <Slab position={[side * 15.1, 5.8, z]} size={[.2, 9.3, .18]} material="stone" color="#c8bfae" />
        <mesh position={[side * 13.8, 10.5, z]} rotation={[0, 0, side * .45]}>
          <cylinderGeometry args={[.15, .21, .48, 12]} />
          <meshStandardMaterial color="#36434a" metalness={.7} roughness={.26} />
        </mesh>
      </group>)}
      {[5, -7].map(z => <group key={z} position={[side * 8.8, 0, z]}>
        <Slab position={[0, 1.1, 0]} size={[2.3, .3, 5]} material="wood" radius={.1} />
        {[-1.6, 1.6].map(end => <Slab key={end} position={[0, .55, end]} size={[1.8, .85, .2]} material="metal" />)}
      </group>)}
      <Planter position={[side * 12, 0, 14]} scale={.9} />
    </group>)}
    <group position={[-10, 0, -14]}>
      <Slab position={[0, 5.3, -.2]} size={[8.5, 4, .22]} material="stone" color="#e1d8c7" />
      <Label3D text="Student perspectives" position={[0, 5.8, 0]} size={.48} color="#223b4b" maxWidth={7.5} />
      <Label3D text="Stories shared with permission" position={[0, 4.7, 0]} size={.25} color="#63717a" maxWidth={7.5} />
      <LightStrip position={[0, 7.5, .1]} size={[7.8, .04, .06]} color="#ffe2ae" intensity={1.4} />
    </group>
    {approvedStories.map((story, index) => {
      const side = index % 2 === 0 ? -1 : 1;
      return <group key={story.id} position={[side * 14.6, 0, 11 - Math.floor(index / 2) * spacing]} rotation={[0, -side * Math.PI / 2, 0]}>
        <ExhibitionBay story={story} width={artworkWidth} onStory={onStory} />
      </group>;
    })}
    <Pendant position={[-8.8, 9.7, 5]} radius={.8} />
    <Pendant position={[8.8, 9.7, -7]} radius={.8} />
    <RecognitionPanel imageUrl="/brand/pearson-top-achiever-trophies.webp" x={7.5} />
    <RecognitionPanel imageUrl="/brand/pearson-award-ceremony.webp" x={12.8} />
    <GallerySpotlight side={-1} />
    <GallerySpotlight side={1} />
  </group>;
}
