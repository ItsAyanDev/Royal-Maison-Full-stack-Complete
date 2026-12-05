"use client"

import React, { useEffect, useState } from "react"
import { Check, Loader2, Save, Sparkles } from "lucide-react"

interface FragranceItem {
    _id: string
    name: string
    category: string
    price: number
    volumeML: number
    imageURL: string
    inStock: boolean
}

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4800"
const scrollClass = "max-h-80 space-y-2 overflow-y-auto pr-2 [scrollbar-width:thin] [scrollbar-color:#D4AF37_#121215] [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-track]:bg-[#121215] [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-[#D4AF37]/60 hover:[&::-webkit-scrollbar-thumb]:bg-[#D4AF37]"

export default function StorefrontClient() {
    const [fragrances, setFragrances] = useState<FragranceItem[]>([])
    const [signatureIds, setSignatureIds] = useState<string[]>([])
    const [newArrivalIds, setNewArrivalIds] = useState<string[]>([])
    const [exploreCenterId, setExploreCenterId] = useState<string>("")
    const [navbarSpotlightId, setNavbarSpotlightId] = useState<string>("")
    const [loading, setLoading] = useState(true)
    const [saving, setSaving] = useState(false)
    const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null)

    useEffect(() => {
        const loadData = async () => {
            try {
                const res = await fetch(`${API_URL}/api/storefront`, { credentials: "include" })
                const data = await res.json()
                if (data.success) {
                    setFragrances(data.fragrances || [])
                    setSignatureIds((data.config?.signatureSectionIds || []).map((x: FragranceItem) => x._id))
                    setNewArrivalIds((data.config?.newArrivalsSectionIds || []).map((x: FragranceItem) => x._id))
                    setExploreCenterId(data.config?.exploreCenterId?._id || "")
                    setNavbarSpotlightId(data.config?.navbarSpotlightId?._id || "")
                }
            } catch {
                setMessage({ type: "error", text: "Failed to load storefront data." })
            } finally {
                setLoading(false)
            }
        }
        loadData()
    }, [])

    const toggleItem = (id: string, list: string[], setList: React.Dispatch<React.SetStateAction<string[]>>) => {
        if (list.includes(id)) {
            setList(list.filter((item) => item !== id))
            return
        }
        if (list.length >= 4) {
            setMessage({ type: "error", text: "You can select up to 4 perfumes in a section." })
            return
        }
        setMessage(null)
        setList([...list, id])
    }

    const handleSave = async () => {
        try {
            setSaving(true)
            setMessage(null)
            const res = await fetch(`${API_URL}/api/storefront`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                credentials: "include",
                body: JSON.stringify({
                    signatureSectionIds: signatureIds,
                    newArrivalsSectionIds: newArrivalIds,
                    exploreCenterId: exploreCenterId || null,
                    navbarSpotlightId: navbarSpotlightId || null,
                }),
            })
            const data = await res.json()
            if (!res.ok || !data.success) {
                setMessage({ type: "error", text: data.message || "Failed to save changes." })
                return
            }
            setMessage({ type: "success", text: "Storefront placement saved." })
        } catch {
            setMessage({ type: "error", text: "Error saving storefront placement." })
        } finally {
            setSaving(false)
        }
    }

    const getImgSrc = (url: string) => {
        if (!url) return "/images/logo.webp"
        if (url.startsWith("http")) return url
        return `${API_URL}${url}`
    }

    if (loading) {
        return (
            <div className="flex min-h-[60vh] items-center justify-center bg-[#09090b] text-zinc-400">
                <Loader2 className="h-6 w-6 animate-spin text-[#D4AF37]" />
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-[#09090b] p-5 text-zinc-100 sm:p-8">
            <div className="mx-auto max-w-6xl space-y-6">
                <div className="flex flex-col justify-between gap-4 border-b border-zinc-800 pb-5 sm:flex-row sm:items-center">
                    <div>
                        <p className="text-[11px] uppercase tracking-[0.22em] text-[#D4AF37]">Website Merchandising</p>
                        <h1 className="mt-1 font-serif text-2xl font-semibold text-white sm:text-3xl">Storefront Placement</h1>
                        <p className="mt-1 text-xs text-zinc-400">Check the perfumes you want to display in each storefront section.</p>
                    </div>
                    <button type="button" onClick={handleSave} disabled={saving} className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[#D4AF37] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-black transition hover:bg-[#e0be53] disabled:opacity-50">
                        {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
                        <span>{saving ? "Saving..." : "Save Storefront"}</span>
                    </button>
                </div>

                {message && (
                    <div className={`rounded-lg border px-4 py-3 text-xs ${message.type === "success" ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-300" : "border-red-500/30 bg-red-500/10 text-red-300"}`}>
                        <p>{message.text}</p>
                    </div>
                )}

                <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                    <div className="rounded-xl border border-zinc-800 bg-[#121215] p-5">
                        <div className="mb-4 flex items-center justify-between">
                            <div>
                                <h2 className="font-serif text-lg text-white">Homepage — Signature Extraits</h2>
                                <p className="text-xs text-zinc-400">Select up to 4 perfumes from all fragrances.</p>
                            </div>
                            <span className="rounded-md border border-[#D4AF37]/30 bg-[#D4AF37]/10 px-2.5 py-1 text-xs font-medium text-[#D4AF37]">{signatureIds.length} / 4</span>
                        </div>

                        <div className={scrollClass}>
                            {fragrances.map((item) => {
                                const checked = signatureIds.includes(item._id)
                                return (
                                    <div key={item._id} onClick={() => toggleItem(item._id, signatureIds, setSignatureIds)} className={`flex cursor-pointer items-center justify-between gap-3 rounded-lg border p-3 transition ${checked ? "border-[#D4AF37] bg-[#D4AF37]/10" : "border-zinc-800 bg-[#09090b] hover:border-zinc-700"}`}>
                                        <div className="flex min-w-0 items-center gap-3">
                                            <span className={`flex h-5 w-5 shrink-0 items-center justify-center rounded border ${checked ? "border-[#D4AF37] bg-[#D4AF37] text-black" : "border-zinc-600 bg-transparent"}`}>
                                                {checked && <Check className="h-3.5 w-3.5" />}
                                            </span>
                                            <img src={getImgSrc(item.imageURL)} alt={item.name} className="h-10 w-10 shrink-0 rounded-md border border-zinc-800 object-cover" />
                                            <div className="min-w-0">
                                                <p className="truncate text-sm font-medium text-white">{item.name}</p>
                                                <p className="truncate text-[11px] text-zinc-400">{item.category} · {item.volumeML}ml · PKR {item.price}</p>
                                            </div>
                                        </div>
                                        <span className="shrink-0 text-[11px] text-zinc-400">{item.inStock ? "In Stock" : "Out"}</span>
                                    </div>
                                )
                            })}
                        </div>
                    </div>

                    <div className="rounded-xl border border-zinc-800 bg-[#121215] p-5">
                        <div className="mb-4 flex items-center justify-between">
                            <div>
                                <h2 className="font-serif text-lg text-white">Homepage — New Arrivals</h2>
                                <p className="text-xs text-zinc-400">Select up to 4 perfumes from all fragrances.</p>
                            </div>
                            <span className="rounded-md border border-[#D4AF37]/30 bg-[#D4AF37]/10 px-2.5 py-1 text-xs font-medium text-[#D4AF37]">{newArrivalIds.length} / 4</span>
                        </div>

                        <div className={scrollClass}>
                            {fragrances.map((item) => {
                                const checked = newArrivalIds.includes(item._id)
                                return (
                                    <div key={item._id} onClick={() => toggleItem(item._id, newArrivalIds, setNewArrivalIds)} className={`flex cursor-pointer items-center justify-between gap-3 rounded-lg border p-3 transition ${checked ? "border-[#D4AF37] bg-[#D4AF37]/10" : "border-zinc-800 bg-[#09090b] hover:border-zinc-700"}`}>
                                        <div className="flex min-w-0 items-center gap-3">
                                            <span className={`flex h-5 w-5 shrink-0 items-center justify-center rounded border ${checked ? "border-[#D4AF37] bg-[#D4AF37] text-black" : "border-zinc-600 bg-transparent"}`}>
                                                {checked && <Check className="h-3.5 w-3.5" />}
                                            </span>
                                            <img src={getImgSrc(item.imageURL)} alt={item.name} className="h-10 w-10 shrink-0 rounded-md border border-zinc-800 object-cover" />
                                            <div className="min-w-0">
                                                <p className="truncate text-sm font-medium text-white">{item.name}</p>
                                                <p className="truncate text-[11px] text-zinc-400">{item.category} · {item.volumeML}ml · PKR {item.price}</p>
                                            </div>
                                        </div>
                                        <span className="shrink-0 text-[11px] text-zinc-400">{item.inStock ? "In Stock" : "Out"}</span>
                                    </div>
                                )
                            })}
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                    <div className="rounded-xl border border-zinc-800 bg-[#121215] p-5">
                        <div className="mb-3 flex items-center gap-2">
                            <Sparkles className="h-4 w-4 text-[#D4AF37]" />
                            <h2 className="font-serif text-lg text-white">Explore Extraits — Center Spotlight</h2>
                        </div>
                        <p className="mb-4 text-xs text-zinc-400">Pick 1 perfume for the center bottle frame.</p>
                        <select value={exploreCenterId} onChange={(e) => setExploreCenterId(e.target.value)} className="w-full rounded-lg border border-zinc-800 bg-[#09090b] px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#D4AF37]">
                            <option value="">Auto (First fragrance)</option>
                            {fragrances.map((item) => (
                                <option key={item._id} value={item._id}>{item.name} — {item.category} (PKR {item.price})</option>
                            ))}
                        </select>
                    </div>

                    <div className="rounded-xl border border-zinc-800 bg-[#121215] p-5">
                        <div className="mb-3 flex items-center gap-2">
                            <Sparkles className="h-4 w-4 text-[#D4AF37]" />
                            <h2 className="font-serif text-lg text-white">Navbar Dropdown — Featured Card</h2>
                        </div>
                        <p className="mb-4 text-xs text-zinc-400">Pick 1 perfume for the Fragrances dropdown card.</p>
                        <select value={navbarSpotlightId} onChange={(e) => setNavbarSpotlightId(e.target.value)} className="w-full rounded-lg border border-zinc-800 bg-[#09090b] px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#D4AF37]">
                            <option value="">Auto (Featured fragrance)</option>
                            {fragrances.map((item) => (
                                <option key={item._id} value={item._id}>{item.name} — {item.category} (PKR {item.price})</option>
                            ))}
                        </select>
                    </div>
                </div>
            </div>
        </div>
    )
}