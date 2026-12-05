"use client";

import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { craftVideos } from "../data-objects/hero";
import { redirect } from "next/navigation";

export default function CraftVideos() {

  const handleVideoFn = () => {
    redirect("/our-craft")
  }

  return (
    <section className="bg-[#111111] text-[#FAF8F5] py-24 md:py-28 overflow-x-clip">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12">
        {/* Top Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-14"
        >
          <div>
            <div className="flex items-center gap-3 text-[10px] uppercase tracking-[0.28em] text-[#B89768] font-medium">
              <span className="w-6 h-[1px] bg-[#B89768]" />
              <span>Behind The Scent</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-[42px] text-white tracking-tight mt-2">
              Raw Craft &amp; Film
            </h2>
            <p className="text-xs sm:text-[13px] text-white/60 mt-2.5 max-w-md">
              From rare resins and hand-harvested botanicals to the finished
              extrait in motion.
            </p>
          </div>

          <Link
            href="/our-craft"
            className="group inline-flex items-center gap-1.5 text-[10.5px] uppercase tracking-[0.22em] font-medium text-[#D4B483] pb-1.5 border-b border-[#D4B483]/60 hover:text-white hover:border-white transition self-start sm:self-auto"
          >
            <span>Explore Our Craft</span>
            <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </Link>
        </motion.div>

        {/* Large 2x2 Editorial Video Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {craftVideos.map((item, idx) => (
            <motion.div
            onClick={handleVideoFn}
              key={item.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{
                duration: 0.65,
                delay: idx * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group relative"
            >
              {/* Offset Gold Frame Accent Behind Box */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-2.5 -right-2.5 w-full h-full border border-[#B89768]/35 group-hover:translate-x-1 group-hover:translate-y-1 group-hover:border-[#D4B483]/70 transition-all duration-500"
              />

              {/* Main Card Container */}
              <div className="relative bg-[#171513] border border-white/10 group-hover:border-[#B89768]/50 transition-colors p-3 sm:p-4">
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#0D0C0B]">
                  <video
                    src={item.videoSrc}
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/15 pointer-events-none" />

                  <span className="absolute top-3.5 left-3.5 text-[9.5px] uppercase tracking-[0.22em] text-[#D4B483] bg-black/65 backdrop-blur-xs px-3 py-1 border border-[#B89768]/25">
                    {item.tag}
                  </span>
                </div>

                {/* Caption Below Video Inside Frame */}
                <div className="pt-4 pb-1 px-1 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                  <div>
                    <h3 className="font-serif text-xl text-white group-hover:text-[#D4B483] transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-xs text-white/60 leading-relaxed mt-1 max-w-md">
                      {item.subtitle}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}