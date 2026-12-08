import { useLayoutEffect, useRef } from 'react';
import * as THREE from 'three';
type Transform={position:[number,number,number];scale:[number,number,number];rotation?:[number,number,number]};
export default function BlockInstances({ transforms, color='#d6e1e7' }: { transforms:Transform[];color?:string }) {
  const ref=useRef<THREE.InstancedMesh>(null);
  useLayoutEffect(()=>{if(!ref.current)return;const dummy=new THREE.Object3D();transforms.forEach((t,i)=>{dummy.position.set(...t.position);dummy.scale.set(...t.scale);dummy.rotation.set(...(t.rotation??[0,0,0] as [number,number,number]));dummy.updateMatrix();ref.current!.setMatrixAt(i,dummy.matrix);});ref.current.instanceMatrix.needsUpdate=true;ref.current.computeBoundingSphere();},[transforms]);
  return <instancedMesh ref={ref} args={[undefined,undefined,transforms.length]} castShadow receiveShadow><boxGeometry/><meshStandardMaterial color={color} roughness={.3} metalness={.25}/></instancedMesh>;
}
