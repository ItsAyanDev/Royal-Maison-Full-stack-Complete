"use client"

import { BarChart3, Layers, LayoutDashboard, Menu, Package, PanelLeftClose, Settings, ShoppingBag, Sparkles, Store, Users } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import React from 'react'

interface SidebarProps {
    isOpen: boolean
    setIsOpen: React.Dispatch<React.SetStateAction<boolean>>
}

function Sidebar({ isOpen, setIsOpen }: SidebarProps) {
    const pathname = usePathname()

    const navItem = [
        { name: "Overview", href: "/dashboard", icon: LayoutDashboard },
        { name: "Fragrance & Catalog", href: "/dashboard/fragrance", icon: Sparkles },
        { name: "Storefront", href: "/dashboard/storefront", icon: Store },
        { name: "Atelier Orders", href: "/dashboard/orders", icon: ShoppingBag },
        { name: "Collections & Formulas", href: "/dashboard/collections", icon: Layers },
        { name: "VIP Customers", href: "/dashboard/customers", icon: Users },
        { name: "Stock & Ingredients", href: "/dashboard/stocks", icon: Package },
        { name: "Analytics & Reports", href: "/dashboard/analytics", icon: BarChart3 },
        { name: "Portal Settings", href: "/dashboard/settings", icon: Settings },
    ]

    return (
        <>
            {isOpen && (
                <div onClick={() => setIsOpen(false)} className="fixed inset-0 z-40 bg-black/65 backdrop-blur-xs lg:hidden" />
            )}

            <aside className={`fixed inset-y-0 left-0 z-50 flex min-h-screen shrink-0 flex-col justify-between border-r border-[#D4AF37]/30 bg-[#101013] transition-all duration-300 lg:sticky lg:top-0 ${isOpen ? "w-80 translate-x-0" : "w-80 -translate-x-full lg:w-20 lg:translate-x-0"}`}>
                <div>
                    <div className={`flex flex-col items-center border-b border-[#D4AF37]/30 pb-5 ${isOpen ? "mx-auto w-60 pt-7" : "mx-auto w-14 pt-6"}`}>
                        <button type="button" onClick={() => setIsOpen((prev) => !prev)} aria-label={isOpen ? "Collapse sidebar" : "Expand sidebar"}
                            className={`cursor-pointer rounded-lg border border-zinc-800 bg-[#151519] p-1.5 text-zinc-300 transition-colors hover:border-[#D4AF37]/50 hover:text-[#D4AF37] ${isOpen ? "mb-1 self-end" : "mb-2"}`}>
                            {isOpen ? <PanelLeftClose className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
                        </button>

                        <div className={`relative shrink-0 transition-all ${isOpen ? "h-24 w-24" : "h-11 w-11"}`}>
                            <Image src="/images/logo.webp" alt="logo" fill className="object-cover" />
                        </div>

                        {isOpen && (
                            <>
                                <h2 className="mt-2 font-serif text-2xl font-semibold text-[#cab368]">ROYAL MAISON</h2>
                                <p className="font-sans text-[11px] tracking-wider text-white/70">HAUTE PARFUMERIE - ATLIER PORTAL</p>
                            </>
                        )}
                    </div>

                    <nav className={`flex flex-col gap-3 p-4 ${isOpen ? "mx-auto w-64 px-5" : "items-center px-2"}`}>
                        {navItem.map((item) => {
                            const Icon = item.icon
                            const isActive = item.href === "/dashboard" ? pathname === '/dashboard' : pathname.startsWith(item.href)
                            return (
                                <Link key={item.href} href={item.href} onClick={() => { if (window.innerWidth < 1024) setIsOpen(false) }}
                                    title={!isOpen ? item.name : undefined}
                                    className={`flex items-center rounded-tr-xl rounded-br-xl text-sm transition-colors ${isOpen ? "gap-3.5 px-3 py-2" : "justify-center p-2.5"} ${isActive ? "border-l-3 border-[#D4AF37] bg-[#D4AF37]/20 text-[#D4AF37]" : "text-white/70 hover:bg-white/15 hover:text-white"}`}>
                                    <Icon className="h-5 w-5 shrink-0" />
                                    {isOpen && <span className="truncate">{item.name}</span>}
                                </Link>
                            )
                        })}
                    </nav>
                </div>

                <div className={`flex flex-col gap-2 py-5 ${isOpen ? "mx-auto w-60 items-start px-2" : "items-center px-1"}`}>
                    <p className="flex items-center gap-2 text-[12px] tracking-wider text-green-500">
                        <span className="h-2 w-2 rounded-full bg-green-500 animate-ping" />
                        {isOpen && <span>Atelier Connected</span>}
                    </p>
                    {isOpen && <p className="text-[11px] tracking-[0.2em] text-white/50">System - Admin Workspace</p>}
                </div>
            </aside>
        </>
    )
}

export default Sidebar