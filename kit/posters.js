/* The pictures. Write down where each fact comes from (file, config, live data, date), so the next person can check it. */
const POSTERS = {};
// An optional switch in the header, for a picture that changes with one choice. Delete it when there is nothing to choose.
// const VARIANTS = { label: "Runs on", list: [{ id: "cloudflare", name: "Cloudflare", logo: "cloudflare", size: 17 }, { id: "other", name: "Other", icon: "server" }] };

/* ---------------------------------------------------------------- overview */
POSTERS.overview = {
  title: "How it works",
  sub: "One sentence for people who can't see the picture.",
  height: 440, // of 1600 wide. Up to about 800 still fits one screen.
  draw(d) {
    d.stage(64, 178, 1, "Someone visits"); d.stage(290, 850, 2, "We check first"); d.stage(1270, 266, 3, "Your app answers");
    d.zone(290, 92, 850, 320, "Your account", "cloud"); d.zone(1270, 92, 266, 320, "Your cloud", "server");
    // Boxes first, then the arrows that end on them: what is drawn later lies on top.
    d.box(314, 148, 802, 240, "The new part");
    d.wire([[142, 285], [338, 285]], d.green); d.person(115, 285, "green", "Visitor");
    d.node(338, 206, 340, 158, { t: "Check", s: "One short plain line", ic: "search", is: 52, side: true, ts: 21 });
    d.wire([[678, 285], [752, 285]], d.green); d.node(752, 206, 340, 158, { t: "Pass it on", s: "One short plain line", ic: "circle-check", is: 52, side: true, ts: 21 });
    d.wire([[1092, 285], [1294, 285]], d.green); d.node(1294, 148, 218, 240, { t: "Your app", s: "Nothing to install", art: "shop", as: 1.3, ts: 22 });
  },
};

// The order of the "next" links. The first one is the overview.
const ORDER = ["overview"];
