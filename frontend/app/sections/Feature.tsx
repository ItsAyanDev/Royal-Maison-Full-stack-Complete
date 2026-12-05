"use client";

import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useStorefront } from "../context/StorefrontContext";

export default function Feature() {
  const { signatureExtraits, resolveImageUrl } = useStorefront();

  return (
    <section className="bg-[#FAF8F5] text-[#141414] py-16 sm:py-20 md:py-24 overflow-x-clip">
      <div className="max-w-7xl mx-auto px-5 sm:px-10 lg:px-12">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: "some" }} transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }} className="flex items-center gap-3 text-[10px] uppercase tracking-[0.28em] text-[#8C7046] font-medium">
          <span className="w-6 h-[1px] bg-[#B89768]" />
          <span>The Signature Extraits</span>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: "some" }} transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }} className="mt-3 flex flex-col sm:flex-row sm:items-end justify-between gap-4 sm:gap-6 border-b border-[#141414]/10 pb-6">
          <div>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#141414] tracking-tight">The Olfactory Reserve</h2>
            <p className="text-xs sm:text-sm text-[#5C5852] mt-2 sm:mt-2.5 max-w-xl leading-relaxed">Small-batch extraits de parfum, aged in French oak and distilled from rare natural resins.</p>
          </div>

          <Link href="/new-arrivals" className="group inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] font-medium text-[#141414] pb-1.5 border-b border-[#B89768] hover:text-[#8C7046] transition self-start sm:self-auto shrink-0">
            <span>View All</span>
            <ArrowRight className="w-3.5 h-3.5 text-[#8C7046] group-hover:translate-x-1 transition-transform duration-300" />
          </Link>
        </motion.div>

        <div className="mt-8 sm:mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-5 md:gap-6">
          {signatureExtraits.map((item, index) => (
            <motion.div key={item._id} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: "some" }} transition={{ duration: 0.7, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }} className="group min-w-0">
              <Link href={`/new-arrivals?highlight=${item.slug || item._id}`} className="block">
                <div className="relative w-full aspect-[3/4] sm:aspect-[4/5] overflow-hidden bg-[#EFECE6] border border-black/10 group-hover:border-[#B89768] transition-colors duration-500">
                  <Image src={resolveImageUrl(item.imageURL)} alt={item.name} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw" className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out" />
                </div>

                <div className="mt-3.5">
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-serif text-base md:text-lg text-[#141414] group-hover:text-[#8C7046] transition-colors truncate">{item.name}</h3>
                    <span className="text-xs font-medium text-[#141414] shrink-0 whitespace-nowrap">PKR {item.price}</span>
                  </div>
                  <p className="text-xs text-[#6B665F] leading-relaxed mt-1 line-clamp-2">{item.description}</p>
                  <span className="text-[11px] text-[#8C7046] block mt-1.5">{item.volumeML}ml</span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}