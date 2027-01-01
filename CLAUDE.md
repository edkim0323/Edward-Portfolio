# Edward Kim portfolio — project guide

Static portfolio site for Edward Kim (product designer). Live domain: https://edkims.com (Netlify).
Read `docs/WORKLOG.md` for what has been done so far and what is still open.

## Layout of the repo

| Path | What it is |
| --- | --- |
| `index.html` | Home: 3D hero gallery, marquee, project tile grid, about, services, contact (formsubmit.co) |
| `revel.html` | Revel Fleet Manager case study (password-gated, see below) |
| `screenkey.html`, `kino.html`, `odk.html`, `informxr.html` | Other case studies |
| `chuokam.html` | Chuokam case study (photo-booth diary app, AI design process). Body class `.chuokam`, accent `#c9623f`; CSS is the two `ck-*` blocks at the end of `style.css`. Personas, journey map (interactive, `#ckJourney`), flows, tap map, type specimen and paywall table are native HTML, not screenshots. Hero background is a full-width scroll-through of the Chuokam marketing website (`assets/chuokam/website-scroll.mp4` 1600×900, 36 s, + `website-scroll-poster.jpg`; recorded 2026-12-29 with Playwright `recordVideo` from artifact `6222nG7fcrTwZXy9MNAH8p`, slug `28a2127f-8d4e-444a-99da-d52a81fdb63d`, easing between sections); section 10 (`.ck-browser--proto`) plays `prototype-web.mp4` (1440×900, browser-framed scroll of the same site, made by the background comment-reply). `prototype-phone.mp4` (780×1688, recorded from the HTML prototype artifact `AB32Smi8RND9yZNtp5m9KQ`) is now used only by the home tile. `prototype-hero.mp4` (the old phone-recording hero) is kept in the repo but unused. Screens `s-*.webp` are 1x (390×844) Figma exports of the current Final Design page (`463:82601`, re-exported 2026-12-29 via `get_screenshot` + ImageMagick) shown inside CSS device frames (`.ck-device`); 20 screens incl. Plus (`s-plus-d1`, `s-plus-on`, `s-shop`, `s-stickers-concert`) and `s-welcome`/`s-onboard`/`s-calendar`/`s-share`/`s-addphotos`. **Editorial pass 2026-12-29** (user: "too many repeating boxes"): the problem list, research insights, PRD pillars and Plus rules are hairline numbered lists (`.ck-numlist`), stats are `.ck-figures`, personas are one cream-paper card (`.ck-paper`, Mina) + three hairline rows (`.ck-prow`), the AI process is a vertical timeline, phone pairs (`.ck-pair`) sit beside the problem and pillar lists, callouts/tap map/handoff/stickers/plans/outcome stats are unboxed under `.chuokam`. CSS is the block "Chuokam: editorial layout pass" at the end of `style.css`. Sources: PRD Google Doc "Four-Cut Photo Booth App - Competitor Analysis and PRD", Figma `vMVVQ4Towmt1c2yYYCQIFs` (Persona & Journey 15:48, Foundations 0:1, Logo 73:48, Final Design 463:82601, Final User Flow 463:128030, Website 1:1298), dev-status PDF in Drive, stickers artifact `3MYz4a39tXCbYGE3ajK9ay`. **State after the 2026-12-30 comment round:** 13 sections (the Edge Cases, Marketing Site, tap map / "how it fits", human-in-the-loop callout and paywall table were removed on request; section 12 is "Live Prototype" = `assets/chuokam/prototype-flows.mp4` in a `.ck-device-frame`, two columns text | 420 px phone, `#case-live .ck-proto`; Outcomes is 13). AI process is a 3-column grid, user flows are panels with a 4-up step grid. **No Korean text anywhere in the HTML** (user rule: "the hiring manager won't understand"): captions, stamps and copy are English/romanized; Korean only survives inside app screenshots and the recording. The eight Seoul stickers are Figma exports (Components › Stickers › Seoul Sticker `18:883`). Most comment-driven edits were made by the comment auto-reply directly on the preview artifact: after a burst of comments, `list_files` the artifact and pull changed files into the repo (the repo mirrors preview version `1798766216-97d6` + the gutter fix). |
| `css/style.css` | Single shared stylesheet; page-specific rules are scoped by `body` class (`.revel`, `.kino`, `.screenkey`, `.odk`, `.informxr`) |
| `revel.html` `<style>` | Revel keeps most of its own CSS inline (`rv-*` classes) |
| `js/` | `interactions.js` (reveal animations, progress bars), `lightbox.js`, `hero-hall.js` (home CSS-3D hero hall; `works[]` lists the hung screens incl. four `assets/hero/ck-*.webp` Chuokam screens) |
| `assets/<project>/` | Per-project images and videos; `assets/home/*-tile.webp` are the project tiles (1208×1306, Revel 1880×1000) |
| `assets/resume/Edward_Kim_Resume.pdf` | The one resume file every Resume link points to (17 links across pages) |
| `CNAME` | `edkims.com` |

No build step. Everything is served as-is.

## Working on it

Preview and screenshot locally (Playwright and Chromium are preinstalled in the cloud environment):

```bash
python3 -m http.server 8765 &      # serve the repo root
# then in node: chromium.launch(); page.goto('http://localhost:8765/revel.html')
```

- Verify visually before claiming a layout is right: render at 1920, ~1100 and ~400 px and read the screenshots. Scroll the page first so the `.reveal` animations fire, or elements below the fold screenshot blank.
- `networkidle` never settles on pages with autoplaying video; use `domcontentloaded` plus a short wait.
- `revel.html` is locked behind the gate in tests too: fill `#rvGateInput` with the password and press Enter before screenshotting sections.
- Keep the user's originals: when re-encoding or recomposing an asset, copy the original to the session scratchpad first. The user has asked for reverts more than once; `git revert` is the clean way.

## Design conventions

- Dark theme (#0a0a0a / #0b0b0b backgrounds), display headings in Bebas Neue / Barlow Condensed, body in Inter, labels in DM Mono / JetBrains Mono.
- Per-page accent via `.<page> .case-heading .accent`: Revel `#7f9ef3`, KINO `#dc2626`, Screenkey purple, ODK `#4ade80`, InformXR `#06b6d4`.
- Section header pattern: `.case-section-header` with `.case-section-number` ("06 /"), `.case-section-name`, `.case-section-line`. Revel's numbering intentionally mirrors the Figma file (duplicates 06 and 08, no 10).
- Revel is designed against Figma file `Xd0wMyVuwMuAQQ5NAsYTzz`, page node `2043:6325`. Match the Figma; do not "improve" it unless asked. Section nodes: hero 2043:6339, 01 6370, 02 6420, 03 6469, 04 6664, 05 9019, 06 9134, 08 fix 9157, 09 arch 6758, 06 explorer 6943, 07 states 7073, 08 self-diag 7166, 11 feedback 7334, 12 hi-fi 7394, 13 outcomes 7405. Figma asset URLs are blocked by the proxy: use `get_screenshot` with `enableBase64Response: true` (the image is also saved under the session's tool-results folder).
- Card style the user likes ("KINO frame"): flat `#111` card, 1px `rgba(255,255,255,0.08)` border, 2px accent line top-left that sweeps across on hover, spaced mono number, condensed uppercase title. Used by KINO problem cards and Revel research cards.
- Every case study ends with a "Next up — View other projects" strip (`.more-work`) of the other project tiles: four per page since 2026-12-29 (InformXR was dropped from the strips because it is hidden site-wide; `informxr.html` still lists five), 4 columns on desktop, 2 at ≤1100, 1 on phones; per-tile `object-position` / `--ts` scale in `style.css` align the baked-in artwork. Keep it in sync if a project is added.
- Home tile grid (2026-12-29, user's choice): 3 columns like the live site; Revel is the only `tile--wide` (span 2, 1880×1000 artwork), Screenkey, KINO, ODK and Chuokam are single 1208×1306 tiles. InformXR tile is commented out in `index.html` (hidden at the user's request; its case study page and `more-work` tiles remain). `assets/home/informxr-tile-wide.webp` and `chuokam-tile-wide.webp` exist for a wide variant if asked. Tile outline is 14% white (30% hover), tile background `#141414`. **Live tiles (2026-12-29):** each tile is `<div class="tile">` holding `<a class="tile-cover">` (artwork + info) and a `.tile-live` device layer revealed on hover / focus (touch: the `.tl-tag` pill toggles it; script is inline at the bottom of `index.html`). All five play recordings (user's choice 2026-12-29, "make it as recorded prototype like other case studies"): Chuokam `chuokam/prototype-phone.mp4` in a `.tl-phone` (the interactive-iframe variant was dropped; the copied prototype at `prototype/chuokam/` is still in the repo, unreferenced), Revel `revel-flows.mp4`, `screenkey/mobile-demo.mp4`, `kino/kino-mobile.mp4`, `odk/odk-production.mp4` in `.tl-phone` / `.tl-browser` frames sized with container units (`--ar` numeric ratio on browser frames). Videos get their `src` on first reveal. Frames are sized with explicit width AND height (`min(100cqw, …)` / `min(100cqh, …)`) and the media is absolutely positioned inside; Safari let the video spill out when the height came from `aspect-ratio`. The logo/meta (`.tile-info`, z-index 3) stays in front of the device with a dark gradient behind it.
- Production-screens video frames follow the ODK style: full-width wrap, 1px `#5a5754` border, 24px radius, video `max-height: 864px` centered.
- Hero background videos (ODK, Screenkey, Revel) start ~2s after load at 60% opacity, fade out on end, show a Replay button.

## Password gates (Revel and Chuokam)

`revel.html` and, since 2027-01-01 (user: "need pw for chuokam"), `chuokam.html` show a lock screen until the visitor enters the password; the check is client-side (SHA-256 compared against `HASH` in the "Password gate" script near the bottom of each file) and the unlock is remembered in `sessionStorage` (`rvUnlocked` / `ckUnlocked`). Both pages use the same hash, so one password opens both. Chuokam's gate is `ck-gate` / `#ckGateInput` (inline `<style>` in its head, terracotta accent); in Playwright tests fill `#ckGateInput` and press Enter first, as for Revel. The password itself is not written anywhere in the repo on purpose (these files are served publicly on the static host). To change it: `node -e "console.log(require('crypto').createHash('sha256').update('NEW').digest('hex'))"` and replace `HASH` in both files.

## Publishing

- **Ask first (user rule, 2026-12-27):** do not republish the preview artifact or hand over a deploy until the user approves the change. Stop at verified local renders (screenshots) and ask. Git commits and pushes are fine; they do not reach the live site.

- Preview artifact (claude.ai): https://claude.ai/artifact/YVmcsS7RdRKqKA2ttscxvW — republish changed files only; large files (videos) are already uploaded.
- Live site: Netlify, custom domain edkims.com. The user deployed the current `main` on 2026-12-25. It is not confirmed whether Netlify is linked to `main` (auto-deploy on push) or was updated by drag-and-drop: after pushing, check the live site (`curl -s https://edkims.com/ | grep -o 'style.css?v=[0-9]*'` and compare to the repo) and, if it is stale, hand the user a `git archive --format=zip main` to drop on the Deploys page, or ask them to link the repo (production branch `main`, no build command, publish dir `/`). No Netlify token is stored for Claude; the user declined to add one.
- Git: work and push on `main`. The older `claude/build-portfolio-website-9hFb7` branch carried the same history during the Dec 2025 sessions and was kept in sync; it can be deleted once Netlify follows `main`.

## Media notes

- Screenkey videos were re-encoded on 2026-12-05 (H.264, CRF 26–27, no audio, faststart): 158 MB → 8.5 MB. Originals are not in the repo.
- `assets/odk/ds-button.mp4` was an empty file until 2026-12-05; the real clip was supplied by the user (also in their Google Drive as `ds-button.mp4`).
- Contact form posts to formsubmit.co with the owner's address; treat that address as private.
