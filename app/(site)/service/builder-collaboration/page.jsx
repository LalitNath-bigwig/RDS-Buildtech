import PageHero from "@/components/layout/PageHero";
import CtaBand from "@/components/sections/CtaBand";
import Testimonials from "@/components/sections/Testimonials";
import { FaqSection } from "@/components/sections/FaqList";
import EnquirySection from "@/components/sections/EnquirySection";
import { PillLink } from "@/components/ui/Arrow";

export const metadata = {
  title: "Builder Collaboration for Your Plot | RDS Buildtech",
  description: "Builder collaboration for your plot or old house, with funded construction and written terms. Book a free consultation.",
};

const section = "py-[clamp(52px,6vw,88px)]";

/* All the text of this page is here, word for word from the client's document. Edit it in place. */
export default function BuilderCollaborationPage() {
  return (
    <>
      <PageHero
        wide
        crumbs={[{ label: "Services", href: "/#services" }, { label: "Builder Collaboration" }]}
        title={<>Builder Collaboration That Turns Your Old Property <em>Into a New Asset</em></>}
        lede="You own the land. We bring the funds, the team, and the construction experience. RDS Buildtech offers Builder Collaboration for owners who want to redevelop a plot or an ageing house without managing or financing the project alone. You receive newly built space, and in many agreements a payment as well, based on terms agreed in writing before work begins."
        quote="#quote"
        quoteLabel="Book a Free Site Consultation"
        phone={false}
        img="/images/hero.jpg"
        alt="Modern house with timber cladding, lit up at dusk"
      />

      <section className={`mt-[clamp(52px,6vw,88px)] bg-white ${section}`}>
        <div className="wrap">
          <div className="mb-12 grid gap-5 lg:grid-cols-2 lg:gap-20" data-reveal>
            <h2 className="h2">What’s Included in <em>Our Collaboration Model?</em></h2>
            <p className="text-[17px] text-muted">In a Builder Collaboration, the landowner contributes the property and the builder funds and completes the construction. The new floors, units, or sale value are then shared in an agreed ratio. Our Builder Collaboration scope typically covers the following.</p>
          </div>
          <ul className="grid gap-x-14 gap-y-10 lg:grid-cols-2 lg:gap-y-12">
            {[
              { title: "Site and Feasibility Study", text: "We study plot dimensions, road width, local building bylaws, and permissible floor area. This shows what can legally be built before anyone commits.", img: "/images/site-excavation.jpg", alt: "Excavators on a cleared site, seen from above" },
              { title: "Transparent Deal Structure", text: "We set out floor allocation, any monetary consideration, specifications, timelines and responsibilities in a written collaboration agreement. We recommend that your own lawyer review it.", img: "/images/agreement.jpg", alt: "Person signing papers at a desk" },
              { title: "Design and Approvals", text: "Our team prepares architectural and structural plans around your needs and coordinates building plan approvals with the relevant authority.", img: "/images/drawings.jpg", alt: "Pencil and scale ruler on a structural drawing" },
              { title: "Demolition and Grey Structure", text: "We clear the existing structure where needed and build the grey structure: foundation, columns, beams, slabs and masonry.", img: "/images/demolition.jpg", alt: "Old house interior opened up and propped during demolition" },
              { title: "Finishing and Interior Design", text: "Flooring, joinery, fittings, plumbing, electrical work and paint are completed to the agreed specification sheet. Interior Design support is available for your own floor.", img: "/images/living.jpg", alt: "Finished living room with a timber wall" },
              { title: "Handover and Documentation", text: "We hand over your share with the completion documents and ownership paperwork listed in the agreement.", img: "/images/keys.jpg", alt: "House keys beside a small model house" },
            ].map((s) => (
              <li key={s.title} className="grid gap-5 sm:grid-cols-[42%_1fr] sm:items-center sm:gap-7" data-reveal>
                <div className="media aspect-[4/3]"><img src={s.img} alt={s.alt} loading="lazy" /></div>
                <div>
                  <h3 className="font-serif text-[26px] leading-tight">{s.title}</h3>
                  <p className="mt-2.5 text-muted">{s.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Stock photos: replace with real RDS collaboration projects before launch */}
      <section className={section}>
        <div className="wrap" data-reveal>
          <h2 className="h2 mb-9">Our Collaboration <em>Projects</em></h2>
          <div className="grid gap-4 md:h-[clamp(480px,50vw,700px)] md:grid-cols-[1fr_0.8fr_0.8fr] md:grid-rows-[1.35fr_1fr]">
            <div className="media max-md:aspect-[4/3] md:row-span-2"><img src="/images/bldg.jpg" alt="Residential building seen from below" loading="lazy" className="md:absolute md:inset-0" /></div>
            <div className="media max-md:aspect-[4/3] md:col-span-2"><img src="/images/house.jpg" alt="Two-storey house with timber cladding" loading="lazy" className="md:absolute md:inset-0" /></div>
            <div className="media max-md:aspect-[4/3]"><img src="/images/house2.jpg" alt="White house with a pool" loading="lazy" className="md:absolute md:inset-0" /></div>
            <div className="media max-md:aspect-[4/3]"><img src="/images/villa.jpg" alt="Modern white villa with a terrace" loading="lazy" className="md:absolute md:inset-0" /></div>
          </div>
        </div>
      </section>

      <section className={`bg-sand ${section}`}>
        <div className="wrap grid gap-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20" data-reveal>
          <h2 className="h2">Trusted <em>By</em></h2>
          <p className="font-serif text-[clamp(22px,2.2vw,32px)] leading-[1.35]">Homeowners, families with jointly owned property, and plot investors can all consider Builder Collaboration.</p>
        </div>
      </section>

      <section className={`bg-white ${section}`}>
        <div className="wrap grid gap-9 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div className="h-fit lg:sticky lg:top-28" data-reveal>
            <h2 className="h2">Why Choose Us for <em>Builder Collaboration?</em></h2>
            <p className="mt-5 max-w-[440px] text-[17px] text-muted">Choosing a partner matters more than choosing a ratio. Your land is likely one of your most valuable assets, so the process should be clear at every stage.</p>
          </div>
          <ul className="border-t border-line" data-reveal>
            {[
              { title: "One accountable team", text: "Construction, Interior Design, Renovation, Grey Structure work and Collaboration sit under one roof." },
              { title: "Written specifications", text: "Brands, grades and finishes are listed, so “premium quality” has a clear meaning." },
              { title: "Milestone-based updates", text: "You know which stage is complete, what comes next and what needs your decision." },
              { title: "Legal clarity first", text: "Title documents and co-owner consent are checked before the Builder Collaboration agreement is signed." },
              { title: "Designed around your family", text: "Parking, lift, ventilation and room layouts are discussed early, when changes are easiest." },
            ].map((s) => (
              <li key={s.title} className="grid gap-2 border-b border-line py-6 sm:grid-cols-[230px_1fr] sm:gap-8">
                <h3 className="font-serif text-[24px] leading-tight">{s.title}</h3>
                <p className="text-muted">{s.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={`bg-sand ${section}`}>
        <ul className="wrap grid gap-8 sm:grid-cols-3">
          {[
            // Years is from "since 2005". The other two are DUMMY NUMBERS: replace with the real figures before launch
            { value: "20+", label: "Years of experience" },
            { value: "120+", label: "Happy Client" },
            { value: "25+", label: "Collaboration projects delivered" },
          ].map((s) => (
            <li key={s.label}>
              <span className="block font-serif text-[clamp(44px,4.6vw,68px)] leading-none text-accent-dark">{s.value}</span>{" "}
              <span className="mt-2 block text-[17px] text-muted">{s.label}</span>
            </li>
          ))}
        </ul>
      </section>

      <CtaBand
        title={<>Ready to Discuss <em>Your Builder Collaboration?</em></>}
        text="A short conversation can help you understand your options, your likely share, and the documents you will need."
        img="/images/grey2.jpg"
        quote="#quote"
        quoteLabel="Fill the Form"
        waLabel="WhatsApp Us"
        call
      />

      <section className={`bg-ink text-white ${section}`}>
        <div className="wrap" data-reveal>
          <div className="mb-10 grid gap-5 lg:grid-cols-2 lg:items-end lg:gap-20">
            <h2 className="h2">Your Project Timeline, <em>Step by Step</em></h2>
            <p className="text-[17px] text-white/85">From the first meeting to getting your keys, here is what to expect.</p>
          </div>
          <ol className="grid lg:grid-cols-5 lg:gap-x-7">
            {[
              { title: "Step 1: Choose Your Builder", text: "Visit completed projects, weigh each proposal, and put the agreed terms in writing.", time: "Typically 2 to 6 weeks" },
              { title: "Step 2: Plan and Permit", text: "Your new floors are designed around your family’s needs, and the drawings go to the authority for approval.", time: "Typically 2 to 6 months" },
              { title: "Step 3: Make Way for the New", text: "You shift to temporary accommodation on the terms in your agreement, and the old structure is cleared." },
              { title: "Step 4: Watch It Rise", text: "The foundation, structure and finishes take shape, with an update at each milestone.", time: "Around 18 to 24 months for a basement, stilt and four floors, including Step 3" },
              { title: "Step 5: Come Home", text: "After the completion certificate is issued, you receive your floors and documents and settle in." },
            ].map((s) => (
              <li key={s.title} className="border-t border-white/25 py-6">
                <h3 className="font-serif text-[24px] leading-tight lg:min-h-[60px]">{s.title}</h3>
                <p className="mt-2.5 text-white/85">{s.text}</p>
                {s.time && <p className="mt-3 text-accent-light italic">{s.time}</p>}
              </li>
            ))}
          </ol>
        </div>
      </section>

      <Testimonials
        title="Testimonials"
        items={[
          // Before launch, confirm each is a real client who agreed to their name being used
          { name: "Amit Verma, Delhi", work: "Builder Collaboration", quote: "RDS Buildtech helped us redevelop our old property through a builder collaboration. The team managed the construction, flooring and finishing work while keeping us updated throughout the project." },
          { name: "Neha Sharma, Gurgaon", work: "Property Redevelopment", quote: "We partnered with RDS Buildtech to rebuild our ageing house. From planning and design to construction and final finishing, everything was handled professionally." },
          { name: "Rajesh Kumar, Delhi", work: "Builder Collaboration", quote: "RDS Buildtech made the redevelopment of our family property much easier. The team guided us through the planning, construction and floor allocation process with clear communication at every stage." },
          { name: "Vikram Malhotra, Noida", work: "Residential Redevelopment", quote: "We wanted to make better use of our existing plot. RDS Buildtech handled the design, structural work and construction, helping us turn the old property into a well-planned residential space." },
          { name: "Priya Mehta, Delhi", work: "Old House Reconstruction", quote: "RDS Buildtech managed the demolition and reconstruction of our old house. The team paid attention to the layout, ventilation and finishing while keeping us informed about the progress." },
          { name: "Sandeep Arora, Gurgaon", work: "Builder Collaboration", quote: "Our experience with RDS Buildtech was smooth and well-organised. The team explained the collaboration process, discussed the construction specifications and coordinated the work from planning to handover." },
        ]}
      />

      <FaqSection
        title={<>Frequently Asked Questions <em>About Builder Collaboration</em></>}
        text=""
        className="bg-white"
        items={[
          { q: "Do I have to pay for construction in a Builder Collaboration?", a: "Usually the builder bears the construction cost. Upgrades, extra work, taxes and statutory charges depend on your agreement, so confirm each one in writing." },
          { q: "How is the sharing ratio decided?", a: "It depends on land value, location, plot size, permissible construction, specifications and market demand." },
          { q: "Which documents are required?", a: "You will generally need title documents, identity proof of all owners, property tax receipts, an approved plan if available, and details of any loan or dispute." },
          { q: "Do I lose ownership of my land?", a: "You do not hand over the whole property. The agreement defines which floors and what proportion of land rights go to the builder, and when that transfer happens." },
          { q: "Can jointly owned property be redeveloped?", a: "Yes, provided every legal owner consents and the title is clear." },
        ]}
      />

      <EnquirySection
        service="Collaboration"
        title={<>Start Your Builder Collaboration <em>With Clarity</em></>}
        text="Your old property can offer more space, better design and fresh value. Talk to RDS Buildtech about a Builder Collaboration plan that fits your plot and your family."
        buttons={<PillLink href="#quote">Schedule Your Consultation</PillLink>}
      />
    </>
  );
}
