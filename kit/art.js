/* Your drawings for this picture. It starts almost empty on purpose: what a thing looks like depends on what this
   picture is about. references/things.md says how to find and draw them.

   name: [width, height, (a) => { strokes, from the back to the front }]

   a.pen("M4,12 V52 C4,64 60,64 60,52 V12", { c, fill, hatch })   any SVG path, drawn by hand
   a.line([[x, y], ...])  a.curve([[x, y], ...], { closed: true })  a.oval(x, y, rx, ry)  a.rect(x, y, w, h)
   a.words(x, y, width)  a.dot(x, y, r, colour)  a.text(x, y, "words", { size, a: "middle" })

   Look at all of them: node <skill>/scripts/try.mjs <this folder> */
const ART = {
  // Only here to show how it is done. Replace it with the things in your story.
  cup: [84, 78, (a) => {
    a.curve([[30, 20], [26, 13], [32, 8], [28, 1]], { c: "faint", once: true });                     // steam: a sign that it is in use
    a.curve([[46, 20], [42, 13], [48, 8], [44, 1]], { c: "faint", once: true });
    a.pen("M62,34 C82,30 82,56 58,56", { sw: 1.9 });                                                  // the handle, behind the cup
    a.pen("M10,26 H64 C64,50 58,66 50,68 H24 C16,66 10,50 10,26 Z", { fill: "panel" });               // the big shape
    a.pen("M13,34 H61 C60,42 58,49 55,55 L19,55 C16,49 14,42 13,34 Z", { c: "none", fill: "mainBox" });
    a.pen("M4,75 H70", { sw: 2.2 });                                                                  // something to stand on
  }],
};
