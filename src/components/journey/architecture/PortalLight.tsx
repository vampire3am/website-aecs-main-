import {useMemo,useRef} from 'react';
import {useFrame} from '@react-three/fiber';
import * as THREE from 'three';
export default function PortalLight({z}:{z:number}){
 const mesh=useRef<THREE.Mesh>(null);const material=useRef<THREE.ShaderMaterial>(null);const uniforms=useMemo(()=>({travel:{value:0}}),[]);
 useFrame(({camera})=>{if(material.current)material.current.uniforms.travel.value=Math.exp(-Math.pow((camera.position.z-(mesh.current?.matrixWorld.elements[14]??z))/5,2));});
 return <mesh ref={mesh} position={[0,4.8,z]}><planeGeometry args={[10.5,9.5]}/><shaderMaterial ref={material} uniforms={uniforms} transparent depthWrite={false} blending={THREE.AdditiveBlending} side={THREE.DoubleSide} vertexShader={'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}'} fragmentShader={'varying vec2 v;uniform float travel;void main(){vec2 p=abs(v-.5)*2.;float frame=pow(max(p.x,p.y),24.);float sweep=exp(-pow((v.y-(1.-travel))/.065,2.));float a=(frame*.13+sweep*frame*.5)*travel;gl_FragColor=vec4(.85,.65,.32,a);}'} /></mesh>;
}
