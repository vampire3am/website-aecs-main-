import { useEffect, useMemo } from 'react';
import * as THREE from 'three';
import BlockInstances from './BlockInstances';
import { Slab, LightStrip } from './InteriorKit';

type Vec3 = [number, number, number];

export function ReceptionCounter(){
  const geometries=useMemo(()=>{
    const shape=new THREE.Shape();shape.moveTo(-4.1,-1.55);shape.lineTo(4.1,-1.55);shape.quadraticCurveTo(4.7,-1.55,4.7,-.95);shape.lineTo(4.7,1);shape.quadraticCurveTo(4.7,1.55,4.1,1.55);shape.lineTo(-4.1,1.55);shape.quadraticCurveTo(-4.7,1.55,-4.7,1);shape.lineTo(-4.7,-.95);shape.quadraticCurveTo(-4.7,-1.55,-4.1,-1.55);
    return [2.7,.16].map(depth=>new THREE.ExtrudeGeometry(shape,{depth,bevelEnabled:true,bevelSegments:3,bevelSize:.04,bevelThickness:.025,curveSegments:16}));
  },[]);
  useEffect(()=>()=>geometries.forEach(g=>g.dispose()),[geometries]);
  return <group><mesh geometry={geometries[0]} position={[0,.2,0]} rotation={[-Math.PI/2,0,0]} castShadow receiveShadow><meshStandardMaterial color="#cec2a9" roughness={.62}/></mesh><mesh geometry={geometries[1]} position={[0,2.91,0]} rotation={[-Math.PI/2,0,0]} scale={[1.04,1.1,1]} castShadow><meshStandardMaterial color="#123b50" roughness={.23} metalness={.35}/></mesh></group>;
}

/** An authored load-bearing arch, with a genuinely open centre. */
export function Arcade({ position = [0, 0, 0], width = 12, height = 13, depth = .45, color = '#d8cdb9' }: { position?: Vec3; width?: number; height?: number; depth?: number; color?: string }) {
  const geometry = useMemo(() => {
    const r = width / 2, spring = height - r, t = .32;
    const shape = new THREE.Shape();
    shape.moveTo(-r - t, 0); shape.lineTo(-r - t, spring);
    shape.absarc(0, spring, r + t, Math.PI, 0, true);
    shape.lineTo(r + t, 0); shape.lineTo(r - t, 0); shape.lineTo(r - t, spring);
    shape.absarc(0, spring, r - t, 0, Math.PI, false);
    shape.lineTo(-r + t, 0); shape.closePath();
    return new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: true, bevelSize: .045, bevelThickness: .04, bevelSegments: 2, curveSegments: 28 });
  }, [width, height, depth]);
  useEffect(() => () => geometry.dispose(), [geometry]);
  return <mesh geometry={geometry} position={position} castShadow receiveShadow><meshStandardMaterial color={color} roughness={.56} metalness={.12} /></mesh>;
}

export function Vault({ width = 30, depth = 34, height = 16, color = '#b8b3a7' }: { width?: number; depth?: number; height?: number; color?: string }) {
  const geometry = useMemo(() => {
    const positions: number[] = [], indices: number[] = [], segments = 32, radius = width / 2;
    for (let i = 0; i <= segments; i++) {
      const t = i / segments * Math.PI;
      for (const z of [-depth / 2, depth / 2]) positions.push(Math.cos(t) * radius, height - radius * .3 + Math.sin(t) * radius * .3, z);
      if (i < segments) { const j = i * 2; indices.push(j, j + 1, j + 2, j + 1, j + 3, j + 2); }
    }
    const g = new THREE.BufferGeometry();g.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));g.setIndex(indices);g.computeVertexNormals();return g;
  }, [width, depth, height]);
  useEffect(() => () => geometry.dispose(), [geometry]);
  return <mesh geometry={geometry} receiveShadow><meshStandardMaterial color={color} roughness={.72} side={THREE.DoubleSide} /></mesh>;
}

/** One draw call for all reeds rather than one mesh per architectural detail. */
export function Fluting({ position = [0, 0, 0], width = 10, height = 5, count = 42, color = '#967550', rotation = 0 }: { position?: Vec3; width?: number; height?: number; count?: number; color?: string; rotation?: number }) {
  const transforms = useMemo(() => Array.from({ length: count }, (_, i) => ({ position: [-width / 2 + i * width / (count - 1), height / 2, 0] as Vec3, scale: [.055, height, .09] as Vec3 })), [width, height, count]);
  return <group position={position} rotation={[0, rotation, 0]}><BlockInstances transforms={transforms} color={color} /></group>;
}

export function ContactShade({ position, size = [4, 3], opacity = .3 }: { position: Vec3; size?: [number, number]; opacity?: number }) {
  return <mesh position={position} rotation={[-Math.PI / 2, 0, 0]} renderOrder={1}>
    <planeGeometry args={size} /><shaderMaterial transparent depthWrite={false} uniforms={{ opacity: { value: opacity } }} vertexShader={'varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}'} fragmentShader={'varying vec2 vUv;uniform float opacity;void main(){float a=pow(max(0.,1.-length((vUv-.5)*2.)),2.);gl_FragColor=vec4(.025,.035,.04,a*opacity);}'} />
  </mesh>;
}

export function ReadingTable({ position = [0, 0, 0] }: { position?: Vec3 }) {
  return <group position={position}>
    <ContactShade position={[0, .028, 0]} size={[6, 4]} />
    <mesh position={[0, 1.7, 0]} castShadow><cylinderGeometry args={[1.8, 1.8, .16, 40]} /><meshStandardMaterial color="#d9c9af" roughness={.38} /></mesh>
    <mesh position={[0, .8, 0]} castShadow><cylinderGeometry args={[.65, .9, 1.6, 24]} /><meshStandardMaterial color="#5b665d" roughness={.65} /></mesh>
    <Slab position={[.4, 1.83, .2]} size={[1.1, .07, .8]} color="#ebe5d9" rotation={[0, .3, 0]} />
    <LightStrip position={[-.55, 2.5, -.2]} size={[.035, 1.25, .035]} color="#d5aa67" intensity={.4} />
  </group>;
}
