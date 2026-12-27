# Changelog

## r58 (2026-12-27) - Copy accuracy
Branch `release/r58-copy-accuracy`. Builds on r57. Every change is in Spanish and English, in the pages, `/acento`, `/highlights`, `agents.md` / `agents.txt` / `llms.txt` and Clippy's knowledge base.

- One list of AI tools, confirmed by Tomás, with a new Code group (Claude Code, ChatGPT Codex, v0, Lovable). The tools named inside each past work stay as they were.
- Plain hyphens instead of long dashes in every text of the site. NotebookLM stays in the AI tools list. Clippy's Go Broadway! answer names La Nación as an example of the press coverage.
- RADIO MAGAIBA: 2,000+ watch hours, 14,500+ views and 450+ subscribers (YouTube Studio and the public channel) instead of 1.9 million hours; told as an early use of Suno v3, with a main stream of 23 days straight. The yen comparison is now "roughly three times".
- Air New Zealand: the agencies line says what Tomás did: the day-to-day of five agencies, with briefs, reviews and approvals.
- The Burger King ad and the AY NOT DEAD campaign are labelled as experiments, without "WIP". The two pitches name their brands: Jumex and Subway.
- "On pilot productions" added to the production time figure where it was missing (AI experiments page and FAQ).
- Stone Movistar founders grouped by company: Cinco Yardas (Natalí Doreski and Corina Bespresvany) and Ideasports (Gustavo Weledniger).
- Home: closing question with a link to `/contact`, and the last update date.
- The video comparator says the feature was not in Dropbox Replay or Frame.io when it was built. Clippy describes Autonomous Ad Agency as discontinued.
- `/magaiba`: two broken press links and one about another topic removed; the RT headline is the real one.
- `/timeline`: the link of the production company block has a proper accessible name.
- `/canva_productora`: neutral reference image.
- `/drafts/*` and `/tool-suite/*` are no longer served; their files are in `archive/`.

## r57 (2026-12-23) - BECOME and Cada Una
Branch `release/r57-consulting-updates`. Builds on r56. Every change is in Spanish and English, in the pages, `/acento`, `/highlights`, `agents.md` / `agents.txt` / `llms.txt` and Clippy's knowledge base.

- `/work/independent-consultant` and `/timeline`: two new engagements first. BECOME, Partner, NOV 2026-PRESENT (in partnership with Natalia Gonzalez Amato; Tomás designed and built its website, becomemarketing.la, with AI), and Cada Una, Marketing & AI Automation Consultant, OCT 2026-PRESENT. On the timeline, a still of becomemarketing.la orbits the BECOME planet: hover shows it larger, click opens the site in a new tab. New anchors `#become` and `#cada-una`.
- Case pages (consulting, Air New Zealand, Disney, agencies): the RESULTADOS / RESULTS band at the top is removed. `components/case-results.tsx` and its styles stay in the repository, unused.
- The 2024-2026 production company client is now described as "Productora boutique" / "Boutique production company". Its anchor is `#productora-boutique` and its video window AI_PITCHES. The `/canva_productora` webapp texts follow.
- Air New Zealand: Tomás was part of the regional marketing team and launched the brand together with Natalia Gonzalez Amato, Marketing Manager, and the rest of the team. "Led brand positioning" becomes "Worked on brand positioning".
- `/work/ai-experiments`: the sandwich pitch video was shown twice. It leaves the 2026 block (now three items) and stays under 2025; the timeline and `/acento` use the same name for it.
- `/work/independent-consultant` on phones: the title no longer makes the page 5 px wider than the screen.
- `qa/run.mjs`: checks updated to the new names.

## r56 (2026-12-23) - Security updates and lighter images
Branch `release/r56-security-images`. Builds on r54 (r55 was a local design draft, not released). No change to content, copy or looks, so nothing changes in ES/EN, `agents.md` or Clippy's knowledge base.

- Next.js 15.5.12 → 15.5.31 (and `eslint-config-next` to match), with the security fixes published for the 15.5 line. Other packages updated with `npm audit fix`, without breaking changes.
- `npm audit` goes from 13 affected production packages (1 critical) to 3 (none critical). What is left: `zod` 3 (installed but not used by the site), and the `postcss` bundled inside Next, which also flags `next` itself and is only fixed in Next 16.
- Clippy's image: `clippy-character-320.webp` (20 KB) instead of the 1.4 MB PNG. The PNG stays in the repository.
- About portrait: `images/cuadrada-720.webp` (23 KB) instead of the 573 KB JPG, which `/acento` still uses.

## r54 (2026-11-24) - New GitHub account name
Branch `release/r54-repo-owner`. Builds on r53. The GitHub account `tpportfolio` is now `tomasportfolio`; the old name is free, so links that relied on the redirect are updated.

- Maps Lead Extractor: the "Open source on GitHub" link in `/work/ai-experiments` and the ES/EN text in `agents.md` / `agents.txt` / `llms.txt` (`lib/agents.ts`) now point to `https://github.com/tomasportfolio/maps-lead-extractor`. The link is the same in both languages; Clippy's knowledge base did not mention it.
- `CLAUDE.md`: the production repository is `tomasportfolio/tpportfolio`.
- Older entries in this changelog keep the old name: they describe what was true then.

## r53 (2026-11-24) - Project documentation
Branch `release/r53-docs`. Builds on r52. Documentation only: no change to the site, content, copy or looks, so nothing changes in ES/EN, `agents.md` or Clippy's knowledge base.

- `CLAUDE.md` rewritten: the five rules plus the years-of-experience rule (`lib/career.ts`), Clippy on the free tier, archiving instead of deleting; the stack, the commands, where things live (including `lib/site-state.ts` and `qa/`), how to promote to production and roll back, and known build traps.
- `qa/PROGRESS.md` is now only the QA log: the header no longer says r43 is waiting, the old "next step" is gone and the r52 run is added.

## r52 (2026-11-10) - State you can address: language and AI filter in the URL
Branch `release/r52-site-state`. Builds on r51. No change to content, copy or looks.

- Language is no longer memory-only: `?lang=en` (or `?lang=es`) on any page opens it in that language, the choice made with the ES/EN switch is remembered between visits, and `<html lang>` follows it. Without a parameter or a stored choice the site opens in Spanish, as before. The parameter survives the intro redirect.
- `/work/ai-experiments?filter=imagen|video|audio` opens that filtered view; using the filter updates the address.
- New `lib/site-state.ts`: the one place for the names of the site's state (URL parameters, storage keys, intro cookie, mobile menu events). The layout, the contexts, the sidebar and the middleware read them from there.
- `public/intro.html` no longer writes `tp_intro_seen` (nothing read it).
- QA (`qa/run.mjs`): test loads never add to the public visit counter.
- The webapps (`/canva_productora`, `/comparador_videos`, `/unyellower`, `/comparador_imagenes`, `/pdf_toolkit`) open in the visual mode the visitor is browsing the site in: the site keeps their theme keys in step.
- The assistant (`components/floating-assistant.tsx`) is an explicit state machine (panel closed/open; request idle/pending/answered) instead of three booleans and an effect; its state is readable from the DOM. Same behaviour.
- Music Lab: the player's state (loading/playing/paused/ready) is derived in one place and readable from the DOM (`data-player-state`).
- Removed three components nothing used: `video-player.tsx`, `media-gallery.tsx`, `content-carousel.tsx` (still in the r51 tag).
- `agents.md` / `llms.txt`: how to choose the language and the AI filter by address (ES/EN); notes about the site's inner workings (menu order, the old `/home-variant` alias, the intro mechanism) are gone, so the file only carries what helps a visiting agent.
- Known limit: the HTML served is still Spanish; English is applied on load.

## r51 (2026-10-23) - "GEN_MARKETER.exe" only in the sidebar
Branch `release/r51-no-role-home`. Builds on r50.

- Home: the "GEN_MARKETER.exe" line under the name is gone; it stays only in the sidebar brand, top left (on mobile, inside the menu).

## r50 (2026-10-23) - A more compact project list on the home
Branch `release/r50-compact-home`. Builds on r49.

- Home: less space between the intro text and the PROJECT DATABASE title, and between that title and the project windows.
- Home: the project windows are 2% wider (97% of the column) and 5% shorter (minimum height 10.92 / 11.62 / 14.08rem on mobile / tablet / desktop).

## r49 (2026-10-23) - Tighter gap above the project list; shorter project windows
Branch `release/r49-spacing-cards`. Builds on r48.

- Home: less space between the end of the intro text and the PROJECT DATABASE title (desktop 58px → about 39px; mobile about 45px → 32px).
- Home: the project windows are another 7% shorter (minimum height 11.49 / 12.23 / 14.82rem on mobile / tablet / desktop).

## r48 (2026-10-23) - Shorter home project windows without "[ACCESS DATA]"; weekly regeneration
Branch `release/r48-cards-weekly`. Builds on r47.

- Home: the project windows are 7% shorter (minimum height 12.35 / 13.15 / 15.94rem on mobile / tablet / desktop) and no longer show the "[ACCEDER A DATOS]" / "[ACCESS DATA]" line; the whole window is still the link to the case.
- Pages, `agents.md`, `llms.txt` and the share image regenerate once a week instead of once a day (`revalidate = 604800`): enough for a number that changes every August.

## r47 (2026-10-23) - Home project windows: shorter, smaller text
Branch `release/r47-cards-tweak`. Builds on r46.

- Home: the project windows keep the r46 width (95% of the column) and are 3% shorter: minimum height 13.28 / 14.14 / 17.14rem on mobile / tablet / desktop. The height is a minimum, so a card with more text grows instead of squeezing "ACCESS DATA" against the bottom edge (it happened on mobile).
- Home: the text inside the project windows is 2px smaller (title bar, year, client, lines, ACCESS DATA), never under 12px. On mobile it was 13px, so it goes to 12px.

## r46 (2026-10-23) - Years of experience count themselves; smaller project windows on the home
Branch `release/r46-years-auto`. Builds on r45.

- Years of experience are calculated from August 2007 (`lib/career.ts`) instead of a fixed "18": today it says 19, and it goes up by itself every August. Everywhere it appeared: home intro and "In short", About (text and metadata), site description, share image, Acento version, `agents.md` / `llms.txt` (also `/acento`), CLIPPY.EXE knowledge base (`{{CAREER_YEARS}}` in `content/assistant/*.md`, filled in when it is read) and the long intro (small script).
- Pages, `agents.md`, `llms.txt` and the share image regenerate once a day (`revalidate = 86400`), so the change shows up without a new deploy.
- Home: the project windows are 5% smaller (width and height), centered in their column.

## r45 (2026-10-23) - Home adjustments; 3 s boot with the white rabbit on /highlights
Branch `release/r45-home-ajustes`. Builds on r44.

- Home: the name keeps glitching, at a slower pace (3 s skew, 12 s slices); the marquee is gone.
- Home: the moving scanline is fainter and waits 4 s between passes (10 s cycle: 6 s pass + 4 s pause).
- Home: the intro text is wider (up to `max-w-6xl` on desktop, full width on mobile).
- CLIPPY.EXE is on screen from the start again on every page (r44 delay on the home removed).
- `/highlights`: the boot lasts about 3 s (it was ~1.5 s) and signs off with the white rabbit (same glyph as the long intro) at the bottom. Any key, scroll or touch still skips it.
- `agents.md` / `llms.txt`: no content change.

## r44 (2026-10-23) - A calmer home
Branch `release/r44-home-calma`. Builds on r43.

Feedback from someone outside the field: the home felt overwhelming on arrival. Same terminal look, lower volume (ES and EN, same components):

- One strong effect up top: the intro text keeps typing itself; the name glitches once on arrival and then settles; the marquee stands still.
- Softer neon glow on the home titles, softer scanlines, and the status line at the bottom blinks three times and stops.
- Intro text 2px smaller on desktop (24px → 22px); more space before the work.
- The work comes right after the intro; the "In short" band moves below the projects (still visible text for search and AI engines).
- CLIPPY.EXE appears on the home once the visitor scrolls or after 12 seconds; on every other page it is there from the start.
- `agents.md` / `llms.txt`: no content change.

## r43 (2026-10-22) - the8bureau webapps on v2; fixes from the pre-release QA
Branch `release/r43-webapps-v2-fixes`. Builds on r42 (QA tooling in `qa/`).

- Webapps on the8bureau v2: Canva Productora, Comparador de videos and Unyellower come from the v2 tool suite (2026-10-14); the PDF Toolkit is rebuilt with its v2 skin; Side-by-Side Image Compare gets the v2 header and window (it had the old one). Shared skin in `public/t8b/` (the old `public/tool-suite/` stays as a backup).
- Webapp headers link only to the tools that exist on the site (no Prompt Studio, Shrink, YT-DLP or Brand); "← the8bureau" goes back to AI experiments.
- Header text of the React webapps is readable in dark mode (it came out almost black).
- Accessibility: every field of the five webapps has a name; the PDF drop area is a label around its file input (no input inside a button); the image comparer's sliders and tabs are named correctly.
- AI experiments: Escape closes the popups (the image viewer first, then the gallery).
- Mobile: the menu button hides while scrolling down and comes back when scrolling up, so it no longer covers links; keyboard focus always shows it.
- No sideways scroll: `/timeline` (an orbiting video label passed the right edge at 1024px) and Canva Productora (its 1080px preview scaled to 50% kept its full layout width).
- QA on r43 (`qa/run.mjs`, 408 loads): 0 console errors, 0 failed requests, 22/22 interactions, no overlaps, no sideways scroll; remaining axe items are the existing design ones (contrast, small labels).

## r41 (2026-10-22) - boutique production company pitch animatics back on the consultant page
Tag `r41`. Builds on r40.

- `/work/independent-consultant#productora-boutique`: the boutique production company block shows again "Pitch Jugos México - Animatic" (U6_3OB7ljvY) and "Pitch Sandwiches México - Animatic" (zW8DP4fr7xA), in a PARADISE_PITCHES video window with thumbnails.
- `agents.md` / `llms.txt`: the boutique production company entry mentions both animatics with their links (ES/EN).

## r40 (2026-10-22) - Text uses the full width of each window
Branch `release/r40-full-width-text`. Builds on r39.

- Text inside the site windows (PROJECT_OVERVIEW, STRATEGY_AND_LAUNCH and the rest of the work pages, About, Contact) no longer stops at 78 characters per line: it fills the window. With Geist Mono that limit cut every line at about 70% of the window on desktop.
- The description under each video also uses the full width next to the previous / next buttons (it stopped at 65 characters).

## r39 (2026-10-22) - Two the8bureau webapps on the site; Maps Lead Extractor code; "when it makes sense to talk"
Branch `release/r39-webapps-contact`. Builds on r38.

- New webapp `/pdf_toolkit` (the8bureau PDF Toolkit): convert PDF pages to PNG/JPG with adjustable quality, combine 2 PDFs into 1 image, merge several PDFs into one. Static export served from `public/pdf_toolkit/`; everything runs in the visitor's browser.
- New webapp `/comparador_imagenes` (the8bureau Side-by-Side Image Compare): two images with synced zoom and pan, side by side or with a slider. Static export served from `public/comparador_imagenes/`; images never leave the browser. Its service worker and install banner were left out so nothing registers on the portfolio's scope.
- AI experiments: both apps get a card with live preview in VIBE-CODING: WEBAPPS, and a "Try it on this site" link in the the8bureau block (PDF TOOLKIT in "new in v2", SIDE-BY-SIDE IMAGE COMPARE in the tools list).
- MAPS LEAD EXTRACTOR card: link "Open source on GitHub" to https://github.com/tpportfolio/maps-lead-extractor.
- Contact: new block "Cuándo tiene sentido hablar / When it makes sense to talk" with three situations (launch in Latin America, brand in transition, producing faster with AI without losing brand judgment).
- `agents.md`, `agents.txt`, `llms.txt` and Clippy's knowledge: the two new webapps, the Maps repo and the contact block, in Spanish and English.

## r38 (2026-10-22) - Results first on each case; AI experiments tweaks; new the8bureau screenshot
Branch `release/r38-cases-ai-tweaks`. Builds on r37.

- Case pages (`/work/air-new-zealand`, `/work/walt-disney-company`, `/work/independent-consultant`, `/work/agency-experience`): a RESULTS band at the top, before the videos, with the key figures (Air New Zealand: 3x visitors from Argentina in 2 years, "distance is a barrier" 50% → 24%, USD 500K+).
- AI experiments, 2026 block: the Messi Ad BURGER KING (WIP) and Product Demo SUBWAY videos play in place when clicked (no popup), with a "Watch on YouTube" link under them.
- Fashion Campaign AY NOT DEAD: the campaign video (https://www.youtube.com/watch?v=44ri50qIiFw) is the first item of the gallery and plays in its viewer.
- UGC content: the generic YouTube search link is gone.
- the8bureau: new control-dashboard screenshot, shown at its full height and top-aligned with the text.

## r37 (2026-10-22) - Geist Mono, "In short" band, new intro text; FAQ moved to agents.md (draft)
Branch `release/r37-home-geist-strip`. Builds on r36. Not promoted yet.

- Typeface: Geist Mono across the site (self-hosted). `/acento` keeps its own type.
- Home: the new intro text (r34) and, under it, an "EN RESUMEN / IN SHORT" band as wide as the project grid, with the label above the line.
- The FAQ block leaves the home; its six questions and answers now live in `/agents.md`, `/agents.txt` and `/llms.txt` (Spanish and English).
- The intro text is now read in full by screen readers (it was hidden from them while typing).
- Measured with AEO_GEO_V2 on the home: Overall 57 (production with the FAQ block: 77).

## r36 (2026-10-22) - Meta's indexer allowed; descriptive alt text on video images
Branch `release/r36-agents-a11y`. Builds on r33 (production). No visible change.

- `/robots.txt` now also names `meta-webindexer` and `Meta-ExternalFetcher` (Meta AI / Muse).
- Video thumbnails and stills (timeline satellites, video windows) have descriptive alt text in Spanish and English ("Miniatura del video: <título>"), instead of empty alt text.

## r33 (2026-10-15) - Audit tools can read the site; summary and FAQ on the home
Branch `release/r33-crawler-access`. Builds on r32.

- The intro screen is now shown only to real browsers (they send `Sec-Fetch-Dest: document`). Scripts and audit tools such as curl, node-fetch or the8bureau got the intro (a page with no text) before, which is why the re-run analysis still read "Portfolio Boot". Known crawlers still get the real page by name.
- The pattern that recognises crawlers no longer matches the Claude desktop app's browser (it contained "Claude"); it now lists ClaudeBot, Claude-User and Claude-SearchBot.
- Agents that ask the home for `Accept: text/markdown` get the bilingual summary (`/agents.md`).
- Home: a short summary (TL;DR) under the title, and a FAQ at the end with six questions and short answers (Spanish and English), with FAQPage structured data and an "updated" date. Facts only from the site.
- `/agents.md`: unchanged. No new content beyond what the site already said.

## r32 (2026-10-15) - /v2 becomes /highlights
Branch `release/r32-highlights`. Builds on r31. No content changes.

- The work-first version now lives at `/highlights` (it was `/v2`). `/v2` redirects to `/highlights` permanently.
- Canonical URL, intro exclusion and the note in `/agents.md` (Spanish and English) follow the new name.
- Still not indexed, still outside the sitemap.

## r31 (2026-10-15) - Home title
Branch `release/r31-home-title`. Builds on r30.

- The home kept its old title ("Tomás Peró | GEN_MARKETER.exe") because the page set its own. It now reads "Tomás Peró | Brand Strategist y líder de marketing", with its canonical URL.

## r30 (2026-10-15) - Visibility for search engines and AI
Branch `release/r30-ai-visibility`. Builds on r29. No visible change for visitors.

- Crawlers get the real pages: search engines, AI crawlers and link previews (GPTBot, ClaudeBot, PerplexityBot, Googlebot, LinkedIn, WhatsApp...) are no longer sent to the intro. Until now every bot only saw `/intro.html` ("Portfolio Boot", no text), which is what external audits measured. People still get the intro.
- `/robots.txt`: open to everyone, with explicit rules for AI crawlers; only `/api/`, `/drafts/` and `/home-variant` are closed. Points to the sitemap.
- `/sitemap.xml`: the ten public pages plus `/agents.md` and `/llms.txt`.
- `/llms.txt`: the same bilingual summary as `/agents.md`.
- Metadata: a title (30-60 characters), description (120-160), canonical URL, Open Graph and large Twitter card on every public page; shared preview image (`/opengraph-image`) and a favicon (`/icon.svg`).
- Structured data (JSON-LD): Person and WebSite on every page, ProfilePage on About. Only facts already on the site; LinkedIn as the external profile.
- Security headers: nosniff, referrer policy, frame options, permissions policy and HSTS.
- `/v2` keeps noindex, with a Spanish title and description and its own canonical. `/acento` is unchanged (it keeps its own metadata and noindex).
- `/agents.md`: notes about `/llms.txt` and crawler access (Spanish and English).

## r29 (2026-10-15) - Work-first version at /v2
Branch `release/r29-v2-work-first`. Builds on r28. The current home (`/`) and every other page are unchanged.

- New route `/v2`: an alternative home where the work comes first. Eight cases (Air New Zealand, boutique production company, The Walt Disney Company, Stone Movistar, Airtm, AI experiments, $MAGAIBA, agencies), each opening with its result, then a video and the text as context, and a link to the full case.
- Air New Zealand opens with 3x visitors from Argentina in 2 years (+225% in the first year) and "distance is a barrier" dropping from 50% to 24%.
- Every case shows its dates and duration in the title bar; AI experiments reads "late 2022 - ongoing".
- The career story stays at the end as a short thread, with links to the timeline, About and Contact.
- Boot as texture, not as a gate: `/v2` skips the intro page; a short boot screen (same lines and look) shows over the page for about 1.5 s, lets clicks and scroll through, and goes away with any key, scroll or touch. Once per browser session; off with reduced motion.
- `/v2` is not indexed.
- `/agents.md` and the assistant's knowledge base: new Air New Zealand results (Spanish and English), and a note about `/v2`.
- Windows: on narrow screens, long title-bar text (dates, duration) moves under the title.

## r28 (2026-10-14) - New reel link
Branch `release/r28-reel-link`. Builds on r27 (current `main`).

- The REEL 2025/2026 video is now https://youtu.be/bC8TGT4mD3Q (it was https://youtu.be/5T6cRU6AdNs). Changed in the AI experiments page, in `/agents.md` and `/agents.txt` (Spanish and English) and in the reel of the Acento version.
- No other change.

## r27 (2026-10-14) - "Acento" at /acento
Branch `release/r27-acento-route`. Builds on r26.

- The "Acento" design moves from `/drafts/acento` to `/acento`, as an alternative home of the portfolio. `/acento` opens the Spanish version (`/acento/es`); the English one is at `/acento/en`. Case pages at `/acento/<lang>/work/<slug>`, profile at `/acento/<lang>/about`.
- The main home (`/`) and every other page are unchanged. `/acento` is not in the sidebar and stays out of search results (`noindex`), so `/` remains the canonical home.
- `/drafts/acento` and everything under it redirect permanently to the same page under `/acento` (`next.config.mjs`).
- Footer of `/acento`: "Ir a la home principal" / "Go to the main home", and the note now says it is an alternative version of the portfolio (it no longer says draft).
- Code: the folder is now `app/acento`; `components/site-chrome.tsx` and `middleware.ts` point to `/acento` (no sidebar, menu button or assistant there, and no first-visit intro, since it has its own loader).
- Agent mode of this version: new `/acento/agents.md` and `/acento/agents.txt` (bilingual), built only from the content of `/acento` (`app/acento/_content/agents.ts`): routes, idea, pillars, figures, the five work stages, profile and contact. Linked from the footer of `/acento` ("Modo agente" / "Agent mode").
- Nothing of the current version changes: the main site's `/agents.md`, `/agents.txt`, `lib/site-content.ts`, `lib/agents.ts` and the assistant's knowledge base are as they were.

## r26 (2026-10-14) - "Acento", an alternative design (draft)
Branch `release/r26-acento-alt`. Builds on r25. Adds a draft; no existing page, text or video changes.

The draft
- New route `/drafts/acento`, with its own pages in Spanish (`/drafts/acento/es`) and English (`/drafts/acento/en`): home, five case pages (`/work/<slug>`), profile (`/about`) and a 404.
- Built with the `awwwards` skill. Not indexed, not in the sidebar and not in `/agents.md`, like the other `/drafts` pages.
- Same facts as the main site, in both languages. Videos come from `lib/work-videos.ts`. No invented projects, clients or figures.

The design
- Idea: Tomás Peró carries the accent on the last syllable of both words, and a brand is a decision about where the accent goes.
- One typeface, Archivo, with two voices: light and narrow at rest, heavy and wide under stress. The name is set by syllable: "To" and "Pe" at rest, "más" and "ró" stressed.
- The acute accent is drawn as a red mark. It lands over the vowels of the name, in front of the stressed line of a list, in front of the current page in the navigation, and crosses the screen as a red stroke between pages.
- In each group only one item is stressed: the name, the three pillars, the work index, the figures, the video list.
- Home: the name across the screen (the visitor can move the stress to the wrong syllable and it goes back), a statement, three pillars on a fixed stage where the stress moves with the scroll and the proof changes with it, the work index, four figures, a profile teaser and the contact footer.
- Palette: paper, ballpoint blue ink and the red of a correcting pen. Stills are printed in the ink and turn to colour when their row takes the stress.
- Desktop: a short loader where the accents land on the name. Phones: no loader, the page is there at first paint.
- Keyboard focus, reduced motion and no-JavaScript paths keep all content visible.

How it is built
- `app/drafts/acento/`: `layout.tsx`, `acento.css` (every rule scoped to `.aw`), `DESIGN.md`, the pages under `[lang]/` and the private folders `_content` (all copy), `_components`, `_engine` (page lifecycle, smooth scroll, reveals, loader, transition) and `_motion` (the stress driver and the global motion).
- New dependencies: `gsap` and `lenis`.
- New `components/site-chrome.tsx`: the root layout uses it to leave out the sidebar, the menu button and the assistant on `/drafts/acento`. Every other route renders as before.
- `middleware.ts`: `/drafts/acento` skips the first-visit intro (it has its own loader), and `/_vercel` paths are no longer redirected to the intro.
- To remove the draft: delete `app/drafts/acento`, and optionally the two dependencies.

Agent mode
- No content of the site changed, so `/agents.md`, `/agents.txt` and the assistant's knowledge base stay as they were.


## r25 (2026-10-14) - Intro: tighter pace, lower volume ceiling
Branch `release/r25-intro-pace-2`. Builds on r24. No text changes.

- First part (up to the rabbit) 5% faster.
- From the terminal fade-out on, 25% faster than the original pace (r24 was 20%).
- Shorter wait before OPENING PORTFOLIO: the ACCESS GRANTED zoom lasts 2 s and the flash comes 1.5 s into it.
- The intro now lasts 9.9 s in total (r24: 11.3 s; before: 12.4 s).
- Volume: the slider's 100% is what used to be 50%, so it can never get loud. It still starts at 10% of the slider.
- The music itself is unchanged.

## r24 (2026-10-14) - Intro: faster second half, quieter start
Branch `release/r24-intro-pace`. Builds on r23. No text changes.

- From the moment the terminal (and the rabbit) fades out until the end, the intro runs 20% faster: 11.3 s in total instead of 12.4 s. The first part is unchanged.
- The volume starts at 10% (it was 20%). The slider moves in steps of 1% instead of 5%, and the level glides to the new value instead of jumping.

## r23 (2026-10-14) - The default mode follows the system
Branch `release/r23-system-mode`. Builds on r22. No text changes.

- First visit: the site opens in LIGHT or in terminal (dark) mode according to the visitor's system or browser setting. It used to open always in terminal mode.
- The LIGHT / DARK switch still wins: once used, that choice is remembered on that browser. Until then the site also follows a change of the system setting while it is open.
- The mode is set before the first paint, so there is no flash of the other mode.
- Earlier visitors start again from their system setting once (the old stored value could not tell a choice from a plain visit).

## r22 (2026-10-14) - LIGHT mode in the amber range
Branch `release/r22-light-mode`. Builds on r21. Only LIGHT mode changes; terminal mode is untouched. No text changes.

- Timeline: the falling characters are amber on the cream page (they were green on a grey veil).
- Window lights are amber tones instead of red, yellow and green (or cyan).
- Home: the glow of the AI card is amber instead of cyan, and the card text uses the amber-brown ink instead of dark green.
- Music Lab: track title and tag are readable again on the dark stage.
- The mode switch glow is amber.
- `/agents.md` and the assistant's knowledge base are unchanged.

## r21 (2026-10-13) - Copy tweaks
Branch `release/r21-copy-tweaks`. Builds on r20.

- AI experiments: new intro paragraph, in Spanish and English, with the years and the names Morfeo Academy and boutique production company in bold. The LLM list now starts with Claude.
- About: the Spanish title is "ACERCA DE MI" (no accent), also in the navigation label used by `/agents.md`.
- Home: the intro line says "Brand Strategist y líder de marketing" / "Brand Strategist and Marketing Leader" and "más de 18 años" / "18+ years" (it used to compute the number of years).
- The assistant's knowledge base keeps the same facts, so it is unchanged.

## r20 (2026-10-13) - The window on the home cards and the AI panels
Branch `release/r20-window-everywhere`. Builds on r19. Step 2 of 2. No text changes.

- Home: the five project cards use the site window. The AI card keeps its cyan accent and glow; cards lift on hover.
- AI experiments: Music Lab (blue), the8bureau (cyan) and the webapps panel use the same window, each with its accent colour. In LIGHT mode all windows share the amber palette, as before.
- The window has accent tones (`tone`: default, cyan, blue, amber) and a card variant. `RetroPanel` and `RetroBrowser` keep their props and now draw the window.
- Fix: on screens around 1280 px wide, the home and About pages scrolled sideways (the main column could not shrink beside the sidebar).
- Fix: on phones, the AI experiments page title no longer causes a sideways scroll.
- Not changed: the timeline planets and the `/drafts` pages.
- `/agents.md` and the assistant's knowledge base are unchanged.

## r19 (2026-10-13) - The same window for work pages, About, Contact and MAGAIBA
Branch `release/r19-video-links`. Builds on r18. Step 1 of 2 of taking the r18 window to the whole site. No text changes.

- Text panels now use the same window as the videos (title bar with the three lights, rounded corners, one outer glow, status foot) in `/work/walt-disney-company`, `/work/air-new-zealand`, `/work/independent-consultant`, `/work/agency-experience`, `/about`, `/contact` and `/magaiba`.
- On the work pages the text windows are as wide as the video window; running text keeps a readable line length (78 characters).
- Links inside the windows of `/work/ai-experiments` (Watch on YouTube, Open popup, Video: YouTube) are cyan instead of magenta.
- `components/video-window.tsx` also exports the frame as `WindowFrame`, with an optional `id` for anchors.
- Not in this step: the home project cards (`RetroBrowser`), the AI experiments panels that still use `RetroPanel` (Music Lab, the8bureau, webapps) and the timeline.
- `/agents.md` and the assistant's knowledge base are unchanged.

## r18 (2026-10-13) - One video window for the whole site
Branch `release/r18-video-containers`. Builds on r17. Brings the video container of design lab proposal 6.2 AUDIT FIX v2 to the real pages. No text, video or order changes.

The window
- 12 px corners, green border, one soft outer glow, dark title bar with the three window lights, the title in neon green and the position ("4/4") at the right.
- The video sits centred on a black frame, 16:9, at most 60rem wide. It shows a still with a play button; the video loads when the visitor presses it.
- Under the screen: title and description at the left; previous arrow, one segment per video, "04 / 04" and next arrow at the right. The arrows no longer float over the video.
- Thumbnails are cards in a row (four per row, two on phones) with number, picture, title and source. The current one is marked in cyan and with `aria-current`.
- A thin status foot: "OK" and the number of videos.
- Every control has hover, pressed and keyboard-focus states. With focus inside the window, the left and right arrow keys change video.
- LIGHT mode has its own amber palette for the window.

Where it is used
- `/work/independent-consultant`, `/work/air-new-zealand`, `/work/agency-experience`: the video showcase.
- `/work/ai-experiments`: REEL 2025/2026, 2026 works (frame and arrows; the popup of a video item is the same window), 2025 works (frame) and the 2022-2024 archive.
- `/timeline`: the video dialog of each planet, with arrows, segments and a close button in the title bar.
- `/magaiba`: the recap video and the RADIO MAGAIBA playlist.

How it is built
- New `components/video-window.tsx`: `VideoWindowFrame` (the window), `VideoScreen` (the screen) and `VideoWindow` (both plus navigation and thumbnails). `VideoCarousel` is now a thin wrapper over it.
- Styles in the VIDEO WINDOW block at the end of `app/globals.css`, as `.vw-*` classes with colour tokens. The window answers to its own width (container queries), so it also fits half columns and dialogs.
- `.terminal`, `RetroPanel` and `RetroBrowser` are untouched for the rest of the content.
- Small labels have a minimum of 11 px (the lab drew them at about 9 px).

Agent mode
- No content changed, so `/agents.md`, `/agents.txt` and the assistant's knowledge base stay as they were.

## r17 (2026-10-13) - Design lab, round 2
Branch `release/r17-design-lab-v2`. Builds on r16. Only the `/drafts/design-lab` draft changes; no existing page is touched.

Second-round variants
- 3.2 RETRO OS v2: the RETRO OS windows in the portfolio's own palette (black, neon green, cyan, magenta, red counters, scanlines and glow); dark title bars with the minimise/maximise/close buttons in the colours of the original window lights; pixel-font labels replaced by a monospaced face; CLIPPY.EXE as a dark system window that keeps its tail.
- 4.2 PHOSPHOR POSTER v2: the same poster, lighter: smaller and lighter type, more space between and inside boxes, thinner borders, fainter background numerals, almost no tilt on the reel.
- 6.2 AUDIT FIX v2: keeps every structural fix of AUDIT FIX and brings back the portfolio's identity: neon green, cyan, magenta on hover, the three coloured window lights, a single outer glow and the sweeping scanline; the reel is large but bounded; CLIPPY.EXE reads as one more window.
- 8.2 DOT MATRIX v2: the finished version: the top text tape runs as a smooth continuous loop (it used to move in steps and sit empty), the reel list gets its thumbnails back in greyscale, the fact sheet puts each label above its value, labels go up to 12 px, and more figures use the dot-matrix face.

Lab
- The second-round tabs 3.2, 4.2, 6.2 and 8.2 appear after 0-8, as separate tabs.
- The left and right arrows go through all thirteen styles; keys 0-8 still go to the first round.
- Changing the URL hash (for example `#p6b`) with the lab open now switches the proposal.
- The ticker text is duplicated in the HTML so it can loop continuously.

How it is built
- New skins: `app/drafts/design-lab/_lab/skins/p3b.css`, `p4b.css`, `p6b.css` and `p8b.css`.
- Modified: `design-lab.tsx`, `content.ts` and `lab.css` in the same folder.
- Each new skin only contains rules that start with `.dl-stage[data-p="p3b"]` (and the same for p4b, p6b and p8b), so nothing outside the lab is affected.

## r16 (2026-10-13) - Intro, timeline planets, 2026 works
Branch `release/r16-intro-timeline`. Builds on r15.

Intro
- About 10% faster (13.85s to 12.40s) by trimming holds and fades; texts, objects and typing speed unchanged.
- SKIP, PLAY/PAUSE, MUTE and the volume slider are 10% larger and always on one line, down to 320px.
- SKIP and the automatic redirect now live in their own script, so they work from the first frame even if audio or the canvas fail. The redirect only accepts same-site paths.

Timeline
- Planets show only dates and company; the role stays in the text beside them.
- Airtm: the brand line is now HIGHLIGHTS (Airtalks, Axie Infinity, B2B Partnerships).
- Stone Movistar: full list of founders.

AI experiments - 2026 works
- New order and names: Messi Ad BURGER KING (WIP), Product Demo SUBWAY, Fashion Campaign AY NOT DEAD, UGC content.
- No locks on any item. The Messi ad plays https://youtu.be/pAdrOyzmmZs.
- New thumbnails for the Messi ad, the Subway demo and the AY NOT DEAD campaign.

Agent mode
- `/agents.md`, `/agents.txt` and the assistant's knowledge base reflect the new 2026 items and timeline tags.

## r15 (2026-10-12) - Design lab, timeline links, sidebar order
Branch `release/r15-design-lab`. Builds on r14. The design lab is additive and changes no existing page; the changes to the timeline, the sidebar and the visit counter are listed at the end of this entry.

Design lab
- New draft route `/drafts/design-lab`. Not indexed, not in the sidebar and not in `/agents.md`, like the other `/drafts` pages.
- A model page: sidebar, the Independent Consultant work page (reel, fact sheet, overview, engagements), a row of figures taken from the Disney page, the home project cards and a sample of the CLIPPY.EXE chat.
- Real content in Spanish and English.
- Nine interchangeable styles on the same HTML. 0 reproduces the current site as a reference; 1 to 8 are design proposals.
- Each proposal answers the same five points: container shape, window buttons in front of the titles, reel and trailer containers and size, PROJECT_OVERVIEW and other block widths, and CLIPPY.EXE containers.
- Controls: tabs 0-8 (also keys 0-8 and the left and right arrows), ES/EN, a Clippy button and a Notes panel with the description of each proposal. The chosen proposal stays in the URL hash (`#p3`).

Own proposals
- 1 SOFT SHELL: same terminal, rounded 14 px boxes, one box system, a single status LED instead of the three window lights, larger reel with a playlist, 1180 px page with a sticky fact sheet.
- 2 GLASS HUD: translucent panels over a grid, section labels riding the top border, reel as a full-width screening room, 1280 px page.
- 3 RETRO OS: real OS windows with filled title bars and minimise/maximise/close buttons, hard offset shadows, pixel type, reel as a media player, CLIPPY.EXE in its speech balloon.

Proposals built with a design skill
- 4 PHOSPHOR POSTER, with the `frontend-design` skill: poster typography, giant outlined section numbers, diagonally cut corners, amber second colour.
- 5 ZINC, with the `taste-skill` skill: zinc greys with a single emerald accent and no neon, boxes only where needed, asymmetric layout, bento figures.
- 6 AUDIT FIX, with the `redesign-skill` skill: the current design with each audit finding fixed (real typeface, tinted black, one accent, softer shadows, one 1240 px container, hover/active/focus states).
- 7 PAPER TERMINAL, with the `minimalist-skill` skill: warm paper, serif headings, 1 px borders, grey window circles; a candidate for light mode.
- 8 DOT MATRIX, with the `nothing-design` skill: OLED black monochrome, dot-matrix headline, instrument-style labels, a single red signal dot.

How it is built
- `app/drafts/design-lab/page.tsx` and the private folder `app/drafts/design-lab/_lab/` (`design-lab.tsx`, `content.ts`, `fonts.ts`, `lab.css` and `skins/p1.css` to `skins/p8.css`).
- Each skin only contains rules that start with `.dl-stage[data-p="pN"]`, so nothing outside the lab is affected.
- The proposal typefaces load with `next/font/google`, only on that route.
- To remove it, delete the folder `app/drafts/design-lab`.

Timeline, navigation and visit counter (commits `73f5738`, `c38dd0b`)
- Timeline: every planet (year, company, role) links to its section or subsection, and each block ends with a VER / VIEW action to the same place. New anchors in the consultant page (`productora-boutique`, `drgea`, `sinerlogic`, `airtm`, `stone-movistar`, `go-broadway`) and the agency page (`jwt`, `altheim`).
- Timeline: brand names in bold under each description, grouped by relationship (sponsorships, partners, media, franchises, platforms, agency clients...). Data in `lib/timeline-extras.ts`, also used by `/agents.md`.
- Timeline: the three Disney roles each stay on one line.
- Links with a hash now land on their target; before, every navigation jumped to the top of the page.
- Sidebar order: Home, Timeline, Work, AI Experiments, About, Contact.
- Visit counter: the count lives in the KV store and is not affected by deploys (production and the store both read 423 on 2026-10-12). Production keeps adding visits even if `VERCEL_ENV` is not set.

## r14 (2026-10-12) - Navigation, timeline callouts, AI section
Branch `release/r14-nav-timeline-ai`. Builds on r13.

Project rules
- New `CLAUDE.md` with the owner's rules: every change in Spanish and English, every change reflected in `/agents.md`, versions never overwritten.

Navigation
- Sidebar order: Home, Work, Timeline, AI Experiments, About, Contact. MAGAIBA leaves the sidebar; `/magaiba` is reached from the timeline, from a RADIO MAGAIBA shortcut below the Music Lab, and from the assistant (new suggestion chip and a dedicated knowledge document).
- Contact is now a landing (`/contact`) with the links card that used to live in About (LinkedIn, email, location, profile note) and the message form. The sidebar entry links to it instead of opening a mail client.

About
- Shorter overview (seven short paragraphs) with brands, skills and key terms in bold.
- The links card moved to Contact; Skills spans the full width; a call to action leads to `/contact`.

Timeline
- The detail of each block is a boxless callout: a line leaves the centre-line node, runs under the role heading, and the description hangs below it. No rectangular panels.
- $MAGAIBA and DrGea each have their own row; planets alternate sides along the whole timeline.

AI experiments
- New first block: REEL 2025/2026.
- Block order: reel, 2026 works, AUDIO IA - MUSIC LAB, 2025 works, the8bureau, webapps, archive.
- 2026 works: Product Demo, Fashion Campaign, UGC content, Ad 30-40 Messi. The first two are open; Ad 30-40 Messi has no link.
- Music Lab: rebuilt as a continuous cover flow (drag with momentum, spring settling, interruptible; click, arrow keys and trackpad). The hint text was removed; controls sit in a fixed strip.
- the8bureau: new intro, Autonomous Ad Agency marked deprecated and moved to sixth place, new "New in v2" group (Prompt Studio, PDF Toolkit, Cost Calculator, Brand Analyzer), new screenshots of the v2 dashboard.

Agent mode and assistant
- `/agents.md` and `/agents.txt` updated: navigation with localized notes, timeline order, AI page structure, the8bureau tools, contact route.
- Assistant knowledge base: MAGAIBA document, contact details, updated AI lab notes.

## r13 (2026-10-12) - Brand positioning
Branch `release/r13-brand-positioning`. Builds on production (`main` @ `722a743`).

Positioning and content
- New positioning across the site: **Brand Strategist & Brand Marketing Leader**, at the intersection of brand strategy, cultural marketing and creative technology. Target roles: Head of Brand, Brand Lead, Brand Manager, Brand Marketing Manager, Brand Strategist, Cultural Marketing, Creative Technologist.
- About: full storytelling rewrite (seven paragraphs, ES + EN), new skills, context cards (trajectory, industries, brand leadership, education, target roles) and profile note.
- Home: new hero copy and marquee; project frames updated with the correct titles.
- Work pages rebuilt from the CVs, same facts in ES and EN:
  - Disney: three roles with dates (Promotions Coordinator, Digital Distribution Sales Coordinator, Disney Labs), stat row, highlights and brand takeaway.
  - Air New Zealand: strategy and launch, partnerships and sponsorships, agencies and execution, results.
  - Independent consultant: new overview, six engagements with titles and dates, sourced achievements, video showcase (Stone Movistar launch, Airtalks), Backstage launch links.
  - Agency years: exact dates and titles, tightened copy.
- Titles corrected everywhere: Airtm (Growth Marketing + R&D), Stone Movistar (Brand & Marketing Consultant), Go Broadway! (Marketing Consultant), Air New Zealand (Marketing Specialist & Market Development).
- AI experiments (the page shipped in this release, with the Music Lab): Spanish accents restored across the page, ES/EN parity fixes, intro with the creative-technologist framing.

Timeline
- Each block is a circular planet (year, company, role) with its description always visible next to it. Videos orbit the planet in a perfect circle on a visible ring; click opens the video in a dialog with previous/next. Satellites rest on the ring with reduced motion.
- New `$MAGAIBA` planet facing DrGea, with its video and a link to `/magaiba`.
- Single-column layout on mobile. Copy updated to the canonical titles and dates.
- Video lists live in one place: `lib/work-videos.ts` (used by the work pages and the timeline).

CLIPPY.EXE (assistant)
- Stays on Groq's free plan. `app/api/chat/route.ts` now tries three free models in order (`openai/gpt-oss-120b`, `openai/gpt-oss-20b`, `qwen/qwen3.8-27b`): a rate limit or a decommissioned model no longer takes the assistant offline.
- Input caps (message, history, route), context budget, best-effort per-visitor limit (8 per minute, 60 per day), 6-hour cache for repeated questions, and a "busy" message distinct from "offline".
- Plain-text answers (the widget does not render Markdown), shorter by default.
- Knowledge base rewritten to the new positioning (`content/assistant/profile.*`, `consulting.*`, targeted fixes in the Q&A file); documents are now retrieved per section instead of whole files.
- Includes the two fixes made earlier the same day: career dates stay attached to their employer, and the answer language follows the question.
- Character animation: idle float, attention gesture, hover wiggle, thinking state, hop when the answer arrives. Disabled with reduced motion.

Agent mode
- `/agents.md` and `/agents.txt` regenerated from the new content: positioning, pillars, target roles, what he brings, education, career facts, engagements.

Visitor counter
- The count lives in the KV store, so deploys never reset it. Only the production site adds visits: local runs and preview deploys read the number without incrementing it.
- The counter shows the last known value (or dashes) instead of zero while loading or when the store is unreachable; the store call has a 5-second timeout.

Text quality
- Fixed broken encoding (`Ã³`, `Â¿`, `â€™`) in `/magaiba` and the static mini tools; removed UTF-8 BOMs.
- Error / not-found pages and aria-labels are bilingual. Footer year and "last update" refreshed.

## r12 (2026-02-05)
- Sidebar: removed the extra outer border around the logo block; adjusted to a smaller, readable scale (desktop + mobile).
- Language coverage: added missing translation keys used across the site (timeline, return_to_mainframe, work page overviews).
- Spanish voice: cleaned up remaining ES copy that sounded neutral/3rd-person on Timeline + Consultant + Agency + Disney + About (now first-person).
- MAGAIBA: added full EN translation for MAGAIBA_DETAILS + bilingual tagline/media heading.
- Air New Zealand: bilingual DETAILS list (ES/EN) and first-person ES wording.
- Work slug page: now uses language context for core labels (client component).

## r11 (2026-02-05)
- Home: further reduced the vertical gap between "GEN_MARKETER.exe" and the collapse toggle when the typewriter is collapsed.
- Sidebar: widened/enlarged the top-left logo block (TP square + title stack) to better match nav width.
- Branding: replaced remaining "MARKETING STRATEGIST" marquee mentions with "GEN_MARKETER".

## r10 (2026-02-05)
- Security: bumped Next.js from 15.2.6 to 15.5.12 to address npm audit high-severity advisories.

## r9 (2026-02-05)
- Sidebar: slightly larger top-left logo block (TP square + title stack).
- Home: reduced vertical gap between "GEN_MARKETER.exe" and the collapse toggle when typewriter is collapsed.
- MAGAIBA: updated MAGAIBA_DETAILS copy to the new long-form text.

## r8 (2026-02-05)
- Branding: replaced "MARKETING_STRATEGIST.exe" with "GEN_MARKETER.exe" (Home + Sidebar).
- Sidebar logo: stacked "TOMÁS_PERÓ" + "GEN_MARKETER.exe" within the TP square height.

## r7 (2026-02-04)
- Home: typewriter cursor blinks after full reveal (not static).
- Home: typewriter collapse now animates (slower, easier to read) and collapsed state shows "volver a leer" label.

## r6 (2026-02-04)
- Home typewriter: +2.5px font size; updated ES opening paragraph with line break.
- Home typewriter: auto-collapses 2s after full reveal.
- Home: collapse/expand arrows doubled in size with a subtle glow.
- AI popup highlight aura: shifted palette to blue/cyan and increased solidity.

## r5 (2026-02-05)
- Home typewriter: updated ES/EN copy, added Morfeo Academy link, increased font size.
- Home: added collapse/expand toggle for the typewriter above "<BASE_DE_DATOS_PROYECTOS>".
- Home: added extra spacing between title and typewriter.
- AI popup highlight aura: green "liquid metal" slime/splash variant; kept behind text for readability.

## r4 (2026-02-05)
- Home typewriter: size + paragraph spacing tweaks; only one bold phrase with linked "introducción".
- AI popup highlight aura: slime-shaped aura and reduced protrusion.

## r3 (2026-02-05)
- Typewriter matched intro typography; added a bold line before closing.
- AI: removed duplicate RESUMEN; unified popup headers; updated Subway link.
- Consultant: moved ES copy toward first person.

## r2 (2026-02-05)
- Intro first-visit redirect + MIDI audio controls.
- AI: restructured page; added tools block and thumbnails.
- Home: popup ordering; typewriter speed + reveal.