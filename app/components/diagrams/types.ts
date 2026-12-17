export type Rect = { x: number; y: number; w: number; h: number };

export type NodeKind = "client" | "service" | "store" | "queue" | "external" | "state";

export type SystemNode = {
  id: string;
  label: string;
  sub?: string;
  kind: NodeKind;
  wide: Rect;
  narrow: Rect;
};

export type Side = "top" | "right" | "bottom" | "left";

/** How one edge is drawn in one layout. Everything is optional: sides are picked from the node positions. */
export type Route = {
  from?: Side;
  to?: Side;
  fromOffset?: number;
  toOffset?: number;
  /** x (horizontal exits) or y (vertical exits) of the elbow. */
  via?: number;
  /** Explicit elbow points between the two anchors. */
  points?: [number, number][];
};

export type SystemEdge = {
  a: string;
  b: string;
  wide?: Route;
  narrow?: Route;
};

export type FlowStep = {
  /** Chains of hops, e.g. "api>pg" or "pg>worker>rabbit". Chains in one step run in parallel. */
  hops: string[];
  text: string;
  /** Extra nodes to light up, e.g. a node that works on its own in this step. */
  focus?: string[];
  fault?: boolean;
};

export type Flow = { id: string; name: string; steps: FlowStep[] };

export type SystemSpec = {
  id: string;
  title: string;
  description: string;
  wide: { w: number; h: number };
  narrow: { w: number; h: number };
  nodes: SystemNode[];
  edges: SystemEdge[];
  flows: Flow[];
};
