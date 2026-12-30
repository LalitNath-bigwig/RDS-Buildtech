import { about } from "@/content/home";
import { PillLink } from "@/components/ui/Arrow";

export default function AboutSplit({ id, copy = about }) {
  return (
    <section id={id} className="bg-white py-[clamp(52px,6vw,88px)]">
      <div className="wrap grid gap-[clamp(32px,5vw,72px)] lg:grid-cols-[0.8fr_1.2fr]">
        <div className="media max-lg:aspect-[4/2.6]" data-reveal>
          <img src="/images/grey2.jpg" alt="Large building under construction" loading="lazy" className="lg:absolute lg:inset-0" />
        </div>
        <div data-reveal>
          <h2 className="h2">{copy.title[0]} <em>{copy.title[1]}</em></h2>
          <p className="mt-5 text-[17px]">{copy.text[0]}</p>
          <p className="mt-3 text-base text-muted">{copy.text[1]}</p>
          <h3 className="mt-8 font-serif text-[26px] leading-tight">{copy.whyTitle}</h3>
          <ul className="mt-4 grid border-t border-line sm:grid-cols-2 sm:gap-x-10">
            {copy.why.map((s) => (
              <li key={s.title} className="border-b border-line py-4 text-[15px] text-muted">
                <b className="block text-base font-medium text-ink">{s.title}</b> {s.text}
              </li>
            ))}
          </ul>
          <div className="mt-7"><PillLink href="/about/">More about RDS Buildtech</PillLink></div>
        </div>
      </div>
    </section>
  );
}
