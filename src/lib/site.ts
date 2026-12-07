const email=process.env.NEXT_PUBLIC_AECS_CONTACT_EMAIL?.trim()??'';
const phone=process.env.NEXT_PUBLIC_AECS_CONTACT_PHONE?.trim()??'';
const booking=process.env.NEXT_PUBLIC_AECS_BOOKING_URL?.trim()??'';
let bookingUrl='';
try{const url=new URL(booking);if(url.protocol==='https:')bookingUrl=url.href;}catch{}
export const contact={
  email:/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)?email:'',
  phone:/^\+?[\d\s()-]{6,30}$/.test(phone)?phone:'',
  address:process.env.NEXT_PUBLIC_AECS_ADDRESS?.trim()??'',
  bookingUrl,
};
