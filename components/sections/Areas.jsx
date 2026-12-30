import Link from "next/link";

/* The cities we work in, one photo panel each, linked to `href`. With a mouse, the panel under the
   pointer opens wider (the first is open to begin with). On phones they stack.
   `text` goes above the photos and `note` below. Photo credits are on the Terms page. */
export default function Areas({ title, text, note, items }) {
  return (
    <section className="bg-white py-[clamp(52px,6vw,88px)]">
      <div className="wrap" data-reveal>
        <h2 className="h2">{title}</h2>
        {text && <p className="mt-5 text-[17px] text-muted">{text}</p>}
        <ul className="group mt-9 flex gap-4 max-md:flex-col md:h-[clamp(380px,36vw,500px)]">
          {items.map((c) => (
            <li
              key={c.name}
              className="relative min-w-0 basis-0 overflow-hidden rounded-[var(--radius-card)] bg-ink duration-500 ease-out max-md:h-[210px] max-md:shrink-0 max-md:basis-auto md:grow md:first:grow-[1.7] md:group-hover:not-hover:grow! md:hover:grow-[1.7] motion-safe:transition-[flex-grow]"
            >
              <Link href={c.href} className="absolute inset-0 rounded-[inherit] -outline-offset-4 focus-visible:outline-3 focus-visible:outline-accent-light">
                <img src={c.img} alt={c.alt} loading="lazy" className="absolute inset-0 size-full object-cover" style={{ objectPosition: c.focus }} />
                <div className="absolute inset-0 bg-[linear-gradient(0deg,rgba(15,14,11,0.85),rgba(15,14,11,0.1)_60%)]" />
                <h3 className="absolute bottom-5 left-6 font-serif text-[38px] leading-none text-white md:bottom-7 md:left-7 md:text-[clamp(30px,4.4vw,68px)]">{c.name}</h3>
              </Link>
            </li>
          ))}
        </ul>
        {note && <p className="mt-7 text-[17px] text-muted">{note}</p>}
      </div>
    </section>
  );
}
