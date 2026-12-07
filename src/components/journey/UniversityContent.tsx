import { universities } from '@/lib/universities';
import { Arrow } from './Icons';
export default function UniversityContent({ selected }: { selected: string }) {
  const university=universities.find(u=>u.id===selected)??universities[0];
  return <><p className="panel-lead">{university.name}</p><p>{university.city}</p><p>Start with the programme that interests you, then check the requirements and full cost for your intended intake.</p><div className="resource-links">{[['Explore courses',university.courses],['Admission requirements',university.admissions],['Tuition & fees',university.fees]].map(([label,url])=><a key={label} href={url} target="_blank" rel="noopener noreferrer">{label}<Arrow diagonal/></a>)}</div><p className="content-note">Independent research resource. No AECS partnership, admission guarantee or scholarship offer is claimed. Course availability, tuition and entry requirements are set by the institution; use the official links for current details.</p></>;
}
