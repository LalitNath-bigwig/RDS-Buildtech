"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo from "./Logo";
import LocationMenu from "./LocationMenu";
import { Arrow } from "@/components/ui/Arrow";
import { ChevronIcon, PhoneIcon, PlusIcon, WhatsAppIcon } from "@/components/ui/Icons";
import { company, nav, services, serviceHref, waLink } from "@/content/data";
import { cities } from "@/content/cities";

// Collaboration is the main service: it leads the Services menu on desktop and mobile.
const lead = services.find((s) => s.id === "collaboration");
const leadLine = "You bring the land, we build. The floors are shared on terms agreed in writing.";
const others = services.filter((s) => s !== lead);

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false); // mobile menu
  const [drop, setDrop] = useState(false); // desktop services list
  const [scrolled, setScrolled] = useState(false);
  const hovering = useRef(false);
  const leaveTimer = useRef(null);
  const dropRef = useRef(null);
  const menuBtn = useRef(null);
  const dropBtn = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  useEffect(() => {
    if (!open && !drop) return;
    const onKey = (e) => {
      if (e.key !== "Escape") return;
      (open ? menuBtn : dropBtn).current?.focus();
      setOpen(false);
      setDrop(false);
    };
    const onDown = (e) => { if (!dropRef.current?.contains(e.target)) setDrop(false); };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [open, drop]);

  useEffect(() => () => clearTimeout(leaveTimer.current), []);

  const close = () => { setOpen(false); setDrop(false); };
  const active = (l) => l.services ? services.some((s) => pathname === serviceHref(s)) : pathname.startsWith(l.href);
  const item = (on) => `rounded-full px-4 py-2 transition-colors hover:bg-sand ${on ? "bg-sand" : ""}`;

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 pt-3">
        <div
          className={`wrap relative flex h-[60px] items-center justify-between gap-6 rounded-full border bg-white py-0 pr-2.5 pl-1.5 transition-shadow duration-300 max-sm:mx-3 max-sm:w-auto max-sm:px-2 max-sm:pl-1.5 ${
            scrolled && !open ? "border-line shadow-[0_8px_30px_rgba(0,0,0,0.08)]" : "border-line/60"
          }`}
          style={{ maxWidth: "min(1408px, calc(100% - 24px))" }}
        >
          <Link href="/" aria-label="RDS Buildtech home" onClick={close}><Logo /></Link>

          <nav className="hidden items-center gap-1 text-sm font-medium lg:flex" aria-label="Primary">
            {nav.map((l) =>
              l.services ? (
                <div
                  key={l.href}
                  ref={dropRef}
                  onPointerEnter={(e) => {
                    if (e.pointerType !== "mouse") return;
                    clearTimeout(leaveTimer.current);
                    hovering.current = true;
                    setDrop(true);
                  }}
                  onPointerLeave={(e) => {
                    if (e.pointerType !== "mouse") return;
                    hovering.current = false;
                    // Short delay so the menu stays open while the mouse crosses the bar
                    clearTimeout(leaveTimer.current);
                    leaveTimer.current = setTimeout(() => setDrop(false), 220);
                  }}
                  onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget) && !hovering.current) setDrop(false); }}
                >
                  <button ref={dropBtn} type="button" aria-expanded={drop} aria-controls="services-menu" onClick={() => setDrop(hovering.current || !drop)} className={`flex items-center gap-1.5 ${item(active(l))}`}>
                    {l.label} <ChevronIcon open={drop} />
                  </button>
                  {/* Mega menu: spans the whole bar */}
                  <div id="services-menu" className={`absolute inset-x-0 top-full pt-3 ${drop ? "menu-in" : "hidden"}`}>
                    <div className="rounded-[28px] border border-line bg-white p-4 shadow-[0_24px_60px_rgba(0,0,0,0.14)]">
                      <div className="grid grid-cols-[1.05fr_1.6fr] gap-4">
                        {/* Collaboration leads the menu */}
                        <Link href={serviceHref(lead)} onClick={close} aria-current={pathname === serviceHref(lead) ? "page" : undefined} className="group flex flex-col rounded-[22px] bg-panel p-2.5 text-white">
                          <span className="relative block min-h-[150px] flex-1 overflow-hidden rounded-[14px]">
                            <img src={lead.sideImg} alt="" loading="lazy" className="absolute inset-0 size-full object-cover transition-transform duration-700 group-hover:scale-105" />
                          </span>
                          <span className="block px-3 pt-4 pb-2.5">
                            <span className="block font-serif text-[28px] leading-tight font-normal">{lead.title}</span>
                            <span className="mt-1.5 block text-[15px] leading-snug font-normal text-white/90">{leadLine}</span>
                            <span className="pill pill-light mt-4"><span>See how it works</span><span className="pill-icon"><Arrow size={14} /></span></span>
                          </span>
                        </Link>
                        <ul className="grid grid-cols-2 gap-2">
                          {others.map((s) => (
                            <li key={s.id}>
                              <Link
                                href={serviceHref(s)}
                                onClick={close}
                                aria-current={pathname === serviceHref(s) ? "page" : undefined}
                                className="group block h-full rounded-[22px] p-2 transition-colors hover:bg-bg aria-[current=page]:bg-bg"
                              >
                                <span className="block h-[104px] overflow-hidden rounded-[14px] bg-sand">
                                  <img src={s.img} alt="" loading="lazy" className="size-full object-cover transition-transform duration-700 group-hover:scale-105" />
                                </span>
                                <span className="flex items-center justify-between gap-2 px-2 pt-3 font-serif text-[21px] leading-tight font-normal">
                                  {s.title}
                                  <span className="text-accent-dark transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"><Arrow size={13} /></span>
                                </span>
                                <span className="mt-1 block px-2 pb-1 text-[13px] leading-snug font-normal text-muted">{s.lede}</span>
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="mt-4 flex items-center justify-between gap-6 border-t border-line px-2 pt-4 pb-1">
                        <p className="text-[15px] font-normal text-muted">Not sure which service you need? Tell us about your plot or property.</p>
                        <a href={waLink("Hi RDS Buildtech, I need help choosing a service.")} target="_blank" rel="noopener" onClick={close} className="btn btn-wa">
                          <WhatsAppIcon size={16} /> Ask on WhatsApp
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <Link key={l.href} href={l.href} aria-current={active(l) ? "page" : undefined} className={item(active(l))}>{l.label}</Link>
              )
            )}
            <LocationMenu />
          </nav>

          <div className="hidden items-center gap-4 lg:flex">
            <a href={company.phoneHref} className="hidden items-center gap-2 text-sm font-medium hover:text-accent-dark xl:flex">
              <PhoneIcon size={16} /> {company.phone}
            </a>
            <Link href="/contact/#quote" className="btn btn-dark">Get a free quote</Link>
          </div>

          <button
            ref={menuBtn}
            type="button"
            className="relative grid size-11 shrink-0 place-items-center rounded-full bg-ink lg:hidden"
            onClick={() => setOpen(!open)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            <span className={`absolute h-[1.6px] w-[18px] bg-white transition-transform duration-300 ${open ? "rotate-45" : "-translate-y-[4px]"}`} />
            <span className={`absolute h-[1.6px] w-[18px] bg-white transition-transform duration-300 ${open ? "-rotate-45" : "translate-y-[4px]"}`} />
          </button>
        </div>
      </header>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        inert={!open}
        className={`fixed inset-0 z-[45] flex flex-col overflow-y-auto bg-ink px-6 pt-28 pb-8 text-white transition-opacity duration-300 lg:hidden ${open ? "opacity-100" : "pointer-events-none opacity-0"}`}
      >
        <nav aria-label="Mobile">
          {nav.map((l) =>
            l.services ? (
              <details key={l.href} className="border-b border-white/15" open={active(l)}>
                <summary className="flex cursor-pointer list-none items-center justify-between py-3 font-serif text-[32px] leading-tight">
                  {l.label} <span className="faq-icon transition-transform duration-300"><PlusIcon size={22} /></span>
                </summary>
                <ul className="pb-4">
                  <li>
                    <Link href={serviceHref(lead)} onClick={close} className="my-2 flex items-center justify-between gap-4 rounded-[22px] bg-panel px-5 py-4">
                      <span>
                        <span className="block font-serif text-[26px] leading-tight">{lead.title}</span>
                        <span className="mt-1 block text-[15px] leading-snug text-white/90">{leadLine}</span>
                      </span>
                      <span className="grid size-10 shrink-0 place-items-center rounded-full bg-accent-light text-ink"><Arrow size={14} /></span>
                    </Link>
                  </li>
                  {others.map((s) => <li key={s.id}><Link href={serviceHref(s)} onClick={close} className="block py-2.5 text-[17px] text-white/85">{s.title}</Link></li>)}
                </ul>
              </details>
            ) : (
              <Link key={l.href} href={l.href} onClick={close} className="block border-b border-white/15 py-3 font-serif text-[32px] leading-tight">{l.label}</Link>
            )
          )}
          <div className="pt-5">
            <p className="text-[15px] text-white/70">Locations</p>
            <ul className="mt-1 flex flex-wrap gap-x-7">
              {cities.map((c) => (
                <li key={c.name}><Link href={c.href} onClick={close} aria-current={pathname === c.href ? "page" : undefined} className="block py-2.5 text-[17px] text-white/85 aria-[current=page]:text-accent-light">{c.name}</Link></li>
              ))}
            </ul>
          </div>
        </nav>
        <div className="mt-auto grid grid-cols-2 gap-3 pt-10 text-sm font-medium">
          <a href={company.phoneHref} className="flex items-center justify-center gap-2 rounded-full bg-white py-3.5 text-ink"><PhoneIcon size={16} /> Call</a>
          <a href={waLink()} target="_blank" rel="noopener" className="flex items-center justify-center gap-2 rounded-full bg-wa py-3.5 text-white"><WhatsAppIcon size={16} /> WhatsApp</a>
        </div>
      </div>
    </>
  );
}
