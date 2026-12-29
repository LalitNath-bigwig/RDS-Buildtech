import PageHero from "@/components/layout/PageHero";
import PageLinks from "@/components/layout/PageLinks";
import CtaBand from "@/components/sections/CtaBand";
import PostCard from "@/components/sections/PostCard";
import { posts } from "@/content/posts";

export const metadata = {
  title: "Building & Renovation Guides | RDS Buildtech",
  description:
    "Plain guides for Delhi property owners on comparing construction quotes, grey structure and builder collaboration, before you sign anything.",
};

export default function BlogPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Blog" }]}
        title={<>Guides for Delhi <em>property owners</em></>}
        lede="What to check, ask and agree before the work starts."
        actions={false}
      />
      <section className="py-[clamp(44px,5vw,72px)]">
        <div className="wrap">
          <ul className="grid gap-4 lg:grid-cols-3">
            {posts.map((p) => <li key={p.slug}><PostCard post={p} as="h2" intro /></li>)}
          </ul>
        </div>
      </section>
      <PageLinks current="/blog/" />
      <CtaBand />
    </>
  );
}
