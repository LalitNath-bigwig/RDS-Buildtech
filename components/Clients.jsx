import Link from "next/link";
import { clients, clientTypes, getService, serviceHref } from "@/lib/data";
import { Arrow } from "./Arrow";

/* Shows real client names or logos once `clients` in lib/data.js is filled in.
   Until then the home page (which passes `text`) shows empty logo slots, and
   other pages say who the services are for. */
export default function Clients({ id, className = "", title, text }) {
  const real = clients.length > 0;

  if (text) {
    const slots = real ? clients : Array.from({ length: 5 }, () => null);
    return (
      <section id={id} className={`py-[clamp(52px,6vw,88px)] ${className}`}>
        <div className="wrap">
          <div className="grid gap-5 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20" data-reveal>
            <h2 className="h2">{title}</h2>
            <p className="font-serif text-[clamp(19px,1.6vw,23px)] leading-[1.5]">{text}</p>
          </div>
          <ul className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5" data-reveal>
            {slots.map((c, i) => (
              <li key={c?.name || i} className={`grid h-24 place-items-center rounded-[18px] px-4 text-center ${c ? "bg-white" : `border border-dashed border-ink/25 text-sm text-muted ${i === 4 ? "max-lg:hidden" : i === 3 ? "sm:max-lg:hidden" : ""}`}`}>
                {!c ? "Client logo" : c.logo ? <img src={c.logo} alt={c.name} loading="lazy" className="max-h-12 w-auto grayscale" /> : <span className="font-serif text-[21px] leading-tight">{c.name}</span>}
              </li>
            ))}
          </ul>
        </div>
      </section>
    );
  }

  return (
    <section id={id} className={`py-[clamp(60px,7vw,104px)] ${className}`}>
      <div className="wrap grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div data-reveal>
          <h2 className="h2">Our clients, <em>and what they build.</em></h2>
          <p className="mt-5 max-w-[360px] text-muted">
            {real ? "Some of the people and businesses we have worked with." : "From a single home to a full redevelopment, these are the people we work for."}
          </p>
        </div>
        {real ? (
          <ul className="grid grid-cols-2 items-center gap-x-10 gap-y-8 sm:grid-cols-3" data-reveal>
            {clients.map((c) => (
              <li key={c.name}>
                {c.logo ? <img src={c.logo} alt={c.name} loading="lazy" className="max-h-14 w-auto grayscale" /> : <span className="font-serif text-[26px] leading-tight">{c.name}</span>}
              </li>
            ))}
          </ul>
        ) : (
          <ul className="border-t border-line" data-reveal>
            {clientTypes.map((c) => (
              <li key={c.title} className="border-b border-line">
                <Link href={serviceHref(getService(c.service))} className="group flex items-center justify-between gap-6 py-5">
                  <span className="grid flex-1 gap-1 sm:grid-cols-[1fr_1.1fr] sm:items-center sm:gap-6">
                    <span className="font-serif text-[clamp(22px,1.9vw,28px)] leading-tight transition-colors group-hover:text-accent-dark">{c.title}</span>
                    <span className="text-[15px] text-muted">{c.text}</span>
                  </span>
                  <Arrow />
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
