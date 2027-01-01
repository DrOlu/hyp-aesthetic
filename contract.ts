// The Atelier palette (Reactor: monochrome surfaces + ReactorPro red-orange contrast), kept in contract for tests and future theme controls.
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
		content: "#F9F9F9",
		sidebar: "#E2E2E2",
		sidebarBorder: "#C9C9C9",
		surface: "#FFFFFF",
		text: "#1A1A1A",
		textSecondary: "#5F5F5F",
		quietFill: "#F1F1F1",
		accent: "#171717",
		selected: "#171717",
		link: "#C61C10",
		positive: "#047857",
		warning: "#B45309",
		negative: "#CC1E1E",
		onAccent: "#FFFFFF",
		border: "#8A8A8A",
	},
	dark: {
		canvas: "#000000",
		content: "#000000",
		sidebar: "#222222",
		sidebarBorder: "#303030",
		surface: "#0D0D0D",
		text: "#F2F2F2",
		textSecondary: "#A3A3A3",
		quietFill: "#1A1A1A",
		accent: "#FFFFFF",
		selected: "#FFFFFF",
		link: "#F9652F",
		positive: "#34D399",
		warning: "#FBBF24",
		negative: "#F87171",
		onAccent: "#000000",
		border: "#6E6E6E",
	},
};
