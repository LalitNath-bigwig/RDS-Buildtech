import PageHero from "@/components/PageHero";
import ContactSection from "@/components/ContactSection";
import { TextLink } from "@/components/Arrow";

export const metadata = {
  title: "Contact RDS Buildtech | Builders in Shastri Nagar, Delhi",
  description:
    "Call or WhatsApp RDS Buildtech on +91 88510 52325, or send your plot and project details. Office: A-762, Shastri Nagar, Delhi 110052.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Contact" }]}
        title={<>Let’s talk about <em>your project</em></>}
        lede="Share a few details and we will plan a site visit and send you a written estimate."
        actions={false}
      />
      <ContactSection />
      <section className="bg-white py-[clamp(40px,5vw,64px)]">
        <div className="wrap flex flex-wrap items-center justify-between gap-6">
          <h2 className="text-[clamp(24px,2.2vw,32px)] leading-tight">Have a question first?</h2>
          <TextLink href="/faq/">Read the FAQs</TextLink>
        </div>
      </section>
    </>
  );
}
