# Atelier

An OpenShip-inspired theme for Pi Roam — close to the clean, neutral look and feel of [OpenShip](https://github.com/oblien/openship), including its Gellix typeface.

Atelier retunes Pi Roam's design tokens and layers a small set of panel and typography rules through its web facet. Host layouts and Elanor components remain intact: white surfaces on cool-neutral panels, black/white primary actions, rounded controls, quiet dividers and Gellix everywhere.

## What it includes

### Sidebar Projects (integrated from sonlndv/pi-roam-plugins)
- **Private project tags**: create, rename and delete tags; filter the Projects list by one or more tags, by Untagged, or All projects.
- **Pinning**: pin projects and chats to keep them at the top even while filtering or collapsing.
- **Sorting**: manual drag order, recently updated, or alphabetical; project order and pins are saved per browser.
- **Compact menus**: project and chat actions stay compact, with less-used actions under More and project tags under Edit tags.
- **Open by default when Coding is present**: tags are stored privately per person on the Pi; turning Atelier off restores the standard Coding sidebar without deleting tags.

## What it changes

### OpenShip look and feel
- **Light:** `#f9f9f9` page, white main pane, `#fafafb` side panels with a `#e9e9ec` edge, soft sheen and soft shadow, white dialogs/cards, `#f4f4f5` filled fields and a gentle black pill language for primary actions and switches.
- **Dark:** `#050506` canvas, `#0c0c0d` main pane, `#383840` side panels, `#141415` surfaces, white primary/selected controls with dark text, and near-black filled fields.
- **Status colours:** Tailwind-like emerald, amber, red, blue and violet/indigo accents, with an indigo selection wash.
- **Geometry:** 12px controls/cards and 16px large surfaces, matching OpenShip's rounded controls; OpenShip-style layered popup/dropdown shadows and a minimal sticky shadow.
- **Side panels:** kept visually separate from the main pane on wide screens; narrow layouts that hide the sidebar keep the full-width main pane.

### Font: Gellix
- **Gellix** (OpenShip's interface font, from `cdn.oblien.com/fonts`) is bundled offline in `fonts/` at weights 400, 500, 600 and 700 and loaded through `FontFace` with `?url` assets.
- Headings: Gellix 600 with tight tracking.
- Controls and labels: 14px Gellix 500; supporting metadata: 13px; body 16px Gellix 400; assistant replies 14px at 1.4 line height; secondary prose 13px; inline code 12px; code blocks 13px.
- Code keeps the OpenShip mono stack: JetBrains Mono → Fira Code → Niphra Mono → Menlo.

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
