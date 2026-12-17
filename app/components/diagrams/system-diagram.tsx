"use client";

import { useEffect, useId, useMemo, useRef, useState, useSyncExternalStore, type CSSProperties } from "react";
import Icon from "../ui-icon";
import { layoutEdges, parseChain, type Segment } from "./geometry";
import type { Rect, SystemNode, SystemSpec } from "./types";

function useMedia(query: string) {
  return useSyncExternalStore(
    (onChange) => {
      const media = window.matchMedia(query);
      media.addEventListener("change", onChange);
      return () => media.removeEventListener("change", onChange);
    },
    () => window.matchMedia(query).matches,
    () => false,
  );
}

const MAX_PACKETS = 3;
const SPEED = 0.42; // viewBox units per ms
const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const segmentDuration = (length: number) => Math.min(1300, Math.max(520, length / SPEED));
const holdFor = (text: string) => Math.min(3600, 1500 + text.length * 24);

type NodeState = "rest" | "idle" | "visited" | "active";

function NodeShape({ node, rect, state }: { node: SystemNode; rect: Rect; state: NodeState }) {
  const { x, y, w, h } = rect;
  const cx = x + w / 2;
  const cy = y + h / 2;
  const radius = node.kind === "state" ? h / 2 : 5;

  return (
    <g className="sd-node" data-kind={node.kind} data-state={state}>
      <rect className="sd-node-box" x={x} y={y} width={w} height={h} rx={radius} />
      {node.kind === "store" && <path className="sd-node-detail" d={`M${x} ${y + 9}H${x + w}`} />}
      {node.kind === "queue" && (
        <path
          className="sd-node-detail"
          d={`M${x + w - 24} ${y}V${y + h}M${x + w - 16} ${y}V${y + h}M${x + w - 8} ${y}V${y + h}`}
        />
      )}
      <text className="sd-label" x={node.kind === "queue" ? cx - 10 : cx} y={node.sub ? cy - 8 : cy} dominantBaseline="central">
        {node.label}
      </text>
      {node.sub && (
        <text className="sd-sub" x={node.kind === "queue" ? cx - 10 : cx} y={cy + 12} dominantBaseline="central">
          {node.sub}
        </text>
      )}
    </g>
  );
}

export default function SystemDiagram({ spec }: { spec: SystemSpec }) {
  const narrow = useMedia("(max-width: 760px)");
  const reduced = useMedia("(prefers-reduced-motion: reduce)");
  const layout = narrow ? "narrow" : "wide";
  const edges = useMemo(() => layoutEdges(spec, layout), [spec, layout]);
  const parsed = useMemo(
    () => spec.flows.map((flow) => flow.steps.map((step) => step.hops.map((chain) => parseChain(spec, chain)))),
    [spec],
  );

  const [flowIndex, setFlowIndex] = useState(0);
  const [stepIndex, setStepIndex] = useState(-1);
  const [playing, setPlaying] = useState(false);
  const [drawn, setDrawn] = useState(false);
  const [armed, setArmed] = useState(false);

  const figureRef = useRef<HTMLElement>(null);
  const trailRefs = useRef(new Map<string, SVGPathElement>());
  const packetRefs = useRef<(SVGGElement | null)[]>([]);
  const touched = useRef(false);
  const baseId = useId();

  const flow = spec.flows[flowIndex];
  const step = stepIndex >= 0 ? flow.steps[stepIndex] : null;
  const done = !playing && stepIndex === flow.steps.length - 1;

  const states = useMemo(() => {
    const activeEdges = new Set<string>();
    const activeNodes = new Set<string>();
    const visitedEdges = new Set<string>();
    const visitedNodes = new Set<string>();
    if (stepIndex >= 0) {
      parsed[flowIndex].forEach((chains, index) => {
        if (index > stepIndex) return;
        const edgeSet = index === stepIndex ? activeEdges : visitedEdges;
        const nodeSet = index === stepIndex ? activeNodes : visitedNodes;
        chains.flat().forEach((segment) => {
          edgeSet.add(segment.key);
          nodeSet.add(segment.from);
          nodeSet.add(segment.to);
        });
        spec.flows[flowIndex].steps[index].focus?.forEach((id) => nodeSet.add(id));
      });
    }
    return { activeEdges, activeNodes, visitedEdges, visitedNodes };
  }, [parsed, flowIndex, stepIndex, spec.flows]);

  // Lines draw in the first time the diagram is seen, then the first flow plays once.
  useEffect(() => {
    const figure = figureRef.current;
    if (!figure) return;
    let timer = 0;
    if (!reduced) setArmed(true);
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        setDrawn(true);
        if (reduced || touched.current) return;
        timer = window.setTimeout(() => {
          if (touched.current) return;
          touched.current = true;
          setStepIndex(0);
          setPlaying(true);
        }, 1100);
      },
      { threshold: 0.4 },
    );
    observer.observe(figure);
    return () => {
      observer.disconnect();
      window.clearTimeout(timer);
    };
  }, [reduced]);

  // Packet animation for the current step.
  useEffect(() => {
    const trails = trailRefs.current;
    trails.forEach((path) => {
      const length = path.getTotalLength();
      path.style.strokeDasharray = `${length} ${length}`;
      path.style.strokeDashoffset = `${length}`;
    });
    packetRefs.current.forEach((packet) => packet?.setAttribute("opacity", "0"));
    if (stepIndex < 0) return;

    const chains: Segment[][] = parsed[flowIndex][stepIndex];
    const text = spec.flows[flowIndex].steps[stepIndex].text;
    const lastStep = stepIndex === spec.flows[flowIndex].steps.length - 1;
    const showFinal = () =>
      chains.flat().forEach((segment) => {
        const path = trails.get(segment.key);
        if (path) path.style.strokeDashoffset = "0";
      });

    let frameId = 0;
    let timer = 0;
    const advance = () => {
      if (lastStep) setPlaying(false);
      else setStepIndex((index) => index + 1);
    };

    if (!playing || reduced) {
      showFinal();
      if (playing) timer = window.setTimeout(advance, holdFor(text));
      return () => window.clearTimeout(timer);
    }

    const timelines = chains.map((chain) => {
      let start = 0;
      return chain.map((segment) => {
        const path = trails.get(segment.key)!;
        const length = path.getTotalLength();
        const duration = segmentDuration(length);
        const item = { segment, path, length, start, duration };
        start += duration;
        return item;
      });
    });
    const total = Math.max(0, ...timelines.map((items) => {
      const last = items[items.length - 1];
      return last ? last.start + last.duration : 0;
    }));
    const startedAt = performance.now();

    const frame = (now: number) => {
      const elapsed = now - startedAt;
      const complete = new Set<string>();
      timelines.forEach((items, chainIndex) => {
        let packetPoint: DOMPoint | null = null;
        items.forEach((item, index) => {
          if (elapsed < item.start) return;
          const progress = easeInOut(Math.min(1, (elapsed - item.start) / item.duration));
          // A path already drawn in this step (a request and its reply) stays drawn.
          if (!complete.has(item.segment.key)) {
            item.path.style.strokeDashoffset = `${item.segment.reverse ? item.length * (1 + progress) : item.length * (1 - progress)}`;
            if (progress >= 1) complete.add(item.segment.key);
          }
          if (elapsed < item.start + item.duration || index === items.length - 1) {
            packetPoint = item.path.getPointAtLength(item.segment.reverse ? item.length * (1 - progress) : item.length * progress);
          }
        });
        const packet = packetRefs.current[chainIndex];
        const point = packetPoint as DOMPoint | null;
        if (packet && point) {
          packet.setAttribute("transform", `translate(${point.x} ${point.y})`);
          packet.setAttribute("opacity", elapsed > total + 200 ? "0" : "1");
        }
      });
      if (elapsed < total + 200) frameId = requestAnimationFrame(frame);
      else timer = window.setTimeout(advance, holdFor(text));
    };
    frameId = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(frameId);
      window.clearTimeout(timer);
    };
  }, [parsed, spec.flows, flowIndex, stepIndex, playing, reduced, layout]);

  function selectFlow(index: number) {
    touched.current = true;
    setFlowIndex(index);
    setStepIndex(0);
    setPlaying(true);
  }

  function togglePlay() {
    touched.current = true;
    if (playing) {
      setPlaying(false);
      return;
    }
    if (stepIndex < 0 || done) setStepIndex(0);
    setPlaying(true);
  }

  function selectStep(index: number) {
    touched.current = true;
    setPlaying(false);
    setStepIndex(index);
  }

  const view = spec[layout];
  const nodeState = (id: string): NodeState => {
    if (stepIndex < 0) return "rest";
    if (states.activeNodes.has(id)) return "active";
    if (states.visitedNodes.has(id)) return "visited";
    return "idle";
  };
  const edgeState = (key: string): NodeState => {
    if (stepIndex < 0) return "rest";
    if (states.activeEdges.has(key)) return "active";
    if (states.visitedEdges.has(key)) return "visited";
    return "idle";
  };
  const fault = Boolean(step?.fault);

  return (
    <figure
      className="sd"
      ref={figureRef}
      data-armed={armed || undefined}
      data-drawn={drawn || undefined}
      data-layout={layout}
    >
      <div className="sd-controls">
        <p className="sd-controls-title" id={`${baseId}-flows`}>Run a flow</p>
        <div className="sd-flows" role="group" aria-labelledby={`${baseId}-flows`}>
          {spec.flows.map((item, index) => (
            <button
              aria-pressed={index === flowIndex && stepIndex >= 0}
              className="sd-flow"
              key={item.id}
              onClick={() => selectFlow(index)}
              type="button"
            >
              <span className="sd-flow-dot" aria-hidden="true" />
              {item.name}
            </button>
          ))}
        </div>
        <button className="sd-play" onClick={togglePlay} type="button">
          <Icon name={playing ? "pause" : done ? "replay" : "play"} />
          {playing ? "Pause" : done ? "Replay" : "Play"}
        </button>
      </div>

      <div className="sd-canvas">
        <svg
          viewBox={`0 0 ${view.w} ${view.h}`}
          role="img"
          aria-labelledby={`${baseId}-title ${baseId}-desc`}
          data-fault={fault || undefined}
        >
          <title id={`${baseId}-title`}>{spec.title}</title>
          <desc id={`${baseId}-desc`}>{spec.description}</desc>
          <g className="sd-edges">
            {edges.map((edge, index) => (
              <path
                className="sd-edge"
                d={edge.d}
                data-state={edgeState(edge.key)}
                key={edge.key}
                pathLength={1}
                style={{ "--i": index } as CSSProperties}
              />
            ))}
          </g>
          <g className="sd-trails" aria-hidden="true">
            {edges.map((edge) => (
              <path
                className="sd-trail"
                d={edge.d}
                key={edge.key}
                ref={(element) => {
                  if (element) trailRefs.current.set(edge.key, element);
                  else trailRefs.current.delete(edge.key);
                }}
              />
            ))}
          </g>
          <g className="sd-nodes">
            {spec.nodes.map((node) => (
              <NodeShape key={node.id} node={node} rect={node[layout]} state={nodeState(node.id)} />
            ))}
          </g>
          <g className="sd-packets" aria-hidden="true">
            {Array.from({ length: MAX_PACKETS }, (_, index) => (
              <g
                className="sd-packet"
                key={index}
                opacity="0"
                ref={(element) => {
                  packetRefs.current[index] = element;
                }}
              >
                <circle className="sd-packet-halo" r="12" />
                <circle className="sd-packet-core" r="5.5" />
              </g>
            ))}
          </g>
        </svg>
      </div>

      <figcaption className="sd-caption">
        <ol className="sd-ticks" aria-label={`${flow.name}: steps`}>
          {flow.steps.map((item, index) => (
            <li key={index}>
              <button
                aria-current={index === stepIndex ? "step" : undefined}
                aria-label={`Step ${index + 1}: ${item.text}`}
                className="sd-tick"
                data-fault={item.fault || undefined}
                data-state={stepIndex < 0 ? "todo" : index < stepIndex ? "done" : index === stepIndex ? "current" : "todo"}
                onClick={() => selectStep(index)}
                type="button"
              >
                {index + 1}
              </button>
            </li>
          ))}
        </ol>
        <p className="sd-now" aria-live="polite" data-fault={fault || undefined}>
          {step ? step.text : "Pick a flow to watch a request move through the system."}
        </p>
      </figcaption>
    </figure>
  );
}
