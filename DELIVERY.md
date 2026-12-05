# Greensolve delivery

## Implementation

Five complete pages: Home, About, Construction Project Management, Our Approach and Contact. Next.js App Router, TypeScript, Tailwind CSS, Motion and Lucide. Central company and business-line configuration. Only Construction Project Management is public. Proposed scope and engagement framework remain flagged for client approval.

Includes refined provisional SVG/PNG logo lockups and brandmarks, favicons, responsive local photography, glass navigation, accessible mobile dialog, consultation-topic disclosures, scroll-driven conceptual structure illustration, process timeline, swipe/drag gallery and a validated enquiry draft flow with an email endpoint ready for configuration.

## Local build checks — 5 December 2026

- `npm run lint`: passed, no warnings.
- `npm run typecheck`: passed.
- `npm run build`: passed; all five pages, API, robots, sitemap and Open Graph image generated successfully.
- `npm audit --omit=dev --audit-level=high`: zero known production dependency vulnerabilities.

## Browser and responsive checks

Seven Playwright tests passed locally (26.5 seconds) and against the deployed website (51.4 seconds). A further navigation regression test passed locally after adding the Next.js smooth-scroll routing attribute. Chromium only; no Safari/Firefox or physical-device testing is claimed.

- All five routes return HTTP 200, one H1 and valid internal destination routes; no client-side page errors observed.
- Axe automated WCAG A/AA checks: no reported violations across all five desktop pages. This is not a full manual accessibility certification or screen-reader audit.
- Five pages at nine widths: 320, 360, 375, 390, 430, 768, 1024, 1366 and 1920px. No document overflow, clipped headings or failed loaded images.
- Desktop and mobile screenshots reviewed for composition. Lazy-loading stock assets are labelled as illustrative, not client work.
- Mobile menu opens, closes with Escape and follows links.
- Project topics expand; navbar hides on downward scroll and returns upward.
- Gallery manual buttons and keyboard movement work; reduced motion disables autoplay, including preference changes after page load.
- Enquiry validation and actual local text download verified. The draft accurately says NOT SENT.
- API rejects invalid input, spam honeypot and unrelated origins. Valid input returns HTTP 503 with an honest message when delivery is unconfigured.

Better Design MCP principles and review calls were blocked by HTTP 402 `AGENT_QUOTA_EXHAUSTED`. No Better Design validation is claimed.

## Delivery dependencies

Email delivery is not configured and no real external email has been sent or delivery-tested. Configure an approved recipient, verified sender and Resend API key, then verify actual receipt. Real phone, email, WhatsApp, address, social profiles and exact legal name remain unconfirmed and are omitted from public controls. Provisional logo reconstruction, service discussion areas, engagement framework, canonical domain and geographic service area need client approval.

Previews are noindex by default. For public search launch, set the confirmed `NEXT_PUBLIC_SITE_URL` and `PUBLIC_LAUNCH=true`. This intentionally avoids publishing a guessed domain or location.

## GitHub and Vercel

Authorized GitHub repository: https://github.com/RonanJaeger721/Greensolve

Verified review URL: https://greensolve.vercel.app

Vercel project: greensolve (`prj_GTE6rpigJHwqE7qEcQQnoNUzFYYT`) under the connected team `ronannyaks92-9747s-projects`. Initial deployment `dpl_GLCw3Tdy5YxK6me2NkzxGFKEzJEh` reached READY, with implementation commit `d9d9054`. Vercel assigned the first deployment to the new project's production target; this is a client-review site with noindex enabled, not an approved commercial launch. The live homepage, service page, contact state, routes, responsive matrix and enquiry draft flow were inspected. The repository is linked for subsequent Git deployments.
