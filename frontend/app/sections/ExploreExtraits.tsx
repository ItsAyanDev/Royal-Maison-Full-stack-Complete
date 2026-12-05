"use client";

import { ArrowRight, ArrowUpRight, Clock, Droplets, Flame, Gem, Sparkles } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { useStorefront } from "../context/StorefrontContext";

const leftBadges = [
  { icon: Droplets, label: "PURE EXTRAIT" },
  { icon: Sparkles, label: "AGED RESINS" },
  { icon: Flame, label: "SMALL BATCH" },
];

const bottomFeatures = [
  { icon: Gem, title: "RARE INGREDIENTS", subtitle: "Ethically harvested oud & resins" },
  { icon: Flame, title: "ARTISANAL BLENDING", subtitle: "Matured slowly in French oak" },
  { icon: Sparkles, title: "TIMELESS SILLAGE", subtitle: "Refined for every occasion" },
  { icon: Clock, title: "LASTING PRESENCE", subtitle: "24+ hours extrait concentration" },
];

function ExploreExtraits() {
  const { allFragrances, exploreCenter, resolveImageUrl } = useStorefront();

  const sideFragrances = allFragrances.filter((item) => item._id !== exploreCenter?._id).slice(0, 2);
  const firstSmall = sideFragrances[0];
  const secondSmall = sideFragrances[1];

  return (
    <section className="bg-[#FAF8F5] text-[#141414] py-16 sm:py-20 md:py-24 overflow-x-clip">
      <div className="max-w-7xl mx-auto px-5 sm:px-10 lg:px-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 py-4 mb-6">
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-3">
              <span className="w-8 h-0.5 bg-gold"></span>
              <p className="text-gold text-xs sm:text-sm tracking-[0.3em]">Artisanal Distillation</p>
            </div>
            <h2 className="text-3xl sm:text-4xl font-sans">Haute Parfumerie</h2>
          </div>

          <Link href="/our-craft" className="group inline-flex transition self-start sm:self-auto">
            <div className="flex items-center border-b w-fit pb-1">
              <span className="tracking-[0.3em] text-[11px] uppercase">Explore Extraits</span>
              <ArrowUpRight size={15} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </div>
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-3 items-stretch">
          <div className="bg-[#F3EFE8] border-gold/30 hover:border-gold transition border p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-5">
            <div className="flex flex-col gap-5">
              <div className="flex items-center gap-3">
                <span className="w-8 h-0.5 bg-gold"></span>
                <p className="text-gold text-xs sm:text-sm tracking-[0.3em]">Artisanal Distillation</p>
              </div>

              <motion.div initial={{ opacity: 0, x: 24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: "some" }} transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}>
                <h2 className="text-4xl sm:text-5xl">Essence</h2>
                <h2 className="text-4xl sm:text-5xl text-gold italic">defined.</h2>
              </motion.div>

              <p className="text-xs sm:text-[11px] text-charcoal leading-relaxed">Artisanal distillation, rare botanicals and deep proportions made for evenings, celebrations and every unforgettable entrance.</p>

              <div className="border-t border-b border-gold/40 grid grid-cols-3 divide-x divide-gold/30 py-3">
                {leftBadges.map((item) => (
                  <div key={item.label} className="px-2.5 sm:px-3 first:pl-0 flex flex-col gap-1.5">
                    <item.icon className="text-gold" size={15} />
                    <h3 className="text-[11px] sm:text-sm leading-tight">{item.label}</h3>
                  </div>
                ))}
              </div>
            </div>

            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: "some" }} transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }} className="mt-2 w-fit">
              <Link href="/new-arrivals" className="uppercase flex items-center text-[11px] tracking-[0.3em] bg-charcoal text-[#F3EFE8] py-3 px-5 gap-2">
                <span>explore collection</span>
                <ArrowRight className="w-5 h-5 text-gold" />
              </Link>
            </motion.div>
          </div>

          <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: "some" }} transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }} className="group relative w-full min-h-[380px] sm:min-h-[450px] lg:min-h-full overflow-hidden border border-gold/20">
            <Link href={exploreCenter ? `/new-arrivals?highlight=${exploreCenter.slug || exploreCenter._id}` : "/new-arrivals"} className="block w-full h-full">
              <Image src={resolveImageUrl(exploreCenter?.imageURL || "/images/products/royal-oud.webp")} alt={exploreCenter?.name || "Signature Royal Oud"} fill sizes="(max-width: 1024px) 100vw, 33vw" className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/10" />
              <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between text-[9.5px] uppercase tracking-[0.24em]">
                <span className="text-[#D4B483] font-medium">{exploreCenter?.category || "Scent 01"}</span>
                <span className="text-white/90 font-medium">{exploreCenter?.name || "Signature Oud"}</span>
              </div>
            </Link>
          </motion.div>

          <div className="w-full h-full flex flex-col gap-2.5">
            <div className="bg-charcoal flex-1 px-6 sm:px-7 py-8 flex flex-col justify-between gap-5">
              <p className="uppercase text-[11px] text-gold tracking-[0.3em] font-medium">The Reserve Edit</p>
              <h2 className="text-white text-2xl sm:text-3xl leading-snug">Rich by design. <br /> Unforgettable in presence.</h2>
              <p className="text-white/50 text-xs sm:text-[11px] leading-relaxed">Aged agarwood and warm amber notes crafted for the moments that matter.</p>

              <Link href="/new-arrivals" className="uppercase hover:text-white tracking-[0.3em] text-xs sm:text-[13px] text-gold flex items-center gap-4">
                <span>View The Edit</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-2 gap-2.5 h-[185px] sm:h-[215px]">
              <Link href={firstSmall ? `/new-arrivals?highlight=${firstSmall.slug || firstSmall._id}` : "/collections/private-reserve"} className="group relative w-full h-full overflow-hidden">
                <Image src={resolveImageUrl(firstSmall?.imageURL || "/images/products/privet-reserve.webp")} alt={firstSmall?.name || "Private Reserve"} fill className="object-cover group-hover:scale-105 transition-transform duration-700" sizes="(max-width: 1024px) 50vw, 17vw" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                <div className="absolute bottom-2.5 left-3 right-3">
                  <p className="uppercase tracking-[2px] text-[8px] font-bold text-gold">refined notes</p>
                  <h3 className="text-xs sm:text-[15px] text-white leading-tight mt-0.5 truncate">{firstSmall?.name || "Every drop speaks."}</h3>
                </div>
              </Link>

              <Link href={secondSmall ? `/new-arrivals?highlight=${secondSmall.slug || secondSmall._id}` : "/collections/oriental-amber"} className="group relative w-full h-full overflow-hidden">
                <Image src={resolveImageUrl(secondSmall?.imageURL || "/images/products/amber-souverain.webp")} alt={secondSmall?.name || "Oriental Amber"} fill className="object-cover group-hover:scale-105 transition-transform duration-700" sizes="(max-width: 1024px) 50vw, 17vw" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                <div className="absolute bottom-2.5 left-3 right-3">
                  <p className="uppercase tracking-[2px] text-[8px] font-bold text-gold">Every Occasion</p>
                  <h3 className="text-xs sm:text-[15px] text-white leading-tight mt-0.5 truncate">{secondSmall?.name || "Composed to linger."}</h3>
                </div>
              </Link>
            </div>
          </div>
        </div>

        <div className="bg-charcoal grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 lg:divide-x divide-white/10 w-full mt-2.5">
          {bottomFeatures.map((item, index) => (
            <div key={index} className="flex items-start py-5 px-5 gap-3">
              <item.icon className="w-5 h-5 text-gold shrink-0 mt-0.5" />
              <div>
                <h3 className="text-white font-medium text-[10px] tracking-[0.2em]">{item.title}</h3>
                <p className="text-white/50 text-[10.5px] mt-0.5">{item.subtitle}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ExploreExtraits;