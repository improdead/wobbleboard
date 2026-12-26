# The look of one picture, or one set

Everything is in `look.js`. Choose it for the subject, once, and keep it for all
pictures of the set. If the person has a brand, start from its colours.

```js
const LOOK = {
  name: "Fernway", mark: "fern",
  paper: "#FBFCFE",
  main: "#D2502A",
  green: "#2A9D5C", red: "#D64545", amber: "#C98612",
  colors: { wood: "#9A6B42", cold: "#3B82B4" },
};
```

- **`paper`**: always near white, so words are easy to read and the picture sits
  well in a page or a slide. It can lean: a little blue for something cold, cream
  for a shop or an office, grey for a machine room. A step or two is enough.
- **`main`**: the subject's colour, for the one thing the picture is about. It
  should not be the colour of a meaning you also use: with a red main colour,
  "stopped" is hard to see, so use a deeper or more orange red, or show the stop
  with a cross and a face as well.
- **`green`, `red`, `amber`**: passes, stopped, warning or fake. Shift them
  towards the rest so they belong together, but keep them what they are.
- **`colors`**: what things are made of. Two or three at most. Wood, brick,
  water, copper, cloth, grass. They make a place out of a diagram.

Each name works everywhere a colour goes: `c: "wood"`. It also gives `woodBox`, a
pale fill, and `woodText`, dark enough for words. Any CSS colour works too, but a
name keeps a set together.

`ink`, `sub` and `faint` (words, quiet words, quiet lines), `edge`, `panel`,
`area` and `zone` belong to the pen.

## How much colour

Think of ink on paper with three pencils beside it. Most lines are ink. Take the
main colour for the hero, a material where it makes the thing recognisable, and a
meaning where something passes or fails. If you squint, you should see one or two
spots of colour, not confetti.

Filled areas stay pale (`mainBox`), strong colour is for lines and small spots.
Hatching (`hatch: "main"`) makes a pale area look drawn; use it on the part that
matters, not on everything.

## The mark

`mark` is the drawing or logo in the top right corner: the person's own logo
(`add.mjs <folder> their-logo.svg --as acme`), or a small drawing of yours for a
made-up product. Leave it `""` when there is none. `name` is read out to people
who can't see it.
