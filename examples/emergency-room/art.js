/* The people of one morning, and the two doors. Everybody stands on y = 152 and looks the same in both rows,
   so a person can be followed from one row to the other. */
const eyes = (a, x, y, gap = 8) => { a.dot(x - gap, y, 2.3); a.dot(x + gap, y, 2.3); };
const legs = (a, x, y = 120) => a.pen(`M${x - 11},${y} V150 H${x - 21} M${x + 11},${y} V150 H${x + 1}`, { sw: 2 });
/** The nurse, larger than the others: scrubs and a stethoscope. `list` adds the clipboard. */
const nurse = (list) => [168, 176, (a) => {
    a.ring(96, 14, 12, { fill: "wood", c: "wood" });
    a.pen("M84,84 C48,86 28,104 24,172 H146 C144,106 120,86 84,84 Z", { fill: "clothBox", c: "cloth", hatch: "cloth", sw: 2 }); a.pen("M66,86 L84,112 L102,86", { fill: "panel", c: "cloth", sw: 2 });
    a.pen("M60,88 C56,120 62,138 74,140 C86,138 90,132 90,124 M108,88 C112,104 106,118 90,124", { sw: 2.2 }); a.ring(74, 147, 7, { fill: "panel", sw: 2.2 });
    if (list) { a.pen("M104,118 L150,108 L160,158 L114,168 Z", { fill: "panel" }); a.pen("M120,114 L134,111 L135,118 L122,121 Z", { fill: "wood", c: "wood" }); a.words(118, 134, 28); a.words(120, 144, 26); a.words(122, 154, 20); a.pen("M144,172 C152,170 162,162 160,152", { sw: 2, c: "cloth" }); }
    a.ring(84, 50, 34, { fill: "panel", sw: 2 }); a.dot(73, 50, 3.2); a.dot(97, 50, 3.2); a.pen("M71,64 q14,11 27,0", { sw: 2, once: true });
    a.pen("M49,52 C46,8 122,4 119,52 C112,40 106,32 100,28 C88,40 64,42 54,38 C51,42 50,46 49,52 Z", { fill: "wood", c: "wood" });
  }];
const ART = {
  // Needs a refill: holds up the empty bottle, otherwise fine.
  refill: [136, 156, (a) => {
    legs(a, 54); a.pen("M34,82 C22,94 22,106 28,114");
    a.pen("M54,58 C36,60 28,74 28,92 V122 H80 V92 C80,74 72,60 54,58 Z", { fill: "panel" });
    a.pen("M76,74 C94,80 106,72 107,54");
    a.pen("M94,20 H120 V54 H94 Z", { fill: "pillBox", c: "pill", hatch: "pill" }); a.rect(97, 29, 20, 15, { c: "pill", once: true }); a.pen("M91,8 H123 V20 H91 Z M98,10 V18 M107,10 V18 M116,10 V18", { fill: "panel" }); a.ring(105, 57, 5.5, { fill: "panel", once: true });
    a.pen("M84,22 q-5,9 0,18 M130,22 q5,9 0,18", { c: "faint", once: true });
    a.ring(54, 36, 23, { fill: "panel" }); eyes(a, 51, 35); a.pen("M42,45 q9,7 18,0", { once: true });
    a.curve([[32, 32], [30, 20], [38, 19], [40, 9], [50, 13], [58, 6], [64, 14], [74, 14], [73, 24], [78, 32], [68, 27], [58, 24], [46, 27], [38, 26]], { closed: true, fill: "wood", c: "wood" });
  }],
  // You: an arm in a sling. It hurts, and it can wait a little.
  you: [112, 156, (a) => {
    legs(a, 56); a.pen("M56,58 C38,60 30,74 30,92 V122 H82 V92 C82,74 74,60 56,58 Z", { fill: "panel" }); a.pen("M78,74 C90,86 92,100 86,112");
    a.pen("M46,60 L78,96", { c: "cloth", sw: 3 }); a.pen("M34,84 L84,92 L76,110 C62,114 46,110 38,100 Z", { fill: "clothBox", c: "cloth", hatch: "cloth" }); a.ring(30, 88, 6, { fill: "panel", once: true });
    a.ring(56, 36, 23, { fill: "panel" }); eyes(a, 53, 36); a.pen("M46,48 q8,-2 15,1", { once: true });
    a.pen("M33,36 C30,10 78,4 80,34 C72,28 68,22 66,18 C56,26 44,26 38,24 C36,28 34,32 33,36 Z", { fill: "ink" });
  }],
  // Holds her belly and her handbag.
  lady: [118, 156, (a) => {
    a.pen("M50,140 V150 H40 M68,140 V150 H58", { sw: 2 });
    a.pen("M60,60 C44,62 38,74 38,88 L28,142 H92 L82,88 C82,74 76,62 60,60 Z", { fill: "panel" });
    a.pen("M40,76 C28,88 36,102 54,100 M80,76 C94,88 84,104 62,102", { sw: 2 });
    a.pen("M84,96 C84,82 102,82 102,96", { c: "wood" }); a.pen("M78,96 H108 L112,120 H76 Z", { fill: "woodBox", c: "wood", hatch: "wood" });
    a.ring(66, 9, 8, { fill: "panel", c: "faint" }); a.ring(60, 38, 23, { fill: "panel" }); a.ring(50, 38, 7, { once: true }); a.ring(67, 38, 7, { once: true }); a.dot(50, 38, 2); a.dot(66, 38, 2); a.pen("M50,53 q7,-6 14,0", { once: true });
    a.pen("M37,36 C38,10 82,8 83,36 C72,24 50,22 37,36 Z", { fill: "area", c: "faint", hatch: "ink" });
  }],
  // Came lying down, with a foot in a bandage. Awake and all right.
  stretcher: [180, 156, (a) => {
    a.pen("M58,102 L132,140 M132,102 L58,140", { sw: 2 }); a.ring(54, 144, 7.5, { fill: "panel", sw: 2 }); a.ring(136, 144, 7.5, { fill: "panel", sw: 2 });
    a.pen("M14,58 L22,52 L62,88 H170 V100 H56 Z", { fill: "panel" });
    a.pen("M46,70 C62,52 84,62 104,68 L136,74 L140,87 H64 Z", { fill: "clothBox", c: "cloth", hatch: "cloth" });
    a.pen("M134,86 V70 C134,58 144,52 150,54 C156,58 154,70 152,86 Z", { fill: "panel" }); a.pen("M135,68 L153,72 M134,77 L152,81 M138,60 L154,64", { c: "faint", once: true });
    a.ring(44, 42, 23, { fill: "panel" }); eyes(a, 44, 42); a.pen("M37,52 q8,4 15,0", { once: true }); a.pen("M22,38 C22,14 66,12 67,38 L60,30 L52,34 L46,27 L36,33 L30,30 Z", { fill: "wood", c: "wood" });
  }],
  // A hand on the chest and cold sweat.
  chest: [118, 156, (a) => {
    legs(a, 60); a.pen("M60,60 C40,60 30,74 30,94 V122 H90 V94 C90,74 80,60 60,60 Z", { fill: "panel" });
    a.pen("M34,80 C20,96 34,108 52,96", { sw: 2 }); a.ring(57, 91, 7, { fill: "panel" }); a.pen("M86,78 C96,92 98,104 92,116", { sw: 2 });
    a.pen("M70,74 l8,-6 M74,86 l11,-1 M68,102 l8,6", { c: "red", sw: 2 });
    a.ring(58, 38, 23, { fill: "panel" }); a.pen("M45,33 l8,4 M70,33 l-8,4", { sw: 2, once: true }); a.pen("M45,40 h7 M62,40 h7", { sw: 2, once: true }); a.pen("M48,53 q4,-5 8,0 t9,0", { once: true }); a.pen("M37,30 C34,36 35,42 38,46 M80,30 C82,36 82,42 79,46", { sw: 4, c: "faint", once: true });
    a.pen("M22,18 q-6,9 0,11 q6,-2 0,-11 M94,10 q-6,9 0,11 q6,-2 0,-11 M100,36 q-6,9 0,11 q6,-2 0,-11", { c: "cloth", once: true });
  }],
  // Not breathing. Somebody runs with the chair.
  chair: [196, 156, (a) => {
    a.pen("M150,118 L136,136 L146,150 M160,118 L176,132 L190,126", { sw: 2 }); a.pen("M152,58 C140,62 136,78 138,96 V120 H172 V92 C172,74 166,60 152,58 Z", { fill: "panel" }); a.pen("M150,76 C140,84 132,84 122,78", { sw: 2 });
    a.ring(154, 36, 21, { fill: "panel" }); eyes(a, 148, 36, 7); a.ring(147, 47, 3, { once: true }); a.pen("M134,28 C140,10 172,12 175,36 C164,34 150,28 134,28 Z", { fill: "ink" });
    a.pen("M126,72 L110,72 L104,116", { sw: 2.4 }); a.pen("M62,120 L36,122 L28,146 H12", { c: "main", sw: 2.4 });
    a.pen("M76,66 C64,74 62,92 62,108 L36,112 L30,140 M76,66 C92,64 104,78 104,110 H62", { fill: "mainBox", c: "main", sw: 2 });
    a.ring(84, 118, 32, { fill: "none", sw: 2.4 }); a.ring(84, 118, 5, { fill: "panel" }); a.pen("M84,86 V150 M52,118 H116 M62,95 L107,141 M107,95 L62,141", { c: "faint", once: true, sw: 1.2 }); a.ring(32, 146, 5.5, { fill: "panel", sw: 2 });
    a.ring(60, 48, 22, { fill: "mainBox", c: "main", sw: 2 }); a.pen("M44,50 q5,4 9,1 M60,55 q5,4 9,1", { once: true, sw: 2 }); a.ring(52, 62, 2.6, { once: true });
    a.pen("M40,40 C44,18 84,20 82,54 C86,66 82,74 88,80 C74,78 74,62 73,48 C64,46 50,40 40,40 Z", { fill: "wood", c: "wood" });
  }],
  nurse: nurse(true),
  // Swing doors with round windows: only a hospital has them. One is already open.
  doors: [170, 176, (a) => {
    a.pen("M14,174 V14 H156 V174", { sw: 2.4, fill: "mainBox" });
    a.pen("M85,20 H150 V172 H85 Z", { fill: "panel" }); a.ring(118, 68, 17, { fill: "mainBox", c: "main" }); a.pen("M92,142 H144 V164 H92 Z", { c: "faint", once: true }); a.pen("M94,96 V118", { sw: 3 });
    a.pen("M20,20 L48,34 V180 L20,172 Z", { fill: "panel" }); a.oval(35, 78, 7, 17, { fill: "mainBox", c: "main" }); a.pen("M42,104 V126", { sw: 3 });
  }],
  // The way in from the street: glass that slides apart.
  entrance: [150, 176, (a) => {
    a.pen("M10,174 V30 H140 V174", { sw: 2.4 }); a.pen("M10,8 H140 V30 H10 Z", { fill: "panel", sw: 2 }); a.text(75, 25, "ENTRANCE", { size: 12.5, w: 600, a: "middle" });
    a.pen("M12,32 H44 V172 H12 Z", { fill: "clothBox", c: "cloth" }); a.pen("M106,32 H138 V172 H106 Z", { fill: "clothBox", c: "cloth" }); a.pen("M20,74 L36,50 M22,92 L36,70 M114,74 L130,50 M116,92 L130,70", { c: "cloth", once: true, sw: 1.2 }); a.pen("M66,150 H50 M50,150 l6,-5 M50,150 l6,5 M84,150 H100 M100,150 l-6,-5 M100,150 l-6,5", { c: "faint", once: true });
  }],
  // On the wall of every waiting room. It only says who came when.
  clock: [100, 100, (a) => {
    a.ring(50, 50, 45, { fill: "panel", sw: 2.2 }); a.pen("M50,10 V17 M90,50 H83 M50,90 V83 M10,50 H17", { sw: 2 }); a.pen("M50,50 L31,40", { sw: 3 }); a.pen("M50,50 L62,22", { sw: 2.2 }); a.dot(50, 50, 3.4);
  }],
};
