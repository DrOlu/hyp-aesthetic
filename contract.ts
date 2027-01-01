// The Atelier palette (Vellum & Ink), kept in contract for tests and future theme controls.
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
		canvas: "#F5F2EC",
		content: "#FCFBF9",
		sidebar: "#EFEBE3",
		sidebarBorder: "#DBD4C8",
		surface: "#FFFFFF",
		text: "#1B1A17",
		textSecondary: "#5C574F",
		quietFill: "#F2EEE6",
		accent: "#3F3AD8",
		selected: "#3F3AD8",
		link: "#2F46C8",
		positive: "#0D7A54",
		warning: "#A35C05",
		negative: "#C6322F",
		onAccent: "#FFFFFF",
		border: "#8C8577",
	},
	dark: {
		canvas: "#07070B",
		content: "#0B0C11",
		sidebar: "#12141C",
		sidebarBorder: "#232633",
		surface: "#14161E",
		text: "#F2F3F8",
		textSecondary: "#A2A8BB",
		quietFill: "#181A23",
		accent: "#A9B6FF",
		selected: "#A9B6FF",
		link: "#8FB4FF",
		positive: "#3DD68C",
		warning: "#F5C044",
		negative: "#FB7A80",
		onAccent: "#0A0C1A",
		border: "#6C7287",
	},
};
