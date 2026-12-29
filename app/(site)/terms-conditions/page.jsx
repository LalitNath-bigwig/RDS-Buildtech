import LegalLayout from "@/components/layout/LegalLayout";
import { company } from "@/content/data";

export const metadata = {
  title: "Terms & Conditions | RDS Buildtech",
  description: "Terms for using the RDS Buildtech website, including enquiries, estimates, images and links to other services.",
};

const a = (href, text) => <a href={href} target="_blank" rel="noopener" className="underline underline-offset-4">{text}</a>;

// Required by the photos' licences. Keep it while area-noida.jpg and area-gurgaon.jpg are in use.
const photoCredits = (
  <>
    City photos, cropped: {a("https://commons.wikimedia.org/wiki/File:Somewhere_in_Noida.jpg", "Noida")} by A.anonymous 92, {a("https://creativecommons.org/licenses/by-sa/4.0/", "CC BY-SA 4.0")}; {a("https://commons.wikimedia.org/wiki/File:Commercialbldgsingurgaon.JPG", "Gurgaon")} by Deepak, {a("https://creativecommons.org/licenses/by-sa/3.0/", "CC BY-SA 3.0")}; {a("https://commons.wikimedia.org/wiki/File:Humayun%27s_tomb_original_aspect_ratio.jpg", "Delhi")} by Vishnu Rema Jayaram, CC0.
  </>
);

// Draft: have a lawyer review before launch.
const sections = [
  { h: "About these terms", p: [`This website is run by ${company.legal}, ${company.address}. By using it, you agree to these terms.`] },
  { h: "Information on this website", p: ["The information here is general. It is not engineering, legal or financial advice for your property. We try to keep it accurate, but it may change or contain errors."] },
  { h: "Enquiries and estimates", p: ["Sending an enquiry does not create a contract. An estimate is based on what we know when we prepare it.", "Work starts only under a written agreement signed by both sides. If that agreement differs from this website, the agreement applies."] },
  { h: "Images", p: ["Some images show the type of work we do and are not photographs of our own projects. The final result depends on your site, design and chosen materials.", photoCredits] },
  { h: "Use of our content", p: ["You may read and share pages from this website. Please ask us before copying its text, design or logo for commercial use."] },
  { h: "Links to other services", p: ["This website links to WhatsApp and Google Maps. They are run by other companies under their own terms, and we are not responsible for them."] },
  { h: "Liability", p: ["As far as the law allows, we are not liable for loss caused by relying only on the general information on this website. This does not limit any responsibility that cannot be limited by law, or that we accept in a signed agreement."] },
  { h: "Governing law", p: ["Indian law applies to these terms. Any dispute about them is subject to the courts in Delhi."] },
  { h: "Changes and contact", p: [`We may update these terms, and the date on this page will change when we do. For questions, call ${company.phone} or email ${company.email}.`] },
];

export default function TermsPage() {
  return <LegalLayout crumb="Terms & Conditions" title={<>Terms <em>&amp; Conditions</em></>} lede="The terms for using this website and sending us an enquiry." updated="29 December 2026" sections={sections} />;
}
