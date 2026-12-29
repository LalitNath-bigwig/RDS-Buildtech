/* The company seal (public/images/logo.webp). It sits beside or inside a named link, so alt is empty. */
export function LogoMark({ size = 48 }) {
  return <img src="/images/logo.webp" alt="" width={size} height={Math.round(size * 0.97)} className="shrink-0" />;
}

/* Seal plus the name in the hero's serif: the ring text is too small to read at navbar size. */
export default function Logo() {
  return (
    <span className="flex items-center gap-2.5 font-serif text-[20px] max-[360px]:text-[20px] leading-none tracking-[-0.025em] whitespace-nowrap text-ink">
      <LogoMark />
      <span>RDS Buildtech</span>
    </span>
  );
}
