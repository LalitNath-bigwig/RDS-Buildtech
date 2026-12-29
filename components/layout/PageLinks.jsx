import { TextLink } from "@/components/ui/Arrow";

const links = [
  { label: "Our services", href: "/#services" },
  { label: "Our projects", href: "/projects/" },
  { label: "About RDS Buildtech", href: "/about/" },
  { label: "FAQs", href: "/faq/" },
  { label: "Blog", href: "/blog/" },
  { label: "Contact", href: "/contact/" },
];

/* A slim row of links to the main pages. `current` is left out of the row. */
export default function PageLinks({ current, title = "More from RDS Buildtech", className = "border-t border-line" }) {
  return (
    <nav aria-label={title} className={`py-[clamp(28px,3vw,44px)] ${className}`}>
      <div className="wrap flex flex-wrap items-center justify-between gap-x-10 gap-y-5">
        <h2 className="text-[clamp(22px,1.9vw,28px)] leading-tight">{title}</h2>
        <ul className="flex flex-wrap gap-x-7 gap-y-4">
          {links.filter((l) => l.href !== current).map((l) => <li key={l.href}><TextLink href={l.href}>{l.label}</TextLink></li>)}
        </ul>
      </div>
    </nav>
  );
}
