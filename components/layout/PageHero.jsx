import Link from "next/link";
import { company } from "@/content/data";
import { PillLink } from "@/components/ui/Arrow";
import { PhoneIcon } from "@/components/ui/Icons";

/*
  Top of every inner page: breadcrumb, big serif title, intro,
  the main actions, then an optional wide photo.
  `wide` (service pages) gives a long intro half the width, so less space is left above the title.
*/
export default function PageHero({ crumbs = [], title, lede, img, alt = "", quote = "/contact/#quote", quoteLabel = "Get a free quote", phone = true, phoneLabel = "", tag, actions = true, wide = false, children }) {
  return (
    <section className="pt-[clamp(120px,14vw,170px)]">
      <div className="wrap">
        <nav aria-label="Breadcrumb" className="rise mb-8 flex flex-wrap items-center gap-2 text-[13px] text-muted">
          <Link href="/" className="py-1 hover:text-ink">Home</Link>
          {crumbs.map((c) => (
            <span key={c.label} className="flex items-center gap-2">
              <span aria-hidden="true">/</span>
              {c.href ? <Link href={c.href} className="py-1 hover:text-ink">{c.label}</Link> : <span className="text-ink">{c.label}</span>}
            </span>
          ))}
        </nav>

        <div className={`rise grid gap-8 lg:items-end ${wide ? "xl:grid-cols-2 xl:gap-16" : "lg:grid-cols-[1.4fr_1fr]"}`}>
          <div>
            {tag && <p className="mb-4"> <span className="rounded-full bg-accent-dark px-3 py-1 text-xs font-medium text-white">{tag}</span></p>}
            <h1 className="mt-3 text-[clamp(34px,4vw,60px)] leading-[1.08]">{title}</h1>
          </div>
          <div className="lg:pb-3">
            {lede && [].concat(lede).map((p) => <p key={p} className={`text-[17px] text-muted not-first:mt-4 ${wide ? "max-w-[720px]" : "max-w-[440px]"}`}>{p}</p>)}
            {actions && <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-4">
              <PillLink href={quote}>{quoteLabel}</PillLink>
              {phone && <a href={company.phoneHref} className="flex items-center gap-2 border-b border-ink/25 pb-0.5 text-sm font-medium hover:border-ink">
                <PhoneIcon size={15} /> {phoneLabel} {company.phone}
              </a>}
            </div>}
          </div>
        </div>

        {children}

        {img && (
          <div className="media rise mt-[clamp(40px,6vw,72px)] aspect-[16/10] [animation-delay:0.15s] sm:aspect-[21/9]">
            <img src={img} alt={alt} fetchPriority="high" />
          </div>
        )}
      </div>
    </section>
  );
}
