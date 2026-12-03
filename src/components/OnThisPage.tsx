"use client";
import { useEffect, useState } from "react";

// The "On this page" list. On wide screens it sits beside the guide and stays
// in view, highlighting the section you are reading.
export default function OnThisPage({ toc }: { toc: { id: string; text: string }[] }) {
  const [active, setActive] = useState<string | null>(null);
  useEffect(() => {
    const heads = toc.map(t => document.getElementById(t.id)).filter((h): h is HTMLElement => !!h);
    const onScroll = () => {
      let cur: string | null = null;
      for (const h of heads) if (h.getBoundingClientRect().top < 140) cur = h.id;
      setActive(cur);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [toc]);
  return (
    <nav className="onpage" aria-label="On this page">
      <p>On this page</p>
      <ol>
        {toc.map(t => (
          <li key={t.id}>
            <a href={`#${t.id}`} aria-current={active === t.id ? "location" : undefined}>{t.text}</a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
