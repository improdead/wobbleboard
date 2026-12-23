# How to draw a clickable whiteboard page

One page, one picture at a time. The overview answers the main questions, and
every part that deserves more opens its own full picture. Work in `posters.js`,
add drawings in `art.js`, change the mark in `brand.js`; the rest is the kit.

## Contents

1. A picture
2. The grid
3. Colours and what they mean
4. Helpers
5. Layouts that work
6. Clickable parts and levels
7. A switch between variants
8. A new small drawing

## 1. A picture

```js
POSTERS.tries = {
  name: "Too many tries",               // short name for the "next" link
  title: "What happens after five wrong tries",
  sub: "One or two sentences for people who can't see the picture.",
  height: 560,                          // the picture is always 1600 wide
  up: "overview",                       // optional: where Escape and back go
  draw(d) { /* helpers, back to front */ },
};
const ORDER = ["overview", "tries", "device"];   // the first is the overview
```

Things are drawn in order, and later ones lie on top. So: areas, the blue box,
boxes, then arrows, then words on arrows. An arrow drawn before the box it ends
in disappears under it.

Keep heights between 440 and 800. All pictures are shown at the scale of the
tallest one, so one tall picture makes the others small. Aim for similar heights.

## 2. The grid

| What | Units |
|---|---|
| Side margins | 64 left and right, so content runs from 64 to 1536 |
| Step headings | `d.stage` at the top, y = 26; the content starts at y = 92. Without step headings it starts at y = 24 |
| Area to box inside it | 24 on the sides and below, 60 from the area's top (its label sits there) |
| Blue box to box inside it | 24 on the sides, 54 to 60 from its top |
| Gap between areas | at least 36; 100 to 150 where an arrow with a word crosses |
| Gap between boxes in a column | 24, or 28 with "no" beside the arrow |
| A box with a picture beside its words | 92 high or more, 168 wide or more |
| A box with a picture above its words | 200 to 250 high, 220 to 290 wide |

Text sizes, as you pass them to the helpers: box name 18 to 23, line under it
15.5 to 17, step heading 18.5, area label 16.5, code 14 to 15. Nothing under 14.

Handwriting takes up to `size * 0.5` units per letter, usually 0.45; code is
`size * 0.6`. Work out the box width from the longest line plus 20 on each side.

## 3. Colours and what they mean

`T("name")` gives a colour, and `k: "name"` gives a box that kind.

| Name | Means |
|---|---|
| `sky`, `skyBox` | the subject. At most one blue box per picture, made with `d.box` |
| `green` | passes, works, real |
| `red` | stopped, attack, wrong |
| `amber` | a warning, a wait, or something that is a fake on purpose |
| `edge`, `panel` | ordinary boxes: grey line, white inside |
| `dash` | planned, or outside of what you explain |
| `ink`, `sub`, `faint` | words, quiet words, quiet lines |

Coloured boxes get light hatching by themselves.

## 4. Helpers

| Call | Draws |
|---|---|
| `d.stage(x, w, n, label)` | a numbered step heading with a bracket over the part it covers. The label must fit the bracket |
| `d.zone(x, y, w, h, label, ic)` | a dashed area: who owns what is inside. `ic` is an icon, a logo or `"mark"` |
| `d.box(x, y, w, h, title, right, go, brand)` | the one blue box, with the mark and a title. `right` is a quiet remark, `go` a picture to open |
| `d.node(x, y, w, h, {...})` | a box with a picture and words, see below |
| `d.wire([[x, y], ...], style)` | an arrow through points. Styles: nothing (black), `d.green`, `d.red`, `d.quiet` (dashed grey), or `{ c, dash, head: false }` |
| `d.pill(x, y, "yes", "red")` | a word written on an arrow. `GET /login` and `403 …` come out in the code font |
| `d.face(x, y, r, "good" or "bad")` | a friendly face, or one with a burglar's mask |
| `d.person(x, y, tone, label, ly, more)` | a small face with a name under it; `"red"` wears the mask |
| `d.num(x, y, n)` | a circled number, for steps inside a box |
| `d.art(name, cx, cy, scale)` | a small sketch, around its middle |
| `d.logo(name, cx, cy, maxW, maxH)` | a real logo, as big as fits |
| `d.icon(name, x, y, size, colour)` | an outline icon, from its top left corner |
| `d.mark(x, y, size)` | the brand's mark |
| `d.window(x, y, w, h, tone)` | a page drawn large, for the exact words a person sees. Its content starts at y + 40 |
| `d.code(x, y, w, h, title, lines)` | a file or a log. `lines` is a list of lines, each a list of `[words, colour]`. Lines start at the top, 26 apart: height is 60 for one line without a title |
| `d.text(x, y, words, { size, w, fill, a, mono })` | words. `a: "middle"` centres them |
| `d.cross(x, y)`, `d.stop(x, y)`, `d.dot(x, y, r, colour)` | a red cross, a stop mark, a dot |
| `d.wall(x, y1, y2, label)` | a dotted line between two sides |
| `d.link(go, label, x, y, w, h, () => {...}, cue)` | makes any drawing clickable. `cue: false` leaves out the small corner arrow |

`d.node` options:

```js
d.node(1006, 152, 250, 216, {
  t: "One minute",                      // the name
  s: ["Even the right password", "is not looked at"],   // one line, or two short ones
  art: "clock", as: 1.5,                // the picture: art + scale, or
  // ic: "server", is: 52               //   an icon + size, or
  // logo: "aws", lw: 60, lh: 40        //   a logo + the most it may take
  k: "amber",                           // the kind of box
  side: true, pad: 16,                  // picture beside the words, and the space before it
  ts: 21, ss: 16.5, gap: 16,            // name size, line size, picture to words
  go: "tries",                          // opens this picture
});
```

`d.node` centres picture and words together. For names of neighbours to stand on
one line, give their pictures the same height: `as` times the sketch's height (on
the parts sheet, under each name), or `is` for an icon.

An arrow that enters an area from above crosses its label on the left; let it
enter further right.

Every ready-made sketch, icon and logo is in `examples/pictures/parts.png`.

## 5. Layouts that work

All of these are in `examples/password-reset/posters.js`; open it and take the closest one.

**A line with questions** (`overview`). People on the left, areas from left to
right in the order things happen, the blue box where the decision is made. Inside
it the questions stand under each other: "yes" goes right to what happens then,
"no" goes down to the next question and on to the good end. This answers where it
sits, what is checked and what happens to whom in one look, and it beats a plain
chain of boxes for anything that decides.

**Three cases, one answer** (`ask`). Cases in a column on the left, what is done
about each in the blue box, and on the right the one page everyone sees, drawn
large with its real words.

**Where each piece goes** (`link`). Two lanes: what leaves and what stays, with
the real artefact (the email, the stored row) at the end of each. Showing the
artefact convinces more than describing it.

**The good path above, the bad one below** (`open`). Three numbered boxes in the
blue one, the other way in an area under it, and both leading to the same page on
the right.

**Every way to try it** (`others`). A row of attempts, and under each one what
comes of it. The honest exception gets amber, not hidden.

**A strip of moments**. The same box several times with one thing changing, then
what it leads to. For time, retries and escalation.

**Two sides**. `d.wall` in the middle, or two areas: what the attacker sees and
what really happens, before and after, their account and ours. Put matching
things at the same height so the eye compares them.

**A close-up**. One large thing in the middle and what goes in and out of it.
For a part that has its own picture.

Four to nine boxes per picture. When there are more, one of them is really a
group: make it one box and give it its own picture.

## 6. Clickable parts and levels

- `go: "id"` on a node, or the seventh argument of `d.box`, opens a picture. A
  small corner arrow shows that it can be clicked. A wrong id throws at once.
- Make clickable everything a curious reader would point at, and nothing that
  has no more to say. A click that shows the same thing larger is a disappointment.
- Every picture needs a way in. `clicks.mjs` reports the ones nothing opens.
- `up` sends Escape and the back arrow to a middle level instead of the overview.
- The address keeps the picture: `#/tries` can be sent to someone.

## 7. A switch between variants

For a picture that changes with one choice, such as where the customer's DNS is
hosted:

```js
const VARIANTS = { label: "DNS on", list: [
  { id: "cloudflare", name: "Cloudflare", logo: "cloudflare", size: 17 },
  { id: "aws", name: "AWS", logo: "aws", size: 20 },
  { id: "other", name: "Other", icon: "server" },
] };
```

The chosen one is `V` inside `draw`: `V.id === "aws" ? … : …`. A picture that
exists for one variant gets `only: "cloudflare"`; on the others the page shows
the picture above it. What isn't available on a variant is drawn with
`k: "dash"` and the word "Planned". `check.mjs` draws every variant.

## 8. A new small drawing

Add it to `ART` in `art.js`: `name: [width, height, (a) => { … }]`, with the same
helpers (`a.rect`, `a.wire`, `a.ring`, `a.text`, `a.dot`). Keep it to one idea
and five to twelve strokes, about 60 to 120 units wide. Real things are grey,
fakes amber, attackers red. Look at the parts sheet first: the thing you need is
often there under another name.
