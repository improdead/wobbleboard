/**
 * The same isometric figure inside a React app, for a picture that follows live data.
 *
 * Draw everything that never changes once, outside the component, as one markup string from `iso.mjs` / `parts.mjs`,
 * and hand it to <Static>. Names, counts, wires and people are React on top, so an update repaints a few nodes.
 * Only fixed geometry may go through <Static>: words from data go through <Name>, where React escapes them.
 */
import { memo, useId, useSyncExternalStore, type KeyboardEvent, type ReactNode } from "react";
import { C, GREY, INK, iso } from "./iso.mjs";

type Point = [number, number];
const MONO = "'JetBrains Mono',ui-monospace,Menlo,monospace";

const QUERY = "(prefers-reduced-motion: reduce)";
/** Marks on a wire move with SMIL, which does not follow the reader's motion setting by itself. */
const useStill = () => useSyncExternalStore((tell) => { const m = matchMedia(QUERY); m.addEventListener("change", tell); return () => m.removeEventListener("change", tell); }, () => matchMedia(QUERY).matches, () => true);

/** The dotted sheet. `label` says in a sentence or two what the picture shows. Give it a scrolling parent: it never gets narrower than `minWidth`. */
export function Sheet({ width, height, label, minWidth = 880, children }: { width: number; height: number; label: string; minWidth?: number; children: ReactNode }) {
  const id = useId();
  return (
    <svg viewBox={`0 0 ${width} ${height}`} role="group" aria-label={label} style={{ display: "block", width: "100%", height: "auto", minWidth, userSelect: "none" }}>
      <defs><pattern id={id} width={20} height={20} patternUnits="userSpaceOnUse"><circle cx={1} cy={1} r={0.9} fill="#D3D7DE" /></pattern></defs>
      <rect width={width} height={height} fill="#F8F8FA" /><rect width={width} height={height} fill={`url(#${id})`} />
      {children}
    </svg>
  );
}

/** Fixed drawing. `dim` steps it back while something else is pointed at. */
export const Static = memo(function Static({ markup, dim = false }: { markup: string; dim?: boolean }) {
  return <g style={{ opacity: dim ? 0.38 : 1, transition: "opacity 400ms ease" }} dangerouslySetInnerHTML={{ __html: markup }} />;
});

/** A name lying on a plate, with one quiet line under it. */
export function Name({ o, x, y, title, note, fill = INK }: { o: Point; x: number; y: number; title: string; note?: string; fill?: string }) {
  const at = (dy: number) => { const [a, b] = iso(o, x, y + dy); return `matrix(${C.toFixed(4)},0.5,${(-C).toFixed(4)},0.5,${a.toFixed(1)},${b.toFixed(1)})`; };
  return (
    <>
      <text transform={at(0)} fontFamily={MONO} fontSize={12} fontWeight={600} letterSpacing="0.04em" fill={fill}>{title}</text>
      {note ? <text transform={at(15)} fontFamily={MONO} fontSize={10.5} letterSpacing="0.03em" fill={GREY}>{note}</text> : null}
    </>
  );
}

/** A wire through points on the sheet, with marks travelling along it. `hidden` fades it out and stops them. */
export function Wire({ points, color = INK, arrow = true, dashed = false, dots = 0, seconds = 6, square = false, hidden = false }: { points: readonly Point[]; color?: string; arrow?: boolean; dashed?: boolean; dots?: number; seconds?: number; square?: boolean; hidden?: boolean }) {
  const still = useStill(); const d = points.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`).join("");
  const [a, b] = points.slice(-2) as [Point, Point]; const angle = (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI;
  return (
    <g style={{ opacity: hidden ? 0 : 1, transition: "opacity 400ms ease" }}>
      <path d={d} fill="none" stroke={color} strokeWidth={1.2} strokeLinejoin="round" strokeDasharray={dashed ? "4 4" : undefined} />
      {arrow ? <path d="M0 0L-7 -3.4L-7 3.4Z" transform={`translate(${b[0]},${b[1]}) rotate(${angle})`} fill={color} /> : null}
      {Array.from({ length: hidden || still ? 0 : dots }, (_, i) => (
        <g key={i}>
          {square ? <rect x={-3.4} y={-3.4} width={6.8} height={6.8} fill={color} /> : <circle r={2.8} fill={color} />}
          <animateMotion path={d} dur={`${seconds}s`} begin={`${((-i * seconds) / dots).toFixed(2)}s`} repeatCount="indefinite" />
        </g>
      ))}
    </g>
  );
}

/** Something on the floor that a person can open: it walks to a new place instead of jumping, and works from the keyboard. */
export const Thing = memo(function Thing({ at, label, onOpen, children }: { at: Point; label: string; onOpen: () => void; children: ReactNode }) {
  const still = useStill(); const key = (e: KeyboardEvent) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); onOpen(); } };
  return (
    <g role="button" tabIndex={0} aria-label={label} onClick={onOpen} onKeyDown={key} style={{ cursor: "pointer", transform: `translate(${at[0].toFixed(1)}px, ${at[1].toFixed(1)}px)`, transition: still ? undefined : "transform 1100ms cubic-bezier(0.45, 0, 0.15, 1)" }}>
      <ellipse rx={11.5} ry={5.6} fill={INK} opacity={0.16} />{children}
    </g>
  );
});
