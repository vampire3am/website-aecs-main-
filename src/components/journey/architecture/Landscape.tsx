import { useEffect, useLayoutEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import BlockInstances from './BlockInstances';
import { Slab } from './InteriorKit';

function Grove(){
  const trunks=useRef<THREE.InstancedMesh>(null),crowns=useRef<THREE.InstancedMesh>(null);
  const foliage=useMemo(()=>{
    const g=new THREE.SphereGeometry(1,12,8),p=g.attributes.position;
    for(let i=0;i<p.count;i++){const n=1+Math.sin(p.getX(i)*7.3+p.getY(i)*5.7+p.getZ(i)*4.1)*.1;p.setXYZ(i,p.getX(i)*n,p.getY(i)*n,p.getZ(i)*n);}g.computeVertexNormals();return g;
  },[]);
  useEffect(()=>()=>foliage.dispose(),[foliage]);
  useLayoutEffect(()=>{
    if(!trunks.current||!crowns.current)return;const dummy=new THREE.Object3D();
    for(let i=0;i<28;i++){
      const x=(i%2?-1:1)*(23+i%3*2.7),z=21-Math.floor(i/2)*24,height=5.7+i%4*.8;
      dummy.position.set(x,height/2,z);dummy.scale.set(.32,height,.32);dummy.updateMatrix();trunks.current.setMatrixAt(i,dummy.matrix);
      for(let j=0;j<3;j++){
        dummy.position.set(x+Math.sin(j*2.3)*1.3,height-.5+j*.7,z+Math.cos(j*2.3)*.8);dummy.scale.set(2.1+j*.22,1.4+j*.3,1.9);dummy.rotation.set(.1*j,j*1.4,.1);dummy.updateMatrix();crowns.current.setMatrixAt(i*3+j,dummy.matrix);
      }
    }
    trunks.current.instanceMatrix.needsUpdate=true;crowns.current.instanceMatrix.needsUpdate=true;trunks.current.computeBoundingSphere();crowns.current.computeBoundingSphere();
  },[]);
  return <group><instancedMesh ref={trunks} args={[undefined,undefined,28]} castShadow><cylinderGeometry args={[.7,1,1,7]}/><meshStandardMaterial color="#6c6551" roughness={1}/></instancedMesh><instancedMesh ref={crowns} args={[foliage,undefined,84]} castShadow><meshStandardMaterial color="#657b5c" roughness={.92}/></instancedMesh></group>;
}

function Ridge({ side, distant = false }: { side: number; distant?: boolean }) {
  const geometry = useMemo(() => {
    const vertices: number[] = [], indices: number[] = [];
    for (let i = 0; i < 32; i++) {
      const z = 65 - i * 13, x = side * (distant ? 112 : 66), h = (distant ? 29 : 12) + Math.sin(i * 1.73) * 6 + Math.sin(i * .71) * 4;
      vertices.push(x, -1, z, x, h, z, x + side * 32, -1, z);
      if (i < 31) {const n = i * 3;indices.push(n, n + 1, n + 3, n + 1, n + 4, n + 3, n + 1, n + 2, n + 4, n + 2, n + 5, n + 4);}
    }
    const g = new THREE.BufferGeometry();g.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));g.setIndex(indices);g.computeVertexNormals();return g;
  }, [side, distant]);
  useEffect(() => () => geometry.dispose(), [geometry]);
  return <mesh geometry={geometry}><meshStandardMaterial color={distant ? '#66818c' : '#416164'} roughness={1} flatShading side={THREE.DoubleSide} /></mesh>;
}

export default function Landscape() {
  const buildings = useMemo(() => Array.from({ length: 34 }, (_, i) => ({ position: [(i % 2 ? -1 : 1) * (42 + (i % 4) * 5), 3 + (i % 5), 30 - Math.floor(i / 2) * 20] as [number, number, number], scale: [5 + i % 3, 6 + i % 5 * 2, 7] as [number, number, number] })), []);
  const planting = useMemo(() => Array.from({ length: 80 }, (_, i) => ({ position: [(i % 2 ? -1 : 1) * (22 + i % 4 * 1.2), .45 + i % 3 * .12, 32 - Math.floor(i / 2) * 7] as [number, number, number], scale: [.5 + i % 3 * .25, 1 + i % 4 * .3, 2.5] as [number, number, number] })), []);
  return <group>
    <Grove/>
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -.8, -120]} receiveShadow><planeGeometry args={[650, 650]} /><meshStandardMaterial color="#586b68" roughness={.94} /></mesh>
    <BlockInstances transforms={buildings} color="#869693" />
    <BlockInstances transforms={planting} color="#3d5850" />
    {[-1, 1].map(side => <group key={side}>
      <Ridge side={side} /><Ridge side={side} distant />
      <Slab position={[side * 25, -.1, -110]} size={[3, .9, 310]} color="#9f9d8b" />
      <Slab position={[side * 25, .4, -110]} size={[2.7, .1, 310]} color="#334f46" />
      <Slab position={[side * 31, -.5, -110]} size={[6, .1, 330]} color="#b9b29f" />
    </group>)}
  </group>;
}
