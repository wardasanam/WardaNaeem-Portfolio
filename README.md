# Warda Naeem · Portfolio V2

A bilingual React portfolio with a professional default homepage and an optional social-media-inspired Creative Mode. Development branch: `portfolio-v2`. Nothing in this branch merges or deploys the site automatically.

Repository: https://github.com/wardasanam/WardaNaeem-Portfolio

## Run locally

Use Node.js 22.19+ on the 22.x line, or Node.js 24+. CI uses Node.js 24.

```sh
git clone https://github.com/wardasanam/WardaNaeem-Portfolio.git
cd WardaNaeem-Portfolio
git switch portfolio-v2
npm ci
npm run dev
```

Open `http://127.0.0.1:5173/`. Creative Mode also has a direct URL: `http://127.0.0.1:5173/?mode=creative`. Language choice is stored locally when browser storage is available.

```sh
npm run lint       # Zero warnings allowed
npm run build      # Production assets in dist/
npm run preview    # Root production preview on port 5173
npm test           # Chromium regression suite against production, port 4173
npm run test:report
npm run measure:performance  # Build committed HEAD and run local Lighthouse
```

Stop the development server before starting the production preview on port 5173. For tests, Chromium defaults to `/usr/bin/chromium`; set `CHROMIUM_PATH` to an installed Chromium/Chrome executable on another machine. The tests use headless Chromium and do not require a login or external service. When system Chromium is unavailable, the configuration uses Playwright’s browser; install it with `npx playwright install chromium`.

If the environment cannot write npm's default cache, use `npm ci --cache /tmp/warda-npm-cache`. Do not change the environment's network policy to run this project.

## Architecture

- `src/App.jsx`: language, navigation between views, document metadata, lazy loading, and view error boundary.
- `src/layouts/`: shared header, language controls, and mode switch.
- `src/views/`: professional page and separately loaded Creative Mode.
- `src/components/`: reusable project cards, CV link, artwork, 3D hub, local demo posts, drawing dialog, and creative tools.
- `src/data/`: supported profile facts, project case studies, approved CV configuration, and complete English/German copy.
- `src/hooks/useAmbientSound.js`: actual browser-generated ambient audio; context closes on stop, hiding the page, or unmount.
- `src/utils/browser.js`: optional storage and Vite-base-aware asset paths.
- `src/styles/`: separate professional and creative styles, responsive layouts, and reduced-motion support.
- `public/`: locally served project screenshots, favicon, and share card. Vite generates sitemap and robots files.
- `tests/`: production browser regression and axe accessibility checks.
- `docs/`: implementation handoff, project verification evidence, measured results, and before/after screenshots.

Creative Mode keeps four distinct social themes, a rotatable 3D project hub, a real shared-data developer view, reactions/bookmarks, session-only comments, stickers, a pixel pet, a drawing dialog, and actual ambient sound. All social interactions are explicitly demonstrations. The original implementation remains recoverable from Git history at `470cada2272fa7816de0f1098d02dd4d50ca68b8`.

Contact opens the owner's existing email, LinkedIn, or GitHub. There is no contact backend and no simulated delivery confirmation. No analytics, account signup, or paid service has been introduced.

## Integrate approved CVs

Only publish files explicitly approved by Warda. No old CV is included.

1. Place the approved files at `public/cv/warda-naeem-en.pdf` and `public/cv/warda-naeem-de.pdf`.
2. In `src/data/profile.js`, change only the approved language entries:

```js
export const approvedCvs = {
  en: 'cv/warda-naeem-en.pdf',
  de: 'cv/warda-naeem-de.pdf',
}
```

3. Leave any unapproved language as `null`. Its button remains disabled with an explanation.
4. Update the disabled-CV browser assertion to expect a download for each configured language. Build and verify each PDF under `/cv/` at root and `/WardaNaeem-Portfolio/cv/` on Pages before publishing.

## Content and evidence

The applicant profile includes the ongoing computer science master’s programme at JMU Würzburg since September 2022, German A1, English professional working proficiency, and Zelantic in Würzburg. Zelantic dates remain disputed and are omitted. The skills section separates CV-reported CMS work from tools demonstrated in projects. Four featured projects are personal prototypes. TaskDrops and Shoes Shop link only to source.

Creative reactions, bookmarks, and submitted comments survive theme and tab navigation during one Creative Mode visit. Closing the visit by returning to Professional Mode, reloading, or closing the page clears them. There is no storage or submission.

See [correction register](docs/INDEPENDENT-REVIEW-CORRECTIONS.md), [visual evidence](docs/SCREENSHOTS.md), and [project verification](docs/PROJECT-VERIFICATION.md).

## Hosting and rollback

| Build | Command | Preview | Served path |
| --- | --- | --- | --- |
| Root, including Vercel | `PORTFOLIO_SITE_URL=https://your-domain.example npm run build` | `npm run preview` | `/` |
| GitHub Pages | `npm run build:pages` | `npm run preview:pages` | `/WardaNaeem-Portfolio/` |

Both builds output `dist/`. Build for the chosen target immediately before publishing its artifact. Root production metadata uses `PORTFOLIO_SITE_URL` first, then Vercel’s `VERCEL_PROJECT_PRODUCTION_URL` if available. Local builds without either variable use the existing Pages canonical. Set the approved origin explicitly for a custom root domain. Root hosts serve `/robots.txt` pointing to their absolute sitemap URL. GitHub Pages crawlers look for robots rules at the domain root, which a project subdirectory cannot control. Submit the project sitemap via a verified Search Console property for the Pages site or project URL prefix.

Development and preview bind to loopback by default. For the authorized Cloud preview on 5173, opt in with `npm run preview -- --host 0.0.0.0` (or `preview:pages` for the Pages build). Leave the host flag off on ordinary local machines. For root checks run `npm run build && npm run test:server && npm test`; for Pages run `npm run build:pages && npm run test:pages`. To measure Pages pass `-- --pages` to `npm run measure:performance`. Measurement builds committed HEAD in a temporary directory with `npm ci`, records its SHA-256 manifest, then verifies the separately served copy before and after each run. Commit source changes before measuring. Browser outputs use `test-results/root/` or `test-results/pages/`. Lighthouse outputs and the commit-bound manifest use `test-results/lighthouse/`.

After separate owner approval, publish the reviewed target’s `dist/` through the selected hosting workflow. For Pages rollback, prefer redeploying the verified artifact from `47f0be0c9c65e0e92e1a1fd3f92c76ea34666919` without rebuilding. To reconstruct the original source release, check out `470cada2272fa7816de0f1098d02dd4d50ca68b8` in an isolated directory and run `npm ci` and `npm run build -- --base /WardaNaeem-Portfolio/`. To validate either option locally, place its artifact in a temporary server’s `WardaNaeem-Portfolio/` directory, serve the parent on loopback, and verify the legacy UI and language switch. Both options were validated this way. Production rollback requires owner approval.

## Assets and licensing

The artwork and initials avatar are built locally with CSS/SVG. Manrope is self-hosted through `@fontsource-variable/manrope` under the SIL Open Font License (also distributed in `public/licenses/manrope-OFL.txt`). Project screenshots show Warda's source applications; some applications reference external photography or fonts that were unavailable in the test browser. Lucide icons are provided by `lucide-react` under ISC (see `public/licenses/lucide-ISC.txt`). No repository-wide MIT license is asserted because the original repository has no license file.
