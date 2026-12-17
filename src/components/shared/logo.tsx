"use client";

import { Link, useI18n } from "@/i18n/client";
import { cn } from "@/lib/utils";

/** The mark: an "m" made of two doorway arches, white enamel on tomato. Same drawing as /icon.svg. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden className={cn("size-9 shrink-0", className)}>
      <rect width="64" height="64" rx="15" fill="var(--brand)" />
      <path d="M12 50V27a10 10 0 0 1 20 0v23M32 50V27a10 10 0 0 1 20 0v23" fill="none" stroke="#fff" strokeWidth="8" strokeLinejoin="round" />
    </svg>
  );
}

export function Logo({ className, href = "/", compact }: { className?: string; href?: string; compact?: boolean }) {
  const { t } = useI18n();
  return (
    <Link href={href} className={cn("flex items-center gap-2.5", className)} aria-label={t.brand.homeLabel}>
      <LogoMark />
      <span className={cn("whitespace-nowrap text-[21px] font-bold leading-none tracking-[-0.04em]", compact && "max-[380px]:text-lg")}>{t.brand.name}</span>
    </Link>
  );
}
