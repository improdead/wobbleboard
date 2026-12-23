// Starts a picture. The kit is copied in, so the folder keeps working on its own.
//   node new.mjs sketch <folder>   a clickable page of whiteboard pictures (edit posters.js)
//   node new.mjs iso <folder>      an isometric figure (edit build.mjs, then run it)
import { cpSync, existsSync, mkdirSync, readdirSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
const kit = join(dirname(fileURLToPath(import.meta.url)), "../kit"); const [, , kind, folder] = process.argv;
if (!["sketch", "iso"].includes(kind) || !folder) { console.log("node new.mjs sketch|iso <folder>"); process.exit(1); }
const to = resolve(folder);
if (existsSync(to) && readdirSync(to).length) { console.log(`${to} is not empty, so nothing was copied.`); process.exit(1); }
mkdirSync(to, { recursive: true }); cpSync(join(kit, kind), to, { recursive: true });
console.log(`${to}\nNext: edit ${kind === "sketch" ? "posters.js" : "build.mjs"}, then node ${join(dirname(fileURLToPath(import.meta.url)), "check.mjs")} ${to}`);
