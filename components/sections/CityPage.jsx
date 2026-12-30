import Hero from "./Hero";
import Intro from "./Intro";
import WorkList from "./WorkList";
import ServiceCards from "./ServiceCards";
import ProjectShowcase from "./ProjectShowcase";
import CtaBand from "./CtaBand";
import AboutSplit from "./AboutSplit";
import Testimonials from "./Testimonials";
import { FaqSection } from "./FaqList";
import EnquirySection from "./EnquirySection";
import { services, testimonials } from "@/content/data";
import { about } from "@/content/home";

const heading = ([a, b]) => <>{a} <em>{b}</em></>;

/* Landing page of one city: the home page's layout with that city's copy (content/cities.js),
   plus a section on building there. Links to the form stay on this page. */
export default function CityPage({ page }) {
  const { city, hero, heroCta, expertise, local, projectsCta, faq, start } = page;
  const waText = `Hi RDS Buildtech, I would like to discuss a project in ${city}.`;

  return (
    <>
      <Hero city={city} copy={hero} />
      <Intro copy={heroCta} waText={waText} />
      <WorkList {...local} title={heading(local.title)} className="bg-white" />

      <section id="services" className="bg-sand py-[clamp(52px,6vw,88px)]">
        <div className="wrap">
          <div className="mb-9 grid gap-5 lg:grid-cols-2 lg:items-end" data-reveal>
            <h2 className="h2">{heading(expertise.title)}</h2>
            <p className="max-w-[560px] text-[17px] text-muted lg:justify-self-end">{expertise.text}</p>
          </div>
          <ServiceCards items={services.map((s) => ({ ...s, sideImg: "/images/bldg.jpg", short: expertise.services[s.id] }))} />
        </div>
      </section>

      <ProjectShowcase id="projects" text="A look at the kinds of work we take on, from a single kitchen to a complete house." />
      <CtaBand
        title={heading(projectsCta.title)}
        text={projectsCta.text}
        quote="#contact"
        quoteLabel="Fill the Enquiry Form"
        waLabel="Chat on WhatsApp"
        waText={waText}
      />
      <AboutSplit id="about" copy={{ ...page.about, why: about.why }} />
      <Testimonials id="testimonials" title={<>Client <em>Testimonials</em></>} items={testimonials} />
      <FaqSection image="/images/office.jpg" id="faq" items={faq.items} title={heading(faq.title)} text="" className="bg-white" more />
      <EnquirySection id="contact" title={heading(start.title)} text={start.text} formLabel="Fill the Enquiry Form" waText={waText} />
    </>
  );
}
