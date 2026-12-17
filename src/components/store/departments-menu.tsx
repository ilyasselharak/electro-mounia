"use client";

import { usePathname } from "next/navigation";
import { LayoutGrid, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { StandingPhoto } from "@/components/shared/standing-photo";
import { Link, useI18n } from "@/i18n/client";
import { cn } from "@/lib/utils";

export type NavDepartment = {
  id: string;
  slug: string;
  label: string;
  icon: string | null;
  cover: { key: string } | null;
  children: { id: string; slug: string; label: string }[];
};

/** "Rayons" button and its full-width panel. The links are always in the page, so crawlers see them. */
export function DepartmentsMenu({ departments }: { departments: NavDepartment[] }) {
  const { t } = useI18n();
  const pathname = usePathname();
  const [openOn, setOpenOn] = useState<string | null>(null);
  // Tied to the page it was opened on: following a link closes it.
  const open = openOn === pathname;
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpenOn(null);
      button.current?.focus();
    };
    const onPointer = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpenOn(null);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  return (
    <div ref={root} className="hidden lg:block">
      <button
        ref={button}
        type="button"
        onClick={() => setOpenOn(open ? null : pathname)}
        aria-expanded={open}
        aria-controls="departments"
        className={cn("flex h-12 items-center gap-2 rounded-xl px-4 text-[15px] font-semibold transition-colors", open ? "bg-ink text-ink-foreground" : "bg-mint hover:bg-[color-mix(in_oklab,var(--mint)_85%,var(--ink))]")}
      >
        {open ? <X className="size-4.5" aria-hidden /> : <LayoutGrid className="size-4.5" aria-hidden />} {t.header.categories}
      </button>
      <nav id="departments" aria-label={t.header.categories} hidden={!open} className="absolute inset-x-0 top-full z-50 max-h-[calc(100dvh-5rem)] overflow-y-auto border-t bg-popover shadow-lift animate-in fade-in slide-in-from-top-1 duration-150">
        <ul className="container-page grid grid-cols-4 gap-x-8 gap-y-7 py-8">
          {departments.map((d) => (
            <li key={d.id} className="grid grid-cols-[4.5rem_minmax(0,1fr)] gap-4">
              <Link href={`/categorie/${d.slug}`} tabIndex={-1} aria-hidden className="block h-20 rounded-xl bg-pale p-2">
                {d.cover ? <StandingPhoto imageKey={d.cover.key} className="object-center" /> : null}
              </Link>
              <div>
                <Link href={`/categorie/${d.slug}`} className="font-semibold leading-5 hover:underline">{d.label}</Link>
                {d.children.length ? (
                  <ul className="mt-1 text-[15px]">
                    {d.children.map((c) => <li key={c.id}><Link href={`/categorie/${c.slug}`} className="block py-0.5 text-muted-foreground hover:text-foreground hover:underline">{c.label}</Link></li>)}
                  </ul>
                ) : null}
              </div>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
