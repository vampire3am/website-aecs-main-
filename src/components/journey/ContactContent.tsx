import { contact } from '@/lib/site';
import { Arrow } from './Icons';
export default function ContactContent({ onEnquiry }: { onEnquiry:()=>void }) {
  const hasContact=contact.email||contact.phone||contact.address;
  return <><p className="panel-lead">A new chapter starts with a conversation.</p>{hasContact?<div className="resource-links">{contact.email&&<a href={`mailto:${contact.email}`}>{contact.email}<Arrow diagonal/></a>}{contact.phone&&<a href={`tel:${contact.phone.replace(/[^+\d]/g,'')}`}>{contact.phone}<Arrow diagonal/></a>}{contact.address&&<p>{contact.address}</p>}</div>:<p>AECS’s direct contact details have not been published yet. You can still prepare and save your consultation brief.</p>}<button className="primary-action" onClick={onEnquiry}>Prepare an enquiry<Arrow/></button>{contact.bookingUrl&&<a className="source-link" href={contact.bookingUrl} target="_blank" rel="noopener noreferrer">Choose an appointment<Arrow diagonal/></a>}<p className="content-note">A consultation request is confirmed only when AECS agrees a date and time with you.</p><a href="/privacy" className="privacy-link" target="_blank" rel="noopener noreferrer">Privacy information</a></>;
}
