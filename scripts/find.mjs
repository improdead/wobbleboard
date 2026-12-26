// Looks around for pictures: what does the world draw for this word? Puts what it finds side by side on one sheet.
//   node find.mjs <folder> kettle "coffee pot" steam      from about 200 open icon sets
//   node find.mjs <folder> --logo postgresql nginx        real brand logos
// Look at the sheet for ideas (which outline, which detail do they all share?), then draw your own.
// Take one as it is only for something small, or for a logo: node add.mjs <folder> <name>
// The words go to api.iconify.design. Search for things ("ledger"), never for a customer or a private project.
import { mkdirSync } from "node:fs";
import { join, resolve } from "node:path";
import { launch } from "./browser.mjs";
const args = process.argv.slice(2); const logos = args.includes("--logo"); const [folder, ...words] = args.filter((a) => a !== "--logo");
if (!folder || !words.length) { console.log('node find.mjs <folder> [--logo] <word> ["two words"]'); process.exit(1); }
const FREE = { MIT: "", "Apache-2.0": "", ISC: "", "CC0-1.0": "", Unlicense: "", "BSD-3-Clause": "", "OFL-1.1": "", "CC-BY-4.0": "credit the set", "CC-BY-3.0": "credit the set" };
const BRANDS = "logos,devicon,simple-icons,skill-icons,cib,material-icon-theme";
const get = async (u) => { const r = await fetch(`https://api.iconify.design/${u}`); if (!r.ok) throw new Error(`the icon search answered ${r.status}`); return r.json(); };
// The same picture in five weights is one idea.
const idea = (n) => n.replace(/-(outline|outlined|rounded|round|filled|fill|bold|duotone|light|thin|line|solid|sharp|twotone|two-tone|linear|broken|alt|\d+)\b/g, "");
const out = join(resolve(folder), "found"); mkdirSync(out, { recursive: true }); const b = await launch();
try {
  await Promise.all(words.map(async (word) => {
    const r = await get(`search?query=${encodeURIComponent(word)}&limit=200${logos ? `&prefixes=${BRANDS}` : ""}`); const per = {}, seen = new Set(), pick = [];
    for (const id of r.icons) {
      const [set, name] = id.split(":"); const lic = r.collections[set]?.license?.spdx; const key = `${set}:${idea(name)}`; if (!(lic in FREE) || seen.has(key) || (per[set] || 0) >= (logos ? 4 : 2) || (!logos && (BRANDS.includes(set) || /emoji|flag/.test(set)))) continue;
      seen.add(key); per[set] = (per[set] || 0) + 1; pick.push({ id, set, name, lic }); if (pick.length === 40) break;
    }
    if (!pick.length) { console.log(`${word}: nothing. Try one plain word, what it does, what it is made of, or the older word for it.`); return; }
    const bodies = {}; await Promise.all([...new Set(pick.map((p) => p.set))].map(async (set) => { const j = await get(`${set}.json?icons=${pick.filter((p) => p.set === set).map((p) => p.name).join(",")}`); for (const [n, i] of Object.entries({ ...j.icons, ...Object.fromEntries(Object.entries(j.aliases || {}).map(([a, v]) => [a, j.icons[v.parent]])) })) if (i) bodies[`${set}:${n}`] = `<svg viewBox="${i.left || j.left || 0} ${i.top || j.top || 0} ${i.width || j.width || 16} ${i.height || j.height || 16}">${i.body}</svg>`; }));
    const p = await b.page({ width: 1200, height: 800, scale: 1.5 });
    const h = await p.eval((title, list) => {
      document.body.innerHTML = `<style>body{margin:0;padding:24px;background:#fff;color:#1F2328;font:12px/1.3 ui-monospace,Menlo,monospace}h1{font:600 18px system-ui;margin:0 0 18px}main{display:grid;grid-template-columns:repeat(8,1fr);gap:22px 10px}div{text-align:center;overflow-wrap:anywhere}svg{width:64px;height:64px;display:block;margin:0 auto 8px}</style><h1></h1><main></main>`;
      document.querySelector("h1").textContent = title; for (const [id, svg] of list) { const d = document.createElement("div"); d.innerHTML = svg; d.append(id); document.querySelector("main").append(d); } return Math.ceil(document.querySelector("main").getBoundingClientRect().bottom) + 24;
    }, word, pick.filter((x) => bodies[x.id]).map((x) => [x.id, bodies[x.id]]));
    const file = join(out, `${logos ? "logo-" : ""}${word.toLowerCase().replace(/[^a-z0-9]+/g, "-")}.png`); await p.shot(file, { x: 0, y: 0, width: 1200, height: h }); await p.close();
    const credit = [...new Set(pick.filter((x) => FREE[x.lic]).map((x) => x.set))]; console.log(`${word}: ${pick.length} of ${r.total}, look at ${file}${credit.length ? `\n  to use one of these as it is, credit the set: ${credit.join(", ")}` : ""}${logos ? `\n  ${pick.map((x) => x.id).join("  ")}` : ""}`);
  }));
} finally { await b.close(); }
