"use client"

import { useEffect, useMemo, useRef, useState } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { BellIcon, ChevronDown, LogOut, Mail, Menu, Package, Search, Settings, ShieldCheck, X } from 'lucide-react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

interface HeaderProps {
    onMenuClick?: () => void
}

interface InquiryMessage {
    _id: string
    name: string
    email: string
    phone?: string | number
    subject: string
    message: string
    isRead: boolean
    createdAt?: string
}

interface FragranceItem {
    _id: string
    name: string
    slug?: string
    category?: string
    price?: number
    volumeML?: number
    inStock?: boolean
}

const API_URL = (process.env.NEXT_PUBLIC_API_URL || "http://localhost:4800").replace(/\/+$/, "")

const logoutAdmin = async () => {
    const response = await fetch(`${API_URL}/api/admin/logout`, { method: "POST", credentials: "include" })
    if (!response.ok) throw new Error("Logout failed!")
    return response.json()
}

const fetchMessages = async (): Promise<InquiryMessage[]> => {
    const response = await fetch(`${API_URL}/api/messages`, { credentials: "include" })
    if (!response.ok) throw new Error("Failed to load messages")
    const json = await response.json()
    return Array.isArray(json) ? json : json.messages || json.data || []
}

const fetchFragrances = async (): Promise<FragranceItem[]> => {
    const response = await fetch(`${API_URL}/api/fragrances`, { credentials: "include" })
    if (!response.ok) throw new Error("Failed to load fragrances")
    const json = await response.json()
    return Array.isArray(json) ? json : json.fragrances || json.data || []
}

const markMessagesAsRead = async () => {
    const response = await fetch(`${API_URL}/api/messages/mark-read`, { method: "PATCH", credentials: "include" })
    if (!response.ok) throw new Error("Failed to mark messages as read")
    return response.json()
}

const formattedDate = new Intl.DateTimeFormat("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric" }).format(new Date())

const scrollbarClass = "pr-1.5 [scrollbar-width:thin] [scrollbar-color:#D4AF37_#101013] [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-track]:bg-[#101013] [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-[#D4AF37]/60 hover:[&::-webkit-scrollbar-thumb]:bg-[#D4AF37]"

function Header({ onMenuClick }: HeaderProps) {
    const router = useRouter()
    const queryClient = useQueryClient()
    const dropdownRef = useRef<HTMLDivElement>(null)
    const bellRef = useRef<HTMLDivElement>(null)
    const searchRef = useRef<HTMLDivElement>(null)
    const wasBellOpenRef = useRef(false)

    const [isDropdownOpen, setIsDropdownOpen] = useState(false)
    const [isBellOpen, setIsBellOpen] = useState(false)
    const [searchQuery, setSearchQuery] = useState("")
    const [isSearchOpen, setIsSearchOpen] = useState(false)
    const [selectedMessage, setSelectedMessage] = useState<InquiryMessage | null>(null)

    const meData: any = queryClient.getQueryData(['admin', 'me'])
    const admin = meData?.admin ?? meData

    const { data: messages = [] } = useQuery<InquiryMessage[]>({
        queryKey: ['messages'],
        queryFn: fetchMessages,
        refetchInterval: 15000,
    })

    const { data: fragrances = [] } = useQuery<FragranceItem[]>({
        queryKey: ['fragrances'],
        queryFn: fetchFragrances,
    })

    const markReadMutation = useMutation({
        mutationFn: markMessagesAsRead,
        onSuccess: () => {
            queryClient.setQueryData<InquiryMessage[]>(['messages'], (old = []) => old.map((m) => ({ ...m, isRead: true })))
            queryClient.invalidateQueries({ queryKey: ['messages'] })
        },
    })

    const unreadCount = useMemo(() => messages.filter((m) => !m.isRead).length, [messages])

    const searchResults = useMemo(() => {
        const q = searchQuery.trim().toLowerCase()
        if (!q) return { matchedFragrances: [] as FragranceItem[], matchedMessages: [] as InquiryMessage[] }
        return {
            matchedFragrances: fragrances.filter((f) => `${f.name || ""} ${f.category || ""} ${f.price || ""}`.toLowerCase().includes(q)).slice(0, 5),
            matchedMessages: messages.filter((m) => `${m.name || ""} ${m.subject || ""} ${m.phone || ""} ${m.message || ""}`.toLowerCase().includes(q)).slice(0, 4),
        }
    }, [searchQuery, fragrances, messages])

    useEffect(() => {
        if (wasBellOpenRef.current && !isBellOpen && unreadCount > 0 && !markReadMutation.isPending) {
            markReadMutation.mutate()
        }
        wasBellOpenRef.current = isBellOpen
    }, [isBellOpen, unreadCount, markReadMutation])

    const logoutMutation = useMutation({
        mutationFn: logoutAdmin,
        onSuccess: () => {
            queryClient.removeQueries({ queryKey: ['admin', 'me'] })
            router.replace('/login')
        },
    })

    useEffect(() => {
        const handleOutsideClick = (e: MouseEvent) => {
            const target = e.target as Node
            if (dropdownRef.current && !dropdownRef.current.contains(target)) setIsDropdownOpen(false)
            if (bellRef.current && !bellRef.current.contains(target)) setIsBellOpen(false)
            if (searchRef.current && !searchRef.current.contains(target)) setIsSearchOpen(false)
        }
        document.addEventListener("mousedown", handleOutsideClick)
        return () => document.removeEventListener("mousedown", handleOutsideClick)
    }, [])

    const initial = admin?.name ? admin.name.charAt(0).toUpperCase() : "A"
    const hasMatches = searchResults.matchedFragrances.length > 0 || searchResults.matchedMessages.length > 0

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
                <div ref={searchRef} className='relative hidden md:block'>
                    <div className='group flex items-center gap-2.5 rounded-full border border-white/25 bg-[#151519] px-3.5 py-2 text-white/50 transition-all duration-300 hover:border-[#D4AF37]/50'>
                        <Search className='h-4 w-4 text-white/50 group-hover:text-[#D4AF37]' />
                        <input type="text" value={searchQuery} onFocus={() => setIsSearchOpen(true)} onChange={(e) => { setSearchQuery(e.target.value); setIsSearchOpen(true) }} placeholder='Search...' className='w-32 bg-transparent text-sm text-white placeholder:text-zinc-500 focus:outline-none lg:w-44' />
                        {searchQuery && (
                            <button type='button' onClick={() => setSearchQuery("")} aria-label='Clear search' className='cursor-pointer text-zinc-400 hover:text-white'><X className='h-3.5 w-3.5' /></button>
                        )}
                    </div>

                    {isSearchOpen && searchQuery.trim() !== "" && (
                        <div className={`absolute right-0 z-50 mt-2.5 max-h-72 w-80 overflow-y-auto rounded-2xl border border-[#D4AF37]/40 bg-[#141418] p-2 shadow-[0_18px_50px_rgba(0,0,0,0.85)] ${scrollbarClass}`}>
                            {!hasMatches ? (
                                <p className='py-6 text-center text-xs text-zinc-400'>No matching perfume or message.</p>
                            ) : (
                                <div className='space-y-2'>
                                    {searchResults.matchedFragrances.length > 0 && (
                                        <div>
                                            <p className='px-2 py-1 text-[10px] font-semibold tracking-wider text-[#D4AF37] uppercase'>Fragrances</p>
                                            {searchResults.matchedFragrances.map((item) => (
                                                <Link key={item._id} href='/dashboard/fragrance' onClick={() => setIsSearchOpen(false)} className='flex items-center justify-between gap-2 rounded-xl px-2.5 py-2 text-xs text-white transition-colors hover:bg-white/5'>
                                                    <span className='flex min-w-0 items-center gap-2 truncate'><Package className='h-3.5 w-3.5 shrink-0 text-[#D4AF37]' /><span className='truncate'>{item.name}</span></span>
                                                    <span className='shrink-0 text-[11px] text-zinc-400'>{item.category || "Catalog"}</span>
                                                </Link>
                                            ))}
                                        </div>
                                    )}

                                    {searchResults.matchedMessages.length > 0 && (
                                        <div>
                                            <p className='px-2 py-1 text-[10px] font-semibold tracking-wider text-[#D4AF37] uppercase'>Messages</p>
                                            {searchResults.matchedMessages.map((msg) => (
                                                <button key={msg._id} type='button' onClick={() => { setSelectedMessage(msg); setIsSearchOpen(false) }} className='flex w-full cursor-pointer items-center justify-between gap-2 rounded-xl px-2.5 py-2 text-left text-xs text-white transition-colors hover:bg-white/5'>
                                                    <span className='flex min-w-0 items-center gap-2 truncate'><Mail className='h-3.5 w-3.5 shrink-0 text-[#D4AF37]' /><span className='truncate'>{msg.name}</span></span>
                                                    <span className='shrink-0 text-[11px] text-zinc-400'>{msg.phone || msg.subject}</span>
                                                </button>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>
                    )}
                </div>

                <div ref={bellRef} className='relative'>
                    <button type='button' aria-label='Messages' onClick={() => { setIsBellOpen((prev) => !prev); setIsDropdownOpen(false); setIsSearchOpen(false) }} className='relative flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-[#151519] text-white/70 transition-colors hover:border-[#D4AF37]/50 hover:text-white sm:h-10 sm:w-10'>
                        <BellIcon className='h-4 w-4 sm:h-5 sm:w-5' />
                        {unreadCount > 0 && (
                            <span className='absolute -top-1 -right-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#D4AF37] px-1 text-[10px] font-bold text-black'>{unreadCount > 99 ? "99+" : unreadCount}</span>
                        )}
                    </button>

                    {isBellOpen && (
                        <div className='absolute right-0 z-50 mt-2.5 w-80 overflow-hidden rounded-2xl border border-[#D4AF37]/40 bg-[#141418] shadow-[0_18px_50px_rgba(0,0,0,0.85)] sm:w-96'>
                            <div className='flex items-center justify-between border-b border-zinc-800/90 bg-[#101013] px-4 py-2.5'>
                                <span className='text-xs font-semibold tracking-wider text-white uppercase'>Messages ({unreadCount > 0 ? `${unreadCount} Unread` : messages.length})</span>
                                <button type='button' onClick={() => setIsBellOpen(false)} aria-label='Close messages' className='cursor-pointer text-xs text-[#D4AF37] hover:underline'>Close</button>
                            </div>

                            <div className={`max-h-60 divide-y divide-zinc-800/70 overflow-x-hidden overflow-y-auto p-1.5 ${scrollbarClass}`}>
                                {messages.length === 0 ? (
                                    <p className='py-6 text-center text-xs text-zinc-400'>No messages yet.</p>
                                ) : (
                                    messages.map((msg) => (
                                        <button key={msg._id} type='button' onClick={() => setSelectedMessage(msg)} className={`flex w-full cursor-pointer items-start gap-2.5 rounded-xl p-2 text-left transition-colors hover:bg-white/5 ${!msg.isRead ? "bg-[#D4AF37]/10" : ""}`}>
                                            <Mail className={`mt-0.5 h-4 w-4 shrink-0 ${!msg.isRead ? "text-[#D4AF37]" : "text-zinc-500"}`} />
                                            <div className='min-w-0 flex-1'>
                                                <div className='flex items-center justify-between gap-2'>
                                                    <p className='truncate text-xs font-semibold text-white'>{msg.name}</p>
                                                    {!msg.isRead && <span className='h-2 w-2 shrink-0 rounded-full bg-[#D4AF37]' />}
                                                </div>
                                                <p className='truncate text-[11px] text-[#D4AF37]'>{msg.subject}{msg.phone ? ` • ${msg.phone}` : ""}</p>
                                                <p className='mt-0.5 line-clamp-1 text-[11px] text-zinc-400'>{msg.message}</p>
                                            </div>
                                        </button>
                                    ))
                                )}
                            </div>
                        </div>
                    )}
                </div>

                <div ref={dropdownRef} className='relative'>
                    <button type='button' onClick={() => { setIsDropdownOpen((prev) => !prev); setIsBellOpen(false); setIsSearchOpen(false) }} className='flex cursor-pointer items-center gap-2 rounded-xl border border-[#D4AF37]/40 bg-[#151519] py-1.5 pr-2.5 pl-1.5 transition-colors hover:border-[#D4AF37] sm:gap-3 sm:py-2 sm:pr-3.5 sm:pl-2.5'>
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

            {selectedMessage && (
                <div onClick={() => setSelectedMessage(null)} className='fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4'>
                    <div onClick={(e) => e.stopPropagation()} className='w-full max-w-md rounded-2xl border border-[#D4AF37]/40 bg-[#141418] p-5 text-white shadow-2xl'>
                        <div className='flex items-start justify-between gap-3 border-b border-zinc-800 pb-3'>
                            <div>
                                <p className='text-[11px] uppercase tracking-wider text-[#D4AF37]'>{selectedMessage.subject}</p>
                                <h3 className='mt-0.5 font-serif text-lg font-bold'>{selectedMessage.name}</h3>
                            </div>
                            <button type='button' onClick={() => setSelectedMessage(null)} aria-label='Close detail' className='cursor-pointer text-zinc-400 hover:text-white'><X className='h-4 w-4' /></button>
                        </div>

                        <div className='mt-3 space-y-1.5 text-xs text-zinc-300'>
                            <p><span className='text-zinc-500'>Email:</span> {selectedMessage.email}</p>
                            {selectedMessage.phone && <p><span className='text-zinc-500'>Phone:</span> {selectedMessage.phone}</p>}
                        </div>

                        <p className='mt-4 rounded-xl border border-zinc-800 bg-[#101013] p-3.5 text-xs leading-relaxed text-zinc-200'>{selectedMessage.message}</p>
                    </div>
                </div>
            )}
        </header>
    )
}

export default Header