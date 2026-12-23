---
name: wobbleboard
description: Draw how something works as a clickable whiteboard page, with handwriting, wobbly lines, real logos and numbered steps, where every part opens its own full picture. Use this whenever someone wants to show what happens step by step, such as a flow, a process, the path of a request, what happens when something goes wrong, a "how it works" page, an illustration, diagram or graph for a customer, a deck or docs, something in the style of Vercel's diagrams, or an Excalidraw-like drawing that looks professional. Also when someone says a diagram looks bad, generic, confusing or too busy, even if they never say "whiteboard" or "wobbleboard". It holds the process, the taste rules, the drawing kit, and scripts that find overlaps, cut-off text and dead clicks. Not for a map of what a system is made of (use stackyard, if installed), charts of numbers (dataviz) or one richly detailed machine (anatomy).
---

# Wobbleboard

A picture here has one job: someone who knows nothing about the system looks at
it for ten seconds and can say how it works. This style comes from real work that
went through many rounds of "this looks bad" and "this is confusing"; the
rules below are what those rounds taught.

Look at these before you draw, they are the quality bar:

- `examples/pictures/password-reset.png`, the overview, and `password-reset-inside.png`, one click deeper; both built by `examples/password-reset/posters.js`
- `examples/pictures/parts.png`: every ready-made drawing, with its name

Then read `references/drawing.md`: the grid, the helpers and the layouts.

## Is this the right skill?

| The reader asks | Use |
|---|---|
| "What happens, step by step? What happens when it goes wrong? Whose side is it on?" | this one |
| "What is this made of, and what talks to what?" | the `stackyard` skill, if installed |
| "How much, how many, over time?" | the `dataviz` skill |
| "How does this one mechanism work?" and it deserves a real machine with moving parts | the `anatomy` skill, if installed |

If the better one isn't installed, draw it here. If the person named this skill
or sent a reference in this style, that decides it.

## The process

**1. Write down the questions.** Before drawing, list the three to five
questions the reader has. For most systems they are: where does it sit, what
happens before, during and after a request, what happens when something goes
wrong, who runs which part, and what do I have to do. The overview has to answer
them at a glance. If a part of the picture answers none of them, leave it out.

**2. Collect facts, with their source.** Read the code, the config, the docs or
the live data, and write each fact as a line with where it came from. Every
name, number, logo and arrow in the picture must be on that list. People act on
these pictures and send them to customers, so an invented arrow is worse than a
missing one. Something that doesn't exist yet may be drawn, dashed and marked
"Planned". Something you could not check is left out, or you ask.

**3. Say it in one sentence.** Write the sentence the picture proves, in plain
words, at most about 48 letters. It becomes the title. If you can't write it,
the picture isn't ready to be drawn.

**4. Lay it out on paper first.** List the boxes, left to right in the order
things happen, and who owns each. Work out positions with numbers before you
write any drawing code. `references/drawing.md` has the grid and the sizes.

**5. Build from the kit.**

```bash
node <skill>/scripts/new.mjs <folder>          # then edit posters.js
node <skill>/scripts/add.mjs icon truck <folder>
node <skill>/scripts/add.mjs logo stripe <folder>
```

Use the ready-made drawings, and draw a new small one when something important
has none. Don't replace the kit's look with your own: the consistency is what
makes a set of pictures feel made by one hand.

**6. Check until it is clean, then look.**

```bash
node <skill>/scripts/check.mjs <folder>      # overlaps, cut-off words, lines through names, screen sizes
node <skill>/scripts/clicks.mjs <folder>     # every part, Escape, Back, keyboard, phone
```

The checker finds what is measurably wrong. It can't see that a picture is dull,
lopsided or hard to follow, so open the PNGs it saves and look at them: whole,
at phone width, and zoomed into the busiest corner
(`scripts/shot.mjs <folder> out.png --zoom x,y,w,h`). Go through "What to look
for" below. Fix, run again.

**7. Show it, then polish in place.** Give the person the picture itself, not a
description. When they ask for changes, edit what they already liked. Keep a
copy of the folder before a big change, so going back is easy.

## Rules, and why

**Meaning**

- **One short plain line under each name.** A box with only a name was called
  confusing; a box with a paragraph was called overload. "Check · Five wrong
  ones in a minute" is the right amount.
- **More detail goes one click deeper**, as its own full picture in the same
  style. Side drawers, tooltips full of text and footnotes were all rejected:
  they turn a picture back into a document.
- **Simplify means fewer words, not less truth.** Keep the data, move it one
  level down. On a summary show the counts and the one item that matters most.
- **Number the steps** when order matters, and say in plain words what each step
  covers. The first complaint about every early version was "is this before,
  during or after?".
- **Show the bad case.** A picture where everything goes well explains half the
  system. Draw who gets stopped, where, and what they see.
- **Say whose side it is on.** A dashed area with an owner's name ("Your
  account", "Your cloud") answers the question customers ask first.

**Look**

- **A real logo or a small sketch instead of a word** wherever one exists: the
  Cloudflare logo, a masked face for an attacker, a clipboard for a list.
  People recognise a thing faster than they read its name.
- **One coloured thing is the subject.** At most one blue box in a picture. When
  everything is coloured, nothing is.
- **Colour means something and always the same thing**: green passes, red is
  stopped, amber is a warning or a fake, grey is ordinary, dashed is not ours or
  not there yet.
- **Title and logo, then the picture.** No subtitle, no intro, no notes under
  it. Always light, never a dark version. The whole picture fits one screen.
- **A thing looks like what it is.** A database is disks, a login is a small
  login page, a stopped person sees a real 403. A row of identical boxes is only
  a tidier box diagram.
- **No generic diagram look.** Rounded boxes joined by curves, tables dressed as
  diagrams, plain Excalidraw shapes and gradient cards were each called bad. If
  a screenshot could come from any tool, it isn't done.
- **Take a reference's finish, not its subject.** From a picture someone sends,
  copy line weight, spacing, type and how much is on it. Don't copy its layout
  onto a system that works differently.

**Words**

- Plain words a customer would use: "Same page for everyone", not "Unified
  authentication entry point". Sentence case. No jargon, no
  marketing, no "seamless".
- Names, addresses and times in a picture are obviously made up (`shop.com`,
  `10:00:04`) unless they are the reader's own. Never put a secret, a real
  customer's data or an account number in one.

**When the feedback is short**

- "Looks bad" or "generic": change the finish (line, type, spacing, real logos),
  not the story.
- "Confusing": the order or the ownership isn't visible. Add numbers and areas,
  or one line per box, before adding more boxes.
- "Too much": cut words first, then move parts one click deeper.
- "Make it look better" about something they approved: polish that one. Moving
  things around or adding numbered badges was rejected as "worse design".

## What to look for

Read the PNG as someone who has never seen the system.

1. Cover the title. Is it still clear what the subject is?
2. Follow each arrow with a finger. Does it start and end on something, and is
   there one obvious way through?
3. Is any box empty in the middle, or much fuller than its neighbours?
4. Are the gaps between things equal? Are things that belong together closer?
5. Is there a big empty corner? Tighten the picture instead of filling it.
6. Read every word aloud. Would you say it like that?
7. Is each fact on your list, and is each important fact in the picture?

## Hand it over

| Wanted | Do |
|---|---|
| Pictures for a deck, a chat, a document, a phone | `scripts/export.mjs <folder>`: sharp PNGs without the page's buttons. On a phone the page itself scrolls sideways |
| A page to open or attach | the same command writes `page.html`, one file with everything in it |
| A public link | Only when the person asks for one. Use their usual host, add the `preview.png` that `export.mjs` writes as the link picture, and check the page contains nothing private |
| A design tool (Paper, Figma) | Place the exported PNG. Pasted SVG loses fonts and styles. Use a new file name for each version, because these tools cache pictures by path |

Finish by telling the person what the picture shows, where the files are, what
you checked, and every fact you inferred or could not confirm. If the mark in the
corner isn't theirs yet, say that too.

## Files

- `kit/`: what `new.mjs` copies. Edit `posters.js`; add drawings in `art.js`
- `references/drawing.md`: how to draw
- `scripts/`: `new`, `add`, `check`, `clicks`, `shot`, `export`. They need Node 22 and any Chrome, and install nothing. Set `CHROME_PATH` if Chrome isn't found
- `kit/brand.js`: the mark in the corner. It is Trident's; change it for another product
- `LICENSES.md`: fonts, icons and logos
