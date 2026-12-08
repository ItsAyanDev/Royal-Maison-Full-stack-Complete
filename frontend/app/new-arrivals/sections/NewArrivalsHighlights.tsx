"use client";

import Image from "next/image";
import Link from "next/link";
import { useStorefront } from "@/app/context/StorefrontContext";

const outOfStockBadgeClass =
  "absolute top-3 right-3 z-10 bg-[#8C2D19] text-[#FAF8F5] border border-[#FAF8F5]/20 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.18em]";

export default function NewArrivalsHighlights() {
  const { allFragrances, resolveImageUrl } = useStorefront();
  const nextBatch = allFragrances.slice(6, 12);
  const items = nextBatch.length > 0 ? nextBatch : allFragrances.slice(0, 6);

  return (
    <section className="bg-cream text-charcoal py-20 border-t border-gold/25">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-wrap items-end justify-between gap-4 pb-8 border-b border-charcoal/15">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#8C7046]">
              Scent Architecture
            </p>
            <h2 className="mt-1 font-serif font-bold text-3xl sm:text-5xl">
              Signature Notes Inside The Drop
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-charcoal/75 max-w-md">
            Botanical and resin fragrances from the Royal Maison catalog.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {items.map((item) => (
            <Link
              key={item._id}
              href={`/fragrances/${item.slug || item._id}`}
              className="bg-[#F5F2EA] border border-gold/30 overflow-hidden block hover:border-gold transition"
            >
              <div className="relative aspect-[4/3] w-full bg-[#EAE4D7]">
                <Image
                  src={resolveImageUrl(item.imageURL)}
                  alt={item.name}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className={`object-cover ${
                    item.inStock === false ? "opacity-75" : ""
                  }`}
                />
                {item.inStock === false && (
                  <span className={outOfStockBadgeClass}>Out of Stock</span>
                )}
              </div>

              <div className="p-5">
                <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#8C7046]">
                  {item.category} · {item.volumeML}ml
                </span>
                <h3 className="mt-1 font-serif font-bold text-2xl text-charcoal">
                  {item.name}
                </h3>
                <p className="mt-2 text-xs text-charcoal/75 leading-relaxed line-clamp-2">
                  {item.description}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}