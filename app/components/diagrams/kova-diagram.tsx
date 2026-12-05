import ProjectDiagramPanel from "./project-diagram-panel";
import { DiagramArrow, DiagramArrowhead, DiagramBox, DiagramLabel } from "./primitives";

const wideNodes = [
  { x: 20, y: 110, width: 116, height: 64, label: ["Payment link"] },
  { x: 170, y: 110, width: 116, height: 64, label: ["Escrow hold"] },
  { x: 320, y: 110, width: 132, height: 64, label: ["Delivery", "decision"] },
  { x: 500, y: 52, width: 120, height: 64, label: ["Release"] },
  { x: 500, y: 174, width: 120, height: 64, label: ["Refund"] },
];

const narrowNodes = [
  { x: 24, y: 24, width: 232, height: 54, label: ["Payment link"] },
  { x: 24, y: 104, width: 232, height: 54, label: ["Escrow hold"] },
  { x: 24, y: 184, width: 232, height: 54, label: ["Delivery decision"] },
  { x: 12, y: 300, width: 114, height: 60, label: ["Release"] },
  { x: 154, y: 300, width: 114, height: 60, label: ["Refund"] },
];

function Diagram({ narrow }: { narrow: boolean }) {
  const nodes = narrow ? narrowNodes : wideNodes;
  const markerId = narrow ? "kova-narrow-arrowhead" : "kova-wide-arrowhead";

  return (
    <svg
      className={`project-diagram-svg${narrow ? " project-diagram-narrow" : " project-diagram-wide"}`}
      viewBox={narrow ? "0 0 280 384" : "0 0 640 280"}
      width="100%"
      role="img"
      aria-label="A payment link funds an escrow hold, followed by a delivery decision that leads to release or refund."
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
          <DiagramArrow markerId={markerId} x1={140} y1={78} x2={140} y2={104} />
          <DiagramArrow markerId={markerId} x1={140} y1={158} x2={140} y2={184} />
          <path className="project-diagram-arrow" d="M140 238V270L69 300" markerEnd={`url(#${markerId})`} />
          <path className="project-diagram-arrow" d="M140 238V270L211 300" markerEnd={`url(#${markerId})`} />
        </>
      ) : (
        <>
          <DiagramArrow markerId={markerId} x1={136} y1={142} x2={170} y2={142} />
          <DiagramArrow markerId={markerId} x1={286} y1={142} x2={320} y2={142} />
          <DiagramArrow markerId={markerId} x1={452} y1={142} x2={500} y2={84} />
          <DiagramArrow markerId={markerId} x1={452} y1={142} x2={500} y2={206} />
        </>
      )}
      <title>A payment link funds an escrow hold, followed by a delivery decision that leads to release or refund.</title>
    </svg>
  );
}

export default function KovaDiagram() {
  return (
    <ProjectDiagramPanel
      label="Kova payment flow diagram."
      desktopViewBox="0 0 640 280"
      mobileViewBox="0 0 280 384"
      desktopPaths={["M78 142H228H386L560 84", "M78 142H228H386L560 206"]}
      mobilePaths={["M140 51V131V211V270H69V300", "M140 51V131V211V270H211V300"]}
    >
      <Diagram narrow={false} />
      <Diagram narrow />
    </ProjectDiagramPanel>
  );
}
