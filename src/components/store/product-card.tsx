"use client";

import { StoreImage } from "@/components/shared/store-image";
import { Price } from "@/components/store/price";
import { AddToCartButton } from "@/components/store/add-to-cart-button";
import { WishlistButton } from "@/components/store/wishlist-button";
import { Link, useI18n } from "@/i18n/client";
import { localName } from "@/i18n/config";
import { fmt } from "@/i18n/fmt";
import { discountPercent } from "@/lib/money";
import { cn } from "@/lib/utils";
import type { ProductCard as ProductCardData } from "@convex/lib/products";

/** Products at or under this stock show "Only N left" (real stock, never invented urgency). */
const LOW_STOCK = 3;

/**
 * Photo on a pale mint tile, then price first: it is what shoppers compare. Stock is only mentioned
 * when it changes the decision (low or sold out); the add button sits on the tile, near the thumb.
 */
export function ProductCard({ product, priority }: { product: ProductCardData; priority?: boolean }) {
  const { t, locale } = useI18n();
  const name = localName(locale, product);
  const first = product.images[0];
  const off = discountPercent(product.price, product.compareAtPrice);
  const soldOut = product.stock <= 0;

  return (
    <article className="group relative flex h-full flex-col">
      <div className="relative aspect-square overflow-hidden rounded-2xl bg-pale transition-colors group-hover:bg-secondary">
        <StoreImage
          cutout
          imageKey={first?.key}
          alt={(locale === "ar" && first?.altAr) || first?.alt || name}
          fill
          sizes="(min-width: 1280px) 260px, (min-width: 768px) 30vw, 46vw"
          className={cn("object-contain p-5 sm:p-7", soldOut && "opacity-45")}
          priority={priority}
        />
        {off ? <span dir="ltr" className="price absolute start-2.5 top-2.5 rounded-lg bg-butter px-2 py-1 text-sm font-bold leading-none">-{off}%</span> : null}
        {soldOut ? <span className="absolute inset-x-2.5 bottom-2.5 rounded-lg bg-white px-2 py-1.5 text-center text-[13px] font-medium">{t.common.outOfStock}</span> : null}
        <WishlistButton productId={product.id} name={name} className="absolute end-1.5 top-1.5 z-10" />
        {soldOut ? null : (
          <AddToCartButton
            variant="icon"
            className="absolute bottom-2.5 end-2.5 z-10"
            product={{ productId: product.id, slug: product.slug, name, price: product.price, imageKey: first?.key ?? null, maxQuantity: product.stock }}
          />
        )}
      </div>
      <div className="pt-3">
        <Price price={product.price} compareAtPrice={product.compareAtPrice} size="sm" />
        <h3 className="mt-1 line-clamp-2 text-[14px] leading-5 sm:text-[15px]">
          <Link href={`/produit/${product.slug}`} prefetch={false} className="after:absolute after:inset-0 after:rounded-2xl group-hover:underline focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-ring">
            {name}
          </Link>
        </h3>
        {!soldOut && product.stock <= LOW_STOCK ? <p className="mt-1 text-[13px] font-medium text-brand-strong">{fmt(t.product.lowStock, { count: product.stock })}</p> : null}
      </div>
    </article>
  );
}

/** 2 columns on phones, up to 5 on wide screens (the filters sit above, so the full width is free). */
export function ProductGrid({ products, priorityCount = 0 }: { products: ProductCardData[]; priorityCount?: number }) {
  return (
    <ul className="grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-5 sm:gap-y-10 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
      {products.map((p, i) => (
        <li key={p.id}><ProductCard product={p} priority={i < priorityCount} /></li>
      ))}
    </ul>
  );
}

/** Horizontal scroller on phones and tablets; one full row on desktop. */
export function ProductRail({ products }: { products: ProductCardData[] }) {
  return (
    <ul className="-mx-4 flex snap-x scroll-px-4 gap-3 overflow-x-auto px-4 pb-2 scrollbar-none sm:-mx-6 sm:scroll-px-6 sm:gap-5 sm:px-6 lg:mx-0 lg:grid lg:grid-cols-4 lg:overflow-visible lg:px-0 xl:grid-cols-5">
      {products.slice(0, 8).map((p, i) => (
        <li key={p.id} className={cn("w-[44%] shrink-0 snap-start sm:w-[30%] lg:w-auto", i >= 4 && "lg:hidden", i === 4 && "xl:block")}>
          <ProductCard product={p} />
        </li>
      ))}
    </ul>
  );
}
