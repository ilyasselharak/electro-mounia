"use client";

import { Check, ChevronDown } from "lucide-react";
import { Select } from "radix-ui";
import { useState } from "react";
import { StandingPhoto } from "@/components/shared/standing-photo";
import { StoreImage } from "@/components/shared/store-image";
import { usePrice } from "@/components/store/price";
import { Link, useI18n } from "@/i18n/client";
import { fmt, plural } from "@/i18n/fmt";
import { cn } from "@/lib/utils";

export type FinderGroup = { slug: string; label: string; items: { slug: string; name: string; price: number; image: string }[] };

const STEPS = [300, 500, 1000, 1500, 2000, 3000, 4000, 5000, 7000, 10000].map((d) => d * 100);
const SHOWN = 5;
const ANY = "any";

/** Useful budgets for a set of products: at least one match, and stop once everything fits. */
function budgetsFor(items: FinderGroup["items"]) {
  const dearest = items[0]?.price ?? 0;
  return STEPS.filter((s) => s < dearest && items.some((p) => p.price <= s));
}

/** Start on a budget that already shows several models, rather than on "any price". */
function defaultBudget(items: FinderGroup["items"]) {
  return budgetsFor(items).find((b) => items.filter((p) => p.price <= b).length >= SHOWN) ?? null;
}

type Option = { value: string; label: string; hint: string; image?: string };

/** A word of the sentence: pressing it opens the list of words that can take its place. */
function Blank({ label, value, onChange, options, columns }: { label: string; value: string; onChange: (v: string) => void; options: Option[]; columns?: boolean }) {
  const { locale } = useI18n();
  const current = options.find((o) => o.value === value);
  return (
    <Select.Root value={value} onValueChange={onChange} dir={locale === "ar" ? "rtl" : "ltr"}>
      <Select.Trigger
        aria-label={`${label} : ${current?.label ?? ""}`}
        className="group inline-flex max-w-full cursor-pointer items-center gap-[0.18em] rounded-[0.28em] bg-white px-[0.28em] pb-[0.06em] text-start align-baseline shadow-[inset_0_-0.07em_0_var(--brand)] transition-colors hover:bg-butter focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ink data-[state=open]:bg-butter"
      >
        <span className="min-w-0">{current?.label}</span>
        <ChevronDown aria-hidden className="size-[0.55em] shrink-0 text-brand-strong transition-transform duration-200 group-data-[state=open]:rotate-180" strokeWidth={3} />
      </Select.Trigger>
      <Select.Portal>
        <Select.Content
          position="popper"
          align="start"
          sideOffset={8}
          collisionPadding={16}
          className={cn(
            "z-50 max-h-[min(27rem,var(--radix-select-content-available-height))] w-[calc(100vw-2rem)] overflow-hidden rounded-2xl bg-white text-foreground shadow-[0_18px_50px_-12px_rgb(23_33_29/0.35)] data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:slide-in-from-top-2",
            columns ? "sm:w-[38rem]" : "sm:w-[23rem]",
          )}
        >
          <Select.Viewport className={cn("p-2", columns && "sm:grid sm:grid-cols-2 sm:gap-x-1")}>
            {options.map((o) => (
              <Select.Item
                key={o.value}
                value={o.value}
                textValue={o.label}
                className="flex min-h-13 cursor-pointer select-none items-center gap-3 rounded-xl px-3 py-1.5 outline-none data-[highlighted]:bg-pale data-[state=checked]:bg-mint"
              >
                {o.image ? (
                  <span className="relative size-10 shrink-0">
                    <StoreImage cutout imageKey={o.image} alt="" fill sizes="40px" className="object-contain" />
                  </span>
                ) : null}
                <span className="min-w-0 flex-1">
                  <span className="block text-base font-semibold leading-5"><Select.ItemText>{o.label}</Select.ItemText></span>
                  <span className="block text-[13px] leading-5 text-muted-foreground">{o.hint}</span>
                </span>
                <Select.ItemIndicator><Check aria-hidden className="size-5" strokeWidth={2.5} /></Select.ItemIndicator>
              </Select.Item>
            ))}
          </Select.Viewport>
        </Select.Content>
      </Select.Portal>
    </Select.Root>
  );
}

/**
 * The shop's opening move: a sentence the shopper completes. The matching appliances stand on the
 * edge below it, the best one the budget allows first.
 */
export function HeroFinder({ groups, h1, notes }: { groups: FinderGroup[]; h1: string; notes: string[] }) {
  const { t, locale } = useI18n();
  const price = usePrice();
  const [slug, setSlug] = useState(groups[0].slug);
  const group = groups.find((g) => g.slug === slug) ?? groups[0];
  const [budget, setBudget] = useState<number | null>(() => defaultBudget(groups[0].items));
  const matches = budget ? group.items.filter((p) => p.price <= budget) : group.items;
  const count = (n: number) => plural(locale, n, t.home.finderCount);
  const href = `/categorie/${group.slug}?stock=1${budget ? `&max=${budget / 100}` : ""}&tri=prix-desc`;

  return (
    <section className="overflow-hidden bg-mint" aria-labelledby="home-h1">
      <div className="container-page pt-6 sm:pt-10">
        <h1 id="home-h1" className="text-[15px] font-medium leading-snug sm:text-lg">{h1}</h1>
        <p className="display mt-3 max-w-[20ch] text-[clamp(1.85rem,6vw,5rem)] leading-[1.55] sm:mt-4 sm:max-w-none sm:leading-[1.46]">
          {t.home.finderLead}{" "}
          <Blank
            columns
            label={t.home.finderAppliance}
            value={group.slug}
            options={groups.map((g) => ({ value: g.slug, label: g.label, image: g.items[0]?.image, hint: count(g.items.length) }))}
            onChange={(v) => {
              setSlug(v);
              setBudget(defaultBudget(groups.find((g) => g.slug === v)?.items ?? []));
            }}
          />{" "}
          <br className="max-sm:hidden" />
          <Blank
            label={t.home.finderBudget}
            value={budget ? String(budget) : ANY}
            options={[
              ...budgetsFor(group.items).map((b) => ({ value: String(b), label: fmt(t.home.finderUpTo, { amount: price(b) }), hint: count(group.items.filter((p) => p.price <= b).length) })),
              { value: ANY, label: t.home.finderAnyPrice, hint: count(group.items.length) },
            ]}
            onChange={(v) => setBudget(v === ANY ? null : Number(v))}
          />
        </p>
        <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3 sm:mt-7">
          <Link href={href} className="inline-flex h-13 items-center rounded-xl bg-primary px-6 text-base font-semibold text-primary-foreground transition-colors hover:bg-brand-strong">
            {matches.length === 1 ? t.home.finderCtaOne : fmt(t.home.finderCta, { count: matches.length })}
          </Link>
          <p className="sr-only" aria-live="polite">{count(matches.length)}</p>
          {notes.length ? <ul className="flex flex-wrap gap-x-6 gap-y-1 text-sm font-medium sm:text-[15px]">{notes.map((n) => <li key={n}>{n}</li>)}</ul> : null}
        </div>
      </div>

      {/* The wall ends where the white page begins: that edge is the floor the appliances stand on. */}
      <div className="mt-4 bg-no-repeat bg-[linear-gradient(to_bottom,var(--mint)_var(--wall),#fff_var(--wall))] [--wall:10.5rem] sm:mt-8 sm:[--wall:14rem] lg:[--wall:16rem]">
        <ul key={`${slug}-${budget}`} className="container-page flex snap-x scroll-px-4 gap-5 overflow-x-auto scrollbar-none sm:gap-8 lg:grid lg:grid-cols-5 lg:overflow-visible">
          {matches.slice(0, SHOWN).map((p, i) => (
            <li key={p.slug} className="w-[42%] shrink-0 snap-start animate-in fade-in slide-in-from-bottom-3 fill-mode-backwards duration-400 sm:w-[28%] lg:w-auto" style={{ animationDelay: `${i * 45}ms` }}>
              <Link href={`/produit/${p.slug}`} className="group block">
                <span className="block h-(--wall) pt-3">
                  <StandingPhoto imageKey={p.image} priority={i < 3} className="transition-transform duration-300 group-hover:-translate-y-1.5" />
                </span>
                <span className="block pb-7 pt-3 lg:pb-9">
                  <span className="price block text-lg font-bold tracking-[-0.02em] sm:text-xl">{price(p.price)}</span>
                  <span className={cn("mt-0.5 line-clamp-2 text-[13px] leading-5 text-muted-foreground group-hover:text-foreground sm:text-sm")}>{p.name}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
