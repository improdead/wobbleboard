// Every ready-made isometric part on its own plate, with the name to call it by.
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { cube, cylinder, figure, iso, name, row, slab, TONE } from "../../kit/iso/iso.mjs";
import { balancer, barrier, bell, belt, BELT, building, card, face, gateBack, gateFront, letter, press, PROPS, ROOM, rooms, screen, SHAPES, tower } from "../../kit/iso/parts.mjs";
import { save } from "../../kit/iso/page.mjs";

const f = figure({ width: 1240, height: 1400, title: "READY-MADE PARTS" });
/** One thing on a plate: where, its footprint, its name in the code, its size, the drawing. */
const show = (o, w, d, called, size, draw, front = 42) => { f.plate(slab(o, w, d, { front })); f.solid(o, w / 2, d / 2, draw(o), called); f.label(name(o, -4, d + 20, called, size)); };

show([170, 150], 150, 78, "building", "150 x 78", (o) => building(o));
show([466, 150], 74, 96, "gate", "74 x 96", (o) => gateBack(o) + gateFront(o));
show([652, 170], 96, 40, "barrier", "96 x 40", (o) => barrier(o));
show([876, 160], 70, 70, "balancer", "70 x 70", (o) => balancer(o));
show([1076, 170], 68, 62, "tower", "68 x 62", (o) => tower(o));

show([150, 420], 60, 50, "bell", "60 x 50", (o) => bell(o));
show([318, 430], 100, 34, "letter", "34 x 22", (o) => letter([iso(o, 33, 6)[0], iso(o, 33, 6)[1]]));
show([506, 480], 100, 20, "screen", "100 wide", (o) => screen(o));
show([760, 390], BELT.w, BELT.d, "belt, card, press", "292 x 50", (o) => belt(o) + [16, 66].map((x) => card(iso(o, x, 9, BELT.h))).join("") + [190, 240].map((x) => card(iso(o, x, 9, BELT.h), "#5000C4")).join("") + press(o));

const kinds = Object.keys(PROPS); const HOUSE = [220, 680];
f.plate(slab(HOUSE, kinds.length * ROOM.w, ROOM.d, { front: 44 })); f.solid(HOUSE, 280, 50, rooms(HOUSE, kinds, "violet"), "rooms"); kinds.forEach((k, i) => f.label(name(HOUSE, i * ROOM.w + 6, 120, k)));

row(f, [745, 1046], "SHAPES", [["servers", "server"], ["database", "database"], ["bucket", "archive"], ["queue", "list"], ["window", ""], ["bell", ""]].map(([k, icon]) => ({ key: k, name: k, shape: SHAPES[k], icon })));
const TONES = [860, 700]; const tones = ["grey", "blue", "violet", "amber", "green"];
f.plate(slab(TONES, tones.length * 74 - 34, 40, { front: 40 })); tones.forEach((t, i) => { f.solid(TONES, i * 74 + 20, 20, cube(TONES, i * 74, 0, { tone: TONE[t], icon: "server" }), t); f.label(name(TONES, i * 74 - 4, 62, t)); });
const MORE = [170, 960];
f.plate(slab(MORE, 348, 40, { front: 48 }));
[["ghost", "not ours", { ghost: true, icon: "server" }], ["fill: .4", "partly read", { fill: 0.4, icon: "folder" }], ["ink", "", { tone: TONE.ink, icon: "terminal" }]].forEach(([t, n, x], i) => { f.solid(MORE, i * 96 + 20, 20, cube(MORE, i * 96, 0, x), t); f.label(name(MORE, i * 96 - 4, 62, t, n)); });
f.solid(MORE, 308, 20, cylinder(MORE, 308, 20, 0, 17, 40, TONE.blue), "cylinder"); f.label(name(MORE, 284, 62, "cylinder"));
f.over(face([560, 1130], "ann") + face([600, 1130], "ben")); f.label(name([562, 1154], 0, 0, "face"));
save(dirname(fileURLToPath(import.meta.url)), f.svg(), { title: "Ready-made parts" });
