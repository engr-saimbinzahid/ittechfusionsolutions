# IT TechFusion Solutions — Landing page implementation

**Task:** Implement the redesigned homepage today (10 December 2026) in the existing Next.js TypeScript project. Execute, test and refine the implementation, not just a plan. Follow the root `AGENTS.md` throughout.

## 1. Locate and inspect the inputs
- Current project: `ittechfusion`. Inspect the working tree, existing configuration, dependencies, lockfile and applicable agent instructions. Preserve unrelated changes.
- Legacy source: approximately `../html-ittechfusion/`. Resolve the actual sibling folder name from the filesystem. It contains the downloaded current public HTML website, reportedly around 17 pages. Enumerate and read every HTML page, relevant CSS/JS, asset directory and navigation link; verify the actual page count rather than assuming 17. Keep the legacy directory read-only.
- Client public site: https://ittechfusionsolutions.com/ — use to cross-check legacy content if needed; report discrepancies instead of silently inventing content.
- Primary visual reference: https://cyberwarfare.live/ — match its rendered landing-page layout and visual behavior closely, adapted to the client's actual content.
- Locate and read the installed Impeccable skill in full. Use its design and audit guidance; if unavailable, report that limitation and proceed with the available instructions.

## 2. Install and configure the stack
Use the existing package manager and compatible stable versions. Inspect installed packages first; retain working versions and avoid unnecessary upgrades. Install missing Three.js, GSAP, @gsap/react, Tailwind CSS and required tooling. Install Three.js typings if not provided. Keep existing Next.js and TypeScript configuration.

For an npm-based project using Tailwind v4, the equivalent commands are:

```
npm install three gsap @gsap/react
npm install -D @types/three tailwindcss @tailwindcss/postcss postcss
```

These are examples, not unconditional commands: reuse dependencies already installed, use the existing package manager, and if Tailwind v3 is already configured, preserve its compatible PostCSS/autoprefixer setup rather than forcing a migration. Configure Tailwind imports and PostCSS according to the detected major version. Do not add Framer Motion or React Three Fiber unless there is a concrete need. Verify installation and update the lockfile normally.

## 3. Research the reference in Chrome before coding
Open Google Chrome using available browser-control tools or Playwright with the Chrome channel. Load the live reference and inspect the actual rendered page, not just HTML or a text summary. Capture full-page and sectional screenshots at desktop and mobile sizes. Scroll, hover, open menus and observe entry effects, sticky elements, transitions and interactive states. Inspect computed styles, spacing, typography, layout grids, background treatments, motion timing and responsive breakpoints. Record the observed section order and visual measurements in a concise local reference audit (e.g. `docs/landing-reference.md`).

Reproduce the reference's overall composition, proportions, spacing, color treatment, section order and animation choreography with high fidelity. Do not substitute a generic technology landing page. Use independently implemented components and original or authorized assets; do not copy proprietary code, logos or third-party graphics. Retain the client's identity. If the reference is blocked or cannot be rendered, record the exact blocker and available evidence; do not claim exact visual matching.

## 4. Audit all legacy pages and map content
Create a compact content inventory (e.g. `docs/legacy-content-map.md`) with each discovered page, purpose, headings, relevant business facts, assets, links and target homepage section or future route. Identify duplicate information, services, courses, company details, contact channels, projects, team and other material that actually exists. Flag conflicting or missing data. Read all pages even though only the homepage is being built today.

Map authentic client content to each observed reference section. Represent both technology services and education/training if confirmed by the source. Use concise copy that fits the reference's hierarchy without altering facts. Keep important details accessible via appropriate links; do not cram all legacy pages into the homepage. Do not invent metrics, testimonials, credentials, partners or placeholder content. Record intentional omissions and future-page destinations. Keep existing valid routes working; do not create dead links or pretend unimplemented routes exist. Where a destination is unavailable, use a truthful working alternative or record the limitation.

## 5. Implement the landing page
Use Next.js, TypeScript, Tailwind CSS, GSAP and Three.js as appropriate to the observed design. Follow the feature-based structure in AGENTS.md: thin route composition, `features/landing/components`, `hooks`, `data`, `types`, and `utils` as needed; shared UI and layout components outside the feature. Do not put the whole implementation in page.tsx. Use typed content modules, reusable components, explicit props and centralized design tokens. Build responsive layouts based on the actual reference. Keep server rendering by default, isolate client-only animations and 3D scenes, and provide accessible reduced-motion and WebGL fallbacks. Optimize approved local assets; avoid copying reference assets without authorization.

Only redesign the homepage and the shared navigation/footer required for it in this phase. Preserve existing internal pages and unrelated functionality. Do not deploy, push, or modify the legacy site.

## 6. Chrome comparison and verification loop
Start the local dev server and open both the reference and local homepage in Chrome. Compare equivalent viewport widths and scroll positions; capture evidence. Inspect at 1920, 1440, 1280, 1024, 768, 390 and 375 pixels. Compare section order, visual hierarchy, dimensions, spacing, typography, colors and motion. Correct unnecessary differences and repeat the comparison; do not declare completion after the first render. Capture final desktop and mobile screenshots in a local QA folder such as `artifacts/landing-qa/`.

Test menus, links, CTAs, hover and focus states, keyboard navigation, scrolling, responsive behavior, images, reduced motion, WebGL fallback, overflow, console errors and failed network requests. Verify no broken internal links are introduced. Run lint, TypeScript checking, available tests and production build using the project's scripts (or appropriate equivalent commands). Fix implementation-related failures. Run a final Impeccable audit. If Chrome or another required tool is unavailable, attempt an available alternative and report exactly what was and was not tested. Do not falsely report success.

## 7. Completion
Deliver the implemented landing page and a concise report: discovered legacy page count, content mapping location, reference audit, installed dependencies, architecture and files changed, actual test commands/results, screenshots, local preview URL, known limitations and intentional visual deviations. Review the final diff. Leave unrelated user changes intact.

Begin immediately: inspect the project and sibling legacy directory, read Impeccable, audit the Chrome reference, map content, then implement, test and refine autonomously. Ask only if a genuinely blocking decision cannot be resolved safely from the project or these instructions.
