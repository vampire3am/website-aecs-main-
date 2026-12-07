export type StudentStory = {
  id:string;
  name:string;
  destination:string;
  institution?:string;
  image:string; // Approved local asset under /students/.
  imageAlt:string;
  quote:string;
  approved:true;
};
// Populate only with approved photographs, identities and verbatim testimonials.
// An empty collection deliberately renders an honest editorial empty state.
export const studentStories: StudentStory[] = [];
