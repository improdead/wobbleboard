# Wobbleboard

Whiteboard drawings that explain how something works. A skill for Claude Code
and Cursor.

```bash
npx skills add improdead/wobbleboard -g -y
```

![A password reset, drawn on a wobbleboard](examples/pictures/password-reset.png)

It answers "what happens, step by step?" and "what happens when it goes wrong?".
The result is a web page: click a part, and it opens its own full picture.

![One click deeper: what happens when you ask for a link](examples/pictures/password-reset-inside.png)

Everything in these pictures is made up.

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

> Draw how our password reset works. It's for a customer.

## Draw by hand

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
