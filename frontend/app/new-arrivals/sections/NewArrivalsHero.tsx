"use client"


import Image from "next/image";
import Link from "next/link";
import { useQuery } from "@tanstack/react-query";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4800"

const fetchFragrancesCount = async (): Promise<number> => {
  const response = await fetch(`${API_URL}/api/fragrances`)
  if (!response.ok) {
    throw new Error("Failed to fetch to load fragrances")
  }
  const data = await response.json()
  const list = Array.isArray(data) ? data : data.fragrances || []
  return Array.isArray(list) ? list.length : 0
}

export default function NewArrivalsHero() {

  const { data: count = 0 } = useQuery({
    queryKey: ['fragrances'],
    queryFn: fetchFragrancesCount,
    select: (val: unknown) => {
      if (typeof val === 'number') return val;
      if (Array.isArray(val)) return val.length;
      return 0;
    }
  })

  // const count = newArrivals.length;
  const heroImg = "/images/products/sultan-oud-royale.webp";

  return (
    <section className="relative min-h-screen w-full bg-[#0A0A0A] text-white pt-28 pb-16 border-b border-[#B89768]/35 flex justify-center items-center overflow-hidden">
      <Image src={heroImg} alt="Royal Maison new arrivals" fill priority sizes="100vw" className="object-cover object-center opacity-85" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/85 via-[#0A0A0A]/35 to-[#0A0A0A]/70" />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-6 border-b border-white/20">
          <p className="text-xs font-bold uppercase tracking-[0.28em] text-[#D4B483]">— Fresh From The Atelier</p>
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-white/85">{count} Bold Releases · New Drop</p>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <h1 className="lg:col-span-7 font-serif font-bold text-5xl sm:text-6xl lg:text-7xl leading-[1.05]">
            New Arrivals. <span className="block text-[#D4B483] mt-1">Built to Command.</span>
          </h1>

          <div className="lg:col-span-5">
            <p className="text-sm sm:text-base font-medium text-white/90 leading-relaxed"> High-concentration extraits de parfum, private reserves, and pure oils crafted for heavy projection and lasting presence. </p>
            <div className="mt-7 flex flex-wrap gap-4">
              <a href="#new-arrivals-grid" className="bg-[#D4B483] text-[#0A0A0A] font-bold px-7 py-3.5 text-xs uppercase tracking-[0.22em] hover:bg-white transition-colors">
                Shop New Drop -&gt; </a>
              <Link href="/about" className="border border-white/50 bg-[#0A0A0A]/60 font-bold px-6 py-3.5 text-xs uppercase tracking-[0.22em] text-white hover:border-[#D4B483] hover:text-[#D4B483] transition-colors">
                Our Craft </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}