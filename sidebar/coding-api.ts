// Local handles and permissive structural types for the coding rail, built only from the public Pi Roam API so the
// plugin stays inside the allowed host imports. The registries use the same plugin/name/version as the coding app's
// contract.

import type { Context, KindName, ThingId, WorkspaceId } from "@earendil-works/pi-roam/v1";
import { plugin } from "@earendil-works/pi-roam/v1";
import type { ComponentType } from "react";
import { PROJECT_KIND, SESSION_KIND } from "./kinds.ts";

export { PROJECT_KIND, SESSION_KIND };

const codingPlugin = plugin("pi.coding");

/** The coding app token (pi.coding.app). */
export const CodingApp = codingPlugin.app("app");
/** Every plugin's rail sections; same registry as the coding plugin's CodingRailSections. */
export const CodingRailSections = codingPlugin.registry<readonly CodingRailSection[], readonly CodingRailSection[]>(
	"rail-sections",
	{ version: 1 },
);
/** Every plugin's rail menu items; same registry as the coding plugin's CodingRailActions. */
export const CodingRailActions = codingPlugin.registry<readonly RailAction[], readonly RailAction[]>("rail-actions", {
	version: 1,
});

// The coding rail's public types live in the coding plugin's own contract, which plugin builds do not admit as direct
// imports; these structural aliases mirror the parts Sidebar Projects reads.
export type RailRow =
	| {
			readonly kind: "workspace";
			readonly workspace: WorkspaceId;
			readonly workspaceKind: KindName;
			readonly name: string;
			readonly path: readonly WorkspaceId[];
			readonly presence: { readonly kind: string; readonly children?: unknown };
			readonly access?: unknown;
	  }
	| {
			readonly kind: "thing";
			readonly workspace: WorkspaceId;
			readonly thing: ThingId;
			readonly thingKind: KindName;
			readonly name: string;
			readonly path: readonly WorkspaceId[];
			readonly kindTitle?: string;
	  };

export type RailDialog =
	| { readonly kind: "new"; readonly workspace: WorkspaceId }
	| { readonly kind: "rename"; readonly name: string; rename(name: string, ctx: Context): Promise<unknown> }
	| {
			readonly kind: "remove";
			readonly name: string;
			readonly removing: "workspace" | "thing";
			remove(ctx: Context): Promise<unknown>;
	  }
	| { readonly kind: "share"; readonly workspace: WorkspaceId; readonly thing?: ThingId }
	| {
			readonly kind: "move-workspace";
			readonly parent: WorkspaceId;
			readonly workspace: WorkspaceId;
			readonly workspaceKind: KindName;
			readonly name: string;
	  }
	| {
			readonly kind: "move-thing";
			readonly from: WorkspaceId;
			readonly thing: ThingId;
			readonly thingKind: KindName;
	  };

export type RailMenuItem = {
	readonly id: string;
	// biome-ignore lint/suspicious/noExplicitAny: MessageData from the host contract
	readonly title: any;
	// biome-ignore lint/suspicious/noExplicitAny: icon component or icon name from the host contract
	readonly icon?: any;
	readonly danger?: boolean;
} & (
	| { readonly kind: "link"; readonly href: string }
	| { readonly kind: "run"; readonly run: (ctx: Context) => Promise<unknown> }
	| { readonly kind: "dialog"; readonly dialog: RailDialog }
);

export type RowMenu =
	| { readonly kind: "loading" }
	| { readonly kind: "unavailable" }
	| { readonly kind: "failed"; readonly error: string }
	| { readonly kind: "ready"; readonly items: readonly RailMenuItem[]; readonly end: readonly RailMenuItem[] };

export type RailModel = {
	readonly rootPath: readonly WorkspaceId[];
	readonly source: {
		useLevel(
			root: WorkspaceId | undefined,
			path: readonly WorkspaceId[],
		): {
			readonly kind: string;
			// biome-ignore lint/suspicious/noExplicitAny: held level from the coding rail contract
			readonly value?: any;
		};
	};
	// biome-ignore lint/suspicious/noExplicitAny: held level from the coding rail contract
	level(held: any): { readonly places: readonly RailRow[]; readonly sessions: readonly RailRow[] };
	readonly menus: {
		levelsOf(row: RailRow): {
			// biome-ignore lint/suspicious/noExplicitAny: menu levels from the coding rail contract
			readonly own: any;
			// biome-ignore lint/suspicious/noExplicitAny: menu levels from the coding rail contract
			readonly parent: any;
			// biome-ignore lint/suspicious/noExplicitAny: menu levels from the coding rail contract
			readonly sessions: any;
		};
		readonly source: {
			// biome-ignore lint/suspicious/noExplicitAny: facts from the coding rail contract
			useFacts(held: any): any;
			// biome-ignore lint/suspicious/noExplicitAny: levels from the coding rail contract
			useLevel(root: any, path: readonly WorkspaceId[]): any;
		};
		// biome-ignore lint/suspicious/noExplicitAny: held menu levels from the coding rail contract
		menu(row: RailRow, levels: any): RowMenu;
	};
};

export type RailAction = {
	readonly id: string;
	// biome-ignore lint/suspicious/noExplicitAny: MessageData from the host contract
	readonly title: any;
	readonly order: number;
	// biome-ignore lint/suspicious/noExplicitAny: icon component from the host contract
	readonly icon?: any;
	readonly appliesTo?: (row: RailRow) => boolean;
	// biome-ignore lint/suspicious/noExplicitAny: links from the host contract
	readonly run: (row: RailRow, ctx: Context, links: any) => Promise<void>;
};

export type CodingRailSection = {
	readonly part: string;
	readonly order: number;
	// biome-ignore lint/suspicious/noExplicitAny: title is MessageData from the host contract
	readonly title?: any;
	readonly component: ComponentType<{ readonly root: WorkspaceId; readonly model: RailModel }>;
} & ({ readonly slot: "header" } | { readonly slot: "body" });
