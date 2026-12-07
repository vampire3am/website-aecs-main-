import { universities } from '@/lib/universities';
import { Arrow } from './Icons';
import {programmeResources} from '@/content/programmes';
export default function UniversityContent({ selected }: { selected: string }) {
  const university=universities.find(u=>u.id===selected)??universities[0];
  const programme=programmeResources[university.id];
  return <><p className="panel-lead">{university.name}</p><p>{university.city}</p><p>Start with the programme that interests you, then check the requirements and full cost for your intended intake.</p>{programme&&<><h3>A programme to explore</h3><a className="source-link" href={programme.url} target="_blank" rel="noopener noreferrer">{programme.name}<Arrow diagonal/></a><p className="content-note">Programme title checked against the official institution page on 7 December 2026. Open the course page for the current entry requirements, modules, fees and intake details.</p></>}<div className="resource-links">{[['Explore courses',university.courses],['Admission requirements',university.admissions],['Tuition & fees',university.fees]].map(([label,url])=><a key={label} href={url} target="_blank" rel="noopener noreferrer">{label}<Arrow diagonal/></a>)}</div><p className="content-note">Independent research resource. No AECS partnership, admission guarantee or scholarship offer is claimed. Course availability, tuition and entry requirements are set by the institution; use the official links for current details.</p></>;
}
