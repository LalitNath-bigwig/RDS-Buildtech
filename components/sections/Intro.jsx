import { company, waLink } from "@/content/data";
import { heroCta } from "@/content/home";
import { PillLink } from "@/components/ui/Arrow";
import { PhoneIcon, WhatsAppIcon } from "@/components/ui/Icons";

/* Call to action after the hero, framed by two photos (not on phones): form, WhatsApp or call. */
export default function Intro({ copy = heroCta, waText }) {
  return (
    <section className="relative overflow-hidden py-[clamp(72px,9.5vw,150px)]">
      <div className="absolute top-[12%] left-0 aspect-[4/3.2] w-[clamp(160px,24vw,340px)] overflow-hidden rounded-r-[40px] max-sm:hidden" data-reveal>
        <img src="/images/hero.jpg" alt="Contemporary home exterior" loading="lazy" className="size-full object-cover" />
      </div>
      <div className="absolute right-0 bottom-[10%] aspect-[4/4.4] w-[clamp(160px,24vw,340px)] overflow-hidden rounded-l-[40px] max-sm:hidden" data-reveal>
        <img src="/images/house2.jpg" alt="Modern white home with a pool" loading="lazy" className="size-full object-cover" />
      </div>

      <div className="relative z-10 mx-auto flex max-w-[640px] flex-col sm:max-w-[min(640px,50vw)] items-center px-5 text-center" data-reveal>
        <span className="mb-4 text-[28px] text-accent" aria-hidden="true">✦</span>
        <h2 className="text-[clamp(30px,3.2vw,46px)] leading-[1.12]">
          {copy[0]} <em className="block">{copy[1]}</em>
        </h2>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-2.5">
          <PillLink href="#contact">Fill the Enquiry Form</PillLink>
          <a href={waLink(waText)} target="_blank" rel="noopener" className="btn btn-wa">
            <WhatsAppIcon size={16} /> WhatsApp Us
          </a>
          <a href={company.phoneHref} className="btn btn-line">
            <PhoneIcon size={16} /> Call Now
          </a>
        </div>
      </div>
    </section>
  );
}
