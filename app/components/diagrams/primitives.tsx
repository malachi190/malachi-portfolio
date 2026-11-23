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
      rx={height / 2}
      fill="var(--project-soft, var(--color-paper))"
      stroke="var(--project-accent, var(--color-ink))"
      strokeWidth="var(--size-hairline)"
    />
  );
}

export function DiagramLabel({ x, y, lines }: DiagramLabelProps) {
  const lineHeight = 15;
  const firstBaseline = y - ((lines.length - 1) * lineHeight) / 2 + 4;

  return (
    <text
      fill="var(--color-ink)"
      fontFamily="var(--font-sans)"
      fontSize="var(--text-label)"
      fontWeight="700"
      letterSpacing="0.05em"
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
      stroke="var(--project-accent, var(--color-ink))"
      strokeWidth="var(--size-hairline)"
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
        stroke="var(--project-accent, var(--color-ink))"
        strokeWidth="var(--size-hairline)"
      />
    </marker>
  );
}

type DiagramComingProps = {
  projectName: string;
};

export function DiagramComing({ projectName }: DiagramComingProps) {
  const label = `${projectName.toUpperCase()} DIAGRAM COMING`;

  return (
    <>
      <svg
        className="project-diagram-wide"
        viewBox="0 0 1340 180"
        width="100%"
        role="img"
        aria-label={`${projectName} architecture diagram coming soon.`}
      >
        <DiagramBox x={1} y={1} width={1338} height={178} />
        <DiagramLabel x={670} y={90} lines={["DIAGRAM COMING"]} />
        <title>{label}</title>
      </svg>
      <svg
        className="project-diagram-narrow"
        viewBox="0 0 320 120"
        width="100%"
        role="img"
        aria-label={`${projectName} architecture diagram coming soon.`}
      >
        <DiagramBox x={1} y={1} width={318} height={118} />
        <DiagramLabel x={160} y={60} lines={["DIAGRAM COMING"]} />
        <title>{label}</title>
      </svg>
    </>
  );
}
