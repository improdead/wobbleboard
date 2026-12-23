// Adds an icon or a real logo to a picture's folder.
//   node add.mjs icon truck <folder>                      a Lucide icon (names: lucide.dev/icons)
//   node add.mjs logo stripe <folder> [--color "#635BFF"]  a logo from simpleicons.org, in the brand's colour
//   node add.mjs logo ./acme.svg <folder> [--as acme] [--name "Acme"]   the brand's own SVG file
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { basename, join, resolve } from "node:path";
import { launch } from "./browser.mjs";
const args = process.argv.slice(2); const opt = {}; const rest = [];
for (let i = 0; i < args.length; i += 1) if (args[i].startsWith("--")) opt[args[i].slice(2)] = args[(i += 1)]; else rest.push(args[i]);
const [kind, what, folder = "."] = rest; const stop = (s) => { console.log(s); process.exit(1); };
if (!["icon", "logo"].includes(kind) || !what) stop('node add.mjs icon|logo <name|file.svg> <folder> [--as key] [--name "Shown name"] [--color "#hex"]');
const file = ["js", "mjs"].map((e) => join(resolve(folder), `${kind}s.${e}`)).find(existsSync); if (!file) stop(`No ${kind}s.js or ${kind}s.mjs in ${resolve(folder)}`);
const get = async (u) => { const r = await fetch(u); return r.ok ? r.text() : null; };
const inside = (s) => s.replace(/<!--[\s\S]*?-->/g, "").replace(/<\?xml[\s\S]*?\?>/g, "").replace(/<title>[\s\S]*?<\/title>|<script[\s\S]*?<\/script>/g, "").replace(/^[\s\S]*?<svg[^>]*>/, "").replace(/<\/svg>\s*$/, "").replace(/\n\s*/g, " ").trim();
const source = readFileSync(file, "utf8"); const m = source.match(/^([\s\S]*?const \w+ = )(\{[\s\S]*\})(;?\s*)$/); if (!m) stop(`${file} is not in the kit's format`);
const all = JSON.parse(m[2]); let key = opt.as || basename(what, ".svg").toLowerCase();
if (kind === "icon") {
  const svg = await get(`https://cdn.jsdelivr.net/npm/lucide-static@latest/icons/${encodeURIComponent(what)}.svg`); if (!svg) stop(`Lucide has no "${what}". Look at lucide.dev/icons.`); all[key] = inside(svg);
} else {
  let body, name = opt.name;
  if (what.endsWith(".svg")) {
    // Ids are made its own, so two logos with gradients do not mix.
    body = inside(readFileSync(resolve(what), "utf8")).replace(/\bid="([^"]+)"/g, `id="${key}-$1"`).replace(/url\(#([^)]+)\)/g, `url(#${key}-$1)`).replace(/href="#([^"]+)"/g, `href="#${key}-$1"`); if (/\bclass="/.test(body)) console.log("Note: this file uses classes. If its colours are lost, write them as fill attributes.");
  } else {
    // Some brands were taken out of later releases, so older ones are asked too. The colour comes from the same release.
    let svg, from; for (const v of [["15", "data"], ["13", "_data"], ["9", "_data"]]) { svg = await get(`https://cdn.jsdelivr.net/npm/simple-icons@${v[0]}/icons/${encodeURIComponent(what)}.svg`); if (svg) { from = v; break; } }
    if (!svg) stop(`simpleicons.org has no "${what}". Save the brand's own SVG from its press page, then: node add.mjs logo ./${what}.svg ${folder}`);
    name ||= (svg.match(/<title>([^<]*)/) || [])[1]; let hex = opt.color;
    if (!hex) { const list = JSON.parse(await get(`https://cdn.jsdelivr.net/npm/simple-icons@${from[0]}/${from[1]}/simple-icons.json`) || "[]"); const hit = (Array.isArray(list) ? list : list.icons).find((x) => x.slug === what || x.title === name); hex = hit ? `#${hit.hex}` : "#16181D"; if (!hit) console.log(`Note: the brand's colour is unknown, so "${what}" is black. Pass --color "#hex" for the right one.`); }
    body = inside(svg).replace(/<path /g, `<path fill="${hex}" `);
  }
  // Crop to the drawn shape: most files have air around it, and air makes logos look unequal.
  const b = await launch(); let q; try { const p = await b.page({ width: 900, height: 900 }); q = await p.eval((s) => { document.body.innerHTML = `<svg viewBox="0 0 512 512" width="512" height="512"><g>${s}</g></svg>`; const r = document.querySelector("g").getBBox(); return [r.x, r.y, r.width, r.height].map((v) => Math.round(v * 100) / 100); }, body); } finally { await b.close(); }
  if (!q[2] || !q[3]) stop("That SVG draws nothing."); all[key] = [...q, name || key, body];
}
writeFileSync(file, m[1] + JSON.stringify(all) + m[3]); console.log(`"${key}" is in ${file}`);
