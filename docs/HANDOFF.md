# Portfolio V2 implementation handoff

This page records the initial implementation. The [correction register](INDEPENDENT-REVIEW-CORRECTIONS.md) records current behavior and validation. The [README](../README.md) contains current build, deployment and rollback commands.

Repository: https://github.com/wardasanam/WardaNaeem-Portfolio

Review branch: `portfolio-v2`, based on `470cada2272fa7816de0f1098d02dd4d50ca68b8`. The exact published commit and PR link are supplied in the originating chat and GitHub's PR history. Main was preserved; no merge or deployment was performed. City Simulation 2 was not accessed.

## Implemented result

The default view is a professional English/German homepage with a cream/lilac visual system, original CSS artwork, initials avatar, clear frontend designation and location, four personal-project case studies, categorized skills, supported professional experience, bachelor's education, real contact links, and a clearly disabled CV feature. Creative Mode is a separately loaded view with TikTok, Instagram, Facebook, and X/Twitter-inspired layouts. It includes local demo reactions, bookmarks, session comments, a rotatable CSS 3D project hub, actual shared-data developer view, drawing/stamping dialog, stickers, a pixel pet, and real browser-generated ambient audio.

Removed: fake delivery confirmations, invented testimonials, fake popularity/follower statistics, duplicate What to Watch listing, unrelated profile photograph, unsupported professional experience dates/years/freelance claims, unconfirmed master's status, and nonfunctional music state. No outdated CV was published. The old implementation is available in Git history, but is no longer loaded into the new site.

## Architecture and tradeoffs

`App.jsx` is now approximately 3.2 KB instead of the original approximately 143 KB. Components, layouts, views, hooks, utilities, translations, and project data have distinct responsibilities. Both views use one set of supported facts and project records. Browser storage is optional and guarded; URL navigation supports direct Creative Mode links and browser Back. Native dialogs supply modal keyboard containment, with explicit opener focus restoration. Project detail disclosures use native `details` elements. The drawing canvas also offers a keyboard stamp action.

Creative Mode is rebuilt around the original social themes with smaller, bounded interactions. Fake live streams and invented testimonials are removed. A static, user-rotatable 3D orbit replaces continuous animation loops. The original matrix animation becomes a readable source-data view. Stickers and the pet are bounded, session-local controls. Ambient audio uses actual oscillators started by the user, and the AudioContext closes on stop, hiding the page, or unmount. No requestAnimationFrame loop or manually managed global animation timer remains. CSS respects reduced-motion preferences.

Framer Motion and the old deployment dependency were removed from the portfolio runtime. Styling uses custom CSS and the existing Tailwind toolchain; no new component framework or backend was added. Manrope and all runtime images are served locally. The source projects can use other technologies independently; their stacks are documented separately.

## Executed validation — 6 December 2026

| Check | Actual result |
| --- | --- |
| `npm ci --cache /tmp/warda-npm-cache` | Pass; clean lockfile install, 293 packages |
| `npm run lint` | Pass; 0 errors and 0 warnings, including hooks rules and measurement script |
| `npm run build` | Pass; Vite 7.3.0 |
| `npm test` | **49 passed**, 0 skipped, 0 flaky, 0 unexpected failures; approximately 76 seconds |
| `git diff --check` | Pass |
| Browser runtime/console checks | No uncaught runtime errors or console errors in tested workflows |
| GitHub Pages subdirectory | Production tested at `/WardaNaeem-Portfolio/`; scripts, favicon, screenshots, share image and sitemap resolve |

ESLint ignores generated `dist/`, `playwright-report/`, and `test-results/` only; no lint rules were disabled. Tests were added, not removed. The environment prints a harmless install-script policy notice for esbuild; the production build succeeds. Browserslist's existing database emits an age notice; it is not an ESLint warning.

The 49 tests include the requested 1440, 1920, 1280, 768, 390, and 360 pixel widths in English and German; recruiter navigation; all four creative themes; no horizontal overflow; image decoding; project/contact link targets; language persistence and blocked storage; lazy loading with no external homepage requests; browser Back; demo reactions/comments/bookmarks; hub rotation; developer view; keyboard skip/focus/modal containment/Escape; actual audio oscillator creation and context cleanup; audio-unavailable feedback; reduced motion; metadata; and static paths. A read-back of the exact test inventory and outcomes is in [test-summary.json](test-summary.json).

The quality workflow runs install, lint, build and Chromium checks for PRs into `main`. It has read-only repository permissions and no deployment step. A successful local run does not pre-claim a GitHub Actions result.

## Accessibility results

Axe checks for WCAG 2 A/AA, WCAG 2.1 A/AA and WCAG 2.2 AA report **zero detected violations** across the professional view and all four themes in both languages, plus mobile hub, developer, and drawing-dialog states in both languages. Keyboard focus, reduced motion, labels, disclosures, native dialog behavior and document language were tested separately. Narrow-layout overflow, two low-contrast labels, accessible names, and dialog return focus were corrected during testing.

This is automated and scripted coverage, not a claim of complete WCAG conformance. Manual screen-reader testing, native mobile devices, Firefox, and Safari were not tested. German copy has been written and checked during implementation but has not received an independent native-speaker review.

## Measured performance

Lighthouse 13.7.0, headless Chromium 156, one run per device profile against the **local production build**, with no concurrent browser regression suite. No score is inferred from a live deployment.

| Metric | Mobile | Desktop |
| --- | --- | --- |
| Performance | 100 | 100 |
| Accessibility | 100 | 100 |
| Best practices | 100 | 100 |
| SEO | 100 | 100 |
| First contentful paint | 0.8 s | 0.2 s |
| Largest contentful paint | 0.8 s | 0.2 s |
| Total blocking time | 20 ms | 0 ms |
| Cumulative layout shift | 0.003 | 0.001 |

[Mobile HTML report](performance/lighthouse-mobile.html) · [Desktop HTML report](performance/lighthouse-desktop.html). Exact metrics and conditions: [mobile JSON](performance/mobile-summary.json), [desktop JSON](performance/desktop-summary.json). These are lab snapshots, not field Core Web Vitals. Reproduce with `npm run build` followed by `npm run measure:performance`.

Production bundle: initial JavaScript 225.47 KB (72.49 KB gzip), separately loaded Creative Mode JavaScript 13.07 KB (4.66 KB gzip). Initial CSS 31.87 KB (10.28 KB gzip); Creative CSS 12.89 KB (3.31 KB gzip). These are Vite's output sizes, not a measured total network transfer. Only the needed font subsets are requested by the browser. The four local project images are lazy loaded.

## Visual and project evidence

[Before/after screenshot index](SCREENSHOTS.md) includes desktop/mobile English/German and all four creative themes. The feature-project images are genuine local source previews, not fabricated dashboards. See the [individual project report](PROJECT-VERIFICATION.md) for all 14 original projects, source blob SHAs, dependencies, exact local interactions, and screenshot provenance.

All 14 live demo checks were blocked by this environment's restricted network policy (browser tunnel error, shell CONNECT 403). Four selected projects were tested locally. Live availability, external APIs, radio streams, authentication and real payments were not verified. Some external photography/fonts in source-project previews were unavailable; the portfolio itself hosts its screenshots locally and its own image checks pass. Prototype-specific issues such as TaskDrops' browser-only login are documented, not represented as production security.

## Content awaiting owner confirmation

- Exact Zelantic employment dates and any company-specific role wording beyond the confirmed experience categories.
- Current master's enrollment/completion status.
- Whether freelance work from 2019–2022 should be included, with evidence.
- Total professional years and German language proficiency.
- Any additional qualifications and measured achievements.
- Approved English/German CV PDFs, and an approved personal photograph if the initials avatar should change.

None of these uncertain claims is used as a public qualification. Working contact links use the existing email, LinkedIn and GitHub targets; delivery and external account ownership were not independently tested by sending a message. The email link opens the user's mail application and makes no delivery claim.

## Deployment, rollback and CV handoff

This branch is for independent review. **Do not merge or deploy without the owner's explicit approval.** The README documents the review/build/publish sequence and rollback through the last known-good artifact or a normal revert commit. No automatic deployment command or workflow is installed. `main` remains at the original baseline unless the owner later approves a change.

Approved CV integration is documented in [README.md](../README.md#integrate-approved-cvs): add only approved PDFs in `public/cv/`, set the corresponding `approvedCvs` entry in `src/data/profile.js`, update its test expectation, rebuild and verify the actual downloadable files under the repository base path. Leave any unapproved language as `null`.
