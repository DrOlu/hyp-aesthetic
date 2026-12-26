// Atelier theme: OpenShip-inspired tokens/panel surfaces plus Gellix loaded offline from bundled woff2 files.
import "./theme.css";
import { defineFacet, Translations } from "@earendil-works/pi-roam/v1";
import boldUrl from "./fonts/Gellix-Bold.woff2?url";
import mediumUrl from "./fonts/Gellix-Medium.woff2?url";
import regularUrl from "./fonts/Gellix-Regular.woff2?url";
import semiboldUrl from "./fonts/Gellix-SemiBold.woff2?url";
import { messages } from "./messages.ts";

const GELLIX: readonly (readonly [string, string])[] = [
	["400", regularUrl],
	["500", mediumUrl],
	["600", semiboldUrl],
	["700", boldUrl],
];

if (typeof document !== "undefined" && "fonts" in document && typeof FontFace !== "undefined") {
	for (const [weight, url] of GELLIX) {
		try {
			const face = new FontFace("Gellix", `url(${JSON.stringify(url)}) format("woff2")`, {
				weight,
				style: "normal",
				display: "swap",
			});
			document.fonts.add(face);
			void face.load().catch(() => {});
		} catch {
			// A browser without FontFace keeps the system fallback stack.
		}
	}
}

export default defineFacet((_host, self) => {
	self.contribute(Translations, messages.translations);
});
