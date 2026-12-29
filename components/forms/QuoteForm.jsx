"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { company, services, waLink } from "@/content/data";
import { Arrow } from "@/components/ui/Arrow";
import { CheckIcon, WhatsAppIcon } from "@/components/ui/Icons";

// 16px text on phones stops iOS zooming in when a field is tapped.
const base =
  "w-full rounded-[12px] border border-line bg-bg px-3.5 text-base text-ink outline-none transition focus:border-accent focus:ring-4 focus:ring-accent/15 md:text-[15px]";
const field = `${base} h-11`;
const label = "flex flex-col gap-1 text-[13px] font-medium text-muted";

// "/" is "Home", "/service/interior-design/" is "Interior Design".
const pageName = (path) => {
  const last = path.split("/").filter(Boolean).at(-1) || "home";
  return last.slice(0, 80).replaceAll("-", " ").replace(/\b\w/g, (letter) => letter.toUpperCase());
};

/*
  Two states: the form, then a success message.
  The enquiry is saved through /api/leads and shows in the admin. The success
  message appears only once it has been saved.
  Pass `service` to pre-select one; a ?service=… link does the same.
  `plain` (home) leaves out the heading, the email link and "Not sure yet".
  `popup` is the LeadPopup version: same fields as home, some side by side on phones.
  `onDone` closes the popup from the success message.
*/
export default function QuoteForm({ service: initial = "", popup = false, plain = false, onDone }) {
  const [sent, setSent] = useState(null); // { name, phone, service, height } once submitted
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const title = useRef(null);
  const [service, setService] = useState(initial);
  const source = `${pageName(usePathname())} ${popup ? "popup" : "page"}`; // shown in the admin

  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get("service");
    if (q && services.some((x) => x.title === q)) setService(q);
  }, []);

  // Move focus to the message, so it is read out and stays on screen.
  useEffect(() => {
    if (sent) title.current.focus();
  }, [sent]);

  const onSubmit = async (e) => {
    e.preventDefault();
    if (busy) return;
    const f = Object.fromEntries(new FormData(e.currentTarget));
    // Keep the form's height, so the card does not jump when it changes.
    const height = e.currentTarget.offsetHeight;
    setBusy(true);
    setError("");
    try {
      const res = await fetch("/api/leads/", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(f) });
      if (res.ok) setSent({ ...f, name: f.name.trim(), height });
      else setError((await res.json()).error);
    } catch {
      setError("Your enquiry was not sent.");
    }
    setBusy(false);
  };

  const card = popup ? "p-5 sm:p-8" : "rounded-[var(--radius-card)] bg-white p-5 sm:p-7";

  const wide = popup ? `${label} max-sm:col-span-2` : label;

  if (sent) {
    const about = services.some((s) => s.title === sent.service) ? ` about ${sent.service.toLowerCase()}` : "";
    return (
      <div className={`${card} flex flex-col items-start justify-center`} style={{ minHeight: sent.height }}>
        <span className="grid size-14 place-items-center rounded-full bg-ink text-accent-light"><CheckIcon size={24} /></span>
        <h2 ref={title} tabIndex={-1} id={popup ? "lead-title" : undefined} className="mt-5 max-w-full text-[28px] leading-tight wrap-anywhere outline-none">Thank you, {sent.name}</h2>
        <p className="mt-2 max-w-[40ch] text-[15px] leading-relaxed text-muted">
          We have your enquiry{about}. We will call you on <span className="font-medium wrap-anywhere text-ink">{sent.phone}</span> to discuss it.
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
          <button type="button" onClick={onDone || (() => setSent(null))} className="pill pill-dark">
            {onDone ? "Done" : "Send another enquiry"}
            <span className="pill-icon"><Arrow size={14} /></span>
          </button>
          <a href={waLink(`Hi RDS Buildtech, I am ${sent.name}. I just sent an enquiry${about}.`)} target="_blank" rel="noopener" className="flex min-h-11 items-center gap-2 text-sm text-ink underline underline-offset-4"><WhatsAppIcon size={16} /> Chat on WhatsApp</a>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} aria-label={plain ? "Enquiry form" : undefined} className={card}>
      {!plain && <>
      <h2 id={popup ? "lead-title" : undefined} className={popup ? "pr-12 text-[28px] leading-tight" : "text-[24px] leading-tight"}>Get a free quote</h2>
      <p className="mt-1 mb-5 text-sm text-muted">Share the basics and we will get back to you to discuss the rest.</p>
      </>}
      <div className={`grid gap-3 ${popup ? "grid-cols-2" : "sm:grid-cols-2"}`}>
        <label className={label}>Name<input name="name" autoComplete="name" required className={field} /></label>
        <label className={label}>Phone<input name="phone" type="tel" inputMode="tel" autoComplete="tel" minLength={10} required className={field} /></label>
        <label className={wide}>Email Address<input name="email" type="email" autoComplete="email" placeholder="Optional" className={field} /></label>
        <label className={label}>Property Location<input name="location" placeholder="Optional" className={field} /></label>
        <label className={label}>Plot Size<input name="plotSize" placeholder="Optional" className={field} /></label>
        <label className={wide}>
          Service Required
          <span className="relative">
            <select name="service" aria-label="Service Required" required value={service} onChange={(e) => setService(e.target.value)} className={`${field} appearance-none pr-10`}>
              <option value="" disabled>Select a service</option>
              {services.map((s) => <option key={s.id}>{s.title}</option>)}
              {!plain && !popup && <option>Not sure yet</option>}
            </select>
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true" className="pointer-events-none absolute top-1/2 right-4 -translate-y-1/2 text-ink">
              <path d="m2.5 4.5 3.5 3.5 3.5-3.5" />
            </svg>
          </span>
        </label>
        <label className={`${label} ${popup ? "col-span-2" : "sm:col-span-2"}`}>
          Message
          <textarea name="message" maxLength={3000} rows={popup ? 2 : 3} placeholder="Optional" className={`${base} resize-y py-2.5 leading-snug`} />
        </label>
      </div>
      <input type="hidden" name="source" value={source} />
      {/* Only bots fill this in; the API ignores those enquiries. */}
      <input name="hp_field" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      {error && (
        <p role="alert" className="mt-4 text-sm text-red-700">
          {error} You can also call us on <a href={company.phoneHref} className="font-medium whitespace-nowrap underline underline-offset-4">{company.phone}</a>.
        </p>
      )}
      <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
        <button type="submit" disabled={busy} className="pill pill-dark disabled:opacity-60">
          {busy ? "Sending…" : "Request a Call Back"}
          <span className="pill-icon"><Arrow size={14} /></span>
        </button>
        {!plain && <p className="text-sm text-muted">or <a href={`mailto:${company.email}`} className="text-ink underline underline-offset-4">email us</a></p>}
      </div>
    </form>
  );
}
