export type IconName =
  | "arrow-up-right"
  | "arrow-down"
  | "copy"
  | "check"
  | "download"
  | "github"
  | "linkedin"
  | "briefcase"
  | "play"
  | "pause"
  | "replay"
  | "notes";

export default function Icon({ name }: { name: IconName }) {
  const common = {
    "aria-hidden": true as const,
    fill: "none",
    height: 18,
    stroke: "currentColor",
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    strokeWidth: 1.8,
    viewBox: "0 0 24 24",
    width: 18,
  };

  if (name === "arrow-up-right") {
    return <svg {...common}><path d="M7 17 17 7M7 7h10v10" /></svg>;
  }

  if (name === "arrow-down") {
    return <svg {...common}><path d="M12 4v15m-6-6 6 6 6-6" /></svg>;
  }

  if (name === "copy") {
    return <svg {...common}><rect x="8" y="8" width="12" height="12" rx="2" /><path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3" /></svg>;
  }

  if (name === "check") {
    return <svg {...common}><path d="m5 12.5 4.5 4.5L19 7.5" /></svg>;
  }

  if (name === "play") {
    return <svg {...common} fill="currentColor" stroke="none"><path d="M8 5.5v13a1 1 0 0 0 1.52.85l10.4-6.5a1 1 0 0 0 0-1.7L9.52 4.65A1 1 0 0 0 8 5.5Z" /></svg>;
  }

  if (name === "pause") {
    return <svg {...common} fill="currentColor" stroke="none"><rect x="6.5" y="5" width="4" height="14" rx="1" /><rect x="13.5" y="5" width="4" height="14" rx="1" /></svg>;
  }

  if (name === "replay") {
    return <svg {...common}><path d="M4 12a8 8 0 1 0 2.35-5.66M4 4.5v4h4" /></svg>;
  }

  if (name === "notes") {
    return <svg {...common}><path d="M6 3h9l4 4v14H6zM14 3v5h5M9.5 12.5h6M9.5 16.5h6" /></svg>;
  }

  if (name === "download") {
    return <svg {...common}><path d="M12 3v12m-5-5 5 5 5-5M5 21h14" /></svg>;
  }

  if (name === "briefcase") {
    return <svg {...common}><rect x="3" y="7" width="18" height="14" rx="2" /><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12h18m-11 0v2h4v-2" /></svg>;
  }

  if (name === "github") {
    return <svg {...common} fill="currentColor" stroke="none"><path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.12c-3.1.68-3.76-1.32-3.76-1.32-.5-1.29-1.23-1.63-1.23-1.63-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15.99 1.7 2.6 1.21 3.23.92.1-.72.39-1.21.71-1.49-2.48-.28-5.09-1.24-5.09-5.52 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.06 1.15a10.6 10.6 0 0 1 5.57 0c2.12-1.44 3.05-1.15 3.05-1.15.61 1.54.23 2.68.12 2.96.72.78 1.14 1.78 1.14 3.01 0 4.29-2.62 5.23-5.11 5.51.4.35.75 1.03.75 2.08v3.09c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" /></svg>;
  }

  return <svg {...common} fill="currentColor" stroke="none"><path d="M20.45 20.45h-3.56v-5.58c0-1.33-.03-3.03-1.85-3.03-1.85 0-2.13 1.45-2.13 2.93v5.68H9.35V8.99h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.61 0 4.28 2.37 4.28 5.45v6.3ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12Zm1.78 13.02H3.56V8.99h3.56v11.46ZM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56c0 .95.79 1.72 1.77 1.72h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0Z" /></svg>;
}
