export type Point3=[number,number,number];
// Every fourth point is the authored chapter composition. Intermediate points
// stay inside the clear central doorway, rather than cutting room corners.
export const cameraPoints:Point3[]=[
 [30,9.5,40],[13,8,27],[1,5.1,12],[0,4.4,-5],[0,4.6,-22],
 [1,4.4,-35],[0,4.5,-47],[0,5,-53],[0,6.2,-61],
 [-1,5.5,-74],[0,5,-86],[0,4.7,-93],[0,5,-101],
 [0,4.5,-115],[0,4.5,-126],[0,4.5,-133],[0,4.9,-141],
 [0,4.5,-154],[0,4.5,-166],[0,4.5,-173],[0,5,-181],
 [0,4.7,-194],[0,4.7,-206],[0,4.7,-213],[0,5.3,-223],
];
export const cameraTargets:Point3[]=[[-2,7,1],[2.5,4.8,-36],[1.4,7.1,-76],[3.5,4.5,-115],[3,3.8,-155],[1,5.2,-196],[0,6,-247]];
export function clampProgress(value:number){return Number.isFinite(value)?Math.max(0,Math.min(1,value)):0;}
export function mobileApproachBlend(value:number){const t=Math.max(0,Math.min(1,(clampProgress(value)-.02)/.09));return 1-t*t*(3-2*t);}
export function chapterForProgress(value:number){return Math.min(6,Math.round(clampProgress(value)*6));}
export function chapterAtCameraZ(z:number){return [-12,-54,-94,-134,-174,-214].filter(threshold=>z<=threshold).length;}
export function sceneRange(value:number):[number,number]{const chapter=clampProgress(value)*6;return [Math.max(0,Math.floor(chapter)-1),Math.min(6,Math.ceil(chapter)+1)];}
