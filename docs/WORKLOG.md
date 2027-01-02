# Work log

Chronological record of what was built and decided, so a new session can pick up without the old conversation. Newest at the bottom. Full detail is in `git log`.

## 2025-11-29 — Site scaffold
- Core pages, shared stylesheet and all project assets committed.
- Revel Fleet Manager case study added alongside Screenkey, KINO, Ondemand Korea and InformXR.
- Landing page tried in a "Sublevel Studio" layout, then reverted.

## 2025-12-01 → 12-03 — Home and Revel iteration
- Selected Projects rebuilt as a tile grid; 3D gallery hero added to the home page.
- Screenkey videos fixed (were 0-byte placeholders); web-demo used as its hero banner.
- Revel: prototype screenshots replaced with the flows video, logo updated, progress bar added, slide images converted to HTML components, inline styles refactored into classes.
- Case-study navs made transparent with a scroll transition; banners extend behind the nav.

## 2025-12-04 — Revel rebuilt against Figma
- `revel.html` rewritten to match the Figma design (file `Xd0wMyVuwMuAQQ5NAsYTzz`, node `2043:6325`), section by section.
- Section numbering, progress-bar labels, feedback kanban counts and fleet-table data corrected to the Figma values.

## 2025-12-05 — Visual parity pass and polish (long session)
Compared every section side by side with Figma screenshots rendered through Playwright, then fixed:
- Research: mono journey steps, white emotion curve with baseline rules, bold PAIN / OPPORTUNITY labels.
- Research insights (05/06/08): Bebas PROBLEM/SOLUTION labels; later the hand-built mockups were replaced by the user's exported before/after images (`assets/revel/*-before.png`, `*-after.png`), with no CSS frame (the PNGs carry their own).
- Architecture: 5-column flow grid with Recover/Failed under columns 3–4 and red connectors.
- Object Explorer: bordered wrapper around a vector HTML toolbar (the supplied image was too low-res) and the Before/After columns; a larger "whole section" rework was tried and reverted at the user's request.
- Device States: white dots/labels. Self-Diagnosis: white mono codes. Outcomes: smaller numbers.
- Hi-Fi: the static table was replaced by `revel-flows.mp4`; frame matched to the ODK production-screens style (full-width, 1px #5a5754, 24px radius, video ≤ 864px).
- Journey map split into its own interactive section "03 / Journey Map": clicking a step / curve dot / column (or arrow keys) highlights it on the curve and in the six-column PAIN / OPPORTUNITY rows; gentle auto-cycle until interaction. A detail-card variant was tried first and replaced with the rows at the user's request.
- Revel hero now plays `revel-flows.mp4` as a background video like the other case studies.
- Research Process inputs laid out as a five-card row, later restyled to the "KINO frame" card.
- KINO: Problem cards ordered 01–04 in the four-across accent-line style; Strategic Architecture rebuilt as three Discover / Watch / Engage loop columns.
- Screenkey: web + mobile demo videos briefly put side by side, reverted to stacked at the user's request.
- Home tiles: Screenkey logo raised to 44px to match the others; a recomposed Screenkey tile image was tried and reverted — original image restored.
- ODK: empty `ds-button.mp4` replaced with the real clip from the user.
- Resume replaced with `Edward_Kim_General_Resume_2026.pdf` (same path, all links unchanged).
- Screenkey videos compressed 158 MB → 8.5 MB.
- Revel password gate added (client-side, SHA-256, sessionStorage; see CLAUDE.md).
- "View other projects" strip added to the end of every case study; per-tile object-position/scale so the mockups line up; meta hidden on phones.
- `main` branch created from the working branch and pushed; both kept in sync.

### Deployment
- 2026-12-25: edkims.com now serves the new build (deployed by the user on Netlify). Verified in a headless browser: Revel gate locks on load and unlocks with the password, hero video plays, journey map interactive, "View other projects" strip present on every case study, new resume (65,151 bytes), compressed Screenkey videos and the restored ODK Button clip all live.
- Whether Netlify is now linked to `main` or was deployed by drag-and-drop is not known from here; if a later push does not show up on the live site, it was drag-and-drop and needs repeating.
- A Netlify token was declined, so Claude cannot deploy directly.

## 2026-12-27 — WebGL hero tried and reverted
- The home hero's CSS-3D corridor was rebuilt as a three.js WebGL scene (smooth walls, lit screens, reflective floor, bloom) in commit `231364a`, then reverted in `4045c6e` at the user's request ("change it back and do not publish it"). The CSS hall in `js/hero-hall.js` is the hero. Do not reintroduce the WebGL version unless asked; the commit is in history if it is ever wanted.

## 2026-12-27 — Chuokam case study
- New `chuokam.html` built from the user's own materials: the PRD / competitor analysis Google Doc (Dec 6), the Figma file (personas, journey map, foundations, logo concepts, 200+ final screens, final user flow with payments and edge cases, tap map, marketing site), the Korean dev-status PDF (Dec 12, seven design questions), the HTML prototype artifact and the Seoul sticker set.
- 13 sections in the house format: Overview, Problem, Market Research (stats, competitor table, insights), Personas & Journey, PRD (positioning, pillars, P0 / non-goals / NFRs), AI Design Process (six-step timeline, tap map, human-in-the-loop decisions), Brand & Design System (tokens rendered in HTML, logo, type, stickers), User Flows, Hi-Fi screens, Monetization, Edge Cases & Handoff, Marketing Site, Outcomes & roadmap.
- Assets in `assets/chuokam/` (~4 MB, webp). Wordmark `chuokam-title.png` was cut from the Figma cover and recolored cream. Home tiles `assets/home/chuokam-tile.webp` (portrait) and `chuokam-tile-wide.webp` composed from prototype artwork on the paper grain.
- Home grid moved to 4 columns with two featured tiles; the "View other projects" strip now holds five tiles on every case study. `style.css?v=17`.
- Verified at 1920 / 1100 / 400 with no horizontal overflow and no console errors. Not deployed: Netlify is not linked to `main` (confirmed on Dec 27, pushes do not change the live site), so the user needs to drag-and-drop a new build or link the repo.

## 2026-12-27 — Chuokam v2: native components and prototype video
- Replaced every pasted Figma screenshot with components in the site's dark system: persona cards (KINO frame, Instrument Serif quotes, Gaegu stamps), an interactive seven-stage journey map (steps, SVG emotion curve, Doing / Thinking / Touchpoints panel, Pain and Opportunity rows, auto-cycle), flow diagrams as linked nodes (first launch, take a picture, get Plus), a tap-map table, the wordmark and alternates set in the real fonts, a type specimen on paper, spacing / radius / elevation specs, a paywall-moments table, device frames for the remaining screens and a browser frame for the marketing site.
- Recorded the HTML prototype with Playwright (41 s, onboarding → tour → today's page → strip → edit title → share) at 1920×1080 for the hero background (fades in after 2 s at 60%, replay button) and at phone size for the Prototype section, which replaced the all-screens wall. Encoded H.264 CRF 26–27, no audio.
- 14 sections, `style.css?v=18`. Deleted the unused Figma exports from `assets/chuokam/` (now 25 files, 6.1 MB incl. videos). Verified at 1920 / 1300 / 400 with no overflow or console errors.
- Not published, not deployed: awaiting the user's approval (rule in CLAUDE.md).

### Open ideas / not done
- Clean up `assets/`: several duplicate images under different names (e.g. `kino/mobile-screens.png` = `final-mobile-1.png`, `odk/odk-production.mp4` = `odk-hero-bg.mp4`).
- Overview detail rows and the competitive table overflow slightly at 420px wide.
- Delete the `claude/build-portfolio-website-9hFb7` branch once Netlify follows `main`.

## 2026-12-29 — Home grid: InformXR hidden, three columns
- Artifact comments: tile outline dimmed (6%/18%, then 4%/12%); "revert the selected projects grid before removing InformXR" → restored; "replace chuokam in inform xr section" → swapped (InformXR wide, Chuokam single; built `assets/home/informxr-tile-wide.webp`); then chat: "remove inform xr / hide it" + "I want to keep this grid layout" (screenshot of the live 3-col grid) → InformXR tile commented out, `.tile-grid` set to 3 columns (Revel wide, four singles), published as preview v174. Live site still manual (drop zip).

## 2026-12-29 — Live tiles, Chuokam in the hero, card outlines (preview v175)
- Comment "add chuokam prototypes in this banner as well" → `assets/hero/ck-{cam-layout,pick,reveal,edit}.webp` added to `works[]` in `hero-hall.js` (`?v=2`).
- Comment "make the mockup screens more interactive. show live prototype if possible inside the devices" → tiles rebuilt as cover link + `.tile-live` device layer; Chuokam iframes the HTML prototype (`prototype/chuokam/`, 15 files, 1.3 MB), the other four play their demo mp4s in CSS phone/browser frames. Verified: hover reveals, Chuokam prototype responds to clicks inside the tile, sizes correct at 1920/1100/400 (container-query units).
- Comment "background outline is too dimmed" + chat "selected projects blended to each other" → outline 14%/30%, tile bg #141414, gap 20px.
- Netlify still manual; zip rebuilt from `main`.

## 2026-12-29 — Chuokam hero = website scroll video; tiles all recorded; Safari frame fix (preview v177, version 1798532432-5bc2)
- Comment "replace mobile prototype with this website in full width view like other case studies … make it as prototype scroll video" → recorded the Chuokam marketing site artifact (`6222nG7fcrTwZXy9MNAH8p`) at 1920×1080 with Playwright (2.5 s hold, eased glide between sections, 2.6 s pause each, glide back to top; 36 s) → `assets/chuokam/website-scroll.mp4` (1600×900, H.264 CRF 25, 4.5 MB) + poster. `chuokam.html` hero points at it; the `translate(-26%)` offset for the old phone recording was removed so it is centred full-width like ODK/Screenkey. Old `prototype-hero.mp4` left in place, unused. Meanwhile the background comment-reply had answered the same thread by changing **section 10** (`A record of the …`) to a browser-framed scroll video of the site (`prototype-web.mp4` 1440×900, 7.5 MB, + poster, copied from the preview into the repo) and rewording its step list; both changes are kept, so the site now appears in the hero (ambient, 60%) and in section 10 (focused). The phone prototype recording is no longer shown on the case study page, only in the home tile.
- Comment "when hover i like showing prototypes but lets move the logo forward" → `.tile-info` z-index 3 (above the device layer) with a bottom gradient behind it; device area ends at 22% from the bottom (20% on the wide tile, 24% on phones) so phones stop above the logo.
- Comment "make it as recorded prototype like other case studies" (Chuokam tile) → iframe replaced by `prototype-phone.mp4` in the same `.tl-phone`; tag "Prototype". `prototype/chuokam/` kept in the repo, unreferenced.
- Chat (two Safari screenshots): "the prototype doesn't fit in the device mockup" → the video spilled out of `.tl-phone` / `.tl-browser` in Safari because the frame height came from `aspect-ratio` and `height:100%` on the video resolved against nothing. Frames now get explicit width and height (`min(100cqw, 100cqh·ratio)` / `min(100cqh, 100cqw/ratio)`) and the media is absolutely positioned inside (phone: 2.8% / 1.3% inset; browser: below the 26px bar). Chromium verified all five videos inside their frames at 1920/1760/1100/400; no WebKit build in the container, so Safari is unverified here.
- `style.css?v=21` on all 7 pages.

## 2026-12-29 — "View other projects" = 4 tiles; Chuokam editorial pass with current Figma screens (style.css v22)

- Comment a68cfbd6 (InformXR tile in the Chuokam strip, "update with chuokam case study"): the InformXR tile was removed from the `.more-work` strips of revel/screenkey/kino/odk/chuokam (InformXR is hidden site-wide); each strip now shows the other four projects, Chuokam included. `.more-work-grid` is 4 columns (2 at ≤1100, 1 at ≤600). `informxr.html` is unchanged (five tiles).
- Comment 81f5cc79 (chuokam.html, "too many repeating boxes, add visuals, use the most up to date UI from Figma"): 20 screens re-exported from the Final Design page (Piad User / Free User / Edge cases sections) and converted to webp (`s-*.webp`, 1x only: Figma's `get_screenshot` does not upscale past the node size); hero-hall `assets/hero/ck-*.webp` regenerated from them. Layout: numbered hairline lists replace the card grids (problem, insights, pillars, Plus rules); stats/outcomes are open figures on hairlines; personas = Mina on a cream paper card with washi tape, a tilted phone and a Gaegu stamp + three hairline rows; AI process = vertical timeline; two phone pairs (Welcome+Onboarding, Calendar+Share) beside lists; key screens now 10 (adds Share, Add photos) in 5 columns; new "Plus, as it appears in the app" row (D1, D7, G5, G3c); positioning quote, ground rules, tap map, "how it fits", handoff, sticker tiles, plan rows and outcome stats are unboxed. Journey map, design system, flows and tables untouched. Old screens backed up in the session scratchpad only.
- Verified in Chromium at 1920 / 1100 / 400 (no new horizontal overflow; the pre-existing ones at 400 are the hero video and the competitor table inside its scroll wrap). edkims.com not deployed (user: "Not yet").

## 2026-12-30 → 2027-01-01 — Chuokam trimmed by comments; all Korean text removed; Live Prototype section (style.css v26)

Most of these were handled by the comment auto-reply directly on the preview artifact and then pulled into the repo (commits de5ce4d, d4e0b62, c9b1e75); the repo now mirrors preview version 1798766216-97d6 plus the Live Prototype gutter fix below.

- Journey map (ce7e4b95 / f46b70d6): the seven Korean stage labels removed; tabs show number + English only. CSS rule `.ck-jm-step-kr` is now unused.
- "remove all koreans from the case studies, the hiring manager won't understand" (3a335687): every Hangul string in the HTML is English now (hero intro, persona stamps and copy, problem list, brand alternates, sticker captions, C4 flow node, ODK calendar weekday headers Fri–Thu). Korean still appears inside app screenshots / the recorded prototype (in-app sticker labels, King Sejong statue pedestal); those are product art, not page copy.
- Stickers (c67ad91f): the eight Seoul stickers are now real exports from Figma Components › Stickers › Seoul Sticker (`18:883`, symbols `18:843…18:878`), icon art only; captions English (Hanok gate, Bukchon hanok, Gyeonghoeru, Palace sketch, Dancheong, Geunjeongjeon, Gwanghwamun, King Sejong).
- Sections removed on request: 12 Edge Cases & Handoff (aba1aa67), 13 Marketing Site (eb16ff8f), the tap map + "How it fits together" (9963e5ac / efb5fbcc), "Where the human stayed in the loop" (74d78c9b), the paywall-moments table in Plus (f6c1006e). AI process = 3-column grid (056ab631); user flows = panels with a 4-up step grid (2b10ee80); launch targets/roadmap moved above the outcome stats (b8c7d407).
- New section 12 / Live Prototype (c3a792f6 → 7e26a3c4 → 2c114ef7 → 86510e5f → 46c9aa36): first an iframe of `prototype/chuokam/`, then replaced by a ~48 s screen recording `assets/chuokam/prototype-flows.mp4` (+ poster) in a `.ck-device` inside `.ck-device-frame`, two columns text | phone. Final gutter fix (repo): `#case-live .ck-proto` is `minmax(0,1fr) 420px`, gap 80px, max-width 1180px, frame `justify-self: start; width: min(420px,100%)`; single column ≤1100. Outcomes is 13.
- Section count: 13 (01 Overview … 12 Live Prototype, 13 Outcomes & Next). `website.webp` and the `s-edge-*.webp` screens are unreferenced but kept.
- Thread a68cfbd6: the user declined the posted reply; left alone. edkims.com still not deployed ("Not yet").
- 2027-01-01 chat "need pw for chuokam": `chuokam.html` now has the same client-side password gate as Revel (`ck-gate`, `#ckGateInput`, `sessionStorage` key `ckUnlocked`, same `HASH` so one password opens both). Tested in Chromium: locked on load, page content hidden, wrong password shakes + error, correct password unlocks and stays unlocked after reload. Gate copy: "This work is in progress."
- 2027-01-01 comment d41100b0 ("use chuokam logo here", gate title): `#ckGateTitle` now holds `assets/chuokam/chuokam-title.png` (220px, max 70%) instead of the Bebas text. Preview version 1798777422-cf0f.
- 2027-01-01 "Deploy to edkims.com": live site was still on style.css?v=16 (Dec 25 build), so Netlify is confirmed NOT linked to `main`. Handed the user `git archive` zip of f16e476 (174 MB) to drop on the Netlify Deploys page. Verify afterwards with `curl -s https://edkims.com/ | grep -o 'style.css?v=[0-9]*'` (expect v=26) and that `/chuokam.html` contains `ckGate`.
- 2027-01-01 comment 1430ec94 (home hero, "revert hide chuokam mockups for now"): the four `assets/hero/ck-*.webp` entries in `js/hero-hall.js` `works[]` are commented out (files kept), `hero-hall.js?v=3`. Hall renders 29 screens, none Chuokam. Uncomment the four lines to bring them back.
- 2027-01-01 "publish this version": api.netlify.com is not allowed from the session and the user declined a Netlify token again, so Claude cannot deploy directly. Deploy path remains the `git archive` zip (d3ff735) on the Netlify Deploys page, or linking the site to GitHub `main`.
- 2027-01-01 **Deployed to edkims.com** by the user (zip of 0abeeb7 dropped on Netlify). Verified live: all pages on style.css?v=26, hero-hall.js?v=3, chuokam.html gated with logo, revel gated, style.css sha matches repo, prototype-flows.mp4 and sticker exports served byte-for-byte. Netlify still NOT linked to GitHub.
- 2027-01-01 comment f6e9ef13 (Live Prototype video, "add frame like other case studies, eg screenkey"): the CSS phone bezel + radial glow is replaced by the Screenkey/ODK production-video box: `.ck-live-fig` > `.ck-live-frame` (1px `#5a5754`, 24px radius, black, 24px padding), video `max-height: 760px`, 12px radius, caption below. Grid column 440px. style.css v27.
- 2027-01-01 handed the user a second deploy zip (303c8ba, Live Prototype frame) for Netlify. Verify after upload: `/chuokam.html` contains `ck-live-frame`, pages on `style.css?v=27`.
- 2027-01-01 comment e046b908 (home tiles, "outline is too stand out, see attached reference"): the reference image does not reach Claude through comments, so a first pass was made blind: tile border 6% white (16% hover), 18px radius, background #121212, faint inset top highlight; `.tile::after` inherits the radius. style.css v28. Thread left open asking for the reference to be pasted in chat.

## 2027-01-02 — Home: tiles restyled per references, page background lighter than the tiles (style.css v32)

- Background agent (threads e046b908, 1b023cb0): tiles lost their hard outlines (20px corners → then "bento" pass: 4px corners, 8px gaps, black `#050505` tiles on a grey `#1a1a1a` `.tile-grid` panel), cover art at 82% opacity until hover. Pulled into the repo (artifact 1798847997-76c7); my own interim tile rule (0b9488c) was dropped in favour of it.
- Comment 5df83ec9 ("I don't like this frame distinguished as a different section with another background color; make the whole homepage background a little lighter than the case-study frames"): `index.html` body now has class `home`; `body.home { background: #141414 }`, home nav gradient recoloured to match, `.tile-grid` panel removed (transparent, no padding, 12px gap), tiles stay `#050505` with 6px corners. Other home sections inherit the body colour; the hero hall keeps its own dark scrim. Case-study pages are unchanged (`#080808`).
