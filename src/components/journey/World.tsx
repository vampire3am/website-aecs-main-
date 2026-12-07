'use client';
import { lazy,Suspense,useEffect,useMemo,useRef,useState,type MutableRefObject,type ReactNode } from 'react';
import { Canvas,events,useFrame,useThree } from '@react-three/fiber';
import { Environment,Lightformer,useProgress,useTexture } from '@react-three/drei';
import * as THREE from 'three';
import Headquarters from './environments/Headquarters';
import Reception from './environments/Reception';
import Passages from './architecture/Passages';
import { cameraPoints,cameraTargets,clampProgress,mobileApproachBlend } from '@/lib/camera-path';
import {isSceneObjectVisible} from '@/lib/scene-events';
import { preloadScene,sceneLoaders } from './scene-loading';
import type { DestinationId } from '@/lib/destinations';
const GlobeChamber=lazy(sceneLoaders[2] as ()=>Promise<typeof import('./environments/GlobeChamber')>);
const UniversityGallery=lazy(sceneLoaders[3] as ()=>Promise<typeof import('./environments/UniversityGallery')>);
const ConsultationRoom=lazy(sceneLoaders[4] as ()=>Promise<typeof import('./environments/ConsultationRoom')>);
const SuccessGallery=lazy(sceneLoaders[5] as ()=>Promise<typeof import('./environments/SuccessGallery')>);
const FinalPortal=lazy(sceneLoaders[6] as ()=>Promise<typeof import('./environments/FinalPortal')>);
export type WorldProps={progress:MutableRefObject<number>;active:number;paused:boolean;onReady:()=>void;onProgress:(value:number)=>void;onSelect:(section:string)=>void;selected:DestinationId;onCountry:(id:DestinationId)=>void;turn:number;university:string;onUniversity:(id:string)=>void;onStory:(id:string)=>void;reset:number;onReturn:()=>void;onFailure:()=>void};
function CameraRig({progress,reset}:Pick<WorldProps,'progress'|'reset'>){
 const {camera,size,invalidate}=useThree();
 const path=useMemo(()=>new THREE.CatmullRomCurve3(cameraPoints.map(p=>new THREE.Vector3(...p)),false,'catmullrom',.12),[]);
 const gaze=useMemo(()=>new THREE.CatmullRomCurve3(cameraTargets.map(p=>new THREE.Vector3(...p)),false,'catmullrom',.15),[]);
 const position=useMemo(()=>new THREE.Vector3(),[]),target=useMemo(()=>new THREE.Vector3(),[]),currentTarget=useRef(new THREE.Vector3(...cameraTargets[0]));
 const value=useRef(progress.current);
 useEffect(()=>{value.current=clampProgress(progress.current);path.getPoint(value.current,position);camera.position.copy(position);gaze.getPoint(value.current,currentTarget.current);camera.lookAt(currentTarget.current);invalidate();},[reset,camera,path,gaze,position,progress,invalidate]);
 useFrame((state,delta)=>{
  value.current=THREE.MathUtils.damp(value.current,clampProgress(progress.current),5.5,Math.min(delta,.05));
  path.getPoint(value.current,position);gaze.getPoint(value.current,target);
  const phone=size.width<760;
  const approach=phone?mobileApproachBlend(value.current):0;position.x+=3*approach;position.z+=7*approach;
  position.x+=state.pointer.x*.045;
  const perspective=camera as THREE.PerspectiveCamera;
  const fov=phone?58:size.width<1100?51:46;
  if(Math.abs(perspective.fov-fov)>.01){perspective.fov=fov;perspective.updateProjectionMatrix();}
  camera.position.copy(position);currentTarget.current.lerp(target,1-Math.exp(-Math.min(delta,.05)*8));camera.lookAt(currentTarget.current);
  if(Math.abs(value.current-progress.current)>.00001||currentTarget.current.distanceToSquared(target)>.00001)invalidate();
 },-2);
 return null;
}
function SceneSlot({index,children}:{index:number;children:ReactNode}){
 const ref=useRef<THREE.Group>(null),visible=useRef<boolean|null>(null);
 useFrame(({camera,gl,invalidate})=>{
  const next=index===0?camera.position.z>-24:Math.abs(camera.position.z-(-32-(index-1)*40))<44;
  if(ref.current&&visible.current!==next){
   visible.current=next;ref.current.visible=next;
   gl.shadowMap.needsUpdate=true;invalidate();
  }
 },-1);
 return <group ref={ref}>{children}</group>;
}
function SceneWorld(props:WorldProps){
 const [through,setThrough]=useState(1);
 useEffect(()=>{useTexture.preload('/brand/aecs-logo.png');if(props.active>=3){useTexture.preload('/brand/pearson-top-achiever-trophies.webp');useTexture.preload('/brand/pearson-award-ceremony.webp');}},[props.active]);
 useEffect(()=>{let mounted=true;const next=Math.min(6,props.active+2);Promise.all(Array.from({length:next+1},(_,i)=>preloadScene(i))).then(()=>{if(mounted)setThrough(old=>Math.max(old,next));}).catch(props.onFailure);return()=>{mounted=false;};},[props.active,props.onFailure]);
 return <>
  <SceneSlot index={0}><Headquarters/></SceneSlot>
  <SceneSlot index={1}><Reception onSelect={props.onSelect}/></SceneSlot>
  {through>=2&&<SceneSlot index={2}><Suspense fallback={null}><GlobeChamber selected={props.selected} onCountry={props.onCountry} turn={props.turn} onExplore={()=>props.onSelect('destination')}/></Suspense></SceneSlot>}
  {through>=3&&<SceneSlot index={3}><Suspense fallback={null}><UniversityGallery selected={props.university} onUniversity={props.onUniversity}/></Suspense></SceneSlot>}
  {through>=4&&<SceneSlot index={4}><Suspense fallback={null}><ConsultationRoom/></Suspense></SceneSlot>}
  {through>=5&&<SceneSlot index={5}><Suspense fallback={null}><SuccessGallery onStory={props.onStory}/></Suspense></SceneSlot>}
  {through>=6&&<SceneSlot index={6}><Suspense fallback={null}><FinalPortal onReturn={props.onReturn} onContact={()=>props.onSelect('contact')}/></Suspense></SceneSlot>}
 </>;
}
function Runtime({onFailure,onReady,onProgress,paused}:Pick<WorldProps,'onFailure'|'onReady'|'onProgress'|'paused'>){
 const {gl,invalidate,setFrameloop}=useThree();const sent=useRef(false);
 useEffect(()=>{
  const sync=()=>{setFrameloop(paused||document.hidden?'never':'demand');if(!paused&&!document.hidden)invalidate();};
  const wake=()=>{if(!paused&&!document.hidden)invalidate();};
  sync();document.addEventListener('visibilitychange',sync);
  window.addEventListener('scroll',wake,{passive:true});window.addEventListener('pointermove',wake,{passive:true});
  return()=>{document.removeEventListener('visibilitychange',sync);window.removeEventListener('scroll',wake);window.removeEventListener('pointermove',wake);};
 },[paused,invalidate,setFrameloop]);
 useEffect(()=>{let frame=0;const report=(state:ReturnType<typeof useProgress.getState>)=>{cancelAnimationFrame(frame);frame=requestAnimationFrame(()=>onProgress(state.progress));};report(useProgress.getState());const unsubscribe=useProgress.subscribe(report);return()=>{unsubscribe();cancelAnimationFrame(frame);};},[onProgress]);
 useEffect(()=>{const lost=(event:Event)=>{event.preventDefault();onFailure();};gl.domElement.addEventListener('webglcontextlost',lost);return()=>gl.domElement.removeEventListener('webglcontextlost',lost);},[gl,onFailure]);
 useEffect(()=>{
  if(!new URLSearchParams(location.search).has('profile'))return;
  const output=document.createElement('output');output.setAttribute('aria-label','Renderer diagnostics');
  Object.assign(output.style,{position:'fixed',bottom:'80px',right:'12px',zIndex:'100',background:'#081b2d',color:'white',padding:'8px',font:'12px monospace'});
  document.body.append(output);let previous=gl.info.render.frame;
  const timer=setInterval(()=>{const frame=gl.info.render.frame;output.textContent='Rendered frames / 2s: '+(frame-previous)+' | draw calls: '+gl.info.render.calls+' | triangles: '+gl.info.render.triangles;previous=frame;},2000);
  return()=>{clearInterval(timer);output.remove();};
 },[gl]);
 useFrame(()=>{if(!sent.current){sent.current=true;onReady();}});
 return null;
}
export default function World(props:WorldProps){
 return <Canvas frameloop="demand" events={state=>({...events(state),filter:items=>items.filter(hit=>isSceneObjectVisible(hit.object))})} camera={{position:cameraPoints[0],fov:46,near:.15,far:135}} dpr={[.75,1]} shadows={{type:THREE.PCFShadowMap}} gl={{antialias:true,alpha:false,powerPreference:'high-performance'}} onCreated={({gl})=>{gl.setClearColor('#0a1c2b');gl.toneMapping=THREE.ACESFilmicToneMapping;gl.toneMappingExposure=1.1;gl.shadowMap.autoUpdate=false;gl.shadowMap.needsUpdate=true;}}>
  <color attach="background" args={['#0a1c2b']}/><fog attach="fog" args={['#0a1c2b',48,125]}/>
  <ambientLight intensity={.6} color="#b9d7ef"/><hemisphereLight args={['#d8e9f5','#314451',2.3]}/>
  <directionalLight position={[14,35,22]} intensity={3.3} color="#fff1dd" castShadow shadow-mapSize={[1024,1024]} shadow-camera-left={-42} shadow-camera-right={42} shadow-camera-top={40} shadow-camera-bottom={-40} shadow-normalBias={.05}/>
  <directionalLight position={[-18,15,-14]} intensity={1.8} color="#9ac9eb"/>
  <Suspense fallback={null}><Environment resolution={128} frames={1}>
   <Lightformer form="rect" intensity={2} color="#e4f1ff" position={[0,12,0]} rotation={[Math.PI/2,0,0]} scale={[28,65,1]}/>
   <Lightformer form="rect" intensity={1.7} color="#87b6d5" position={[-18,6,0]} rotation={[0,Math.PI/2,0]} scale={[60,8,1]}/>
   <Lightformer form="rect" intensity={2} color="#ffe3ba" position={[18,8,0]} rotation={[0,-Math.PI/2,0]} scale={[60,5,1]}/>
  </Environment></Suspense>
  <mesh rotation={[-Math.PI/2,0,0]} position={[0,-.7,-100]} receiveShadow><planeGeometry args={[450,450]}/><meshStandardMaterial color="#173247" roughness={.36} metalness={.35}/></mesh>
  <Passages/><SceneWorld {...props}/><CameraRig progress={props.progress} reset={props.reset}/><Runtime paused={props.paused} onFailure={props.onFailure} onReady={props.onReady} onProgress={props.onProgress}/>
 </Canvas>;
}
