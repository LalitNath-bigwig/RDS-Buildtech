import Hero from "@/components/sections/Hero";
import Intro from "@/components/sections/Intro";
import ServiceCards from "@/components/sections/ServiceCards";
import ProjectShowcase from "@/components/sections/ProjectShowcase";
import CtaBand from "@/components/sections/CtaBand";
import AboutSplit from "@/components/sections/AboutSplit";
import Clients from "@/components/sections/Clients";
import Testimonials from "@/components/sections/Testimonials";
import BlogTeaser from "@/components/sections/BlogTeaser";
import { FaqSection } from "@/components/sections/FaqList";
import EnquirySection from "@/components/sections/EnquirySection";
import { TextLink } from "@/components/ui/Arrow";
import { services, testimonials } from "@/content/data";
import { meta, expertise, projectsCta, clientsCopy, testimonialsCopy, faq, start } from "@/content/home";

export const metadata = meta;

const heading = ([a, b]) => <>{a} <em>{b}</em></>;

/* Section order and wording follow the client's home page document (content/home.js). */
export default function Home() {
  return (
    <>
      <Hero />
      <Intro />

      <section id="services" className="bg-sand py-[clamp(52px,6vw,88px)]">
        <div className="wrap">
          <div className="mb-9 grid gap-5 lg:grid-cols-[1fr_1fr] lg:items-end" data-reveal>
            <div>
              <h2 className="h2">{heading(expertise.title)}</h2>
              <div className="mt-5"><TextLink href="/about/">About RDS Buildtech</TextLink></div>
            </div>
            <p className="max-w-[560px] text-[17px] text-muted lg:justify-self-end">{expertise.text}</p>
          </div>
          <ServiceCards items={services.map((s) => ({ ...s, sideImg: "/images/bldg.jpg", short: expertise.services[s.id] }))} />
        </div>
      </section>

      {/* One stripe of figures (2 x 2 on phones and tablets). All four are facts stated
          elsewhere on the site; update the years each year. */}
      <section id="numbers" className="bg-white py-[clamp(40px,4vw,60px)]">
        <h2 className="h2 wrap mb-8" data-reveal>RDS Buildtech <em>in Numbers</em></h2>
        <ul className="wrap grid grid-cols-2 gap-x-6 gap-y-9 lg:grid-cols-4 lg:gap-x-0" data-reveal>
          {[
            { value: "20+", label: "years of building, since 2005" },
            { value: "5", label: "services under one roof" },
            { value: "3", label: "cities: Delhi, Noida and Gurgaon" },
            { value: "1", label: "team, from first drawing to handover" },
          ].map((s) => (
            <li key={s.label} className="border-line lg:border-l lg:px-8 lg:first:border-l-0 lg:first:pl-0">
              <span className="block font-serif text-[clamp(44px,4.6vw,68px)] leading-none text-accent-dark">{s.value}</span>{" "}
              <span className="mt-2 block max-w-[220px] text-[15px] leading-snug text-balance text-muted sm:text-[17px]">{s.label}</span>
            </li>
          ))}
        </ul>
      </section>

      <ProjectShowcase id="projects" />
      <CtaBand
        as="h3"
        title={heading(projectsCta.title)}
        text={projectsCta.text}
        quote="/#contact"
        quoteLabel="Fill the Enquiry Form"
        waLabel="Chat on WhatsApp"
      />
      <AboutSplit id="about" />
      <Clients id="clients" title={heading(clientsCopy.title)} text={clientsCopy.text} />
      <Testimonials id="testimonials" title={heading(testimonialsCopy.title)} text={testimonialsCopy.text} items={testimonials} />
      <BlogTeaser id="blog" />
      <FaqSection image="/images/office.jpg" id="faq" items={faq.items} title={heading(faq.title)} text="" className="bg-white" more />
      <EnquirySection id="contact" title={heading(start.title)} text={start.text} formLabel="Fill the Enquiry Form" />
    </>
  );
}
