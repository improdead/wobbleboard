# Isometric: solids on plates

An off-white sheet with a faint dot grid. Things stand on thin white plates as
solids with three tones and a thin dark outline. Their names lie on the plate in
front of them. Thin wires run between plates, straight across and straight down.
One plain sentence sits at the bottom left, a legend at the top right.

`build.mjs` is a script: it draws with plain functions that return SVG, then
writes `figure.html` and `figure.svg`.

## Contents

1. The space
2. A map: rows of things
3. A scene: a place things move through
4. Names
5. Wires
6. Meaning
7. Making your own part
8. Layers
9. Layout by numbers
10. Live figures in React

## 1. The space

`iso(o, x, y, z)` turns a point in the world into a point on the sheet. `o` is
where a plate's own (0, 0, 0) lands, so every plate has its own origin and can be
moved by itself.

- x runs down and to the right, y down and to the left, z up.
- One unit of x moves `+0.866, +0.5` on the sheet. One unit of y moves
  `-0.866, +0.5`. One unit of z moves `0, -1`.
- A plate `w` long and `d` deep covers `(w + d) * 0.866` across and
  `(w + d) * 0.5` down.

## 2. A map: rows of things

For "what is it made of and what talks to what". See `examples/iso-map`.

```js
const { web, api, db } = row(f, [650, 172], "THE APP", [
  { key: "web", name: "WEB", note: "the pages", shape: SHAPES.window },
  { key: "api", name: "API", note: "3 copies", shape: SHAPES.servers, n: 3, icon: "server" },
  { key: "db", name: "DB", note: "postgres 17", shape: SHAPES.database, logo: "postgresql", tone: TONE.green },
  { key: "tax", name: "TAX OFFICE", note: "planned", icon: "file-text", ghost: true },   // a cube, when no shape fits
], { tone: TONE.blue });
```

`row` draws the plate, the things and the names, and picks the distance between
things from the longest name. `SHAPES` (in `parts.mjs`) has servers, database,
bucket, queue, window and bell; each takes an `icon` or a `logo`. Use a cube with
a logo for a service that has no shape of its own. A shape is a function that
returns `{ w, d, h, draw(o), top, side }`, so a new one is a few lines.

`row` returns points on the sheet for each key:

- `tip`: the thing's back corner. Land wires here, so they never cover its face.
- `right`: its right corner, for a flag or a wire that leaves sideways.
- `out`: the plate's front edge below it, where a wire leaves downwards.

One plate per group that belongs together (the app, the data, the outside
world), one colour per plate. Put the flow's start at the top left and its end
at the bottom right. Two to six things on a plate; more means two plates. The
one thing everything passes through can stand alone as a gate.

## 3. A scene: a place things move through

For "what happens to someone who comes in". Turn the idea into a place: a gate
that checks, a barrier that turns away, a building that is the app, a row of
rooms that go deeper, a press on a belt that changes each card. See
`examples/iso-scene`.

Pick the thing by what it does, not by what it is called: something everything
passes through is a gate, something that changes each item is a press, something
that hands out work is a balancer, something you walk deeper into is a row of
rooms. `examples/pictures/parts-iso.png` shows all parts; their footprints are
in the comments in `parts.mjs`.

```js
f.plate(slab(GATE, 74, 96, { front: 40 }) + gateBack(GATE));   // the plate, and the gate's back half
f.under(wire([...]));                                          // the wire that goes through it
f.solid(GATE, 37, 83, gateFront(GATE), "gate");                // the front half
```

The wire passes through the middle of the gate at `GATE[1] - 4`, and a second one
at `GATE[1] + 22`. `gateFront(o, coat, mark)` takes flat artwork about 30 x 26 for
its beam, for example a logo on a white tile (see `examples/iso-map`).

## 4. Names

- Names lie on the plate, in capitals, read down to the right along the front
  strip: `name(o, x, y, "SIGN-IN", "three checks")`. The second line is quiet and
  in lower case. `slab(..., { front })` makes the strip: 40 for a name, 46 with a
  note.
- The font is 0.6 em wide per letter, so `textWidth(words, size)` is exact. **The
  step between two things must be longer than the longer of name and note, plus a
  gap.** Breaking this is the most common fault in these figures: names lie
  behind each other and read as one. Shorten the name or make the step bigger.
- A plate's own name runs along its short side: `across(o, -26, y, "HOST")`.
- Names are one or two words. What it does goes in the note. The plate decides how
  long it may be: `textWidth(note, 10.5, 0.03)` stays under the plate's `w + 10`,
  so a 74 wide gate takes about 12 letters.
- The code font holds plain Latin letters, digits and signs. Write "x", not "×".

## 5. Wires

- On the sheet, wires go only across and down, with sharp corners. They run in
  the air above the plates. `via(a, b, y)` goes to height y, across, and onto b.
- An arrow points from the one that calls to the one that is called. If the
  picture is about where data goes instead, say so in the legend.
- One wire style per meaning, each in the legend. Every wire ends with a small
  arrowhead, or on another wire. Start the one or two that are the story with a
  dot (`start: "dot"`); the others start plain.
- Legend entries are `["dot" | "ring" | "square" | "line" | "dashed", "WORDS", colour]`.
- Several wires from one thing share one line and split near their ends, like a
  bus. Give each long line its own height, at least 16 apart. Lines never cross
  a solid and avoid crossing each other; reorder the cubes on a plate until they
  don't.
- `dots: 2` sends marks along the wire, a lap in 5 to 9 seconds. Use it on the
  one or two wires that are the story. `square: true` for the bad traffic. The
  page stops them for people who ask for less motion.
- A wire that passes behind or through a solid goes in `f.under`.

## 6. Meaning

| Drawn as | Means |
|---|---|
| dark or full colour | ours, the subject |
| `ghost: true`, dashed and white | not connected, not read yet, or planned. Say which in its note. An outside service that is in use is solid grey |
| `fill: 0.4` | how much of it has been read or done. The note says the number |
| `flag(at.app.right, 2, RED)` | a count that needs attention |
| `pill(x, y, "5 STEPS")` | a word on a wire |
| `callout(x, y, "A")` | a close-up of this is shown below or beside, under the same letter |
| `area(...)` | a network, a region, or what an attacker can reach |
| `ground(...)` | the floor somebody owns, with several things standing on it |

Tones: `grey` for people and everything outside, `blue` and `violet` for ours,
`green` for data, `amber` for one more group of ours, `ink` for an attacker or a terminal,
`red` only for a problem. A white top takes a logo.

## 7. Making your own part

Compose it from `box`, `cylinder`, `poly`, `line`, and flat artwork on a face
(`onTop`, `onLeft`, `onRight`). A thing looks real with three to eight small true
details (seams, slots, a handle, a plate with a mark) and looks like clip art
with none. Draw its pieces from the back to the front, bottom to top. Keep it
50 to 150 units long and 30 to 90 high so it sits well beside the others, and
write its footprint in a comment.

## 8. Layers

`figure()` collects parts and paints them in this order: plates, `under` wires,
solids (far ones first), wires, names, marks. For
`f.solid(o, x, y, drawing, "name")` give the middle of the footprint; it decides
what stands in front. Two solids that interlock should be one solid, or two
halves like the gate. The name is what `check.mjs` calls it.

## 9. Layout by numbers

- Sheet: 1240 wide, 460 to 760 high. Margins 40. The title and legend take the
  top 60, the sentence the bottom 70.
- Before placing a plate, work out its corners:
  left `o.x - (d + front + pad) * 0.866`, right `o.x + (w + 2 * pad) * 0.866`,
  bottom `o.y + (w + pad + d + front) / 2 + 6`,
  top `o.y - pad` minus the height of what stands at its back (`pad` is 14).
- Leave 40 to 90 between plates. Closer looks crowded, wider looks unrelated.
- `check.mjs` prints the space around the drawing. Make left and right even by
  moving everything. About 70 to 100 at the top and bottom is right, because the
  title and the sentence stand there; more means the sheet can be shorter.
- Names are readable down to about 8 px on screen. At 728 px wide, 12 units
  become 7 px: too small. Give a narrow page a close-up of one plate, not the
  whole figure.
- A dense map gets close-ups under it: the figure with letters A, B, C, then one
  large readable panel per letter (the real screen, the real lines of code, the
  real settings).

## 10. Live figures in React

For a figure in a product that follows real data, use `kit/react/Figure.tsx` with
`iso.mjs` and `parts.mjs`.

- Draw everything that never changes once, outside the component, as a string,
  and pass it to `<Static>`. Names, counts, wires and people are React on top, so
  an update repaints a few nodes and the figure stays smooth.
- Only fixed drawings go through `<Static>`, because it inserts markup as it is.
  Anything from data goes through `<Name>` or your own JSX, which escape it.
- Put the layout in a pure function from data to positions and test it: no two
  plates overlap, no name longer than its step. Then render it with **real data**
  and look: long names, zero items and forty items break layouts that pass tests.
- Real data only. With none, show the empty state, not an example that looks
  real. Unknown is shown as unknown, not as zero.
- Things a person can open are `<Thing>`: they work with the keyboard and walk to
  a new place instead of jumping. Show at most three in one spot and a "+4".
- Give the figure a scrolling parent on phones; it keeps a minimum width.
