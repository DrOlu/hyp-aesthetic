import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { it } from "node:test";
import { PALETTE, type SchemePalette } from "../contract.ts";

function luminance(hex: string): number {
	const value = hex.replace("#", "");
	const channels = [0, 2, 4].map((i) => Number.parseInt(value.slice(i, i + 2), 16) / 255);
	const linear = channels.map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
	return 0.2126 * linear[0]! + 0.7152 * linear[1]! + 0.0722 * linear[2]!;
}

function contrast(a: string, b: string): number {
	const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
	return (hi! + 0.05) / (lo! + 0.05);
}

const css = readFileSync(new URL("../theme.css", import.meta.url), "utf8");
const webSource = readFileSync(new URL("../web.tsx", import.meta.url), "utf8");

it("keeps core text pairs above WCAG AA in both schemes", () => {
	for (const [scheme, p] of Object.entries(PALETTE) as [keyof typeof PALETTE, SchemePalette][]) {
		assert.ok(contrast(p.text, p.canvas) >= 7, scheme + " primary text should reach AAA");
		assert.ok(contrast(p.text, p.content) >= 7, scheme + " main pane text should reach AAA");
		assert.ok(contrast(p.text, p.sidebar) >= 7, scheme + " sidebar text should reach AAA");
		assert.ok(contrast(p.textSecondary, p.canvas) >= 4.5, scheme + " secondary text should reach AA");
		assert.ok(contrast(p.textSecondary, p.sidebar) >= 4.5, scheme + " sidebar secondary text should reach AA");
		assert.ok(contrast(p.link, p.canvas) >= 4.5, scheme + " link should reach AA");
		assert.ok(contrast(p.link, p.sidebar) >= 4.5, scheme + " sidebar link should reach AA");
		assert.ok(contrast(p.positive, p.canvas) >= 4.5, scheme + " positive should reach AA");
		assert.ok(contrast(p.warning, p.canvas) >= 4.5, scheme + " warning should reach AA");
		assert.ok(contrast(p.negative, p.canvas) >= 4.5, scheme + " negative should reach AA");
		assert.ok(contrast(p.onAccent, p.accent) >= 4.5, scheme + " primary button text should reach AA");
		assert.ok(contrast(p.onAccent, p.selected) >= 4.5, scheme + " selected fill text should reach AA");
		assert.ok(contrast(p.border, p.surface) >= 3, scheme + " control border should reach 3:1");
		assert.ok(contrast(p.sidebar, p.content) >= 1.03, scheme + " side panel and main pane should separate");
		assert.notEqual(p.sidebarBorder.toLowerCase(), p.content.toLowerCase(), scheme + " sidebar edge should show");
	}
});

it("maps every semantic override to a defined Atelier variable", () => {
	const defined = new Set([...css.matchAll(/--hyp-([a-z0-9-]+):/g)].map((m) => m[1]));
	const used = [...css.matchAll(/var\(--hyp-([a-z0-9-]+)\)/g)].map((m) => m[1]);
	assert.ok(defined.size > 30, "scheme variables should be defined");
	for (const name of used) assert.ok(defined.has(name), "undefined --hyp-" + name);
});

it("handles light, dark, system dark and explicit dark schemes", () => {
	assert.match(css, /:root\[data-color-scheme="light"\]/);
	assert.match(css, /@media \(prefers-color-scheme: dark\)/);
	assert.match(css, /:root:not\(\[data-color-scheme\]\)/);
	assert.match(css, /:root\[data-color-scheme="dark"\]/);
	const keys = [
		"canvas",
		"content",
		"sidebar",
		"sidebarBorder",
		"surface",
		"text",
		"accent",
		"selected",
		"border",
	] as const;
	for (const key of keys) {
		const cssKey = key.replace(/[A-Z]/g, (letter) => "-" + letter.toLowerCase());
		for (const [scheme, palette] of Object.entries(PALETTE) as [keyof typeof PALETTE, SchemePalette][]) {
			assert.ok(
				css.toLowerCase().includes("--hyp-" + cssKey + ": " + palette[key].toLowerCase() + ";"),
				"missing " + scheme + " " + key,
			);
		}
	}
});

it("keeps overrides to tokens, panel surfaces and typography, with no media filters", () => {
	assert.doesNotMatch(css, /!important/);
	assert.doesNotMatch(css, /\bfilter\s*:/);
	assert.doesNotMatch(css, /(^|[;{\s])(opacity|transform|position|display)\s*:/m);
	assert.match(css, /--semantic-color-background-canvas: var\(--hyp-canvas\);/);
	assert.match(css, /--semantic-shadow-popup: var\(--hyp-shadow-popup\);/);
	assert.match(css, /::selection/);
});

it("separates side panels from the main pane in both schemes", () => {
	assert.match(css, /#root \[class\*="coding_main"\]/);
	assert.match(css, /#root aside,\s*#root \[class\*="coding_sidebar"\]/);
	assert.match(css, /background-color: var\(--hyp-content\);/);
	assert.match(css, /border-right: 1px solid var\(--hyp-sidebar-border\);/);
});

it("uses OpenShip Gellix typography with rounded geometry", () => {
	assert.match(webSource, /Gellix-Regular\.woff2\?url/);
	assert.match(webSource, /Gellix-Medium\.woff2\?url/);
	assert.match(webSource, /Gellix-SemiBold\.woff2\?url/);
	assert.match(webSource, /Gellix-Bold\.woff2\?url/);
	assert.match(webSource, /new FontFace\(/);
	for (const weight of ["Regular", "Medium", "SemiBold", "Bold"]) {
		const bytes = readFileSync(new URL("../fonts/Gellix-" + weight + ".woff2", import.meta.url));
		assert.equal(bytes.subarray(0, 4).toString("ascii"), "wOF2");
	}
	assert.match(css, /--primitive-font-family-sans-serif: "Gellix", "SF Arabic", system-ui/);
	assert.match(css, /--semantic-font-family-ui: var\(--primitive-font-family-sans-serif\);/);
	for (let i = 1; i <= 6; i++) {
		assert.match(
			css,
			new RegExp("--semantic-typography-heading-app-" + i + "-font-family: var\\(--semantic-font-family-ui\\)"),
		);
		assert.match(css, new RegExp("--semantic-typography-heading-app-" + i + "-font-weight: 600"));
	}
	assert.match(css, /--semantic-typography-ui-label-font-size: 0\.875rem;/);
	assert.match(css, /--semantic-typography-ui-secondary-font-size: 0\.875rem;/);
	assert.match(css, /--semantic-typography-ui-tertiary-font-size: 0\.8125rem;/);
	assert.match(css, /--semantic-typography-prose-primary-font-size: 0\.875rem;/);
	assert.match(css, /--semantic-typography-code-primary-font-size: 0\.8125rem;/);
	assert.match(css, /--semantic-typography-prose-primary-line-height: 1\.4;/);
	assert.match(css, /--primitive-dimension-radius-100: 0\.75rem;/);
	assert.match(css, /--primitive-dimension-radius-200: 0\.75rem;/);
	assert.match(css, /--primitive-dimension-radius-300: 1rem;/);
});

it("adds quiet OpenShip polish for surfaces, composer focus and bubbles", () => {
	assert.match(css, /--hyp-card-shadow: 0 1px 2px rgb\(0 0 0 \/ 0\.04\);/);
	assert.match(css, /#root \[class\*="message-module_bubble"\]/);
	assert.match(css, /#root \[class\*="composer-module_inputGroup"\]:focus-within/);
	assert.match(css, /#root \[class\*="tab_bar_tab"\]\[data-active\]/);
	assert.match(css, /prefers-reduced-motion: reduce/);
	assert.match(css, /--hyp-sidebar-sheen:/);
	assert.match(css, /--hyp-sidebar-active:/);
	assert.match(css, /--hyp-content-glow:/);
	assert.match(css, /--hyp-card-shadow-hover:/);
	assert.match(css, /font-size: 0\.75rem;/);
	assert.match(css, /::-webkit-scrollbar-thumb/);
});

it("upgrades sidebar, tabs, markdown, code, tables and composer", () => {
	assert.match(css, /#root aside \[class\*="rail_groupLabel"\]/);
	assert.match(css, /text-transform: uppercase;/);
	assert.match(css, /#root \[class\*="tabs-module_indicator"\]/);
	assert.match(css, /#root \[class\*="prose-module_root"\] :is\(h1, h2, h3, h4\)/);
	assert.match(css, /#root \[class\*="code-snippet-module_root"\]/);
	assert.match(css, /#root \[class\*="table-module_headerCell"\]/);
	assert.match(css, /#root button\[aria-label="Send"\]:not\(:disabled\)/);
	assert.match(css, /--hyp-accent-gradient:/);
	assert.match(css, /--hyp-bubble-bg:/);
	assert.match(css, /--hyp-code-bg:/);
	assert.match(css, /--hyp-table-head:/);
	assert.match(css, /caret-color: var\(--semantic-color-text-link\);/);
});

it("re-tints the primitive scales for OpenShip accents, statuses and charts", () => {
	assert.match(css, /--primitive-color-cerulian-blue-600: oklch\(/);
	assert.match(css, /--primitive-color-coral-red-600: oklch\(/);
	assert.match(css, /--primitive-color-turquoise-green-600: oklch\(/);
	assert.match(css, /--primitive-color-cream-yellow-600: oklch\(/);
	assert.match(css, /--primitive-color-graphite-880: oklch\(/);
	assert.match(css, /--primitive-color-black: #09090b;/);
	assert.match(css, /--primitive-color-white: #ffffff;/);
	assert.match(css, /--primitive-color-data-viz-100: #3b82f6;/);
});
