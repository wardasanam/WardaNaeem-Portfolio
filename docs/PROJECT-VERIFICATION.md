# Project verification — 6 December 2026

All 14 unique projects from the original portfolio were inspected individually through the connected GitHub tools. The duplicate What to Watch entry was removed. Source files and package manifests were read; exact blob SHAs and dependencies are recorded in [source evidence](project-source-evidence.json) and [dependency evidence](project-dependency-evidence.json). No other repositories were modified. City Simulation 2 was not accessed.

Every original `https://wardasanam.github.io/<repository>/` live URL was attempted in headless Chromium. All 14 returned `net::ERR_TUNNEL_CONNECTION_FAILED`; a shell check also returned CONNECT 403. This is an environment network restriction, not evidence that the remote applications are broken. No security settings were changed. Live demo availability and production backends remain unverified. TaskDrops and Shoes Shop now link only to source in the portfolio. Other remaining demo links carry a visible qualification.

## Individual decisions

| Repository | Source-confirmed technologies / functionality | Decision and verification limit |
| --- | --- | --- |
| [react-expense-tracker](https://github.com/wardasanam/react-expense-tracker) | React, Firebase Auth/Firestore, Chart.js, Tailwind; transaction UI and charts | Not featured: backend configuration is required; source has environment-variable fallbacks. Authentication and persistence were not exercised. |
| [memory-game](https://github.com/wardasanam/memory-game) | React, CSS; shuffled cards, matching, moves, timer | Learning exercise; not selected over the broader featured prototypes. Core behavior inspected in source, not run. |
| [react-ai-chat-app](https://github.com/wardasanam/react-ai-chat-app) | React, react-markdown; chat history, streaming/request handling, retry/abort utility | Prototype; model endpoint and credentials are runtime dependencies. AI responses were not tested. |
| [mystery-chain-app](https://github.com/wardasanam/mystery-chain-app) | React, Firebase, Framer Motion; collaborative story-chain UI | Not a verified blockchain/Web3 application. Removed the unsupported Web3 categorization. Backend collaboration not exercised. |
| [whatever](https://github.com/wardasanam/whatever) | React, Firebase, Tailwind; categorized task UI | Prototype; Firebase authentication and persistence not exercised. |
| [gym-app](https://github.com/wardasanam/gym-app) | React, Lucide, Tailwind; fitness marketing, schedules, join modal | Visual prototype. Join confirmation is simulated in source; not presented as a real gym or booking platform. |
| [instagram-clone](https://github.com/wardasanam/instagram-clone) | React, Tailwind; feed, local interactions, profile UI | Social UI exercise. Demo identities/interactions are not evidence of a real social network. |
| [LOFI-STUDY-ROOM](https://github.com/wardasanam/LOFI-STUDY-ROOM) | React, Tailwind, Web Audio API, canvas; timer, task list, generative sound | **Featured personal prototype.** Locally started/paused timer, added task and checked its display. Canvas rendered. External radio streams, long-duration accuracy, and audio output were not verified in the project audit. |
| [what-to-watch](https://github.com/wardasanam/what-to-watch) | React, Lucide, Tailwind; movie/person search, filtering, pagination | API-dependent prototype. Search responses, provider credentials and API availability not verified. Listed once in the audit. |
| [TaskDrops](https://github.com/wardasanam/TaskDrops) | React, CSS, Framer Motion; draggable tasks, categories, completion effects | **Featured personal prototype.** Added a task, double-clicked to complete it, and verified removal from the active canvas; used its own color control for the screenshot. Its optional login stores plaintext passwords in browser storage. The portfolio omits its demo link. Drag behavior and durable multi-user storage are not certified. |
| [language-app](https://github.com/wardasanam/language-app) | React, Tailwind; language selection, staged vocabulary missions, word-building game | **Featured personal prototype (Word Legend).** Initialized, selected Spanish, and reached the mission dashboard. No language-learning outcomes or real leaderboard are claimed. |
| [shoes-shop](https://github.com/wardasanam/shoes-shop) | React, Tailwind, Lucide; categories, sorting, details, sizes, cart | **Featured personal prototype (Zenith Labs).** Opened a product through its card and added it to the cart; checked the proceed control. The portfolio omits the demo link because the prototype exposes a simulated checkout that accepts personal and payment inputs. Local verification stopped at the cart. |
| [spill-the-tea](https://github.com/wardasanam/spill-the-tea) | React, Firebase, Tailwind; community posts and expiry logic | Backend-dependent prototype. Real posting, moderation and deletion were not exercised. |
| [real-state](https://github.com/wardasanam/real-state) | React, Tailwind, Lucide; mock property catalogue, filters, agent/contact UI | Real-estate UI prototype. Listings, agent identities, valuations and inquiry delivery are not verified real-world data. |

## Why these four

The selected projects cover task interaction, canvas/audio/timers, catalogue/cart state, and learning/game state. Their primary interfaces run without requiring an external account or backend. This is a source- and local-functionality-based selection; it is not a claim that these are production-ready products. The React and CSS were rendered from the inspected source in an isolated temporary preview using the installed React/toolchain; the other repositories themselves were not checked out or changed. CRA's `process.env.PUBLIC_URL` was supplied at bundle time for TaskDrops, as its normal toolchain would do. Tailwind utilities were compiled for the Vite projects. External Google Fonts and some image requests were unavailable in that browser, so fallback fonts and missing external photography can appear in the screenshots. This is a known limitation of the captures.

## Screenshot provenance

The four files in `public/projects/` are actual 1200×800 local browser captures, not stock illustrations or invented dashboards. TaskDrops uses its own solid-background control and user-created sample tasks. Lofi shows its real timer/task/canvas interface. Word Legend shows its real selected-language dashboard. The replacement Shoes Shop image shows the source-rendered storefront with the exact original product photograph loaded through the local capture harness. The image was visually inspected. Source evidence links each capture to the corresponding inspected application. These images are hosted locally by the portfolio and require no third-party image requests at runtime.

## Follow-up before calling any project production-ready

Check each live URL from a permitted connection, then test its actual backends and third-party APIs with owner-approved test accounts. Fix project-specific prototype limitations in separate, explicitly authorized work. This portfolio task does not modify those projects or claim to resolve their defects.
