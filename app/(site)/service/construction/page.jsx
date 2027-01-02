import PageHero from "@/components/layout/PageHero";
import WorkList from "@/components/sections/WorkList";
import ProcessSteps from "@/components/sections/ProcessSteps";
import ProjectGrid from "@/components/sections/ProjectGrid";
import Areas from "@/components/sections/Areas";
import Testimonials from "@/components/sections/Testimonials";
import { FaqSection } from "@/components/sections/FaqList";
import EnquirySection from "@/components/sections/EnquirySection";
import { projects } from "@/content/data";
import { meta, hero, residential, commercial, process, why, projectsTitle, areas, testimonials, faq, start } from "@/content/construction";

export const metadata = meta;

const heading = ([a, b]) => <>{a} <em>{b}</em></>;
const section = "py-[clamp(52px,6vw,88px)]";

/* Section order and wording follow the client's construction page document (content/construction.js). */
export default function ConstructionPage() {
  return (
    <>
      <PageHero
        wide
        crumbs={[{ label: "Services", href: "/#services" }, { label: "Construction" }]}
        title={heading(hero.title)}
        lede={hero.text}
        quote="#quote"
        quoteLabel="Get a quote"
        phone={false}
        img="/images/construction.jpg"
        alt="Construction workers fixing steel reinforcement on site"
      />

      <WorkList {...residential} title={heading(residential.title)} img="/images/villa.jpg" alt="Modern white house with a terrace" />
      <WorkList {...commercial} title={heading(commercial.title)} img="/images/office.jpg" alt="Office interior" flip className="bg-white" />
      <ProcessSteps title={heading(process.title)} text={process.text} items={process.steps} className="" />

      <section className={`bg-ink text-white ${section}`}>
        <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:items-center lg:gap-20" data-reveal>
          <h2 className="h2">{heading(why.title)}</h2>
          <ul className="grid grid-cols-2 gap-x-6 gap-y-10 sm:gap-x-10">
            {why.stats.map((s) => (
              <li key={s.label}>
                <span className="block font-serif text-[clamp(27px,8.8vw,44px)] leading-none text-accent-light sm:text-[clamp(44px,4.6vw,68px)]">{s.value}</span>{" "}
                <span className="mt-2 block text-[17px] text-white/85">{s.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={section}>
        <div className="wrap">
          <h2 className="h2 mb-9" data-reveal>{projectsTitle}</h2>
          <div data-reveal><ProjectGrid items={projects.filter((p) => p.cat === "Construction")} /></div>
        </div>
      </section>

      <Areas title={heading(areas.title)} items={areas.items} />

      <Testimonials title={testimonials.title} items={testimonials.items} />
      <FaqSection items={faq.items} title={faq.title} text="" image="/images/bldg.jpg" className="bg-white" />
      <EnquirySection service="Construction" title={heading(start.title)} text={start.text} />
    </>
  );
}
