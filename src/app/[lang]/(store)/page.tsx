import { CategoryIcon } from "@/components/shared/category-icon";
import { StandingPhoto } from "@/components/shared/standing-photo";
import { StoreImage } from "@/components/shared/store-image";
import { HeroFinder } from "@/components/store/hero-finder";
import { ProductCard, ProductRail } from "@/components/store/product-card";
import { telHref, waHref } from "@/components/store/contact-links";
import { Price } from "@/components/store/price";
import { WhatsAppIcon } from "@/components/store/whatsapp-button";
import { FINDER_WORDS } from "@/data/finder";
import { Link } from "@/i18n/client";
import { localName } from "@/i18n/config";
import { fmt, plural } from "@/i18n/fmt";
import { getDictionary, getLocale } from "@/i18n/server";
import { getActiveBrands, getHomeCollections, getNavCategories } from "@/server/queries/catalog";
import { getBrandRanking, getCategoryCovers, getFinder, getStorefront, type Storefront } from "@/server/queries/storefront";
import { getSettings } from "@/server/queries/settings";
import { getSeoSettings } from "@/server/queries/seo";
import { discountPercent, formatPrice } from "@/lib/money";
import { keywordList } from "@/lib/seo";
import { localizedMetadata } from "@/lib/seo-server";
import { imageUrl } from "@/lib/images";
import { isLive, resolveSections, type HomeSectionKey } from "@/lib/storefront";
import { cn } from "@/lib/utils";

export const revalidate = 600;

export async function generateMetadata() {
  const [seo, locale] = await Promise.all([getSeoSettings(), getLocale()]);
  const t = await getDictionary(locale);
  const ogKey = seo.homeOgImageKey || seo.ogImageKey;
  // Homepage SEO is edited in Admin → SEO → Page d'accueil (French and Arabic); empty = built-in text.
  const ar = locale === "ar";
  const pick = (fr: string, arValue: string) => (ar ? arValue : fr);
  return localizedMetadata({
    title: pick(seo.homeTitle || seo.defaultTitle, seo.homeTitleAr || seo.defaultTitleAr || t.brand.name),
    absoluteTitle: true,
    description: pick(seo.homeDescription || seo.defaultDescription, seo.homeDescriptionAr || seo.defaultDescriptionAr || t.home.metaDescription),
    path: "/",
    keywords: ar ? keywordList(seo.homeKeywordsAr, seo.defaultKeywordsAr) : keywordList(seo.homeKeywords, seo.defaultKeywords),
    image: ogKey ? imageUrl(ogKey, 1200) : undefined,
    ogTitle: pick(seo.homeOgTitle || seo.ogTitle, seo.homeOgTitleAr || seo.ogTitleAr),
    ogDescription: pick(seo.homeOgDescription || seo.ogDescription, seo.homeOgDescriptionAr || seo.ogDescriptionAr),
    seo,
  });
}

/** Internal path or absolute URL from an admin banner. */
function BannerLink({ href, className, children, label }: { href: string; className?: string; children: React.ReactNode; label?: string }) {
  if (/^https?:/.test(href)) {
    return <a href={href} className={className} aria-label={label}>{children}</a>;
  }
  return <Link href={href.startsWith("/") ? href : `/${href}`} className={className} aria-label={label}>{children}</Link>;
}

function Section({ title, text, href, linkLabel, children, id }: { title: string; text?: string | null; href?: string; linkLabel?: string; children: React.ReactNode; id: string }) {
  return (
    <section className="container-page py-9 sm:py-14" aria-labelledby={id}>
      <div className="mb-5 flex flex-wrap items-end justify-between gap-x-8 gap-y-1 sm:mb-7">
        <h2 id={id} className="display text-[1.7rem] sm:text-[2.5rem]">{title}</h2>
        {href && linkLabel ? <Link href={href} className="py-1 text-[15px] font-medium underline decoration-2 underline-offset-4 hover:decoration-primary">{linkLabel}</Link> : null}
        {text ? <p className="w-full max-w-2xl leading-7 text-muted-foreground">{text}</p> : null}
      </div>
      {children}
    </section>
  );
}

/** Department tiles: width and wall colour by position, three per row, so they never read as a uniform grid. */
const TILE = ["lg:col-span-4 bg-pale", "lg:col-span-3 bg-mint", "lg:col-span-5 bg-pale", "lg:col-span-5 bg-butter", "lg:col-span-4 bg-pale", "lg:col-span-3 bg-mint", "lg:col-span-4 bg-pale", "lg:col-span-4 bg-pale", "lg:col-span-4 bg-pale"];

/** Takes over the sentence when an admin publishes a hero banner with a photo. */
function BannerHero({ banner, ar, h1, fallbackCta }: { banner: Storefront["banners"][number]; ar: boolean; h1: string; fallbackCta: string }) {
  const title = (ar && banner.titleAr) || banner.title;
  const subtitle = (ar && banner.subtitleAr) || banner.subtitle;
  return (
    <section className="bg-mint">
      <div className="container-page grid items-center gap-6 py-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:gap-12 lg:py-12">
        <div>
          <h1 className="text-[15px] font-medium sm:text-lg">{h1}</h1>
          <p className="display mt-3 text-[clamp(2.1rem,5vw,4rem)]">{title}</p>
          {subtitle ? <p className="mt-4 max-w-lg text-lg leading-8">{subtitle}</p> : null}
          <BannerLink href={banner.href} className="mt-6 inline-flex h-13 items-center rounded-xl bg-primary px-6 font-semibold text-primary-foreground hover:bg-brand-strong">{(ar && banner.ctaLabelAr) || banner.ctaLabel || fallbackCta}</BannerLink>
        </div>
        <BannerLink href={banner.href} className="relative block aspect-[16/10] overflow-hidden rounded-3xl bg-white" label={title}>
          <StoreImage imageKey={banner.imageKey} alt={title} fill priority sizes="(min-width: 1024px) 700px, 100vw" className="object-cover" />
        </BannerLink>
      </div>
    </section>
  );
}

export default async function HomePage() {
  const [collections, categories, covers, brands, ranking, finder, storefront, settings, seo, locale] = await Promise.all([
    getHomeCollections(),
    getNavCategories(),
    getCategoryCovers(),
    getActiveBrands(),
    getBrandRanking(),
    getFinder(),
    getStorefront(),
    getSettings(),
    getSeoSettings(),
    getLocale(),
  ]);
  const t = await getDictionary(locale);
  const ar = locale === "ar";
  const banners = storefront.banners.filter((b) => isLive(b));
  const heroBanner = banners.find((b) => b.placement === "hero" && b.imageKey) ?? null;
  const promos = banners.filter((b) => b.placement === "promo");
  const liveCollections = storefront.collections.filter((c) => isLive(c) && c.products.length);

  const words = new Map(FINDER_WORDS.map((w) => [w.slug, w[locale]]));
  const groups = finder.map((g) => ({
    slug: g.slug,
    label: words.get(g.slug)!,
    items: g.items.map((p) => ({ slug: p.slug, name: localName(locale, p), price: p.price, image: p.image })),
  }));
  const notes = [settings.freeShippingThreshold > 0 ? fmt(t.home.heroNoteFree, { amount: formatPrice(settings.freeShippingThreshold, locale) }) : null, settings.codEnabled ? t.home.heroNoteCod : null].filter((n): n is string => Boolean(n));
  // H1 editable per language in Admin → SEO (homeH1 / homeH1Ar).
  const h1 = (ar ? seo.homeH1Ar : seo.homeH1) || t.home.heroTitle;
  const seoText = ar ? seo.homeSeoTextAr : seo.homeSeoText;
  const seoParagraphs = seoText ? seoText.split(/\n{2,}/) : [t.home.seoText1, t.home.seoText2];
  const logos = new Map(brands.map((b) => [b.slug, b.logoKey]));
  const topBrands = ranking.slice(0, 16);
  const [topDeal, ...otherDeals] = collections.deals;
  const wa = waHref(settings.whatsapp, t.home.whatsappGreeting);
  const tel = telHref(settings.phone);
  const hasHero = Boolean(heroBanner || groups.length);

  const render: Record<HomeSectionKey, () => React.ReactNode> = {
    hero: () => (heroBanner ? <BannerHero key="hero" banner={heroBanner} ar={ar} h1={h1} fallbackCta={t.home.heroShop} /> : groups.length ? <HeroFinder key="hero" groups={groups} h1={h1} notes={notes} /> : null),

    categories: () =>
      categories.length ? (
        <Section key="categories" id="home-categories" title={t.home.popularCategories} href="/recherche" linkLabel={t.header.allProducts}>
          <ul className="grid grid-cols-2 gap-2.5 sm:gap-4 lg:grid-cols-12">
            {categories.map((c, i) => {
              const cover = covers[c.id];
              return (
                <li key={c.id} className={cn("group relative flex h-52 flex-col overflow-hidden rounded-2xl sm:h-72 sm:rounded-3xl", TILE[i % TILE.length], "max-lg:last:odd:col-span-2")}>
                  <div className="p-4 sm:p-6">
                    <h3 className="text-[1.05rem] font-semibold leading-tight tracking-[-0.02em] sm:text-[1.6rem]">
                      <Link href={`/categorie/${c.slug}`} className="after:absolute after:inset-0">{localName(locale, c)}</Link>
                    </h3>
                    {c.children.length ? (
                      <ul className="relative z-10 mt-2 w-fit max-w-[56%] space-y-0.5 text-[15px] max-sm:hidden">
                        {c.children.slice(0, 5).map((s) => (
                          <li key={s.id}><Link href={`/categorie/${s.slug}`} className="underline-offset-4 hover:underline">{localName(locale, s)}</Link></li>
                        ))}
                      </ul>
                    ) : <p className="price mt-1 text-[15px] max-sm:hidden">{plural(locale, c._count.products, t.home.categoryCount)}</p>}
                  </div>
                  <div className={cn("pointer-events-none absolute bottom-0 end-3 h-[56%] w-[70%] sm:end-6 sm:h-[70%]", c.children.length ? "sm:w-[42%]" : "sm:w-[68%]")}>
                    {cover ? <StandingPhoto imageKey={cover.key} className="object-right-bottom transition-transform duration-300 group-hover:-translate-y-1 rtl:object-left-bottom" /> : <CategoryIcon name={c.icon} className="absolute bottom-6 end-0 size-16 opacity-60" />}
                  </div>
                </li>
              );
            })}
          </ul>
        </Section>
      ) : null,

    promos: () =>
      promos.length ? (
        <section key="promos" className="container-page py-4 sm:py-6">
          <ul className={cn("grid gap-3 sm:gap-4", promos.length > 1 && "md:grid-cols-2", promos.length > 2 && "xl:grid-cols-3")}>
            {promos.slice(0, 3).map((b) => {
              const subtitle = (ar && b.subtitleAr) || b.subtitle;
              const cta = (ar && b.ctaLabelAr) || b.ctaLabel;
              return (
                <li key={b.id}>
                  <BannerLink href={b.href} className="group grid h-full grid-cols-[minmax(0,1fr)_42%] overflow-hidden rounded-3xl bg-mint">
                    <span className="flex flex-col justify-center gap-2 p-5 sm:p-6">
                      <span className="text-xl font-semibold leading-tight tracking-[-0.02em]">{(ar && b.titleAr) || b.title}</span>
                      {subtitle ? <span className="text-sm leading-6">{subtitle}</span> : null}
                      {cta ? <span className="mt-1 text-sm font-semibold underline decoration-2 underline-offset-4">{cta}</span> : null}
                    </span>
                    <span className="relative min-h-36 bg-white">{b.imageKey ? <StoreImage imageKey={b.imageKey} alt="" fill sizes="(min-width: 768px) 260px, 42vw" className="object-cover" /> : null}</span>
                  </BannerLink>
                </li>
              );
            })}
          </ul>
        </section>
      ) : null,

    deals: () =>
      topDeal ? (
        <section key="deals" className="bg-butter py-9 sm:py-14" aria-labelledby="home-deals">
          <div className="container-page grid gap-6 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:gap-12">
            <div className="flex flex-col">
              <h2 id="home-deals" className="display text-[1.7rem] sm:text-[2.5rem]">{t.home.dealsTitle}</h2>
              <p className="mt-2">{t.home.dealsText}</p>
              <Link href={`/produit/${topDeal.slug}`} className="group mt-5 flex flex-1 items-end gap-4 sm:gap-8">
                <span className="block h-60 w-1/2 shrink-0 sm:h-96">
                  {topDeal.images[0] ? <StandingPhoto imageKey={topDeal.images[0].key} className="transition-transform duration-300 group-hover:-translate-y-1" /> : null}
                </span>
                <span className="min-w-0 pb-2">
                  <span dir="ltr" className="price display block text-[3.25rem] leading-none sm:text-[6rem]">-{discountPercent(topDeal.price, topDeal.compareAtPrice)}%</span>
                  <span className="mt-3 line-clamp-3 font-medium leading-6 sm:text-lg">{localName(locale, topDeal)}</span>
                  <Price price={topDeal.price} compareAtPrice={topDeal.compareAtPrice} size="lg" className="mt-2 [&_s]:text-foreground/70" />
                </span>
              </Link>
            </div>
            <div>
              <ul className="divide-y divide-foreground/15 border-y border-foreground/15">
                {otherDeals.slice(0, 5).map((p) => (
                  <li key={p.id}>
                    <Link href={`/produit/${p.slug}`} className="group grid grid-cols-[4.5rem_minmax(0,1fr)_auto] items-center gap-4 py-3">
                      <span className="block h-18">{p.images[0] ? <StandingPhoto imageKey={p.images[0].key} className="object-center" /> : null}</span>
                      <span className="min-w-0">
                        <span className="line-clamp-2 text-[15px] font-medium leading-5 group-hover:underline">{localName(locale, p)}</span>
                        <Price price={p.price} compareAtPrice={p.compareAtPrice} size="sm" className="mt-1 [&_s]:text-foreground/70" />
                      </span>
                      <span dir="ltr" className="price text-xl font-bold tracking-[-0.03em]">-{discountPercent(p.price, p.compareAtPrice)}%</span>
                    </Link>
                  </li>
                ))}
              </ul>
              <Link href="/promotions" className="mt-5 inline-block py-1 font-medium underline decoration-2 underline-offset-4">{t.home.dealsLink}</Link>
            </div>
          </div>
        </section>
      ) : null,

    bestSellers: () =>
      collections.bestSellers.length ? (
        <Section key="bestSellers" id="home-best" title={t.home.bestTitle} href="/recherche?tri=meilleures-ventes" linkLabel={t.common.seeAll}><ProductRail products={collections.bestSellers} /></Section>
      ) : null,

    newArrivals: () =>
      collections.newest.length ? (
        <Section key="newArrivals" id="home-new" title={t.home.newTitle} href="/recherche?tri=nouveautes" linkLabel={t.common.seeAll}><ProductRail products={collections.newest} /></Section>
      ) : null,

    featured: () =>
      collections.featured.length ? (
        <Section key="featured" id="home-featured" title={t.home.featuredTitle}>
          <ul className="grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-5 lg:grid-cols-4">
            {collections.featured.slice(0, 4).map((p) => <li key={p.id}><ProductCard product={p} /></li>)}
          </ul>
        </Section>
      ) : null,

    collections: () =>
      liveCollections.length ? (
        <div key="collections">
          {liveCollections.map((c) => (
            <Section key={c.id} id={`col-${c.id}`} title={(ar && c.titleAr) || c.title || t.home.collectionsFallback} text={ar ? c.descriptionAr : c.description}><ProductRail products={c.products} /></Section>
          ))}
        </div>
      ) : null,

    brands: () =>
      topBrands.length ? (
        <Section key="brands" id="home-brands" title={t.home.brandsTitle}>
          {/* One running line of names with their stock, instead of a wall of identical boxes. */}
          <ul className="flex flex-wrap items-center gap-x-7 gap-y-2 sm:gap-x-10 sm:gap-y-3">
            {topBrands.map((b) => {
              const logo = logos.get(b.slug);
              return (
                <li key={b.id}>
                  <Link href={`/marque/${b.slug}`} title={plural(locale, b.count, t.home.categoryCount)} className="group flex min-h-11 items-start gap-1 text-2xl font-semibold tracking-[-0.035em] hover:text-brand-strong sm:text-4xl">
                    {logo ? <span className="relative block h-10 w-28"><StoreImage imageKey={logo} alt={b.name} fill sizes="120px" className="object-contain" /></span> : b.name}
                    <span className="price pt-0.5 text-xs font-medium tracking-normal text-muted-foreground sm:text-sm">{b.count}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
          {ranking.length > topBrands.length ? (
            <details className="mt-4">
              <summary className="inline-flex min-h-11 cursor-pointer list-none items-center font-medium underline decoration-2 underline-offset-4 [&::-webkit-details-marker]:hidden">{fmt(t.home.brandsMore, { count: ranking.length })}</summary>
              <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
                {ranking.slice(topBrands.length).map((b) => <li key={b.id}><Link href={`/marque/${b.slug}`} className="inline-block py-1 text-muted-foreground hover:text-foreground hover:underline">{b.name}</Link></li>)}
              </ul>
            </details>
          ) : null}
        </Section>
      ) : null,

    service: () => (
      <section key="service" className="mt-4 bg-pale py-9 sm:py-14" aria-labelledby="home-service">
        <div className="container-page">
          <h2 id="home-service" className="display text-[1.7rem] sm:text-[2.5rem]">{t.home.serviceTitle}</h2>
          {/* A real sequence, hence the numbers. */}
          <ol className="mt-6 grid gap-6 md:grid-cols-3 md:gap-10">
            {[[t.home.steps.orderTitle, t.home.steps.orderText], [t.home.steps.callTitle, t.home.steps.callText], [t.home.steps.payTitle, t.home.steps.payText]].map(([title, text], i) => (
              <li key={title} className="flex gap-4">
                <span className="price flex size-11 shrink-0 items-center justify-center rounded-xl bg-mint text-xl font-bold" aria-hidden>{i + 1}</span>
                <div><h3 className="text-lg font-semibold">{title}</h3><p className="mt-1 leading-7 text-muted-foreground">{text}</p></div>
              </li>
            ))}
          </ol>
          <div className="mt-7 flex flex-wrap gap-x-6 gap-y-3 font-medium">
            {wa ? <a href={wa} target="_blank" rel="noopener noreferrer" className="inline-flex h-12 items-center gap-2 rounded-xl bg-success-strong px-5 font-semibold text-white"><WhatsAppIcon className="size-5" /> {t.home.whatsappCta}</a> : null}
            {tel ? <a href={tel} className="inline-flex h-12 items-center underline decoration-2 underline-offset-4">{t.home.serviceCall} <span dir="ltr" className="ms-1.5">{settings.phone}</span></a> : null}
            <Link href="/suivi-commande" className="inline-flex h-12 items-center underline decoration-2 underline-offset-4">{t.home.serviceTrack}</Link>
          </div>
        </div>
      </section>
    ),

    seo: () => (
      <section key="seo" className="container-page py-9 sm:py-14">
        <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] lg:gap-12">
          <h2 className="text-xl font-semibold tracking-[-0.02em] sm:text-2xl">{(ar ? seo.homeSeoHeadingAr : seo.homeSeoHeading) || t.home.seoTitle}</h2>
          <div className="prose-store max-w-[70ch]">
            {seoParagraphs.map((para, i) => <p key={i} className="whitespace-pre-line">{para}</p>)}
          </div>
        </div>
      </section>
    ),
  };

  const sections = resolveSections(storefront.sections);
  // The hero carries the page's only <h1>: without it, keep the heading for search engines and screen readers.
  const heroShown = hasHero && sections.some((s) => s.key === "hero" && s.visible);
  return (
    <>
      {heroShown ? null : <h1 className="sr-only">{h1}</h1>}
      {sections.filter((s) => s.visible).map((s) => render[s.key]())}
    </>
  );
}
