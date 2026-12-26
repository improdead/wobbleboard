/* An example with no boxes in it: the way the heat goes is the layout. General knowledge, no product.
   F1 outside, a cold liquid evaporates and takes heat from the air, also below freezing
   F2 a compressor, driven by electricity, squeezes the gas and that makes it hot
   F3 indoors it gives the heat to the room and turns liquid again
   F4 an expansion valve lets the pressure go, and the liquid turns very cold; then round again
   F5 one part electricity gives about three parts heat over a season, so about two come from the air */
const POSTERS = {};
POSTERS.overview = {
  title: "A heat pump carries heat in from the cold", top: 8, height: 680,
  sub: "One liquid goes round and round. Outside it is colder than the air, so it soaks up heat. Squeezed, it gets hot and warms the room. Let go, it turns ice cold again. About two of every three parts of the heat come from the air, one from the socket.",
  draw(d) {
    const L = 392, R = 1140, top = 268, low = 540;
    // The ground, and the house it goes into.
    d.curve([[64, 664], [260, 652], [470, 662], [700, 654], [880, 660], [1200, 660], [1536, 660]], { c: "faint" });
    d.pen("M892,660 V186 L1192,28 L1500,186 V660", { fill: "mainBox", c: "none" }); d.pen("M892,660 V188 M1500,188 V660", { sw: 2.4 }); d.pen("M856,206 L1192,26 L1536,206", { c: "wood", sw: 5 }); d.pen("M1372,112 V48 H1416 V134", { c: "wood", fill: "panel" });
    d.pic("tree", 150, 588, 130, 150); [[166, 128], [262, 196], [318, 128], [470, 172], [560, 110], [806, 182], [66, 420], [240, 494]].forEach(([x, y], i) => flake(d, x, y, 0.8 + (i % 3) * 0.2));

    // The pipe: one loop, hot on top, cold below. A wide pale line with a thin one in it that says which way.
    const hot = `M${L},340 V${top + 40} Q${L},${top} ${L + 40},${top} H${R - 40} Q${R},${top} ${R},${top + 40} V360`, cold = `M${R},430 V${low - 40} Q${R},${low} ${R - 40},${low} H${L + 40} Q${L},${low} ${L},${low - 40} V452`;
    d.pen(hot, { c: "#F6D8CC", sw: 20, once: true }); d.pen(cold, { c: "#CFE2EF", sw: 20, once: true });
    d.pen(`M${L + 60},${top} H590`, { c: "hot", head: true }); d.pen(`M790,${top} H${R - 60}`, { c: "hot", head: true }); d.pen(`M${R - 60},${low} H800`, { c: "cold", head: true }); d.pen(`M610,${low} H${L + 60}`, { c: "cold", head: true });

    d.pic("unit", L, 398, 236, 206); d.pic("squeeze", 690, 256, 150, 158); d.pic("letgo", 704, low, 180, 100); d.pic("radiator", R, 392, 200, 184);

    // What each one does, in the order the liquid meets them.
    d.num(78, 312, 1); d.text(102, 319, "Soaks up heat", { size: 22, w: 600 }); d.text(66, 348, "Even cold air has some", { size: 16.5, fill: "sub" });
    d.pen("M70,396 H252", { c: "hot", head: true, sw: 2.6 }); heat(d, 122, 378, 1.1); heat(d, 160, 378, 1.1);
    d.num(588, 142, 2); d.text(612, 149, "Squeezed, it gets hot", { size: 22, w: 600 });
    d.num(1282, 366, 3); d.text(1306, 373, "Warms the room", { size: 22, w: 600 }); [1292, 1330, 1368].forEach((x) => heat(d, x, 412, 1.1));
    d.num(580, 622, 4); d.text(604, 629, "Let go, it turns ice cold", { size: 22, w: 600 });

    // Where the rest comes from.
    d.pic("socket", 586, 424, 66, 66); d.pen("M690,336 C690,384 640,356 612,376 C592,390 588,404 586,422", { sw: 2.4 }); heat(d, 652, 418, 1.1); d.text(674, 418, "One part from the socket,", { size: 16.5, fill: "sub" }); d.text(674, 441, "two from the air", { size: 16.5, fill: "sub" });

    d.pic("chair", 1382, 572, 220, 172); d.pic(glass(0.2, "cold"), 94, 220, 40, 112); d.text(128, 236, "2°", { size: 24, w: 600 }); d.pic(glass(0.8, "hot"), 1446, 246, 40, 112); d.text(1402, 262, "21°", { size: 24, w: 600, a: "middle" });
  },
};
const ORDER = ["overview"];
