# From an idea to a drawing

A picture is remembered for its things. "The service checks the request" can be
a box with a shield on it, which everyone has seen a thousand times, or a customs
officer with a stamp. This is how to get to the second one.

## 1. Ask what it does, not what it is called

Write each thing down with a verb. The name leads to the cliché, the verb leads
to a picture.

| Name | What it does here | Where you see that done |
|---|---|---|
| Queue | things wait their turn | a ticket roll in a bakery, planes circling, a bench at a bus stop |
| Validation | lets the good through, holds the rest | a sieve, a spirit level, a customs stamp |
| Cache | keeps a copy within reach | a jar on the counter instead of the cellar, a sticky note on the screen |
| Notification | makes you look | a mailbox with its flag up, a hotel bell, a string around a finger |

These are to show the way of thinking. Yours come from your own subject.

## 2. Where to look

- **The thing itself.** If it has a look, draw that: a radiator, a passport, the
  login page as it really is. Look at a photo or the real screen first. A thing
  drawn from memory gets the wrong number of blades.
- **The reader's own world.** For a clinic: the waiting room, the chart at the
  end of the bed. For a logistics firm: pallets, a dock door, a seal. They
  recognise it before they read a word.
- **The subject's own past.** Ledgers, switchboards, card catalogues and
  pigeonholes did by hand what software does now, and each has a clear shape.
- **What other people drew.**

  ```bash
  node <skill>/scripts/find.mjs <folder> ledger "card catalogue" sieve
  ```

  Each word gives a sheet of up to forty drawings from open icon sets. Try the
  verb, the material and the older word for it as well. Look for two things: the
  outline they all share (without it nobody recognises the thing), and the detail
  only one of them thought of. Use general words; they are sent to a public
  search.

Pass by the first idea that comes to mind. Cloud, gear, shield, padlock, rocket,
light bulb, robot head and magnifying glass each stand for so much that they say
nothing. They are fine when the story really is about one: a padlock in a story
about padlocks.

## 3. Three candidates, from three worlds

For the hero, and for anything you are unsure about, write down three candidates
that have nothing to do with each other, then choose the one that

- still says it without its label,
- can show a state: full or empty, open or shut, up or down. A story needs its
  things to change,
- fits the world of its neighbours.

**One world per picture.** A post office with a mailbox, a sorting shelf and a
postman is a place. A mailbox next to a rocket next to a sieve is a sticker
sheet. Real logos and real screens may stand in any world.

`examples/pictures/lesson.png` shows one idea drawn from four worlds each time.

## 4. Draw it in three layers

1. **The big shape.** The outline, with its real proportions. A filing cabinet is
   tall, a drawer is wide. If you squint, this is all that is left, so get it
   right before adding anything.
2. **What only it has.** One or two details that nothing else has: the flag on
   the mailbox, the pinch in an hourglass, the zigzag edge of a till receipt.
3. **A sign that it is in use.** Something moving, half full, open, worn, or
   belonging to somebody: steam, a letter sticking out, a moth in the empty
   envelope. This is what makes a drawing feel made by a person and not chosen
   from a list. One is enough.

Then stop. Five to fifteen strokes. If it needs more, it is probably a picture
of its own.

How to put it on paper:

- Draw on a square of about 60 to 140 units and use whole numbers. Sketch the
  corners as points first, then join them.
- From back to front. Something in front of another needs a fill (`"panel"` is
  white), or the lines behind show through.
- Straight things with `line` and `rect`, soft things with `curve`, exact arcs
  with `pen` and a path.
- Let things stand on something: a line, a shelf, their own legs. What floats
  looks like an icon.
- Same light, same direction: if one thing is seen from the front, all are. A
  side or a lid shown at a slight angle is fine, true perspective is not.
- Not perfectly even. A bow with one larger loop, books that lean, a stack with
  one sticking out.
- Fill little. White, one pale colour, hatching on the part that matters.
- People are a face and a line for the shoulders. Hair, a cap, glasses or a tool
  tells who it is. Give them a body when they stand in a scene, and arms only
  when the arms do something.

## 5. Look at them alone

```bash
node <skill>/scripts/try.mjs <folder>
```

Every drawing in `art.js` comes out large, small and as a black shadow. Put the
hero there too, even if you draw it straight into the picture later.

- **Small**: can you still tell what it is? If not, remove strokes, don't add.
- **Large**: does it look like someone has seen the real one? Check the
  proportions against a photo.
- **Shadow**: does the outline alone give it away, and is it different from its
  neighbours? Three rounded rectangles in a row means three weak ideas. Something
  whose sign is inside a frame, such as a clock or a door, may fail this one.

Show the sheet to yourself as if someone else had drawn it, and name each thing
in one word without looking at its key. Redraw the ones you hesitate on. Expect
to redraw about one in three.

## 6. The same thing again

- Same meaning, same drawing, everywhere in the set. A new drawing for the same
  thing reads as a new thing.
- When its state changes, change the drawing: the mailbox open, the pile higher,
  the face asleep. Write the drawing as a function when it has states:

  ```js
  const pile = (n) => [120, 20 + n * 26, (a) => { for (let i = 0; i < n; i += 1) a.rect(i % 2 ? 6 : 0, (n - 1 - i) * 26, 108, 24, { fill: "panel" }); }];
  // then, in a picture
  d.pic(pile(7), 300, 260, 120, 202);
  ```

## 7. When to take one as it is

- **A brand.** Always its real logo, never your version of it.

  ```bash
  node <skill>/scripts/find.mjs <folder> --logo postgresql
  node <skill>/scripts/add.mjs <folder> logos:postgresql
  node <skill>/scripts/add.mjs <folder> ./their-logo.svg --as acme     # the person's own file is best
  ```

- **Something tiny and beside the point**, such as a paperclip next to a file
  name. `add.mjs` takes any name from a sheet, and the pen draws it again by
  hand. If more than one or two in a picture come from a set, the picture starts
  to look like that set, and the checker says so.
