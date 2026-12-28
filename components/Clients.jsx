import Link from "next/link";
import { clients, clientTypes, getService, serviceHref } from "@/lib/data";
import { devLogos } from "@/lib/dev-logos";
import { Arrow } from "./Arrow";

const isDev = process.env.NODE_ENV === "development";

// Made-up marks that show how the logo row will look. They are not real companies:
// never swap in a real brand unless it is a client who agreed to be shown.
const sampleMarks = [
  <path key="a" d="M4 28V14L16 4l12 10v14h-8V18h-8v10z" />,
  <path key="b" d="M16 3 29 16 16 29 3 16zm0 8-5 5 5 5 5-5z" fillRule="evenodd" />,
  <path key="c" d="M4 28V12h6v16zm9 0V4h6v24zm9 0V17h6v11z" />,
  <path key="d" d="M16 3a13 13 0 1 0 0 26V16h13A13 13 0 0 0 16 3z" />,
  <path key="e" d="M3 28 13 6l6 12 3-5 7 15z" />,
];

/* Shows real client names or logos once `clients` in lib/data.js is filled in.
   Until then the home page (which passes `text`) shows sample logos (real brands as a mockup on the dev server only), and
   other pages say who the services are for. */
export default function Clients({ id, className = "", title, text }) {
  const real = clients.length > 0;

  if (text) {
    const slots = real ? clients : isDev ? devLogos : Array.from({ length: 5 }, () => null);
    return (
      <section id={id} className={`py-[clamp(52px,6vw,88px)] ${className}`}>
        <div className="wrap">
          <div className="grid gap-5 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20" data-reveal>
            <h2 className="h2">{title}</h2>
            <p className="font-serif text-[clamp(19px,1.6vw,23px)] leading-[1.5]">{text}</p>
          </div>
        </div>
        {/* Endless strip: two identical halves slide left by one half. Each half
            repeats the logos enough to fill a wide screen; only the first set is
            read out. */}
        <div className="marquee mt-10 overflow-hidden bg-white" data-reveal>
          <div className="marquee-track flex w-max">
            {[0, 1].map((half) => (
              <ul key={half} aria-hidden={half === 1 || undefined} className="flex shrink-0 items-center">
                {Array.from({ length: Math.ceil(14 / slots.length) }, (_, n) =>
                  slots.map((c, i) => (
                    <li key={`${n}-${i}`} aria-hidden={n > 0 || undefined} className="grid h-28 w-[200px] shrink-0 place-items-center px-5 sm:w-[240px]">
                      {!c ? (
                        <span className="flex items-center gap-2.5 text-ink/55">
                          <svg width="30" height="30" viewBox="0 0 32 32" fill="currentColor" aria-hidden="true">{sampleMarks[i]}</svg>
                          <span className="text-[15px] font-semibold whitespace-nowrap">Sample logo</span>
                        </span>
                      ) : c.logo ? <img src={c.logo} alt={c.name} className="h-16 w-40 max-w-full object-contain" /> : <span className="text-center font-serif text-[21px] leading-tight">{c.name}</span>}
                    </li>
                  )),
                )}
              </ul>
            ))}
          </div>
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
