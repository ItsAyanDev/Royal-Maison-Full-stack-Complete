"use client";

import React from "react";
import { Droplets, Flame, Gem } from "lucide-react";
import { motion } from "framer-motion";

const features = [
    {
        icon: Droplets,
        title: "Pure Extrait",
        desc: "30% oil concentration, matured in toasted French oak.",
    },
    {
        icon: Flame,
        title: "Hand-Numbered Distillation",
        desc: "Micro-batches filled, sealed, and signed in our atelier.",
    },
    {
        icon: Gem,
        title: "Rare Earth Resins",
        desc: "Ethically harvested Cambodian agarwood and wild botanicals.",
    },
];

export default function FooterFeatures() {
    return (
        <section className="bg-[#FAF8F5] text-[#141414] py-16 sm:py-20 border-t border-[#B89768]/20">
            <div className="max-w-7xl mx-auto px-5 sm:px-10 lg:px-12">
                <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#B89768]/20 gap-8 md:gap-0">
                    {features.map((item, index) => (
                        <motion.div
                            key={item.title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: "some" }}
                            transition={{ duration: 0.6, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
                            className="flex flex-col items-center text-center px-4 md:px-8 py-4 md:py-2 first:pl-0 last:pr-0"
                        >
                            <div className="mb-4 text-[#B89768] p-2 bg-[#F3EFE8]/50 rounded-full">
                                <item.icon className="w-6 h-6 stroke-[1.25]" />
                            </div>
                            <h3 className="font-serif text-lg sm:text-xl text-[#141414] tracking-tight">
                                {item.title}    
                            </h3>
                            <p className="text-xs sm:text-[13px] text-[#5C5852] mt-1.5 leading-relaxed max-w-xs">
                                {item.desc}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}