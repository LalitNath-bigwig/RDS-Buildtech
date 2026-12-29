"use client";

import { useRef, useState } from "react";
import { services } from "@/content/data";
import { EyeIcon } from "@/components/ui/Icons";
import { useLeads } from "./AdminShell";
import DeleteLead from "./DeleteLead";
import LeadDetails, { Status, field } from "./LeadDetails";
import Stats from "./Stats";
import { statuses } from "@/lib/lead-options";

const columns = "xl:grid-cols-[1.4fr_1fr_1.1fr_0.9fr_108px_88px]";

const PER_PAGE = 10;

/* Every lead, with status and service filters, 10 to a page. */
export default function Leads() {
  const { leads, refresh } = useLeads();
  const [view, setView] = useState(""); // a status, or "" for all
  const [search, setSearch] = useState("");
  const [service, setService] = useState("");
  const [openId, setOpenId] = useState(null);
  const openLead = leads.find((l) => l.id === openId); // none once it is deleted
  const [page, setPage] = useState(1);
  const [refreshing, setRefreshing] = useState(false);
  const top = useRef(null);

  const q = search.trim().toLowerCase();
  const shown = leads.filter((l) =>
    (!view || l.status === view) &&
    (!service || l.service === service) &&
    (!q || `${l.name} ${l.phone} ${l.location}`.toLowerCase().includes(q))
  );

  const pages = Math.max(1, Math.ceil(shown.length / PER_PAGE));
  const current = Math.min(page, pages); // the list can get shorter while a later page is open
  const start = (current - 1) * PER_PAGE;
  const rows = shown.slice(start, start + PER_PAGE);

  // Changing a filter goes back to the first page.
  const filter = (set, value) => { set(value); setPage(1); };

  const goTo = (n) => {
    setPage(n);
    top.current.scrollIntoView({ block: "start" });
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await refresh();
    setRefreshing(false);
  };

  return (
    <>
      <Stats />
      <section ref={top} className="scroll-mt-[84px] overflow-hidden rounded-[18px] border border-line bg-white" aria-label="Leads">
        <p className="sr-only" role="status">{shown.length} {shown.length === 1 ? "lead" : "leads"} shown</p>
        <div className="grid grid-cols-2 gap-3 border-b border-line px-5 py-4 sm:flex sm:flex-wrap">
          <input type="search" value={search} onChange={(e) => filter(setSearch, e.target.value)} aria-label="Search leads" placeholder="Search name, phone or location" className={`${field} col-span-2 min-w-0 sm:flex-1 sm:max-lg:basis-full`} />
          <select value={view} onChange={(e) => filter(setView, e.target.value)} aria-label="Filter by status" className={field}>
            <option value="">All statuses</option>
            {statuses.map((s) => <option key={s}>{s}</option>)}
          </select>
          <select value={service} onChange={(e) => filter(setService, e.target.value)} aria-label="Filter by service" className={field}>
            <option value="">All services</option>
            {services.map((s) => <option key={s.id}>{s.title}</option>)}
            <option>Not sure yet</option>
          </select>
          <button type="button" onClick={onRefresh} disabled={refreshing} className="btn btn-line h-11! disabled:opacity-60 max-sm:col-span-2 max-sm:w-full">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={refreshing ? "animate-spin motion-reduce:animate-none" : ""}><path d="M20 11a8 8 0 1 0-2.3 6.3M20 5v6h-6" /></svg>
            Refresh
          </button>
        </div>
        {/* One row per lead on wide screens, one block per lead below that */}
        <div aria-hidden="true" className={`grid gap-5 border-b border-line bg-bg px-5 py-3 text-[13px] font-medium text-muted max-xl:hidden ${columns}`}>
          <span>Contact</span><span>Service</span><span>Property</span><span>Received</span><span>Status</span><span />
        </div>
        <ul>
          {rows.map((l) => (
            <li key={l.id} className={`grid gap-x-5 gap-y-2 border-b border-line px-5 py-4 text-[15px] last:border-0 sm:max-xl:grid-cols-2 xl:items-center xl:py-3.5 ${columns}`}>
              <div className="min-w-0">
                <p className="font-medium wrap-anywhere">{l.name}</p>
                <p className="text-sm text-muted">{l.phone}</p>
              </div>
              <Cell label="Service">{l.service}</Cell>
              <Cell label="Property">{[l.location, l.plotSize].filter(Boolean).join(", ")}</Cell>
              <Cell label="Received">{l.received}</Cell>
              <Status lead={l} />
              <div className="flex gap-2">
                <button type="button" onClick={() => setOpenId(l.id)} aria-label={`View ${l.name}`} title="View details" className="btn btn-line sm:w-11 sm:px-0 md:w-10 max-sm:flex-1"><EyeIcon /><span className="sm:hidden">View</span></button>
                <DeleteLead lead={l} className="w-11 px-0! md:w-10" />
              </div>
            </li>
          ))}
        </ul>
        {!shown.length && (
          <p className="px-6 py-14 text-center text-[15px] text-muted">
            {!leads.length ? "No leads yet. Enquiries from the website will show here." : "No leads match. Try a different search or filter."}
          </p>
        )}
        {shown.length > 0 && (
          <nav aria-label="Pages" className="flex flex-wrap items-center justify-between gap-3 border-t border-line px-5 py-3.5 text-sm">
            <p className="text-muted tabular-nums">{start + 1} to {start + rows.length} of {shown.length}</p>
            {pages > 1 && (
              <div className="flex items-center gap-3">
                <button type="button" onClick={() => goTo(current - 1)} disabled={current === 1} className="btn btn-line disabled:pointer-events-none disabled:opacity-40">Previous</button>
                <span className="tabular-nums">Page {current} of {pages}</span>
                <button type="button" onClick={() => goTo(current + 1)} disabled={current === pages} className="btn btn-line disabled:pointer-events-none disabled:opacity-40">Next</button>
              </div>
            )}
          </nav>
        )}
      </section>
      {openLead && <LeadDetails lead={openLead} onClose={() => setOpenId(null)} />}
    </>
  );
}

/* A value with its column name in front on small screens. Empty ones are hidden on phones. */
function Cell({ label, children }) {
  return (
    <p className={`min-w-0 wrap-anywhere ${children ? "" : "max-sm:hidden"}`}>
      <span className="mr-2 text-muted xl:sr-only">{label}</span>
      {children || <span className="text-muted">Not given</span>}
    </p>
  );
}
