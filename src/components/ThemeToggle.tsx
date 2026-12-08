"use client";
import { useSyncExternalStore } from "react";

// Switches between the dark and light themes and remembers the choice.
// The inline script in layout.tsx applies the saved theme before first paint.
// Read the theme from <html data-theme>, and re-render whenever it changes.
function subscribe(onChange: () => void) {
  const o = new MutationObserver(onChange);
  o.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => o.disconnect();
}
const current = () => (document.documentElement.dataset.theme === "light" ? "light" : "dark");
const onServer = () => null;

export default function ThemeToggle() {
  const theme = useSyncExternalStore(subscribe, current, onServer);
  function flip() {
    const next = theme === "light" ? "dark" : "light";
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem("theme", next); } catch {}
  }
  const label = theme === "light" ? "Switch to dark mode" : "Switch to light mode";
  return (
    <button type="button" className="theme-toggle" onClick={flip} aria-label={label} title={label}>
      {theme === "light" ? (
        <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="currentColor" d="M21 14.5A9 9 0 0 1 9.5 3a.75.75 0 0 0-1-.9A10.5 10.5 0 1 0 21.9 15.5a.75.75 0 0 0-.9-1z" /></svg>
      ) : (
        <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><circle cx="12" cy="12" r="4.5" fill="currentColor" /><g stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8" /></g></svg>
      )}
    </button>
  );
}
