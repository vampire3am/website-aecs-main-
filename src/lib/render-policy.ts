export type RenderQuality = 'auto' | 'high' | 'low';
export function initialPixelRatio(width:number, deviceRatio:number, quality:RenderQuality, cores=8) {
  const ceiling=quality==='high'?(width<760?1.2:1.5):quality==='low'?.75:cores<=4?.85:width<760?1:1.25;
  return Math.max(.65,Math.min(deviceRatio,ceiling));
}
// Only sustained motion samples count: a demand renderer's idle gap is not a slow frame.
export function adjustedPixelRatio(current:number, samples:number[], quality:RenderQuality) {
  if(quality!=='auto'||samples.length<90)return current;
  const moving=samples.filter(ms=>ms>0&&ms<100);
  if(moving.length<80)return current;
  const mean=moving.reduce((a,b)=>a+b,0)/moving.length;
  return mean>29?Math.max(.7,Math.round((current-.15)*100)/100):current;
}
export function percentile(values:number[], proportion:number) {
  if(!values.length)return 0;
  const sorted=[...values].sort((a,b)=>a-b);
  return sorted[Math.min(sorted.length-1,Math.floor((sorted.length-1)*proportion))];
}
