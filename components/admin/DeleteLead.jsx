"use client";

import { useRef, useState } from "react";
import { TrashIcon } from "@/components/ui/Icons";
import { useLeads } from "./AdminShell";

/* Delete button and the "are you sure" box it opens. Used in the table and in the details. */
export default function DeleteLead({ lead, className, children }) {
  const { remove } = useLeads();
  const box = useRef(null);
  const [deleting, setDeleting] = useState(false);
  const [failed, setFailed] = useState(false);

  const open = () => {
    setFailed(false);
    box.current.showModal();
  };

  // Once deleted, the lead leaves the list and this closes with it.
  const onDelete = async () => {
    setDeleting(true);
    setFailed(false);
    const ok = await remove(lead.id);
    setDeleting(false);
    setFailed(!ok);
  };

  return (
    <>
      <button type="button" onClick={open} aria-label={`Delete ${lead.name}`} title="Delete lead" className={`btn btn-line text-red-700! ${className}`}>
        <TrashIcon />{children}
      </button>
      <dialog
        ref={box}
        aria-label="Delete this lead?"
        onClick={(e) => { if (e.target === box.current) box.current.close(); }}
        className="m-auto w-[min(420px,calc(100vw-32px))] rounded-[18px] bg-white text-ink backdrop:bg-ink/60"
      >
        <div className="p-6">
          <h2 className="text-[26px] leading-tight">Delete this lead?</h2>
          <p className="mt-3 text-[15px] text-muted wrap-anywhere"><span className="font-medium text-ink">{lead.name}</span>, {lead.phone}. This cannot be undone.</p>
          <p role="alert" className="mt-3 text-sm text-red-700 empty:hidden">{failed && "The lead was not deleted. Check your connection and try again."}</p>
          <div className="mt-6 flex justify-end gap-3">
            <button type="button" onClick={() => box.current.close()} className="btn btn-line">Cancel</button>
            <button type="button" onClick={onDelete} disabled={deleting} className="btn bg-red-700 text-white hover:bg-red-800 disabled:opacity-60">{deleting ? "Deleting" : "Delete lead"}</button>
          </div>
        </div>
      </dialog>
    </>
  );
}
