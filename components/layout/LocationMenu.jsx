"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cities } from "@/content/cities";
import { CheckIcon, ChevronIcon } from "@/components/ui/Icons";

/* "Locations" in the desktop navbar: one link per city page.
   Opens on hover with a mouse (like Services), on click or tap otherwise. */
export default function LocationMenu() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const box = useRef(null);
  const btn = useRef(null);
  const hovering = useRef(false);
  const leaveTimer = useRef(null);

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

  useEffect(() => () => clearTimeout(leaveTimer.current), []);

  return (
    <div
      ref={box}
      className="relative"
      onPointerEnter={(e) => {
        if (e.pointerType !== "mouse") return;
        clearTimeout(leaveTimer.current);
        hovering.current = true;
        setOpen(true);
      }}
      onPointerLeave={(e) => {
        if (e.pointerType !== "mouse") return;
        hovering.current = false;
        // Short delay so a small slip of the mouse does not close the menu
        clearTimeout(leaveTimer.current);
        leaveTimer.current = setTimeout(() => setOpen(false), 220);
      }}
      onBlur={(e) => { if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget) && !hovering.current) setOpen(false); }}
    >
      <button ref={btn} type="button" aria-expanded={open} aria-controls="locations-menu" onClick={() => setOpen(hovering.current || !open)} className={`flex items-center gap-1.5 rounded-full px-4 py-2 transition-colors hover:bg-sand ${open ? "bg-sand" : ""}`}>
        Locations <ChevronIcon open={open} />
      </button>
      {/* The gap above the list is padding, so the mouse can cross it without closing the menu */}
      <div id="locations-menu" className={`absolute top-full right-0 pt-5 ${open ? "menu-in" : "hidden"}`}>
        <ul className="w-[200px] rounded-[28px] border border-line bg-white p-2 shadow-[0_24px_60px_rgba(0,0,0,0.14)]">
          {cities.map((c) => (
            <li key={c.name}>
              <Link href={c.href} onClick={() => setOpen(false)} aria-current={pathname === c.href ? "page" : undefined} className="flex h-11 items-center justify-between rounded-full px-4 transition-colors hover:bg-sand">
                {c.name} {pathname === c.href && <span className="text-accent-dark"><CheckIcon size={16} /></span>}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
