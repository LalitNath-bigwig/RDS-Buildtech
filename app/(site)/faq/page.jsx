import PageHero from "@/components/layout/PageHero";
import PageLinks from "@/components/layout/PageLinks";
import FaqList from "@/components/sections/FaqList";
import QuickContact from "@/components/sections/QuickContact";
import { TextLink } from "@/components/ui/Arrow";
import { faqGroups, getService, serviceHref } from "@/content/data";

export const metadata = {
  title: "Construction & Collaboration FAQs | RDS Buildtech",
  description:
    "Answers on estimates, construction, grey structure, renovation, interiors and builder collaboration in Delhi. Ask RDS Buildtech anything else.",
};

// Services to link under each group of questions.
const groupServices = {
  construction: ["construction", "grey-structure"],
  renovation: ["renovation", "interior-design"],
  collaboration: ["collaboration"],
};

export default function FaqPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "FAQ" }]}
        title={<>Questions about <em>building in Delhi</em></>}
        lede="Short answers on cost, construction, renovation and collaboration."
        actions={false}
      />
      <div className="wrap grid gap-10 py-[clamp(48px,6vw,88px)] lg:grid-cols-[300px_1fr] lg:gap-20">
        <nav aria-label="FAQ topics" className="h-fit lg:sticky lg:top-28">
          <ul className="flex flex-wrap gap-2 lg:block lg:border-t lg:border-line">
            {faqGroups.map((g) => (
              <li key={g.id} className="lg:border-b lg:border-line">
                <a href={`#${g.id}`} className="block text-sm hover:text-accent-dark max-lg:rounded-full max-lg:bg-white max-lg:px-4 max-lg:py-2.5 lg:py-3.5 lg:text-base">{g.title}</a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="grid gap-[clamp(44px,5vw,72px)]">
          {faqGroups.map((g, i) => (
            <section key={g.id} id={g.id}>
              <h2 className="mb-6 text-[clamp(25px,2.3vw,34px)] leading-tight">{g.title}</h2>
              <FaqList items={g.items} openFirst={i === 0} />
              {groupServices[g.id] && (
                <p className="mt-6 flex flex-wrap gap-x-7 gap-y-4">
                  {groupServices[g.id].map((id) => <TextLink key={id} href={serviceHref(getService(id))}>{getService(id).title} service</TextLink>)}
                </p>
              )}
            </section>
          ))}
        </div>
      </div>
      <PageLinks current="/faq/" />
      <QuickContact form="/contact/#quote" />
    </>
  );
}
