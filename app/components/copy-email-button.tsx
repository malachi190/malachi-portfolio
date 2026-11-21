"use client";

import { useState } from "react";

export default function CopyEmailButton({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      const input = document.createElement("textarea");
      input.value = email;
      input.setAttribute("readonly", "");
      input.style.position = "absolute";
      input.style.left = "-9999px";
      document.body.appendChild(input);
      input.select();
      const copiedToClipboard = document.execCommand("copy");
      input.remove();
      if (!copiedToClipboard) return;
    }

    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  }

  return (
    <button aria-live="polite" className="ghost-link copy-email-button" onClick={copyEmail} type="button">
      {copied ? "COPIED" : "COPY EMAIL"}
    </button>
  );
}
