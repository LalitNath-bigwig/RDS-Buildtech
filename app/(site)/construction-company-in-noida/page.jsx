import Link from "next/link";
import Testimonials from "@/components/sections/Testimonials";
import { FaqSection } from "@/components/sections/FaqList";
import EnquirySection from "@/components/sections/EnquirySection";
import { PillLink } from "@/components/ui/Arrow";
import { PhoneIcon, WhatsAppIcon } from "@/components/ui/Icons";
import { company, waLink } from "@/content/data";

export const metadata = {
  title: "Construction Company in Noida | RDS Buildtech",
  description: "RDS Buildtech is a construction company in Noida for new homes, interiors, and renovation. Book a site visit.",
};

const section = "py-[clamp(52px,6vw,88px)]";
const whatsapp = waLink("Hi RDS Buildtech, I would like to discuss a project in Noida.");

/* All the text of this page is here, word for word from the client's document. Edit it in place.
   It has its own design: the home page's layout does not fit this text. */
export default function NoidaPage() {
  return (
    <>
      <section className="pt-[clamp(104px,9vw,132px)] pb-[clamp(40px,5vw,72px)]">
        <div className="wrap grid gap-[clamp(32px,5vw,72px)] lg:grid-cols-[1.15fr_0.85fr]">
          <div className="rise self-center lg:py-10">
            <h1 className="text-[clamp(34px,4vw,60px)] leading-[1.08]">Construction Company in Noida <em>for Homes and Commercial Spaces</em></h1>
            <div className="mt-6 max-w-[600px] text-[17px] text-muted">
              <p>Building in Noida takes more than bricks and cement. It takes clear planning, sound engineering, and a team that keeps you informed. RDS Buildtech is a construction company in Noida that helps plot owners, families, and businesses turn their plans into strong, usable spaces.</p>
              <p className="mt-4">From the first drawing to the final handover, we manage construction, grey structure, interiors, renovation, and collaboration projects.</p>
            </div>
            <div className="mt-8 flex flex-wrap gap-2.5">
              <a href={whatsapp} target="_blank" rel="noopener" className="btn btn-wa"><WhatsAppIcon size={16} /> WhatsApp Us</a>
              <a href={company.phoneHref} className="btn btn-line"><PhoneIcon size={16} /> Call Now</a>
              <PillLink href="#contact">Fill the Form</PillLink>
            </div>
          </div>
          <div className="media rise aspect-[4/3] [animation-delay:0.15s] lg:aspect-auto lg:min-h-[560px]">
            <img src="/images/area-noida.jpg" alt="Lit buildings in Noida at night" fetchPriority="high" className="lg:absolute lg:inset-0" />
          </div>
        </div>
      </section>

      {/* Same figures as the interior design and construction pages: change them together. */}
      <section className="bg-white py-[clamp(28px,3vw,44px)]">
        <ul className="wrap grid gap-x-8 gap-y-6 md:grid-cols-3" data-reveal>
          {[
            { value: "20+", label: "Years of Experience" }, // since 2005
            // DUMMY NUMBERS: replace both with the real figures before launch
            { value: "150+", label: "Projects Completed" },
            { value: "120+", label: "Happy Clients" },
          ].map((s) => (
            <li key={s.label} className="flex items-center gap-4 max-md:grid max-md:grid-cols-[130px_1fr]">
              <span className="font-serif text-[clamp(44px,4.6vw,68px)] leading-none text-accent-dark">{s.value}</span>{" "}
              <span className="text-[17px] text-muted">{s.label}</span>
            </li>
          ))}
        </ul>
      </section>

      <section id="services" className={`bg-sand ${section}`}>
        <div className="wrap">
          <div className="mb-10 grid gap-5 lg:grid-cols-2 lg:items-end lg:gap-20" data-reveal>
            <h2 className="h2">Our <em>Services</em></h2>
            <p className="text-[17px] text-muted">As a full-service construction company in Noida, we let you hire one team for a complete project or for a single stage of work.</p>
          </div>
          {/* Stock photos: replace with real RDS projects before launch. Collaboration is first: it is the main service. */}
          <article className="grid rounded-[var(--radius-card)] bg-panel p-2.5 text-white lg:grid-cols-[1fr_1.15fr]" data-reveal>
            <div className="media aspect-[16/9] rounded-[20px] lg:aspect-auto"><img src="/images/agreement.jpg" alt="Person signing papers at a desk" loading="lazy" className="lg:absolute lg:inset-0" /></div>
            <div className="p-4 pt-6 sm:p-6 lg:p-[clamp(32px,4vw,60px)]">
              <h3 className="font-serif text-[clamp(28px,2.8vw,40px)] leading-tight text-accent-light"><Link href="/service/builder-collaboration/" className="transition-colors hover:text-accent-pale">Collaboration (Specialist)</Link></h3>
              <p className="mt-4 text-[17px] text-white/85">Do you own an old house or a vacant plot but do not want to fund construction on your own? Under a builder collaboration, the owner contributes the land and the builder develops it. Built-up floors, money, or both are shared as per a written agreement.</p>
              <p className="mt-4 text-[17px] text-white/85">We discuss floor allocation, specifications, timelines, and responsibilities before work starts. We also advise owners to get the agreement and title documents reviewed by an independent lawyer.</p>
            </div>
          </article>
          <ul className="mt-[clamp(16px,2vw,28px)] -mb-[clamp(24px,2.6vw,36px)]">
            {[
              { title: "Construction", href: "/service/construction/", text: "We build independent houses, builder floors, villas and commercial buildings. Our scope covers planning, structural work, services, finishing and handover. Each stage is checked before the next one begins, so problems are found early and not hidden behind plaster.", img: "/images/construction.jpg", alt: "Workers cutting steel beside column reinforcement on a concrete slab" },
              { title: "Grey Structure", href: "/service/grey-structure-services/", text: "The grey structure is the backbone of your building. It includes excavation, foundation, columns, beams, slabs, brickwork and plaster, along with agreed plumbing and electrical provisions. We follow approved structural drawings and pay close attention to steel placement, concrete mix, curing, and waterproofing.", img: "/images/grey.jpg", alt: "Building frame under construction with cranes above it" },
              { title: "Interior Design", href: "/service/interior-design/", text: "Good interiors should look right and work well every day. We design living rooms, bedrooms, modular kitchens, wardrobes, offices and retail spaces. Layouts, materials, lighting and storage are planned around how you actually use the space.", img: "/images/living.jpg", alt: "Bright living room with a timber feature wall" },
              { title: "Renovation", href: "/service/renovation-services/", text: "Older properties often need better layouts, fresh finishes or repairs to seepage, wiring and plumbing. We inspect the existing structure first, then suggest changes that are safe and practical. This can be a single bathroom upgrade or a complete home makeover.", img: "/images/renovated-kitchen.jpg", alt: "Bright renovated kitchen with an island and timber stools" },
            ].map((s) => (
              <li key={s.title} className="group grid gap-6 border-ink/15 not-first:border-t py-[clamp(24px,2.6vw,36px)] md:grid-cols-2 md:items-center md:gap-[clamp(32px,5vw,80px)]" data-reveal>
                <div className="media aspect-[4/3] md:aspect-[16/9] md:group-even:order-2"><img src={s.img} alt={s.alt} loading="lazy" /></div>
                <div>
                  <h3 className="font-serif text-[clamp(28px,2.8vw,40px)] leading-tight"><Link href={s.href} className="transition-colors hover:text-accent-dark">{s.title}</Link></h3>
                  <p className="mt-3 max-w-[560px] text-[17px] text-muted">{s.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Stock photos: replace with real RDS projects before launch */}
      <section id="projects" className="pt-[clamp(52px,6vw,88px)] pb-4">
        <div className="wrap" data-reveal>
          <div className="mb-9 grid gap-5 lg:grid-cols-2 lg:items-end lg:gap-20">
            <h2 className="h2">Our <em>Portfolio</em></h2>
            <p className="text-[17px] text-muted">A portfolio shows how a construction company in Noida plans, builds, and finishes real projects. <Link href="/projects/" className="text-ink underline decoration-ink/30 underline-offset-4 hover:decoration-ink">Explore our work</Link> across residential, commercial and interior categories.</p>
          </div>
          <div className="grid gap-4 md:h-[clamp(420px,44vw,620px)] md:grid-cols-[1.7fr_1fr] md:grid-rows-2">
            <div className="media max-md:aspect-[4/3] md:row-span-2"><img src="/images/house2.jpg" alt="White house with a pool" loading="lazy" className="md:absolute md:inset-0" /></div>
            <div className="media max-md:aspect-[4/3]"><img src="/images/office.jpg" alt="Office with a meeting table" loading="lazy" className="md:absolute md:inset-0" /></div>
            <div className="media max-md:aspect-[4/3]"><img src="/images/bedroom.jpg" alt="Bedroom with an upholstered bed and full-height curtains" loading="lazy" className="md:absolute md:inset-0" /></div>
          </div>
        </div>
      </section>

      <section className="pb-[clamp(52px,6vw,88px)]">
        <div className="wrap">
          <div className="relative overflow-hidden rounded-[36px] bg-ink text-white" data-reveal>
            <img src="/images/villa.jpg" alt="" loading="lazy" className="absolute inset-0 size-full object-cover" />
            <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(15,14,11,0.9),rgba(15,14,11,0.6))]" />
            <div className="relative grid gap-7 p-[clamp(24px,5vw,72px)] lg:grid-cols-[1fr_auto] lg:items-end">
              <div>
                <h2 className="h2">Like What <em>You See?</em></h2>
                <p className="mt-4 max-w-[560px] text-[17px] text-white/85">Tell us which style or project type suits you. We will help you plan a space that fits your plot, lifestyle and budget.</p>
              </div>
              <PillLink href="#contact" variant="light">Discuss Your Project</PillLink>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className={`bg-white ${section}`}>
        <div className="wrap">
          <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20" data-reveal>
            <h2 className="h2">About <em>RDS Buildtech</em></h2>
            <div>
              <p className="text-[17px] text-muted">RDS Buildtech works in the building and construction sector, offering construction, interior design, renovation, grey structure and collaboration services. Our aim is simple: build with care, communicate clearly, and stand by the agreed scope.</p>
              <p className="mt-4 text-[17px] text-muted">Choosing a construction company in Noida is a major decision, so we keep the process open. You receive a defined scope, a list of materials and brands, a work schedule and payment stages linked to progress. If you want a change midway, we explain its effect on cost and time before acting on it.</p>
            </div>
          </div>
          <div className="mt-[clamp(48px,5vw,76px)]" data-reveal>
            <h2 className="h2">Why Work <em>With Us</em></h2>
            <ul className="mt-8 grid gap-x-10 gap-y-7 md:grid-cols-3">
              {[
                { title: "Clear quotations", text: "Inclusions and exclusions are written down, which makes comparison easier." },
                { title: "Site supervision", text: "Work is reviewed at key stages, including foundation, slab casting and waterproofing." },
                { title: "Material clarity", text: "Grades and brands are agreed before purchase." },
              ].map((s) => (
                <li key={s.title} className="border-t border-ink/20 pt-5">
                  <h3 className="font-serif text-[26px] leading-tight">{s.title}</h3>
                  <p className="mt-2.5 text-muted">{s.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section id="process" className={`bg-ink text-white ${section}`}>
        <div className="wrap grid gap-9 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div className="h-fit lg:sticky lg:top-28" data-reveal>
            <h2 className="h2">How It Works: <em>Our Process</em></h2>
            <p className="mt-5 max-w-[440px] text-[17px] text-white/85">A dependable construction company in Noida should make each step easy to follow. Here is how we take your project forward.</p>
          </div>
          <ol className="border-t border-white/20" data-reveal>
            {[
              { title: "Consultation", text: "We discuss your requirements, budget, preferred timeline, and the type of service you need." },
              { title: "Site Visit and Study", text: "Our team checks the plot or property, access, surroundings, and existing condition." },
              { title: "Design and Estimate", text: "We prepare layouts and an itemised estimate. You can review materials and request revisions before approval." },
              { title: "Agreement and Approvals", text: "Scope, payment stages, and timelines are recorded in writing. Building plans and other permissions are arranged as applicable under Noida Authority rules." },
              { title: "Construction and Quality Checks", text: "Work begins as per the schedule. Supervisors check quality at each stage and share updates with you." },
              { title: "Handover", text: "We walk through the finished space with you, note pending points, complete corrections, and hand over the project." },
            ].map((s, i) => (
              <li key={s.title} className="grid grid-cols-[44px_1fr] items-baseline gap-x-2 border-b border-white/20 py-6 sm:grid-cols-[64px_1fr]">
                <span aria-hidden="true" className="font-serif text-[30px] leading-none text-accent-light italic">{i + 1}</span>
                <div>
                  <h3 className="font-serif text-[24px] leading-tight">{s.title}</h3>
                  <p className="mt-1.5 text-white/85">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <Testimonials
        id="testimonials"
        title="Testimonials"
        text="What Our Clients Say"
        items={[
          // Before launch, confirm each is a real client who agreed to their name being used
          { name: "Vikram Sharma, Noida", work: "Residential Construction", quote: "RDS Buildtech handled our home construction, including foundation work, RCC structure, brickwork and finishing. The team kept us updated throughout the project, and we are happy with the overall quality." },
          { name: "Aarav Mehta, Delhi", work: "Home Renovation", quote: "RDS Buildtech renovated our home, including the bedrooms and living room. The new flooring, fresh paint, lighting and ceiling work gave our space a completely refreshed look." },
          { name: "Rohit Malhotra, Noida", work: "Grey Structure Construction", quote: "We hired RDS Buildtech for our property’s grey structure work, including foundation, columns, beams, slab casting and brickwork. The team paid attention to the structural details and kept the work organised." },
          { name: "Neha Kapoor, Noida", work: "Interior Design", quote: "RDS Buildtech designed our living room, bedrooms and modular kitchen. The team helped us with furniture layouts, lighting, wardrobes and material selection. The final interiors look beautiful and feel practical." },
          { name: "Karan Verma, Greater Noida", work: "Commercial Construction", quote: "We hired RDS Buildtech for our commercial building construction, including civil work, electrical provisions, flooring and finishing. The team understood our requirements and delivered a functional space." },
          { name: "Amit Khanna, Noida", work: "Builder Collaboration", quote: "We approached RDS Buildtech for a builder collaboration on our residential plot. The team explained the floor-sharing arrangement, construction specifications and project responsibilities clearly, which helped us understand the process." },
        ]}
      />

      <FaqSection
        id="faq"
        title={<>Frequently <em>Asked Questions</em></>}
        text=""
        className="bg-white"
        items={[
          { q: "How do I choose the right construction company in Noida?", a: "Check completed and ongoing projects, speak with past clients, and ask for an itemised quotation. Compare material specifications, supervision, payment terms and timelines, not only the rate per square foot." },
          { q: "What is included in grey structure construction?", a: "It usually includes excavation, foundation, the RCC frame, brickwork, plaster and agreed service provisions. Flooring, paint, fittings and fixtures are generally excluded. Always confirm the list in your quotation." },
          { q: "Do you offer turnkey construction services?", a: "Yes. We can manage design, civil work, services, finishing, and interiors under one agreed scope." },
          { q: "Can you renovate a home while we are living in it?", a: "Smaller or phased renovations can often be done while the home is occupied. Structural changes or major plumbing and electrical work may require you to move out for a period." },
          { q: "How does a builder collaboration work?", a: "The plot owner provides the land and the builder funds and completes construction. Both sides share floors, money, or both under a written agreement, ideally registered and reviewed by a legal expert." },
        ]}
      />

      <EnquirySection
        id="contact"
        title={<>Start Your Project <em>With RDS Buildtech</em></>}
        text="Whether you need a new building, a grey structure, fresh interiors or a redevelopment partner, speak with a construction company in Noida that puts the plan in writing before work begins."
        buttons={<>
          <a href={company.phoneHref} className="btn btn-line"><PhoneIcon size={16} /> Call: {company.phone}</a>
          <a href={whatsapp} target="_blank" rel="noopener" className="btn btn-wa"><WhatsAppIcon size={16} /> WhatsApp Us</a>
        </>}
      />
    </>
  );
}
