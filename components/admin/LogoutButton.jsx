"use client";

import { useState } from "react";

/* Used at the bottom of the sidebar and in the profile menu. */
export default function LogoutButton({ className }) {
  const [failed, setFailed] = useState(false);

  const logOut = async () => {
    setFailed(false);
    const res = await fetch("/api/logout/", { method: "POST" }).catch(() => null);
    if (res?.ok) window.location.assign("/admin/login/");
    else setFailed(true);
  };

  return (
    <>
      <button type="button" onClick={logOut} className={`flex h-11 w-full items-center gap-3 text-left text-[15px] transition-colors ${className}`}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M10 4H5v16h5M15 8l4 4-4 4M19 12H9" /></svg>
        Log out
      </button>
      {failed && <p role="alert" className="px-3 pb-2 text-[13px]">Could not log out. Try again.</p>}
    </>
  );
}
