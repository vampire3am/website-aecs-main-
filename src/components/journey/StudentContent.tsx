import Image from 'next/image';
import { studentStories } from '@/content/students';
export default function StudentContent({ selected }: { selected:string }) {
  const story=studentStories.find(s=>s.id===selected&&s.approved)??studentStories.find(s=>s.approved);
  if(story)return <>{story.image&&<Image className="student-portrait" src={story.image} alt={story.imageAlt??story.name} width={480} height={600}/>}<p className="panel-lead">{story.topic}</p><blockquote className="student-quote">“{story.quote}”</blockquote><p>{story.summary}</p><p>{story.name}<br/>{story.institution?`${story.institution} · `:''}{story.destination}</p>{story.sourceUrl&&<a className="source-link" href={story.sourceUrl} target="_blank" rel="noopener noreferrer">Read the published AECS reviews</a>}<p className="content-note">Excerpt from the AECS website supplied for this project. This review describes exam support, not a university admission or visa outcome.</p></>;
  return <><p className="panel-lead">Stories, in students’ own words.</p><p>This gallery is reserved for genuine student photographs, experiences and achievements, shared with permission.</p><p>Approved stories have not been published yet. We will let the people who lived these journeys tell them.</p><p className="content-note">No student identities, testimonials or outcomes have been invented for this experience.</p></>;
}
