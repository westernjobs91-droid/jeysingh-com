"use client";
import { useState } from "react";

// Copies the typed commands of a terminal block. Falls back to a hidden
// textarea where the Clipboard API is not available.
export default function CopyButton({ text }: { text: string }) {
  const [done, setDone] = useState(false);
  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const t = document.createElement("textarea");
      t.value = text;
      t.setAttribute("readonly", "");
      t.style.position = "fixed";
      t.style.opacity = "0";
      document.body.appendChild(t);
      t.select();
      document.execCommand("copy");
      t.remove();
    }
    setDone(true);
    setTimeout(() => setDone(false), 1600);
  }
  return (
    <button type="button" className="copy-btn" onClick={copy} aria-label={done ? "Copied" : "Copy command"}>
      {done ? "Copied" : "Copy"}
    </button>
  );
}
