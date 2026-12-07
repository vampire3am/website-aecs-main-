import Image from 'next/image';
import { studentStories } from '@/content/students';
export default function StudentContent({ selected }: { selected:string }) {
  const story=studentStories.find(s=>s.id===selected&&s.approved);
  if(story)return <><Image className="student-portrait" src={story.image} alt={story.imageAlt} width={480} height={600}/><blockquote className="student-quote">“{story.quote}”</blockquote><p>{story.name}<br/>{story.institution?`${story.institution} · `:''}{story.destination}</p></>;
  return <><p className="panel-lead">Stories, in students’ own words.</p><p>This gallery is reserved for genuine student photographs, experiences and achievements, shared with permission.</p><p>Approved stories have not been published yet. We will let the people who lived these journeys tell them.</p><p className="content-note">No student identities, testimonials or outcomes have been invented for this experience.</p></>;
}
