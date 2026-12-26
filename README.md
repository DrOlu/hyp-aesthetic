# Atelier

A calm, high-contrast editorial theme for Pi Roam.

Atelier retunes Pi Roam's semantic design tokens through the plugin's web facet: warm paper surfaces in light mode, deep ink-navy surfaces in dark mode, a petrol-blue accent, softer elevation and clearer focus states. It replaces no host layouts or controls, so every screen, dialog and plugin pane keeps working with its own Elanor components and semantic tokens.

## What it changes

- **Light scheme** — warm ivory canvas, near-white raised surfaces, ink text, warm taupe borders and a deep petrol-blue accent.
- **Dark scheme** — ink-navy canvas, elevated slate surfaces, warm off-white text, muted blue-grey borders and a luminous aqua-blue accent.
- **Contrast** — every core text pair is WCAG AA or better; body text is AAA-level in both schemes. Buttons and selected fills keep at least 4.7:1 with their on-fill text.
- **Elevation** — shorter, softer popup and sticky shadows tuned per scheme.
- **Polish** — accent-colored native controls, matching scrollbars, a scheme-aware text selection color and antialiased type rendering. No motion is added and no colors are applied to images or media.
- **Host compatibility** — only CSS custom properties from Pi Roam's semantic token system and its primitive color ramps are overridden. Both the data-color-scheme attribute and prefers-color-scheme are handled.

## Install

From a checkout:

    pi-roam plugin install /path/to/hyp-aesthetic
    pi-roam apply

From npm:

    pi-roam plugin install hyp-aesthetic
    pi-roam apply

Turn it off on the Plugins page (or with pi-roam plugin off hyp.aesthetic) to return to the stock Pi Roam palette.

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
| theme.css | Atelier palette, semantic token mapping and light/dark blocks. |
| messages.ts | Display name translation. |
| contract.ts | Exported palette constants used by the contrast tests. |
| test/ | Unit contrast checks and a page-load smoke test. |
