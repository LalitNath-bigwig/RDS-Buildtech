import SiteShell from "@/components/layout/SiteShell";
import { PillLink, TextLink } from "@/components/ui/Arrow";

export default function NotFound() {
  return (
    <SiteShell>
      <section className="flex min-h-[80vh] items-center pt-32 pb-20">
        <div className="wrap text-center">
          <span className="slash">/404</span>
          <h1 className="text-[clamp(36px,4vw,60px)] leading-[1.08]">Page <em>not found.</em></h1>
          <p className="mx-auto mt-5 max-w-[420px] text-muted">The page you are looking for has moved or does not exist.</p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-6">
            <PillLink href="/">Back to home</PillLink>
            <TextLink href="/contact/">Contact us</TextLink>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
