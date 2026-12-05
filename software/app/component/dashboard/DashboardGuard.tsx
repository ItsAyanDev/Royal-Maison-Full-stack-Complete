"use client"

import { useQuery } from "@tanstack/react-query"
import Image from "next/image"
import { useRouter } from "next/navigation"
import { useEffect } from "react"


const fetchCurrectAdmin = async () => {
    const apiURL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4800"
    const response = await fetch(`${apiURL}/api/admin/me`, {
        method: "GET",
        credentials: "include"
    })
    if (!response.ok) {
        throw new Error("Unauthorized!")
    }
    return response.json()
}

function DashboardGuard({ children }: { children: React.ReactNode }) {

    const router = useRouter()

    const { data, isLoading, isError } = useQuery({
        queryKey: ['admin', 'me'],
        queryFn: fetchCurrectAdmin,
        retry: false
    })

    useEffect(() => {
        if (isError) {
            router.replace("/login")
        }
    }, [isError, router])

    if (isLoading) {
        return (
            <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#09090b] px-4">
                {/* Subtle Ambient Gold Glow */}
                <div className="pointer-events-none absolute h-72 w-72 rounded-full bg-[#D4AF37]/10 blur-[110px]" />

                {/* Center Brand Boot Card */}
                <div className="relative z-10 flex flex-col items-center text-center">
                    {/* Logo with Rotating Gold Ring */}
                    <div className="relative flex h-24 w-24 items-center justify-center">
                        <div className="absolute inset-0 animate-spin rounded-full border border-[#D4AF37]/20 border-t-[#D4AF37] [animation-duration:2.5s]" />
                        <div className="flex h-16 w-16 items-center justify-center rounded-full border border-[#D4AF37]/25 bg-[#121216] shadow-inner">
                            <Image src="/images/logo.webp" alt="Royal Maison" width={40} height={40} className="object-contain" priority />
                        </div>
                    </div>

                    <h1 className="mt-6 font-serif text-2xl tracking-[0.28em] text-[#E5C158] sm:text-3xl"> ROYAL MAISON </h1>
                    <p className="mt-1.5 text-[10px] tracking-[0.3em] text-zinc-400 uppercase">Haute Parfumerie · Admin Atelier </p>
                    <div className="mt-7 h-[2px] w-48 overflow-hidden rounded-full bg-zinc-800/90">
                        <div className="h-full w-full origin-left animate-[pulse_1.6s_ease-in-out_infinite] bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent" />
                    </div>
                    <p className="mt-3 text-[11px] tracking-[0.22em] text-zinc-500 uppercase"> Verifying Atelier Session... </p>
                </div>
            </main>
        )
    }

    if (!data?.admin) return null

    return <>{children}</>;
}

export default DashboardGuard