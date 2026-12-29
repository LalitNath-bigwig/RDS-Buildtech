/* A kind of work: heading, short intro and what it includes, beside a photo. `flip` puts the photo on the right. */
export default function WorkList({ title, text, items, img, alt, flip = false, className = "" }) {
  return (
    <section className={`py-[clamp(52px,6vw,88px)] ${className}`}>
      <div className={`wrap grid gap-[clamp(32px,5vw,72px)] ${flip ? "lg:grid-cols-[1.2fr_0.8fr]" : "lg:grid-cols-[0.8fr_1.2fr]"}`}>
        <div className={`media max-lg:aspect-[4/2.6] ${flip ? "lg:order-2" : ""}`} data-reveal>
          <img src={img} alt={alt} loading="lazy" className="lg:absolute lg:inset-0" />
        </div>
        <div data-reveal>
          <h2 className="h2">{title}</h2>
          <p className="mt-5 max-w-[640px] text-[17px] text-muted">{text}</p>
          <ul className="mt-8 border-t border-line">
            {items.map((s) => (
              <li key={s.title} className="grid gap-1 border-b border-line py-5 sm:grid-cols-[210px_1fr] sm:gap-6">
                <h3 className="text-[17px] leading-snug font-medium">{s.title}</h3>
                <p className="text-muted">{s.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
