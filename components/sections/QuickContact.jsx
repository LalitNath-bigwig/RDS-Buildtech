import { company, waLink } from "@/content/data";
import { SmartLink, Arrow } from "@/components/ui/Arrow";
import { PhoneIcon, WhatsAppIcon } from "@/components/ui/Icons";

/* Slim bar under the hero for visitors who are ready to talk. */
export default function QuickContact({ form = "/#contact" }) {
  return (
    <section aria-label="Contact us" className="pt-4 pb-[clamp(40px,5vw,72px)]">
      <div className="wrap">
        <div className="flex flex-col gap-5 rounded-[var(--radius-card)] bg-white p-5 sm:p-6 lg:flex-row lg:items-center lg:justify-between lg:pl-9">
          <p className="font-serif text-[clamp(22px,2vw,28px)] leading-tight">Tell us about your plot or property.</p>
          <div className="flex flex-wrap gap-2.5">
            <a href={waLink()} target="_blank" rel="noopener" className="btn btn-wa max-sm:w-full">
              <WhatsAppIcon size={17} /> WhatsApp us
            </a>
            <a href={company.phoneHref} className="btn btn-line max-sm:w-full">
              <PhoneIcon size={16} /> {company.phone}
            </a>
            <SmartLink href={form} className="btn btn-dark max-sm:w-full">
              Fill the form <Arrow size={13} />
            </SmartLink>
          </div>
        </div>
      </div>
    </section>
  );
}
