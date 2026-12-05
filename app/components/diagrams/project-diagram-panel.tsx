"use client";

import { useEffect, useState, type ReactNode } from "react";

type ProjectDiagramPanelProps = {
  children: ReactNode;
  label: string;
  desktopViewBox: string;
  mobileViewBox: string;
  desktopPaths: string[];
  mobilePaths: string[];
  desktopKeyPoints?: string;
  desktopKeyTimes?: string;
  mobileKeyPoints?: string;
  mobileKeyTimes?: string;
  motionDuration?: string;
};

export default function ProjectDiagramPanel({
  children,
  label,
  desktopViewBox,
  mobileViewBox,
  desktopPaths,
  mobilePaths,
  desktopKeyPoints,
  desktopKeyTimes,
  mobileKeyPoints,
  mobileKeyTimes,
  motionDuration = "1.1s",
}: ProjectDiagramPanelProps) {
  const [run, setRun] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setReducedMotion(preference.matches);
    updatePreference();
    preference.addEventListener("change", updatePreference);
    return () => preference.removeEventListener("change", updatePreference);
  }, []);

  const triggerFlow = () => setRun((current) => current + 1);
  const desktopPath = desktopPaths[(run - 1) % desktopPaths.length];
  const mobilePath = mobilePaths[(run - 1) % mobilePaths.length];

  return (
    <div
      className="project-diagram-panel project-diagram-interactive"
      tabIndex={0}
      role="group"
      aria-label={`${label} Hover or focus to trace the flow.`}
      onPointerEnter={triggerFlow}
      onFocus={triggerFlow}
    >
      <div className="project-diagram-content">
        {children}
        {!reducedMotion && run > 0 && (
          <>
            <svg className="project-diagram-motion project-diagram-motion-wide" viewBox={desktopViewBox} width="100%" aria-hidden="true">
              <circle className="project-diagram-packet" r="5">
                <animateMotion
                  key={`wide-${run}`}
                  path={desktopPath}
                  begin="0s"
                  dur={motionDuration}
                  fill="freeze"
                  keyPoints={desktopKeyPoints}
                  keyTimes={desktopKeyTimes}
                  calcMode={desktopKeyPoints ? "linear" : undefined}
                />
              </circle>
            </svg>
            <svg className="project-diagram-motion project-diagram-motion-narrow" viewBox={mobileViewBox} width="100%" aria-hidden="true">
              <circle className="project-diagram-packet" r="5">
                <animateMotion
                  key={`narrow-${run}`}
                  path={mobilePath}
                  begin="0s"
                  dur={motionDuration}
                  fill="freeze"
                  keyPoints={mobileKeyPoints}
                  keyTimes={mobileKeyTimes}
                  calcMode={mobileKeyPoints ? "linear" : undefined}
                />
              </circle>
            </svg>
          </>
        )}
      </div>
    </div>
  );
}
