// An example: a sign-in as a place. A made-up shop, not a real product.
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { figure, slab, name, wire, iso, cube, VIOLET, TONE } from "../../kit/iso/iso.mjs";
import { barrier, face, gateBack, gateFront, ROOM, rooms } from "../../kit/iso/parts.mjs";
import { save } from "../../kit/iso/page.mjs";

const f = figure({ width: 1240, height: 560, title: "A SIGN-IN, STEP BY STEP", legend: [["dot", "CUSTOMER"], ["square", "THIEF", VIOLET]], caption: ["Everyone comes to the same gate. A customer walks on into the shop.", "Five wrong passwords, and the barrier stays down for a minute."] });
const PEOPLE = [150, 252], GATE = [452, 184], SHOP = [800, 150], PEN = [GATE[0] - 41.6, GATE[1] + 172];

// Who comes.
f.plate(slab(PEOPLE, 122, 44, { front: 40 }));
f.solid(PEOPLE, 21, 21, cube(PEOPLE, 0, 0, { s: 42, tone: TONE.grey, icon: "user" }), "customer");
f.solid(PEOPLE, 99, 21, cube(PEOPLE, 78, 0, { s: 42, tone: TONE.ink, icon: "terminal" }), "thief");
f.label(name(PEOPLE, 0, 61, "CUSTOMER") + name(PEOPLE, 76, 61, "THIEF"));

// The gate: its back half, the wires, then its front half.
f.plate(slab(GATE, 74, 96, { front: 40 }) + gateBack(GATE));
f.solid(GATE, 37, 83, gateFront(GATE), "gate");
f.label(name(GATE, -4, 117, "SIGN-IN", "three checks"));

// The barrier.
f.plate(slab(PEN, 96, 40, { front: 38, pad: 12 })); f.solid(PEN, 48, 20, barrier(PEN), "barrier");
f.label(name(PEN, 0, 57, "WAIT", "one minute"));

// The shop, cut open.
f.plate(slab(SHOP, 4 * ROOM.w, ROOM.d, { front: 44, pad: 12 }));
f.solid(SHOP, 2 * ROOM.w, 50, rooms(SHOP, ["page", "shelves", "board", "safe"], "blue"), "shop");
[["HOME", "for all"], ["ORDERS", "yours only"], ["SETTINGS"], ["CARDS", "locked twice"]].forEach(([t, n], i) => f.label(name(SHOP, i * ROOM.w + 4, 118, t, n)));
f.over(face(iso(SHOP, 40, 78), "ann") + face(iso(SHOP, 118, 74), "ben") + face(iso(SHOP, 202, 80), "eve"));

const a = iso(PEOPLE, 0, 0, 42), b = iso(PEOPLE, 78, 0, 42), door = iso(SHOP, 0, 53, 14), pen = iso(PEN, -12, -12), foot = iso(GATE, 88, 136);
f.under(wire([a, [a[0], GATE[1] - 4], [GATE[0] + 150, GATE[1] - 4], [GATE[0] + 150, door[1]], door], { start: "dot", dots: 4, seconds: 9 }));
f.under(wire([b, [b[0], GATE[1] + 22], [GATE[0] - 30, GATE[1] + 22]], { color: VIOLET, start: "square", arrow: false, dots: 2, square: true, seconds: 5 }));
f.wire(wire([[foot[0], foot[1] + 6], pen], { dashed: true, color: VIOLET }));

save(dirname(fileURLToPath(import.meta.url)), f.svg(), { title: "A sign-in, step by step" });
