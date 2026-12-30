import { company, waLink } from "@/content/data";
import { PillLink } from "@/components/ui/Arrow";
import { PhoneIcon, WhatsAppIcon } from "@/components/ui/Icons";

/* Photo call to action: one quote button and WhatsApp. `call` adds Call Now and puts the quote button last. `as` sets the heading level. */
export default function CtaBand({
  title = <>Ready to build? <em>Let’s plan it together.</em></>,
  text = "Share your requirement and we will plan a site visit and send a written estimate.",
  quote = "/contact/#quote",
  img = "/images/villa.jpg",
  quoteLabel = "Get a free quote",
  waLabel = "WhatsApp us",
  waText,
  call = false,
  as: Heading = "h2",
}) {
  return (
    <section className="py-[clamp(40px,5vw,72px)]">
      <div className="wrap">
        <div className="relative flex min-h-[min(56vh,460px)] items-end overflow-hidden rounded-[36px] bg-ink text-white" data-reveal>
          <img src={img} alt="" loading="lazy" className="absolute inset-0 size-full object-cover" />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(15,14,11,0.88),rgba(15,14,11,0.45)_70%,rgba(15,14,11,0.15))]" />
          <div className="relative z-10 max-w-[760px] p-[clamp(24px,5vw,72px)]">
            <Heading className="font-serif text-[clamp(30px,3.2vw,46px)] leading-[1.12] tracking-[-0.02em] text-balance">{title}</Heading>
            <p className="mt-5 max-w-[480px] text-[17px] text-white/85">{text}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              {!call && <PillLink href={quote} variant="light">{quoteLabel}</PillLink>}
              <a href={waLink(waText)} target="_blank" rel="noopener" className="btn btn-wa">
                <WhatsAppIcon size={16} /> {waLabel}
              </a>
              {call && <>
                <a href={company.phoneHref} className="btn btn-line"><PhoneIcon size={16} /> Call Now</a>
                <PillLink href={quote} variant="light">{quoteLabel}</PillLink>
              </>}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
