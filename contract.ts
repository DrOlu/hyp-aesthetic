// The Atelier palette (OpenShip-inspired), kept in contract for tests and future theme controls.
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
		canvas: "#F9F9F9",
		content: "#FFFFFF",
		sidebar: "#F4F4F5",
		sidebarBorder: "#E4E4E7",
		surface: "#FFFFFF",
		text: "#111113",
		textSecondary: "#52525B",
		quietFill: "#F4F4F5",
		accent: "#141414",
		selected: "#141414",
		link: "#1D4ED8",
		positive: "#047857",
		warning: "#B45309",
		negative: "#C81E1E",
		onAccent: "#FFFFFF",
		border: "#8F8F96",
	},
	dark: {
		canvas: "#050506",
		content: "#0C0C0D",
		sidebar: "#2A2A30",
		sidebarBorder: "#41414A",
		surface: "#141415",
		text: "#F4F4F5",
		textSecondary: "#A1A1AA",
		quietFill: "#1C1C1F",
		accent: "#F4F4F5",
		selected: "#F4F4F5",
		link: "#60A5FA",
		positive: "#34D399",
		warning: "#FBBF24",
		negative: "#F87171",
		onAccent: "#09090B",
		border: "#62626D",
	},
};
