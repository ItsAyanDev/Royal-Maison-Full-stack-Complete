"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Compass, LayoutDashboard, Sparkles } from "lucide-react";

export default function NotFound() {
    const router = useRouter();

    return (
        <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#0b0b0e] px-4 py-12 text-white">
            {/* Subtle Gold Ambient Glow */}
            <div className="pointer-events-none absolute top-1/2 left-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#D4AF37]/10 blur-[120px]" />

            <div className="relative z-10 w-full max-w-lg rounded-2xl border border-zinc-800/90 bg-[#141418]/95 p-7 text-center shadow-[0_25px_70px_rgba(0,0,0,0.8)] sm:p-10">
                {/* Brand Badge */}
                <div className="mx-auto inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/35 bg-[#D4AF37]/10 px-3.5 py-1 text-[11px] font-medium tracking-widest text-[#D4AF37] uppercase">
                    <Sparkles className="h-3.5 w-3.5" /> Royal Maison Atelier
                </div>

                {/* 404 Display */}
                <h1 className="mt-5 font-serif text-6xl font-semibold tracking-tight text-[#D4AF37] sm:text-7xl">
                    404
                </h1>

                <h2 className="mt-3 font-serif text-xl font-semibold text-white sm:text-2xl">
                    Page Not Found
                </h2>

                <p className="mx-auto mt-2.5 max-w-md text-xs leading-relaxed text-zinc-400 sm:text-sm">
                    The requested route or atelier page could not be found or may have been moved. Use the actions below to return to the dashboard.
                </p>

                {/* Action Buttons */}
                <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
                    <button type="button" onClick={() => router.back()}
                        className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg border border-zinc-800 bg-[#0d0d10] px-4 py-2.5 text-xs font-medium text-zinc-300 transition-colors hover:border-zinc-700 hover:text-white sm:w-auto">
                        <ArrowLeft className="h-4 w-4" /> Go Back
                    </button>

                    <Link href="/dashboard"
                        className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#D4AF37] px-5 py-2.5 text-xs font-semibold text-black transition-colors hover:bg-[#e2c152] sm:w-auto">
                        <LayoutDashboard className="h-4 w-4" /> Back to Dashboard
                    </Link>

                    <Link href="/dashboard/fragrance"
                        className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-[#D4AF37]/40 bg-[#D4AF37]/10 px-4 py-2.5 text-xs font-medium text-[#D4AF37] transition-colors hover:bg-[#D4AF37]/20 sm:w-auto">
                        <Compass className="h-4 w-4" /> Catalog
                    </Link>
                </div>
            </div>
        </div>
    );
}