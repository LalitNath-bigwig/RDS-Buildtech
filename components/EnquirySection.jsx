import QuoteForm from "./QuoteForm";
import { company, steps, waLink } from "@/lib/data";
import { Arrow } from "./Arrow";
import { WhatsAppIcon } from "./Icons";

/* Closing section beside the enquiry form: what happens next, or on the home
   page (which passes `text`) a paragraph, two buttons and a photo. */
export default function EnquirySection({ id = "quote", service = "", title = <>Tell us what <em>you’re planning.</em></>, text }) {
  if (text) {
    return (
      <section id={id} className="bg-sand py-[clamp(52px,6vw,88px)]">
        <div className="wrap grid gap-[clamp(32px,5vw,72px)] lg:grid-cols-[1fr_1.15fr]">
          <div className="flex flex-col" data-reveal>
            <h2 className="h2">{title}</h2>
            <p className="mt-5 max-w-[560px] text-[17px] text-muted">{text}</p>
            <div className="mt-7 flex flex-wrap gap-2.5">
              <a href={waLink()} target="_blank" rel="noopener" className="btn btn-wa"><WhatsAppIcon size={16} /> Chat on WhatsApp</a>
              {/* The form is right here, so go to its first field instead of the popup */}
              <a href="#enquiry-name" className="pill pill-dark">Fill the Enquiry Form<span className="pill-icon"><Arrow size={14} /></span></a>
            </div>
            <div className="media mt-8 min-h-[140px] flex-1 max-lg:hidden">
              <img src="/images/collab.jpg" alt="" loading="lazy" className="absolute inset-0" />
            </div>
          </div>
          <div data-reveal><QuoteForm plain /></div>
        </div>
      </section>
    );
  }

  return (
    <section id={id} className="bg-sand py-[clamp(60px,7vw,104px)]">
      <div className="wrap grid gap-[clamp(36px,5vw,80px)] lg:grid-cols-[1fr_1.15fr]">
        <div data-reveal>
          <h2 className="h2">{title}</h2>
          <ol className="mt-9 border-t border-line max-lg:hidden">
            {steps.map((s, i) => (
              <li key={s.title} className="flex gap-5 border-b border-line py-5">
                <span className="font-serif text-2xl leading-none text-accent-dark italic">{i + 1}</span>
                <span><b className="block font-medium">{s.title}</b><span className="text-[15px] text-muted">{s.text}</span></span>
              </li>
            ))}
          </ol>
          <p className="mt-6 text-[15px] text-muted">
            Prefer to talk? Call <a href={company.phoneHref} className="font-medium whitespace-nowrap text-ink underline underline-offset-4">{company.phone}</a>
          </p>
        </div>
        <div data-reveal><QuoteForm service={service} /></div>
      </div>
    </section>
  );
}
