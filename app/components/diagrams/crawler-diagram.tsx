import {
  DiagramArrow,
  DiagramArrowhead,
  DiagramBox,
  DiagramLabel,
} from "./primitives";

const steps = [
  ["SOURCES", "APIS AND", "SCRAPERS"],
  ["SCHEDULER", "BULLMQ"],
  ["CRAWL WORKERS", "RETRIES"],
  ["DEDUPLICATION"],
  ["POSTGRESQL"],
  ["JOB MATCHING", "AND CV TAILORING", "GEMINI API"],
  ["REACT APP"],
];

const wide = {
  width: 168,
  height: 84,
  gap: 18,
  left: 28,
  top: 48,
  centerY: 90,
};

const narrow = {
  width: 272,
  height: 94,
  gap: 24,
  left: 24,
  top: 30,
  centerX: 160,
};

export default function CrawlerDiagram() {
  return (
    <>
      <svg
        className="project-diagram-wide"
        viewBox="0 0 1340 180"
        width="100%"
        role="img"
        aria-label="Crawler collects sources, schedules crawl workers, deduplicates listings, stores them in PostgreSQL, then matches jobs and tailors CVs for the React app."
      >
        <defs>
          <DiagramArrowhead id="crawler-wide-arrowhead" />
        </defs>
        {steps.map((lines, index) => {
          const x = wide.left + index * (wide.width + wide.gap);
          const centerX = x + wide.width / 2;

          return (
            <g key={lines[0]}>
              <DiagramBox x={x} y={wide.top} width={wide.width} height={wide.height} />
              <DiagramLabel x={centerX} y={wide.centerY} lines={lines} />
              {index < steps.length - 1 && (
                <DiagramArrow
                  markerId="crawler-wide-arrowhead"
                  x1={x + wide.width}
                  y1={wide.centerY}
                  x2={x + wide.width + wide.gap - 4}
                  y2={wide.centerY}
                />
              )}
            </g>
          );
        })}
        <title>Crawler flow from data sources through processing to the React app.</title>
      </svg>

      <svg
        className="project-diagram-narrow"
        viewBox="0 0 320 880"
        width="100%"
        role="img"
        aria-label="Crawler collects sources, schedules crawl workers, deduplicates listings, stores them in PostgreSQL, then matches jobs and tailors CVs for the React app."
      >
        <defs>
          <DiagramArrowhead id="crawler-narrow-arrowhead" />
        </defs>
        {steps.map((lines, index) => {
          const y = narrow.top + index * (narrow.height + narrow.gap);
          const centerY = y + narrow.height / 2;

          return (
            <g key={lines[0]}>
              <DiagramBox x={narrow.left} y={y} width={narrow.width} height={narrow.height} />
              <DiagramLabel x={narrow.centerX} y={centerY} lines={lines} />
              {index < steps.length - 1 && (
                <DiagramArrow
                  markerId="crawler-narrow-arrowhead"
                  x1={narrow.centerX}
                  y1={y + narrow.height}
                  x2={narrow.centerX}
                  y2={y + narrow.height + narrow.gap - 4}
                />
              )}
            </g>
          );
        })}
        <title>Crawler flow from data sources through processing to the React app.</title>
      </svg>
    </>
  );
}
