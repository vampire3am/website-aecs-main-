import * as THREE from 'three';

export const unitBlock = new THREE.BoxGeometry();
const materials = new Map<string, THREE.Material>();
let grain: THREE.DataTexture | undefined;
function stoneGrain() {
  if(grain)return grain;
  const size=128, data=new Uint8Array(size*size*4);let seed=9147;
  for(let y=0;y<size;y++)for(let x=0;x<size;x++){
    seed=(Math.imul(seed,1664525)+1013904223)|0;
    const value=150+((seed>>>24)&31)+Math.round(Math.sin(x*.06+y*.12)*7),i=(y*size+x)*4;
    data[i]=data[i+1]=data[i+2]=value;data[i+3]=255;
  }
  grain=new THREE.DataTexture(data,size,size);grain.wrapS=grain.wrapT=THREE.RepeatWrapping;grain.repeat.set(4,4);grain.needsUpdate=true;return grain;
}
export function architecturalSurface(kind:string,color:string,roughness:number,metalness:number) {
  const key=kind+color;
  let surface=materials.get(key);
  if(!surface){
    surface=kind==='glass'?new THREE.MeshPhysicalMaterial({color,roughness,metalness,transparent:true,opacity:.2,clearcoat:.8,envMapIntensity:1.1}):new THREE.MeshStandardMaterial({color,roughness,metalness,envMapIntensity:kind==='metal'?1.25:.8,...(kind==='stone'||kind==='wood'?{bumpMap:stoneGrain(),bumpScale:kind==='wood'?.035:.045}:{})});
    materials.set(key,surface);
  }
  return surface;
}
