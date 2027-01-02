import Link from "next/link";
import PageHero from "@/components/layout/PageHero";
import CtaBand from "@/components/sections/CtaBand";
import Testimonials from "@/components/sections/Testimonials";
import { FaqSection } from "@/components/sections/FaqList";
import EnquirySection from "@/components/sections/EnquirySection";
import { PhoneIcon, WhatsAppIcon } from "@/components/ui/Icons";
import { company, waLink } from "@/content/data";

export const metadata = {
  title: "Grey Structure & Interior Design Services | RDS Buildtech",
  description: "RDS Buildtech offers grey structure construction planned around your layout and interiors. Get clear drawings, coordinated work, and a strong base. Contact us.",
};

const section = "py-[clamp(52px,6vw,88px)]";
const inlineLink = "underline decoration-white/40 underline-offset-4 hover:text-accent-light hover:decoration-accent-light";

/* All the text of this page is here, word for word from the client's document. Edit it in place. */
export default function GreyStructurePage() {
  return (
    <>
      <PageHero
        wide
        crumbs={[{ label: "Services", href: "/#services" }, { label: "Grey Structure" }]}
        title={<>Grey Structure Services Planned With <em>Interior Design Services in Mind</em></>}
        lede={[
          "A building is only as dependable as the structure behind its walls. RDS Buildtech handles your grey structure from the ground up, with a layout that already considers how each room will look, feel and function. By connecting construction with interior design services early, we help you avoid broken walls, shifted switch points and costly changes later.",
          "Whether you are building a family home or a commercial property, you get a clear plan before work begins.",
        ]}
        quote="#quote"
        quoteLabel="Request a Consultation"
        phone={false}
        img="/images/grey.jpg"
        alt="Building frame under construction with cranes above it"
      />

      {/* Stock photos: replace with real RDS sites before launch */}
      <section className={`mt-[clamp(52px,6vw,88px)] bg-white ${section}`}>
        <div className="wrap">
          <div className="mb-10 grid gap-5 lg:grid-cols-2 lg:gap-20" data-reveal>
            <h2 className="h2">Grey Structure <em>Services</em></h2>
            <div className="text-[17px] text-muted">
              <p>The grey structure is the core shell of your building before finishes such as tiles, paint, woodwork and fixtures are added. It carries the load, sets the room sizes and holds the hidden service lines that your property will depend on for years.</p>
              <p className="mt-4">Our grey structure work covers both residential and commercial projects.</p>
            </div>
          </div>
          <ul className="grid gap-x-5 gap-y-10 md:grid-cols-2">
            {[
              { title: "Residential", text: "For houses and villas, we complete excavation, foundations, damp proofing, columns, beams, slabs, masonry, roofing, plumbing and electrical rough-in, and plastering.", img: "/images/construction.jpg", alt: "Workers cutting steel beside column reinforcement on a concrete slab" },
              { title: "Commercial", text: "For offices, shops and plazas, we build the structural frame, foundations, slabs, partitions, stairs and service provisions to suit wider spans, heavier use and local building rules.", img: "/images/grey2.jpg", alt: "Site team on a large concrete slab beside laid reinforcement" },
            ].map((s) => (
              <li key={s.title} data-reveal>
                <div className="media aspect-[4/3] lg:aspect-[3/2]"><img src={s.img} alt={s.alt} loading="lazy" /></div>
                <h3 className="px-1 pt-5 font-serif text-[clamp(26px,2.2vw,32px)] leading-tight">{s.title}</h3>
                <p className="mt-2.5 max-w-[600px] px-1 text-muted">{s.text}</p>
              </li>
            ))}
          </ul>
          <p className="mt-12 max-w-[900px] font-serif text-[clamp(22px,2vw,30px)] leading-[1.35]" data-reveal>The exact scope depends on your plot, design and agreement, so every item is confirmed in writing before the work starts.</p>
        </div>
      </section>

      <CtaBand
        title={<>Ready to Start <em>Your Grey Structure?</em></>}
        text="Share your plot size, location and requirements with our team. We will help you understand the next steps, the drawings you need and the scope of your project. You can also ask about our interior design services, so both plans move together."
        img="/images/site-excavation.jpg"
        quote="#quote"
        quoteLabel="Fill the Form"
        waLabel="WhatsApp Us"
        waText="Hi RDS Buildtech, I would like to know more about Grey Structure."
        call
      />

      <section className={`bg-ink text-white ${section}`}>
        <div className="wrap grid gap-9 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div className="flex flex-col" data-reveal>
            <h2 className="h2">Why <em>Choose Us</em></h2>
            <div className="media mt-8 min-h-[320px] flex-1 max-lg:hidden">
              <img src="/images/drawings.jpg" alt="Pencil and scale ruler on a structural drawing" loading="lazy" className="absolute inset-0" />
            </div>
          </div>
          <ul className="border-t border-white/20" data-reveal>
            {[
              { title: "Construction and Design Under One Roof", text: "RDS Buildtech provides construction, interior design, renovation, grey structure and collaboration services. This means the structure can be planned with the finished space in view, instead of treating each stage as a separate job." },
              { title: "Planning Before Building", text: <>We encourage you to settle layouts and service points early. Pairing structural planning with <Link href="/service/interior-design/" className={inlineLink}>interior design services</Link> reduces guesswork on site and protects your budget from avoidable rework.</> },
              { title: "Clear Scope and Communication", text: "You know what is included, which materials are specified and how the stages will progress. Any change is discussed before it is carried out." },
              { title: "Attention to Hidden Work", text: "Steel placement, concrete curing, pipe testing and waterproofing are difficult to correct once covered. We give these details careful attention at the right stage." },
              { title: "Collaboration Specialists", text: <>Landowners who want to develop a property jointly can speak with us about our <Link href="/service/builder-collaboration/" className={inlineLink}>collaboration service</Link>. Terms, responsibilities, and shares are discussed and documented for each project.</> },
            ].map((s) => (
              <li key={s.title} className="grid gap-2 border-b border-white/20 py-6 sm:grid-cols-[230px_1fr] sm:gap-8">
                <h3 className="font-serif text-[24px] leading-tight text-accent-light">{s.title}</h3>
                <p className="text-white/85">{s.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Testimonials
        title="Testimonials"
        items={[
          // Before launch, confirm each is a real client who agreed to their name being used
          { name: "Rahul Bansal, Noida", work: "Residential Grey Structure", quote: "RDS Buildtech completed the grey structure work for our house, including excavation, foundation, columns, beams and slab casting. The team followed the structural drawings and kept us updated throughout the project." },
          { name: "Priya Malhotra, Greater Noida", work: "Interior Design Planning", quote: "We consulted RDS Buildtech for interior planning during the grey structure stage. They helped us finalise electrical points, lighting positions, kitchen layout and plumbing provisions before the finishing work began." },
          { name: "Mohit Chawla, Noida", work: "Commercial Grey Structure", quote: "RDS Buildtech handled the structural work for our commercial property, including the foundation, RCC frame, slabs, stairs and masonry. We appreciated their planning and attention to construction details." },
          { name: "Ritu Khanna, Noida", work: "Home Construction and Interiors", quote: "RDS Buildtech helped us plan our home’s structure alongside the interior layout. From room dimensions and switchboard positions to kitchen and wardrobe planning, everything was considered before the finishing stage." },
          { name: "Varun Sethi, Delhi", work: "Foundation and RCC Work", quote: "We hired RDS Buildtech for foundation work, columns, beams and RCC slab construction. The team explained the construction stages and material requirements clearly, making it easier for us to follow the progress." },
          { name: "Deepak Ahuja, Greater Noida", work: "Grey Structure and Plumbing", quote: "RDS Buildtech completed the masonry, plastering and basic plumbing provisions for our property. The team also coordinated the service points with our planned interiors, helping us avoid unnecessary changes later." },
          { name: "Pooja Arora, Noida", work: "Structural and Interior Planning", quote: "We wanted a construction team that understood both structural work and interior requirements. RDS Buildtech helped us coordinate the room layouts, electrical provisions, and plumbing points with the overall building plan." },
        ]}
      />

      <FaqSection
        title={<>Frequently <em>Asked Questions</em></>}
        text=""
        className="bg-white"
        items={[
          { q: "What is included in Grey Structure Services?", a: "Grey Structure Services usually include excavation, foundation, damp-proofing, columns, beams, slabs, masonry, roofing, plaster, and the basic electrical, plumbing and sewerage lines. Water tanks and boundary walls may also be included. Finishing items such as flooring, paint, doors and cabinets are generally separate. Always check the written scope for your project." },
          { q: "Why are structural drawings important before work starts?", a: "Structural drawings show the size, position and reinforcement of foundations, columns, beams and slabs. They guide the site team, support accurate material estimates and reduce the chance of errors. Without them, important load decisions may be left to guesswork, which can affect safety and cost. Drawings should be prepared by a qualified engineer and approved as required by your local authority." },
          { q: "Can interior design be planned during the grey structure stage?", a: "Yes, and it is the right time to do it. Using interior design services at this stage helps fix the positions of switches, lights, drains, and air conditioning lines before walls and floors are closed." },
        ]}
      />

      <EnquirySection
        service="Grey Structure"
        title={<>Build a Strong Base <em>With RDS Buildtech</em></>}
        text="Your finished property begins with a well-planned structure. Bring your ideas, drawings, or an empty plot to us, and we will help you plan the grey structure along with the interior design services that shape the final space."
        buttons={<>
          <a href={waLink("Hi RDS Buildtech, I would like to know more about Grey Structure.")} target="_blank" rel="noopener" className="btn btn-wa"><WhatsAppIcon size={16} /> WhatsApp Us</a>
          <a href={company.phoneHref} className="btn btn-line"><PhoneIcon size={16} /> Call Now: {company.phone}</a>
        </>}
      />
    </>
  );
}
