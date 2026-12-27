## [0.4.1] — 2026-12-27

- **State, i18n and edge fixes**: renamed leftover upstream `data-son-*` attributes and MIME to `data-hyp-aesthetic-*` /
  `application/x-hyp-aesthetic-project` across TS and CSS; filter/sort/menu/editor/library/tag-filter/project-menu/chat-menu
  strings now come from translated en/de messages (sort modes, hints, empty states, save conflicts, pin announcements,
  error/loading labels); empty-filter reasons are codes translated by the UI; chat menu Move label translates without
  relying on English text; filter and manage-tags focus/loading/empty states keep their copy in the active locale.
- Tests: empty-state reason codes and existing theme/sidebar/page suites.

# Changelog

## [0.4.0] — 2026-12-26

- **Integrated Sidebar Projects features** from sonlndv/pi-roam-plugins (Apache-2.0): private project tags with filtering (including Untagged/All), project and chat pinning, manual drag ordering, recently-updated/alphabetical sorting, compact project and chat menus, and the Inbox rail action.
- Added the server facet for per-person tag catalogs and project assignments; added sidebar CSS modules and notices (THIRD_PARTY_NOTICES.md, LICENSES/Apache-2.0.txt).
- All sidebar IDs are namespaced under hyp.aesthetic; Atelier messages merged with sidebar strings.

## [0.3.0] — 2026-12-26

- **Atelier Studio:** a major polish pass over sidebar, tabs, chat markdown, code, tables, cards and composer.
- Sidebar group eyebrows (uppercase, letter-spaced), active pill with hairline ring and soft shadow, hover/transition polish for nav rows and rail icon buttons.
- Active tab gets an indigo→sky gradient underline; tabs gain soft rounded hit areas.
- Markdown: balanced h1–h4 hierarchy, link underlines, bold 600, subtle blockquote blocks, lists markers; framed tables with uppercase header rows, 14px cell padding, row hover; code blocks framed in the mono stack at 13px; inline code chips at 12px.
- Composer: 16px radius, soft card shadow, accent-blue focus bloom, gradient Send button; tinted user bubbles; elevated file cards with hover lift; colored caret; tabular figures.
- New tokens: elevated/card surfaces, bubble, code, table, send gradient and border-hover; focus accent halo in both schemes.
- 9 unit tests + page test pass.

## [0.2.2] — 2026-12-26

- **Assistant reading type:** prose 15px → **14px**, line height 1.6 → **1.4** (19.6px); inline code **12px** (6px radius); prose secondary 13px; code blocks 13px.
- **Side panels two shades lighter again:** light `#f4f4f5` → `#fafafb` (`#e9e9ec` edge), dark `#2a2a30` → `#383840` (`#4a4a53` edge).
- **Panel polish:** subtle vertical sheen, layered edge shadow, selected-row neutral pill with hairline ring, nav transitions.
- **General polish:** subtle indigo/blue main-pane glow in dark mode, file-card hover lift, thin rounded scrollbars, softer composer focus, balanced headings, tabular numbers; reduced-motion respected.
- 8 unit tests + page test pass.

## [0.2.1] — 2026-12-26

- **Lighter side panels:** light `#ebebee` → `#f4f4f5`, dark `#1f1f23` → `#2a2a30`, with softer borders/shadows and slightly stronger neutral hover/selected fills.
- **Chat response type:** assistant prose reduced 17px → 15px (2pt); line height stays 1.6; prose secondary 14px, inline code 14px.
- **Quiet polish:** 16px message bubbles with hairline edge/shadow, soft file-card lift, calmer composer focus halo, active tabs blending into the header, balanced heading wraps, tabular numbers in tables/times, reduced-motion handling.
- 8 unit tests + page test pass.

## [0.2.0] — 2026-12-26

- **OpenShip-inspired redesign:** cool-neutral light/dark palette, white surfaces, black/white primary actions and switches, Tailwind-like status hues, indigo selection wash.
- **Gellix font:** bundled Regular/Medium/SemiBold/Bold WOFF2 files loaded offline via FontFace; headings 600 with tight tracking, 14px controls, 13px metadata, 17px/1.6 prose.
- **Rounded geometry:** 12px controls/cards, 16px large surfaces, softly layered popup shadows.
- **Side panels:** cool gray/slate side panels distinct from the white/ink main pane.
- Updated palette contract and tests: 7 unit tests + page test pass.

## [0.1.1] — 2026-12-26

- **Side panels:** separate sidebar surfaces with dedicated borders and soft shadows — warm-stone sidebars against a paper main pane in light mode, elevated slate sidebars against deep ink in dark mode.
- **Typography:** Niphra Serif titles at weight 600, slightly heavier and larger Niphra Sans UI text, 17px/1.6 prose, and normal kerning/ligatures.
- Updated light/dark canvas values and panel contrast tests; 7 unit tests and the page test pass.

## [0.1.0] — 2026-12-26

- First release: **Atelier** theme for Pi Roam.
- Warm-paper light scheme and deep-ink dark scheme with petrol-blue accent.
- Semantic token overrides for canvas, surfaces, borders, text, fills, ghost states, focus rings and shadows.
- Tinted primitive scales for accents, statuses, code and data-visualization fills.
- WCAG contrast checks in unit tests, plus a page-load smoke test.
