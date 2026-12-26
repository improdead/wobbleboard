---
name: wobbleboard
description: Draw how something works by hand, as a clickable whiteboard page with wobbly pen lines, handwriting and small drawings you invent for the subject, where every part can open its own full picture. Use this whenever someone wants to show what happens step by step, such as a flow, a process, the path of a request, what happens when something goes wrong, a "how it works" page, an illustration, diagram or graph for a customer, a deck, a lesson or docs, something in the style of Vercel's diagrams, or an Excalidraw-like drawing that looks professional. Also when someone says a diagram looks bad, generic, confusing or too busy, even if they never say "whiteboard" or "wobbleboard". It teaches how to find a picture for each thing, draw it with the pen, compose the page and check it. Not for a map of what a system is made of (use stackyard, if installed), charts of numbers (dataviz) or one richly detailed machine (anatomy).
---

# Wobbleboard

A picture here has one job: someone who knows nothing about the subject looks at
it for ten seconds and can say how it works.

This skill gives you a pen, not a box of stickers. The kit has no icons and no
ready-made parts. You decide what each thing looks like, look around for ideas,
draw it, and lay the page out for this one story. Two pictures made with it
should look like the same person drew them, and nothing else about them should
be the same.

Look at these before you draw. One hand, every picture different:

- `examples/pictures/heat-pump.png`: a loop through a house, without a single box
- `examples/pictures/refund.png`: a road past three desks, where the piles show the time
- `examples/pictures/password-reset.png`: boxes with questions, because something is decided. `password-reset-inside.png` is one click deeper
- `examples/pictures/emergency-room.png`: the same six people twice, and the ways between them cross
- `examples/pictures/lesson.png`: one idea drawn four ways, and how a drawing grows

They show the level to reach. Don't take their mailboxes and wristbands for your
story: a picture put together from an example's parts says nothing about yours.

## What makes it this style, and what is yours

| The hand, always the same | Yours, new for every picture |
|---|---|
| One pen: thin ink lines that wobble a little and overshoot, drawn twice | What each thing looks like |
| Handwriting for everything said inside the picture, one plain bold title above it | The world it is set in: a bakery, a harbour, an office, a server room |
| White or pale fills, light hatching, lots of empty paper | The paper, the main colour, the colours of materials |
| Colour used little, and always for a reason | The layout: a road, a loop, a cutaway, a pile, a table of cases |
| Few words, plain ones | How big things are, and which one is the hero |
| Light, never dark | Whether there are boxes at all |

## The process

**1. Write down the questions.** List the three to five questions the reader
has. For most systems: where does it sit, what happens before, during and after,
what happens when it goes wrong, who runs which part, what do I have to do. The
overview answers them at a glance. What answers none of them stays out.

**2. Collect facts, with their source.** Read the code, the docs or the live
data, and write each fact as a line with where it came from. Every name, number,
logo and arrow must be on that list, and so must what a drawing claims: someone
holding their chest under "level 2" says that this is level 2. People act on
these pictures and send them on, so an invented arrow is worse than a missing
one. Something that doesn't
exist yet may be drawn, dashed and marked "Planned". Something you could not
check is left out, or you ask.

**3. Say it in one sentence.** The sentence the picture proves, in plain words,
at most about 48 letters. It becomes the title. If you can't write it, the
picture isn't ready to be drawn.

**4. Cast the things.** List what appears in the story and decide what each one
looks like. This is where pictures become generic or not, so give it real time.
Read `references/things.md`, then look around:

```bash
node <skill>/scripts/new.mjs <folder>
node <skill>/scripts/find.mjs <folder> ledger "waiting room" sieve    # how do others draw it?
```

The sheets are for ideas: which outline do they all share, which detail gives it
away? Then draw your own.

**5. Choose the shape of the story.** Read `references/composition.md`. Sketch
three different layouts as three rough posters, only big shapes and labels, look
at them (`scripts/shot.mjs <folder> try.png --hash a,b,c`), and keep the one
where the point is visible without reading. The first layout that comes to mind
is usually a row of boxes.

**6. Choose the look.** Paper, main colour, material colours, mark: `look.js`,
with `references/look.md`.

**7. Draw.** Your things go in `art.js`, the pictures in `posters.js`.
`references/drawing.md` has every tool of the pen. Look at your drawings alone
first, and redraw the weak ones before you place anything:

```bash
node <skill>/scripts/try.mjs <folder>      # each one large, small, and as a shadow
```

**8. Check until it is clean, then look.**

```bash
node <skill>/scripts/check.mjs <folder>    # overlaps, cut-off words, lines through names, screen sizes
node <skill>/scripts/clicks.mjs <folder>   # every part, Escape, Back, keyboard, phone
```

The checker measures. It can't see that a picture is dull, lopsided or hard to
follow, so open the PNGs it saves: whole, at phone width, and zoomed into the
busiest corner (`scripts/shot.mjs <folder> out.png --zoom x,y,w,h`). Go through
"What to look for". Fix, run again.

**9. Show it, then polish in place.** Give the person the picture itself, not a
description. When they ask for changes, edit what they already liked, and keep a
copy of the folder before a big change.

## Rules, and why

These come from real rounds of "this looks bad" and "this is confusing".

**Meaning**

- **One short plain line under a name, at most.** A name alone was called
  confusing, a paragraph was called overload. "Too old? · More than 30 minutes"
  is the right amount. Where the drawing says it, leave the line out.
- **Let the drawing carry the fact.** A pile of nineteen folders says "slow"
  better than "5 days". Three flames out for one from the socket says "efficient"
  better than a percentage.
- **More detail goes one click deeper**, as its own full picture in the same
  hand. Side drawers, tooltips full of text and footnotes were all rejected:
  they turn a picture back into a document.
- **Simplify means fewer words, not less truth.** Keep the data, move it down a
  level.
- **Make the order visible** when it matters: numbers on the steps, times, or a
  road that can only be read one way. The first complaint about every early
  version was "is this before, during or after?". If the subject has numbers of
  its own, such as levels, don't number the steps as well.
- **Show the bad case.** Draw who gets stopped, where, and what they see.
- **Say whose side it is on** when more than one party is involved. Customers
  ask that first.

**Look**

- **A thing looks like what it is**, or like what it does. A login is a small
  login page, a queue is people waiting. When three drawings could swap places
  and nobody would notice, they are icons, not drawings.
- **A real brand gets its real logo.** Look it up, never draw it from memory.
- **One hero.** One thing is the largest, and at most one thing carries the main
  colour as a filled area. When everything is loud, nothing is.
- **Colour means the same all through**: green passes, red is stopped, amber is
  a warning or a fake. Materials (wood, water, copper) may have their own.
- **Title, then the picture.** No subtitle, no intro, no notes under it. The
  whole picture fits one screen.
- **No generic diagram look.** Rounded boxes joined by curves, tables dressed up
  as diagrams, plain Excalidraw shapes and gradient cards were each called bad.
  If a screenshot could come from any tool, it isn't done.
- **Take a reference's finish, not its subject.** From a picture someone sends,
  copy line weight, spacing and how much is on it, not its layout.

**Words**

- Words a customer would use: "Same answer for everyone", not "Unified response
  handling". Sentence case. No jargon, no marketing.
- Names, addresses and times are obviously made up (`shop.com`, `10:00:04`)
  unless they are the reader's own. Never put a secret, a real customer's data
  or an account number in one.

**When the feedback is short**

- "Looks bad" or "generic": the things are clichés or the layout is a row of
  boxes. Go back to step 4 or 5. More decoration never fixes it.
- "Confusing": the order or the ownership isn't visible. Add numbers or areas
  before adding more things.
- "Too much": cut words first, then move parts one click deeper.
- "Make it look better" about something they approved: polish that one, don't
  rearrange it.

## What to look for

Read the PNG as someone who has never seen the subject.

1. Cover all the words. Is it still clear what this is about?
2. Follow each arrow with a finger. Does it start and end on something, and is
   there one obvious way through?
3. Is there a hero, or is everything the same size?
4. Would this picture work for a different company if you changed the labels?
   Then it is still generic.
5. Is a big corner empty while another is crowded? Are equal gaps equal?
6. Read every word aloud. Would you say it like that?
7. Is each fact on your list, and is each important fact in the picture?

## Hand it over

| Wanted | Do |
|---|---|
| Pictures for a deck, a chat, a document, a phone | `scripts/export.mjs <folder>`: sharp PNGs without the page's buttons. On a phone the page itself scrolls sideways |
| A page to open or attach | the same command writes `page.html`, one file with everything in it |
| A poster or a printed page | `scripts/export.mjs <folder> --scale 4`. Nobody can click paper, so the overview has to say everything by itself, and a deeper picture hangs next to it or stays out. For a sheet that stands upright, stack the story from top to bottom |
| A public link | Only when the person asks for one. Use their usual host, add the `preview.png` that `export.mjs` writes as the link picture, and check the page contains nothing private |
| A design tool (Paper, Figma) | Place the exported PNG. Pasted SVG loses fonts and styles. Use a new file name for each version, because these tools cache pictures by path |

Finish by telling the person what the picture shows, where the files are, what
you checked, every fact you inferred or could not confirm, and the sets to credit
if `found.js` has any that ask for it.

## Files

- `references/things.md`: from an idea to a drawing. Read it for every picture
- `references/composition.md`: the shapes a story can have, and how to choose
- `references/drawing.md`: the pen, sizes, clicks, a switch between variants
- `references/look.md`: paper, colours, the mark
- `kit/`: what `new.mjs` copies. You edit `look.js`, `art.js` and `posters.js`
- `scripts/`: `new`, `find`, `add`, `try`, `check`, `clicks`, `shot`, `export`. They need Node 22 and any Chrome, and install nothing. `find` and `add` go online. Set `CHROME_PATH` if Chrome isn't found
- `examples/`: the sources of the pictures above, for how a tool is used
- `LICENSES.md`: the fonts, and what to know about things you look up
