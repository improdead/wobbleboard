/* An example: how a password reset works. A made-up product, so the facts are made up too. In real work this list says
   where each fact was read (file and line, setting, page, date):
   F1 the customer clicks "Forgot password" on the login page and types an email address
   F2 the page always answers "If this address has an account, we sent a link", whether it exists or not
   F3 our reset service makes a random link and saves only its fingerprint (a hash) in our database
   F4 the email goes out through SendGrid
   F5 the link works once and for 30 minutes
   F6 opening it asks for a new password, saving that signs out every other device
   F7 a used or expired link shows "This link no longer works" and offers to send a new one
   F8 after 5 requests in an hour for one address, no more emails for that hour, and the page still answers the same */
const POSTERS = {};

/* ---------------------------------------------------------------- overview */
POSTERS.overview = {
  title: "Your reset link goes only to you, and works once",
  sub: "Anyone can ask for a link, but it is emailed to the address on the account. A click asks two questions: used before, too old? Any yes and the link no longer works. Twice no, and you choose a new password, which signs out every other device.",
  height: 616,
  draw(d) {
    const Y = [206, 324]; const h = 92; const mid = (i) => Y[i] + h / 2; const row = 252;
    d.stage(64, 508, 1, "Anyone can ask for a link"); d.stage(608, 248, 2, "Only your inbox gets it"); d.stage(940, 596, 3, "It works once, for 30 minutes");
    d.zone(180, 92, 392, 500, "Our side", "server"); d.zone(684, 92, 172, 500, "Your side", "user"); d.zone(940, 92, 596, 500, "Our side", "server");
    d.box(964, 152, 548, 288, "Is the link still good?", "", "open");

    d.face(108, row, 34); d.text(108, row + 59, "You", { size: 17.5, w: 500, a: "middle" });
    d.link("others", "Someone else", 60, 416, 96, 110, () => { d.face(108, 460, 34, "bad"); d.text(108, 519, "Someone else", { size: 17.5, w: 500, a: "middle" }); });
    d.node(204, 152, 144, 416, { t: "Forgot password", s: ["Same answer", "for everyone"], art: "signin", as: 0.96, gap: 16, ts: 17.5, go: "ask" });
    d.node(384, 152, 164, 200, { t: "A random link", s: "We don't keep it", ic: "link", is: 56, gap: 16, ts: 18.5, go: "link" });
    d.node(384, 384, 164, 184, { t: "Its fingerprint", s: "We keep only this", ic: "fingerprint", is: 56, gap: 14, ts: 18.5, go: "link" });
    d.node(708, 152, 124, 416, { t: "Your inbox", s: ["Even if someone", "else asked"], ic: "mail-open", is: 64, gap: 18, ts: 18.5, go: "others" });
    d.wire([[142, row], [204, row]]); d.wire([[142, 460], [204, 460]]); d.wire([[348, row], [384, row]]); d.wire([[466, 352], [466, 384]], d.quiet);
    d.wire([[548, row], [708, row]]); d.logo("sendgrid", 628, 222, 28); d.text(628, 279, "SendGrid", { size: 15.5, a: "middle", fill: T("sub") });

    d.node(988, Y[0], 264, h, { t: "Used before?", s: "It works only once", ic: "repeat", is: 44, side: true, ts: 21, pad: 22, go: "open" });
    d.node(988, Y[1], 264, h, { t: "Too old?", s: "More than 30 minutes", art: "clock", as: 0.86, side: true, ts: 21, pad: 20, go: "open" });
    d.node(1336, Y[0], 152, 210, { t: "No longer works", s: ["We offer to", "send a new one"], art: "gone", as: 0.86, k: "red", ts: 18, gap: 14, go: "open" });
    d.wire([[832, row], [988, row]]); d.pill(898, row, "click");
    [0, 1].forEach((i) => { d.wire([[1252, mid(i)], [1336, mid(i)]], d.red); d.pill(1290, mid(i), "yes", "red"); });
    d.node(964, 476, 262, h, { t: "New password", s: "You choose it", art: "newpass", as: 0.62, k: "green", side: true, ts: 19, pad: 18, go: "open" });
    d.node(1262, 476, 250, h, { t: "Signed out", s: "Every other device", art: "devices", as: 0.6, k: "green", side: true, ts: 19, pad: 16, go: "open" });
    d.wire([[1120, Y[0] + h], [1120, Y[1]]], d.green); d.text(1136, 316, "no", { size: 15, fill: T("greenText") });
    d.wire([[1120, Y[1] + h], [1120, 476]], d.green); d.text(1136, 464, "no", { size: 15, fill: T("greenText") });
    d.wire([[1226, 522], [1262, 522]], d.green);
  },
};

/* --------------------------------------------------------------------- ask */
POSTERS.ask = {
  name: "Asking for a link", title: "The page never says who has an account",
  sub: "An address with an account gets a link. One without gets no email. After five requests in an hour there are no more emails for that hour. The page answers the same three times.",
  height: 584,
  draw(d) {
    const Y = [152, 288, 424]; const h = 112; const mid = (i) => Y[i] + h / 2;
    d.stage(64, 372, 1, "Someone types an address"); d.stage(500, 420, 2, "What we do"); d.stage(1040, 496, 3, "What the page says, every time");
    d.zone(64, 92, 372, 468, "On the login page", "log-in"); d.box(500, 92, 420, 468, "Reset service");
    [["It has an account", "An address we know", { ic: "user", is: 50 }], ["It has no account", "An address we don't know", { ic: "user-x", is: 50 }], ["Asked too often", "Five times in this hour", { art: "five", as: 0.86 }]].forEach(([t, s, pic], i) => d.node(88, Y[i], 324, h, { t, s, side: true, ts: 21, ss: 16.5, pad: 28, ...pic }));
    [["We email a link", "Through SendGrid", { logo: "sendgrid", lw: 48, k: "green" }], ["No email", "There is nothing to reset", { ic: "mail-x", is: 50 }], ["No email", "For the rest of that hour", { art: "clock", as: 0.9, k: "amber" }]].forEach(([t, s, pic], i) => d.node(524, Y[i], 372, h, { t, s, side: true, ts: 21, ss: 16.5, pad: 28, ...pic }));
    // The page itself, as large as it deserves: the same words for all three.
    d.window(1040, 92, 496, 468);
    d.icon("mail", 1248, 240, 80); ["If this address has an account,", "we sent a link"].forEach((s, i) => d.text(1288, 382 + i * 40, s, { size: 27, a: "middle" }));
    Y.forEach((_, i) => { d.wire([[412, mid(i)], [524, mid(i)]]); d.wire([[896, mid(i)], [1040, mid(i)]]); });
  },
};

/* -------------------------------------------------------------------- link */
POSTERS.link = {
  name: "What we keep", title: "We keep the link's fingerprint, never the link",
  sub: "The random link goes through SendGrid to your inbox. Our database holds only its fingerprint, so someone who reads the database finds no link.",
  height: 584,
  draw(d) {
    const A = 217; const B = 469;
    d.stage(64, 360, 1, "We make a link"); d.stage(524, 728, 2, "The link goes to you, the fingerprint stays"); d.stage(1340, 196, 3, "Who has what");
    d.box(64, 92, 360, 468, "Reset service"); d.zone(804, 92, 448, 214, "Your inbox", "mail-open"); d.zone(524, 342, 728, 218, "Our side", "server");
    d.node(88, 152, 312, 130, { t: "A random link", s: "Good for one reset", ic: "link", is: 50, side: true, ts: 21, ss: 16.5, pad: 28 });
    d.node(88, 402, 312, 134, { t: "Its fingerprint", s: "A hash of the link", ic: "fingerprint", is: 52, side: true, ts: 21, ss: 16.5, pad: 28 });
    d.wire([[244, 282], [244, 402]]); d.pill(244, 342, "turned into");
    d.node(524, 152, 180, 130, { t: "SendGrid", s: "Sends the email", logo: "sendgrid", lw: 40, ts: 19 }); d.node(548, 402, 156, 134, { t: "Database", s: "Keeps only this", art: "db", as: 0.74, ts: 19 });
    d.code(828, 152, 400, 130, "The email", [[["to    ", "sub"], ["you@mail.com"]], [["link  ", "sub"], ["ourapp.com/reset/Vt8q2LmZ0xKp"]]]); d.code(828, 402, 400, 134, "What we save", [[["link         ", "sub"], ["not saved", "redText"]], [["fingerprint  ", "sub"], ["b81c04ee97d25a61f3"]]]);
    d.wire([[400, A], [524, A]]); d.wire([[704, A], [828, A]]); d.wire([[400, B], [548, B]]); d.wire([[704, B], [828, B]]);
    d.wire([[1228, A], [1404, A]], d.green); d.face(1438, A, 34); d.text(1438, A + 59, "You", { size: 17.5, w: 500, a: "middle" }); d.text(1438, A + 81, "the whole link", { size: 15.5, a: "middle", fill: T("sub") });
    d.wire([[1404, B], [1228, B]], d.red); d.pill(1326, B, "finds no link", "red"); d.face(1438, B, 34, "bad"); d.text(1438, B + 59, "Someone else", { size: 17.5, w: 500, a: "middle" }); d.text(1438, B + 81, "in our database", { size: 15.5, a: "middle", fill: T("sub") });
  },
};

/* -------------------------------------------------------------------- open */
POSTERS.open = {
  name: "After the click", title: "What happens after you click the link",
  sub: "In time, the page asks for a new password, and saving it signs out every other device. A second click, or a click after 30 minutes, shows that the link no longer works and offers a new one.",
  height: 548,
  draw(d) {
    const X = [88, 413, 738]; const w = 302; const A = 192; const B = 458;
    d.box(64, 24, 1000, 300, "You click in time", "within 30 minutes"); d.zone(64, 360, 1000, 164, "You wait too long", "clock");
    [["You choose a new password", "The page asks for one", { art: "newpass", as: 1.05 }], ["You save it", "The link has done its job", { ic: "circle-check", is: 92 }], ["Other devices signed out", "All except this one", { art: "devices", as: 1.05 }]].forEach(([t, s, pic], i) => {
      d.node(X[i], 84, w, 216, { t, s, ts: 20.5, ss: 16.5, gap: 18, ...pic }); d.num(X[i] + 26, 112, i + 1);
    });
    d.wire([[390, A], [413, A]], d.green); d.wire([[715, A], [738, A]], d.green);
    d.node(88, 416, w, 84, { t: "We send the link", s: "At 10:00, for example", ic: "mail", is: 44, side: true, ts: 19, pad: 22 }); d.node(738, 416, w, 84, { t: "The link stops", s: "At 10:30", art: "clock", as: 0.8, k: "amber", side: true, ts: 19, pad: 22 });
    d.wire([[390, B], [738, B]]); d.pill(564, B, "30 minutes, no click");
    // The page a dead link shows.
    d.rect(1200, 24, 336, 500, { fill: T("redBox"), stroke: T("red"), hatch: T("red") }); d.window(1224, 108, 288, 332, "red");
    d.icon("unlink", 1336, 172, 64, T("red")); d.text(1368, 286, "This link", { size: 24, a: "middle" }); d.text(1368, 320, "no longer works", { size: 24, a: "middle" });
    d.rect(1276, 362, 184, 46, { r: 7 }); d.text(1368, 391, "Send a new one", { size: 18, a: "middle" });
    d.wire([[1040, A], [1200, A]], d.red); d.pill(1131, A, "click again", "red"); d.wire([[1040, B], [1200, B]], d.red); d.pill(1131, B, "too late", "red");
  },
};

/* ------------------------------------------------------------------ others */
POSTERS.others = {
  name: "Someone else", title: "Can someone else use your link?",
  sub: "Asking with your address sends the email to you. Our database holds no link. A used or old link no longer works. Only someone who opens your email before you do, within 30 minutes, could use it, so don't forward it.",
  height: 540,
  draw(d) {
    const w = 246; const X = [0, 1, 2, 3, 4].map((i) => 200 + i * 266.5);
    d.box(176, 24, 1360, 258, "Your reset link", "Five things someone else could try");
    d.wire([[142, 153], [176, 153]], d.red); d.face(108, 153, 34, "bad"); d.text(108, 212, "Someone else", { size: 17.5, w: 500, a: "middle" });
    [["Asks for a link", "With your address", { art: "signin", as: 0.8 }, "ask"], ["Reads our database", "To find your link", { art: "db", as: 1.1 }, "link"], ["Clicks it after you", "In an old email", { ic: "repeat", is: 70 }, "open"], ["Clicks it too late", "After 30 minutes", { art: "clock", as: 1.21 }, "open"], ["Clicks it before you", "Reading your new email", { ic: "mail-open", is: 70 }, ""]].forEach(([t, s, pic, go], i) => d.node(X[i], 82, w, 176, { t, s, ts: 19, gap: 14, go, ...pic }));
    [["They get nothing", "The email goes to you"], ["No link in there", "Only its fingerprint"], ["No longer works", "It works only once"], ["No longer works", "Its time is up"], ["It would work", "So never forward it"]].forEach(([t, s], i) => {
      const last = i === 4; d.node(X[i], 344, w, 172, { t, s, ts: 20, ss: 16.5, gap: 16, k: last ? "amber" : "red", ...(last ? { art: "key", as: 1.57 } : { art: "stop", as: 0.95 }) }); d.wire([[X[i] + w / 2, 258], [X[i] + w / 2, 344]], last ? { c: T("amber") } : d.red);
    });
  },
};

// The order of the "next" links. The first one is the overview.
const ORDER = ["overview", "ask", "link", "open", "others"];
