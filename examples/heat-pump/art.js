/* What stands along the loop. The machine parts are drawn cut open, because what happens inside is the point. */
const heat = (a, x, y, k = 1) => a.pen("M0,12 C-9,6 -5,-4 1,-12 C1,-5 8,-4 7,4 C7,10 4,12 0,12 Z", { at: [x, y], k, c: "hot", fill: "hotBox", sw: 1.6, once: true });
const flake = (a, x, y, k = 1) => a.pen("M0,-8 V8 M-7,-4 L7,4 M-7,4 L7,-4", { at: [x, y], k, c: "cold", sw: 1.4, once: true });
const ART = {
  // The box outside, with snow on it and its fan turning.
  unit: [210, 184, (a) => {
    a.pen("M14,24 H196 V166 H14 Z", { fill: "panel" }); a.ring(84, 96, 55, { fill: "coldBox" }); a.ring(84, 96, 9, { fill: "panel" });
    for (const t of [0, 120, 240]) { const p = (r, g) => { const q = ((t + g) * Math.PI) / 180; return `${(84 + Math.cos(q) * r).toFixed(1)},${(96 + Math.sin(q) * r).toFixed(1)}`; }; a.pen(`M${p(9, 0)} C${p(26, -34)} ${p(46, -30)} ${p(50, 0)} C${p(38, 12)} ${p(22, 14)} ${p(9, 26)}`, { c: "cold", fill: "panel" }); }
    [44, 62, 80, 98, 116, 134].forEach((y) => a.line([[156, y], [184, y]], { c: "faint", once: true })); a.line([[34, 166], [34, 180]], { sw: 2.6 }); a.line([[176, 166], [176, 180]], { sw: 2.6 });
    a.pen("M8,26 C8,10 34,12 46,10 C70,2 92,8 112,8 C140,4 162,10 180,9 C196,10 204,18 202,27 C180,30 160,24 138,28 C100,32 60,26 8,26 Z", { fill: "panel", c: "faint" });
  }],
  // A pump cut open: the same dots, pushed closer together.
  squeeze: [120, 132, (a) => {
    a.pen("M22,34 V122 H98 V34", { fill: "panel", sw: 2.2 }); a.pen("M24,74 H96 V88 H24 Z", { fill: "mainBox", c: "hot", hatch: "hot" }); a.line([[60, 74], [60, 8]], { sw: 4 }); a.line([[42, 7], [78, 7]], { sw: 4 });
    [[32, 97], [42, 104], [52, 96], [62, 105], [72, 97], [82, 104], [90, 96], [34, 114], [46, 113], [57, 115], [69, 114], [80, 114], [90, 112]].forEach(([x, y]) => a.dot(x, y, 2.9, "hot"));
    a.pen("M36,42 V60 M36,60 l-5,-6 M36,60 l5,-6 M84,42 V60 M84,60 l-5,-6 M84,60 l5,-6", { c: "hot", once: true });
  }],
  // A pinhole: what is let through has all the room it wants.
  letgo: [150, 84, (a) => {
    a.pen("M146,16 H92 C84,16 82,38 74,38 C66,38 62,8 50,8 H4 V76 H50 C62,76 66,46 74,46 C82,46 84,68 92,68 H146", { fill: "panel", sw: 2 });
    [[136, 28], [122, 36], [108, 30], [134, 44], [118, 52], [104, 44], [132, 58], [106, 58], [93, 42]].forEach(([x, y]) => a.dot(x, y, 2.9, "cold")); [[54, 40], [44, 24], [42, 56], [28, 38], [22, 18], [18, 62], [10, 42]].forEach(([x, y]) => a.dot(x, y, 2.9, "cold"));
  }],
  radiator: [190, 176, (a) => {
    [0, 1, 2, 3, 4, 5].forEach((i) => a.pen(`M${18 + i * 26},62 C${18 + i * 26},50 ${40 + i * 26},50 ${40 + i * 26},62 V146 C${40 + i * 26},158 ${18 + i * 26},158 ${18 + i * 26},146 Z`, { fill: i % 2 ? "panel" : "hotBox", c: "hot" }));
    a.line([[28, 156], [28, 170]], { sw: 2.6 }); a.line([[160, 156], [160, 170]], { sw: 2.6 }); [48, 94, 140].forEach((x) => a.curve([[x, 42], [x - 7, 32], [x + 5, 20], [x - 2, 6]], { c: "hot" }));
  }],
  // Somebody who is warm.
  chair: [190, 170, (a) => {
    a.pen("M96,34 C96,14 160,12 164,36 L170,92 V146 H64 V92", { fill: "woodBox", c: "wood", hatch: "wood" }); a.pen("M44,96 C44,80 70,80 70,96 V110 H128", { c: "wood" });
    a.ring(122, 48, 20, { fill: "panel" }); a.pen("M104,40 C108,22 138,22 141,42 C130,34 116,36 104,40 Z", { fill: "wood", c: "wood" }); a.dot(112, 49, 2.2); a.dot(124, 49, 2.2); a.pen("M111,57 q7,5 14,0", { once: true });
    a.pen("M112,69 C98,76 96,94 98,112 H54 L48,154 H30 M54,112 C46,118 42,136 38,146", {}); a.pen("M70,74 L92,82 L86,104 L62,96 Z", { fill: "panel" }); a.words(72, 88, 14);
    a.pen("M52,96 C50,120 56,140 50,150 C80,156 100,150 134,152 L134,112 C108,116 80,110 60,112", { fill: "hotBox", c: "hot", hatch: "hot" }); a.line([[72, 148], [72, 164]], { c: "wood", sw: 2.4 }); a.line([[164, 148], [164, 164]], { c: "wood", sw: 2.4 });
  }],
  // The plug is in: a round thing with a cord, in front of its plate.
  socket: [66, 66, (a) => { a.pen("M4,4 H62 V62 H4 Z", { fill: "panel" }); a.ring(33, 33, 20, { fill: "panel" }); a.ring(33, 33, 11, { fill: "ink" }); }],
  tree: [120, 150, (a) => { a.pen("M56,148 C60,110 54,84 60,52 M60,96 C46,84 34,78 24,58 M34,76 C28,74 20,74 12,70 M59,74 C72,62 88,58 98,36 M80,61 C90,62 98,60 108,62 M60,52 C56,38 48,30 46,14 M60,52 C64,36 72,28 72,10", { c: "wood", sw: 2 }); a.pen("M30,149 C44,140 78,140 96,149", { c: "faint", once: true }); }],
};
const glass = (level, c) => [40, 128, (a) => { a.pen("M12,14 C12,2 28,2 28,14 V86 C40,94 36,122 20,122 C4,122 0,94 12,86 Z", { fill: "panel" }); a.dot(20, 104, 10, c); a.line([[20, 100], [20, 86 - level * 66]], { c, sw: 6, once: true }); [28, 44, 60, 76].forEach((y) => a.line([[30, y], [36, y]], { c: "faint", once: true })); }];
