"use client";

import { createContext, useContext, useEffect, useRef, useState } from "react";
import ProfileMenu from "./ProfileMenu";
import Sidebar, { sections, useAdminPath } from "./Sidebar";

const LeadsContext = createContext(null);
/** { leads, refresh(), update(id, status), remove(id), error }, shared by the admin pages. */
export const useLeads = () => useContext(LeadsContext);

/* Sidebar, top bar with the page title and profile menu, and the page itself. */
export default function AdminShell({ username, initialLeads, children }) {
  const path = useAdminPath();
  const menu = useRef(null);
  const [leads, setLeads] = useState(initialLeads || []);
  const [offline, setOffline] = useState(!initialLeads);
  const [error, setError] = useState("");
  const saving = useRef(0); // changes still on their way

  // Returns the response, or null when it failed. Signed out: go to the login.
  const call = async (url, options) => {
    try {
      const res = await fetch(url, options);
      if (res.status === 401) window.location.assign("/admin/login/");
      return res.ok ? res : null;
    } catch {
      return null;
    }
  };

  const refresh = async () => {
    if (saving.current) return;
    const res = await call("/api/leads/");
    const data = await res?.json();
    setOffline(!data);
    if (data && !saving.current) setLeads(data.leads);
  };

  // Pick up new leads on every page change, every minute, and on coming back to the tab.
  useEffect(() => {
    const load = () => { if (!document.hidden) refresh(); };
    load();
    const timer = setInterval(load, 60_000);
    document.addEventListener("visibilitychange", load);
    return () => {
      clearInterval(timer);
      document.removeEventListener("visibilitychange", load);
    };
  }, [path]);

  // Show the new status at once; put the old one back if it could not be saved.
  const update = async (id, status) => {
    const before = leads.find((l) => l.id === id).status;
    const show = (s) => setLeads((all) => all.map((l) => (l.id === id ? { ...l, status: s } : l)));
    show(status);
    setError("");
    saving.current++;
    const ok = await call(`/api/leads/${id}/`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ status }) });
    saving.current--;
    if (!ok) {
      show(before);
      setError("The status was not saved. Check your connection and try again.");
    }
  };

  // Returns true once the lead is deleted.
  const remove = async (id) => {
    saving.current++;
    const ok = await call(`/api/leads/${id}/`, { method: "DELETE" });
    saving.current--;
    if (ok) setLeads((all) => all.filter((l) => l.id !== id));
    return Boolean(ok);
  };

  const title = sections.find((s) => s.href === path)?.label || "Admin";

  return (
    <LeadsContext value={{ leads, refresh, update, remove, error }}>
      <div className="min-h-dvh lg:pl-[256px]">
        <aside className="fixed inset-y-0 left-0 w-[256px] max-lg:hidden"><Sidebar /></aside>
        <dialog
          ref={menu}
          aria-label="Menu"
          onClick={(e) => { if (e.target === menu.current) menu.current.close(); }}
          className="fixed inset-y-0 left-0 m-0 h-dvh max-h-none w-[min(288px,84vw)] max-w-none backdrop:bg-ink/60 lg:hidden"
        >
          <Sidebar onNavigate={() => menu.current.close()} />
        </dialog>

        <header className="sticky top-0 z-30 border-b border-line bg-white">
          <div className="flex h-[68px] items-center gap-3 px-4 sm:px-8">
            <button type="button" onClick={() => menu.current.showModal()} aria-label="Open menu" className="grid size-11 shrink-0 place-items-center rounded-full bg-ink text-white lg:hidden">
              <svg width="18" height="18" viewBox="0 0 18 18" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="M1 5.5h16M1 12.5h16" /></svg>
            </button>
            <h1 className="text-[28px] leading-none">{title}</h1>
            <ProfileMenu username={username} />
          </div>
        </header>

        <main id="main" className="max-w-[1400px] px-4 pt-6 pb-16 sm:px-8">
          <p role="alert" className="mb-5 rounded-[12px] border border-red-200 bg-red-50 px-4 py-3 text-[15px] text-red-800 empty:hidden">{error || (offline && "Leads could not be loaded. The database is not connected or not answering.")}</p>
          {children}
        </main>
      </div>
    </LeadsContext>
  );
}
