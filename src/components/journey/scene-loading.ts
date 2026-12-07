const loaders=[
 ()=>import('./environments/Headquarters'),
 ()=>import('./environments/Reception'),
 ()=>import('./environments/GlobeChamber'),
 ()=>import('./environments/UniversityGallery'),
 ()=>import('./environments/ConsultationRoom'),
 ()=>import('./environments/SuccessGallery'),
 ()=>import('./environments/FinalPortal'),
];
const loaded=new Map<number,Promise<unknown>>();
export function preloadScene(index:number){
 const safe=Math.max(0,Math.min(6,index));
 if(!loaded.has(safe))loaded.set(safe,loaders[safe]().catch(error=>{loaded.delete(safe);throw error;}));
 return loaded.get(safe)!;
}
export async function prepareJourney(from:number,to:number){
 const low=Math.max(0,Math.min(from,to)-1),high=Math.min(6,Math.max(from,to)+1);
 await Promise.all(Array.from({length:high-low+1},(_,i)=>preloadScene(low+i)));
}
export {loaders as sceneLoaders};
