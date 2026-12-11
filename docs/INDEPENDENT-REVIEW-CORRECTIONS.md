# Portfolio V2 independent review corrections

Baseline reviewed head: `ffd87573c475431afafc85f84f678242e8f76ede`. Scope is PR #1.

The owner’s popup could not be captured. Chromium returned `net::ERR_TUNNEL_CONNECTION_FAILED` for the published URL and curl reported proxy CONNECT 403. The original V2 Pages preview launched in a fresh context with no captured dialogs or console warnings. The original V2 static root preview rendered a blank page and Chromium reported `Failed to load resource: the server responded with a status of 404 (File not found)` for the script, stylesheet, and favicon. The root artifact was using Pages-prefixed URLs. The new root build resolves these resources. This establishes the cause of the reproduced blank page. The owner’s live report remains open pending its exact message, URL, browser and OS. No browser settings were changed.

| ID | Status | Root cause, correction and verification |
| --- | --- | --- |
| Startup | Partial | Fixed the confirmed root startup 404s through the explicit Vite targets. Playwright startup smoke checks fresh, invalid and German storage, JavaScript and resource errors, fonts, dialogs and AudioContext creation. See [visual evidence](SCREENSHOTS.md). Published site and owner popup blocked as described above. |
| P1-1 | Corrected | One fixed subdirectory base was applied to every build. Vite now defaults to root and builds Pages explicitly. Production smoke checks both targets, links, fonts, dynamic imports, favicon and metadata. No Vercel deployment was performed. |
| P1-2 | Corrected | TaskDrops offers unsafe client-side authentication. Removed its demo URL from project data; checks reject unsafe URLs across Professional Mode, Creative Mode and the hub. [Project verification](PROJECT-VERIFICATION.md) records the source-only decision. |
| P2-1 | Corrected | Vite previously bound both servers to all interfaces. Loopback and strict port are defaults; cloud preview uses an explicit host flag. Compatible lockfile updates resolved the initial 17 advisories. Final production and full npm audits report zero known advisories. |
| P2-2 | Corrected | Shoes Shop's demo leads to a simulated checkout that accepts personal and payment inputs. Featured entry now links only to source. Covered by the unsafe-destination test and project audit. |
| P2-3 | Corrected | The dark drawing dialog inherited dark foreground colors from the light themes. Dialog tokens now define foreground, border, focus and selected colors. Four theme tests scan the open dialog and assert at least 4.5:1 for the selected eraser. |
| P2-4 | Corrected | Fixed-width artwork and the tablet layout forced horizontal overflow. Narrow layouts use responsive artwork and a single column through 640px. Startup smoke sweeps 320/321/599/600/601/602/640/641px in both languages. |
| P2-5 | Corrected | Feed remounts discarded post state. CreativeView owns per-project activity for one Creative Mode visit. The regression test posts, reacts and saves, switches theme and tab, and checks reload resets state. |
| P2-6 | Corrected | An unnamed generic sticker container carried an invalid label. Decorations are hidden from assistive technology and a localized live status announces count and clear. Four theme tests check status and axe. Clear returns focus to the add control. |
| P2-7 | Corrected | X styles hid the block containing each project heading. The visible semantic headings are restored and asserted in theme tests. |
| P2-8 | Corrected | Original tests accepted a generic post count. Theme helper asserts selection, theme wrapper, a distinctive computed style and the visible project heading before axe scans. |
| P2-9 | Corrected | Lighthouse accepted any successful response at its expected port. Its in-process Vite preview requires a successful strict bind, checks disk HTML against the served document and checks the built entry, then closes the listener in all normal error/success paths. Node tests cover occupied port, missing/wrong-target builds and cleanup. |
| P2-10 | Corrected | Earlier rollback guidance omitted the original Pages base override. The README documents both exact SHAs. Locally rebuilt main with `--base /WardaNaeem-Portfolio/` and extracted the original gh-pages artifact. Both served HTTP 200, rendered the legacy UI and switched language in Chromium. |
| P2-11 | Corrected | Previous capture contained a broken source image. Recaptured the exact original product photograph in the local source app and visually inspected the result. See `public/projects/shoes.jpg`. |
| P3-1 | Corrected | Fixed orbit radius clipped focusable cards at 320px. The narrow CSS layout contracts horizontal travel. Test checks focused card bounds before and after rotation. |
| P3-2 | Corrected | Browser captures overwrote documentation files. Routine browser and performance outputs now go to ignored `test-results/`. Curated evidence is maintained separately. |
| P3-3 | Corrected | Old minimum did not satisfy Lighthouse. Engines and README specify Node 22.19+ on 22.x or 24+. CI uses 24. Verified locked Lighthouse requires >=22.19 and ran locally on Node 24.22.3. |
| P3-4 | Owner decision required | Restored the Instagram grid/list switch and drawing eraser with existing rendering and canvas code. Theme activity checks exercise grid switching and drawing checks exercise the eraser. Section reordering would require a new keyboard/touch interaction model and persistence rules, so it remains deferred pending owner approval. |
| P3-5 | Corrected | Localized remaining UI, decorative captions, browser language labels and drawing/sticker announcements. Code samples, project names and technical terms retain their proper names. Browser smoke and axe cover English and German. |
| P3-6 | Corrected | Workflow actions used mutable tags. Pinned checkout 4.3.0, setup-node 4.4.0 and upload-artifact 4.6.2 to the verified tag commits with version comments. Workflow permissions remain contents read. |
| P3-7 | Corrected | A hardcoded Pages sitemap was served on root targets. Vite now generates canonical, social metadata, robots and sitemap per configured origin. Production smoke parses both sitemap and robots. README documents project Pages robots scope and Search Console submission. |

Firefox and WebKit were unavailable locally. Both Playwright installation attempts failed with HTTP 403 `Domain forbidden`. Chromium provided the local two-target validation. The owner should supply the original warning details if the published site continues showing it. Remaining owner inputs are approved CV PDFs, the disputed Zelantic dates, and a decision on section reordering.

The corrected root build scored 100 for performance, accessibility, best practices and SEO in both local Lighthouse profiles. LCP was 0.8 s mobile and 0.2 s desktop. See the [mobile](performance/corrections/mobile-summary.json) and [desktop](performance/corrections/desktop-summary.json) reports.

## Final targeted regression pass

| Follow-up | Correction and evidence |
| --- | --- |
| Sticker focus | Add stays in the keyboard order at the six-sticker cap and announces its unavailable state. Clear restores focus after React commits the enabled state. The four-theme test reaches the cap with Enter, tabs to Clear and verifies actual focus after clearing. |
| Drawing contrast | A checkmark and contrasting fill distinguish selection from hover. The canvas border and focus outline contrast with surrounding colors. The four-theme test reads the rendered colors, checks text at 4.5:1 and non-text indicators at 3:1, and runs axe. |
| Lighthouse identity | The harness rebuilds committed HEAD using the archived source and locked dependencies. It records SHA-256 for the independent build and verifies every served file before and after measurement. Substitution tests change JavaScript or CSS while keeping HTML intact. Server tests also cover the port and cleanup. Performance evidence is in the manifest and reports under `test-results/lighthouse/`. |
| Artifact isolation | Root, Pages, and Lighthouse have separate directories. CI checks the root reports and a Lighthouse directory probe after Pages tests. |
| Session copy | Both languages explain that bookmarks and comments are scoped to one Creative Mode visit. The wording test also verifies that leaving and reopening Creative Mode resets the bookmark. |

The owner-reported popup remains unidentified. The Vercel status check confirms an integration, but its Git settings were inaccessible, so the production trigger on a main merge is unknown. The authenticated preview remains outside local verification. Section reordering, approved CV PDFs, and disputed career details remain deferred.
