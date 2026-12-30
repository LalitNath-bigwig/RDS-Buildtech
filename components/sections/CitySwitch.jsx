import Link from "next/link";
import { cities } from "@/content/cities";

/* Delhi / Noida / Gurgaon in the hero. Each is a link to that city's landing page. */
export default function CitySwitch({ current, className = "" }) {
  return (
    <nav aria-label="Choose your location" className={className}>
      <ul className="grid grid-cols-3 rounded-full bg-sand p-1 text-sm font-medium">
        {cities.map((c) => (
          <li key={c.name}>
            <Link
              href={c.href}
              aria-current={c.name === current ? "page" : undefined}
              className="flex h-11 items-center justify-center rounded-full px-4 transition-colors hover:bg-white aria-[current=page]:bg-ink aria-[current=page]:text-white md:h-9"
            >
              {c.name}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
