// The Atelier palette, kept in contract for tests and future theme controls.
import { aestheticPlugin } from "./plugin.ts";

export const AESTHETIC_PLUGIN = aestheticPlugin.name;

export type SchemePalette = {
	canvas: string;
	content: string;
	sidebar: string;
	sidebarBorder: string;
	surface: string;
	text: string;
	textSecondary: string;
	quietFill: string;
	accent: string;
	selected: string;
	link: string;
	positive: string;
	warning: string;
	negative: string;
	onAccent: string;
	border: string;
};

export const PALETTE: { light: SchemePalette; dark: SchemePalette } = {
	light: {
		canvas: "#F1ECE2",
		content: "#FBFAF6",
		sidebar: "#E8E1D4",
		sidebarBorder: "#C8BCAA",
		surface: "#FCFBF8",
		text: "#17212E",
		textSecondary: "#4C5768",
		quietFill: "#ECE8E0",
		accent: "#1E6079",
		selected: "#286F8A",
		link: "#1C5E78",
		positive: "#1C6B4F",
		warning: "#8A5A12",
		negative: "#A83A35",
		onAccent: "#FFFEFA",
		border: "#8B8475",
	},
	dark: {
		canvas: "#080D13",
		content: "#0B1118",
		sidebar: "#1B2837",
		sidebarBorder: "#354A63",
		surface: "#141C27",
		text: "#F4F1E9",
		textSecondary: "#BAC5D2",
		quietFill: "#1C2736",
		accent: "#256E88",
		selected: "#2E7B96",
		link: "#7EC8DD",
		positive: "#73D1A6",
		warning: "#E8BB61",
		negative: "#F1938A",
		onAccent: "#FFFDF7",
		border: "#5E6D81",
	},
};
