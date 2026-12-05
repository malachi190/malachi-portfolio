import ProjectDiagramPanel from "./project-diagram-panel";
import { DiagramArrow, DiagramArrowhead, DiagramBox, DiagramLabel } from "./primitives";

const wideNodes = [
  { x: 11, y: 112, width: 88, height: 76, label: ["Job sources", "APIs +", "scrapers"] },
  { x: 117, y: 112, width: 88, height: 76, label: ["Scheduled", "crawl"] },
  { x: 223, y: 112, width: 88, height: 76, label: ["BullMQ", "queue"] },
  { x: 329, y: 112, width: 88, height: 76, label: ["Parse +", "deduplicate"] },
  { x: 435, y: 112, width: 88, height: 76, label: ["PostgreSQL", "store"] },
  { x: 541, y: 112, width: 88, height: 76, label: ["Job match", "CV tailoring", "Gemini API"] },
];

const narrowNodes = [
  { x: 24, y: 24, width: 232, height: 60, label: ["Job sources · APIs and scrapers"] },
  { x: 24, y: 106, width: 232, height: 60, label: ["Scheduled crawl"] },
  { x: 24, y: 188, width: 232, height: 60, label: ["BullMQ queue"] },
  { x: 24, y: 270, width: 232, height: 60, label: ["Parse and deduplicate"] },
  { x: 24, y: 352, width: 232, height: 60, label: ["PostgreSQL store"] },
  { x: 24, y: 434, width: 232, height: 60, label: ["Job matching and CV tailoring"] },
];

function Diagram({ narrow }: { narrow: boolean }) {
  const nodes = narrow ? narrowNodes : wideNodes;
  const markerId = narrow ? "crawler-narrow-arrowhead" : "crawler-wide-arrowhead";
  const centerY = narrow ? 150 : 150;

  return (
    <svg
      className={`project-diagram-svg${narrow ? " project-diagram-narrow" : " project-diagram-wide"}`}
      viewBox={narrow ? "0 0 280 520" : "0 0 640 300"}
      width="100%"
      role="img"
      aria-label="Crawler moves job sources through scheduled crawls, a BullMQ queue, parsing and deduplication, PostgreSQL, then job matching and CV tailoring."
    >
      <defs><DiagramArrowhead id={markerId} /></defs>
      {nodes.map((node, index) => (
        <g key={`${node.label[0]}-${index}`}>
          <DiagramBox x={node.x} y={node.y} width={node.width} height={node.height} />
          <DiagramLabel x={node.x + node.width / 2} y={node.y + node.height / 2} lines={node.label} />
          {index < nodes.length - 1 && (
            <DiagramArrow
              markerId={markerId}
              x1={narrow ? 140 : node.x + node.width}
              y1={narrow ? node.y + node.height : centerY}
              x2={narrow ? 140 : nodes[index + 1].x}
              y2={narrow ? nodes[index + 1].y : centerY}
            />
          )}
        </g>
      ))}
      <title>Crawler flow from job sources through crawl and parsing to stored listings and CV tailoring.</title>
    </svg>
  );
}

export default function CrawlerDiagram() {
  return (
    <ProjectDiagramPanel
      label="Crawler job collection and processing flow."
      desktopViewBox="0 0 640 300"
      mobileViewBox="0 0 280 520"
      desktopPaths={["M55 150H161H267H373H479H585"]}
      mobilePaths={["M140 54V136V218V300V382V464"]}
    >
      <Diagram narrow={false} />
      <Diagram narrow />
    </ProjectDiagramPanel>
  );
}
