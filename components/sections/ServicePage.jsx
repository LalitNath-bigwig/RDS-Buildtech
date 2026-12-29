import PageHero from "@/components/layout/PageHero";
import ServiceCards from "./ServiceCards";
import ProcessSteps from "./ProcessSteps";
import ProjectGrid from "./ProjectGrid";
import CompareTable from "./CompareTable";
import EnquirySection from "./EnquirySection";
import { FaqSection } from "./FaqList";
import { PillLink, TextLink } from "@/components/ui/Arrow";
import { CheckIcon, PhoneIcon, WhatsAppIcon } from "@/components/ui/Icons";
import { services, getService, projects, samplesOnly, company, waLink } from "@/content/data";
import { serviceExtras } from "@/content/service-extras";
import { getPost, postHref } from "@/content/posts";

/* Metadata for one service page. */
export function serviceMetadata(id) {
  const { seoTitle, description } = serviceExtras[id];
  return { title: seoTitle, description };
}

/* Shared layout. Each service has its own file in app/service/<name>/page.jsx. */
export default function ServicePage({ id }) {
  const s = getService(id);
  const x = serviceExtras[id];
  const name = s.title.toLowerCase();
  const guide = x.guide && getPost(x.guide);
  const related = projects.filter((p) => p.cat === s.title && p.img !== s.img).slice(0, 3);
  const others = services.filter((o) => o.id !== s.id);

  return (
    <>
      <PageHero
        crumbs={[{ label: "Services", href: "/#services" }, { label: s.title }]}
        tag={s.tag}
        title={x.h1}
        lede={s.text}
        quote="#quote"
        img={s.img}
        alt={s.alt}
      />

      <section className="py-[clamp(64px,8vw,112px)]">
        <div className="wrap grid gap-12 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-20">
          <div data-reveal>
            <h2 className="text-[clamp(24px,2.2vw,32px)] leading-[1.2]">{s.lede}</h2>
            {s.intro.map((p) => <p key={p} className="mt-5 max-w-[640px] text-[17px] text-muted">{p}</p>)}

            <h2 className="mt-14 text-[clamp(24px,2.2vw,32px)] leading-[1.2]">What our {name} work covers</h2>
            <dl className="mt-6 border-t border-line">
              {s.included.map((item) => (
                <div key={item.t} className="grid gap-1 border-b border-line py-5 sm:grid-cols-[230px_1fr] sm:gap-6">
                  <dt className="text-[17px] font-medium">{item.t}</dt>
                  <dd className="text-muted">{item.d}</dd>
                </div>
              ))}
            </dl>
          </div>

          <aside className="h-fit rounded-[22px] bg-white p-6 lg:sticky lg:top-24">
            <h2 className="text-[22px] leading-tight">Talk to us about {name}</h2>
            <p className="mt-2 mb-5 text-[15px] text-muted">We will plan a site visit and send you a written estimate.</p>
            {/* All three take the width of the widest one */}
            <div className="grid w-fit gap-2.5">
              <PillLink href="#quote" className="w-full justify-between">{s.cta}</PillLink>
              <a href={company.phoneHref} className="btn btn-accent w-full justify-start">
                <PhoneIcon size={16} /> {company.phone}
              </a>
              <a href={waLink(`Hi RDS Buildtech, I would like to know more about ${s.title}.`)} target="_blank" rel="noopener" className="btn btn-wa w-full justify-start">
                <WhatsAppIcon size={16} /> Ask on WhatsApp
              </a>
            </div>
          </aside>
        </div>
      </section>

      <CompareTable data={x.unique} />

      <section className="py-[clamp(60px,7vw,104px)]">
        <div className="wrap grid gap-[clamp(32px,5vw,80px)] lg:grid-cols-2 lg:items-center">
          <div className="media aspect-[4/3.6] max-lg:order-2" data-reveal>
            <img src={s.sideImg} alt="" loading="lazy" />
          </div>
          <div data-reveal>
            <h2 className="h2">This is for you <em>if…</em></h2>
            <ul className="mt-8 border-t border-line">
              {s.forYou.map((f) => (
                <li key={f} className="flex items-start gap-4 border-b border-line py-5 text-[17px]">
                  <span className="mt-1 shrink-0 text-accent-dark"><CheckIcon size={18} /></span>
                  {f}
                </li>
              ))}
            </ul>
            {guide && <p className="mt-7"><TextLink href={postHref(guide)}>{guide.title}</TextLink></p>}
          </div>
        </div>
      </section>

      <ProcessSteps title={<>How a {name} project <em>runs.</em></>} href="#quote" />

      {related.length > 1 && (
        <section className="py-[clamp(52px,6vw,88px)]">
          <div className="wrap">
            <div className="mb-10 flex flex-wrap items-end justify-between gap-6" data-reveal>
              <div>
                <h2 className="h2">{s.title} <em>projects.</em></h2>
              </div>
              <TextLink href="/projects/">View all projects</TextLink>
            </div>
            <div data-reveal><ProjectGrid items={related} /></div>
          </div>
        </section>
      )}

      <FaqSection items={s.faqs} title={<>{s.title} <em>questions.</em></>} className={related.length > 1 ? "bg-white" : ""} more />
      <EnquirySection service={s.title} title={<>Tell us about <em>your project.</em></>} />

      <section className="py-[clamp(52px,6vw,88px)]">
        <div className="wrap">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-x-6 gap-y-4" data-reveal>
            <h2 className="text-[clamp(28px,2.8vw,40px)] leading-tight">Our other services</h2>
            <div className="flex flex-wrap gap-x-7 gap-y-4">
              <TextLink href="/projects/">Our projects</TextLink>
              <TextLink href="/about/">About RDS Buildtech</TextLink>
            </div>
          </div>
          <ServiceCards items={others} compact />
        </div>
      </section>
    </>
  );
}
