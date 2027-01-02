import Link from "next/link";
import { postHref } from "@/content/posts";
import { Arrow } from "@/components/ui/Arrow";

/*
  Compact guide card: photo on top, or beside the title below lg.
  Keep it short so a row of cards and its heading fit on one screen.
  Shows the three-line `short` text; `intro` swaps in the longer summary from sm up
  (blog page only). `href` is for a card that links somewhere other than a post.
*/
export default function PostCard({ post, as: Title = "h3", intro = false, href = postHref(post) }) {
  return (
    <Link href={href} className="group flex h-full rounded-[24px] bg-white p-2.5 lg:flex-col">
      <div className="media w-[36%] shrink-0 rounded-[16px] max-lg:min-h-[116px] sm:max-lg:w-[30%] lg:aspect-[16/9] lg:w-full">
        <img src={post.img} alt={post.alt} loading="lazy" className="absolute inset-0 transition-transform duration-1000 group-hover:scale-105" />
        <span className="absolute right-2.5 bottom-2.5 grid size-10 place-items-center rounded-full bg-white text-ink transition-transform duration-500 group-hover:-rotate-45 max-sm:hidden"><Arrow size={14} /></span>
      </div>
      <div className="min-w-0 flex-1 py-2 pr-2 pl-4 lg:px-3 lg:pt-4 lg:pb-2.5">
          <span className="text-sm text-accent-dark">{post.topic}</span>
          <Title className="mt-1 font-serif text-[clamp(19px,1.6vw,23px)] leading-[1.22] transition-colors group-hover:text-accent-dark">{post.title}</Title>
          <p className={`mt-1.5 line-clamp-3 text-sm leading-snug text-muted lg:mt-2 lg:text-[15px] ${intro ? "sm:hidden" : ""}`}>{post.short}</p>
          {intro && <p className="mt-3 text-[15px] text-muted max-sm:hidden">{post.intro}</p>}
      </div>
    </Link>
  );
}
