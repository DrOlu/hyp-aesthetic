# Atelier

Atelier — the **Vellum & Ink** theme for Pi Roam: a tactile, editorial refresh with Gellix typography, warm porcelain paper in light, midnight ink in dark, cobalt accents, satin side panels and a calmer reading rhythm. Rooted in the clean OpenShip language.

Atelier retunes Pi Roam's design tokens and layers panel, component and typography rules through its web facet. Host layouts and Elanor components remain intact: layered surfaces, rounded controls, quiet dividers and Gellix everywhere.

## What it includes

### Sidebar Projects (integrated from sonlndv/pi-roam-plugins)
- **Private project tags**: create, rename and delete tags; filter the Projects list by one or more tags, by Untagged, or All projects.
- **Pinning**: pin projects and chats to keep them at the top even while filtering or collapsing.
- **Sorting**: manual drag order, recently updated, or alphabetical; project order and pins are saved per browser.
- **Compact menus**: project and chat actions stay compact, with less-used actions under More and project tags under Edit tags.
- **Open by default when Coding is present**: tags are stored privately per person on the Pi; turning Atelier off restores the standard Coding sidebar without deleting tags.

## What it changes

### Vellum & Ink palette (0.5.0)
- **Light ("Vellum"):** `#f5f2ec` warm canvas, `#fcfbf9` main pane with a faint cobalt and amber glow at the top and a 22px dot grain, `#efebe3` satin side panels with a `#dbd4c8` edge, white raised cards, `#f2eee6` filled fields, ink `#1b1a17` text, cobalt `#3f3ad8` primary actions and a `#d9d8ff` selection wash.
- **Dark ("Ink"):** `#07070b` canvas, `#0b0c11` main pane with a cobalt glow and dot grain, `#12141c` side panels with a `#232633` edge, `#14161e` surfaces, periwinkle `#a9b6ff` primary/selected controls with `#0a0c1a` text and `#181a23` filled fields.
- **Status colours:** emerald `#0d7a54` / `#3dd68c`, amber `#a35c05` / `#f5c044`, red `#c6322f` / `#fb7a80`, cobalt links `#2f46c8` / `#8fb4ff`.
- **Depth:** layered card, popup and composer shadows with hairline edges and inner highlights; a cobalt-to-sky gradient on the Send key and tab indicator.
- **Geometry:** 10–14px controls and cards, 18px composer and large surfaces; elanor popups keep layered elevation and pill controls.
- **Side panels:** kept visually separate from the main pane on wide screens; narrow layouts that hide the sidebar keep the full-width main pane.

### Font: Gellix
- **Gellix** (OpenShip's interface font, from `cdn.oblien.com/fonts`) is bundled offline in `fonts/` at weights 400, 500, 600 and 700 and loaded through `FontFace` with `?url` assets.
- Headings: Gellix 600 with tight tracking.
- Controls and labels: 14px Gellix 500; supporting metadata: 13px; body 16px Gellix 400; assistant replies 15px at 1.62 line height; secondary prose 14px; inline code 12px; code blocks 13px.
- Code keeps the OpenShip mono stack: JetBrains Mono → Fira Code → Niphra Mono → Menlo.

### Vellum & Ink facelift (0.5.0)
- **Canvas and chrome:** warm paper in light, midnight ink in dark, with a top-only cobalt/amber glow and a faint 22px dot grain; hairline header band; satin side panels with a cobalt top aura and layered shadow.
- **Sidebar:** 10px row pills, an inset cobalt accent rail and tinted ring on the current page, tabular metadata, softer icon buttons.
- **Tabs, buttons and chips:** paper-card active tabs with hairline ring and soft shadow; 10px button radii; pill chips with hover; copy buttons with hairline hover.
- **Reading surface:** Gellix 15px/1.62 prose; clearer h1–h4 scale; cobalt list markers; gradient-washed blockquotes with an accent bar; underlined-on-hover links; framed 14px code blocks with an uppercase header strip and paper inline-code chips; rounded 14px tables with crisp uppercase headers.
- **Chat and composer:** cobalt-washed user bubbles with an asymmetric corner and soft glow; floating paper composer with a cobalt focus bloom; gradient Send key with inset highlight; reduced-motion users still get no transitions.
- **Fixes:** the dock-line fade above the composer now paints the content paper so the glow cut stays invisible; three-layer background sizing lets the dot grain repeat without stretching the glow.

### Studio polish (0.3.0)
- **Sidebar eyes:** tiny uppercase letter-spaced group labels, soft neutral selected pills with hairline ring, quieter hover states and rounded icon buttons.
- **Chat surface:** tinted user bubbles with hairline edge; framed markdown tables with uppercase header rows, roomy cells, row hover and soft borders; framed code blocks with the mono stack at 13px; 12px inline code chips; balanced heading hierarchy, styled blockquotes and link underlines.
- **Composer:** larger 16px-radius field with soft depth, accent-blue focus bloom and an indigo-to-sky Send button when a message is ready.
- **Tabs and details:** gradient underline on the active tab, soft tab hit areas, elevated file cards with hover lift, caret colored to match links, tabular figures throughout.

### Quiet polish
- Side panels carry a subtle vertical sheen, a hairline edge and layered shadow; the selected row becomes a soft tonic pill.
- The main pane has a barely-there indigo/blue glow in dark mode; active tabs blend into the surface with a clean underline.
- Message bubbles round to 16px with a hairline edge and soft shadow; file cards lift and outline on hover.
- Composer focus stays calm with a 3px halo; headings balance their wraps; tables and timestamps use tabular figures.
- Thin rounded scrollbars; reduced-motion users get no transitions.

### Contrast
- Primary and sidebar text reach WCAG AAA in both schemes; secondary text and links meet AA on the canvas and side panels.
- Status text, primary/selected button text and 3:1 control borders are checked by the unit tests.

## Install

From a checkout:

    pi-roam plugin install /path/to/hyp-aesthetic
    pi-roam apply

From npm:

    pi-roam plugin install hyp-aesthetic
    pi-roam apply

Turn it off on the Plugins page (or with `pi-roam plugin off hyp.aesthetic`) to return to the stock Pi Roam palette and typography.

## Verify

    npm run check
    npm test
    npm run test:page

## Files

| File | Purpose |
| --- | --- |
| plugin.json | Plugin identity and description. |
| plugin.ts | Plugin name hyp.aesthetic. |
| web.tsx | Web facet; imports the theme, registers Gellix faces from bundled WOFF2 files, contributes translations. |
| theme.css | Atelier palette, semantic token mapping, OpenShip radii, panel surfaces and typography. |
| fonts/ | Bundled Gellix Regular, Medium, SemiBold and Bold WOFF2 files. |
| messages.ts | Display name translation. |
| contract.ts | Exported palette constants used by the contrast tests. |
| test/ | WCAG contrast, panel/typography/font checks and a page-load smoke test. |

Font note: Gellix is the typeface OpenShip ships from `cdn.oblien.com/fonts`; review its licensing before redistributing this plugin publicly.
