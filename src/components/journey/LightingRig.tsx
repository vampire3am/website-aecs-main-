import {useRef} from 'react';
import {useFrame} from '@react-three/fiber';
import * as THREE from 'three';
const stops=[40,-22,-61,-101,-141,-181,-223];
const warm=[[0,9,7],[7,8,-36],[6,12,-76],[0,10,-117],[7,8,-156],[-8,10,-195],[0,10,-244]];
const fill=[[-15,10,5],[-10,8,-30],[-10,11,-69],[-12,10,-106],[-9,8,-156],[10,10,-193],[10,9,-230]];
/** Fixed light counts keep the shader cache valid through every passage. */
export default function LightingRig(){
 const key=useRef<THREE.PointLight>(null),rim=useRef<THREE.PointLight>(null);
 useFrame(({camera})=>{
  let i=0;while(i<stops.length-2&&camera.position.z<stops[i+1])i++;
  const t=THREE.MathUtils.smoothstep(camera.position.z,stops[i+1],stops[i]);
  for(const [ref,profile] of [[key,warm],[rim,fill]] as const){if(ref.current){const a=profile[i],b=profile[i+1];ref.current.position.set(THREE.MathUtils.lerp(b[0],a[0],t),THREE.MathUtils.lerp(b[1],a[1],t),THREE.MathUtils.lerp(b[2],a[2],t));}}
 },-1);
 return <><pointLight ref={key} position={[0,9,7]} intensity={145} distance={36} color="#ffdeb0"/><pointLight ref={rim} position={[-15,10,5]} intensity={95} distance={38} color="#c0d9df"/></>;
}
