# The shape of the story

Ask what the reader should *see* before reading anything: that it goes round,
that it piles up, that one of two ways is taken, that something is hidden inside.
That is the layout. A row of boxes with arrows only shows that there are steps.

## Shapes to choose from

| The point is | Shape | How it can look |
|---|---|---|
| it goes from here to there | **a journey** | a road, a river, a conveyor belt, a street with doors. It may bend and climb; long parts take long |
| something is decided | **questions** | questions under each other, "yes" out to the side, "no" on down. Or a fork in a road, a sorting machine, a doorman |
| it comes back to the start | **a loop** | a pipe through a house, a track, a wheel. The start and the end touch |
| it grows, waits or runs out | **a pile** | stacks, a filling jar, a queue out of the door, a candle at four moments |
| many become one, or one many | **a split or a join** | rivers, a funnel, a letter copied into many mailboxes |
| what matters is hidden | **a cutaway** | a house without its front wall, a box with its lid off, the ground cut open |
| two people see different things | **two sides** | a wall down the middle, the front and the back of a counter |
| something changed | **before and after** | the same scene twice, same place, same size, one thing different |
| one thing stands on another | **layers** | ground, cellar and house; a cake; a harbour with water, quay and crane |
| one part explains it all | **a close-up** | one thing drawn very large, with a few lines to its parts |
| there are cases | **a table of scenes** | the same small scene again and again, with what comes of each |

They can be combined: a journey with a pile at each stop is `refund.png`, a loop
in a cutaway is `heat-pump.png`, questions inside a journey are
`password-reset.png`. Something not in the table is welcome if it shows the point
at once.

Boxes are one tool among others. They are right when the parts really are equal
and separate, such as cases or questions. When you can draw the place itself,
draw the place.

## Three thumbnails

Before the real thing, draw three different layouts, each from another row of
the table. Rough: big shapes, no details, the labels only.

```js
POSTERS.a = { title: "…", height: 640, draw(d) { d.pen("M64,520 C400,300 900,620 1536,300", { sw: 30, c: "area" }); d.oval(420, 380, 90, 90); d.text(420, 500, "The bank", { a: "middle" }); } };
```

`node <skill>/scripts/shot.mjs <folder> try.png --hash a,b,c` takes a picture of
each. They don't have to be in `ORDER`. Ask which one still shows the point with
the labels covered. Keep that one, delete the others.

## Then place things

- **One hero.** The thing the title is about gets about a third of the picture,
  or stands where the eye arrives. The others are clearly smaller. Sizes should
  differ by half at least; nearly equal looks like a mistake.
- **Leave paper empty**, in one or two large pieces, not as equal gaps
  everywhere. Empty paper around the hero makes it the hero.
- **A clear way in.** The eye starts at the top left and follows people, arrows
  and the strongest colour. The story goes left to right, or round clockwise.
- **Things stand on something.** A ground line, a shelf, a desk, a road. Share it
  between neighbours, so they are in one place.
- **Off the grid on purpose.** Heights can follow the story, the way the desks in
  `refund.png` sit at different heights along the road. What belongs together
  lines up exactly; what doesn't is clearly apart.
- **Words close to their thing**, on the same side each time. If a label needs a
  line to its thing, it is too far away.
- **Cut one.** When it is done, take away the thing the story needs least, and
  see if anyone would miss it.

Four to nine things per picture. More than that means one of them is a group:
draw the group as one thing, and give it its own picture one click deeper.

## A set of pictures

The overview and the pictures behind it should be cousins, not copies. Keep the
paper, the colours and the way each thing is drawn. Change the shape: an overview
with questions can open into a close-up, a table of scenes, or two sides. If you
could swap the titles of two pictures, one of them hasn't found its shape yet.

Similar heights help, because all pictures of a page are shown at the scale of
the tallest.
