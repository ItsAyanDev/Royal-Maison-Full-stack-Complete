"use client";

import Link from "next/link";
import Image from "next/image";
import { useQuery } from "@tanstack/react-query";
import { Clock, Mail, MapPin, Phone } from "lucide-react";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4800";

interface FragranceItem {
    _id: string;
    name?: string;
    category?: string;
}

const atelierLinks = [
    { label: "Our Craft", href: "/our-craft" },
    { label: "About the Maison", href: "/about" },
    { label: "New Arrivals", href: "/new-arrivals" },
];

const careLinks = [
    { label: "Private Consultations", href: "/contact" },
    { label: "Concierge Desk", href: "/contact" },
    { label: "Bespoke Orders", href: "/contact" },
];

const headingClass =
    "text-[10px] uppercase tracking-[0.25em] text-[#B89768] font-medium mb-4";
const linkClass = "hover:text-[#D4B483] transition-colors";
const iconClass = "w-3.5 h-3.5 text-[#B89768] shrink-0 mt-0.5";

async function fetchFragrances(): Promise<FragranceItem[]> {
    const res = await fetch(`${API_BASE_URL}/api/fragrances`);
    if (!res.ok) throw new Error("Failed to fetch fragrances");
    const json = await res.json();
    return Array.isArray(json) ? json : json.fragrances || json.data || [];
}

function toSlug(text: string): string {
    return text
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "");
}

export default function Footer() {
    const { data: fragrances = [], isLoading } = useQuery({
        queryKey: ["footer-fragrance-categories"],
        queryFn: fetchFragrances,
        staleTime: 1000 * 60 * 5,
    });

    // Backend fragrances se unique categories nikalna
    const categories = Array.from(
        new Set(
            fragrances
                .map((item) => item.category?.trim())
                .filter((cat): cat is string => Boolean(cat))
        )
    );

    return (
        <footer className="bg-[#0D0C0B] text-white border-t border-[#B89768]/30">
            <div className="max-w-[100em] mx-auto px-5 sm:px-10 lg:px-12 pt-16 pb-10">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-14">
                    {/* Brand Column */}
                    <div className="lg:col-span-4 flex flex-col gap-4">
                        <Link href="/" className="inline-flex items-center w-fit">
                            <Image
                                src="/images/main/maison-logo.png"
                                alt="Royal Maison Logo"
                                width={170}
                                height={90}
                                className="h-9 w-auto object-contain"
                            />
                        </Link>
                        <p className="text-xs sm:text-[13px] text-white/60 leading-relaxed max-w-xs">
                            Artisanal extraits de parfum, crafted slowly for an
                            unforgettable presence.
                        </p>
                    </div>

                    {/* Real Backend Categories Column */}
                    <div className="lg:col-span-2">
                        <h3 className={headingClass}>Collections</h3>
                        {isLoading ? (
                            <p className="text-xs text-white/40">Loading...</p>
                        ) : categories.length > 0 ? (
                            <ul className="space-y-2.5 text-xs text-white/70">
                                {categories.map((category) => (
                                    <li key={category}>
                                        <Link
                                            href={`/collections/${toSlug(category)}`}
                                            className={linkClass}
                                        >
                                            {category}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        ) : (
                            <p className="text-xs text-white/40">
                                No collections yet
                            </p>
                        )}
                    </div>

                    {/* The Atelier */}
                    <div className="lg:col-span-2">
                        <h3 className={headingClass}>The Atelier</h3>
                        <ul className="space-y-2.5 text-xs text-white/70">
                            {atelierLinks.map((item) => (
                                <li key={item.label}>
                                    <Link href={item.href} className={linkClass}>
                                        {item.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Customer Care */}
                    <div className="lg:col-span-2">
                        <h3 className={headingClass}>Customer Care</h3>
                        <ul className="space-y-2.5 text-xs text-white/70">
                            {careLinks.map((item) => (
                                <li key={item.label}>
                                    <Link href={item.href} className={linkClass}>
                                        {item.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Visit & Contact */}
                    <div className="lg:col-span-2">
                        <h3 className={headingClass}>Visit &amp; Contact</h3>
                        <div className="space-y-3 text-xs text-white/70">
                            <div className="flex items-start gap-2.5">
                                <Phone className={iconClass} />
                                <span>+92 300 0000000</span>
                            </div>
                            <div className="flex items-start gap-2.5">
                                <Mail className={iconClass} />
                                <span>concierge@royalmaison.com</span>
                            </div>
                            <div className="flex items-start gap-2.5">
                                <MapPin className={iconClass} />
                                <span>By Appointment Only — Private Atelier</span>
                            </div>
                            <div className="flex items-start gap-2.5">
                                <Clock className={iconClass} />
                                <span>Mon–Sat, 11:00 AM – 8:00 PM</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[11px] text-white/50">
                    <p>© 2026 Royal Maison. All rights reserved.</p>

                    <div className="flex flex-wrap items-center gap-6">
                        <Link href="/about" className="hover:text-white transition-colors">
                            Maison Heritage
                        </Link>
                        <Link href="/contact" className="hover:text-white transition-colors">
                            Private Concierge
                        </Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}