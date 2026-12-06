# Warda Naeem · Portfolio V2

A bilingual React portfolio with a professional default homepage and an optional social-media-inspired Creative Mode. Development branch: `portfolio-v2`. Nothing in this branch merges or deploys the site automatically.

Repository: https://github.com/wardasanam/WardaNaeem-Portfolio

## Run locally

Requires Node.js 22.12+ (or a compatible newer release) and npm.

```sh
git clone https://github.com/wardasanam/WardaNaeem-Portfolio.git
cd WardaNaeem-Portfolio
git switch portfolio-v2
npm ci
npm run dev
```

Open `http://localhost:5173/WardaNaeem-Portfolio/`. Creative Mode also has a direct URL: `http://localhost:5173/WardaNaeem-Portfolio/?mode=creative`. Language choice is stored locally when browser storage is available.

```sh
npm run lint       # Zero warnings allowed
npm run build      # Production assets in dist/
npm run preview    # Production preview, same port and repository subdirectory
npm test           # Chromium regression suite against production, port 4173
npm run test:report
npm run measure:performance  # Local Lighthouse reports; build first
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
- `public/`: locally served project screenshots, favicon, share card, sitemap, and robots file.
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
4. Update the disabled-CV browser assertion to expect a download for each configured language. Build and verify each PDF under `/WardaNaeem-Portfolio/cv/` before publishing.

## Content and evidence

Only confirmed experience categories and the confirmed bachelor's qualification are public. Employment dates, a current master's status, freelance history, total years, German proficiency, and quantified achievements are omitted pending confirmation. Tools demonstrated in these repositories are separated from core professional skills. Four featured projects are personal prototypes, not commercial client work.

See [the full handoff](docs/HANDOFF.md), [visual evidence](docs/SCREENSHOTS.md), and [project verification](docs/PROJECT-VERIFICATION.md) for all 14 original projects, exact source blob evidence, local checks, and the live-demo network limitation. Source-derived screenshots are genuine local renders; they do not prove a live deployment is healthy.

## Deployment — requires separate owner approval

This work does **not** deploy. The package deliberately has no automatic deploy command. `vite.config.js` sets `base: '/WardaNaeem-Portfolio/'`; keep that for this repository's GitHub Pages URL.

After independent review and explicit approval, merge the PR through the normal repository process, run `npm ci`, `npm run lint`, `npm run build`, and `npm test` on the approved revision. Publish only the resulting `dist/` through the owner's chosen GitHub Pages workflow. Confirm Pages settings and artifact permissions first; this branch adds no deployment workflow. The site should be served at `https://wardasanam.github.io/WardaNaeem-Portfolio/`.

To roll back after an approved deployment, redeploy the last known-good Pages artifact or revert the approved merge with a new revert commit and publish the resulting reviewed build. Do not force-push `main`. For the pre-V2 source, use commit `470cada2272fa7816de0f1098d02dd4d50ca68b8`; its prior Pages build may require the old deployment configuration.

## Assets and licensing

The artwork and initials avatar are built locally with CSS/SVG. Manrope is self-hosted through `@fontsource-variable/manrope` under the SIL Open Font License (also distributed in `public/licenses/manrope-OFL.txt`). Project screenshots show Warda's source applications; some applications reference external photography or fonts that were unavailable in the test browser. Lucide icons are provided by `lucide-react` under ISC (see `public/licenses/lucide-ISC.txt`). No repository-wide MIT license is asserted because the original repository has no license file.
