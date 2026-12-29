import Link from "next/link";
import { usePathname } from "next/navigation";
import { LogoMark } from "@/components/layout/Logo";
import { Arrow } from "@/components/ui/Arrow";
import LogoutButton from "./LogoutButton";

// Admin sections. To add a feature, add a line here and a page at its address.
// `icon` is a path drawn on a 24px grid.
export const sections = [
  { label: "Dashboard", href: "/admin/", icon: "M4 4h7v9H4zM13 4h7v5h-7zM13 11h7v9h-7zM4 15h7v5H4z" },
  { label: "Leads", href: "/admin/leads/", icon: "M4 13h4l1.5 3h5L16 13h4M4 13l3-8h10l3 8v6H4z" },
];

/* Current address, always ending in a slash like the ones above. */
export const useAdminPath = () => usePathname().replace(/\/?$/, "/");

export default function Sidebar({ onNavigate }) {
  const pathname = useAdminPath();
  return (
    <div className="flex h-full flex-col overflow-y-auto bg-ink px-3 pt-5 pb-4 text-white">
      <div className="flex items-center gap-3 px-2">
        <LogoMark size={46} />
        <div>
          <p className="font-serif text-[21px] leading-tight tracking-[-0.02em]">RDS Buildtech</p>
          <p className="text-[13px] text-white/65">Admin panel</p>
        </div>
      </div>

      <nav aria-label="Admin" className="mt-8">
        <ul className="grid gap-1">
          {sections.map((s) => {
            const on = pathname === s.href;
            return (
              <li key={s.href}>
                <Link
                  href={s.href}
                  onClick={onNavigate}
                  aria-current={on ? "page" : undefined}
                  className={`flex h-11 items-center gap-3 rounded-full px-3.5 text-[15px] transition-colors ${on ? "bg-accent-light font-medium text-ink" : "text-white/85 hover:bg-white/10 hover:text-white"}`}
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="shrink-0"><path d={s.icon} /></svg>
                  {s.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="mt-auto pt-8">
        <a href="/" target="_blank" rel="noopener" className="flex h-11 items-center gap-2 rounded-full px-3.5 text-sm text-white/80 transition-colors hover:bg-white/10 hover:text-white">
          View website <Arrow size={12} />
        </a>
        <LogoutButton className="rounded-full px-3.5 text-white/85 hover:bg-white/10 hover:text-white" />
      </div>
    </div>
  );
}
