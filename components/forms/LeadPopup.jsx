"use client";

import { useEffect, useRef, useState } from "react";
import { services, serviceHref } from "@/content/data";
import QuoteForm from "./QuoteForm";

/*
  Enquiry form in a popup, with the same fields as the home page form. Any link that points to a form (#quote or
  #contact) opens it, so a new CTA only needs the usual href. Without
  JavaScript, or in a new tab, the link still goes to the form on the page.
*/
export default function LeadPopup() {
  const ref = useRef(null);
  const [lead, setLead] = useState(null); // { service } while open

  useEffect(() => {
    const onClick = (e) => {
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = e.target.closest?.("a[href]");
      if (!a || a.origin !== window.location.origin || !["#quote", "#contact"].includes(a.hash)) return;
      e.preventDefault(); // next/link skips navigation once this is set
      const here = services.find((s) => window.location.pathname.startsWith(serviceHref(s)));
      setLead({ service: here?.title || "" });
    };
    window.addEventListener("click", onClick, true);
    return () => window.removeEventListener("click", onClick, true);
  }, []);

  useEffect(() => {
    if (!lead) return;
    const d = ref.current;
    d.showModal();
    // On touch screens focus the popup itself, so the keyboard does not cover it.
    (window.matchMedia("(pointer: fine)").matches ? d.querySelector("input") : d).focus();
    const bar = window.innerWidth - document.documentElement.clientWidth;
    document.documentElement.style.overflow = "hidden";
    document.body.style.paddingRight = `${bar}px`;
    return () => {
      document.documentElement.style.overflow = "";
      document.body.style.paddingRight = "";
    };
  }, [lead]);

  const close = () => ref.current.close();

  return (
    <dialog
      ref={ref}
      tabIndex={-1}
      aria-labelledby="lead-title"
      onClose={() => setLead(null)}
      onPointerDown={(e) => { if (e.target === ref.current) close(); }}
      className="lead-popup m-auto max-h-[calc(100dvh-24px)] w-[min(940px,calc(100%-24px))] max-w-none overflow-y-auto overscroll-contain rounded-[var(--radius-card)] bg-white text-ink outline-none backdrop:bg-ink/65"
    >
      {lead && (
        <div className="relative grid md:grid-cols-[0.65fr_1fr]">
          <div className="relative m-3 mr-0 overflow-hidden rounded-[18px] bg-sand max-md:hidden">
            <img src="/images/hero.jpg" alt="" className="absolute inset-0 size-full object-cover" />
          </div>
          <QuoteForm popup service={lead.service} onDone={close} />
          <button type="button" onClick={close} aria-label="Close" className="absolute top-3 right-3 grid size-11 place-items-center rounded-full bg-bg transition-colors hover:bg-sand">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="m3 3 10 10M13 3 3 13" /></svg>
          </button>
        </div>
      )}
    </dialog>
  );
}
