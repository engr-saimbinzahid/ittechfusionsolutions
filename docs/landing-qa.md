# Homepage verification

Verified in Google Chrome against the production server on 10 December 2026. The development preview runs on port 3000.

| Check | Result |
| --- | --- |
| npm run lint | Passed |
| npx tsc --noEmit | Passed under the repository's strict configuration |
| npm run build | Passed, with the homepage generated as static HTML |
| Browser widths | 1920, 1440, 1280, 1024, 768, 390 and 375 CSS pixels. No horizontal overflow. |
| Interactions | Verified service and training CTA destinations, category switching and pressed state. Mobile navigation opened, navigated, closed on Escape and restored focus. |
| Accessibility | Skip link received first keyboard focus. Reduced-motion mode displayed the final card state. Axe reported zero violations for its WCAG A/AA checks at 1440 and 390. A manual screen-reader session was outside this pass. |
| Rendering | All page images loaded, internal anchor targets existed, and Chrome reported no console errors, uncaught page errors, HTTP failures or failed requests during the interaction checks. Rendering succeeded with WebGL disabled. |
| External destinations | Checked the client’s course, service, quote, workshop, diploma, portfolio, package and partner pages. Email, phone and WhatsApp actions use the contact details from the legacy site. No inquiry was submitted. |

Desktop and mobile screenshots are in artifacts/landing-qa. The final pass uses the production build so developer controls do not appear in the screenshots. The repository has no test script. The responsive and interaction checks ran through Playwright against the installed Chrome browser.

The Impeccable review covered keyboard access, contrast, motion, responsive layout, performance and implementation integrity. The first rendered pass exposed wrapping in the compact header. The revised layout uses a mobile menu and moves quotation access into the page content. The server projects the particle ring. Client-side JavaScript handles the menu, entry motion and solution selection.

## Scroll and ambient motion

Chrome checks against the production build at 1440, 768 and 390 px confirmed closed, intermediate and open lid transforms, and returned to the closed position when scrolling back. The base stays fixed. The delivery tiles settle in document order. The dotted ring, contact waves and footer light animate while visible. The ring pauses after scrolling away. Changing the operating-system motion preference in the open page restores the open laptop, settled tiles and static ambient artwork.

The laptop filmstrip shows three scroll positions with standard motion on the top row and reduced motion below. It was captured in Chrome with Playwright because Impeccable's finite-duration recorder rejected the page's continuous ambient loops. The seven-width regression pass, lint, strict TypeScript check and production build also passed.

## Header refinement

On 10 December 2026, Chrome checks at 1440 × 900 and 390 × 844 verified the transparent user-provided logo, centered offer fade, and compact mobile layout. The offer pauses on hover or keyboard focus, remains static for reduced-motion users, and hides after scrolling while the navigation stays visible. At 390 px, document width matched the viewport. Captures: `artifacts/landing-qa/header-desktop-production.png` and `artifacts/landing-qa/header-mobile-production.png`.
