'use client';
import { useEffect, useState, type FormEvent } from 'react';
import { destinations } from '@/lib/destinations';
import { levels, validateEnquiry, type Enquiry } from '@/lib/enquiry';
import { Arrow } from './Icons';
import {contact} from '@/lib/site';
export default function ConsultationForm({ destination }: { destination:string }) {
  const [form,setForm]=useState<Enquiry>({name:'',email:'',destination,level:'Not sure yet',subject:'',message:'',preferredDate:'',consent:false,website:''});
  const [available,setAvailable]=useState<boolean|null>(null);
  const [pending,setPending]=useState(false);
  const [result,setResult]=useState<{kind:'error'|'success';text:string}|null>(null);
  const [saved,setSaved]=useState(false);
  useEffect(()=>{const controller=new AbortController();fetch('/api/enquiries',{signal:controller.signal}).then(r=>r.json()).then(data=>setAvailable(data.available===true)).catch(()=>{if(!controller.signal.aborted)setAvailable(false);});return()=>controller.abort();},[]);
  const update=(key:keyof Enquiry,value:string|boolean)=>{setForm(old=>({...old,[key]:value}));setResult(null);setSaved(false);};
  const save=()=>{
    const text=`AECS — My consultation brief\n\nName: ${form.name||'Not provided'}\nEmail: ${form.email||'Not provided'}\nDestination: ${form.destination}\nStudy level: ${form.level}\nSubject: ${form.subject||'Not decided'}\nPreferred date: ${form.preferredDate||'Not decided'}\n\nQuestions & goals\n${form.message||'Add the questions you want to discuss.'}\n\nThis is a personal planning document. No enquiry has been sent and no appointment is confirmed.\n`;
    const url=URL.createObjectURL(new Blob([text],{type:'text/plain;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download='AECS-my-consultation-brief.txt';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);setSaved(true);
  };
  const whatsappUrl=contact.whatsapp+'?text='+encodeURIComponent('Hello AECS, I would like a counselling consultation.\nName: '+form.name+'\nEmail: '+form.email+'\nDestination: '+form.destination+'\nStudy level: '+form.level+'\nSubject: '+form.subject+'\nPreferred date (UTC): '+(form.preferredDate||'To discuss')+'\nQuestions: '+form.message);
  const submit=async(e:FormEvent)=>{
    e.preventDefault();const validated=validateEnquiry(form);
    if(!validated.ok){setResult({kind:'error',text:validated.error});return;}
    if(available===false){window.open(whatsappUrl,'_blank','noopener,noreferrer');setResult({kind:'success',text:'Your request is prepared. Review and send it in WhatsApp. An appointment is confirmed only when AECS agrees a date and time.'});return;}
    setPending(true);setResult(null);
    try{const response=await fetch('/api/enquiries',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(form),signal:AbortSignal.timeout(15000)});const data=await response.json();setResult({kind:response.ok?'success':'error',text:response.ok?data.message:data.error});}catch{setResult({kind:'error',text:'Your enquiry could not be sent. Check your connection, save your brief and try again.'});}finally{setPending(false);}
  };
  return <><p className="panel-lead">Start with what matters to you.</p><p>Tell us what you would like to study and the questions on your mind. You can save your brief at any time.</p><form onSubmit={submit} className="enquiry-form" aria-label="Consultation enquiry">
    <div className="form-grid"><label>Your name<input name="name" autoComplete="name" required minLength={2} maxLength={100} value={form.name} onChange={e=>update('name',e.target.value)}/></label><label>Email address<input name="email" autoComplete="email" type="email" required maxLength={254} value={form.email} onChange={e=>update('email',e.target.value)}/></label><label>Study destination<select value={form.destination} onChange={e=>update('destination',e.target.value)}>{destinations.map(d=><option key={d.id}>{d.name}</option>)}<option>Undecided</option></select></label><label>Study level<select value={form.level} onChange={e=>update('level',e.target.value)}>{levels.map(l=><option key={l}>{l}</option>)}</select></label></div>
    <label>Course or subject <span>(optional)</span><input name="subject" maxLength={150} value={form.subject} onChange={e=>update('subject',e.target.value)}/></label>
    <label>Preferred consultation date, UTC <span>(optional)</span><input name="preferredDate" type="date" min={new Date().toISOString().slice(0,10)} value={form.preferredDate} onChange={e=>update('preferredDate',e.target.value)}/></label>
    <p className="field-help">Dates use the UTC calendar. A preferred date is a request; AECS must confirm the date, time and timezone.</p>
    <label>Your questions and goals <span>(optional)</span><textarea name="message" rows={4} maxLength={3000} value={form.message} onChange={e=>update('message',e.target.value)}/></label>
    <div className="honeypot" aria-hidden="true"><label>Website<input name="website" tabIndex={-1} autoComplete="off" value={form.website} onChange={e=>update('website',e.target.value)}/></label></div>
    <label className="consent-label"><input type="checkbox" checked={form.consent} onChange={e=>update('consent',e.target.checked)}/><span>I agree to be contacted about this enquiry. <a href="/privacy" target="_blank" rel="noopener noreferrer">Privacy information</a></span></label>
    {available===false&&<p className="form-notice">Send your brief to the AECS front desk through WhatsApp, or save a copy. Direct website delivery is not connected.</p>}
    {result&&<p className={`form-result ${result.kind}`} role={result.kind==='error'?'alert':'status'}>{result.text}</p>}
    <div className="form-actions"><button type="submit" className="primary-action" disabled={pending||available===null}>{pending?'Sending…':available===null?'Checking availability…':available===false?'Prepare WhatsApp request':'Send enquiry'}<Arrow/></button><button type="button" className="save-brief" onClick={save}>Save my brief<Arrow diagonal/></button></div>
    <a className="source-link" href={whatsappUrl} target="_blank" rel="noopener noreferrer">Review my request in WhatsApp<Arrow diagonal/></a>
    <p className="content-note">WhatsApp opens with your brief for you to review and send. This does not confirm an appointment.</p>
    {saved&&<p role="status" className="content-note">Your brief has been downloaded. No enquiry has been sent.</p>}
  </form></>;
}
