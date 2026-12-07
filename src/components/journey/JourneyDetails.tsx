'use client';
import dynamic from 'next/dynamic';
import { destinations, type DestinationId } from '@/lib/destinations';
import DetailPanel from './DetailPanel';
import AECSContent from './AECSContent';
import UniversityContent from './UniversityContent';
import StudentContent from './StudentContent';
import { Arrow } from './Icons';
import ContactContent from './ContactContent';
const ConsultationForm=dynamic(()=>import('./ConsultationForm'),{loading:()=> <p role="status">Preparing your consultation form…</p>});
type Props={panel:string;country:DestinationId;university:string;story:string;onClose:()=>void;onPanel:(panel:string)=>void;onGo:(index:number)=>void};
export default function JourneyDetails({panel,country,university,story,onClose,onPanel,onGo}:Props){
  const destination=destinations.find(d=>d.id===country)!;
  const titles:Record<string,string>={consultation:'Let’s talk about you.',services:'Make the conversation count.',university:'A place to grow.',destination:destination.name,about:'Meet AECS.',team:'People behind the journey.',achievements:'Achievements.',stories:'Journeys worth sharing.',contact:'Your next chapter.'};
  return <DetailPanel title={titles[panel]??'Your next chapter.'} onClose={onClose}>
    {panel==='contact'&&<ContactContent onEnquiry={()=>onPanel('consultation')}/>}
    {panel==='consultation'?<ConsultationForm destination={destination.name}/>:panel==='stories'?<StudentContent selected={story}/>:panel==='services'?<><p className="panel-lead">A few good questions can change your direction.</p><ol className="editorial-list"><li><span>Your goals</span>What do you want to learn, and where do you want it to take you?</li><li><span>Your options</span>Which destinations, courses and institutions fit your background?</li><li><span>Your application</span>What documents, entry requirements and deadlines need attention?</li><li><span>Your plan</span>What costs and practical steps should you research before deciding?</li></ol><button className="primary-action" onClick={()=>onPanel('consultation')}>Prepare my brief<Arrow/></button></>:panel==='university'?<UniversityContent selected={university}/>:panel==='destination'?<><p className="panel-lead">{destination.focus}</p><p>{destination.description}</p><h3>Questions worth asking</h3><ul className="question-list">{destination.questions.map(q=><li key={q}>{q}</li>)}</ul><a className="source-link" href={destination.url} target="_blank" rel="noopener noreferrer">Visit the official study guide<Arrow diagonal/></a><p className="content-note">Source: {destination.source}. Check current course requirements, costs and application rules directly with the institution and the relevant authorities.</p><button className="primary-action" onClick={()=>{onClose();onGo(3);}}>Explore institutions<Arrow/></button></>:panel==='contact'?null:<AECSContent section={panel}/>}
  </DetailPanel>;
}
