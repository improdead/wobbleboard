// Uses a sketch page the way a person does: every part that looks clickable, Escape, Back, the keyboard, a phone, zoom.
//   node clicks.mjs <folder>
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { launch } from "./browser.mjs";
const url = pathToFileURL(join(resolve(process.argv[2] || "."), "index.html")).href; const bad = new Set(); let n = 0;
const b = await launch();
try {
  const open = async (hash = "", size = {}) => { const p = await b.page({ width: 1440, height: 900, ...size }); await p.goto(url + hash); return p; };
  const id = (p) => p.eval(() => document.querySelector(".poster").dataset.id);
  const go = async (p, hash) => { await p.eval((h) => { location.hash = h; }, hash); await p.wait(320); };
  // The middle of the nth part, scrolled into view.
  const at = (p, css, i = 0) => p.eval((q, k) => { const e = document.querySelectorAll(q)[k]; if (!e) return null; e.scrollIntoView({ block: "center", inline: "center" }); const r = (e.querySelector(".b, .bar") || e).getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; }, css, i);
  const press = async (p, css, i) => { const q = await at(p, css, i); if (!q) return false; await p.click(...q); await p.wait(320); return true; };
  const p0 = await open(); const { ids, forks } = await p0.eval(() => ({ ids: ORDER.map((x) => ({ id: x, only: POSTERS[x].only || "", up: POSTERS[x].up || ORDER[0] })), forks: LIST.map((v) => v.id) })); const first = ids[0].id;
  const seen = new Set([first]); const places = ids.flatMap((x) => (forks.length ? forks : [""]).filter((v) => !x.only || x.only === v).map((v) => ({ ...x, v }))); const hash = (x) => `#/${x.id}${x.v ? `/${x.v}` : ""}`;
  await Promise.all(Array.from({ length: 5 }, async () => { let x; while ((x = places.shift())) {
    const p = await open(hash(x)); const parts = await p.eval(() => [...document.querySelectorAll("a.hot")].map((a) => [a.dataset.go, a.getAttribute("aria-label")]));
    for (let i = 0; i < parts.length; i += 1) {
      const [to, name] = parts[i]; if (to === x.id) { const same = await p.eval((k) => document.querySelectorAll("a.hot")[k].getAttribute("href") === location.hash, i); if (same) bad.add(`${x.id}: "${name}" opens itself`); }
      await press(p, "a.hot", i); n += 1; const now = await id(p); seen.add(now); if (now !== to) bad.add(`${x.id}: "${name}" opened ${now}, not ${to}`);
      if (await p.eval(() => document.querySelectorAll(".poster").length) !== 1) bad.add(`${x.id}: two pictures at once after "${name}"`); await go(p, hash(x));
    }
    for (const [h, tall] of await p.eval(() => [...document.querySelectorAll("nav a, a.back")].map((a) => [a.getAttribute("href"), a.getBoundingClientRect().height]))) { if (!ids.some((q) => q.id === h.slice(2).split("/")[0])) bad.add(`${x.id}: ${h} leads nowhere`); if (tall < 44) bad.add(`${x.id}: ${h} is only ${Math.round(tall)}px tall, 44 is a finger`); }
    if (x.id !== first) { await p.key("Escape"); await p.wait(320); if (await id(p) !== x.up) bad.add(`${x.id}: Escape opened ${await id(p)}, not ${x.up}`); }
    p.errors.forEach((e) => bad.add(e)); await p.close();
  } }));
  ids.forEach((x) => { if (!seen.has(x.id)) bad.add(`nothing opens ${x.id}`); });
  if (await p0.eval(() => Boolean(document.querySelector("a.hot")))) {
    const to = await p0.eval(() => { const a = document.querySelector("a.hot"); a.focus(); return a.dataset.go; }); await p0.key("Enter"); await p0.wait(320); if (await id(p0) !== to) bad.add("Enter on a part does nothing");
    await p0.eval(() => history.back()); await p0.wait(320); if (await id(p0) !== first) bad.add("the Back button does not go back");
    const t = await open("", { width: 390, height: 844 }); await press(t, "a.hot", 0); if (await id(t) !== to) bad.add("a tap on a phone does nothing");
  }
  await go(p0, "#/no-such-picture"); if (await id(p0) !== first) bad.add("an unknown address does not open the overview");
  const wide = () => p0.eval(() => Math.round(document.querySelector(".pic").getBoundingClientRect().width)); const w = await wide(); await press(p0, "[data-zoom='1']"); if (await wide() <= w) bad.add("zoom in does nothing"); await press(p0, "[data-zoom='-1']"); if (await wide() !== w) bad.add("zoom out does not go back");
  if (forks.length > 1) for (const v of forks) { await press(p0, `.switch a[href="${v === forks[0] ? `#/${first}` : `#/${first}/${v}`}"]`); if (await p0.eval(() => V.id) !== v) bad.add(`the switch does not change to ${v}`); }
  p0.errors.forEach((e) => bad.add(e));
} finally { await b.close(); }
console.log(`${n} parts clicked`); console.log(bad.size ? [...bad].join("\n") : "All clicks work."); process.exitCode = bad.size ? 1 : 0;
