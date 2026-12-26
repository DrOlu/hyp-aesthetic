// Atelier theme: loads the stylesheet that retunes Pi Roam's semantic tokens in both color schemes.
import "./theme.css";
import { defineFacet, Translations } from "@earendil-works/pi-roam/v1";
import { messages } from "./messages.ts";

export default defineFacet((_host, self) => {
	self.contribute(Translations, messages.translations);
});
