import Navbar from "./Navbar";
import Footer from "./Footer";
import LeadPopup from "@/components/forms/LeadPopup";
import Reveal from "@/components/ui/Reveal";

/* Everything around a public page. The admin has its own shell (components/admin). */
export default function SiteShell({ children }) {
  return (
    <>
      <a href="#main" className="fixed top-3 left-3 z-[70] -translate-y-24 rounded-full bg-ink px-5 py-3 text-sm text-white focus:translate-y-0">Skip to content</a>
      <Navbar />
      <main id="main">{children}</main>
      <Footer />
      <LeadPopup />
      <Reveal />
    </>
  );
}
