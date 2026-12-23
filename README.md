# Illustration

A skill for Claude Code and Cursor that draws how something works, in two
finished styles. It comes with the drawing kits, the rules behind them, and
scripts that find overlaps, cut-off words and dead clicks.

## Sketch

A clickable whiteboard page for "what happens, step by step". Every part opens
its own full picture.

![A password reset, drawn as a sketch](examples/pictures/sketch.png)

## Isometric

Solid blocks on white plates for "what is this made of, and what talks to what".

![A small company's servers, drawn as an isometric map](examples/pictures/iso-map.png)

It also draws a system as a place people walk through:

![A sign-in, drawn as a gate and rooms](examples/pictures/iso-scene.png)

Everything in these pictures is made up.

## Install

```bash
git clone https://github.com/improdead/illustration.git ~/.claude/skills/illustration
```

Claude Code picks it up from there. Cursor's docs say it reads the same folder.

## Use

Type `/illustration`, or just ask:

> Draw how our password reset works. It's for a customer.

> Make a map of what we run on, from this docker-compose file.

The skill picks the style, or you can name one.

## Use the kit by hand

The scripts need Node 22 and Chrome, and install nothing.

```bash
cd ~/.claude/skills/illustration
node scripts/new.mjs sketch ~/my-picture      # or: iso
node scripts/check.mjs ~/my-picture           # overlaps, cut-off words, loose lines
node scripts/clicks.mjs ~/my-picture          # sketch pages: every part and button
node scripts/export.mjs ~/my-picture          # PNGs, and a sketch as one web page
```

To try the clickable example, open `examples/sketch/index.html` in a browser.

## What's inside

| | |
|---|---|
| [SKILL.md](SKILL.md) | The process, and the rules with the reason for each |
| [references/](references) | How to draw each style |
| [kit/](kit) | The drawing code, with icons, logos and fonts. `kit/react` is for figures inside an app |
| [examples/](examples) | The pictures above, and sheets of every ready-made drawing: [sketch](examples/pictures/parts-sketch.png), [isometric](examples/pictures/parts-iso.png) |
| [scripts/](scripts) | Start, check, click through, export |

The mark in the corner of a sketch is Trident's. Put your own in
`kit/sketch/brand.js`.

Fonts, icons and logos belong to their makers. See [LICENSES.md](LICENSES.md).
