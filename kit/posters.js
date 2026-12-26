/* The pictures. Write down where each fact comes from (file, config, live data, date), so the next person can check it. */
const POSTERS = {};

/* This first one only shows the tools. Throw its layout away and lay out your own story: references/composition.md. */
POSTERS.overview = {
  title: "One sentence that the picture proves",
  sub: "The same in a sentence or two, for people who can't see the picture.",
  height: 520, // of 1600 wide. Up to about 800 still fits one screen.
  draw(d) {
    d.pic("cup", 420, 236, 330, 300);
    d.text(420, 452, "What it is about", { size: 25, w: 600, a: "middle" }); d.text(420, 484, "Drawn large, by you", { size: 17, a: "middle", fill: "sub" });
    d.pen("M640,250 C760,120 900,120 1010,226", { c: "main", head: true, sw: 2.2 }); d.text(826, 112, "what it does", { size: 18, a: "middle", fill: "sub" });
    d.person(1100, 270, 60, "Who gets it", { more: "one plain line" });
  },
};

// The order of the "next" links. The first one is the overview.
const ORDER = ["overview"];
