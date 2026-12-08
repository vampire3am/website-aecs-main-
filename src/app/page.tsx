import Journey from '@/components/journey/Journey';
import {contact} from '@/lib/site';
export default function Home() {
  const organisation={'@context':'https://schema.org','@type':'Organization',name:'Abroad Education Consultancy Services',alternateName:'AECS',url:'https://aecs-infinite-journey.vercel.app',logo:'https://aecs-infinite-journey.vercel.app/brand/aecs-logo.png',email:contact.email,telephone:contact.phone,address:contact.address,sameAs:contact.social.map(item=>item.url)};
  return <><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(organisation).replace(/</g,'\\u003c')}}/><Journey /></>;
}
