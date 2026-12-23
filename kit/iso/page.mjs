// Writes a figure as a page (figure.html) and as a picture file that carries its own font (figure.svg).
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
const here = dirname(fileURLToPath(import.meta.url));
export function save(folder, svg, { title = "Figure", file = "figure" } = {}) {
  const css = `@font-face{font-family:"JetBrains Mono";font-weight:100 800;src:url(data:font/woff2;base64,${readFileSync(join(here, "jetbrains-mono.woff2")).toString("base64")}) format("woff2")}`;
  writeFileSync(join(folder, `${file}.svg`), svg.replace(/(<svg[^>]*>)/, `$1<style>${css}</style>`));
  writeFileSync(join(folder, `${file}.html`), `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${title.replace(/</g, "&lt;")}</title>
<style>${css}:root{color-scheme:only light}html,body{margin:0;background:#F8F8FA}main{display:grid;min-height:100dvh;place-items:center;overflow-x:auto}.iso{display:block;width:100%;height:auto;min-width:880px;max-width:calc(100dvh * var(--r));margin:auto}</style></head>
<body><main>${svg}</main>
<script>const s=document.querySelector(".iso"),b=s.viewBox.baseVal;s.style.setProperty("--r",b.width/b.height);if(matchMedia("(prefers-reduced-motion: reduce)").matches)s.pauseAnimations()</script></body></html>
`);
}
