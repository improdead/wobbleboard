# Wobbleboard

Teaches your agent to explain things with a pen. A skill for Claude Code and
Cursor.

```bash
npx skills add improdead/wobbleboard -g -y
```

![A heat pump carries heat in from the cold, drawn as a loop through a house](examples/pictures/heat-pump.png)

There are no icons in it and no templates. The agent learns how to find a picture
for each thing in your story, looks around for ideas, draws its own, and chooses
a layout that shows the point. What stays the same is the hand: thin wobbly ink,
handwriting, a little colour, lots of paper.

![A refund is slow because it waits at three desks](examples/pictures/refund.png)

![Whoever needs help fastest goes in first: six people in an emergency room](examples/pictures/emergency-room.png)

An agent that had only this skill and one paragraph of facts made that one.

The result is a web page. Click a part, and it can open its own full picture.

![A password reset, with the questions that are asked about the link](examples/pictures/password-reset.png)

One idea has many pictures. This is what it practises:

![Waiting, checking and telling, each drawn four ways](examples/pictures/lesson.png)

## Install

**One command**, for Claude Code and Cursor. It asks nothing:

```bash
npx skills add improdead/wobbleboard -g -y
```

**Or inside Claude Code**, with nothing else needed:

```
/plugin install wobbleboard --marketplace improdead/wobbleboard
```

**Or ask your agent**: "Install the skill from github.com/improdead/wobbleboard".

Then start a new session. Drawing needs Node 22 or newer and Chrome; there is
nothing else to set up and no key to add.

To update, run `npx skills update wobbleboard -g`. To remove it, run
`npx skills remove wobbleboard -g`.

## Use

Type `/wobbleboard` (`/wobbleboard:wobbleboard` if you used the plugin), or just ask:

> Draw why a refund takes a week. It's for our help page.

## Draw by hand

```bash
cd ~/.claude/skills/wobbleboard
node scripts/new.mjs ~/my-picture                  # then edit look.js, art.js and posters.js
node scripts/find.mjs ~/my-picture sieve ledger    # how do others draw it?
node scripts/try.mjs ~/my-picture                  # your drawings, large, small and as shadows
node scripts/check.mjs ~/my-picture                # overlaps, cut-off words, hidden arrows
node scripts/clicks.mjs ~/my-picture               # every part, Back, the keyboard, a phone
node scripts/export.mjs ~/my-picture               # PNGs, and the page as one file
```

To click through an example, open `examples/password-reset/index.html`.

## What's inside

- [SKILL.md](SKILL.md): the process, and the rules with the reason for each
- [references/things.md](references/things.md): from an idea to a drawing
- [references/composition.md](references/composition.md): the shapes a story can have
- [references/look.md](references/look.md) and [references/drawing.md](references/drawing.md): colours and the pen
- [kit/](kit), [scripts/](scripts) and [examples/](examples)

Everything in the examples is made up or common knowledge. Fonts and logos belong
to their makers, see [LICENSES.md](LICENSES.md).

For a map of what a system is made of, there is
[Stackyard](https://github.com/improdead/stackyard).
