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

it("keeps core text pairs above WCAG AA in both schemes", () => {
	for (const [scheme, p] of Object.entries(PALETTE) as [keyof typeof PALETTE, SchemePalette][]) {
		assert.ok(contrast(p.text, p.canvas) >= 7, scheme + " primary text should reach AAA");
		assert.ok(contrast(p.textSecondary, p.canvas) >= 4.5, scheme + " secondary text should reach AA");
		assert.ok(contrast(p.link, p.canvas) >= 4.5, scheme + " link should reach AA");
		assert.ok(contrast(p.positive, p.canvas) >= 4.5, scheme + " positive should reach AA");
		assert.ok(contrast(p.warning, p.canvas) >= 4.5, scheme + " warning should reach AA");
		assert.ok(contrast(p.negative, p.canvas) >= 4.5, scheme + " negative should reach AA");
		assert.ok(contrast(p.onAccent, p.accent) >= 4.5, scheme + " primary button text should reach AA");
		assert.ok(contrast(p.onAccent, p.selected) >= 4.5, scheme + " selected fill text should reach AA");
		assert.ok(contrast(p.border, p.surface) >= 3, scheme + " control border should reach 3:1");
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
	const keys = ["canvas", "surface", "text", "accent", "selected", "border"] as const;
	for (const key of keys) {
		for (const [scheme, palette] of Object.entries(PALETTE) as [keyof typeof PALETTE, SchemePalette][]) {
			assert.ok(
				css.toLowerCase().includes("--hyp-" + key + ": " + palette[key].toLowerCase() + ";"),
				"missing " + scheme + " " + key,
			);
		}
	}
});

it("only overrides token custom properties, with no layout or media filters", () => {
	assert.doesNotMatch(css, /!important/);
	assert.doesNotMatch(css, /\bfilter\s*:/);
	assert.doesNotMatch(css, /\b(opacity|transform|position|display)\s*:/);
	assert.match(css, /--semantic-color-background-canvas: var\(--hyp-canvas\);/);
	assert.match(css, /--semantic-shadow-popup: var\(--hyp-shadow-popup\);/);
	assert.match(css, /::selection/);
});

it("re-tints the primitive scales for accent, status and code tokens", () => {
	assert.match(css, /--primitive-color-cerulian-blue-600: oklch\(/);
	assert.match(css, /--primitive-color-coral-red-600: oklch\(/);
	assert.match(css, /--primitive-color-turquoise-green-600: oklch\(/);
	assert.match(css, /--primitive-color-cream-yellow-600: oklch\(/);
	assert.match(css, /--primitive-color-graphite-880: oklch\(/);
	assert.match(css, /--primitive-color-data-viz-1000: oklch\(/);
});
