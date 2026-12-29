"use client";

import { useState } from "react";
import Link from "next/link";
import { services } from "@/content/data";
import { useLeads } from "./AdminShell";
import LeadDetails from "./LeadDetails";
import Stats from "./Stats";

const card = "overflow-hidden rounded-[18px] border border-line bg-white";
const cardTitle = "font-sans text-[16px] font-semibold tracking-normal";

/* Summary of the leads: totals, the latest few, and what people ask for. */
export default function Dashboard() {
  const { leads } = useLeads();
  const [openId, setOpenId] = useState(null);
  const openLead = leads.find((l) => l.id === openId); // none once it is deleted

  const unsure = leads.filter((l) => l.service === "Not sure yet").length;
  const byService = [...services.map((s) => [s.title, leads.filter((l) => l.service === s.title).length]), ...(unsure ? [["Not sure yet", unsure]] : [])];

  return (
    <>
      <Stats />

      <div className="grid items-start gap-5 xl:grid-cols-[1.8fr_1fr]">
        <section className={card}>
          <div className="flex items-center justify-between gap-4 border-b border-line px-5 py-2">
            <h2 className={cardTitle}>Latest leads</h2>
            <Link href="/admin/leads/" className="flex h-11 items-center text-sm font-medium underline underline-offset-4 hover:text-accent-dark">See all leads</Link>
          </div>
          <ul>
            {leads.slice(0, 5).map((l) => (
              <li key={l.id} className="border-b border-line last:border-0">
                <button type="button" onClick={() => setOpenId(l.id)} className="flex w-full items-center justify-between gap-4 px-5 py-3.5 text-left text-[15px] transition-colors hover:bg-bg">
                  <span className="min-w-0">
                    <span className="block font-medium wrap-anywhere">{l.name}</span>
                    <span className="block text-sm text-muted">{l.service}, {l.received}</span>
                  </span>
                  <span className={`shrink-0 rounded-full px-3 py-1 text-[13px] font-medium ${l.status === "New" ? "bg-accent-pale/60" : "bg-bg"}`}>{l.status}</span>
                </button>
              </li>
            ))}
          </ul>
          {!leads.length && <p className="px-6 py-14 text-center text-[15px] text-muted">No leads yet. Enquiries from the website will show here.</p>}
        </section>

        <section className={card}>
          <h2 className={`${cardTitle} flex min-h-[61px] items-center border-b border-line px-5`}>Leads by service</h2>
          <dl>
            {byService.map(([name, n]) => (
              <div key={name} className="flex items-center justify-between border-b border-line px-5 py-3 text-[15px] last:border-0">
                <dt>{name}</dt>
                <dd className="font-medium tabular-nums">{n}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>

      {openLead && <LeadDetails lead={openLead} onClose={() => setOpenId(null)} />}
    </>
  );
}
