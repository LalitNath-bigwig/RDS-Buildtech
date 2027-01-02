"use client";

import { useEffect, useState } from "react";

/** "In this guide": links to the headings of an article, with the one being read marked. */
export default function GuideNav({ items }) {
  const [active, setActive] = useState(null);

  useEffect(() => {
    const update = () => {
      // The last heading that has reached the area under the navbar
      const passed = items.filter((i) => document.getElementById(i.id)?.getBoundingClientRect().top <= 130);
      setActive(passed.at(-1)?.id ?? null);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [items]);

  return (
    <nav aria-labelledby="guide-nav-title">
      <h2 id="guide-nav-title" className="text-[22px] leading-tight">In this guide</h2>
      <ul className="mt-3 border-l border-line">
        {items.map((i) => (
          <li key={i.id}>
            <a
              href={`#${i.id}`}
              aria-current={active === i.id ? "location" : undefined}
              className="-ml-px block border-l-2 border-transparent py-1.5 pl-4 text-sm leading-snug text-muted transition-colors hover:text-ink aria-[current]:border-accent-dark aria-[current]:text-ink"
            >
              {i.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
