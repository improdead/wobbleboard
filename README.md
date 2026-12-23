# Wobbleboard

Whiteboard drawings that explain how something works. A skill for Claude Code
and Cursor.

![A password reset, drawn on a wobbleboard](examples/pictures/password-reset.png)

It answers "what happens, step by step?" and "what happens when it goes wrong?".
The result is a web page: click a part, and it opens its own full picture.

![One click deeper: what happens when you ask for a link](examples/pictures/password-reset-inside.png)

Everything in these pictures is made up.

## Install

```bash
git clone https://github.com/improdead/wobbleboard.git ~/.claude/skills/wobbleboard
```

Claude Code picks it up from there. Cursor's docs say it reads the same folder.

## Use

Type `/wobbleboard`, or just ask:

> Draw how our password reset works. It's for a customer.

## Draw by hand

The scripts need Node 22 and Chrome, and install nothing.

```bash
cd ~/.claude/skills/wobbleboard
node scripts/new.mjs ~/my-picture        # then edit posters.js
node scripts/check.mjs ~/my-picture      # overlaps, cut-off words, hidden arrows
node scripts/clicks.mjs ~/my-picture     # every part, Back, the keyboard, a phone
node scripts/export.mjs ~/my-picture     # PNGs, and the page as one file
```

To click through the example, open `examples/password-reset/index.html`.

## What's inside

- [SKILL.md](SKILL.md): the process, and the rules with the reason for each
- [references/drawing.md](references/drawing.md): the grid, the helpers and the layouts
- [kit/](kit): the drawing code, with [every ready-made drawing](examples/pictures/parts.png)
- [examples/](examples) and [scripts/](scripts)

The mark in the corner is Trident's. Put your own in `kit/brand.js`.

Fonts, icons and logos belong to their makers. See [LICENSES.md](LICENSES.md).

For a map of what a system is made of, there is
[Stackyard](https://github.com/improdead/stackyard).
