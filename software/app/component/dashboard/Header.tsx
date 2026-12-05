"use client"

import { useEffect, useMemo, useRef, useState } from 'react'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { AlertTriangle, BellIcon, CheckCheck, ChevronDown, LogOut, Menu, Search, Settings, ShieldCheck } from 'lucide-react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

interface HeaderProps {
    onMenuClick?: () => void
}

const logoutAdmin = async () => {
    const apiURL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4800"
    const response = await fetch(`${apiURL}/api/admin/logout`, {
        method: "POST",
        credentials: "include"
    })
    if (!response.ok) throw new Error("Logout failed!")
    return response.json()
}

const formattedDate = new Intl.DateTimeFormat("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric"
}).format(new Date())

function Header({ onMenuClick }: HeaderProps) {
    const router = useRouter()
    const queryClient = useQueryClient()
    const dropdownRef = useRef<HTMLDivElement>(null)
    const bellRef = useRef<HTMLDivElement>(null)

    const [isDropdownOpen, setIsDropdownOpen] = useState(false)
    const [isBellOpen, setIsBellOpen] = useState(false)
    const [dismissedIds, setDismissedIds] = useState<string[]>([])

    const meData: any = queryClient.getQueryData(['admin', 'me'])
    const admin = meData?.admin ?? meData
    const rawFragrances: any = queryClient.getQueryData(['fragrances'])
    const fragrancesData: any[] = Array.isArray(rawFragrances) ? rawFragrances : Array.isArray(rawFragrances?.fragrances) ? rawFragrances.fragrances : []

    const alerts = useMemo(() => {
        const list = fragrancesData
            .filter((item) => item && item.inStock === false)
            .map((item) => ({
                id: `stock-${item._id || item.slug || item.name}`,
                title: `${item.name} is Out of Stock`,
                detail: `${item.category} • ${item.volumeML ?? ""} ml`,
                href: "/dashboard/fragrance",
            }))
        return list.filter((alert) => !dismissedIds.includes(alert.id))
    }, [fragrancesData, dismissedIds])

    const logoutMutation = useMutation({
        mutationFn: logoutAdmin,
        onSuccess: () => {
            queryClient.removeQueries({ queryKey: ['admin', 'me'] })
            router.replace('/login')
        }
    })

    useEffect(() => {
        const handleOutsideClick = (e: MouseEvent) => {
            const target = e.target as Node
            if (dropdownRef.current && !dropdownRef.current.contains(target)) setIsDropdownOpen(false)
            if (bellRef.current && !bellRef.current.contains(target)) setIsBellOpen(false)
        }
        document.addEventListener("mousedown", handleOutsideClick)
        return () => document.removeEventListener("mousedown", handleOutsideClick)
    }, [])

    const initial = admin?.name ? admin.name.charAt(0).toUpperCase() : "A"

    return (
        <header className='flex h-20 w-full min-w-0 items-center justify-between gap-2 border-b border-[#D4AF37]/30 px-4 sm:px-6 lg:h-24'>
            <div className='flex min-w-0 items-center gap-2.5 sm:gap-3'>
                {onMenuClick && (
                    <button type='button' onClick={onMenuClick} aria-label='Open menu' className='flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-[#D4AF37]/40 bg-[#151519] text-[#D4AF37] transition-colors hover:border-[#D4AF37] lg:hidden'><Menu className='h-4 w-4' /></button>
                )}

                <div className='min-w-0'>
                    <h2 className='truncate font-serif text-base font-extrabold tracking-normal text-white sm:text-2xl sm:tracking-wide lg:text-4xl lg:tracking-widest'>Atelier Dashboard</h2>
                    <p className='hidden truncate text-[11px] tracking-widest text-white/60 sm:block'>{formattedDate} • Royal Maison Admin Console</p>
                </div>
            </div>

            <div className='flex shrink-0 items-center gap-2 sm:gap-4'>
                <div className='group hidden items-center gap-2.5 rounded-full border border-white/25 bg-[#151519] px-3.5 py-2 text-white/50 transition-all duration-300 hover:border-[#D4AF37]/50 md:flex'>
                    <Search className='h-4 w-4 text-white/50 group-hover:text-[#D4AF37]' />
                    <input type="text" placeholder='Search...' className='w-32 bg-transparent text-sm text-white placeholder:text-zinc-500 focus:outline-none lg:w-44' />
                </div>

                <div ref={bellRef} className='relative'>
                    <button type='button' aria-label='Notifications' onClick={() => { setIsBellOpen((prev) => !prev); setIsDropdownOpen(false) }} className='relative flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-[#151519] text-white/70 transition-colors hover:border-[#D4AF37]/50 hover:text-white sm:h-10 sm:w-10'>
                        <BellIcon className='h-4 w-4 sm:h-5 sm:w-5' />
                        {alerts.length > 0 && <span className='absolute top-2 right-2.5 h-2 w-2 rounded-full bg-[#D4AF37]' />}
                    </button>

                    {isBellOpen && (
                        <div className='absolute right-0 z-50 mt-2.5 w-72 overflow-hidden rounded-2xl border border-[#D4AF37]/40 bg-[#141418] shadow-[0_18px_50px_rgba(0,0,0,0.85)] sm:w-80'>
                            <div className='flex items-center justify-between border-b border-zinc-800/90 bg-[#101013] px-4 py-3'>
                                <span className='text-xs font-semibold tracking-wider text-white uppercase'>Atelier Alerts ({alerts.length})</span>
                                {alerts.length > 0 && (
                                    <button type='button' onClick={() => setDismissedIds((prev) => [...prev, ...alerts.map((a) => a.id)])} className='inline-flex cursor-pointer items-center gap-1 text-[11px] text-[#D4AF37] hover:underline'><CheckCheck className='h-3.5 w-3.5' /> Clear</button>
                                )}
                            </div>

                            <div className='max-h-72 overflow-y-auto p-2'>
                                {alerts.length === 0 ? (
                                    <p className='py-6 text-center text-xs text-zinc-400'>No active catalog alerts right now.</p>
                                ) : (
                                    alerts.map((alert) => (
                                        <Link key={alert.id} href={alert.href} onClick={() => setIsBellOpen(false)} className='flex items-start gap-2.5 rounded-xl p-2.5 transition-colors hover:bg-white/5'>
                                            <AlertTriangle className='mt-0.5 h-4 w-4 shrink-0 text-amber-400' />
                                            <div className='min-w-0'>
                                                <p className='truncate text-xs font-medium text-white'>{alert.title}</p>
                                                <p className='truncate text-[11px] text-zinc-400'>{alert.detail}</p>
                                            </div>
                                        </Link>
                                    ))
                                )}
                            </div>
                        </div>
                    )}
                </div>

                <div ref={dropdownRef} className='relative'>
                    <button type='button' onClick={() => { setIsDropdownOpen((prev) => !prev); setIsBellOpen(false) }} className='flex cursor-pointer items-center gap-2 rounded-xl border border-[#D4AF37]/40 bg-[#151519] py-1.5 pr-2.5 pl-1.5 transition-colors hover:border-[#D4AF37] sm:gap-3 sm:py-2 sm:pr-3.5 sm:pl-2.5'>
                        <div className='flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#D4AF37]/40 bg-[#D4AF37]/20 font-serif text-sm font-bold text-[#D4AF37]'>{initial}</div>
                        <div className='hidden text-left sm:block'>
                            <p className='max-w-28 truncate text-xs font-semibold tracking-wider text-white uppercase'>{admin?.name || "Admin"}</p>
                            <p className='text-[10px] tracking-widest text-[#D4AF37] uppercase'>{admin?.role || "Owner"}</p>
                        </div>
                        <ChevronDown className={`h-4 w-4 text-zinc-400 transition-transform duration-200 ${isDropdownOpen ? "rotate-180 text-[#D4AF37]" : ""}`} />
                    </button>

                    {isDropdownOpen && (
                        <div className='absolute right-0 z-50 mt-2.5 w-64 overflow-hidden rounded-2xl border border-[#D4AF37]/40 bg-[#141418] shadow-[0_18px_50px_rgba(0,0,0,0.85)]'>
                            <div className='border-b border-zinc-800/90 bg-[#101013] px-4 py-3.5'>
                                <div className='flex items-center justify-between gap-2'>
                                    <p className='truncate text-sm font-semibold text-white'>{admin?.name || "Royal Admin"}</p>
                                    <span className='inline-flex items-center gap-1 rounded-full border border-[#D4AF37]/40 bg-[#D4AF37]/15 px-2 py-0.5 text-[10px] font-medium tracking-wider text-[#D4AF37] uppercase'><ShieldCheck className='h-3 w-3' /> {admin?.role || "Admin"}</span>
                                </div>
                                {admin?.email && <p className='mt-1 truncate text-xs text-zinc-400'>{admin.email}</p>}
                            </div>

                            <div className='p-1.5'>
                                <Link href='/dashboard/settings' onClick={() => setIsDropdownOpen(false)} className='flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-xs font-medium text-zinc-300 transition-colors hover:bg-white/5 hover:text-white'><Settings className='h-4 w-4 text-[#D4AF37]' /> Portal & Account Settings</Link>
                                <button type='button' onClick={() => logoutMutation.mutate()} disabled={logoutMutation.isPending} className='mt-1 flex w-full cursor-pointer items-center gap-2.5 rounded-xl px-3 py-2.5 text-left text-xs font-medium text-red-400 transition-colors hover:bg-red-500/10 hover:text-red-300 disabled:opacity-50'><LogOut className='h-4 w-4' /> {logoutMutation.isPending ? "Logging out..." : "Sign Out of Atelier"}</button>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </header>
    )
}

export default Header