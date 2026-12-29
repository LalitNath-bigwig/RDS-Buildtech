import PageHero from "@/components/layout/PageHero";
import PageLinks from "@/components/layout/PageLinks";
import ProcessSteps from "@/components/sections/ProcessSteps";
import CtaBand from "@/components/sections/CtaBand";
import Clients from "@/components/sections/Clients";
import { company, stats, strengths } from "@/content/data";

export const metadata = {
  title: "About RDS Buildtech | Builders in Delhi Since 2005",
  description:
    "RDS Buildtech Pvt. Ltd. was established in 2005 and is based in Shastri Nagar, Delhi. See what we build, how we work and how to reach us.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "About" }]}
        title={<>Building in Delhi <em>since {company.since}</em></>}
        lede="Clear estimates and solid construction, run by one accountable team."
        img="/images/grey2.jpg"
        alt="Large building under construction"
      />

      <section className="py-[clamp(60px,7vw,104px)]">
        <div className="wrap grid gap-[clamp(32px,5vw,80px)] lg:grid-cols-[1fr_1.2fr]">
          <h2 className="h2" data-reveal>One team, from <em>structure to finish.</em></h2>
          <div className="grid gap-5 text-[17px] text-[#444]" data-reveal>
            <p>
              {company.legal} was established in {company.since}. Since then we have built homes, builder floors and
              commercial spaces across Delhi, from the grey structure to the finished interior.
            </p>
            <p>
              Alongside construction we take on interior design, renovation and builder–landowner collaboration, so you can
              keep working with one team as your project moves from stage to stage.
            </p>
            <p>
              The way we work is simple: understand the requirement properly, put the scope and cost in writing, supervise the
              work closely, and keep you informed until the keys are handed over.
            </p>
            <dl className="mt-4 grid grid-cols-3 gap-6 border-t border-line pt-7">
              {stats.map((s) => (
                <div key={s.label} className="flex flex-col-reverse justify-end">
                  <dt className="mt-2 text-sm leading-snug text-muted">{s.label}</dt>
                  <dd className="font-serif text-[clamp(38px,4.6vw,60px)] leading-none text-ink">{s.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section className="bg-sand py-[clamp(60px,7vw,104px)]">
        <div className="wrap grid gap-[clamp(32px,5vw,80px)] lg:grid-cols-2 lg:items-center">
          <div data-reveal>
            <h2 className="h2">What you can expect <em>from us.</em></h2>
            <dl className="mt-9 border-t border-line">
              {strengths.map((s) => (
                <div key={s.title} className="border-b border-line py-5">
                  <dt className="font-serif text-[24px] leading-tight">{s.title}</dt>
                  <dd className="mt-1.5 text-muted">{s.text}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="media aspect-[4/3.8]" data-reveal>
            <img src="/images/construction.jpg" alt="Workers fixing steel reinforcement on a building site" loading="lazy" />
          </div>
        </div>
      </section>

      <Clients />
      <ProcessSteps />
      <PageLinks current="/about/" className="" />
      <CtaBand />
    </>
  );
}
