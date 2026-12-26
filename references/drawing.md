# The pen, and how a page works

One page, one picture at a time. The first picture answers the main questions,
and a part that deserves more opens its own full picture.

You edit three files: `look.js` (colours, mark), `art.js` (your drawings) and
`posters.js` (the pictures). `found.js` fills itself through `add.mjs`.

## Contents

1. A picture
2. The pen
3. Your drawings
4. Words, arrows, people
5. Boxes, when a box is right
6. Sizes
7. Clickable parts and levels
8. A switch between variants
9. Traps

## 1. A picture

```js
POSTERS.tries = {
  name: "Too many tries",               // short name for the "next" link
  title: "What happens after five wrong tries",
  sub: "One or two sentences for people who can't see the picture.",
  height: 560,                          // the picture is always 1600 wide
  // top: 100,                          // cuts off empty space above: starts at y = 100
  up: "overview",                       // optional: where Escape and back go
  draw(d) { /* from the back to the front */ },
};
const ORDER = ["overview", "tries"];    // the first is the overview
```

Later things lie on top of earlier ones: ground and areas first, then things,
then arrows, then words on arrows.

Heights between 440 and 800 fit a screen. All pictures of a page are shown at
the scale of the tallest one, so one tall picture makes the others small.

## 2. The pen

`d.pen(path, options)` draws any SVG path by hand. Everything else is a shortcut
for it.

| Call | Draws |
|---|---|
| `d.pen("M4,12 V52 C4,64 60,64 60,52 V12", {…})` | any path: lines, arcs, curves, several pieces |
| `d.line([[x, y], …], {…})` | straight strokes from point to point |
| `d.curve([[x, y], …], { closed: true, … })` | one smooth line through points: hair, smoke, a hill, a loaf, a puddle |
| `d.oval(x, y, rx, ry, {…})`, `d.ring(x, y, r, {…})` | around a middle point |
| `d.rect(x, y, w, h, {…})` | four strokes that cross at the corners |
| `d.dot(x, y, r, colour)` | a full dot |
| `d.words(x, y, width)` | writing too small to read |

| Option | Does |
|---|---|
| `c: "ink"` | colour of the line: a name from `look.js`, or any CSS colour. `"none"` leaves the line out |
| `fill: "panel"` | fills it. `panel` is white; `mainBox`, `woodBox` and so on are pale |
| `hatch: "wood"` | light diagonal lines in that colour, inside the shape |
| `sw: 1.7` | width of the pen. 1.7 is normal, 2.2 for the ground or a hero's outline, 1.2 for a crease. 20 and more makes a road or a pipe |
| `dash: "7 6"` | dashed |
| `head: true` | an arrow head at the end. For a broad way, draw a pale line with `sw: 24` and a thin arrow on top of it |
| `at: [x, y]`, `k: 1.5` | moves and scales the path |
| `once: true` | one pass instead of two, for small or quiet lines |
| `amp: 3` | how shaky. Leave it alone unless something should look wild or worn |

The pen keeps its width when a drawing is shown larger or smaller, as a real one
does. The same line always gets the same wobble, so nothing moves between draws.

## 3. Your drawings

```js
const ART = {
  // name: [width, height, (a) => strokes from back to front]
  kettle: [104, 92, (a) => {
    a.pen("M28,34 C22,2 70,2 64,34", { sw: 2.2 });                                             // the handle, behind
    a.pen("M74,58 C86,56 84,38 92,34 L102,40 C96,46 98,72 76,76", { fill: "panel" });          // the spout: what only it has
    a.pen("M18,34 H72 C84,52 84,74 78,84 H14 C6,74 6,52 18,34 Z", { fill: "panel" });          // the big shape
    a.pen("M14,70 H78", { c: "main", once: true }); a.dot(46, 28, 4);                          // a painted line, a knob
    a.curve([[98, 28], [94, 20], [101, 13], [96, 4]], { c: "faint", once: true });             // steam: it is in use
  }],
};
```

`a` has the same tools as `d`. Place one with
`d.pic("kettle", cx, cy, maxWidth, maxHeight)`; it is drawn around that middle
point, as large as fits. `d.pic` also takes a logo or icon from `add.mjs` by its
name, and a drawing made on the spot: `d.pic([120, 80, (a) => {…}], …)`.

You don't have to go through `art.js`. A house as wide as half the picture, a
river or a street is easier to draw straight into the poster with `d`. Two things
drawn that way can lie on each other without `check.mjs` noticing, so look
closely there.

How to come up with one, and what makes it good: `references/things.md`.

## 4. Words, arrows, people

| Call | Draws |
|---|---|
| `d.text(x, y, words, { size, w, fill, a, mono })` | words. `a: "middle"` or `"end"`, `w: 600` for strong, `mono` for code |
| `d.wire([[x, y], …], {…})` | an arrow with soft corners. `d.quiet` makes it dashed grey; `head: false` leaves the head out |
| `d.pen(path, { head: true })`, `d.curve(…, { head: true })` | an arrow that bends freely |
| `d.pill(x, y, "yes", "red")` | a word written on an arrow, with a gap in the line. `GET /login` and `403 …` come out in the code font |
| `d.face(x, y, r, { mouth, eyes, c, fill, wear })` | a head. `mouth` from -1 (unhappy) to 1. `wear: (a) => {…}` draws hair, a cap, glasses or a mask on a square of 100 x 100 that the head fills; `eyes: false` when you draw them yourself |
| `d.person(x, y, r, "You", { more, …the same })` | a head with a name under it |
| `d.num(x, y, n)` | a circled number |
| `d.stage(x, w, n, label)` | a numbered heading with a bracket over the part it covers |
| `d.tick(x, y)`, `d.cross(x, y)` | done, stopped |
| `d.wall(x, y1, y2, label)` | a dotted line between two sides |

## 5. Boxes, when a box is right

| Call | Draws |
|---|---|
| `d.zone(x, y, w, h, label, pic)` | a dashed area: who owns what is inside |
| `d.box(x, y, w, h, title, { right, go, pic, c })` | a box in the main colour. Once per picture |
| `d.node(x, y, w, h, {…})` | a box with a drawing and words, centred |
| `d.code(x, y, w, h, title, lines)` | a file or a log. `lines` is a list of lines, each a list of `[words, colour]`, 26 apart |

```js
d.node(1006, 152, 250, 216, {
  t: "One minute",                      // the name
  s: ["Even the right password", "is not looked at"],   // one line, or two short ones
  pic: "clock", pw: 90, ph: 80,         // your drawing, and the most room it may take
  k: "amber",                           // colour of the box: any name in look.js, or "dash" for planned
  side: true, pad: 16,                  // drawing beside the words
  ts: 21, ss: 16.5, gap: 16,            // name size, line size, drawing to words
  frame: (x, y, w, h) => d.pen(`M${x},${y} H${x + w} …`, { fill: "panel" }),   // instead of a box: a ticket, a crate, a door. false: nothing
  go: "tries",                          // opens this picture
});
```

`frame` is how a row of boxes stops being one: the attempts are tickets, the
services are shops, the result is a letter.

## 6. Sizes

| What | Units |
|---|---|
| Side margins | content runs from 64 to 1536 |
| Name of a thing | 18 to 25, the hero's up to 30 |
| Line under it | 15.5 to 17, 24 to 32 below the name's line |
| Two lines of the same words | size times 1.45 apart: 36 at size 24, 24 at size 16.5 |
| Step heading, area label, code | 18.5, 16.5, 14 to 15. Nothing under 14 |
| A thing in its own box | 60 to 120 |
| A thing standing in a scene | 120 to 300 |
| The hero | 350 to 700 |
| Area to box inside it | 24 at the sides and below, 60 from the top, where the label is |
| Gap between areas | at least 36; 100 to 150 where an arrow with a word crosses |

Handwriting takes up to `size * 0.5` units per letter, usually 0.45; code is
`size * 0.6`.

## 7. Clickable parts and levels

- `go: "id"` on a node or a box opens a picture, and a small corner arrow shows
  it. For any other drawing: `d.link("id", "The kettle", x, y, w, h, () => {…})`,
  with `false` at the end to leave out the corner arrow, or `[x, y]` to put it
  where the drawing is. A wrong id throws.
- Make clickable what a curious reader would point at, and nothing that has no
  more to say. A click that shows the same thing larger is a disappointment.
- Every picture needs a way in. `clicks.mjs` reports the ones nothing opens.
- `up` sends Escape and the back arrow to a middle level.
- The address keeps the picture: `#/tries` can be sent to someone.
- One picture alone is fine. Don't invent levels to have them.

## 8. A switch between variants

For a picture that changes with one choice, such as who hosts something:

```js
const VARIANTS = { label: "Hosted on", list: [
  { id: "aws", name: "AWS", pic: "aws", size: 20 },
  { id: "own", name: "Your own server", pic: "rack" },
] };
```

The chosen one is `V` inside `draw`: `V.id === "aws" ? … : …`. A picture for one
variant gets `only: "aws"`. What isn't available on a variant is drawn dashed
with the word "Planned". `check.mjs` draws every variant.

## 9. Traps

- An arrow drawn before the thing it ends in disappears under it.
- An arrow that enters an area from above crosses its label on the left; let it
  enter further right.
- A drawing that paints outside of its width and height runs into its
  neighbours' words. `try.mjs` says so.
- Names of neighbours stand on one line only if their pictures have the same
  height: give them the same `ph`.
- Words over a filled shape's edge are hard to read. Put them clearly in or
  clearly out.
