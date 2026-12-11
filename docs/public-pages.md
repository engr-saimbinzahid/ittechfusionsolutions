# Public website delivery

The original twelve-page inventory counts Contact and Request a Quote as one inquiry journey. Both now have dedicated URLs. There are thirteen public destinations before individual journal articles.

| Journey | Routes |
| --- | --- |
| Company and work | /, /about, /services, /portfolio |
| Education | /academy, /verify-certificate |
| Editorial and recruiting | /blog, /careers |
| Inquiries | /contact, /quote |
| Policies | /privacy-policy, /terms, /refund-policy |

## Content and artwork

Partner names come from the client's public partners endpoint, filtered on active status and display permission. The six matching logo files in public/partners are copied from its HTML project. The local artwork in public/services consists of six generated WebP illustrations. The journal fetches published client articles and sanitizes rich text before rendering. The three policy documents preserve the original site's wording and update dates.

Careers uses the client's current openings. Applicants provide an HTTPS link to their CV. The application is delivered as a career inquiry, alongside the role title and CV link. The contact and quote forms use the same inquiry service through a validated same-origin endpoint. Certificate lookup reads the original registry.

## Release checks

Chrome on the production build was exercised at 1440, 768 and 390 CSS pixels. The checks covered page headings, horizontal overflow, image decoding, navigation, article filters and reading, contact/footer motion, partner browsing and reduced motion. The form checks used intercepted success and failure responses so they could exercise validation, retry and confirmation without creating customer records. Separate checks covered local server validation, the original service's rejection of an empty inquiry and a live lookup of an unissued certificate code.

Review captures and the contact sheet for the service artwork are in artifacts/public-pages.
