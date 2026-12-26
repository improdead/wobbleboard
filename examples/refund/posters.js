/* An example that is one road instead of boxes. A made-up shop; the days are typical for a card refund, not a promise.
   F1 the shop sends the refund at once, its bank passes the day's refunds on in one batch at night
   F2 the card network sorts it and sends it to the bank that issued the card, a day or two
   F3 that bank books it when it gets to it, three to five working days, the longest wait */
const POSTERS = {};
POSTERS.overview = {
  title: "A refund is slow because it waits at three desks", top: 108, height: 552, // the piece of the sheet that is used
  sub: "The shop sends your money back the same minute. Its bank passes it on that night, the card network takes a day or two, and your own bank takes three to five days to book it. Nobody loses it, it just waits its turn.",
  draw(d) {
    // The road. Everything stands along it, and the piles say where the time goes.
    const road = [[190, 452], [330, 526], [500, 492], [660, 436], [830, 470], [1000, 542], [1180, 548], [1330, 506], [1462, 440]];
    d.curve(road, { c: "#EDE8DC", sw: 44, once: true }); d.curve(road, { c: "road", dash: "13 12", sw: 1.8, once: true });
    d.pic("shop", 170, 342, 216, 194); d.text(170, 196, "The shop", { size: 21, w: 600, a: "middle" }); d.text(170, 222, "Pays back the same minute", { size: 16.5, a: "middle", fill: "sub" });

    d.pic(clerk(1, visor), 470, 396, 210, 138); d.text(470, 282, "The shop's bank", { size: 21, w: 600, a: "middle" }); d.text(470, 308, "One batch, every night", { size: 16.5, a: "middle", fill: "sub" }); d.pic(day("Day 1"), 480, 574, 82, 68);
    d.pic(clerk(3, glasses), 770, 342, 210, 138); d.text(770, 228, "The card network", { size: 21, w: 600, a: "middle" }); d.text(770, 254, "Finds the right bank", { size: 16.5, a: "middle", fill: "sub" }); d.pic(day("Day 2-3", 92), 760, 540, 102, 68);
    d.pic(clerk(19, nightcap, true), 1116, 332, 330, 376); d.text(1008, 206, "Your own bank", { size: 26, w: 600, a: "middle" }); d.text(1008, 236, "Books it when its turn comes", { size: 17, a: "middle", fill: "sub" }); d.pic(day("Day 4-8", 92), 1170, 616, 102, 68);

    d.pic("phone", 1462, 320, 158, 206); d.text(1462, 196, "You", { size: 21, w: 600, a: "middle" });
    coin(d, 256, 496, 20); coin(d, 610, 450, 20); coin(d, 902, 506, 20); coin(d, 1372, 488, 20);
  },
};
const ORDER = ["overview"];
