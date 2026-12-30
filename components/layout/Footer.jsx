import Link from "next/link";
import { LogoMark } from "./Logo";
import { SmartLink } from "@/components/ui/Arrow";
import { company, legalNav, nav, services, serviceHref, waLink } from "@/content/data";
import { cities } from "@/content/cities";
import { PhoneIcon, WhatsAppIcon } from "@/components/ui/Icons";

export default function Footer() {
  const cols = [
    ["Services", services.map((s) => [s.title, serviceHref(s)])],
    ["Company", [["Home", "/"], ...nav.filter((l) => !l.services).map((l) => [l.label, l.href]), ["FAQ", "/faq/"]]],
    ["Locations", cities.map((c) => [c.name, c.href])],
    ["Get in touch", [[company.phone, company.phoneHref], [company.email, `mailto:${company.email}`], [company.address, company.mapHref]]],
  ];

  return (
    <>
      <footer className="overflow-hidden rounded-t-[40px] bg-ink pt-[90px] pb-28 text-white lg:pb-8">
        <div className="wrap">
          <div className="grid gap-10 border-b border-white/12 pb-12 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_0.8fr_1.2fr]">
            <div>
              <Link href="/" aria-label="RDS Buildtech home" className="inline-block rounded-full"><LogoMark size={132} /></Link>
              <p className="mt-[18px] max-w-[300px] text-sm text-white/60">
                Builders and contractors in Delhi since {company.since}. Construction, grey structure, interiors,
                renovation and collaboration projects.
              </p>
              <Link href="/contact/#quote" className="mt-6 btn bg-accent-light text-ink hover:bg-accent-pale">
                Get a free quote
              </Link>
            </div>
            {cols.map(([title, links]) => (
              <div key={title}>
                <p className="mb-4 text-sm text-white/60">{title}</p>
                <ul className="grid gap-0.5 text-sm text-white/85">
                  {links.map(([label, href]) => (
                    <li key={label}>
                      <SmartLink href={href} {...(href.startsWith("http") ? { target: "_blank", rel: "noopener" } : {})} className="inline-block py-1.5 transition-colors hover:text-accent-light">
                        {label}
                      </SmartLink>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-12 mb-2.5 font-serif text-[clamp(56px,12vw,190px)] leading-none tracking-[-0.04em] whitespace-nowrap text-white/92" aria-hidden="true">
            RDS <em className="text-accent-light">Buildtech</em>
          </div>

          <div className="mt-6 flex flex-wrap justify-between gap-4 text-[13px] text-white/65">
            <span>© {new Date().getFullYear()} {company.legal} All rights reserved.</span>
            <span className="flex flex-wrap gap-x-6 gap-y-2">
              {legalNav.map((l) => <Link key={l.href} href={l.href} className="py-1 hover:text-white">{l.label}</Link>)}
            </span>
          </div>
        </div>
      </footer>

      {/* Desktop: floating WhatsApp */}
      <a
        href={waLink()}
        target="_blank"
        rel="noopener"
        aria-label="Chat on WhatsApp"
        className="fixed right-5 bottom-5 z-40 hidden size-12 place-items-center rounded-full bg-[#25d366] text-white shadow-[0_12px_30px_rgba(37,211,102,0.35)] transition-transform duration-300 hover:scale-105 lg:grid"
      >
        <WhatsAppIcon size={22} />
      </a>

      {/* Mobile: bottom action bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 gap-2 border-t border-line bg-bg/95 p-2.5 pb-[max(10px,env(safe-area-inset-bottom))] backdrop-blur-md lg:hidden">
        <a href={company.phoneHref} className="flex items-center justify-center gap-1.5 rounded-full bg-white py-3 text-sm font-medium"><PhoneIcon size={16} /> Call</a>
        <a href={waLink()} target="_blank" rel="noopener" className="flex items-center justify-center gap-1.5 rounded-full bg-wa py-3 text-sm font-medium text-white"><WhatsAppIcon size={16} /> WhatsApp</a>
        <Link href="/contact/#quote" className="flex items-center justify-center rounded-full bg-ink py-3 text-sm font-medium text-white">Free quote</Link>
      </div>
    </>
  );
}
