'use client';
import { lazy, Suspense, useEffect, useMemo, useRef, type MutableRefObject } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment, useProgress } from '@react-three/drei';
import * as THREE from 'three';
import Headquarters from './environments/Headquarters';
import Reception from './environments/Reception';
import { chapters } from '@/lib/chapters';
import type { DestinationId } from '@/lib/destinations';
const GlobeChamber = lazy(() => import('./environments/GlobeChamber'));
const UniversityGallery = lazy(() => import('./environments/UniversityGallery'));
const ConsultationRoom = lazy(() => import('./environments/ConsultationRoom'));
const SuccessGallery = lazy(() => import('./environments/SuccessGallery'));
const FinalPortal = lazy(() => import('./environments/FinalPortal'));

export type WorldProps = { progress: MutableRefObject<number>; active: number; onReady: () => void; onProgress: (value: number) => void; onSelect: (section: string) => void; selected: DestinationId; onCountry: (id: DestinationId) => void; turn: number; university:string; onUniversity:(id:string)=>void; onStory:(id:string)=>void; reset:number; onReturn:()=>void; onFailure:()=>void };
const points = [[28,13,44],[10,7,23],[1,4.5,9],[1,4.5,-8],[0,5,-19],[0,5,-30],[1,5,-42],[8,7,-49],[17,9,-54],[14,8,-65],[0,5,-78],[1,5,-90],[13,6,-96],[5,5,-109],[0,5,-122],[0,5,-132],[12,6,-137],[4,5,-148],[0,5,-161],[0,5,-173],[12,6,-177],[6,5,-188],[0,5,-200],[0,5,-210],[11,7,-216]].map(p=>new THREE.Vector3(...p));
const targets = [[-8,6.5,0],[-7,6,-32],[-5,8,-72],[-6,6,-112],[-5,4,-152],[-6,6,-192],[-4,7,-238]].map(p=>new THREE.Vector3(...p));
function CameraRig({ progress, reset }: Pick<WorldProps,'progress'|'reset'>) {
  const { camera, size } = useThree();
  const curve = useMemo(() => new THREE.CatmullRomCurve3(points), []);
  const target = useMemo(() => new THREE.Vector3(-8, 6.5, 0), []);
  const position = useMemo(() => new THREE.Vector3(), []);
  useEffect(()=>{camera.position.copy(points[0]);},[camera,reset]);
  useFrame((state, delta) => {
    curve.getPoint(progress.current, position);
    const chapter = progress.current * (chapters.length-1), lower=Math.min(Math.floor(chapter), targets.length-1);
    target.copy(targets[lower]).lerp(targets[Math.min(lower+1,targets.length-1)],chapter-lower);
    if (size.width < 760) { position.x += 9; position.y += 4; position.z += 12; }
    const drift = Math.min(.2, size.width / 10000);
    position.x += state.pointer.x * drift;
    camera.position.lerp(position, 1 - Math.exp(-delta * 4));
    camera.lookAt(target);
  });
  return null;
}
function LoadReporter({ onProgress }: Pick<WorldProps,'onProgress'>) {
  const { progress } = useProgress();
  useEffect(() => onProgress(progress), [progress, onProgress]);
  return null;
}
function Ready({ onReady }: Pick<WorldProps,'onReady'>) {
  const sent = useRef(false);
  useFrame(() => { if (!sent.current) { sent.current = true; onReady(); } });
  return null;
}
function ContextGuard({onFailure}:Pick<WorldProps,'onFailure'>){
  const {gl}=useThree();
  useEffect(()=>{const lost=(e:Event)=>{e.preventDefault();onFailure();};gl.domElement.addEventListener('webglcontextlost',lost);return()=>gl.domElement.removeEventListener('webglcontextlost',lost);},[gl,onFailure]);
  return null;
}
export function Stone({ position, scale, color = '#dbe5e9' }: { position: [number,number,number]; scale: [number,number,number]; color?: string }) {
  return <mesh position={position} scale={scale} castShadow receiveShadow><boxGeometry/><meshStandardMaterial color={color} roughness={.32} metalness={.2}/></mesh>;
}
export default function World(props: WorldProps) {
  const { active } = props;
  return <Canvas camera={{ position: [28,13,44], fov: 44, near: .1, far: 180 }} dpr={[1,1.5]} shadows={{type:THREE.PCFShadowMap}} gl={{ antialias: true, alpha: false, powerPreference: 'high-performance' }} onCreated={({ gl }) => { gl.setClearColor('#071a30'); gl.toneMapping = THREE.ACESFilmicToneMapping; gl.toneMappingExposure = 1.15; }} fallback={null}>
    <color attach="background" args={['#071a30']}/><fog attach="fog" args={['#071a30',45,130]}/>
    <ambientLight intensity={.8} color="#b8d9ff"/><hemisphereLight args={['#c5ddff','#193456',2]}/>
    <directionalLight position={[12,30,14]} intensity={3.5} color="#fff5e5" castShadow shadow-mapSize={[1024,1024]} shadow-camera-left={-35} shadow-camera-right={35} shadow-camera-top={35} shadow-camera-bottom={-35} shadow-normalBias={.05}/>
    <directionalLight position={[-20,12,-15]} intensity={2.5} color="#6ba6e5"/>
    <Suspense fallback={null}>
      <Environment resolution={128}><group><mesh position={[0,15,10]} scale={[45,10,1]}><planeGeometry/><meshBasicMaterial color="#e2ecff" toneMapped={false}/></mesh><mesh position={[-20,4,0]} rotation={[0,Math.PI/2,0]} scale={[20,10,1]}><planeGeometry/><meshBasicMaterial color="#728fb5" toneMapped={false}/></mesh></group></Environment>
      <mesh rotation={[-Math.PI/2,0,0]} position={[0,-.3,-90]} receiveShadow><planeGeometry args={[600,600]}/><meshStandardMaterial color="#092b46" roughness={.23} metalness={.65}/></mesh>
      {active < 2 && <Headquarters />}
      {active < 3 && <Reception onSelect={props.onSelect}/>}
      {active >= 1 && active <= 3 && <Suspense fallback={null}><GlobeChamber selected={props.selected} onCountry={props.onCountry} turn={props.turn}/></Suspense>}
      {active >= 2 && active <= 4 && <Suspense fallback={null}><UniversityGallery selected={props.university} onUniversity={props.onUniversity}/></Suspense>}
      {active >= 3 && active <= 5 && <Suspense fallback={null}><ConsultationRoom/></Suspense>}
      {active >= 4 && <Suspense fallback={null}><SuccessGallery onStory={props.onStory}/></Suspense>}
      {active >= 5 && <Suspense fallback={null}><FinalPortal onReturn={props.onReturn}/></Suspense>}
      <Stone position={[0,-.05,-16]} scale={[9,.1,280]} color="#24485d"/>
      {[-1,1].map(side=><mesh key={side} position={[side*4.3,.02,-110]}><boxGeometry args={[.035,.025,240]}/><meshStandardMaterial color="#f28a00" emissive="#f28a00" emissiveIntensity={1.3}/></mesh>)}
      <CameraRig progress={props.progress} reset={props.reset}/><Ready onReady={props.onReady}/>
    </Suspense>
    <LoadReporter onProgress={props.onProgress}/>
    <ContextGuard onFailure={props.onFailure}/>
  </Canvas>;
}
