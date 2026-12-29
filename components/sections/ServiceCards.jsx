import Link from "next/link";
import { serviceHref } from "@/content/data";
import { Arrow } from "@/components/ui/Arrow";

/*
  Service cards.
  Default (home): the featured service (Collaboration) is a wide black card,
  the other four sit below it, two to a row: photo beside the text on laptops,
  on top on smaller screens. Room for a full paragraph.
  compact: small photo-on-top cards, used for "other services".
*/
// Phones: swipe sideways, with the next card showing at the edge.
const rail =
  "rail flex snap-x snap-mandatory gap-4 overflow-x-auto max-sm:-mx-[clamp(18px,4vw,48px)] max-sm:scroll-px-[clamp(18px,4vw,48px)] max-sm:px-[clamp(18px,4vw,48px)]";

export default function ServiceCards({ items, compact = false }) {
  return (
    <div className={compact ? "grid gap-4 sm:grid-cols-2" : `${rail} sm:grid sm:grid-cols-2 sm:overflow-visible`}>
      {items.map((s) => {
        if (compact) {
          return (
            <Link key={s.id} href={serviceHref(s)} className="group flex flex-col rounded-[22px] bg-white p-2.5" data-reveal>
              <div className="media aspect-[4/3] rounded-[16px] lg:aspect-[5/2]">
                <img src={s.img} alt={s.alt} loading="lazy" className="transition-transform duration-1000 group-hover:scale-105" />
              </div>
              <div className="flex flex-1 items-end justify-between gap-3 px-2 pt-5 pb-2">
                <h3 className="font-serif text-[24px] leading-none">{s.title}</h3>
                <span className="grid size-10 shrink-0 place-items-center rounded-full bg-ink text-accent-light transition-transform duration-500 group-hover:-rotate-45">
                  <Arrow size={14} />
                </span>
              </div>
            </Link>
          );
        }

        const wide = s.featured;
        return (
          <article
            key={s.id}
            className={`group relative flex w-[84vw] shrink-0 snap-start flex-col rounded-[var(--radius-card)] p-2.5 sm:w-auto ${
              wide ? "bg-panel text-white sm:col-span-2 lg:grid lg:grid-cols-[1fr_1.15fr]" : "bg-white xl:grid xl:grid-cols-[0.72fr_1fr]"
            }`}
            data-reveal
          >
            <div className={`media rounded-[20px] ${wide ? "aspect-[2/1] sm:aspect-[16/6] lg:aspect-auto lg:min-h-[270px]" : "aspect-[2/1] xl:aspect-auto"}`}>
              <img src={wide ? s.sideImg : s.img} alt={wide ? "" : s.alt} loading="lazy" className={`transition-transform duration-1000 group-hover:scale-105 ${wide ? "lg:absolute lg:inset-0" : "xl:absolute xl:inset-0"}`} />
            </div>
            <div className={wide ? "self-center p-3.5 pt-5 sm:p-5 lg:px-[clamp(24px,3vw,44px)]" : "p-3.5 pt-4 xl:self-center xl:py-4 xl:pr-4 xl:pl-6"}>
              <div className="flex items-center justify-between gap-4">
                <h3 className={`font-serif leading-tight ${wide ? "text-[26px] sm:text-[clamp(28px,2.8vw,40px)]" : "text-[26px]"}`}>
                  {/* The link covers the whole card */}
                  <Link href={serviceHref(s)} className="after:absolute after:inset-0 after:rounded-[var(--radius-card)]">{s.title}</Link>
                </h3>
                <span aria-hidden="true" className={`grid size-10 shrink-0 place-items-center rounded-full transition-transform duration-500 group-hover:-rotate-45 ${wide ? "bg-accent-light text-ink" : "bg-ink text-accent-light"}`}>
                  <Arrow size={14} />
                </span>
              </div>
              <p className={`mt-2.5 text-[15px] ${wide ? "leading-relaxed text-white/85 sm:text-base" : "leading-[1.5] text-muted"}`}>{s.short}</p>
            </div>
          </article>
        );
      })}
    </div>
  );
}
