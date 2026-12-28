import { PlusIcon } from "./Icons";
import { TextLink } from "./Arrow";

export default function FaqList({ items, openFirst = true }) {
  return (
    <div className="border-t border-line">
      {items.map((f, i) => (
        <details key={f.q} open={openFirst && i === 0} className="border-b border-line">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-[clamp(18px,1.6vw,22px)] font-medium tracking-[-0.01em]">
            <h3>{f.q}</h3>
            <span className="faq-icon grid size-9 shrink-0 place-items-center rounded-full border border-line transition-transform duration-300">
              <PlusIcon size={16} />
            </span>
          </summary>
          <p className="-mt-1 max-w-[620px] pb-6 text-[15px] text-muted">{f.a}</p>
        </details>
      ))}
    </div>
  );
}

/** FAQ block with a heading on the left. */
export function FaqSection({ items, title = <>Good to <em>know.</em></>, text = "Have a question that isn’t answered here? Call us, we’re happy to talk it through.", className = "", id, more = false }) {
  return (
    <section id={id} className={`py-[clamp(52px,6vw,88px)] ${className}`}>
      <div className="wrap grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div data-reveal>
          <h2 className="h2">{title}</h2>
          {text && <p className="mt-5 max-w-[340px] text-[15px] text-muted">{text}</p>}
          {more && <div className="mt-6"><TextLink href="/faq/">All questions</TextLink></div>}
        </div>
        <div data-reveal><FaqList items={items} /></div>
      </div>
    </section>
  );
}
