import Link from "next/link";
import CtaBand from "@/components/sections/CtaBand";
import Testimonials from "@/components/sections/Testimonials";
import { FaqSection } from "@/components/sections/FaqList";
import EnquirySection from "@/components/sections/EnquirySection";
import { PillLink } from "@/components/ui/Arrow";
import { PhoneIcon, WhatsAppIcon } from "@/components/ui/Icons";
import { company, waLink } from "@/content/data";

export const metadata = {
  title: "Construction Company in Gurgaon | RDS Buildtech",
  description: "RDS Buildtech is a construction company in Gurgaon for homes, commercial projects, grey structure, renovation, and interiors. Book a consultation.",
};

const section = "py-[clamp(52px,6vw,88px)]";
const waText = "Hi RDS Buildtech, I would like to discuss a project in Gurgaon.";

/* All the text of this page is here, word for word from the client's document. Edit it in place. */
export default function GurgaonPage() {
  return (
    <>
      <section className="pt-[clamp(112px,10vw,148px)] pb-[clamp(40px,5vw,72px)]">
        <div className="wrap">
          <div className="rise grid gap-7 lg:grid-cols-[1.15fr_1fr] lg:gap-20">
            <h1 className="text-[clamp(34px,4vw,60px)] leading-[1.08]">Construction Company in Gurgaon <em>for Residential &amp; Commercial Projects</em></h1>
            <div>
              <div className="text-[17px] text-muted">
                <p>Planning a new home, office, or commercial building? RDS Buildtech is a construction company in Gurgaon that handles your project from the first site visit to the final handover. We bring construction, grey structure work, interiors and renovation together, so you have one team to speak to and one plan to follow.</p>
                <p className="mt-4">Whether you own a plot, run a growing business or want to upgrade an older property, we shape the work around your needs, budget and timeline.</p>
              </div>
              <div className="mt-7 flex flex-wrap gap-2.5">
                <PillLink href="#contact">Book a Free Consultation</PillLink>
                <a href="#contact" className="btn btn-line">Request a Project Estimate</a>
              </div>
            </div>
          </div>
          <div className="media rise mt-[clamp(36px,4vw,60px)] aspect-[4/3] [animation-delay:0.15s] sm:aspect-[21/9]">
            <img src="/images/gurgaon-skyline.jpg" alt="Gurgaon skyline at sunset, with office towers and a wide road" fetchPriority="high" />
          </div>
          {/* Same figures as the Noida, interior design and construction pages: change them together. */}
          <ul className="mt-[clamp(28px,3vw,44px)] grid gap-x-8 gap-y-6 md:grid-cols-3" data-reveal>
            {[
              { value: "20+", label: "Years of Experience" }, // since 2005
              // DUMMY NUMBERS: replace both with the real figures before launch
              { value: "150+", label: "Projects Completed" },
              { value: "120+", label: "Happy Clients" },
            ].map((s) => (
              <li key={s.label} className="border-line max-md:grid max-md:grid-cols-[130px_1fr] max-md:items-center max-md:gap-4 md:border-l md:pl-8 md:first:border-l-0 md:first:pl-0">
                <span className="block font-serif text-[clamp(44px,4.6vw,68px)] leading-none text-accent-dark">{s.value}</span>{" "}
                <span className="block text-[17px] text-muted md:mt-2">{s.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Stock photos: replace with real RDS projects before launch. Collaboration is first: it is the main service. */}
      <section id="services" className={`bg-sand ${section}`}>
        <div className="wrap">
          <div className="mb-10 grid gap-5 lg:grid-cols-2 lg:items-end lg:gap-20" data-reveal>
            <h2 className="h2">Our <em>Construction Services</em></h2>
            <p className="text-[17px] text-muted">Every property has its own demands. As a construction company in Gurgaon, we offer services you can take individually or as a complete package.</p>
          </div>
          {/* Phones: swipe sideways, with the next card showing at the edge */}
          <div className="rail flex snap-x snap-mandatory gap-4 overflow-x-auto max-sm:-mx-[clamp(18px,4vw,48px)] max-sm:scroll-px-[clamp(18px,4vw,48px)] max-sm:px-[clamp(18px,4vw,48px)] sm:grid sm:overflow-visible md:grid-cols-2 lg:grid-cols-6">
            <article className="grid rounded-[var(--radius-card)] bg-panel p-2.5 text-white max-sm:w-[84vw] max-sm:shrink-0 max-sm:snap-start max-sm:content-start md:col-span-2 lg:col-span-6 lg:grid-cols-[1.15fr_1fr]" data-reveal>
              <div className="p-4 pb-6 max-lg:order-2 max-lg:pt-6 sm:p-6 lg:self-center lg:p-[clamp(32px,4vw,60px)]">
                <h3 className="font-serif text-[clamp(28px,2.8vw,40px)] leading-tight text-accent-light"><Link href="/service/builder-collaboration/" className="transition-colors hover:text-accent-pale">Collaboration Projects</Link></h3>
                <p className="mt-4 text-[17px] text-white/85">If you own an old house or a vacant plot in Gurgaon and want to redevelop it, our collaboration model may suit you. In a typical arrangement, the owner contributes the land, and the builder funds and completes construction. Floors or value are then shared as per a written agreement. We recommend an independent legal review before you sign.</p>
              </div>
              <div className="media aspect-[16/9] rounded-[20px] lg:aspect-auto lg:min-h-[360px]"><img src="/images/keys.jpg" alt="House keys beside a small model house" loading="lazy" className="lg:absolute lg:inset-0" /></div>
            </article>
            {[
              { title: "Residential Construction", href: "/service/construction/", wide: true, text: "We build independent houses, builder floors and villas designed for the way your family lives. We plan room layouts, natural light, ventilation, storage and parking before work begins. You get clear drawings, a defined scope and regular updates, so you know what is being built and why.", img: "/images/house.jpg", alt: "Two-storey house with timber cladding" },
              { title: "Commercial Construction", href: "/service/construction/", wide: true, text: "Offices, retail outlets, showrooms and mixed-use buildings need practical planning. We focus on usable floor space, movement of people, building services and safety requirements. Our team coordinates the stages of work to help you prepare for opening with fewer surprises.", img: "/images/grey2.jpg", alt: "Site team on a large concrete slab beside laid reinforcement" },
              { title: "Grey Structure Construction", href: "/service/grey-structure-services/", text: "The grey structure is the skeleton of your building. It typically covers excavation, foundation, columns, beams, slabs, brickwork, plaster and the concealed lines for plumbing and electrical work. We check reinforcement, concrete, curing and waterproofing at key stages, because mistakes here are costly to correct later. The exact inclusions are listed in your quotation.", img: "/images/construction.jpg", alt: "Workers cutting steel beside column reinforcement on a concrete slab" },
              { title: "Renovation", href: "/service/renovation-services/", text: "Renovation can give an old home or workplace a fresh start without rebuilding it. We handle layout changes, bathroom and kitchen upgrades, flooring, painting, seepage repair and rewiring. Before removing or altering any wall, we assess its role in the structure.", img: "/images/renovation.jpg", alt: "Modern kitchen with white cabinets" },
              { title: "Interior Design", href: "/service/interior-design/", last: true, text: "Good interiors should look right and work well every day. We design living rooms, bedrooms, modular kitchens, wardrobes, reception areas and work zones. Materials, colours, lighting and furniture layouts are agreed with you before execution starts.", img: "/images/home-interior.jpg", alt: "Living room with a corner sofa and framed wall art" },
            ].map((s) => (
              <article key={s.title} className={`rounded-[var(--radius-card)] bg-white p-2.5 max-sm:w-[84vw] max-sm:shrink-0 max-sm:snap-start ${s.wide ? "lg:col-span-3" : "lg:col-span-2"} ${s.last ? "md:max-lg:col-span-2" : ""}`} data-reveal>
                <div className={`media rounded-[20px] ${s.wide ? "aspect-[16/9]" : "aspect-[4/3]"} ${s.last ? "md:max-lg:aspect-[21/9]" : ""}`}><img src={s.img} alt={s.alt} loading="lazy" /></div>
                <div className="p-3.5 pt-5">
                  <h3 className="font-serif text-[26px] leading-tight"><Link href={s.href} className="transition-colors hover:text-accent-dark">{s.title}</Link></h3>
                  <p className="mt-2.5 text-base text-muted">{s.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Stock photos: replace with real RDS projects before launch */}
      <section id="projects" className={section}>
        <div className="wrap" data-reveal>
          <h2 className="h2 mb-9">Our <em>Portfolio</em></h2>
          <div className="grid grid-cols-2 gap-4 md:h-[clamp(420px,46vw,640px)] md:grid-cols-[1fr_1fr_1.1fr] md:grid-rows-2">
            <div className="media max-md:col-span-2 max-md:aspect-[4/3] md:col-span-2"><img src="/images/villa.jpg" alt="Modern white villa with a terrace" loading="lazy" className="md:absolute md:inset-0" /></div>
            <div className="media max-md:col-span-2 max-md:aspect-[4/3] md:col-start-3 md:row-span-2 md:row-start-1"><img src="/images/bldg.jpg" alt="Residential building seen from below" loading="lazy" className="md:absolute md:inset-0" /></div>
            <div className="media max-md:aspect-square"><img src="/images/office.jpg" alt="Office with a meeting table" loading="lazy" className="md:absolute md:inset-0" /></div>
            <div className="media max-md:aspect-square"><img src="/images/kitchen.jpg" alt="White kitchen with an island and pendant lights" loading="lazy" className="md:absolute md:inset-0" /></div>
          </div>
        </div>
      </section>

      <section id="process" className={`bg-ink text-white ${section}`}>
        <div className="wrap" data-reveal>
          <div className="mb-10 grid gap-5 lg:grid-cols-[1.2fr_0.8fr] lg:items-end lg:gap-20">
            <h2 className="h2">Step-by-Step Construction Process <em>from Planning to Final Handover</em></h2>
            <p className="text-[17px] text-white/85">A clear process keeps decisions organised and costs visible. Here is how your project moves forward.</p>
          </div>
          <ol className="grid gap-x-8 sm:grid-cols-2 sm:gap-y-6 lg:grid-cols-4 lg:gap-y-10">
            {[
              { title: "Consultation and site visit", text: "We discuss your requirements, budget, and preferred timeline, then study the plot or existing property." },
              { title: "Planning and design", text: "We prepare layouts and design concepts, and refine them with your feedback." },
              { title: "Estimate and agreement", text: "You receive a scope of work, material specifications, payment stages, and a proposed schedule in writing." },
              { title: "Approvals and documentation", text: "We help you prepare for the building plan approvals and permissions that apply to your property. Timelines depend on the concerned authorities." },
              { title: "Site preparation and foundation", text: "The site is cleared, marked, and excavated. Foundation work follows the structural drawings." },
              { title: "Grey structure", text: "Columns, beams, slabs and walls take shape, along with concealed service lines and waterproofing." },
              { title: "Finishing and interiors", text: "We complete flooring, doors, windows, fittings, paint, and interior elements." },
              { title: "Quality check and handover", text: "We walk through the property with you, record pending points, correct them, and hand over the keys and relevant documents." },
            ].map((s, i) => (
              <li key={s.title} className="border-t border-white/25 py-5 max-sm:grid max-sm:grid-cols-[44px_1fr]">
                <span aria-hidden="true" className="block font-serif text-[30px] leading-none text-accent-light italic sm:mb-4 sm:text-[40px]">{i + 1}</span>
                <div>
                  <h3 className="font-serif text-[24px] leading-tight">{s.title}</h3>
                  <p className="mt-2 text-white/85">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <CtaBand
        title={<>Ready to Turn Your Plans <em>Into a Building?</em></>}
        text="Tell us about your plot, property, or idea. We will understand your requirements, visit the site, and explain the scope, estimate, and timeline before work begins."
        img="/images/drawings.jpg"
        quote="#contact"
        quoteLabel="Fill the Form"
        waLabel="WhatsApp Us"
        waText={waText}
        call
      />

      <section className={`bg-white ${section}`}>
        <div className="wrap" data-reveal>
          <div className="mb-10 grid gap-5 lg:grid-cols-2 lg:items-end lg:gap-20">
            <h2 className="h2">Why Choose RDS Buildtech as a <em>Construction Company in Gurgaon?</em></h2>
            <p className="text-[17px] text-muted">Choosing a builder is a major decision. You need clarity before work starts and communication while it continues. Here is what you can expect from us.</p>
          </div>
          <ul className="grid gap-x-10 gap-y-8 md:grid-cols-2 lg:grid-cols-3 lg:gap-y-12">
            {[
              { title: "One point of coordination", text: "Design, civil work, finishing, and interiors are managed together, which reduces gaps between separate contractors." },
              { title: "Written scope and specifications", text: "Brands, materials and inclusions are recorded, so you can compare and approve them with confidence." },
              { title: "Stage-wise quality checks", text: "Important work is reviewed before it gets covered by the next layer." },
              { title: "Regular progress updates", text: "You stay informed through site visits, photos and scheduled discussions." },
              { title: "Planning for local conditions", text: "We consider Gurgaon’s hot summers, monsoon waterlogging and seepage risks while planning insulation, drainage and waterproofing." },
              { title: "Flexible engagement", text: "Hire us for a grey structure, a renovation, interiors or the complete build." },
            ].map((s) => (
              <li key={s.title} className="border-t border-ink/20 pt-5">
                <h3 className="font-serif text-[26px] leading-tight">{s.title}</h3>
                <p className="mt-2.5 text-muted">{s.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Testimonials
        id="testimonials"
        title={<>What Our Clients Say <em>About Our Construction Company in Gurgaon</em></>}
        items={[
          // Before launch, confirm each is a real client who agreed to their name being used
          { name: "Rahul Sharma, Gurgaon", work: "Residential Construction", quote: "We hired RDS Buildtech for our residential house construction. The team handled the structural work, brickwork, and finishing with proper planning. We are happy with the overall work." },
          { name: "Amit Verma, Gurgaon", work: "Commercial Construction", quote: "We approached RDS Buildtech for our commercial building construction. The team managed the civil work, space planning, and site execution professionally. The overall experience was smooth." },
          { name: "Sandeep Malhotra, Gurgaon", work: "Grey Structure Construction", quote: "RDS Buildtech completed the grey structure of our house, including foundation, columns, slabs and brickwork. The team kept us updated and paid attention to the construction details." },
          { name: "Neeraj Kapoor, Gurgaon", work: "Renovation Services", quote: "We hired RDS Buildtech to renovate our old house. They worked on the flooring, kitchen, bathrooms and painting. The changes made the space more functional and refreshed its overall look." },
          { name: "Priya Mehta, Gurgaon", work: "Interior Design Services", quote: "RDS Buildtech helped us redesign our living room, bedrooms and modular kitchen. The team understood our preferences and selected materials and designs that suited our requirements." },
          { name: "Amit Khanna, Gurgaon", work: "Builder Collaboration", quote: "We approached RDS Buildtech for a builder collaboration on our residential plot. The team explained the floor-sharing arrangement, construction specifications and project responsibilities clearly, which helped us understand the process." },
          { name: "Vikas Arora, Gurgaon", work: "Complete Construction", quote: "We hired RDS Buildtech for our complete home construction, from initial planning to final finishing. The team coordinated different stages of work and kept us informed about the project progress." },
        ]}
      />

      <FaqSection
        id="faq"
        title={<>Frequently <em>Asked Questions</em></>}
        text=""
        className="bg-white"
        items={[
          { q: "What services does RDS Buildtech provide in Gurgaon?", a: "We provide residential and commercial construction, grey structure construction, renovation, interior design, and collaboration projects." },
          { q: "How long does it take to build a house?", a: "The schedule depends on the size and design of the house, approvals, weather and any government restrictions on construction during high pollution periods. We share a proposed timeline with your agreement." },
          { q: "Do you offer only grey structure construction?", a: "Yes. You can hire us for the grey structure alone and arrange finishing later, or ask us to complete the entire project." },
          { q: "How do I choose the right construction company in Gurgaon?", a: "Review past work, speak with earlier clients, compare written specifications, and check payment terms. The lowest quotation may leave out items that another includes." },
          { q: "Do you work outside Gurgaon?", a: "Yes, we work in different locations. Share your site address, and we will confirm availability." },
        ]}
      />

      <EnquirySection
        id="contact"
        title={<>Build With <em>a Clear Plan</em></>}
        text="Your project deserves careful planning and honest conversations. Speak with RDS Buildtech, your construction company in Gurgaon, about your plot, property, or design idea. We will listen, visit the site, and explain the next steps."
        buttons={<>
          <a href={company.phoneHref} className="btn btn-line"><PhoneIcon size={16} /> Call: {company.phone}</a>
          <a href={waLink(waText)} target="_blank" rel="noopener" className="btn btn-wa"><WhatsAppIcon size={16} /> WhatsApp Us</a>
        </>}
      />
    </>
  );
}
