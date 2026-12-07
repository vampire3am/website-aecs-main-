import { createEnquiryHandler } from '@/lib/enquiry';
export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
const handle = createEnquiryHandler({url:process.env.AECS_ENQUIRY_WEBHOOK_URL,secret:process.env.AECS_ENQUIRY_WEBHOOK_SECRET});
export async function POST(request:Request) { return handle(request); }
export async function GET() {
  let available=false;
  try{available=new URL(process.env.AECS_ENQUIRY_WEBHOOK_URL??'').protocol==='https:';}catch{}
  return Response.json({available},{headers:{'Cache-Control':'no-store'}});
}
