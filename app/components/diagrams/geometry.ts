import type { Rect, Route, Side, SystemSpec } from "./types";

type Point = [number, number];

function anchor(rect: Rect, side: Side, offset = 0): Point {
  switch (side) {
    case "top":
      return [rect.x + rect.w / 2 + offset, rect.y];
    case "bottom":
      return [rect.x + rect.w / 2 + offset, rect.y + rect.h];
    case "left":
      return [rect.x, rect.y + rect.h / 2 + offset];
    case "right":
      return [rect.x + rect.w, rect.y + rect.h / 2 + offset];
  }
}

function autoSides(a: Rect, b: Rect): [Side, Side] {
  const gapX = Math.max(b.x - (a.x + a.w), a.x - (b.x + b.w));
  const gapY = Math.max(b.y - (a.y + a.h), a.y - (b.y + b.h));
  if (gapX >= gapY) return b.x > a.x ? ["right", "left"] : ["left", "right"];
  return b.y > a.y ? ["bottom", "top"] : ["top", "bottom"];
}

const isHorizontal = (side: Side) => side === "left" || side === "right";

function elbowPoints(a: Rect, b: Rect, route: Route): Point[] {
  const [autoFrom, autoTo] = autoSides(a, b);
  const from = route.from ?? autoFrom;
  const to = route.to ?? autoTo;
  const start = anchor(a, from, route.fromOffset);
  const end = anchor(b, to, route.toOffset);

  if (route.points) return [start, ...route.points, end];

  if (isHorizontal(from) && isHorizontal(to)) {
    if (start[1] === end[1]) return [start, end];
    const x = route.via ?? (start[0] + end[0]) / 2;
    return [start, [x, start[1]], [x, end[1]], end];
  }
  if (!isHorizontal(from) && !isHorizontal(to)) {
    if (start[0] === end[0]) return [start, end];
    const y = route.via ?? (start[1] + end[1]) / 2;
    return [start, [start[0], y], [end[0], y], end];
  }
  return isHorizontal(from) ? [start, [end[0], start[1]], end] : [start, [start[0], end[1]], end];
}

const round = (value: number) => Math.round(value * 10) / 10;

/** Orthogonal polyline with softened corners. */
function roundedPath(points: Point[], radius = 10) {
  let d = `M${round(points[0][0])} ${round(points[0][1])}`;
  for (let i = 1; i < points.length - 1; i += 1) {
    const [px, py] = points[i - 1];
    const [cx, cy] = points[i];
    const [nx, ny] = points[i + 1];
    const inLength = Math.hypot(cx - px, cy - py);
    const outLength = Math.hypot(nx - cx, ny - cy);
    if (inLength === 0 || outLength === 0) continue;
    const r = Math.min(radius, inLength / 2, outLength / 2);
    const ax = cx + ((px - cx) / inLength) * r;
    const ay = cy + ((py - cy) / inLength) * r;
    const bx = cx + ((nx - cx) / outLength) * r;
    const by = cy + ((ny - cy) / outLength) * r;
    d += ` L${round(ax)} ${round(ay)} Q${round(cx)} ${round(cy)} ${round(bx)} ${round(by)}`;
  }
  const last = points[points.length - 1];
  return `${d} L${round(last[0])} ${round(last[1])}`;
}

export const edgeKey = (a: string, b: string) => `${a}|${b}`;

export function layoutEdges(spec: SystemSpec, layout: "wide" | "narrow") {
  const nodes = new Map(spec.nodes.map((node) => [node.id, node]));
  return spec.edges.map((edge) => {
    const a = nodes.get(edge.a);
    const b = nodes.get(edge.b);
    if (!a || !b) throw new Error(`Diagram ${spec.id}: edge ${edge.a}–${edge.b} names a missing node.`);
    return {
      key: edgeKey(edge.a, edge.b),
      d: roundedPath(elbowPoints(a[layout], b[layout], edge[layout] ?? {})),
    };
  });
}

export type Segment = { key: string; reverse: boolean; from: string; to: string };

/** Turns "a>b>c" into the edges it travels, and in which direction. */
export function parseChain(spec: SystemSpec, chain: string): Segment[] {
  const ids = chain.split(">");
  const keys = new Set(spec.edges.map((edge) => edgeKey(edge.a, edge.b)));
  const segments: Segment[] = [];
  for (let i = 0; i < ids.length - 1; i += 1) {
    const from = ids[i];
    const to = ids[i + 1];
    if (keys.has(edgeKey(from, to))) segments.push({ key: edgeKey(from, to), reverse: false, from, to });
    else if (keys.has(edgeKey(to, from))) segments.push({ key: edgeKey(to, from), reverse: true, from, to });
    else throw new Error(`Diagram ${spec.id}: no edge between ${from} and ${to}.`);
  }
  return segments;
}
