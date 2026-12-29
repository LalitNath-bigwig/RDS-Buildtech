import PageHero from "@/components/layout/PageHero";
import PageLinks from "@/components/layout/PageLinks";
import ProjectGrid from "@/components/sections/ProjectGrid";
import CtaBand from "@/components/sections/CtaBand";
import { projects, samplesOnly } from "@/content/data";

export const metadata = {
  title: "Construction & Interior Projects | RDS Buildtech Delhi",
  description:
    "Explore construction, grey structure, interior design and renovation work by category, then discuss your own Delhi project with RDS Buildtech.",
};

const talk = [
  ["Your plot or property", "Its size, location, access and what stands there today."],
  ["What you want", "The number of floors or rooms, how you will use them and the finish you like."],
  ["Budget and timing", "What you plan to spend and when you need it ready."],
];

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Projects" }]}
        title={<>Construction and interior <em>projects</em></>}
        lede="Homes, interiors and buildings across our services. Filter by the kind of work you are planning."
      />
      <section className="py-[clamp(48px,6vw,88px)]">
        <div className="wrap">
          {samplesOnly && <p className="mb-6 text-[15px] text-muted">These are  Ask us about completed projects when we speak.</p>}
          <ProjectGrid items={projects} filters />
        </div>
      </section>
      <section className="bg-white py-[clamp(52px,6vw,88px)]">
        <div className="wrap grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <h2 className="h2" data-reveal>What we’ll ask about <em>your project.</em></h2>
          <dl className="border-t border-line" data-reveal>
            {talk.map(([t, d]) => (
              <div key={t} className="grid gap-1 border-b border-line py-6 sm:grid-cols-[240px_1fr] sm:gap-6">
                <dt className="font-serif text-[24px] leading-tight">{t}</dt>
                <dd className="text-muted">{d}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
      <PageLinks current="/projects/" className="" />
      <CtaBand title={<>Planning something similar? <em>Let’s talk.</em></>} />
    </>
  );
}
