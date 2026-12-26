import assert from "node:assert/strict";
import { afterEach, it } from "node:test";
import { BACKGROUND_CONTEXT as context } from "@earendil-works/pi-roam/v1";
import { pageStandIns } from "@earendil-works/pi-roam/v1/testing/page";
import web from "../web.tsx";

let page: Awaited<ReturnType<typeof pageStandIns>> | undefined;

afterEach(async () => {
	await page?.close(context);
	page = undefined;
});

it("loads the Atelier web facet beside the host page", async () => {
	page = await pageStandIns({ facets: [{ name: "hyp.aesthetic", facet: web }] }, context);
	assert.ok(page);
});
