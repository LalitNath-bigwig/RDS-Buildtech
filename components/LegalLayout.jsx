import PageHero from "./PageHero";
import PageLinks from "./PageLinks";

/* Shared layout for Terms and Privacy. */
export default function LegalLayout({ title, crumb, lede, updated, sections }) {
  const slug = (t) => t.toLowerCase().replace(/[^a-z0-9]+/g, "-");
  return (
    <>
      <PageHero crumbs={[{ label: crumb }]} title={title} lede={lede} actions={false} />
      <div className="wrap grid gap-12 py-[clamp(52px,6vw,88px)] lg:grid-cols-[300px_1fr] lg:gap-20">
        <nav aria-label="On this page" className="h-fit max-lg:hidden lg:sticky lg:top-28">
          <p className="mb-4 text-sm text-muted">Last updated: {updated}</p>
          <ul className="border-t border-line">
            {sections.map((s) => <li key={s.h} className="border-b border-line"><a href={`#${slug(s.h)}`} className="block py-2.5 text-sm hover:text-accent-dark">{s.h}</a></li>)}
          </ul>
        </nav>
        <div className="max-w-[68ch]">
          <p className="mb-8 text-sm text-muted lg:hidden">Last updated: {updated}</p>
          {sections.map((s) => (
            <section key={s.h} id={slug(s.h)} className="mb-11">
              <h2 className="mb-3 text-[24px] leading-tight">{s.h}</h2>
              {s.p.map((p, i) => <p key={i} className="mt-3 text-[17px] text-[#444]">{p}</p>)}
            </section>
          ))}
        </div>
      </div>
      <PageLinks />
    </>
  );
}
