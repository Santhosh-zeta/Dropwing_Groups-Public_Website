import type { Company } from "@/content/site";
import { cn } from "./ui";

/** Company logo on a dark tile. Falls back to a typeset wordmark when no logo file exists yet. */
export function CompanyMark({ c, size = "md", className }: { c: Company; size?: "sm" | "md" | "lg"; className?: string }) {
  const h = { sm: "h-8", md: "h-12", lg: "h-20" }[size];
  if (c.logo) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={c.logo} alt={`${c.name} logo`} className={cn(h, "w-auto object-contain", className)} loading="lazy" />;
  }
  return (
    <span className={cn("inline-flex items-center gap-2 font-semibold tracking-[0.18em] text-white", className)} aria-label={`${c.name} logo`}>
      <span className="h-2.5 w-2.5 rounded-full" style={{ background: c.accent }} aria-hidden />
      <span className={size === "lg" ? "text-3xl" : size === "md" ? "text-xl" : "text-base"}>
        {c.wordmark}
        <span className="ml-1.5 font-light opacity-80">SOLUTIONS</span>
      </span>
    </span>
  );
}
