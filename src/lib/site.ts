const email=process.env.NEXT_PUBLIC_AECS_CONTACT_EMAIL?.trim()||'info@aecsnepal.com';
const phone=process.env.NEXT_PUBLIC_AECS_CONTACT_PHONE?.trim()||'+977 970-451-8337';
const booking=process.env.NEXT_PUBLIC_AECS_BOOKING_URL?.trim()||'https://aecs-public.vercel.app/book';
let bookingUrl='';
try{const url=new URL(booking);if(url.protocol==='https:')bookingUrl=url.href;}catch{}
export const contact={
  email:/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)?email:'',
  phone:/^\+?[\d\s()-]{6,30}$/.test(phone)?phone:'',
  address:process.env.NEXT_PUBLIC_AECS_ADDRESS?.trim()||'Adwait Marga, Purano Buspark, Bagbazar, Kathmandu',
  whatsapp:'https://wa.me/9779704518337',
  map:'https://maps.app.goo.gl/UjLWJpuLMvZbQV4JA',
  hours:'Sunday–Friday 06:30–19:00 · Saturday 08:00–14:00',
  bookingUrl,
  // Linked by the official AECS website supplied by the user; checked 7 December 2026.
  social:[{name:'Instagram',url:'https://www.instagram.com/abroadeducation.np/'},{name:'TikTok',url:'https://www.tiktok.com/@aecsnepal'}],
};
