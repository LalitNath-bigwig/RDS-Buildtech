import PageHero from "@/components/layout/PageHero";
import CtaBand from "@/components/sections/CtaBand";
import Areas from "@/components/sections/Areas";
import Testimonials from "@/components/sections/Testimonials";
import { FaqSection } from "@/components/sections/FaqList";
import EnquirySection from "@/components/sections/EnquirySection";
import { PillLink } from "@/components/ui/Arrow";
import { WhatsAppIcon } from "@/components/ui/Icons";
import { company, waLink } from "@/content/data";
import { areas } from "@/content/construction";

export const metadata = {
  title: "Home & Commercial Renovation Services | RDS Buildtech",
  description: "Home and commercial renovation services for kitchens, bathrooms, offices and shops. Get a clear quote from RDS Buildtech. Book a site visit.",
};

const section = "py-[clamp(52px,6vw,88px)]";

/* All the text of this page is here, word for word from the client's document. Edit it in place. */
export default function RenovationPage() {
  return (
    <>
      <PageHero
        wide
        crumbs={[{ label: "Services", href: "/#services" }, { label: "Renovation" }]}
        title={<>Renovation Services That Give Your Space <em>a Fresh Start</em></>}
        lede="A tired kitchen, a leaking bathroom, or an office that no longer fits your team can make every day harder. RDS Buildtech provides renovation services for homeowners and businesses who want spaces that look better, work better, and feel right. From the first site visit to the final finish, we plan the work around your needs, budget and schedule."
        quote="#quote"
        quoteLabel="Book a Site Visit"
        phoneLabel="Call Us:"
        img="/images/renovated-kitchen.jpg"
        alt="Bright renovated kitchen with an island and timber stools"
      />

      <section className={`mt-[clamp(52px,6vw,88px)] bg-white ${section}`}>
        <div className="wrap">
          <div className="mb-10 grid gap-5 lg:grid-cols-2 lg:gap-20" data-reveal>
            <h2 className="h2">Our <em>Renovation Services</em></h2>
            <p className="text-[17px] text-muted">Our renovation services cover single rooms, complete homes and commercial interiors. As a building and construction company that also offers interior design and grey structure work, we can look at both the structure and the style of your property.</p>
          </div>
          <ul className="grid gap-x-5 gap-y-10 md:grid-cols-2">
            {[
              { title: "Home Renovation", text: "Our home renovation services update your living room, bedrooms or entire house with improved layouts, new flooring, modern ceilings, fresh paint and better lighting.", img: "/images/home-interior.jpg", alt: "Living room with a corner sofa and framed wall art" },
              { title: "Kitchen and Bathroom Renovation", text: "These rooms work hard every day. Our renovation services improve storage, fittings, tiling, plumbing points, ventilation and waterproofing so they stay practical and easy to maintain.", img: "/images/bathroom.jpg", alt: "Bathroom with a bathtub and a countertop basin" },
              { title: "Commercial Renovation", text: "Our commercial renovation services refresh your office, shop or showroom with a layout that supports staff and welcomes customers. Work can be planned in phases to limit disruption to your business.", img: "/images/office.jpg", alt: "Office with a meeting table" },
              { title: "Interior Design Support", text: "We pair renovation services with interior design, helping you choose colours, materials, furniture layouts and finishes before work starts.", img: "/images/paint.jpg", alt: "Paint roller covering a wall in blue" },
            ].map((s) => (
              <li key={s.title} data-reveal>
                <div className="media aspect-[4/3] lg:aspect-[3/2]"><img src={s.img} alt={s.alt} loading="lazy" /></div>
                <h3 className="px-1 pt-5 font-serif text-[clamp(26px,2.2vw,32px)] leading-tight">{s.title}</h3>
                <p className="mt-2.5 max-w-[600px] px-1 text-muted">{s.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Numbers. To show them: put the real figures in place of 00, then delete this line and the closing one below.
      <section className={`bg-sand ${section}`}>
        <ul className="wrap grid gap-8 sm:grid-cols-3">
          {[
            { value: "00", label: "Projects Completed" },
            { value: "00", label: "Years of Experience" },
            { value: "00", label: "Happy Clients" },
          ].map((s) => (
            <li key={s.label}>
              <span className="block font-serif text-[clamp(44px,4.6vw,68px)] leading-none text-accent-dark">{s.value}</span>{" "}
              <span className="mt-2 block text-[17px] text-muted">{s.label}</span>
            </li>
          ))}
        </ul>
      </section>
      */}

      {/* Stock photos: replace with real RDS renovations before launch */}
      <section className={section}>
        <div className="wrap" data-reveal>
          <div className="mb-9 grid gap-5 lg:grid-cols-2 lg:gap-20">
            <h2 className="h2">Our Renovation <em>Projects</em></h2>
            <p className="text-[17px] text-muted">Every property has its own challenges. Explore recent work to see how our renovation services can solve problems of space, comfort, and appearance.</p>
          </div>
          <div className="grid gap-4 md:h-[clamp(420px,44vw,620px)] md:grid-cols-[1.7fr_1fr] md:grid-rows-2">
            <div className="media max-md:aspect-[4/3] md:row-span-2"><img src="/images/living.jpg" alt="Living room with a timber wall" loading="lazy" className="md:absolute md:inset-0" /></div>
            <div className="media max-md:aspect-[4/3]"><img src="/images/renovation.jpg" alt="Modern kitchen with white cabinets" loading="lazy" className="md:absolute md:inset-0" /></div>
            <div className="media max-md:aspect-[4/3]"><img src="/images/apartment.jpg" alt="Apartment living room with framed pictures" loading="lazy" className="md:absolute md:inset-0" /></div>
          </div>
        </div>
      </section>

      <CtaBand
        title={<>Have a Project <em>in Mind?</em></>}
        text="Share your property details and photos with our team. We will discuss your goals and suggest the renovation services that fit."
        img="/images/bedroom.jpg"
        quote="#quote"
        quoteLabel="Fill the Form"
        waLabel="WhatsApp Us"
        call
      />

      <Areas
        title={<>Areas <em>We Serve</em></>}
        text="RDS Buildtech offers renovation services in Delhi and nearby locations, including:"
        note="Not sure whether we cover your neighbourhood? Contact us with your address and project type."
        items={areas.items}
      />

      <section className={`bg-ink text-white ${section}`}>
        <div className="wrap grid gap-x-10 gap-y-9 md:grid-cols-2 lg:grid-cols-3 lg:gap-y-14" data-reveal>
          <div>
            <h2 className="h2">Why Choose <em>RDS Buildtech?</em></h2>
            <p className="mt-5 text-[17px] text-white/85">Choosing a contractor is about trust, communication, and careful work. Here is what you can expect from our renovation services:</p>
          </div>
          {[
            { title: "One team for connected needs", text: "Construction, interior design, renovation and grey structure work are available under one company." },
            { title: "Planning before building", text: "Before our renovation services begin, we define the scope, materials, and timeline early, so you know what is included." },
            { title: "Specialist collaboration", text: "We collaborate with specialists when a project calls for particular skills." },
            { title: "Clear communication", text: "You receive progress updates and can raise questions at each stage." },
            { title: "Attention to detail", text: "We check workmanship and finishing before handover." },
          ].map((s) => (
            <div key={s.title} className="border-t border-white/20 pt-5">
              <h3 className="font-serif text-[26px] leading-tight text-accent-light">{s.title}</h3>
              <p className="mt-2.5 text-white/85">{s.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className={section}>
        <div className="wrap" data-reveal>
          <h2 className="h2 mb-9">How It Works: <em>Our Renovation Services Process</em></h2>
          <ol className="grid gap-x-16 lg:grid-flow-col lg:grid-cols-2 lg:grid-rows-3">
            {[
              { title: "Consultation", text: "Tell us about your property, goals, budget, and preferred timeline." },
              { title: "Site assessment", text: "We inspect the space, take measurements, and look for damp, cracks, wiring faults, or other concerns." },
              { title: "Design and estimate", text: "You receive a proposed scope, design direction, material options, and cost estimate." },
              { title: "Agreement and schedule", text: "We confirm the work, payment stages and timeline before starting." },
              { title: "Renovation work", text: "Our team completes the approved tasks and keeps you informed of progress." },
              { title: "Final inspection and handover", text: "We walk through the space with you and address the remaining items." },
            ].map((s, i) => (
              <li key={s.title} className="grid grid-cols-[44px_1fr] items-baseline gap-x-2 border-t border-ink/15 py-6 sm:grid-cols-[64px_1fr]">
                <span aria-hidden="true" className="font-serif text-[30px] leading-none text-accent-dark italic">{i + 1}</span>
                <div>
                  <h3 className="font-serif text-[24px] leading-tight">{s.title}</h3>
                  <p className="mt-1.5 text-muted">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <Testimonials
        title={<>What Clients Say About <em>Our Renovation Services</em></>}
        items={[
          // Before launch, confirm each is a real client who agreed to their name being used
          { name: "Aarav Mehta, Delhi", work: "Home Renovation", quote: "RDS Buildtech renovated our home, including the bedrooms and living room. The new flooring, fresh paint, lighting and ceiling work gave our space a completely refreshed look." },
          { name: "Kavita Sharma, Gurgaon", work: "Kitchen Renovation", quote: "We wanted a more modern and functional kitchen. RDS Buildtech improved the cabinets, storage, tiles and fittings. The team did a great job with the renovation." },
          { name: "Rohit Malhotra, Noida", work: "Bathroom Renovation", quote: "RDS Buildtech upgraded our bathroom with new tiles, modern fittings, better lighting and waterproofing. The space looks cleaner, more modern and is much easier to maintain." },
          { name: "Sneha Kapoor, Delhi", work: "Office Renovation", quote: "RDS Buildtech renovated our office with new flooring, false ceilings, lighting and an improved workspace layout. The team managed the work well and delivered a professional finish." },
          { name: "Ankit Verma, Gurgaon", work: "Complete Home Renovation", quote: "We hired RDS Buildtech to renovate our old house, including flooring, wall painting, ceiling work and interior upgrades. The overall transformation was impressive, and the finishing was well done." },
        ]}
      />

      <FaqSection
        title={<>Frequently <em>Asked Questions</em></>}
        text=""
        className="bg-white"
        items={[
          { q: "What types of renovation services does RDS Buildtech provide?", a: "RDS Buildtech provides renovation services for homes, kitchens, bathrooms, offices and shops. Work may include layout changes, flooring, ceilings, painting, tiling, plumbing, electrical updates, extensions and interior design." },
          { q: "Can I live in my home during renovation?", a: "In many cases, yes, especially when only one or two rooms are being updated, and the work can be done in phases. For major structural, plumbing, or electrical work, temporary relocation may be safer and more comfortable. We will discuss how our renovation services can be phased after assessing your home." },
          { q: "Do you renovate old houses?", a: "Yes, we renovate old houses. We first check the structure, roof, wiring, pipes, and signs of damp. This helps identify necessary repairs before new finishes are added." },
          { q: "How do I contact RDS Buildtech for renovation?", a: "Call +91 88510 52325, email rdsbpl1985@gmail.com, or complete the form on our website. Include your location, property type, and the changes you want so we can respond with useful guidance." },
        ]}
      />

      <EnquirySection
        service="Renovation"
        title={<>Start Your Renovation <em>With RDS Buildtech</em></>}
        text="Your property should suit the way you live and work today. Speak with our team about renovation services that match your space, priorities, and budget."
        buttons={<>
          <PillLink href="#quote">Schedule Your Consultation</PillLink>
          <a href={waLink()} target="_blank" rel="noopener" className="btn btn-wa"><WhatsAppIcon size={16} /> WhatsApp Us: {company.phone}</a>
        </>}
      />
    </>
  );
}
