import Link from "next/link";
import { cn } from "./ui";

export function Logo({ dark = true, className }: { dark?: boolean; className?: string }) {
  return (
    <Link href="/" aria-label="Dropwing Groups, home" className={cn("group flex items-center gap-3", className)}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={dark ? "/brand/emblem-white.webp" : "/brand/emblem-ink.webp"}
        alt=""
        width={38}
        height={36}
        className="h-9 w-auto transition-transform duration-500 group-hover:-translate-y-0.5"
      />
      <span className={cn("font-display text-[1.02rem] font-semibold tracking-[0.14em]", dark ? "text-white" : "text-ink")}>
        DROPWING <span className="hidden min-[380px]:inline">GROUPS</span>
      </span>
    </Link>
  );
}
