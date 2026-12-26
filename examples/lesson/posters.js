/* The lesson: one idea can be drawn in many ways, and which one is right depends on the reader's world. */
const POSTERS = {};
POSTERS.overview = {
  title: "One idea, many pictures", height: 800,
  sub: "Waiting, checking and telling somebody, each drawn four ways from four different worlds. Then one mailbox in three steps: the big shape, the detail only this thing has, a sign that it is in use.",
  draw(d) {
    const row = (y, word, list) => { d.text(64, y + 62, word, { size: 25, w: 600 }); list.forEach(([pic, where], i) => { const x = 420 + i * 312; d.pic(pic, x, y + 54, 132, 112); d.text(x, y + 142, where, { size: 16.5, a: "middle", fill: "sub" }); }); };
    row(16, "It waits", [["number", "in a bakery"], ["stop", "in a town"], ["glass", "in a kitchen"], ["circling", "at an airport"]]);
    row(202, "It checks", [["stamp", "at a border"], ["sieve", "in a kitchen"], ["level", "on a building site"], ["tape", "at a carpenter's"]]);
    row(388, "It tells you", [["mailbox", "at home"], ["light", "at sea"], ["bell", "in a hotel"], ["knot", "on yourself"]]);
    d.line([[64, 566], [1536, 566]], { c: "faint", dash: "7 6" });
    d.text(64, 664, "How one grows", { size: 25, w: 600 });
    [["grow1", "the big shape"], ["grow2", "what only it has"], ["mailbox", "a sign that it is in use"]].forEach(([p, t], i) => { const x = 420 + i * 400; d.pic(p, x, 654, 154, 140); d.text(x, 762, t, { size: 16.5, a: "middle", fill: "sub" }); if (i < 2) d.wire([[x + 128, 662], [x + 272, 662]]); });
  },
};
const ORDER = ["overview"];
