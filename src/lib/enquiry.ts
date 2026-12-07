export const levels = ['Undergraduate', 'Postgraduate', 'Vocational / diploma', 'Not sure yet'] as const;
export type Enquiry = { name:string; email:string; destination:string; level:string; subject:string; message:string; preferredDate:string; consent:boolean; website:string };
export type EnquiryResult = { ok:true; data:Enquiry } | { ok:false; error:string };
const destinations = ['United Kingdom','Australia','Canada','United States','Germany','New Zealand','Undecided'];
export function validateEnquiry(value:unknown): EnquiryResult {
  if (!value || typeof value!=='object' || Array.isArray(value)) return {ok:false,error:'Please check the enquiry fields.'};
  const input=value as Record<string,unknown>;
  const string=(key:string,max:number)=>typeof input[key]==='string'?(input[key] as string).trim().slice(0,max+1):'';
  const data:Enquiry={name:string('name',100),email:string('email',254),destination:string('destination',60),level:string('level',40),subject:string('subject',150),message:string('message',3000),preferredDate:string('preferredDate',10),consent:input.consent===true,website:string('website',100)};
  if(data.name.length<2||data.name.length>100)return {ok:false,error:'Enter a name between 2 and 100 characters.'};
  if(data.email.length>254||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email))return {ok:false,error:'Enter a valid email address.'};
  if(!destinations.includes(data.destination))return {ok:false,error:'Choose a study destination.'};
  if(!(levels as readonly string[]).includes(data.level))return {ok:false,error:'Choose a study level.'};
  if(data.subject.length>150||data.message.length>3000)return {ok:false,error:'Keep your subject under 150 characters and message under 3,000.'};
  if(data.preferredDate){const date=new Date(`${data.preferredDate}T23:59:59Z`);if(!/^\d{4}-\d{2}-\d{2}$/.test(data.preferredDate)||!Number.isFinite(+date)||date.toISOString().slice(0,10)!==data.preferredDate||+date<Date.now())return {ok:false,error:'Choose a valid preferred date today or in the future.'};}
  if(!data.consent)return {ok:false,error:'Please agree to being contacted about this enquiry.'};
  return {ok:true,data};
}

type HandlerConfig = { url?:string; secret?:string; fetcher?:typeof fetch; now?:()=>number };
export function createEnquiryHandler(config:HandlerConfig) {
  const attempts=new Map<string,{count:number;expires:number}>();
  const reply=(body:unknown,status=200)=>Response.json(body,{status,headers:{'Cache-Control':'no-store'}});
  return async function handle(request:Request):Promise<Response> {
    const origin=request.headers.get('origin');
    if(origin){
      let sameOrigin=false;
      try{const source=new URL(origin);const host=request.headers.get('host')??new URL(request.url).host;sameOrigin=['https:','http:'].includes(source.protocol)&&source.host.toLowerCase()===host.toLowerCase();}catch{}
      if(!sameOrigin)return reply({error:'Submit the enquiry from this website.'},403);
    }
    if(!request.headers.get('content-type')?.includes('application/json'))return reply({error:'Use a JSON enquiry.'},415);
    const ip=request.headers.get('x-forwarded-for')?.split(',')[0]?.trim()||'anonymous';
    const now=(config.now??Date.now)();
    const record=attempts.get(ip);
    if(record&&record.expires>now&&record.count>=5)return reply({error:'Please wait a few minutes before trying again.'},429);
    if(attempts.size>=1000){for(const [key,item] of attempts)if(item.expires<=now)attempts.delete(key);if(attempts.size>=1000)attempts.delete(attempts.keys().next().value!);}
    attempts.set(ip,{count:record&&record.expires>now?record.count+1:1,expires:record&&record.expires>now?record.expires:now+600000});
    const reader=request.body?.getReader();
    if(!reader)return reply({error:'The enquiry is empty.'},400);
    let length=0;const chunks:Uint8Array[]=[];
    while(true){const {done,value}=await reader.read();if(done)break;length+=value.byteLength;if(length>12000){await reader.cancel();return reply({error:'This enquiry is too long.'},413);}chunks.push(value);}
    let value:unknown;
    try{const bytes=new Uint8Array(length);let offset=0;for(const chunk of chunks){bytes.set(chunk,offset);offset+=chunk.length;}value=JSON.parse(new TextDecoder().decode(bytes));}catch{return reply({error:'The enquiry could not be read. Please try again.'},400);}
    if(value&&typeof value==='object'&&typeof (value as Record<string,unknown>).website==='string'&&(value as Record<string,unknown>).website)return reply({error:'The enquiry could not be submitted.'},400);
    const validated=validateEnquiry(value);
    if(!validated.ok)return reply({error:validated.error},400);
    let endpoint:URL;
    try{endpoint=new URL(config.url??'');if(endpoint.protocol!=='https:')throw new Error();}catch{return reply({error:'Online enquiries are not connected yet. You can save your brief and try again later.'},503);}
    try {
      const response=await (config.fetcher??fetch)(endpoint,{method:'POST',headers:{'Content-Type':'application/json',...(config.secret?{Authorization:`Bearer ${config.secret}`}:{})},body:JSON.stringify({type:'aecs.study-enquiry',submittedAt:new Date(now).toISOString(),enquiry:validated.data}),signal:AbortSignal.timeout(10000),redirect:'error'});
      if(!response.ok)throw new Error();
      return reply({ok:true,message:'Your enquiry has been sent. Your preferred date is a request, not a confirmed appointment.'});
    }catch{return reply({error:'The enquiry service could not accept your request. Save your brief and try again later.'},502);}
  };
}
