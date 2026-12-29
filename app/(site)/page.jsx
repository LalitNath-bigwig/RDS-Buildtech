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
