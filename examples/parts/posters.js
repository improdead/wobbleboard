/* Every ready-made sketch, icon and logo of the kit on one sheet, with the name to call it by. */
const POSTERS = {};
POSTERS.overview = {
  title: "Ready-made drawings", sub: "The sketches, icons and logos of the kit, each with its name.", height: 1240,
  draw(d) {
    const cap = (x, y, s) => d.text(x, y, s, { mono: true, size: 13, a: "middle", fill: T("sub") });
    d.text(64, 34, 'Sketches: art: "name"', { size: 18, w: 600 });
    Object.keys(ART).forEach((n, i) => { const x = 64 + (i % 11) * 136 + 56; const y = 100 + Math.floor(i / 11) * 156; const [w, h] = ART[n]; d.art(n, x, y, Math.min(0.92, 112 / w, 80 / h)); cap(x, y + 64, n); d.text(x, y + 80, `${w} x ${h}`, { mono: true, size: 11, a: "middle", fill: T("faint") }); });
    const y0 = 112 + Math.ceil(Object.keys(ART).length / 11) * 156;
    d.text(64, y0 - 50, 'Icons: ic: "name"', { size: 18, w: 600 });
    Object.keys(ICONS).forEach((n, i) => { const x = 64 + (i % 12) * 124 + 50; const y = y0 - 24 + Math.floor(i / 12) * 60; d.icon(n, x - 12, y, 24); d.text(x, y + 41, n, { mono: true, size: 11, a: "middle", fill: T("sub") }); });
    const y1 = y0 + 26 + Math.ceil(Object.keys(ICONS).length / 12) * 60;
    d.text(64, y1 - 26, 'Logos: logo: "name"', { size: 18, w: 600 });
    Object.keys(LOGOS).forEach((n, i) => { const x = 64 + i * 73 + 36; d.logo(n, x, y1 + 18, 46, 32); d.text(x, y1 + 60, n, { mono: true, size: 10.5, a: "middle", fill: T("sub") }); });
  },
};
const ORDER = ["overview"];
