"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cities } from "@/content/cities";
import { CheckIcon, ChevronIcon } from "@/components/ui/Icons";

/* "Locations" in the desktop navbar: one link per city page. */
export default function LocationMenu() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const box = useRef(null);
  const btn = useRef(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key !== "Escape") return;
      btn.current?.focus();
      setOpen(false);
    };
    const onDown = (e) => { if (!box.current?.contains(e.target)) setOpen(false); };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [open]);

  return (
    <div ref={box} className="relative" onBlur={(e) => { if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setOpen(false); }}>
      <button ref={btn} type="button" aria-expanded={open} aria-controls="locations-menu" onClick={() => setOpen(!open)} className={`flex items-center gap-1.5 rounded-full px-4 py-2 transition-colors hover:bg-sand ${open ? "bg-sand" : ""}`}>
        Locations <ChevronIcon open={open} />
      </button>
      <ul id="locations-menu" className={`absolute top-full right-0 mt-5 w-[200px] rounded-[28px] border border-line bg-white p-2 shadow-[0_24px_60px_rgba(0,0,0,0.14)] ${open ? "menu-in" : "hidden"}`}>
        {cities.map((c) => (
          <li key={c.name}>
            <Link href={c.href} onClick={() => setOpen(false)} aria-current={pathname === c.href ? "page" : undefined} className="flex h-11 items-center justify-between rounded-full px-4 transition-colors hover:bg-sand">
              {c.name} {pathname === c.href && <span className="text-accent-dark"><CheckIcon size={16} /></span>}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
