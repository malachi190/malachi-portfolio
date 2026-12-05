type DiagramBoxProps = {
  x: number;
  y: number;
  width: number;
  height: number;
};

type DiagramLabelProps = {
  x: number;
  y: number;
  lines: string[];
};

type DiagramArrowProps = {
  markerId: string;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
};

export function DiagramBox({ x, y, width, height }: DiagramBoxProps) {
  return (
    <rect
      x={x}
      y={y}
      width={width}
      height={height}
      rx="var(--radius-diagram-node)"
      fill="var(--color-cobalt)"
      stroke="var(--color-white)"
      strokeWidth="var(--stroke)"
    />
  );
}

export function DiagramLabel({ x, y, lines }: DiagramLabelProps) {
  const lineHeight = 16;
  const firstBaseline = y - ((lines.length - 1) * lineHeight) / 2 + 4;

  return (
    <text
      fill="var(--color-white)"
      fontFamily="var(--font-sans)"
      fontSize="var(--text-label)"
      fontWeight="500"
      textAnchor="middle"
    >
      {lines.map((line, index) => (
        <tspan key={line} x={x} y={firstBaseline + index * lineHeight}>
          {line}
        </tspan>
      ))}
    </text>
  );
}

export function DiagramArrow({ markerId, x1, y1, x2, y2 }: DiagramArrowProps) {
  return (
    <line
      x1={x1}
      y1={y1}
      x2={x2}
      y2={y2}
      stroke="var(--color-white)"
      strokeWidth="var(--stroke)"
      markerEnd={`url(#${markerId})`}
    />
  );
}

export function DiagramArrowhead({ id }: { id: string }) {
  return (
    <marker
      id={id}
      markerWidth="6"
      markerHeight="6"
      refX="5"
      refY="3"
      orient="auto"
      markerUnits="userSpaceOnUse"
    >
      <path
        d="M0 0 L6 3 L0 6"
        fill="none"
        stroke="var(--color-white)"
        strokeWidth="var(--stroke)"
      />
    </marker>
  );
}
