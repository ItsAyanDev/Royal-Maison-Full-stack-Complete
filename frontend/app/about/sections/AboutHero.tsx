"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";

export default function AboutHero() {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.playbackRate = 0.55; // 0.5 = half speed, 0.7 = subtle slow
    }
  }, []);

  return (
    <section className="relative min-h-[92vh] w-full bg-[#0D0C0B] text-white overflow-hidden flex items-center pt-28 pb-16 border-b border-[#B89768]/25">
      {/* Slow-Motion Background Video */}
      <video
        ref={videoRef}
        src="/videos/about-hero.mp4"
        autoPlay
        loop
        muted
        playsInline
        onLoadedMetadata={() => {
          if (videoRef.current) {
            videoRef.current.playbackRate = 0.55;
          }
        }}
        className="absolute inset-0 w-full h-full object-cover object-center"
      />

      {/* Side & Bottom Vignette Scrim */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#0D0C0B]/85 via-transparent to-[#0D0C0B]/85" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0D0C0B]/70 via-transparent to-[#0D0C0B]/50" />

      {/* 3-Column Grid */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Side */}
          <div className="lg:col-span-4 text-left">
            <div className="flex items-center gap-3 mb-4">
              <span className="w-7 h-[1px] bg-[#B89768]" />
              <p className="text-xs uppercase tracking-[0.28em] text-[#D4B483]">
                Our House &amp; Lineage
              </p>
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl xl:text-6xl text-[#FAF8F5] leading-[1.1]">
              Distilled in Silence,{" "}
              <span className="text-[#D4B483] italic font-normal">
                Aged in Oak.
              </span>
            </h1>

            <div className="mt-7">
              <Link
                href="#craft-standards"
                className="inline-flex items-center gap-2 border border-[#B89768]/70 bg-[#0D0C0B]/50 px-6 py-3 text-xs uppercase tracking-[0.22em] text-[#FAF8F5] hover:bg-[#B89768] hover:text-[#0D0C0B] transition-colors"
              >
                <span>Explore Our Craft</span>
                <span aria-hidden="true">-&gt;</span>
              </Link>
            </div>
          </div>

          {/* Center Spacer */}
          <div className="hidden lg:block lg:col-span-4 h-[420px]" />

          {/* Right Side */}
          <div className="lg:col-span-4 lg:text-right">
            <p className="text-sm sm:text-base text-[#E5DFD5] leading-relaxed">
              Every Royal Maison extrait begins with raw Cambodian agarwood,
              crimson saffron, and velvety florals—rested in dark oak casks
              until time turns raw resin into quiet authority.
            </p>

            <div className="mt-7 pt-5 border-t border-[#B89768]/35 grid grid-cols-3 gap-4 text-left lg:text-right">
              <div>
                <p className="font-serif text-xl text-[#D4B483]">30%</p>
                <p className="text-[10px] uppercase tracking-[0.18em] text-white/70">
                  Pure Extrait
                </p>
              </div>
              <div>
                <p className="font-serif text-xl text-[#D4B483]">12 Wks</p>
                <p className="text-[10px] uppercase tracking-[0.18em] text-white/70">
                  Oak Aged
                </p>
              </div>
              <div>
                <p className="font-serif text-xl text-[#D4B483]">150</p>
                <p className="text-[10px] uppercase tracking-[0.18em] text-white/70">
                  Batch Run
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}