import Link from "next/link";
import { catHref, projects, samplesOnly } from "@/content/data";
import { projectsCopy } from "@/content/home";
import { TextLink } from "@/components/ui/Arrow";

const pick = ["Apartment Living Room", "Kitchen Upgrade", "Modern Residence", "Office Fit-out"];

/* Four equal projects in a row; a swipe rail on phones. */
export default function ProjectShowcase({ id, text = projectsCopy.text }) {
  const chosen = projects.filter((p) => pick.includes(p.title));
  const items = (chosen.length === 4 ? chosen : projects).slice(0, 4);
  return (
    <section id={id} className="pt-[clamp(52px,6vw,88px)] pb-[clamp(24px,3vw,44px)]">
      <div className="wrap">
        <div className="mb-9 grid gap-5 lg:grid-cols-2 lg:items-end" data-reveal>
          <div>
            <h2 className="h2">{projectsCopy.title[0]} <em>{projectsCopy.title[1]}</em></h2>
            <div className="mt-5 max-lg:hidden"><TextLink href="/projects/">View all projects</TextLink></div>
          </div>
          <p className="max-w-[600px] text-[17px] text-muted lg:justify-self-end">{text}</p>
        </div>
        <div className="rail flex snap-x snap-mandatory gap-4 overflow-x-auto max-md:-mx-[clamp(18px,4vw,48px)] max-md:scroll-px-[clamp(18px,4vw,48px)] max-md:px-[clamp(18px,4vw,48px)] md:grid md:grid-cols-2 md:gap-y-8 md:overflow-visible lg:grid-cols-4">
          {items.map((p) => (
            <article key={p.title} className="w-[76vw] shrink-0 snap-start md:w-auto">
              <div className="media aspect-[4/3] lg:aspect-[4/4.6]">
                <img src={p.img} alt={p.title} loading="lazy" />
              </div>
              <h3 className="px-1 pt-4 font-serif text-[24px] leading-tight">{p.title}</h3>
              <Link href={catHref(p.cat)} className="mx-1 inline-block py-1 text-sm text-muted underline decoration-ink/25 underline-offset-4 transition-colors hover:text-accent-dark">{p.cat}</Link>
            </article>
          ))}
        </div>
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
          <div className="lg:hidden"><TextLink href="/projects/">View all projects</TextLink></div>
        </div>
      </div>
    </section>
  );
}
