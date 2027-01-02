import Link from "next/link";
import { notFound } from "next/navigation";
import PageLinks from "@/components/layout/PageLinks";
import CtaBand from "@/components/sections/CtaBand";
import FaqList from "@/components/sections/FaqList";
import GuideNav from "@/components/sections/GuideNav";
import PostCard from "@/components/sections/PostCard";
import { PillLink, TextLink } from "@/components/ui/Arrow";
import { WhatsAppIcon } from "@/components/ui/Icons";
import { getService, serviceHref, waLink } from "@/content/data";
import { posts, getPost, postDate } from "@/content/posts";

const sectionId = (h) => h.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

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
  const others = posts.filter((p) => p !== post).slice(0, 3);
  const guide = post.sections.map((s) => ({ id: sectionId(s.h), label: s.h }));
  if (post.faqs?.length > 0) guide.push({ id: "faq", label: "Frequently asked questions" });

  return (
    <>
      {/* Two columns from the top: title, excerpt, photo and article on the left, the guide list and service card on the right */}
      <div className="wrap grid gap-6 pt-28 pb-[clamp(48px,6vw,88px)] lg:grid-cols-[1fr_300px] xl:grid-cols-[1fr_340px] lg:gap-12">
        <article className="min-w-0">
          <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-2 text-[13px] text-muted">
            <Link href="/" className="py-1 hover:text-ink">Home</Link>
            <span aria-hidden="true">/</span>
            <Link href="/blog/" className="py-1 hover:text-ink">Blog</Link>
            <span aria-hidden="true">/</span>
            <span className="text-ink">{post.topic}</span>
          </nav>
          <h1 className="text-[clamp(32px,3.6vw,52px)] leading-[1.1]">{post.title}</h1>
          <p className="mt-4 text-[17px] text-muted">{post.intro}</p>
          <div className="media mt-6 aspect-[16/9]">
            <img src={post.img} alt={post.alt} fetchPriority="high" />
          </div>
          <p className="mt-4 mb-6 text-sm text-muted">RDS Buildtech, <time dateTime={post.date}>{postDate(post.date)}</time></p>
          {post.sections.map((s) => (
            <section key={s.h} id={sectionId(s.h)} className="mb-6">
              <h2 className="text-[clamp(23px,2vw,30px)] leading-tight">{s.h}</h2>
              {s.p.map((t) => <p key={t} className="mt-4 text-[17px] text-[#444]">{t}</p>)}
              {s.list && <ul className="mt-4 grid list-disc gap-2 pl-5 text-[17px] text-[#444] marker:text-accent">{s.list.map((l) => <li key={l}>{l}</li>)}</ul>}
            </section>
          ))}
          {post.faqs?.length > 0 && (
            <section id="faq" className="mb-6">
              <h2 className="mb-6 text-[clamp(23px,2vw,30px)] leading-tight">Frequently Asked Questions</h2>
              <FaqList key={post.slug} items={post.faqs} />
            </section>
          )}
          <p className="text-[15px] text-muted">This is general guidance. What applies to your property may differ, so confirm the details with your own engineer or lawyer.</p>
        </article>
        <aside className="grid h-fit gap-6 lg:sticky lg:top-28">
          <div className="max-lg:hidden"><GuideNav key={post.slug} items={guide} /></div>
          <div className="rounded-[var(--radius-card)] bg-white p-6">
            <h2 className="text-[24px] leading-tight">{service.title}</h2>
            <p className="mt-2 mb-5 text-[15px] text-muted">{service.short}</p>
            <div className="flex flex-wrap gap-2">
              <PillLink href={serviceHref(service)}>See this service</PillLink>
              <a href={waLink(`Hi RDS Buildtech, I read your guide "${post.title}" and would like to know more about ${service.title}.`)} target="_blank" rel="noopener" className="btn btn-wa"><WhatsAppIcon size={16} /> WhatsApp</a>
            </div>
          </div>
        </aside>
      </div>
      {others.length > 0 && (
        <section id="related" className="border-t border-line py-[clamp(44px,4.5vw,68px)]">
          <div className="wrap">
            <div className="mb-7 flex flex-wrap items-end justify-between gap-6" data-reveal>
              <h2 className="h2">Related <em>Blogs</em></h2>
              <TextLink href="/blog/">All guides</TextLink>
            </div>
            <ul className="grid gap-3 lg:grid-cols-3 lg:gap-4" data-reveal>
              {others.map((p) => <li key={p.slug}><PostCard post={p} /></li>)}
              {/* Fills the third place until there are enough posts */}
              {others.length < 3 && <li><PostCard post={{ topic: "Our service", title: service.title, short: service.short, img: service.img, alt: service.alt }} href={serviceHref(service)} /></li>}
            </ul>
          </div>
        </section>
      )}
      <PageLinks />
      <CtaBand />
    </>
  );
}
