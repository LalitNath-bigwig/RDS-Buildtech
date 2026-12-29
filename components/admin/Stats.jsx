"use client";

import { useLeads } from "./AdminShell";

/* The four totals, shown on the Dashboard and above the leads table. */
export default function Stats() {
  const { leads } = useLeads();
  const count = (...s) => leads.filter((l) => s.includes(l.status)).length;
  const stats = [
    ["Total leads", leads.length],
    ["New", count("New")],
    ["In progress", count("Contacted", "Site visit", "Quoted")],
    ["Closed", count("Closed")],
  ];

  return (
    <dl className="mb-5 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-5">
      {stats.map(([label, n]) => (
        <div key={label} className="flex flex-col-reverse justify-end rounded-[18px] border border-line bg-white px-5 py-4">
          <dt className="mt-1 text-sm text-muted">{label}</dt>
          <dd className={`text-[28px] leading-none font-semibold tabular-nums ${label === "New" ? "text-accent" : ""}`}>{n}</dd>
        </div>
      ))}
    </dl>
  );
}
