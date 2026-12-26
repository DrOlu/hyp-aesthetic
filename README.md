# Atelier

A calm, high-contrast editorial theme for Pi Roam.

Atelier retunes Pi Roam's design tokens and layers a small set of panel and typography rules through its web facet. It keeps every host layout and Elanor component intact while giving the app clearer structure: a paper-like main pane, distinct side panels, warm light and deep ink dark schemes, and cleaner typography.

## What it changes

### Side panels and main pane
- **Light:** warm sand app canvas (`#F1ECE2`), a paper main pane (`#FBFAF6`), and warm-stone sidebars (`#E8E1D4`) with a taupe edge (`#C8BCAA`) and a soft cast shadow.
- **Dark:** ink canvas (`#080D13`), a deep ink-navy main pane (`#0B1118`), and elevated slate sidebars (`#1B2837`) with a blue-slate edge (`#354A63`) and a quiet shadow.
- Sidebars are targeted through the app's sidebar and `<aside>` surfaces, so they stand apart from the middle pane on every screen that shows them. Narrow layouts that hide the sidebar keep the full-width paper main pane.

### Typography
- **Titles:** app headings use Niphra Serif at weight 600 with tighter tracking, matching Pi Roam's editorial voice.
- **UI text:** Niphra Sans at weight 430 with slightly larger secondary and tertiary sizes, stronger labels and a touch of tracking for small text.
- **Reading text:** prose at 17px with 1.6 line height for comfortable long answers, tables and reports.
- **Finishing:** normal kerning, common/contextual ligatures and antialiased rendering; Niphra Mono remains for code.

### Contrast and color
- Core text reaches WCAG AAA in both schemes; sidebar text reaches AAA too (12.8:1 light, 14.1:1 dark).
- Secondary text, links, status colors, buttons and selected fills meet WCAG AA on the main pane and sidebars.
- Control borders meet 3:1; a tinted primitive palette covers accents, status colors, code tokens and data-visualization fills.
- Soft layered popup/sticky shadows, scheme-aware text selection, accent-colored native controls and scrollbars. No motion is added and no colour filters are applied to images or media.

## Install

From a checkout:

    pi-roam plugin install /path/to/hyp-aesthetic
    pi-roam apply

From npm:

    pi-roam plugin install hyp-aesthetic
    pi-roam apply

Turn it off on the Plugins page (or with pi-roam plugin off hyp.aesthetic) to return to the stock Pi Roam palette and typography.

## Verify

    npm run check
    npm test
    npm run test:page

## Files

| File | Purpose |
| --- | --- |
| plugin.json | Plugin identity and description. |
| plugin.ts | Plugin name hyp.aesthetic. |
| web.tsx | Web facet; imports theme.css and contributes translations. |
| theme.css | Atelier palette, semantic token mapping, panel surfaces and typography. |
| messages.ts | Display name translation. |
| contract.ts | Exported palette constants used by the contrast tests. |
| test/ | WCAG contrast, panel/typography structure checks and a page-load smoke test. |
