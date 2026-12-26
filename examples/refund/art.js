/* Things along the way of one refund. */
const coin = (a, x, y, r = 17) => { a.ring(x, y, r, { fill: "amberBox", c: "amber", sw: 2 }); a.text(x, y + r * 0.42, "40", { size: r * 0.86, a: "middle", w: 600, fill: "amberText" }); };
/** Somebody at a desk. The pile beside them is as high as the days it takes. */
const clerk = (pile, wear, asleep = false) => { const h = 128 + Math.max(0, pile * 13 - 64); const y = h - 128; return [196, h, (a) => {
  a.ring(74, y + 40, 24, { fill: "panel" }); wear(a, 74, y + 40); if (asleep) { a.pen(`M62,${y + 40} q4,4 8,0 M78,${y + 40} q4,4 8,0`, { once: true }); a.ring(74, y + 52, 3.4, { once: true }); } else { a.dot(66, y + 38, 2.3); a.dot(82, y + 38, 2.3); a.pen(`M66,${y + 50} q8,4 16,0`, { once: true }); }
  a.pen(`M46,${y + 82} C46,${y + 64} 102,${y + 64} 102,${y + 82}`, { fill: "panel" });
  a.pen(`M6,${y + 82} H190 V${y + 92} H6 Z`, { fill: "woodBox", c: "wood" }); a.line([[20, y + 92], [20, y + 126]], { c: "wood", sw: 2.4 }); a.line([[176, y + 92], [176, y + 126]], { c: "wood", sw: 2.4 });
  if (asleep) { a.text(24, y - 2, "z", { size: 17, fill: "faint" }); a.text(8, y - 20, "z", { size: 22, fill: "faint" }); }
  for (let i = 0; i < pile; i += 1) { const s = [0, 5, -4, 3, -2, 6][i % 6], t = y + 82 - (i + 1) * 13; a.pen(`M${122 + s},${t} H${176 + s} V${t + 12} H${122 + s} Z`, { fill: i === pile - 1 ? "amberBox" : "panel", c: i === pile - 1 ? "amber" : "edge", once: true }); a.line([[128 + s, t + 6], [146 + s, t + 6]], { c: "faint", once: true, sw: 1.3 }); }
}]; };
const visor = (a, x, y) => a.pen(`M${x - 25},${y - 12} C${x - 12},${y - 20} ${x + 12},${y - 20} ${x + 25},${y - 12} L${x + 34},${y - 6} L${x - 22},${y - 6} Z`, { fill: "mainBox", c: "main", hatch: "main" });
const glasses = (a, x, y) => { a.ring(x - 9, y - 2, 7.5, { once: true }); a.ring(x + 9, y - 2, 7.5, { once: true }); a.pen(`M${x - 20},${y - 14} C${x - 14},${y - 28} ${x + 14},${y - 28} ${x + 20},${y - 14}`, { c: "wood", sw: 4 }); };
const nightcap = (a, x, y) => { a.pen(`M${x - 24},${y - 10} C${x - 18},${y - 40} ${x + 20},${y - 44} ${x + 44},${y - 14} C${x + 30},${y - 24} ${x + 24},${y - 18} ${x + 22},${y - 10} Z`, { fill: "mainBox", c: "main", hatch: "main" }); a.ring(x + 45, y - 9, 5, { fill: "panel", c: "main" }); };
const ART = {
  shop: [190, 170, (a) => {
    a.pen("M18,54 H172 V164 H18 Z", { fill: "panel" }); a.pen("M8,54 L26,14 H164 L182,54 Z", { fill: "panel" });
    [0, 2, 4].forEach((i) => a.pen(`M${8 + i * 29},54 L${26 + i * 23},14 H${49 + i * 23} L${37 + i * 29},54 C${37 + i * 29},68 ${8 + i * 29},68 ${8 + i * 29},54 Z`, { fill: "mainBox", c: "main", hatch: "main" }));
    a.pen("M112,86 H152 V164 H112 Z", { fill: "mainBox" }); a.dot(144, 126, 2.4); a.pen("M32,84 H98 V132 H32 Z"); a.pen("M44,132 C40,112 48,100 58,100 C70,100 74,114 70,132 M58,100 C54,92 62,88 66,92 M78,132 V112 H92 V132", { c: "wood", once: true });
  }],
  // The end: a phone that buzzes.
  phone: [132, 176, (a) => {
    a.pen("M30,8 H92 C100,8 104,12 104,20 V158 C104,166 100,170 92,170 H30 C22,170 18,166 18,158 V20 C18,12 22,8 30,8 Z", { fill: "panel", sw: 2 }); a.line([[50, 18], [72, 18]], { c: "faint" });
    a.pen("M26,52 H96 V100 H26 Z", { fill: "greenBox", c: "green", hatch: "green" }); a.text(61, 74, "Refund", { size: 12.5, a: "middle", fill: "greenText" }); a.text(61, 94, "+40.00", { size: 15.5, w: 600, a: "middle", fill: "greenText" }); a.words(30, 120, 46); a.words(30, 134, 34); a.ring(61, 156, 6, { c: "faint", once: true });
    a.pen("M112,40 C118,46 118,54 112,60 M120,34 C130,44 130,56 120,66 M10,40 C4,46 4,54 10,60", { c: "green", once: true });
  }],
};
/** A leaf torn off a calendar. */
const day = (t, w = 74) => [w, 62, (a) => { a.pen(`M3,10 H${w - 3} V58 H3 Z`, { fill: "panel" }); a.pen(`M3,10 H${w - 3} V22 H3 Z`, { fill: "redBox", c: "red" }); a.line([[18, 4], [18, 15]], { sw: 2.2 }); a.line([[w - 18, 4], [w - 18, 15]], { sw: 2.2 }); a.text(w / 2, 47, t, { size: 18, a: "middle", w: 600 }); }];
