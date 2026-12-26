/* An example: how an emergency room decides who goes in first. General knowledge, triage in the style of the Emergency Severity Index.
   F1 a nurse sees everyone shortly after they arrive and asks what is wrong
   F2 the nurse checks pulse, breathing, temperature and pain
   F3 everyone gets one of five levels: 1 needs help this second (for example not breathing), 5 can wait (for example a prescription refill)
   F4 inside a level, whoever came first goes first
   F5 whoever gets worse while waiting tells the nurse and is checked again
   F6 people who come by ambulance go through the same sorting
   Made up as an example: the six people, their times, and what the drawings of levels 2, 3 and 4 show. */
const POSTERS = {};
// In the order they came. The level decides the place in the lower row, and the time decides between equal levels.
const PEOPLE = [
  { who: "refill", at: "8:50", level: 5, more: "needs a refill" }, { who: "you", at: "9:05", level: 4 }, { who: "lady", at: "9:20", level: 3 },
  { who: "stretcher", at: "9:40", level: 4, more: "by ambulance" }, { who: "chest", at: "9:55", level: 2 }, { who: "chair", at: "10:10", level: 1, more: "not breathing" },
];
const TURN = [...PEOPLE].sort((a, b) => a.level - b.level || PEOPLE.indexOf(a) - PEOPLE.indexOf(b));
/** The paper band from the wrist, with the level on it. The way goes through it, so it has a back and a front. */
const bandBack = (d, x, y, c) => d.pen(`M${x - 34},${y - 12} C${x - 30},${y - 27} ${x + 30},${y - 27} ${x + 34},${y - 12}`, { c, fill: "area" });
const bandFront = (d, x, y, n, c) => {
  d.pen(`M${x - 34},${y - 12} C${x - 26},${y - 1} ${x + 26},${y - 1} ${x + 34},${y - 12} V${y + 21} C${x + 26},${y + 34} ${x - 26},${y + 34} ${x - 34},${y + 21} Z`, { c, fill: "panel" });
  d.text(x, y + 22, n, { size: 20, w: 600, a: "middle", fill: c === "main" ? "mainText" : "ink" });
};
const band = (d, x, y, n, c = "edge") => { bandBack(d, x, y, c); bandFront(d, x, y, n, c); };

POSTERS.overview = {
  title: "Whoever needs help fastest goes in first", top: 14, height: 776,
  sub: "Six people came in between 8:50 and 10:10. A nurse checked each of them and gave a level from 1 to 5. The last one to come is not breathing, has level 1 and goes in first. Two people have level 4: the one who came first goes first, even though the other came by ambulance. The one who needs a refill came first and can wait. If you feel worse, tell the nurse, and you are checked again.",
  draw(d) {
    // Where each person stands, and where their way starts and ends: under the head of the one who is ill.
    const from = [432, 582, 756, 948, 1122, 1300], to = [386, 578, 758, 938, 1142, 1352]; const lean = { chair: -36 };
    const up = PEOPLE.map((p, i) => from[i] + (lean[p.who] || 0)), low = TURN.map((p, i) => to[i] + (lean[p.who] || 0));
    d.curve([[340, 196], [700, 198], [1100, 195], [1536, 197]], { c: "faint", sw: 2.2 }); d.curve([[64, 712], [500, 714], [1000, 710], [1480, 713]], { c: "faint", sw: 2.2 });

    d.pic("clock", 112, 118, 96, 96); d.text(178, 108, "The order", { size: 23, w: 600 }); d.text(178, 144, "they came in", { size: 23, w: 600 });
    d.pic("entrance", 1470, 112, 134, 176);
    PEOPLE.forEach((p, i) => { const [w, h] = ART[p.who]; d.pic(p.who, from[i], 44 + h / 2, w, h); d.text(up[i], 224, p.at, { size: 20, a: "middle" }); if (p.more) d.text(up[i], 247, p.more, { size: 16, a: "middle", fill: "sub" }); });
    d.text(up[1] + 28, 62, "You", { size: 22, w: 600 });

    // The ways from one row to the other, through the wristbands.
    const BEND = [[548, 500], [444, 404], [444, 404], [430, 390], [380, 372], [444, 404]]; // so that they don't all cross in one spot
    const way = (i) => { const x = up[i], t = low[TURN.indexOf(PEOPLE[i])]; const [a, b] = BEND[i]; return `M${x},264 V322 C${x},${a} ${t},${b} ${t},${PEOPLE[i].who === "stretcher" ? 556 : 550}`; };
    const tone = (i) => (i === 5 ? "main" : "edge");
    d.pen(way(5), { c: "#D5E9EA", sw: 24, once: true });
    PEOPLE.forEach((p, i) => bandBack(d, up[i], 294, tone(i)));
    [0, 2, 3, 4].forEach((i) => d.pen(way(i), { c: "faint", sw: 1.6, head: true })); d.pen(way(1), { sw: 2.2, head: true }); d.pen(way(5), { c: "main", sw: 3, head: true });
    PEOPLE.forEach((p, i) => bandFront(d, up[i], 294, p.level, tone(i)));

    d.link("checks", "What the nurse checks", 58, 258, 174, 254, () => {
      d.pic("nurse", 138, 348, 148, 156); d.pen("M62,424 H226", { c: "wood", sw: 3 });
      d.text(66, 456, "The nurse", { size: 22, w: 600 }); d.text(66, 481, "checks everyone and", { size: 16.5, fill: "sub" }); d.text(66, 502, "gives a level, 1 to 5", { size: 16.5, fill: "sub" });
    });
    d.pen("M244,276 H366 C372,276 374,278 374,284 V352 C374,358 372,360 366,360 H262 L238,372 L244,350 V284 C244,278 246,276 250,276 Z", { fill: "panel", c: "edge" });
    d.text(309, 300, "Feeling worse?", { size: 17, w: 600, a: "middle" }); d.text(309, 324, "Tell me, I will", { size: 16.5, a: "middle" }); d.text(309, 346, "check you again", { size: 16.5, a: "middle" });

    d.pic("doors", 146, 628, 164, 172); d.pen("M284,646 H240", { c: "main", sw: 3, head: true });
    TURN.forEach((p, i) => { const [w, h] = ART[p.who]; d.pic(p.who, to[i], 560 + h / 2, w, h); d.text(low[i], 748, p.level, { size: 26, w: 600, a: "middle", fill: i ? "ink" : "mainText" }); });
    d.text(low[3] + 28, 578, "You", { size: 22, w: 600 });
    d.text(66, 748, "The order they go in", { size: 23, w: 600 });
    d.text(low[0], 776, "Needs help this second", { size: 16.5, a: "middle", fill: "sub" }); d.text(low[5], 776, "Can wait", { size: 16.5, a: "middle", fill: "sub" });
    d.line([[low[3] + 22, 740], [low[4] - 22, 740]], { c: "faint" }); d.text((low[3] + low[4]) / 2, 776, "Same level: who came first goes first", { size: 16.5, a: "middle", fill: "sub" });
  },
};

POSTERS.checks = {
  name: "What the nurse checks", title: "One question and four checks give your level", top: 14, height: 776,
  sub: "The nurse asks what is wrong and checks your temperature, your breathing, your pulse and your pain. That gives a level from 1, needs help this second, to 5, can wait. If you feel worse while you wait, tell the nurse, and you are checked again.",
  draw(d) {
    // You, on the edge of a couch, drawn from the same strokes as in the overview.
    const k = 3.5, at = [430, 74], you = (path, opt = {}) => d.pen(path, { at, k, sw: 2.2, ...opt });
    d.curve([[64, 660], [500, 662], [900, 658], [1130, 661]], { c: "faint", sw: 2.2 });
    d.pen("M470,544 V657 M812,544 V657", { sw: 2.4 }); you("M44,120 V152 H34 M68,120 V152 H58");
    d.pen("M440,500 H842 V530 C842,540 838,544 830,544 H452 C444,544 440,540 440,530 Z", { fill: "clothBox", c: "cloth", hatch: "cloth" });
    you("M56,58 C38,60 30,74 30,92 V122 H82 V92 C82,74 74,60 56,58 Z", { fill: "panel" });
    you("M46,60 L78,96", { c: "cloth", sw: 6 }); you("M34,84 L84,92 L76,110 C62,114 46,110 38,100 Z", { fill: "clothBox", c: "cloth", hatch: "cloth" }); d.ring(at[0] + 30 * k, at[1] + 88 * k, 20, { fill: "panel" });
    d.ring(at[0] + 56 * k, at[1] + 36 * k, 80, { fill: "panel", sw: 2.2 }); [45, 61].forEach((x) => d.dot(at[0] + x * k, at[1] + 36 * k, 7.5)); you("M46,48 q8,-2 15,1");
    you("M33,36 C30,10 78,4 80,34 C72,28 68,22 66,18 C56,26 44,26 38,24 C36,28 34,32 33,36 Z", { fill: "ink" });

    // The nurse asks, and holds the thermometer.
    d.pen("M64,600 H346 V612 H64 Z", { fill: "woodBox", c: "wood" }); d.pen("M84,612 V660 M326,612 V660", { c: "wood", sw: 2.4 });
    d.pic(nurse(false), 196, 440, 320, 334);
    d.pen("M272,452 C340,430 392,372 428,298 L462,314 C430,404 370,484 300,520 Z", { fill: "clothBox", c: "cloth", hatch: "cloth" });
    d.pen("M600,238 L560,240 L538,234 L446,262 C434,266 440,292 452,288 L544,262 L562,250 L602,246 C606,244 606,238 600,238 Z", { fill: "panel", sw: 2 }); d.pen("M478,258 L516,247 L520,261 L482,272 Z", { c: "faint", once: true }); d.ring(448, 284, 18, { fill: "panel" });
    d.pen("M76,92 H324 C332,92 336,96 336,104 V146 C336,154 332,158 324,158 H226 L208,186 L198,158 H76 C68,158 64,154 64,146 V104 C64,96 68,92 76,92 Z", { fill: "panel" }); d.text(200, 133, "What is wrong today?", { size: 23, w: 600, a: "middle" });
    d.text(452, 222, "Temperature", { size: 23, w: 600, a: "middle" });

    // In and out.
    d.pen("M722,232 C752,216 772,246 806,230", { c: "cloth", sw: 2.2, head: true }); d.pen("M806,262 C772,278 752,246 722,262", { c: "cloth", sw: 2.2, head: true }); d.text(826, 254, "Breathing", { size: 23, w: 600 });

    // The clip on the finger, and what it hears.
    d.pen("M864,474 H1130 V486 H864 Z", { fill: "woodBox", c: "wood" }); d.pen("M884,486 V658 M1110,486 V658", { c: "wood", sw: 2.4 });
    you("M78,74 C96,84 104,104 122,107", { sw: 2.2 }); d.ring(872, 450, 18, { fill: "panel" }); d.pen("M886,440 H934 M886,458 H934", { sw: 2 });
    d.pen("M904,430 H944 C950,430 952,434 952,440 V458 C952,464 950,468 944,468 H904 Z", { fill: "clothBox", c: "cloth", hatch: "cloth" }); d.curve([[952, 450], [972, 462], [984, 440], [1000, 434]], { sw: 2 });
    d.pen("M1000,372 H1116 V466 H1000 Z", { fill: "panel", sw: 2.2 }); d.pen("M1008,424 H1032 L1040,410 L1050,444 L1062,392 L1072,430 L1078,424 H1108", { c: "cloth", sw: 2.4 }); d.text(1058, 354, "Pulse", { size: 23, w: 600, a: "middle" });

    // How bad is it? Point at a face.
    d.text(826, 82, "Pain", { size: 23, w: 600 }); [1, 0.5, 0, -0.5, -1].forEach((m, i) => d.face(850 + i * 68, 128, 23, { mouth: m })); d.oval(1054, 128, 32, 34, { sw: 2 });

    // What comes out: one of five.
    d.wire([[1160, 330], [1246, 330]], { sw: 2.2 });
    d.text(1300, 82, "Your level", { size: 23, w: 600 });
    [1, 2, 3, 4, 5].forEach((n) => band(d, 1334, 56 + n * 88, n, n === 1 ? "main" : n === 4 ? "ink" : "edge")); d.oval(1334, 411, 50, 42, { sw: 2 });
    d.text(1388, 146, "Needs help", { size: 18 }); d.text(1388, 170, "this second", { size: 18 }); d.text(1396, 418, "You", { size: 22, w: 600 }); d.text(1388, 506, "Can wait", { size: 18 });

    // And round again.
    d.pen("M1334,552 V700 C1334,716 1326,724 1310,724 H224 C208,724 200,716 200,700 V622", { c: "edge", dash: "9 8", sw: 2, head: true });
    d.rect(476, 704, 584, 40, { fill: "bg", c: "none" }); d.text(764, 731, "Worse while you wait? Tell the nurse, and you are checked again", { size: 19, w: 600, a: "middle" });
  },
};
const ORDER = ["overview", "checks"];
