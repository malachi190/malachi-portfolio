import ProjectDiagramPanel from "./project-diagram-panel";
import { DiagramArrow, DiagramArrowhead, DiagramBox, DiagramLabel } from "./primitives";

const wideNodes = [
  { x: 10, y: 62, width: 94, height: 76, label: ["CLI"] },
  { x: 124, y: 62, width: 94, height: 76, label: ["BullMQ", "queue"] },
  { x: 238, y: 62, width: 94, height: 76, label: ["Discovery"] },
  { x: 352, y: 62, width: 94, height: 76, label: ["Site + AI", "analysis"] },
  { x: 466, y: 62, width: 94, height: 76, label: ["Audit", "report"] },
  { x: 580, y: 62, width: 94, height: 76, label: ["Human", "approval"] },
  { x: 694, y: 62, width: 94, height: 76, label: ["SMTP", "send"] },
];

const narrowNodes = [
  { x: 24, y: 22, width: 232, height: 54, label: ["CLI"] },
  { x: 24, y: 96, width: 232, height: 58, label: ["BullMQ queue"] },
  { x: 24, y: 170, width: 232, height: 54, label: ["Discovery"] },
  { x: 24, y: 244, width: 232, height: 66, label: ["Site + AI analysis"] },
  { x: 24, y: 330, width: 232, height: 54, label: ["Audit report"] },
  { x: 24, y: 404, width: 232, height: 66, label: ["Human approval"] },
  { x: 24, y: 490, width: 232, height: 54, label: ["SMTP send"] },
];

const title = "Orvel Engine pipeline: jobs from the CLI run through discovery, analysis and audit, then wait for human approval before emails are sent. Everything is stored in PostgreSQL.";

function Diagram({ narrow }: { narrow: boolean }) {
  const nodes = narrow ? narrowNodes : wideNodes;
  const markerId = narrow ? "orvel-narrow-arrowhead" : "orvel-wide-arrowhead";
  const database = narrow
    ? { x: 70, y: 646, width: 140, height: 58 }
    : { x: 340, y: 260, width: 160, height: 64 };
  const titleId = `orvel-engine-diagram-title-${narrow ? "mobile" : "desktop"}`;

  return (
    <svg
      className={`project-diagram-svg${narrow ? " project-diagram-narrow" : " project-diagram-wide"}`}
      viewBox={narrow ? "0 0 280 730" : "0 0 820 350"}
      width="100%"
      role="img"
      aria-labelledby={titleId}
    >
      <defs>
        <DiagramArrowhead id={markerId} />
        <marker id={`${markerId}-haze`} markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto" markerUnits="userSpaceOnUse">
          <path d="M0 0 L6 3 L0 6" fill="none" stroke="var(--color-haze)" strokeWidth="var(--stroke)" />
        </marker>
      </defs>

      <g fill="none" stroke="var(--color-haze)" strokeWidth="var(--stroke)" strokeLinejoin="round">
        {narrow ? (
          <>
            <path d="M24 197H12V625L70 675" />
            <path d="M24 277H12V625L70 675" />
            <path d="M24 357H12V625L70 675" />
            <path d="M256 517H270V625H230L210 675" markerEnd={`url(#${markerId}-haze)`} />
          </>
        ) : (
          <>
            <path d="M285 138V210L360 260" />
            <path d="M399 138V260" />
            <path d="M513 138V210L480 260" />
            <path d="M741 138V198H520L500 260" markerEnd={`url(#${markerId}-haze)`} />
          </>
        )}
      </g>

      {!narrow && <DiagramLabel x={632} y={184} lines={["replies (IMAP)"]} />}
      {narrow && <DiagramLabel x={198} y={614} lines={["replies (IMAP)"]} />}

      <DiagramBox x={database.x} y={database.y} width={database.width} height={database.height} />
      <DiagramLabel x={database.x + database.width / 2} y={database.y + database.height / 2} lines={["PostgreSQL"]} />

      {nodes.map((node, index) => (
        <g key={`${node.label[0]}-${index}`}>
          <DiagramBox x={node.x} y={node.y} width={node.width} height={node.height} />
          <DiagramLabel x={node.x + node.width / 2} y={node.y + node.height / 2} lines={node.label} />
          {index === 5 && <circle cx={node.x + node.width - 11} cy={node.y + 11} r="4" fill="var(--color-flare)" aria-hidden="true" />}
        </g>
      ))}

      {narrow
        ? narrowNodes.slice(0, -1).map((node, index) => (
          <DiagramArrow
            key={`arrow-${index}`}
            markerId={markerId}
            x1={140}
            y1={node.y + node.height}
            x2={140}
            y2={narrowNodes[index + 1].y}
          />
        ))
        : wideNodes.slice(0, -1).map((node, index) => (
          <DiagramArrow
            key={`arrow-${index}`}
            markerId={markerId}
            x1={node.x + node.width}
            y1={100}
            x2={wideNodes[index + 1].x}
            y2={100}
          />
        ))}

      <title id={titleId}>{title}</title>
    </svg>
  );
}

export default function OrvelEngineDiagram() {
  return (
    <ProjectDiagramPanel
      label="Orvel Engine pipeline."
      desktopViewBox="0 0 820 350"
      mobileViewBox="0 0 280 730"
      desktopPaths={["M57 100H171H285H399H513H627H741"]}
      mobilePaths={["M140 49V125V197V277V357V437V517"]}
      desktopKeyPoints="0;0.8333;0.8333;1"
      desktopKeyTimes="0;0.55;0.78;1"
      mobileKeyPoints="0;0.829;0.829;1"
      mobileKeyTimes="0;0.55;0.78;1"
      motionDuration="2.4s"
    >
      <Diagram narrow={false} />
      <Diagram narrow />
    </ProjectDiagramPanel>
  );
}
