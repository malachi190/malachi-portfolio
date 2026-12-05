"use client";

import { useEffect, useState } from "react";
import { heroNodeProjects, projects } from "../projects";

type NodeId = keyof typeof heroNodeProjects;
type DiagramNode = { id: NodeId; label: string; x: number; y: number; width: number; height: number };

const desktopNodes: DiagramNode[] = [
  { id: "gateway", label: "Gateway", x: 30, y: 66, width: 136, height: 52 },
  { id: "queue", label: "Queue", x: 212, y: 66, width: 136, height: 52 },
  { id: "worker", label: "Worker", x: 394, y: 66, width: 136, height: 52 },
  { id: "cache", label: "Cache", x: 212, y: 190, width: 136, height: 52 },
  { id: "database", label: "Database", x: 394, y: 190, width: 136, height: 52 },
];

const mobileNodes: DiagramNode[] = [
  { id: "gateway", label: "Gateway", x: 40, y: 42, width: 240, height: 48 },
  { id: "queue", label: "Queue", x: 40, y: 122, width: 240, height: 48 },
  { id: "worker", label: "Worker", x: 40, y: 202, width: 240, height: 48 },
  { id: "cache", label: "Cache", x: 40, y: 282, width: 240, height: 48 },
  { id: "database", label: "Database", x: 40, y: 362, width: 240, height: 48 },
];

const desktopWires = [
  "M166 92H212",
  "M348 92H394",
  "M98 118V216H212",
  "M348 216H394",
  "M462 118V190",
];

const mobileWires = [
  "M160 90V122",
  "M160 170V202",
  "M160 250V282",
  "M160 330V362",
];

const desktopPacketPaths: Record<NodeId, string> = {
  gateway: "M98 92",
  queue: "M98 92H280",
  worker: "M98 92H462",
  cache: "M98 92V216H280",
  database: "M98 92H462V216",
};

const mobilePacketPaths: Record<NodeId, string> = {
  gateway: "M160 66",
  queue: "M160 66V146",
  worker: "M160 66V226",
  cache: "M160 66V306",
  database: "M160 66V386",
};

function DiagramSvg({
  nodes,
  wires,
  packetPaths,
  mobile = false,
  packetTarget,
  packetRun,
  reducedMotion,
  onTarget,
}: {
  nodes: DiagramNode[];
  wires: string[];
  packetPaths: Record<NodeId, string>;
  mobile?: boolean;
  packetTarget: NodeId;
  packetRun: number;
  reducedMotion: boolean;
  onTarget: (id: NodeId) => void;
}) {
  return (
    <svg
      className={`hero-diagram-svg${mobile ? " hero-diagram-mobile" : " hero-diagram-desktop"}`}
      viewBox={mobile ? "0 0 320 430" : "0 0 560 308"}
      role="group"
      aria-labelledby={`hero-diagram-title-${mobile ? "mobile" : "desktop"}`}
      width="100%"
    >
      <title id={`hero-diagram-title-${mobile ? "mobile" : "desktop"}`}>Gateway routes requests through a queue to workers, cache and database services. Focus a node to open its project.</title>
      <g className="hero-diagram-wires" aria-hidden="true">
        {wires.map((path, index) => (
          <path className="hero-wire" d={path} key={path} style={{ animationDelay: `${index * 0.1}s` }} />
        ))}
      </g>
      {nodes.map((node) => {
        const project = projects.find((item) => item.slug === heroNodeProjects[node.id]);
        if (!project) return null;
        return (
          <g className="hero-node-wrap" key={node.id}>
            <a
              className="hero-node"
              href={`/#${project.slug}`}
              aria-label={`${node.label}, view ${project.title} project`}
              onFocus={() => onTarget(node.id)}
              onPointerEnter={() => onTarget(node.id)}
            >
              <title>{`${node.label} — view ${project.title}`}</title>
              <rect x={node.x} y={node.y} width={node.width} height={node.height} rx="var(--radius-diagram-node)" />
              <text x={node.x + node.width / 2} y={node.y + node.height / 2}>
                {node.label}
              </text>
            </a>
            <g className="hero-node-tooltip" aria-hidden="true">
              <rect x={node.x + node.width / 2 - 50} y={node.y - 34} width="100" height="24" rx="12" />
              <text x={node.x + node.width / 2} y={node.y - 22}>{project.title}</text>
            </g>
          </g>
        );
      })}
      {!reducedMotion && (
        <circle className="hero-packet" r="5" aria-hidden="true">
          <animateMotion
            key={`${mobile ? "mobile" : "desktop"}-${packetRun}`}
            path={packetPaths[packetTarget]}
            begin={packetRun === 0 ? "1.2s" : "0s"}
            dur="1.1s"
            fill="freeze"
          />
        </circle>
      )}
    </svg>
  );
}

export default function HeroDiagram() {
  const [packetTarget, setPacketTarget] = useState<NodeId>("database");
  const [packetRun, setPacketRun] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setReducedMotion(preference.matches);
    updatePreference();
    preference.addEventListener("change", updatePreference);
    return () => preference.removeEventListener("change", updatePreference);
  }, []);

  const targetNode = (id: NodeId) => {
    setPacketTarget(id);
    setPacketRun((run) => run + 1);
  };

  return (
    <div className="hero-diagram">
      <DiagramSvg
        nodes={desktopNodes}
        wires={desktopWires}
        packetPaths={desktopPacketPaths}
        packetTarget={packetTarget}
        packetRun={packetRun}
        reducedMotion={reducedMotion}
        onTarget={targetNode}
      />
      <DiagramSvg
        nodes={mobileNodes}
        wires={mobileWires}
        packetPaths={mobilePacketPaths}
        mobile
        packetTarget={packetTarget}
        packetRun={packetRun}
        reducedMotion={reducedMotion}
        onTarget={targetNode}
      />
    </div>
  );
}
