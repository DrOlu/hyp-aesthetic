# Atelier

Atelier — the **Reactor** theme for Pi Roam: ReactorPro's monochrome surface system with its red → orange contrast. Grey page, white lifted cards and a shaded rail in light; hard black page, lifted cards and an #222 rail in dark — plus brand-gradient user bubbles, orange-washed active rows, brand-red links and the one loud gradient for New. Gellix typography throughout.

Atelier retunes Pi Roam's design tokens and layers panel, component and typography rules through its web facet. Host layouts and Elanor components remain intact: layered surfaces, rounded controls, quiet dividers and Gellix everywhere.

## What it includes

### Sidebar Projects (integrated from sonlndv/pi-roam-plugins)
- **Private project tags**: create, rename and delete tags; filter the Projects list by one or more tags, by Untagged, or All projects.
- **Pinning**: pin projects and chats to keep them at the top even while filtering or collapsing.
- **Sorting**: manual drag order, recently updated, or alphabetical; project order and pins are saved per browser.
- **Compact menus**: project and chat actions stay compact, with less-used actions under More and project tags under Edit tags.
- **Open by default when Coding is present**: tags are stored privately per person on the Pi; turning Atelier off restores the standard Coding sidebar without deleting tags.

## What it changes

### Reactor palette (0.6.0)
- **Light:** `#f9f9f9` grey page and main pane, `#ffffff` lifted cards, `#e2e2e2` shaded rail with a `#c9c9c9` edge, `#f1f1f1` filled fields, `#1a1a1a` ink text, monochrome `#171717` primary actions, brand-red links `#c61c10`, and ReactorPro red → orange brand stops `hsl(4 85% 46%)` → `hsl(8 88% 50%)` → `hsl(16 90% 52%)`.
- **Dark:** `#000000` hard-black page, `#0d0d0d` lifted cards, `#161616` elevated surfaces, `#222222` rail with a `#303030` edge, `#1a1a1a` filled fields, `#f2f2f2` text, monochrome `#ffffff` primary actions, lifted orange links `#f9652f`, and lifted brand stops `hsl(4 90% 52%)` → `hsl(9 92% 56%)` → `hsl(16 94% 58%)`.
- **Status colours:** emerald `#047857` / `#34d399`, amber `#b45309` / `#fbbf24`, red `#cc1e1e` / `#f87171`.
- **Selection:** neutral — near-black ink on light, light on black in dark (no accent tint), like ReactorPro.
- **Geometry:** 8–10px rows/buttons, 12px cards, 16px composer and bubbles.
- **Side panels:** shaded a full step off the page (#e2e2e2 light, #222 dark), with a soft sheen and hairline edge; narrow layouts that hide the sidebar keep the full-width main pane.

### Font: Gellix
- **Gellix** (OpenShip's interface font, from `cdn.oblien.com/fonts`) is bundled offline in `fonts/` at weights 400, 500, 600 and 700 and loaded through `FontFace` with `?url` assets.
- Headings: Gellix 600 with tight tracking.
- Controls and labels: 14px Gellix 500; supporting metadata: 13px; body 16px Gellix 400; assistant replies 15px at 1.62 line height; secondary prose 14px; inline code 12px; code blocks 13px.
- Code keeps the OpenShip mono stack: JetBrains Mono → Fira Code → Niphra Mono → Menlo.

### Reactor facelift (0.6.0)
- **Monochrome planes:** flat `#f9f9f9` page in light and hard `#000` page in dark, with only a whisper of warm brand glow at the top; cards and composer lift by fill, not borders.
- **Brand-red contrast:** user bubbles carry the ReactorPro red → orange gradient with white text, white inline-code chips and a soft brand glow; active sidebar rows get an orange wash plus a 2.5px accent rail; list markers, blockquote bars and links wear the brand red; the dock-line fade paints the page colour so it stays seamless.
- **The one loud element:** the sidebar New action wears the ReactorPro CTA gradient — violet → blue in light, amber → orange → rose in dark — with white text and a soft glow.
- **Sidebar:** 8px row pills, tabular metadata, quiet icon buttons, shaded rail with sheen and hairline edge.
- **Tabs, buttons and chips:** lifted active tabs with a hairline ring, brand-gradient indicator hairline, 10px button radii, pill chips on the surface scale, copy buttons with ghost hover.
- **Reading surface:** Gellix 15px/1.62 prose; clearer h1–h4 scale; transparent-selection; neutral inline-code chips, framed 12px code blocks with an uppercase header strip, rounded 12px tables with crisp uppercase headers.
- **Composer and Send:** lifted card with a neutral focus ring; Send is monochrome (near-black in light, white in dark) like ReactorPro's primary; reduced-motion users get no transitions.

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
