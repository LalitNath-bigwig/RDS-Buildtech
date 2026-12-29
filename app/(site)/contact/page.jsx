import PageHero from "@/components/PageHero";
import PageLinks from "@/components/PageLinks";
import ContactSection from "@/components/ContactSection";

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
      <PageLinks current="/contact/" title="Have a question first?" className="bg-white" />
    </>
  );
}
