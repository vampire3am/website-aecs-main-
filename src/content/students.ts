export type StudentStory = {
  id:string;
  name:string;
  destination:string;
  institution?:string;
  image?:string;
  imageAlt?:string;
  quote:string;
  topic?:string;
  summary?:string;
  sourceUrl?:string;
  approved:true;
};
// Short excerpts from the public website supplied by AECS. No portrait or
// study-abroad outcome is inferred from a test-preparation review.
export const studentStories: StudentStory[] = [
 {id:'amisha-rijal',name:'Amisha Rijal',destination:'Kathmandu',topic:'PTE practice',quote:'Great place to practice PTE!',summary:'Describes a practice environment that helped her feel more prepared for the exam.',sourceUrl:'https://aecs-public.vercel.app/',approved:true},
 {id:'sagun-kc',name:'Sagun KC',destination:'Kathmandu',topic:'Duolingo English Test',quote:'very supportive',summary:'Describes clear staff guidance and a calm testing environment.',sourceUrl:'https://aecs-public.vercel.app/',approved:true},
 {id:'karlos-lama',name:'Karlos Lama',destination:'Kathmandu',topic:'IELTS date booking',quote:'smooth, clear, and stress-free',summary:'Describes assistance with booking an IELTS test date.',sourceUrl:'https://aecs-public.vercel.app/',approved:true},
];
