import PageHero from "@/components/layout/PageHero";
import CtaBand from "@/components/sections/CtaBand";
import Areas from "@/components/sections/Areas";
import Testimonials from "@/components/sections/Testimonials";
import { FaqSection } from "@/components/sections/FaqList";
import EnquirySection from "@/components/sections/EnquirySection";
import { PillLink } from "@/components/ui/Arrow";
import { PhoneIcon } from "@/components/ui/Icons";
import { company } from "@/content/data";
import { areas } from "@/content/construction";

export const metadata = {
  title: "Interior Design Services for Home & Office | RDS Buildtech",
  description: "Interior design services for homes and offices by RDS Buildtech. Modular kitchens to turnkey fit-outs. Book a consultation.",
};

const section = "py-[clamp(52px,6vw,88px)]";

/* All the text of this page is here, word for word from the client's document. Edit it in place. */
export default function InteriorDesignPage() {
  return (
    <>
      <PageHero
        wide
        crumbs={[{ label: "Services", href: "/#services" }, { label: "Interior Design" }]}
        title={<>Interior Design Services That Turn Your Space into <em>a Place You Love</em></>}
        lede={[
          "Your space should look good, work hard, and feel like yours. RDS Buildtech offers interior design services that bring planning, design, and site execution together, so your ideas don’t get lost between a drawing and the finished room.",
          "Whether you are moving into a new flat, upgrading a family home or setting up an office, we help you make clear choices about layout, materials, lighting and budget before work begins.",
        ]}
        quote="#quote"
        quoteLabel="Get a quote"
        phone={false}
        img="/images/living.jpg"
        alt="Bright living room with a timber feature wall"
      />

      <section className={`mt-[clamp(52px,6vw,88px)] bg-white ${section}`}>
        <div className="wrap">
          <div className="mb-9 grid gap-5 lg:grid-cols-2 lg:items-end" data-reveal>
            <h2 className="h2">Our Interior <em>Design Services</em></h2>
            <p className="max-w-[520px] text-[17px] text-muted lg:justify-self-end">Every property has its own limits and possibilities. We shape each project around how you live or work.</p>
          </div>
          <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {[
              { title: "Complete Home Interiors", text: "We plan your apartment, builder floor or villa as one connected home. Colours, finishes, furniture and storage are coordinated from the entrance to the last bedroom.", img: "/images/home-interior.jpg", alt: "Open living space with a corner sofa and framed wall art" },
              { title: "Modular Kitchen Design", text: "A good kitchen saves steps every day. We plan the cooking, washing and storage zones, then select shutters, countertops and hardware that suit Indian cooking.", img: "/images/kitchen.jpg", alt: "White kitchen with an island and pendant lights" },
              { title: "Living and Dining Room Design", text: "We create welcoming shared spaces with comfortable seating, balanced lighting, TV units and feature walls that do not crowd the room.", img: "/images/apartment.jpg", alt: "Apartment living room with a sofa and framed pictures" },
              { title: "Bedroom and Wardrobe Design", text: "From calm master bedrooms to adaptable children’s rooms, we design beds, wardrobes and study areas that make the most of the available floor space.", img: "/images/bedroom.jpg", alt: "Bedroom with an upholstered bed and full-height curtains" },
              { title: "Bathroom Design", text: "We focus on slip-resistant surfaces, sensible drainage, ventilation and fittings that are easy to clean and maintain.", img: "/images/bathroom.jpg", alt: "Bathroom with a bathtub and a countertop basin" },
              { title: "Office and Commercial Interiors", text: "We design offices, showrooms and retail spaces around movement, seating, storage and your brand identity.", img: "/images/office.jpg", alt: "Office with a meeting table" },
            ].map((s) => (
              <li key={s.title} className="flex flex-col rounded-[var(--radius-card)] bg-bg p-2.5" data-reveal>
                <div className="media aspect-[4/3] rounded-[20px] lg:aspect-[3/2]"><img src={s.img} alt={s.alt} loading="lazy" /></div>
                <div className="p-3.5 pt-5">
                  <h3 className="font-serif text-[26px] leading-tight">{s.title}</h3>
                  <p className="mt-2.5 text-base text-muted">{s.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Stock photos: replace with real RDS interiors before launch */}
      <section className={section}>
        <div className="wrap" data-reveal>
          <h2 className="h2 mb-9">Our Interior <em>Design Project</em></h2>
          <div className="grid gap-4 md:grid-cols-[7fr_5fr]">
            <div className="media aspect-[4/3] md:aspect-auto md:h-[clamp(340px,38vw,540px)]"><img src="/images/renovation.jpg" alt="Modern kitchen with white cabinets" loading="lazy" /></div>
            <div className="media aspect-[4/3] md:aspect-auto md:h-[clamp(340px,38vw,540px)]"><img src="/images/living.jpg" alt="Living room with a timber wall" loading="lazy" /></div>
          </div>
        </div>
      </section>

      <section className={`bg-sand ${section}`}>
        <div className="wrap grid gap-9 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div className="h-fit lg:sticky lg:top-28" data-reveal>
            <h2 className="h2">Our Proven Interior <em>Design Process</em></h2>
            <p className="mt-5 max-w-[400px] text-[17px] text-muted">A clear process keeps decisions simple and helps control surprises on site.</p>
          </div>
          <ol className="border-t border-ink/15" data-reveal>
            {[
              { title: "Consultation", text: "We discuss your needs, lifestyle, preferred style, timeline, and budget." },
              { title: "Site measurement", text: "Our team studies the space, natural light, services, and existing conditions." },
              { title: "Concept and layout", text: "You receive a proposed floor plan and a design direction for review." },
              { title: "3D visuals and material selection", text: "You see how the rooms are expected to look and choose finishes with our guidance." },
              { title: "Estimate and schedule", text: "We set out the scope, costs, and work stages for your approval." },
              { title: "Execution", text: "Civil work, carpentry, electrical work, and finishing are coordinated in sequence." },
              { title: "Quality check and handover", text: "We review the work with you and note any points to be completed." },
            ].map((s, i) => (
              <li key={s.title} className="grid grid-cols-[44px_1fr] items-baseline gap-x-2 border-b border-ink/15 py-6 sm:grid-cols-[64px_1fr]">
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

      <section className={`bg-ink text-white ${section}`}>
        <div className="wrap" data-reveal>
          <h2 className="h2">Our Work <em>in Numbers</em></h2>
          <ul className="mt-9 grid gap-8 sm:grid-cols-3">
            {[
              // DUMMY NUMBERS: replace all three with the real figures before launch
              { value: "150+", label: "Completed Projects" },
              { value: "120+", label: "Happy Clients" },
              { value: "4.8/5", label: "Client Rating" },
            ].map((s) => (
              <li key={s.label}>
                <span className="block font-serif text-[clamp(44px,4.6vw,68px)] leading-none text-accent-light">{s.value}</span>{" "}
                <span className="mt-2 block text-[17px] text-white/85">{s.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
     

      <CtaBand title={<>Let Us Turn Your Floor Plan into <em>a Finished Space</em></>} text="Share your floor plan or site photos and speak with our team about design options, budget, and timelines." img="/images/apartment.jpg" quote="#quote" quoteLabel="Fill the Form" waLabel="WhatsApp Us" call />

      <section className="pt-[clamp(24px,3vw,44px)] pb-[clamp(52px,6vw,88px)]">
        <div className="wrap" data-reveal>
          <div className="grid gap-5 lg:grid-cols-2 lg:gap-20">
            <h2 className="h2">Why Choose RDS Buildtech as Your <em>Interior Design Company in Delhi?</em></h2>
            <p className="text-[17px] text-muted">Design is only useful when it can be built well. RDS Buildtech works across construction, grey structure, renovation, interiors, and collaboration projects. That background helps us consider structure, services, and site conditions while planning how a room will look.</p>
          </div>
          <ul className="mt-10 border-line max-lg:border-t lg:grid lg:grid-cols-5">
            {[
              { title: "One coordinated team", text: "Design and execution stay connected, which reduces the effort of managing several vendors." },
              { title: "Practical planning", text: "We consider storage, maintenance, ventilation and daily movement along with appearance." },
              { title: "Budget clarity", text: "Material options are discussed against your budget before you approve them." },
              { title: "Personal design", text: "Your family, business and taste guide the layout instead of a fixed template." },
              { title: "Construction knowledge", text: "Changes to walls, plumbing or electrical points are reviewed before execution." },
            ].map((s) => (
              <li key={s.title} className="border-line py-5 max-lg:border-b lg:border-l lg:px-5 lg:py-1">
                <h3 className="font-serif text-[24px] leading-tight">{s.title}</h3>
                <p className="mt-2 text-base text-muted lg:mt-3">{s.text}</p>
              </li>
            ))}
          </ul>
          <p className="mt-10 max-w-[900px] font-serif text-[clamp(22px,2vw,30px)] leading-[1.35]">If you want interior design services backed by building experience, our team can guide you from the first measurement to handover.</p>
        </div>
      </section>

      <Areas title={<>Cities <em>We Serve</em></>} items={areas.items} />
      <Testimonials
        title="Testimonials"
        items={[
          // Before launch, confirm each is a real client who agreed to their name being used
          { name: "Rahul Sharma, Delhi", work: "Bedroom Interior Design", quote: "RDS Buildtech designed our living room and bedrooms beautifully. The false ceiling, lighting and furniture work were completed with great attention to detail." },
          { name: "Priya Mehta, Noida", work: "Modular Kitchen Design", quote: "RDS Buildtech transformed our kitchen with modern cabinets, smart storage and stylish finishes. The team delivered exactly what we wanted." },
          { name: "Amit Verma, Gurgaon", work: "Living and Dining Room Design", quote: "The team redesigned our living room, added a beautiful TV unit and improved the lighting. The results were practical and elegant." },
          { name: "Neha Kapoor, South Delhi", work: "Home Interiors", quote: "RDS Buildtech designed our complete home interiors, including wardrobes, a modular kitchen and bedroom furniture. The execution was smooth and professional." },
          { name: "Vikram Malhotra, Noida", work: "Office and Commercial Interiors", quote: "We hired RDS Buildtech for our office interiors. They handled workstation layouts, ceiling design and lighting, creating a comfortable workspace." },
          { name: "Ankit Khanna, Gurgaon", work: "Home Interiors", quote: "RDS Buildtech renovated our bedroom and living area with new wall finishes, flooring and modern furniture. We are happy with the overall work." },
        ]}
      />
      <FaqSection
        title="FAQs"
        text=""
        className="bg-white"
        items={[
          { q: "What Interior Design Services do you provide?", a: "We provide complete home interiors, modular kitchens, living and dining areas, bedrooms, wardrobes, bathrooms, office and commercial interiors, and renovation support." },
          { q: "Which area of Delhi do you serve?", a: "We serve South, West, North, East, and Central Delhi, including Dwarka and Rohini. We also take up projects in Noida and Gurgaon. Share your location with us to confirm availability." },
          { q: "Do you design a complete house or individual rooms?", a: "Both. You can hire us for a full house or for a single space such as a kitchen, bedroom, bathroom, or living room. We can also plan the work in phases to suit your budget." },
          { q: "Can I visit your studio before committing to a project?", a: "Yes. You are welcome to visit, discuss your requirements, and review material options before deciding. Please book a time in advance." },
        ]}
      />
      <EnquirySection
        service="Interior Design"
        title={<>Start Your Interior Project <em>with RDS Buildtech</em></>}
        text="A well-planned space begins with one honest conversation. Talk to us about interior design services for your home or office, and get a clear view of the scope, budget, and next steps."
        buttons={<>
          <PillLink href="#quote">Book Your Consultation</PillLink>
          <a href={company.phoneHref} className="btn btn-line"><PhoneIcon size={16} /> Call Now: {company.phone}</a>
        </>}
      />
    </>
  );
}
