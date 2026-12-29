import QuoteForm from "@/components/forms/QuoteForm";
import { company, waLink } from "@/content/data";
import { MailIcon, PhoneIcon, PinIcon, WhatsAppIcon } from "@/components/ui/Icons";

/* Contact page: details beside the form, map below. */
export default function ContactSection() {
  const rows = [
    { icon: <PhoneIcon />, label: "Call us", text: company.phone, href: company.phoneHref },
    { icon: <WhatsAppIcon />, label: "WhatsApp", text: "Chat with us", href: waLink(), ext: true },
    { icon: <MailIcon />, label: "Email", text: company.email, href: `mailto:${company.email}` },
    { icon: <PinIcon />, label: "Office", text: company.address, href: company.mapHref, ext: true },
  ];
  return (
    <section className="py-[clamp(44px,5vw,72px)]">
      <div className="wrap">
        <div className="grid gap-[clamp(32px,5vw,80px)] lg:grid-cols-[1fr_1.15fr]">
          <ul className="h-fit border-t border-line max-lg:order-2">
            {rows.map((r) => (
              <li key={r.label} className="border-b border-line">
                <a href={r.href} {...(r.ext ? { target: "_blank", rel: "noopener" } : {})} className="group flex items-center gap-5 py-6">
                  <span className="grid size-12 shrink-0 place-items-center rounded-full bg-white text-accent-dark">{r.icon}</span>
                  <span className="min-w-0">
                    <span className="block text-sm text-muted">{r.label}</span>
                    <span className="block font-serif text-[clamp(20px,1.9vw,26px)] leading-tight break-words transition-colors group-hover:text-accent-dark">{r.text}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
          <div id="quote" className="scroll-mt-28"><QuoteForm /></div>
        </div>
        <div className="media mt-[clamp(40px,5vw,72px)] h-[clamp(320px,36vw,480px)]">
          <iframe src={company.mapEmbed} title="RDS Buildtech office on Google Maps" loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="size-full border-0" />
        </div>
      </div>
    </section>
  );
}
