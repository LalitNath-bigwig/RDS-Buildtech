"use client";

import Link from "next/link";
import { useState } from "react";
import { catHref, projectFilters } from "@/content/data";

/* Project cards, all one size, with optional category filters. Details appear only when filled in. */
export default function ProjectGrid({ items, filters = false }) {
  const [filter, setFilter] = useState("All");
  const list = items.filter((p) => filter === "All" || p.cat === filter);

  return (
    <>
      {filters && (
        <div className="mb-9 flex flex-wrap gap-2" role="group" aria-label="Filter projects by service">
          {projectFilters.map((f) => (
            <button
              key={f}
              type="button"
              aria-pressed={filter === f}
              onClick={() => setFilter(f)}
              className={`rounded-full px-5 py-2.5 text-sm transition-colors ${filter === f ? "bg-ink text-white" : "bg-white hover:bg-sand"}`}
            >
              {f}
            </button>
          ))}
        </div>
      )}
      <div className="grid gap-x-5 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((p) => {
          const facts = [p.location, p.plotSize, p.scope, p.status].filter(Boolean);
          return (
            <article key={p.title} className="flex flex-col">
              <div className="media aspect-[4/3]">
                <img src={p.img} alt={p.title} loading="lazy" />
              </div>
              <div className="flex items-baseline justify-between gap-3 px-1 pt-4">
                <h3 className="font-serif text-[24px] leading-tight">{p.title}</h3>
                <Link href={catHref(p.cat)} className="shrink-0 py-1 text-sm text-muted underline decoration-ink/25 underline-offset-4 transition-colors hover:text-accent-dark">{p.cat}</Link>
              </div>
              {facts.length > 0 && <p className="px-1 pt-1 text-sm text-muted">{facts.join(", ")}</p>}
            </article>
          );
        })}
      </div>
    </>
  );
}
