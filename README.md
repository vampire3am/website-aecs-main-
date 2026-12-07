# AECS — The Infinite Global Journey

A continuous, scroll-driven education world built from scratch with Next.js, TypeScript, Three.js, React Three Fiber and Lenis.

## Run

Node.js 24 LTS recommended.

```sh
npm ci
npm run dev
```

```sh
npm run typecheck
npm test
npm run build
npm start
```

## The experience

One persistent renderer connects headquarters, reception, an interactive Earth, university research gallery, consultation room, student gallery and final return portal. Chapter navigation and content stay in accessible HTML. Reduced-motion preferences, simple view, bounded pixel ratio, instanced architecture and nearby environment loading provide lighter alternatives.

## Content and enquiries

- The user-provided AECS public website supplies the original logo, leadership portraits, contact details, published review excerpts and Pearson recognition photographs. These are attributed; no student portrait or overseas outcome is fabricated.
- Institution links are independent research references, **not claimed AECS partnerships**. Current courses, requirements and fees remain on official institution pages.
- Consultation briefs download immediately. A prepared WhatsApp message and the existing AECS counselling page provide working contact routes. Direct website sending stays unavailable until `AECS_ENQUIRY_WEBHOOK_URL` is configured; success is reported only after upstream acceptance.
- Copy `.env.example` to `.env.local` for configuration. Keep webhook URLs and bearer tokens server-only. Public contact and booking fields must be verified before being added.
- The webhook accepts a POST JSON envelope `{ type, submittedAt, enquiry }`. Optional bearer authentication uses `AECS_ENQUIRY_WEBHOOK_SECRET`.
- A preferred consultation date uses the UTC calendar and does not confirm an appointment. A verified external booking URL can be configured separately.
- Approved student stories belong in `src/content/students.ts`, with consented local photographs in `public/students/`.

## Deployment

Deploy as a Node-capable Next.js application; the enquiry endpoint needs a server. Uploading this repository does not deploy a public website. Before enabling direct enquiry delivery, connect and test the AECS receiver and configure platform-level rate limiting. The existing AECS counselling page and WhatsApp route are already linked. The built-in limiter is bounded and per process, not a distributed guarantee.

See `PROJECT_STATUS.md` for the implementation checkpoint and remaining launch dependencies.

Live production URL: https://aecs-infinite-journey.vercel.app . The architectural upgrade was deployed through the existing Samshad Vercel project. GitHub sync is pending restored authentication; see PROJECT_STATUS.md.
