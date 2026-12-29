"use client";

import { useEffect, useRef } from "react";
import { PhoneIcon, WhatsAppIcon } from "@/components/ui/Icons";
import { useLeads } from "./AdminShell";
import DeleteLead from "./DeleteLead";
import { statuses } from "@/lib/lead-options";

/* Number for a WhatsApp link: 10-digit numbers are taken as Indian. */
const waNumber = (phone) => {
  const digits = phone.replace(/\D/g, "").replace(/^0+/, "");
  return digits.length === 10 ? `91${digits}` : digits;
};

export const field = "h-11 rounded-[12px] border border-line bg-white px-3.5 text-base outline-none focus:border-accent focus:ring-4 focus:ring-accent/15 md:text-[15px]";

/* Status picker, used in the table and in the details. */
export function Status({ lead }) {
  const { update } = useLeads();
  return (
    <select value={lead.status} onChange={(e) => update(lead.id, e.target.value)} aria-label={`Status of ${lead.name}`} className={`h-11 w-[132px] rounded-[10px] border px-2 text-base outline-none focus:border-accent focus:ring-4 focus:ring-accent/15 md:h-8 md:w-[108px] md:text-[13px] ${lead.status === "New" ? "border-accent bg-accent-pale/40 font-medium" : "border-line bg-white"}`}>
      {statuses.map((s) => <option key={s}>{s}</option>)}
    </select>
  );
}

/* Everything from the form, in a panel on the right. */
export default function LeadDetails({ lead, onClose }) {
  const ref = useRef(null);
  const { error } = useLeads();
  useEffect(() => { ref.current.showModal(); }, []);
  const rows = [["Phone", lead.phone], ["Email", lead.email && <a href={`mailto:${lead.email}`} className="underline underline-offset-4">{lead.email}</a>], ["Service", lead.service], ["Location", lead.location], ["Plot size", lead.plotSize], ["Source", lead.source], ["Received", lead.received], ["Message", lead.message]];

  return (
    <dialog
      ref={ref}
      aria-labelledby="lead-name"
      onClose={(e) => { if (e.target === ref.current) onClose(); }} // not when the delete box inside closes
      onClick={(e) => { if (e.target === ref.current) ref.current.close(); }}
      className="fixed inset-y-0 right-0 left-auto m-0 h-dvh max-h-none w-[min(440px,100vw)] max-w-none bg-white text-ink backdrop:bg-ink/60"
    >
      <div className="flex min-h-full flex-col p-6">
        <div className="flex items-start justify-between gap-4">
          <h2 id="lead-name" className="text-[28px] leading-tight wrap-anywhere">{lead.name}</h2>
          <button type="button" onClick={() => ref.current.close()} aria-label="Close" className="grid size-11 shrink-0 place-items-center rounded-full bg-bg transition-colors hover:bg-sand">
            <svg width="16" height="16" viewBox="0 0 16 16" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="m3 3 10 10M13 3 3 13" /></svg>
          </button>
        </div>
        <div className="mt-5">
          <p className="mb-1.5 text-sm text-muted">Status</p>
          <Status lead={lead} />
          <p className="mt-2 text-sm text-red-700 empty:hidden">{error}</p>
        </div>
        <dl className="mt-5 text-[15px]">
          {rows.map(([k, v]) => (
            <div key={k} className="grid grid-cols-[100px_1fr] gap-4 border-t border-line py-3">
              <dt className="text-muted">{k}</dt>
              <dd className="min-w-0 whitespace-pre-line wrap-anywhere">{v || <span className="text-muted">Not given</span>}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-auto pt-6">
          <div className="flex flex-wrap gap-3">
            <a href={`tel:${lead.phone.replace(/[^\d+]/g, "")}`} className="btn btn-dark"><PhoneIcon size={16} /> Call</a>
            <a href={`https://wa.me/${waNumber(lead.phone)}`} target="_blank" rel="noopener" className="btn btn-wa"><WhatsAppIcon size={16} /> WhatsApp</a>
            <DeleteLead lead={lead}>Delete</DeleteLead>
          </div>
        </div>
      </div>
    </dialog>
  );
}
