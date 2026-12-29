import LegalLayout from "@/components/layout/LegalLayout";
import { company } from "@/content/data";

export const metadata = {
  title: "Privacy Policy | RDS Buildtech",
  description: "How RDS Buildtech handles details you share by website form, WhatsApp, phone or email, and how to ask for them to be corrected or deleted.",
};

// Draft: have a lawyer review before launch. Update it if the form, analytics or hosting changes.
const sections = [
  { h: "Who we are", p: [`${company.legal}, ${company.address}, runs this website and handles the details you share with us.`] },
  { h: "What you share with us", p: ["When you contact us, you may give us your name, phone number, email address, site location, plot size and project details."] },
  { h: "How the enquiry form works", p: ["When you send the form, we save the details you entered, with the date, the time and the page you sent it from, so our team can call you back. They are kept in a private admin area that needs a login.", "If you contact us on WhatsApp instead, WhatsApp handles that message under its own privacy policy."] },
  { h: "How we use your details", p: ["We use them to reply to you, plan a site visit, prepare an estimate and carry out work you agree to."] },
  { h: "Who else may receive them", p: ["We may share details with people who need them for your project, such as an architect, engineer or supplier, or where the law requires it."] },
  { h: "Google Maps and hosting", p: ["Our contact page shows a Google map, so Google may receive technical information such as your IP address. The company hosting this website may also keep standard visit logs."] },
  { h: "How long we keep them", p: ["We keep enquiry details for as long as we need them to deal with your enquiry or project, or as the law requires."] },
  { h: "Your choices", p: [`You can ask to see, correct or delete the details we hold about you. Email ${company.email} or call ${company.phone}.`] },
  { h: "Changes to this policy", p: ["If we change how we handle your details, we will update this page and the date on it."] },
];

export default function PrivacyPage() {
  return <LegalLayout crumb="Privacy Policy" title={<>Privacy <em>Policy</em></>} lede="What happens to the details you share with us." updated="29 December 2026" sections={sections} />;
}
