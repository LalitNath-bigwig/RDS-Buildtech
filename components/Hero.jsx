import { company } from "@/lib/data";
import { hero } from "@/lib/home";
import { PillLink } from "./Arrow";
import { PhoneIcon } from "./Icons";

const [name, rest] = hero.title[0].split(": ");

/*
  Home hero with the company name running across it and passing behind the
  house (from 1280px up): the photo is drawn, then the name, then the timber
  block of the same photo again, cut out with a clip-path (.hero-roof in
  globals.css). Sizes are in cqw, so the three stay lined up at every width.
  If the photo changes, the clip-path has to be redrawn.
*/
export default function Hero() {
  return (
    <section id="top" className="pt-24 max-sm:pt-[84px]">
      <div className="wrap">
        <div className="@container relative isolate overflow-hidden rounded-[32px] bg-[linear-gradient(115deg,var(--color-steel-1)_0%,#34506f_45%,var(--color-steel-2)_100%)] text-white">
          <div className="hero-photo">
            <img src="/images/house.jpg" alt="Modern two-storey house with timber cladding" fetchPriority="high" className="size-full object-cover" />
          </div>
          <div className="hero-photo hero-roof z-20 max-xl:hidden" aria-hidden="true">
            <img src="/images/house.jpg" alt="" className="size-full object-cover" />
          </div>

          <div className="px-[clamp(20px,4.5cqw,60px)] pt-[clamp(26px,2.6cqw,36px)] pb-[clamp(220px,44cqw,380px)] xl:pb-[3.4cqw] max-sm:px-6 max-sm:pt-8 max-sm:pb-[250px]">
            <p className="rise relative z-30 text-[15px] font-medium text-white/90 max-sm:text-[13px] max-sm:text-white/80">{hero.eyebrow}</p>
            <h1 className="mt-1 max-sm:mt-3">
              <span className="hero-name rise relative z-10 block whitespace-nowrap">{name}<span className="sr-only">:</span></span>{" "}
              <span className="rise relative z-30 mt-[clamp(12px,1.6cqw,22px)] block max-w-[620px] text-[clamp(25px,2.9cqw,38px)] leading-[1.15] [animation-delay:0.1s] xl:max-w-[41cqw] max-sm:mt-5 max-sm:text-[21px] max-sm:leading-[1.25]">
                {rest} <em>{hero.title[1]}</em>
              </span>
            </h1>
            <div className="rise relative z-30 max-w-[620px] [animation-delay:0.1s] xl:max-w-[38cqw]">
              <p className="mt-4 mb-6 text-base text-white/90 max-sm:mb-7 max-sm:text-sm max-sm:leading-[1.65] max-sm:text-white/80">{hero.text}</p>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
                <PillLink href="/#contact" variant="light">Fill the Enquiry Form</PillLink>
                <a href={company.phoneHref} className="flex items-center gap-2 border-b border-white/35 pb-0.5 text-sm text-white/90 transition-colors hover:text-white max-sm:hidden">
                  <PhoneIcon size={15} /> Call Now
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
