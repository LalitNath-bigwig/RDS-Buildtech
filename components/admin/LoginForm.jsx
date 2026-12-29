"use client";

import { useState } from "react";
import { EyeIcon } from "@/components/ui/Icons";
import { field } from "./LeadDetails";

export default function LoginForm() {
  const [error, setError] = useState("");
  const [show, setShow] = useState(false);
  const [busy, setBusy] = useState(false);

  const onSubmit = async (e) => {
    e.preventDefault();
    const body = JSON.stringify(Object.fromEntries(new FormData(e.currentTarget)));
    setBusy(true);
    setError("");
    try {
      const res = await fetch("/api/login/", { method: "POST", headers: { "Content-Type": "application/json" }, body });
      if (res.ok) return window.location.assign("/admin/");
      setError((await res.json()).error);
    } catch {
      setError("Could not reach the server. Check your connection and try again.");
    }
    setBusy(false);
  };

  return (
    <form method="post" onSubmit={onSubmit} className="mt-5 grid gap-4">
      <label className="grid gap-1.5 text-sm font-medium">Login ID<input name="username" autoComplete="username" autoCapitalize="none" spellCheck={false} required className={`${field} w-full`} /></label>
      <div className="grid gap-1.5 text-sm font-medium">
        <label htmlFor="password">Password</label>
        <div className="relative">
          <input id="password" name="password" type={show ? "text" : "password"} autoComplete="current-password" autoCapitalize="none" spellCheck={false} required className={`${field} w-full pr-12`} />
          <button type="button" onClick={() => setShow(!show)} aria-label={show ? "Hide password" : "Show password"} className="absolute inset-y-0 right-0 grid w-11 place-items-center rounded-[12px] text-muted hover:text-ink">
            <EyeIcon off={show} />
          </button>
        </div>
      </div>
      <p role="alert" className="text-sm text-red-700 empty:hidden">{error}</p>
      <button type="submit" disabled={busy} className="btn btn-dark mt-1 disabled:opacity-60">{busy ? "Logging in…" : "Log in"}</button>
    </form>
  );
}
