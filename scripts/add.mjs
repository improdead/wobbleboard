// Puts a logo or an icon you looked up into this picture. It says how to use it.
//   node add.mjs <folder> logos:stripe [--as stripe]            a name from find.mjs
//   node add.mjs <folder> ./acme.svg --as acme [--name "Acme"]   the brand's own SVG file (a logo, kept exactly as it is)
//   --icon or --logo when the guess is wrong, --color "#hex" for a one-colour logo
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { basename, join, resolve } from "node:path";
import { launch } from "./browser.mjs";
const args = process.argv.slice(2); const opt = {}; const rest = [];
for (let i = 0; i < args.length; i += 1) if (["--icon", "--logo"].includes(args[i])) opt.kind = args[i].slice(2); else if (args[i].startsWith("--")) opt[args[i].slice(2)] = args[(i += 1)]; else rest.push(args[i]);
const [folder, what] = rest; const stop = (s) => { console.log(s); process.exit(1); };
if (!folder || !what) stop('node add.mjs <folder> <set:name | file.svg> [--as key] [--name "Shown name"] [--color "#hex"] [--icon | --logo]');
const file = ["found.js", "found.mjs"].map((f) => join(resolve(folder), f)).find(existsSync); if (!file) stop(`No found.js in ${resolve(folder)}. Start a folder with new.mjs.`);
const m = readFileSync(file, "utf8").match(/^([\s\S]*?const FOUND = )(\{[\s\S]*\})(;?\s*)$/); if (!m) stop(`${file} is not in the kit's format`);
const all = JSON.parse(m[2]); const get = async (u) => { const r = await fetch(u); return r.ok ? r.json() : null; };
let body, from, licence, key = opt.as, name = opt.name, kind = opt.kind;
if (what.endsWith(".svg")) {
  key ||= basename(what, ".svg").toLowerCase(); kind ||= "logo"; from = basename(what); licence = "the owner's file";
  body = readFileSync(resolve(what), "utf8").replace(/<!--[\s\S]*?-->/g, "").replace(/<\?xml[\s\S]*?\?>/g, "").replace(/<title>[\s\S]*?<\/title>|<script[\s\S]*?<\/script>/g, "").replace(/\son\w+="[^"]*"/g, "").replace(/^[\s\S]*?<svg[^>]*>/, "").replace(/<\/svg>\s*$/, "").replace(/\n\s*/g, " ").trim();
  if (/\bclass="/.test(body)) console.log("Note: this file uses classes. If its colours are lost, write them as fill attributes.");
} else {
  const [set, icon] = what.split(":"); if (!icon) stop(`Give the set and the name, like tabler:${set}. They are under the pictures on the sheet that find.mjs makes.`);
  const j = await get(`https://api.iconify.design/${set}.json?icons=${icon}`); const hit = j && (j.icons?.[icon] || j.icons?.[j.aliases?.[icon]?.parent]); if (!hit) stop(`There is no "${what}". Look with: node find.mjs <folder> ${icon}`);
  const info = (await get(`https://api.iconify.design/collections?prefix=${set}`))?.[set]; licence = info?.license?.spdx || info?.license?.title || "unknown"; from = what; key ||= icon.replace(/-(icon|original|plain|color)$/, ""); body = hit.body; kind ||= /^(logos|devicon|simple-icons|skill-icons|cib)$/.test(set) ? "logo" : "icon";
  if (kind === "logo" && /currentColor/.test(body)) {
    let hex = opt.color; if (!hex) { const list = await get("https://cdn.jsdelivr.net/npm/simple-icons@15/data/simple-icons.json"); const s = (Array.isArray(list) ? list : list?.icons || []).find((x) => (x.slug || x.title.toLowerCase().replace(/[^a-z0-9]/g, "")) === icon); hex = s ? `#${s.hex}` : "#16181D"; name ||= s?.title; if (!s) console.log('Note: the brand\'s colour is unknown, so it is black. Pass --color "#hex" for the right one.'); }
    body = body.replace(/currentColor/g, hex);
  }
}
// Ids are made its own, so two logos with gradients do not mix.
body = body.replace(/\bid="([^"]+)"/g, `id="${key}-$1"`).replace(/url\(#([^)]+)\)/g, `url(#${key}-$1)`).replace(/href="#([^"]+)"/g, `href="#${key}-$1"`);
// Crop to the drawn shape: most files have air around it, and air makes pictures look unequal.
const b = await launch(); let q; try { const p = await b.page({ width: 900, height: 900 }); q = await p.eval((s) => { document.body.innerHTML = `<svg viewBox="0 0 512 512" width="512" height="512"><g>${s}</g></svg>`; const r = document.querySelector("g").getBBox(); return [r.x, r.y, r.width, r.height]; }, body); } finally { await b.close(); }
if (!q[2] && !q[3]) stop("That SVG draws nothing."); const air = kind === "icon" ? 0.5 : 0; const box = [q[0] - air, q[1] - air, q[2] + air * 2, q[3] + air * 2].map((v) => Math.round(v * 100) / 100);
all[key] = { kind, name: name || key, box, from, licence, body }; writeFileSync(file, m[1] + JSON.stringify(all) + m[3]);
console.log(`"${key}" is in ${file} (${kind}, ${licence}). Use it with ${file.endsWith(".mjs") ? `found(FOUND${/^[a-z_$][\w$]*$/i.test(key) ? `.${key}` : `["${key}"]`}, 28)` : `pic: "${key}"`}${/^CC-BY/.test(licence) ? ". Its licence asks you to credit the set" : ""}`);
