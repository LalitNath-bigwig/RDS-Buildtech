import Link from "next/link";
import { notFound } from "next/navigation";
import PageHero from "@/components/layout/PageHero";
import PageLinks from "@/components/layout/PageLinks";
import CtaBand from "@/components/sections/CtaBand";
import { PillLink } from "@/components/ui/Arrow";
import { getService, serviceHref } from "@/content/data";
import { posts, getPost, postHref, postDate } from "@/content/posts";

export const dynamicParams = false;
export const generateStaticParams = () => posts.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }) {
  const p = getPost((await params).slug);
  return p ? { title: p.seoTitle, description: p.description } : {};
}

export default async function PostPage({ params }) {
  const post = getPost((await params).slug);
  if (!post) notFound();
  const service = getService(post.service);
  const others = posts.filter((p) => p !== post).slice(0, 2);

  return (
    <>
      <PageHero crumbs={[{ label: "Blog", href: "/blog/" }, { label: post.topic }]} title={post.title} lede={post.intro} actions={false} img={post.img} alt={post.alt} />
      <div className="wrap grid gap-12 py-[clamp(48px,6vw,88px)] lg:grid-cols-[1fr_300px] lg:gap-20">
        <article className="max-w-[68ch]">
          <p className="mb-10 text-sm text-muted">RDS Buildtech, <time dateTime={post.date}>{postDate(post.date)}</time></p>
          {post.sections.map((s) => (
            <section key={s.h} className="mb-11">
              <h2 className="text-[clamp(23px,2vw,30px)] leading-tight">{s.h}</h2>
              {s.p.map((t) => <p key={t} className="mt-4 text-[17px] text-[#444]">{t}</p>)}
              {s.list && <ul className="mt-4 grid list-disc gap-2 pl-5 text-[17px] text-[#444] marker:text-accent">{s.list.map((l) => <li key={l}>{l}</li>)}</ul>}
            </section>
          ))}
          <p className="border-t border-line pt-6 text-[15px] text-muted">This is general guidance. What applies to your property may differ, so confirm the details with your own engineer or lawyer.</p>
        </article>
        <aside className="h-fit rounded-[var(--radius-card)] bg-white p-7 lg:sticky lg:top-28">
          <h2 className="text-[24px] leading-tight">{service.title}</h2>
          <p className="mt-2 mb-6 text-[15px] text-muted">{service.short}</p>
          <PillLink href={serviceHref(service)}>See this service</PillLink>
        </aside>
      </div>
      <section className="border-t border-line py-[clamp(44px,5vw,72px)]">
        <div className="wrap">
          <h2 className="mb-8 text-[clamp(25px,2.3vw,34px)] leading-tight">More guides</h2>
          <div className="grid gap-x-16 border-t border-line md:grid-cols-2">
            {others.map((p) => (
              <Link key={p.slug} href={postHref(p)} className="group block border-b border-line py-7">
                <span className="text-sm text-accent-dark">{p.topic}</span>
                <h3 className="mt-2 font-serif text-[24px] leading-tight transition-colors group-hover:text-accent-dark">{p.title}</h3>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <PageLinks />
      <CtaBand />
    </>
  );
}
