import {
  DiagramArrow,
  DiagramArrowhead,
  DiagramBox,
  DiagramLabel,
} from "./primitives";

const steps = [
  ["VENDOR", "CREATES DEAL"],
  ["PAYMENT LINK"],
  ["BUYER PAYS", "PAYSTACK"],
  ["WEBHOOK"],
  ["RABBITMQ", "OUTBOX / INBOX"],
  ["LEDGER", "FUNDS HELD"],
  ["DELIVERY", "CONFIRMED", "AUTO-RELEASE", "OR DISPUTE"],
  ["RELEASE TO", "VENDOR", "OR REFUND TO", "BUYER"],
];

const wide = {
  width: 138,
  height: 72,
  gap: 18,
  left: 55,
  top: 44,
  centerY: 80,
};

const narrow = {
  width: 272,
  height: 94,
  gap: 24,
  left: 24,
  top: 30,
  centerX: 160,
};

export default function KovaDiagram() {
  return (
    <>
      <svg
        className="project-diagram-wide"
        viewBox="0 0 1340 160"
        width="100%"
        role="img"
        aria-label="Kova moves a vendor deal payment through Paystack and a ledger to release or refund."
      >
        <defs>
          <DiagramArrowhead id="kova-wide-arrowhead" />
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
                  markerId="kova-wide-arrowhead"
                  x1={x + wide.width}
                  y1={wide.centerY}
                  x2={x + wide.width + wide.gap - 4}
                  y2={wide.centerY}
                />
              )}
            </g>
          );
        })}
        <title>Kova payment flow from vendor deal creation to release or refund.</title>
      </svg>

      <svg
        className="project-diagram-narrow"
        viewBox="0 0 320 1000"
        width="100%"
        role="img"
        aria-label="Kova moves a vendor deal payment through Paystack and a ledger to release or refund."
      >
        <defs>
          <DiagramArrowhead id="kova-narrow-arrowhead" />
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
                  markerId="kova-narrow-arrowhead"
                  x1={narrow.centerX}
                  y1={y + narrow.height}
                  x2={narrow.centerX}
                  y2={y + narrow.height + narrow.gap - 4}
                />
              )}
            </g>
          );
        })}
        <title>Kova payment flow from vendor deal creation to release or refund.</title>
      </svg>
    </>
  );
}
