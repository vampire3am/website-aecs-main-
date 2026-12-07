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

- Original AECS logo, verified business contacts, staff, achievements and approved student stories were not supplied. The site uses plain company-name text and honest empty states.
- Institution links are independent research references, **not claimed AECS partnerships**. Current courses, requirements and fees remain on official institution pages.
- Consultation briefs download immediately. Sending stays unavailable until `AECS_ENQUIRY_WEBHOOK_URL` is configured. A success message appears only after the upstream service accepts the enquiry.
- Copy `.env.example` to `.env.local` for configuration. Keep webhook URLs and bearer tokens server-only. Public contact and booking fields must be verified before being added.
- The webhook accepts a POST JSON envelope `{ type, submittedAt, enquiry }`. Optional bearer authentication uses `AECS_ENQUIRY_WEBHOOK_SECRET`.
- A preferred consultation date uses the UTC calendar and does not confirm an appointment. A verified external booking URL can be configured separately.
- Approved student stories belong in `src/content/students.ts`, with consented local photographs in `public/students/`.

## Deployment

Deploy as a Node-capable Next.js application; the enquiry endpoint needs a server. Uploading this repository does not deploy a public website. Before launch, supply the original brand assets and approved content, connect and test real delivery, finalize the business privacy notice, and configure platform-level rate limiting. The built-in limiter is bounded and per process, not a distributed guarantee.

See `PROJECT_STATUS.md` for the implementation checkpoint and remaining launch dependencies.
