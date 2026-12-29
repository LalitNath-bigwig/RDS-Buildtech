"use client";

import { useEffect, useRef, useState } from "react";
import LogoutButton from "./LogoutButton";

/* Profile icon and its menu, top right of the admin. */
export default function ProfileMenu({ username }) {
  const [open, setOpen] = useState(false);
  const box = useRef(null);
  const button = useRef(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      button.current.focus();
    };
    const onDown = (e) => { if (!box.current.contains(e.target)) setOpen(false); };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [open]);

  return (
    <div ref={box} className="relative ml-auto shrink-0">
      <button
        ref={button}
        type="button"
        onClick={() => setOpen(!open)}
        aria-label="Profile menu"
        aria-expanded={open}
        aria-controls="profile-menu"
        className="grid size-11 place-items-center rounded-full bg-ink text-accent-light transition-colors hover:bg-panel"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8M4.5 20.5a7.5 7.5 0 0 1 15 0" /></svg>
      </button>
      <div id="profile-menu" className={`absolute top-full right-0 mt-2 w-[230px] rounded-[18px] border border-line bg-white p-2 shadow-[0_16px_40px_rgba(0,0,0,0.12)] ${open ? "menu-in" : "hidden"}`}>
        <div className="border-b border-line px-3 pt-1.5 pb-3">
          <p className="text-[13px] text-muted">Logged in as</p>
          <p className="text-[15px] font-medium wrap-anywhere">{username}</p>
        </div>
        <LogoutButton className="mt-1.5 rounded-[12px] px-3 hover:bg-bg" />
      </div>
    </div>
  );
}
