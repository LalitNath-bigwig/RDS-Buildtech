import { company } from "@/lib/data";
import { hero } from "@/lib/home";
import { PillLink } from "./Arrow";
import { PhoneIcon } from "./Icons";

export default function Hero() {
  return (
    <section id="top" className="pt-24 max-sm:pt-[84px]">
      <div className="wrap">
        <div className="relative flex min-h-[min(84vh,720px)] flex-col overflow-hidden rounded-[32px] bg-[linear-gradient(115deg,var(--color-steel-1)_0%,#34506f_45%,var(--color-steel-2)_100%)] text-white sm:justify-center">
          {/* Photo fades into the blue on the left (desktop) or the top (mobile) */}
          <div className="absolute inset-x-0 bottom-0 h-[250px] [mask-image:linear-gradient(180deg,transparent_0%,#000_40%)] sm:inset-y-0 sm:right-0 sm:left-auto sm:h-auto sm:w-[54%] sm:[mask-image:linear-gradient(90deg,transparent_0%,#000_42%)]">
            <img src="/images/house.jpg" alt="Modern two-storey house with timber cladding" fetchPriority="high" className="size-full object-cover" />
          </div>

          <div className="rise relative z-10 max-w-[760px] p-[clamp(24px,5vw,72px)] max-sm:pt-9 max-sm:pb-[220px] sm:max-lg:max-w-[64%]">
            <p className="mb-4 text-[15px] font-medium text-white/90">{hero.eyebrow}</p>
            <h1 className="mb-5 text-[clamp(32px,3.4vw,50px)] leading-[1.1]">
              {hero.title[0]} <em>{hero.title[1]}</em>
            </h1>
            <p className="mb-8 max-w-[540px] text-base text-white/90 sm:text-[17px]">{hero.text}</p>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
              <PillLink href="/#contact" variant="light">Fill the Enquiry Form</PillLink>
              <a href={company.phoneHref} className="flex items-center gap-2 border-b border-white/35 pb-0.5 text-sm text-white/90 transition-colors hover:text-white max-sm:hidden">
                <PhoneIcon size={15} /> Call Now
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
