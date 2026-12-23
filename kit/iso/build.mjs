// The figure. Run: node build.mjs, then the skill's check.mjs on this folder.
// Facts (where each name, number and wire comes from): ...
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { figure, slab, name, wire, iso, cube, BLUE, TONE } from "./iso.mjs";
import { building } from "./parts.mjs";
import { save } from "./page.mjs";

const f = figure({ width: 1240, height: 460, title: "HOW IT WORKS", caption: "One plain sentence that says what the picture shows." });

// Where each plate stands on the sheet.
const PEOPLE = [255, 180], APP = [915, 120];

f.plate(slab(PEOPLE, 84, 42)); f.solid(PEOPLE, 21, 21, cube(PEOPLE, 0, 0, { s: 42, tone: TONE.grey, icon: "user" }), "people");
f.label(name(PEOPLE, 0, 60, "VISITORS", "one quiet line"));

f.plate(slab(APP, 150, 78)); f.solid(APP, 75, 39, building(APP), "app");
f.label(name(APP, 0, 96, "YOUR APP", "one quiet line"));

// From the back corner of the cube, across, to the left edge of the app's plate.
const from = iso(PEOPLE, 0, 0, 42), to = iso(APP, -14, 60);
f.wire(wire([from, [from[0], from[1] - 36], [to[0] - 60, from[1] - 36], [to[0] - 60, to[1]], to], { color: BLUE, start: "dot", dots: 3 }));

save(dirname(fileURLToPath(import.meta.url)), f.svg(), { title: "How it works" });
