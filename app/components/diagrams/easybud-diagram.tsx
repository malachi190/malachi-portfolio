import {
  DiagramArrow,
  DiagramArrowhead,
  DiagramBox,
  DiagramLabel,
} from "./primitives";

const narrowSteps = [
  ["CLIENT"],
  ["AUTH SERVICE", "KYC: NIN AND BVN", "SERVICE TOKENS"],
  ["EVENTS SERVICE", "SEAT BOOKING", "ROW LOCKS", "SERVICE TOKENS"],
  ["PAYMENTS SERVICE", "BILL PROVIDERS", "SERVICE TOKENS"],
  ["RABBITMQ", "RETRY JOB", "REFUND EVENT"],
  ["REDIS CACHE"],
  ["POSTGRESQL"],
];

const narrow = {
  width: 272,
  height: 94,
  gap: 24,
  left: 24,
  top: 30,
  centerX: 160,
};

export default function EasybudDiagram() {
  return (
    <>
      <svg
        className="project-diagram-wide"
        viewBox="0 0 1340 340"
        width="100%"
        role="img"
        aria-label="The client uses Easybud's Auth, Events, and Payments services, which communicate with service tokens and use RabbitMQ, Redis cache, and PostgreSQL."
      >
        <defs>
          <DiagramArrowhead id="easybud-wide-arrowhead" />
        </defs>

        <DiagramLabel x={357} y={22} lines={["SERVICE TOKENS"]} />

        <DiagramBox x={30} y={136} width={142} height={88} />
        <DiagramLabel x={101} y={180} lines={["CLIENT"]} />

        <DiagramBox x={260} y={38} width={194} height={86} />
        <DiagramLabel x={357} y={81} lines={["AUTH SERVICE", "KYC: NIN AND BVN"]} />

        <DiagramBox x={260} y={137} width={194} height={86} />
        <DiagramLabel x={357} y={180} lines={["EVENTS SERVICE", "SEAT BOOKING", "ROW LOCKS"]} />

        <DiagramBox x={260} y={236} width={194} height={86} />
        <DiagramLabel x={357} y={279} lines={["PAYMENTS SERVICE", "BILL PROVIDERS"]} />

        <DiagramBox x={565} y={137} width={200} height={86} />
        <DiagramLabel x={665} y={180} lines={["RABBITMQ", "RETRY JOB", "REFUND EVENT"]} />

        <DiagramBox x={1082} y={70} width={198} height={86} />
        <DiagramLabel x={1181} y={113} lines={["REDIS CACHE"]} />

        <DiagramBox x={1082} y={204} width={198} height={86} />
        <DiagramLabel x={1181} y={247} lines={["POSTGRESQL"]} />

        <DiagramArrow markerId="easybud-wide-arrowhead" x1={172} y1={180} x2={256} y2={81} />
        <DiagramArrow markerId="easybud-wide-arrowhead" x1={172} y1={180} x2={256} y2={180} />
        <DiagramArrow markerId="easybud-wide-arrowhead" x1={172} y1={180} x2={256} y2={279} />

        <DiagramArrow markerId="easybud-wide-arrowhead" x1={454} y1={81} x2={561} y2={180} />
        <DiagramArrow markerId="easybud-wide-arrowhead" x1={454} y1={180} x2={561} y2={180} />
        <DiagramArrow markerId="easybud-wide-arrowhead" x1={454} y1={279} x2={561} y2={180} />

        <DiagramArrow markerId="easybud-wide-arrowhead" x1={765} y1={180} x2={1078} y2={113} />
        <DiagramArrow markerId="easybud-wide-arrowhead" x1={765} y1={180} x2={1078} y2={247} />

        <title>Easybud client and microservice flow through RabbitMQ to Redis cache and PostgreSQL.</title>
      </svg>

      <svg
        className="project-diagram-narrow"
        viewBox="0 0 320 880"
        width="100%"
        role="img"
        aria-label="The client flows through Easybud's Auth, Events, and Payments services to RabbitMQ, Redis cache, and PostgreSQL."
      >
        <defs>
          <DiagramArrowhead id="easybud-narrow-arrowhead" />
        </defs>
        {narrowSteps.map((lines, index) => {
          const y = narrow.top + index * (narrow.height + narrow.gap);
          const centerY = y + narrow.height / 2;

          return (
            <g key={lines[0]}>
              <DiagramBox x={narrow.left} y={y} width={narrow.width} height={narrow.height} />
              <DiagramLabel x={narrow.centerX} y={centerY} lines={lines} />
              {index < narrowSteps.length - 1 && (
                <DiagramArrow
                  markerId="easybud-narrow-arrowhead"
                  x1={narrow.centerX}
                  y1={y + narrow.height}
                  x2={narrow.centerX}
                  y2={y + narrow.height + narrow.gap - 4}
                />
              )}
            </g>
          );
        })}
        <title>Easybud client and microservice flow through RabbitMQ to Redis cache and PostgreSQL.</title>
      </svg>
    </>
  );
}
