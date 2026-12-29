import { posts } from "@/content/posts";
import { blogTitle } from "@/content/home";
import { TextLink } from "@/components/ui/Arrow";
import PostCard from "./PostCard";

export default function BlogTeaser({ id }) {
  return (
    <section id={id} className="py-[clamp(44px,4.5vw,68px)]">
      <div className="wrap">
        <div className="mb-7 flex flex-wrap items-end justify-between gap-6" data-reveal>
          <h2 className="h2">{blogTitle}</h2>
          <TextLink href="/blog/">All guides</TextLink>
        </div>
        <ul className="grid gap-3 lg:gap-4 lg:grid-cols-3" data-reveal>
          {posts.slice(0, 3).map((p) => <li key={p.slug}><PostCard post={p} /></li>)}
        </ul>
      </div>
    </section>
  );
}
