# Greensolve — Sustainable Innovation

Five-page Next.js App Router / TypeScript website by Jaeger Media & Technologies (Pvt) Ltd.

## Run

Use Node.js 22 or newer. `npm ci`, then `npm run dev`. Production: `npm run lint`, `npm run typecheck`, `npm run build`, `npm start`.

## Content and client approval

The sole public business line is Construction Project Management. Company legal objects are not promoted as operating services. `src/config/company.ts` owns company information, navigation, business-line status, proposed services, the indicative engagement framework and image sources. All eight proposed service areas and the engagement framework require client scope approval. They are displayed as consultation topics and an indicative journey, not established technical capabilities or guarantees.

Future divisions require explicit approval, active launch status and public visibility. Do not add sectors from the major-object document to navigation or public routes. A new business line should be market assessed, approved and supplied with real content before a route is created. Hidden fields must never be serialized to client components.

Confirm before public launch:

- Exact legal company name and approved geographic service area.
- Approved service scope, responsibilities, proposed framework and any exclusions.
- Phone, email, WhatsApp, physical address and social profiles.
- Logo geometry, wordmark and palette. Supplied raster branding is retained at `public/brand/original-reference.jpeg`. Reconstructed vectors are provisional; a high-resolution/vector original is needed for final identity approval. Light/dark SVG and transparent PNG horizontal lockups and compact marks are supplied in `public/brand/`.
- Client-owned project photographs, permissions, credentials and any genuine project evidence, if available. No project portfolio, founder histories or achievements have been invented.
- Canonical domain and consent/retention wording for actual enquiry processing.

## Enquiry delivery

The form validates on client and server. With no delivery configuration it clearly says enquiries are not connected and offers a local text draft download. No fake submission or success message. Drafts are not stored by the server or in browser storage.

For email delivery, configure `RESEND_API_KEY`, `ENQUIRY_FROM` (a verified sender), and `ENQUIRY_TO` (the approved recipient) in Vercel. Do not commit credentials. The endpoint checks the request origin, body size, input schema and empty honeypot; its provider request has a timeout. Delivery succeeds only after Resend accepts the email and returns an ID. Provider acceptance is not a guarantee of inbox arrival. Test an authorized enquiry and verify receipt before enabling commercial use. Add a managed durable rate limiter or provider-supported anti-bot check before opening a high-traffic public submission endpoint.

`NEXT_PUBLIC_SITE_URL` sets canonical URLs and sitemap origins. Previews are noindex and robots-disallowed by default. Set `PUBLIC_LAUNCH=true` only after client approval and final business/domain configuration. No unverified country, address, registration number or certifications are used in structured data.

## Photography

Illustrative stock references, not Greensolve projects. Sources and license are recorded in ASSETS.md. Optimized WebP assets are local; Next Image provides responsive sizes. Original downloaded JPEGs are source assets. Run `node scripts/prepare-assets.mjs` to regenerate derivatives.

## Interaction and access

Native modal mobile navigation supports keyboard focus containment and Escape. Gallery supports touch swipes, mouse dragging, keyboard arrows, manual controls and pause; interaction pauses autoplay. Reduced motion disables autoplay and scroll-linked progression. Project discussion rows use native details/summary. The isometric SVG structure is a conceptual illustration, not a client project or engineering drawing.

## Deployment

Authorized GitHub destination: https://github.com/RonanJaeger721/Greensolve

Vercel preview should be deployed to the connected `ronannyaks92-9747s-projects` team. No existing Greensolve project was found during intake. See DELIVERY.md for the verified deployed URL and test evidence once available.
