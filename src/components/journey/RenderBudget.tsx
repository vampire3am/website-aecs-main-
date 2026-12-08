import {useEffect,useRef} from 'react';
import {useFrame,useThree} from '@react-three/fiber';
import {adjustedPixelRatio,initialPixelRatio,percentile,type RenderQuality} from '@/lib/render-policy';

export default function RenderBudget({quality}:{quality:RenderQuality}) {
 const {gl,size,setDpr,invalidate}=useThree();
 const stats=useRef({frames:0,cpu:[] as number[],intervals:[] as number[],window:[] as number[],last:0,dpr:1,lastAdjustment:-Infinity,longTasks:0});
 useEffect(()=>{const dpr=initialPixelRatio(size.width,devicePixelRatio,quality,navigator.hardwareConcurrency);stats.current.dpr=dpr;stats.current.window=[];setDpr(dpr);invalidate();},[quality,size.width,setDpr,invalidate]);
 useEffect(()=>{
  if(!new URLSearchParams(location.search).has('profile'))return;
  const output=document.createElement('output');output.className='render-diagnostics';output.setAttribute('aria-label','Renderer diagnostics');document.body.append(output);
  let previous=0;let observer:PerformanceObserver|undefined;
  if(PerformanceObserver.supportedEntryTypes?.includes('longtask')){observer=new PerformanceObserver(list=>{stats.current.longTasks+=list.getEntries().length;});observer.observe({entryTypes:['longtask']});}
  const timer=setInterval(()=>{const s=stats.current;const heap=(performance as Performance&{memory?:{usedJSHeapSize:number}}).memory?.usedJSHeapSize;
   output.textContent=`frames/2s ${s.frames-previous} · calls ${gl.info.render.calls} · triangles ${gl.info.render.triangles}\nCPU submit p95 ${percentile(s.cpu,.95).toFixed(1)}ms · frame p95 ${percentile(s.intervals,.95).toFixed(1)}ms · DPR ${s.dpr.toFixed(2)}\ntextures ${gl.info.memory.textures} · geometries ${gl.info.memory.geometries} · shaders ${gl.info.programs?.length??0} · long tasks ${s.longTasks}${heap?' · JS '+Math.round(heap/1048576)+'MB':''}`;previous=s.frames;
  },2000);
  return()=>{clearInterval(timer);observer?.disconnect();output.remove();};
 },[gl]);
 // Own the single render pass so CPU submission timing excludes the demand loop's idle time.
 useFrame(({scene,camera})=>{
  const s=stats.current,now=performance.now(),gap=now-s.last;
  if(s.last&&gap<100){s.intervals.push(gap);s.window.push(gap);if(s.intervals.length>240)s.intervals.shift();}
  const begin=performance.now();gl.render(scene,camera);s.cpu.push(performance.now()-begin);if(s.cpu.length>240)s.cpu.shift();s.frames++;s.last=now;
  if(s.window.length>=120&&now-s.lastAdjustment>10000){const next=adjustedPixelRatio(s.dpr,s.window,quality);s.window=[];s.lastAdjustment=now;if(next!==s.dpr){s.dpr=next;setDpr(next);invalidate();}}
 },1);
 return null;
}
