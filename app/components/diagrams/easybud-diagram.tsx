import ProjectDiagramPanel from "./project-diagram-panel";
import { DiagramArrow, DiagramArrowhead, DiagramBox, DiagramLabel } from "./primitives";

const wideNodes = [
  { x: 12, y: 118, width: 100, height: 64, label: ["Client"] },
  { x: 143, y: 118, width: 116, height: 64, label: ["API gateway"] },
  { x: 293, y: 118, width: 150, height: 64, label: ["Microservices", "Auth, Events", "Payments"] },
  { x: 500, y: 20, width: 126, height: 60, label: ["RabbitMQ", "queue / retries"] },
  { x: 500, y: 120, width: 126, height: 60, label: ["Redis cache"] },
  { x: 500, y: 220, width: 126, height: 60, label: ["PostgreSQL"] },
];

const narrowNodes = [
  { x: 24, y: 24, width: 232, height: 60, label: ["Client"] },
  { x: 24, y: 104, width: 232, height: 60, label: ["API gateway"] },
  { x: 24, y: 184, width: 232, height: 72, label: ["Microservices", "Auth, Events", "Payments"] },
  { x: 24, y: 300, width: 232, height: 60, label: ["RabbitMQ queue"] },
  { x: 24, y: 390, width: 232, height: 60, label: ["Redis cache"] },
  { x: 24, y: 480, width: 232, height: 60, label: ["PostgreSQL database"] },
];

function Diagram({ narrow }: { narrow: boolean }) {
  const nodes = narrow ? narrowNodes : wideNodes;
  const markerId = narrow ? "easybud-narrow-arrowhead" : "easybud-wide-arrowhead";

  return (
    <svg
      className={`project-diagram-svg${narrow ? " project-diagram-narrow" : " project-diagram-wide"}`}
      viewBox={narrow ? "0 0 280 560" : "0 0 640 300"}
      width="100%"
      role="img"
      aria-label="Easybud routes client requests through an API gateway and Auth, Events, and Payments microservices, which use RabbitMQ, Redis, and PostgreSQL."
    >
      <defs><DiagramArrowhead id={markerId} /></defs>
      {nodes.map((node, index) => (
        <g key={`${node.label[0]}-${index}`}>
          <DiagramBox x={node.x} y={node.y} width={node.width} height={node.height} />
          <DiagramLabel x={node.x + node.width / 2} y={node.y + node.height / 2} lines={node.label} />
        </g>
      ))}
      {narrow ? (
        <>
          <DiagramArrow markerId={markerId} x1={140} y1={84} x2={140} y2={104} />
          <DiagramArrow markerId={markerId} x1={140} y1={164} x2={140} y2={184} />
          <path className="project-diagram-arrow" d="M140 256V278H12V330H24" markerEnd={`url(#${markerId})`} />
          <path className="project-diagram-arrow" d="M140 256V278H12V420H24" markerEnd={`url(#${markerId})`} />
          <path className="project-diagram-arrow" d="M140 256V278H12V510H24" markerEnd={`url(#${markerId})`} />
        </>
      ) : (
        <>
          <DiagramArrow markerId={markerId} x1={112} y1={150} x2={143} y2={150} />
          <DiagramArrow markerId={markerId} x1={259} y1={150} x2={293} y2={150} />
          <DiagramArrow markerId={markerId} x1={443} y1={150} x2={500} y2={50} />
          <DiagramArrow markerId={markerId} x1={443} y1={150} x2={500} y2={150} />
          <DiagramArrow markerId={markerId} x1={443} y1={150} x2={500} y2={250} />
        </>
      )}
      <title>Easybud client requests pass through a gateway and microservices to messaging, cache, and database systems.</title>
    </svg>
  );
}

export default function EasybudDiagram() {
  return (
    <ProjectDiagramPanel
      label="Easybud client, microservices, and data flow."
      desktopViewBox="0 0 640 300"
      mobileViewBox="0 0 280 560"
      desktopPaths={[
        "M62 150H201H368L563 50",
        "M62 150H201H368L563 150",
        "M62 150H201H368L563 250",
      ]}
      mobilePaths={[
        "M140 54V134V220V278H12V330H24",
        "M140 54V134V220V278H12V420H24",
        "M140 54V134V220V278H12V510H24",
      ]}
    >
      <Diagram narrow={false} />
      <Diagram narrow />
    </ProjectDiagramPanel>
  );
}
