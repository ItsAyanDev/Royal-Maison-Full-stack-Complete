import Image from "next/image";
import LoginForm from "../component/auth/LoginForm";

export default function LoginPage() {
    return (
        <main className="relative flex min-h-screen items-center justify-center overflow-x-clip bg-[#09090b] p-4 sm:p-6 lg:p-8">
            <Image src={'/images/login-background.webp'} alt="login-background" fill className="object-cover" />
            <div className="relative flex min-h-[42rem] w-full max-w-[90em] flex-col overflow-hidden rounded-3xl border border-[#D4AF37]/30 bg-[#101013] shadow-[0_24px_80px_rgba(0,0,0,0.85)] lg:min-h-[54rem] lg:flex-row lg:rounded-4xl">

                {/* left container */}
                <div className="relative z-20 flex flex-1 flex-col justify-between px-5 py-8 sm:px-10 sm:py-12 lg:px-12 lg:py-14">
                    <div className="relative flex flex-col items-center justify-center gap-3 text-center sm:flex-row sm:gap-5 sm:text-left">
                        <div className="relative h-16 w-16 shrink-0 sm:h-24 sm:w-24 lg:h-28 lg:w-28">
                            <Image src="/images/logo.webp" alt="logo" fill className="object-cover" />
                        </div>
                        <div className="relative">
                            <h2 className="font-serif text-3xl text-[#D4AF37]/85 sm:text-5xl lg:text-6xl">ROYAL MAISON</h2>
                            <p className="mt-1 text-[11px] tracking-[0.25em] text-[#D4Af37]/70 sm:text-sm sm:tracking-[0.4em]">HAUTE PARFUMERIE - ADMIN PORTAL</p>
                        </div>
                        <div aria-hidden="true" className="pointer-events-none absolute -bottom-4 left-2 hidden h-20 w-20 bg-[radial-gradient(#D4AF37_1.2px,transparent_1.2px)] bg-[length:14px_14px] opacity-40 sm:block" />
                    </div>

                    <div className="my-8 flex flex-col items-center justify-center gap-6 sm:my-10 sm:gap-10">
                        <div className="text-center sm:text-left">
                            <h2 className="font-serif text-3xl text-white py-1 sm:text-4xl lg:text-5xl">Welcome Back</h2>
                            <p className="text-xs tracking-wide text-white/50 sm:text-sm">Sign in to access Royal Maison atelier workspace</p>
                        </div>
                        <div className="z-30 w-full max-w-md rounded-2xl border border-zinc-800/90 bg-[#151519]/90 p-5 sm:p-7">
                            <LoginForm />
                            <p className="mt-6 text-center text-[11px] tracking-wider text-zinc-500">
                                © 2026 Royal Maison. All rights reserved. Confidential Internal Portal
                            </p>
                        </div>
                    </div>
                </div>

                {/* <div className="pointer-events-none absolute top-28 left-1/2 z-20 hidden h-96 w-96 -translate-x-1/2 rounded-full bg-amber-300/40 opacity-20 blur-3xl lg:block" /> */}

                {/* right container */}
                <div className="relative hidden min-h-[36rem] flex-1 lg:block">
                    <Image src="/images/login-atelier.webp" alt="loginpageimage" fill className="object-cover z-1" />
                    <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-r from-[#101013] via-[#101013]/65 to-transparent" />
                    <svg viewBox="0 0 220 600" preserveAspectRatio="none" aria-hidden="true"
                        className="pointer-events-none absolute inset-y-0 -left-1 z-10 h-full w-44 overflow-visible">
                        <defs>
                            <filter id="goldCurveGlow" x="-40%" y="-10%" width="180%" height="120%">
                                <feGaussianBlur stdDeviation="5" result="blur" />
                                <feMerge>
                                    <feMergeNode in="blur" />
                                    <feMergeNode in="SourceGraphic" />
                                </feMerge>
                            </filter>
                        </defs>
                        <path d="M 0 0 L 180 0 C 40 160, 20 310, 110 430 C 165 505, 150 560, 120 600 L 0 600 Z" fill="#101013" />
                        <path d="M 180 0 C 40 160, 20 310, 110 430 C 165 505, 150 560, 120 600" fill="none" stroke="#D4AF37" strokeWidth="7" strokeOpacity="0.45" filter="url(#goldCurveGlow)" />
                        <path d="M 135 0 C 5 170, -15 320, 75 440 C 125 510, 110 560, 85 600" fill="none" stroke="#D4AF37" strokeWidth="1.2" strokeOpacity="0.45" />
                        <path d="M 180 0 C 40 160, 20 310, 110 430 C 165 505, 150 560, 120 600" fill="none" stroke="#F5D77F" strokeWidth="2.5" />
                    </svg>
                </div>

            </div>
        </main>
    );
}