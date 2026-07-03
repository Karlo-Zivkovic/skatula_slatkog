"use client";

import { useState } from "react";
import { useLocale } from "next-intl";

export default function AboutText({ paragraphs }: { paragraphs: string[] }) {
  const [expanded, setExpanded] = useState(false);
  const locale = useLocale();
  const hr = locale === "hr";

  const [first, ...rest] = paragraphs;

  return (
    <div className="space-y-4 text-brown-light leading-relaxed text-base md:text-lg">
      <p>{first}</p>

      {/* On md+ always show all; on mobile toggle */}
      <div className={`space-y-4 ${expanded ? "block" : "hidden"} md:block`}>
        {rest.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </div>

      <button
        onClick={() => setExpanded((e) => !e)}
        className="md:hidden text-gold text-sm uppercase tracking-widest hover:text-brown transition-colors"
      >
        {expanded
          ? (hr ? "Prikaži manje ↑" : "Show less ↑")
          : (hr ? "Pročitaj više →" : "Read more →")}
      </button>
    </div>
  );
}
