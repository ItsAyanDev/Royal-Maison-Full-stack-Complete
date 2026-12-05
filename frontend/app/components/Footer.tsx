"use client";

import Link from "next/link";
import Image from "next/image";
import { Clock, Mail, MapPin, Phone } from "lucide-react";

const collectionsLinks = [
    { label: "Royal Oud", href: "/collections/royal-oud" },
    { label: "Oriental & Amber", href: "/collections/oriental-amber" },
    { label: "Pure Attars", href: "/collections/pure-attars" },
    { label: "Private Reserve", href: "/collections/private-reserve" },
    { label: "Bespoke Gift Sets", href: "/collections/gift-sets" },
];

const atelierLinks = [
    { label: "Our Craft", href: "/our-craft" },
    { label: "About the Maison", href: "/about" },
    { label: "New Arrivals", href: "/new-arrivals" },
    { label: "French Oak Aging", href: "/our-craft" },
    { label: "Atelier Films", href: "/our-craft" },
];

const careLinks = [
    { label: "Private Consultations", href: "/contact" },
    { label: "Concierge Desk", href: "/contact" },
    { label: "Bespoke Orders", href: "/contact" },
    { label: "Scent Guide", href: "/our-craft" },
    { label: "Atelier Visits", href: "/contact" },
];

export default function Footer() {
    return (
        <footer className="bg-[#0D0C0B] text-white border-t border-[#B89768]/30">
            <div className="max-w-[100em] mx-auto px-5 sm:px-10 lg:px-12 pt-16 pb-10">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-14">
                    <div className="lg:col-span-4 flex flex-col gap-4">
                        <Link href="/" className="inline-flex items-center w-fit">
                            <Image src="/images/main/maison-logo.png" alt="Royal Maison Logo" width={170} height={90} className="h-9 w-auto object-contain" />
                        </Link>
                        <p className="text-xs sm:text-[13px] text-white/60 leading-relaxed max-w-xs">Artisanal extraits de parfum, crafted slowly for an unforgettable presence.</p>
                    </div>

                    <div className="lg:col-span-2">
                        <h3 className="text-[10px] uppercase tracking-[0.25em] text-[#B89768] font-medium mb-4">Collections</h3>
                        <ul className="space-y-2.5 text-xs text-white/70">
                            {collectionsLinks.map((item) => (
                                <li key={item.label}>
                                    <Link href={item.href} className="hover:text-[#D4B483] transition-colors">{item.label}</Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="lg:col-span-2">
                        <h3 className="text-[10px] uppercase tracking-[0.25em] text-[#B89768] font-medium mb-4">The Atelier</h3>
                        <ul className="space-y-2.5 text-xs text-white/70">
                            {atelierLinks.map((item) => (
                                <li key={item.label}>
                                    <Link href={item.href} className="hover:text-[#D4B483] transition-colors">{item.label}</Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="lg:col-span-2">
                        <h3 className="text-[10px] uppercase tracking-[0.25em] text-[#B89768] font-medium mb-4">Customer Care</h3>
                        <ul className="space-y-2.5 text-xs text-white/70">
                            {careLinks.map((item) => (
                                <li key={item.label}>
                                    <Link href={item.href} className="hover:text-[#D4B483] transition-colors">{item.label}</Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="lg:col-span-2">
                        <h3 className="text-[10px] uppercase tracking-[0.25em] text-[#B89768] font-medium mb-4">Visit &amp; Contact</h3>
                        <div className="space-y-3 text-xs text-white/70">
                            <div className="flex items-start gap-2.5">
                                <Phone className="w-3.5 h-3.5 text-[#B89768] shrink-0 mt-0.5" />
                                <span>+92 300 0000000</span>
                            </div>
                            <div className="flex items-start gap-2.5">
                                <Mail className="w-3.5 h-3.5 text-[#B89768] shrink-0 mt-0.5" />
                                <span>concierge@royalmaison.com</span>
                            </div>
                            <div className="flex items-start gap-2.5">
                                <MapPin className="w-3.5 h-3.5 text-[#B89768] shrink-0 mt-0.5" />
                                <span>By Appointment Only — Private Atelier</span>
                            </div>
                            <div className="flex items-start gap-2.5">
                                <Clock className="w-3.5 h-3.5 text-[#B89768] shrink-0 mt-0.5" />
                                <span>Mon–Sat, 11:00 AM – 8:00 PM</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[11px] text-white/50">
                    <p>© 2026 Royal Maison. All rights reserved.</p>

                    <div className="flex flex-wrap items-center gap-6">
                        <Link href="/about" className="hover:text-white transition-colors">Maison Heritage</Link>
                        <Link href="/contact" className="hover:text-white transition-colors">Private Concierge</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}