// Pure Sidebar Projects logic integrated into Atelier: project filtering, sorting, ordering and tag names.
import assert from "node:assert/strict";
import { it } from "node:test";
import { normalized, reserved } from "../sidebar/names.ts";
import { activityTimes, canMove, projectView } from "../sidebar/order.ts";
import { choose, emptyMessage, projectsFor, reconcile } from "../sidebar/project-filter.ts";
import { moveProject, orderedProjects } from "../sidebar/project-order.ts";

const projects = ["p1", "p2", "p3"];
const tags = [
	{ id: "work", projects: ["p1", "p2"] },
	{ id: "home", projects: ["p2"] },
];

it("filters projects by tags, untagged and all", () => {
	const all = projectsFor(projects, tags, []);
	assert.equal(all.total, 3);
	assert.deepEqual([...all.matches].sort(), ["p1", "p2", "p3"]);
	assert.deepEqual([...projectsFor(projects, tags, ["work"]).matches].sort(), ["p1", "p2"]);
	assert.deepEqual([...projectsFor(projects, tags, ["work", "home"]).matches].sort(), ["p1", "p2"]);
	assert.deepEqual([...projectsFor(projects, tags, "untagged").matches], ["p3"]);
	assert.equal(emptyMessage([], all, "ready"), null);
});

it("toggles tag filters and reconciles removed tags", () => {
	assert.deepEqual(choose([], "work"), ["work"]);
	assert.deepEqual(choose(["work"], "home"), ["work", "home"]);
	assert.deepEqual(choose(["work", "home"], "work"), ["home"]);
	assert.equal(choose([], "untagged"), "untagged");
	assert.deepEqual(choose("untagged", "work"), ["work"]);
	assert.deepEqual(reconcile(["work", "gone"], tags), ["work"]);
});

it("sorts pinned, alphabetical and recent projects while keeping manual moves honest", () => {
	const list = [
		{ id: "b", name: "Beta" },
		{ id: "a", name: "Alpha" },
		{ id: "c", name: "Gamma" },
	];
	assert.deepEqual(
		projectView(list, new Set(["c"]), "alpha").map((p) => p.id),
		["c", "a", "b"],
	);
	const times = new Map([
		["a", 100],
		["b", 300],
		["c", 200],
	]);
	assert.deepEqual(
		projectView(list, new Set(), "recent", times).map((p) => p.id),
		["b", "c", "a"],
	);
	assert.equal(canMove("manual", false, false), true);
	assert.equal(canMove("manual", true, false), false);
	assert.equal(canMove("alpha", true, true), false);
	assert.equal(canMove("alpha", false, true), true);
	assert.equal(
		activityTimes([{ workspace: "s1", activity: { madeAt: 1, touchedAt: 5 } }], new Map([["s1", { id: "a" }]])).get(
			"a",
		),
		5,
	);
});

it("applies saved order, ignores stale IDs and moves siblings", () => {
	assert.deepEqual(
		orderedProjects([{ id: "a" }, { id: "b" }, { id: "c" }], ["c", "gone", "a"]).map((p) => p.id),
		["c", "a", "b"],
	);
	assert.deepEqual(moveProject(["a", "b", "c"], "c", "a", false), ["c", "a", "b"]);
	assert.deepEqual(moveProject(["a", "b", "c"], "a", "c", true), ["b", "c", "a"]);
	const ids = ["a", "b"] as const;
	assert.equal(moveProject(ids, "x", "a", true), ids);
});

it("reserves tag names and normalizes input", () => {
	assert.equal(normalized("  Work "), "work");
	assert.equal(reserved("All"), true);
	assert.equal(reserved("untagged"), true);
	assert.equal(reserved("Work"), false);
});

it("returns empty-state reasons for the UI instead of English prose", () => {
	const all = projectsFor(projects, tags, "untagged");
	assert.equal(emptyMessage("untagged", all, "ready"), null);
	const covered = projectsFor(projects, [{ id: "all", projects }], "untagged");
	assert.equal(emptyMessage("untagged", covered, "ready"), "allTagged");
	const emptyTag = projectsFor(projects, [{ id: "empty", projects: [] }], ["empty"]);
	assert.equal(emptyMessage(["empty"], emptyTag, "ready"), "noMatch");
	assert.equal(emptyMessage("untagged", covered, "pending"), null);
});
