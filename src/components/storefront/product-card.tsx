import Image from "next/image";
import Link from "next/link";
import type { Brand, Category, Product } from "@prisma/client";
import { Badge } from "@/components/ui";
import { classificationShort, isRestrictedSchedule } from "@/lib/classifications";
import { formatInrPaise } from "@/lib/utils";

type Item = Product & { category: Category; brand: Brand };

export function ProductCard({
  product,
  cinematic = false,
  revealDirection = "right",
}: {
  product: Item;
  cinematic?: boolean;
  revealDirection?: "left" | "right";
}) {
  const restricted =
    isRestrictedSchedule(product.classification) || product.requiresPrescription;
  const price = formatInrPaise(product.priceInPaise);

  return (
    <article
      className={`group relative flex h-full flex-col rounded-2xl border border-ink/8 bg-white shadow-[0_18px_40px_-32px_rgba(3,61,53,0.45)] ${cinematic ? "featured-product-card" : "overflow-hidden transition-transform duration-300 hover:-translate-y-0.5"}`}
    >
      <Link href={`/products/${product.slug}`} className="relative block aspect-[4/3] overflow-hidden rounded-t-2xl bg-ivory">
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 768px) 80vw, 25vw"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
        <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
          <Badge tone={restricted ? "rx" : "emerald"}>
            {classificationShort(product.classification)}
          </Badge>
          {product.isDemonstration ? <Badge tone="gold">Demo data</Badge> : null}
        </div>
      </Link>
      <div className="flex flex-1 flex-col p-3.5">
        <p className="text-[11px] uppercase tracking-[0.16em] text-mute">
          {product.category.name}
        </p>
        <h3 className="mt-1 text-[13px] font-medium leading-snug text-ink sm:text-sm">
          <Link href={`/products/${product.slug}`}>{product.name}</Link>
        </h3>
        <p className="mt-1 text-xs text-mute">
          {product.manufacturer} · {product.packSize}
        </p>
        <div className="mt-auto pt-4">
          {restricted || !price ? (
            <p className="text-sm text-emerald">Price on pharmacist review</p>
          ) : (
            <p className="text-sm">
              <span className="font-medium text-ink">{price}</span>
              <span className="ml-2 text-[11px] text-mute">Demonstration price</span>
            </p>
          )}
          <Link
            href={`/products/${product.slug}`}
            className="mt-3 inline-flex text-sm text-teal underline-offset-4 hover:underline"
          >
            View details
          </Link>
        </div>
      </div>
      {cinematic ? (
        <div
          className={`featured-product-reveal featured-product-reveal-${revealDirection} absolute inset-y-0 z-40 hidden w-72 lg:flex`}
        >
          <div className="grid h-full w-full grid-cols-[5.5rem_minmax(0,1fr)] overflow-hidden rounded-2xl border border-white/15 bg-forest text-white shadow-[0_28px_60px_-24px_rgba(3,31,28,0.65)]">
            <div className="relative min-h-full bg-emerald">
              <Image
                src={product.image}
                alt=""
                fill
                sizes="88px"
                className="object-cover opacity-85"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-forest/70 via-transparent to-forest/10" />
            </div>
            <div className="flex min-w-0 flex-col p-4">
              <p className="text-[9px] uppercase tracking-[0.2em] text-[#E4C98A]">
                Product profile
              </p>
              <p className="mt-2 text-[10px] uppercase tracking-[0.12em] text-white/55">
                {product.category.name}
              </p>
              <h3 className="mt-1 font-serif text-lg leading-tight text-white">
                {product.name}
              </h3>
              <p className="mt-2 line-clamp-3 text-[11px] leading-5 text-white/75">
                {product.description}
              </p>
              <p className="mt-2 text-[10px] leading-4 text-white/55">
                {product.brand.name} · {product.packSize}
              </p>
              <div className="mt-auto border-t border-white/15 pt-3">
                {restricted || !price ? (
                  <p className="text-[12px] text-white">Price on pharmacist review</p>
                ) : (
                  <>
                    <p className="font-serif text-xl text-white">{price}</p>
                    <p className="text-[9px] text-white/55">Demonstration price</p>
                  </>
                )}
                <Link
                  href={`/products/${product.slug}`}
                  className="mt-3 inline-flex text-[11px] font-medium text-[#E4C98A] hover:underline"
                >
                  View product <span className="ml-1" aria-hidden="true">→</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </article>
  );
}
