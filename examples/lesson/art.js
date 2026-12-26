/* One idea, many pictures. Not a box to take from: look at how few strokes each one has, and at the one detail that gives it away. */
const ART = {
  // ---------------------------------------------------------------- waiting
  number: [108, 116, (a) => {                                                    // take a ticket
    a.pen("M22,8 H86 C92,8 95,12 95,18 V56 H13 V18 C13,12 16,8 22,8 Z", { fill: "mainBox", c: "main", hatch: "main" }); a.text(54, 34, "take one", { size: 12.5, a: "middle", fill: "mainText" }); a.line([[26, 52], [82, 52]], { sw: 3 });
    a.pen("M32,54 H76 L80,106 L72,100 L65,108 L57,101 L50,109 L42,102 L35,109 L28,103 Z", { fill: "panel" }); a.text(54, 88, "47", { size: 25, a: "middle", w: 600 });
  }],
  stop: [122, 116, (a) => {                                                      // a bench at a bus stop
    a.line([[100, 112], [100, 26]], { sw: 2.2 }); a.ring(100, 18, 15, { fill: "skyBox", c: "sky" }); a.text(100, 24, "12", { size: 13, a: "middle" });
    a.line([[8, 82], [78, 82]], { sw: 2.4, c: "wood" }); a.line([[14, 52], [14, 112]], { c: "wood" }); a.line([[72, 82], [72, 112]], { c: "wood" }); a.line([[14, 56], [78, 56]], { c: "wood" });
    a.ring(44, 32, 11, { fill: "panel" }); a.pen("M42,43 C36,56 36,68 38,80 L60,81 L62,108 H70"); a.pen("M41,54 C48,64 54,66 60,72"); a.line([[4, 113], [118, 113]], { c: "faint" });
  }],
  glass: [84, 116, (a) => {
    a.pen("M18,14 C18,42 38,48 38,58 C38,68 18,74 18,102 H66 C66,74 46,68 46,58 C46,48 66,42 66,14 Z", { fill: "panel" });
    a.pen("M23,30 H61 C57,42 46,48 42,57 C38,48 27,42 23,30 Z", { c: "none", fill: "amberBox" }); a.pen("M23,30 C36,34 48,34 61,30", { c: "amber", once: true }); a.line([[42, 58], [42, 84]], { c: "amber", dash: "2 4" }); a.pen("M22,100 C28,84 56,84 62,100 Z", { fill: "amberBox", c: "amber", hatch: "amber" });
    a.line([[10, 12], [74, 12]], { sw: 3 }); a.line([[10, 104], [74, 104]], { sw: 3 });
  }],
  circling: [138, 116, (a) => {                                                  // a plane that may not land yet
    a.pen("M112,42 C108,14 30,12 28,42 C26,70 106,74 110,48 C112,30 50,28 46,44", { c: "sky", dash: "6 6" });
    a.pen("M96,54 L128,30 L134,32 L118,52 L130,70 L124,72 L108,60 L98,68 L95,66 L99,58 L90,56 Z", { fill: "panel" });
    a.pen("M58,112 L62,84 H80 L84,112", { fill: "panel" }); a.pen("M52,70 H90 L84,84 H58 Z", { fill: "skyBox" }); a.line([[71, 70], [71, 58]]); a.line([[34, 113], [108, 113]], { c: "faint" });
  }],
  // ---------------------------------------------------------------- checking
  stamp: [116, 116, (a) => {
    a.pen("M10,58 L92,50 L104,104 L20,113 Z", { fill: "panel" }); a.oval(74, 88, 18, 12, { c: "main" }); a.text(74, 93, "OK", { size: 11.5, a: "middle", fill: "mainText" }); a.words(28, 78, 22); a.words(30, 90, 18); a.words(32, 101, 24);
    a.pen("M50,6 C62,6 64,18 58,26 C56,32 58,38 60,44 H38 C40,38 42,32 40,26 C34,18 38,6 50,6 Z", { fill: "woodBox", c: "wood", hatch: "wood" }); a.pen("M28,44 H72 V56 H28 Z", { fill: "panel" }); a.line([[78, 34], [86, 26]], { once: true }); a.line([[80, 44], [92, 42]], { once: true });
  }],
  sieve: [134, 116, (a) => {                                                     // fine things fall through, lumps stay
    [[36, 30, 7], [54, 24, 9], [72, 31, 6]].forEach(([x, y, r]) => a.ring(x, y, r, { fill: "woodBox", c: "wood" }));
    a.pen("M10,40 H98 C98,68 78,82 54,82 C30,82 10,68 10,40 Z", { fill: "panel", hatch: "ink" }); a.pen("M22,40 C28,60 38,74 48,81 M42,40 C46,58 52,72 58,81 M64,40 C66,58 66,72 66,80 M86,40 C84,56 80,68 74,77", { c: "faint", once: true, sw: 1.2 });
    a.line([[4, 40], [104, 40]], { sw: 2.8 }); a.line([[103, 40], [130, 30]], { sw: 4 });
    [[34, 94], [46, 100], [56, 92], [64, 104], [72, 95], [50, 110], [40, 108], [80, 106]].forEach(([x, y]) => a.dot(x, y, 1.7, "wood"));
  }],
  level: [140, 116, (a) => {                                                     // the bubble says no
    a.pen("M6,70 L130,44 L135,68 L11,94 Z", { fill: "amberBox", c: "amber", hatch: "amber" }); a.pen("M50,64 L88,56 L91,71 L53,79 Z", { fill: "panel" }); a.line([[64, 61], [67, 76]], { once: true }); a.line([[75, 59], [78, 74]], { once: true }); a.oval(84, 65, 5.5, 4, { fill: "greenBox", c: "green" });
    a.line([[2, 98], [138, 70]], { sw: 2.2 }); a.pen("M108,40 C116,30 118,24 116,14 M116,14 L110,20 M116,14 L123,19", { c: "red", once: true });
  }],
  tape: [136, 116, (a) => {
    a.pen("M30,24 H72 C86,24 92,32 92,44 V84 H22 C16,84 14,78 14,70 V42 C14,30 20,24 30,24 Z", { fill: "mainBox", c: "main", hatch: "main" }); a.ring(50, 52, 17, { fill: "panel", c: "main" }); a.pen("M92,74 H130 V84 H92 Z", { fill: "panel" }); a.line([[130, 72], [130, 92]], { sw: 2.6 });
    [98, 104, 110, 116, 122].forEach((x, i) => a.line([[x, 74], [x, i % 2 ? 80 : 78]], { once: true, sw: 1.3 })); a.line([[8, 94], [134, 94]], { c: "faint" });
  }],
  // ---------------------------------------------------------------- telling somebody
  mailbox: [126, 116, (a) => {
    a.pen("M56,66 L54,112 H70 L68,66", { fill: "woodBox", c: "wood" }); a.pen("M34,20 H92 C106,20 114,30 114,44 V68 H56", { fill: "panel" }); a.pen("M12,68 V42 C12,12 56,12 56,42 V68 Z", { fill: "panel" });
    a.pen("M20,38 L48,31 L54,48 L26,55 Z", { fill: "amberBox", c: "amber" }); a.pen("M20,38 L39,45 L48,31", { c: "amber", once: true });
    a.line([[84, 46], [84, 6]], { c: "red", sw: 2.4 }); a.pen("M84,6 H102 V18 H84 Z", { fill: "redBox", c: "red", hatch: "red" }); a.pen("M30,112 q4,-10 8,0 q3,-7 6,0 M82,112 q4,-9 8,0", { c: "green", once: true });
  }],
  light: [140, 116, (a) => {
    a.pen("M64,24 L4,10 V44 L64,32 Z", { c: "none", fill: "amberBox" }); a.pen("M82,24 L136,12 V42 L82,32 Z", { c: "none", fill: "amberBox" }); a.line([[64, 24], [6, 10]], { c: "amber", dash: "5 6" }); a.line([[64, 32], [6, 44]], { c: "amber", dash: "5 6" }); a.line([[82, 24], [134, 12]], { c: "amber", dash: "5 6" }); a.line([[82, 32], [134, 42]], { c: "amber", dash: "5 6" });
    a.pen("M62,38 H84 L92,104 H54 Z", { fill: "panel" }); a.pen("M60.5,52 L85.5,52 L87.5,68 L58.5,68 Z", { fill: "redBox", c: "red", hatch: "red" }); a.pen("M64,18 H82 V38 H64 Z", { fill: "panel" }); a.pen("M60,18 L73,6 L86,18 Z", { fill: "redBox", c: "red" }); a.dot(73, 28, 4, "amber");
    a.pen("M16,108 q9,-8 18,0 t18,0 t18,0 t18,0 t18,0 t18,0", { c: "sky", once: true });
  }],
  bell: [124, 116, (a) => {
    a.pen("M14,86 C14,30 110,30 110,86 Z", { fill: "panel" }); a.pen("M84,52 C94,58 100,68 101,80", { c: "faint", once: true }); a.pen("M6,86 H118 V98 H6 Z", { fill: "mainBox", c: "main" }); a.line([[62, 44], [62, 33]], { sw: 2.4 }); a.oval(62, 29, 9, 4.5, { fill: "panel" });
    a.line([[28, 34], [18, 22]], { c: "main" }); a.line([[44, 24], [40, 10]], { c: "main" }); a.line([[80, 24], [85, 10]], { c: "main" }); a.line([[97, 34], [108, 23]], { c: "main" });
  }],
  knot: [96, 116, (a) => {                                                       // so you don't forget
    a.pen("M32,114 V34 C32,6 66,6 66,34 V114", { fill: "panel" }); a.pen("M40,30 C40,16 58,16 58,30 C56,35 42,35 40,30 Z", { c: "faint", once: true }); a.pen("M38,92 q11,4 22,0", { c: "faint", once: true });
    a.pen("M31,62 C40,68 58,68 67,62 M31,67 C40,73 58,73 67,67", { c: "red", sw: 2.2 }); a.pen("M49,67 C36,48 16,50 18,60 C20,70 38,70 49,67 C60,48 82,48 82,59 C82,70 62,71 49,67 Z", { c: "red", fill: "redBox", sw: 2.2 }); a.pen("M49,68 C46,80 38,84 34,92 M49,68 C54,78 62,82 64,90", { c: "red", sw: 2 });
  }],
  // ---------------------------------------------------------------- how one grows
  grow1: [126, 116, (a) => { a.pen("M34,20 H92 C106,20 114,30 114,44 V68 H56", { fill: "panel" }); a.pen("M12,68 V42 C12,12 56,12 56,42 V68 Z", { fill: "panel" }); a.pen("M56,68 L54,112 H70 L68,68", { fill: "panel" }); }],
  grow2: [126, 116, (a) => { ART.grow1[2](a); a.line([[84, 46], [84, 6]], { c: "red", sw: 2.4 }); a.pen("M84,6 H102 V18 H84 Z", { fill: "redBox", c: "red", hatch: "red" }); }],
};
