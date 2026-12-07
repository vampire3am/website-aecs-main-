import type { DestinationId } from './destinations';
export type University = { id:string; country:DestinationId; name:string; city:string; courses:string; admissions:string; fees:string };
export const universities: University[] = [
  {id:'bristol',country:'uk',name:'University of Bristol',city:'Bristol, United Kingdom',courses:'https://www.bristol.ac.uk/study/',admissions:'https://www.bristol.ac.uk/international/',fees:'https://www.bristol.ac.uk/students/support/finances/tuition-fees/'},
  {id:'melbourne',country:'au',name:'University of Melbourne',city:'Melbourne, Australia',courses:'https://study.unimelb.edu.au/find/',admissions:'https://study.unimelb.edu.au/how-to-apply',fees:'https://study.unimelb.edu.au/how-to-apply/fees'},
  {id:'ubc',country:'ca',name:'University of British Columbia',city:'Vancouver & Okanagan, Canada',courses:'https://you.ubc.ca/programs/',admissions:'https://you.ubc.ca/applying-ubc/',fees:'https://you.ubc.ca/financial-planning/tuition-fees/'},
  {id:'asu',country:'us',name:'Arizona State University',city:'Arizona, United States',courses:'https://degrees.apps.asu.edu/',admissions:'https://admission.asu.edu/international',fees:'https://tuition.asu.edu/'},
  {id:'tum',country:'de',name:'Technical University of Munich',city:'Munich, Germany',courses:'https://www.tum.de/en/studies/degree-programs',admissions:'https://www.tum.de/en/studies/application',fees:'https://www.tum.de/en/studies/fees'},
  {id:'auckland',country:'nz',name:'University of Auckland',city:'Auckland, New Zealand',courses:'https://www.auckland.ac.nz/en/study/study-options.html',admissions:'https://www.auckland.ac.nz/en/study/international-students.html',fees:'https://www.auckland.ac.nz/en/study/fees-and-money-matters.html'},
];
