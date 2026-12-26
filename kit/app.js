/* Shows one picture at a time. #/name opens it, #/name/aws shows it for a variant, Escape goes one level up. */
const root = document.getElementById("app");
const still = matchMedia("(prefers-reduced-motion: reduce)");
let current = null;

// The page's own four buttons. Pictures never use these.
const BUTTON = { "arrow-left": "m12 19-7-7 7-7M19 12H5", "arrow-right": "M5 12h14M12 5l7 7-7 7", plus: "M5 12h14M12 5v14", minus: "M5 12h14" };
const iconHtml = (n, s = 18) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${BUTTON[n]}"/></svg>`;
/** A picture outside the drawing: the mark in the corner, a logo in the switch. */
const picHtml = (n, h, cls = "") => { const d = Draw(); const size = ART[n] || (FOUND[n] && FOUND[n].box.slice(2)); if (!size) return d.pic(n, 0, 0, 1); const w = (h * size[0]) / size[1]; d.pic(n, w / 2, h / 2, w, h); return `<svg class="${cls}" width="${w.toFixed(1)}" height="${h}" viewBox="0 0 ${w.toFixed(1)} ${h}" aria-hidden="true">${d.out.join("")}</svg>`; };
const LIST = variants(); V = LIST[0] || V; const FIRST = ORDER[0];
document.documentElement.style.setProperty("--ratio", Math.max(...ORDER.map((x) => POSTERS[x].height)) / 1600);
// In the switch: a picture when the variant has one, and its name unless the picture is a logo that says it.
const variantHtml = (v) => (v.pic ? picHtml(v.pic, v.size || 19) : "") + (v.pic && FOUND[v.pic] && FOUND[v.pic].kind === "logo" ? "" : `<b>${esc(v.name)}</b>`);
// One level up: the overview, or the picture a part belongs to.
const up = (id) => POSTERS[id].up || FIRST;
const short = (id) => POSTERS[id].name || (id === FIRST ? "Overview" : POSTERS[id].title);

function html(id) {
  const p = POSTERS[id]; const home = id === FIRST;
  const list = ORDER.filter((x) => !POSTERS[x].only || POSTERS[x].only === V.id); const at = list.indexOf(id); const prev = list[at - 1]; const next = list[(at + 1) % list.length];
  return `<article class="poster" data-id="${id}">
    <header><div>${home ? "" : `<a class="back" href="${href(up(id))}" aria-label="Back to ${esc(short(up(id)).toLowerCase())}">${iconHtml("arrow-left", 20)}</a>`}<h1 tabindex="-1">${esc(p.title)}</h1></div>
      ${LIST.length > 1 ? `<div class="switch" role="group" aria-label="${esc(VARIANTS.label)}"><span>${esc(VARIANTS.label)}</span>${LIST.map((v) => `<a href="${href(p.only && p.only !== v.id ? up(id) : id, v.id)}" aria-label="${esc(v.name)}" title="${esc(v.name)}"${v === V ? ' aria-current="true"' : ""}>${variantHtml(v)}</a>`).join("")}</div>` : ""}
      ${LOOK.mark ? `<div class="logo" role="img" aria-label="${esc(LOOK.name || LOOK.mark)}">${picHtml(LOOK.mark, 44)}</div>` : ""}</header>
    <div class="scroll" tabindex="-1">${svgFor(p)}</div>
    <nav aria-label="More pictures"><div>${prev && !home ? `<a href="${href(prev)}">${iconHtml("arrow-left")}${esc(short(prev))}</a>` : ""}</div>
      <div class="zoom"><button data-zoom="-1" aria-label="Zoom out" disabled>${iconHtml("minus")}</button><button data-zoom="1" aria-label="Zoom in">${iconHtml("plus")}</button></div>
      <div class="next">${next && next !== id && (home || next !== prev) ? `<a href="${href(next)}">${esc(short(next))}${iconHtml("arrow-right")}</a>` : ""}</div></nav>
  </article>`;
}

function show(id, variant, from) {
  if (id === current && variant === V && root.firstElementChild) return;
  const swap = id === current; V = variant;
  const old = root.firstElementChild; const first = current === null; const going = ORDER.indexOf(id) === 0 ? -1 : 1;
  zoom = 0; current = id; document.title = `${POSTERS[id].title}${id === FIRST ? "" : ` · ${POSTERS[FIRST].title}`}`;
  const box = from && from.getBoundingClientRect();
  root.insertAdjacentHTML("beforeend", html(id));
  const now = root.lastElementChild;
  if (old) old.remove();
  if (swap) { now.querySelector(".switch [aria-current]").focus({ preventScroll: true }); return; }
  scrollTo(0, 0);
  if (!first) now.querySelector("h1").focus({ preventScroll: true });
  if (first || still.matches) return;
  // The new picture grows out of the part that was clicked.
  const ox = box ? ((box.left + box.width / 2) / innerWidth) * 100 : 50; const oy = box ? box.top + box.height / 2 : innerHeight / 2;
  now.style.transformOrigin = `${ox}% ${oy}px`;
  now.animate([{ opacity: 0, transform: `scale(${going > 0 ? 0.94 : 1.04})` }, { opacity: 1, transform: "none" }], { duration: 260, easing: "cubic-bezier(.2,.7,.2,1)" });
}
const route = (from) => {
  const [id, name] = location.hash.replace(/^#\/?/, "").split("/"); const v = LIST.find((x) => x.id === name) || LIST[0] || V;
  const p = Object.hasOwn(POSTERS, id) ? POSTERS[id] : null; show(!p ? FIRST : p.only && p.only !== v.id ? up(id) : id, v, from);
};

// Every picture opens whole. Plus makes it bigger around the middle of what you see.
const ZOOM = [1, 1.3, 1.7, 2.2]; let zoom = 0;
function zoomBy(n) {
  const box = root.querySelector(".scroll"); const x = (box.scrollLeft + box.clientWidth / 2) / box.scrollWidth; const y = (box.scrollTop + box.clientHeight / 2) / box.scrollHeight;
  zoom = Math.max(0, Math.min(ZOOM.length - 1, zoom + n)); box.style.setProperty("--zoom", ZOOM[zoom]);
  box.scrollTo(x * box.scrollWidth - box.clientWidth / 2, y * box.scrollHeight - box.clientHeight / 2);
  root.querySelector("[data-zoom='-1']").disabled = zoom === 0; root.querySelector("[data-zoom='1']").disabled = zoom === ZOOM.length - 1;
}
root.addEventListener("click", (e) => { const b = e.target.closest("[data-zoom]"); if (b) zoomBy(Number(b.dataset.zoom)); });

let clicked = null;
root.addEventListener("click", (e) => { const a = e.target.closest("a[href^='#/']"); clicked = a && a.classList.contains("hot") ? a : null; });
addEventListener("hashchange", () => { route(clicked); clicked = null; });
addEventListener("keydown", (e) => { if (e.key === "Escape" && current !== FIRST) location.hash = href(up(current)); });
route();
