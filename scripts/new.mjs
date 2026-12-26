// Starts a clickable page of whiteboard pictures. The kit is copied in, so the folder keeps working on its own.
//   node new.mjs <folder>   then edit look.js, art.js and posters.js
import { cpSync, existsSync, mkdirSync, readdirSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
const here = dirname(fileURLToPath(import.meta.url)); const folder = process.argv[2];
if (!folder) { console.log("node new.mjs <folder>"); process.exit(1); }
const to = resolve(folder);
if (existsSync(to) && readdirSync(to).length) { console.log(`${to} is not empty, so nothing was copied.`); process.exit(1); }
mkdirSync(to, { recursive: true }); cpSync(join(here, "../kit"), to, { recursive: true });
console.log(`${to}\nNext: art.js (what each thing looks like, see it with try.mjs), look.js, posters.js. Then check.mjs.`);
