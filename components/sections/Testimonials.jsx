"use client";

import { useEffect, useRef, useState } from "react";
import { testimonials } from "@/content/data";
import { testimonialsCopy } from "@/content/home";

function ArrowIcon({ back }) {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <path d={back ? "M17 10H3.5M9 4.5 3.5 10 9 15.5" : "M3 10h13.5M11 4.5l5.5 5.5-5.5 5.5"} />
    </svg>
  );
}

function QuoteMark({ className }) {
  return (
    <svg viewBox="0 0 52 42" fill="currentColor" className={className} aria-hidden="true">
      <path d="M21 0C8 5 0 16 0 29c0 8 4.5 13 11 13s11-4.6 11-11-4.600-10.600-10.400-10.600c-1.200 0-2.300.2-3.200.5C9.600 13.500 14.500 7 22.500 3Z" />
      <path d="M21 0C8 5 0 16 0 29c0 8 4.5 13 11 13s11-4.6 11-11-4.600-10.600-10.400-10.600c-1.200 0-2.300.2-3.200.5C9.600 13.500 14.500 7 22.500 3Z" transform="translate(29)" />
    </svg>
  );
}

/* Only rendered when a client really gave a rating. */
function Stars({ count }) {
  return (
    <div className="flex gap-1 text-accent" role="img" aria-label={`${count} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <svg key={n} width="17" height="17" viewBox="0 0 20 20" fill={n <= count ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" aria-hidden="true">
          <path d="m10 1.8 2.5 5.2 5.7.8-4.1 4 1 5.7-5.1-2.7-5.1 2.7 1-5.7-4.1-4 5.7-.8z" />
        </svg>
      ))}
    </div>
  );
}

/*
  Client reviews: intro and arrows on the left, quote cards sliding off the
  right edge. Each card ends with the type of work, or the client's name and
  details once those are added in content/data.js.
*/
export default function Testimonials({ id }) {
  const rail = useRef(null);
  const [bar, setBar] = useState({ size: 1, pos: 0 });

  useEffect(() => {
    const el = rail.current;
    const update = () => {
      const max = el.scrollWidth - el.clientWidth;
      setBar({ size: Math.min(1, el.clientWidth / el.scrollWidth), pos: max > 1 ? Math.min(1, el.scrollLeft / max) : 0 });
    };
    const ro = new ResizeObserver(update);
    ro.observe(el);
    el.addEventListener("scroll", update, { passive: true });
    return () => { ro.disconnect(); el.removeEventListener("scroll", update); };
  }, []);

  const go = (dir) => {
    const el = rail.current;
    el.scrollBy({ left: dir * (el.children[0].offsetWidth + 20) });
  };
  const arrow = "grid size-11 place-items-center rounded-full transition-colors hover:text-accent-dark disabled:cursor-default disabled:text-ink/30";

  return (
    <section id={id} className="overflow-x-clip bg-sand py-[clamp(44px,4.5vw,68px)]">
      <div className="wrap">
        <h2 className="h2 text-center" data-reveal>{testimonialsCopy.title[0]} <em>{testimonialsCopy.title[1]}</em></h2>

        <div className="mt-[clamp(28px,3vw,42px)] grid gap-6 lg:grid-cols-[250px_minmax(0,1fr)] lg:gap-12" data-reveal>
          <div>
            <p className="font-serif text-[clamp(19px,1.5vw,22px)] leading-[1.45]">{testimonialsCopy.text}</p>
            {bar.size < 1 && (
              <div className="mt-4 -ml-3 flex items-center gap-1">
                <button type="button" aria-label="Previous reviews" disabled={bar.pos <= 0.01} onClick={() => go(-1)} className={arrow}><ArrowIcon back /></button>
                <span aria-hidden="true" className="relative h-0.5 w-20 bg-ink/15">
                  <span className="absolute inset-y-0 bg-accent" style={{ width: `${bar.size * 100}%`, left: `${bar.pos * (1 - bar.size) * 100}%` }} />
                </span>
                <button type="button" aria-label="Next reviews" disabled={bar.pos >= 0.99} onClick={() => go(1)} className={arrow}><ArrowIcon /></button>
              </div>
            )}
          </div>

          {/* --edge: distance from the content to the screen edge */}
          <ul
            ref={rail}
            className="rail flex snap-x snap-mandatory gap-5 overflow-x-auto [--edge:max(clamp(18px,4vw,48px),calc((100vw-88rem)/2+48px))] -mr-(--edge) pr-(--edge) max-lg:-ml-(--edge) max-lg:scroll-pl-(--edge) max-lg:pl-(--edge) motion-safe:scroll-smooth"
          >
            {testimonials.map((t, i) => (
              <li key={i} className="flex w-[min(80vw,350px)] shrink-0 snap-start">
                <figure className="flex min-h-[260px] w-full flex-col rounded-[var(--radius-card)] bg-white p-6">
                  <div className="flex items-start justify-between">
                    <span className="relative block pt-2 pl-4">
                      <QuoteMark className="h-[52px] w-auto text-sand" />
                      <QuoteMark className="absolute top-0 left-0 h-5 w-auto text-accent" />
                    </span>
                    {t.stars > 0 && <Stars count={t.stars} />}
                  </div>
                  <blockquote className="mt-5 mb-6 text-base leading-relaxed">{t.quote}</blockquote>
                  <figcaption className="mt-auto text-[15px] leading-snug text-muted">
                    {t.name && <span className="block">{t.name}</span>}
                    <h3 className="text-[17px] font-medium text-ink">{t.work}</h3>
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
