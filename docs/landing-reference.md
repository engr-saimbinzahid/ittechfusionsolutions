# Homepage design baseline

Use the 10 December 2026 Chrome capture of [CyberWarFare Labs](https://cyberwarfare.live/) as the primary visual reference for this homepage. The approved direction in the brief is a close design match. The earlier left-aligned photo hero with slide selectors missed that direction. Preserve the centered opening and visible three-card composition during future revisions.

## Comparison by section

| Area | Observed reference | TechFusion implementation and differences |
| --- | --- | --- |
| Top bar and navigation | Slim announcement above a floating dark capsule. Desktop navigation measured 54 px high. Mobile used a 58 px capsule and menu button. | Academy announcement, 54 px desktop capsule, 55 px mobile capsule, client emblem and project quote link. The navigation stays available on scroll. The announcement hides on smaller screens. |
| Opening | Full-height, near-black campaign artwork with centered uppercase heading, warm accent line, supporting copy and three offers. White buttons align along the card bottoms. The lower edge resembles torn paper. | Full-height desktop opening with client operations-center imagery, business name, legacy tagline and three pathways. Original irregular lower edge and cyan, violet and gold card accents. Desktop hero copy uses the client’s Outfit typeface. |
| Mobile opening | One offer per row, with the dark background continuing behind all three. | All three pathways stack and are readable without swiping. Each card links directly to a relevant destination. |
| Domain overview | Six domains flank a central circular illustration on a light ground. | Six engineering disciplines flank a slowly rotating, open-centered ring of projected dots. On phones the illustration moves above two columns of descriptions. |
| Lab feature | Large laptop to the left and a compact heading, description and dark CTA to the right. | Client training imagery inside a laptop frame whose lid opens with downward scrolling and closes on the way back. Course catalog, workshops and diplomas link to the public client site. |
| Pathway | Centered heading and an illustrated sequence of raised tiles. | Five numbered tiles enter in sequence as each row reaches the viewport. The sequence becomes a vertical list on phones. |
| Product explorer | Centered category controls above an illustrated two-column product feature. | Three selectable engineering offerings update the image, description, capabilities and action. Each selection is keyboard accessible. |
| Proof and testimonials | Numerical proof strip and review cards before the closing CTA. | Three audience cards link to packages, courses and partnerships. The client review API returned a placeholder, and the legacy counters do not establish verified metrics. No customer claims were added. |
| Closing section | Inset dark rounded banner with wave graphics and a white CTA, followed by grouped footer links. | Slow wave motion behind the inquiry action continues into a drifting blue-violet light across the footer. Contact details and links stay stationary. |
| Motion and utilities | Staged hero entrances, scroll reveals, interactive navigation and category controls. Commerce, account, chat and consent overlays also appear. | Short GSAP card entrance, reduced-motion handling, category selector and mobile menu. The reduced-motion layout shows the open laptop and settled delivery tiles. The homepage uses direct contact links and the client’s existing inquiry form. |

Compare at 1920, 1440, 1280, 1024, 768, 390 and 375 CSS pixels. At 1440 × 900 the TechFusion opening is 900 px high, with a centered 1010 px card group. At 390 px the header and card spacing use the single-column composition. The reference heading measured 51.84 px at 1440 and 24 px at 390. Copy lengths and client imagery affect line breaks and section heights.

The reference site is seasonal. Use the dated captures when comparing this implementation, and document a new baseline if the reference campaign changes.

## Visual evidence

The reference and final homepage full-page captures at desktop and mobile widths are in `artifacts/landing-qa/`. The reference section contact sheet captures the lower sections after scrolling triggered their entrance effects. The final hero captures show the actual production route.
