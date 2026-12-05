"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";

export default function CraftHero() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (videoRef.current) videoRef.current.playbackRate = 0.75;
  }, []);

  return (
    <section className="relative min-h-screen w-full bg-[#0A0A0A] text-white pt-28 pb-16 border-b border-[#B89768]/35 flex items-center overflow-hidden">
      <video
        ref={videoRef}
        src="/videos/craft-hero.mp4"
        poster="/images/products/atelier-new-arrivals.webp"
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover opacity-75"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/90 via-[#0A0A0A]/45 to-[#0A0A0A]/75" />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-6 border-b border-white/20">
          <p className="text-xs font-bold uppercase tracking-[0.28em] text-[#D4B483]">— Inside The Atelier</p>
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-white/85">Distillation · Oak Aging · Hand Pour</p>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <h1 className="lg:col-span-7 font-serif font-bold text-5xl sm:text-6xl lg:text-7xl leading-[1.05]">
            How Every Drop
            <span className="block text-[#D4B483] mt-1">Is Born In Fire &amp; Oak.</span>
          </h1>

          <div className="lg:col-span-5">
            <p className="text-sm sm:text-base font-medium text-white/90 leading-relaxed">
              Watch raw agarwood, golden resins, and saffron slowly transform through copper distillation and French oak aging into pure extrait.
            </p>
            <div className="mt-7 flex flex-wrap gap-4">
              <a href="#craft-steps" className="bg-[#D4B483] text-[#0A0A0A] font-bold px-7 py-3.5 text-xs uppercase tracking-[0.22em] hover:bg-white transition-colors">
                See The Process -&gt;
              </a>
              <Link href="/new-arrivals" className="border border-white/50 bg-[#0A0A0A]/60 font-bold px-6 py-3.5 text-xs uppercase tracking-[0.22em] text-white hover:border-[#D4B483] hover:text-[#D4B483] transition-colors">
                Explore Extraits
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}