"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import { ArrowUpRight, FlaskConical, Layers, Search, Sparkles } from "lucide-react";

const apiURL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4800";

interface FragranceRecord {
    _id: string;
    name: string;
    slug: string;
    category: string;
    costPrice?: number;
    price: number;
    volumeML: number;
    description: string;
    imageURL: string;
    inStock: boolean;
    featured: boolean;
}

interface FragrancesResponse {
    success: boolean;
    fragrances: FragranceRecord[];
}

const formatPKR = (amount: number) => `PKR ${new Intl.NumberFormat("en-PK", { maximumFractionDigits: 0 }).format(Math.round(amount || 0))}`;

const fetchFragrances = async (): Promise<FragrancesResponse> => {
    const response = await fetch(`${apiURL}/api/fragrances`, { method: "GET", credentials: "include" });
    const data = await response.json();
    if (!response.ok) throw new Error(data.message || "Failed to load fragrances");
    return data;
};

export default function CollectionsAndFormulasPage() {
    const [selectedCategory, setSelectedCategory] = useState<string>("All");
    const [searchQuery, setSearchQuery] = useState<string>("");

    const { data, isLoading, isError, error } = useQuery<FragrancesResponse>({
        queryKey: ["fragrances"],
        queryFn: fetchFragrances,
    });

    const fragrances = data?.fragrances ?? [];

    const collections = useMemo(() => {
        const grouped = new Map<string, FragranceRecord[]>();

        for (const item of fragrances) {
            const cat = item.category || "Uncategorized";
            const current = grouped.get(cat) || [];
            current.push(item);
            grouped.set(cat, current);
        }

        return Array.from(grouped.entries())
            .map(([category, items]) => {
                const count = items.length;
                const avgSell = items.reduce((acc, f) => acc + (Number(f.price) || 0), 0) / Math.max(1, count);
                const avgCost = items.reduce((acc, f) => acc + (Number(f.costPrice) || 0), 0) / Math.max(1, count);
                const avgProfit = avgSell - avgCost;
                const inStockCount = items.filter((f) => f.inStock).length;

                return { category, count, avgSell, avgCost, avgProfit, inStockCount };
            })
            .sort((a, b) => b.count - a.count);
    }, [fragrances]);

    const filteredItems = useMemo(() => {
        const q = searchQuery.trim().toLowerCase();
        return fragrances.filter((item) => {
            const matchesCat = selectedCategory === "All" || (item.category || "Uncategorized") === selectedCategory;
            if (!matchesCat) return false;
            if (!q) return true;

            return item.name.toLowerCase().includes(q) || item.category.toLowerCase().includes(q) || item.description.toLowerCase().includes(q);
        });
    }, [fragrances, selectedCategory, searchQuery]);

    return (
        <div className="space-y-6 text-zinc-100">
            {/* Header */}
            <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-semibold tracking-tight text-white">Collections &amp; Formulas</h1>
                    <p className="mt-1 text-xs text-zinc-400">Collection pricing breakdown, cost vs. selling margin, and formula profiles.</p>
                </div>

                <Link href="/dashboard/fragrance" className="inline-flex items-center gap-1.5 rounded-lg bg-[#D4AF37] px-4 py-2 text-xs font-semibold text-zinc-950 transition-colors hover:bg-[#e0bc46]"><Sparkles className="h-3.5 w-3.5" /> Open Catalog</Link>
            </div>

            {/* Error State */}
            {isError && (
                <div className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-xs text-red-300">{error instanceof Error ? error.message : "Failed to load collections."}</div>
            )}

            {/* Collection Cards */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {isLoading ? (
                    <div className="col-span-full rounded-xl border border-zinc-800 bg-[#121215] p-6 text-center text-xs text-zinc-500">Loading collections...</div>
                ) : collections.length === 0 ? (
                    <div className="col-span-full rounded-xl border border-zinc-800 bg-[#121215] p-6 text-center text-xs text-zinc-500">No collections found yet.</div>
                ) : (
                    collections.map((col) => {
                        const isSelected = selectedCategory === col.category;

                        return (
                            <button
                                key={col.category}
                                type="button"
                                onClick={() => setSelectedCategory(isSelected ? "All" : col.category)}
                                className={`cursor-pointer rounded-xl border p-4 text-left transition-colors ${isSelected ? "border-[#D4AF37] bg-[#16161a]" : "border-zinc-800 bg-[#121215] hover:border-zinc-700"}`}
                            >
                                <div className="flex items-center justify-between text-xs text-zinc-400">
                                    <span className="font-medium text-white">{col.category}</span>
                                    <Layers className="h-4 w-4 text-zinc-500" />
                                </div>
                                <p className="mt-2.5 text-xl font-semibold text-white">{col.count} {col.count === 1 ? "Edition" : "Editions"}</p>
                                <p className="mt-1 text-[11px] text-zinc-400">Avg Sell: {formatPKR(col.avgSell)} · Cost: {formatPKR(col.avgCost)}</p>
                                <p className="mt-1 text-[11px] text-emerald-400">Avg Profit/Bottle: {formatPKR(col.avgProfit)} · {col.inStockCount} in stock</p>
                            </button>
                        );
                    })
                )}
            </div>

            {/* Filter & Search Bar */}
            <div className="flex flex-col gap-3 rounded-xl border border-zinc-800 bg-[#121215] p-4 md:flex-row md:items-center md:justify-between">
                <div className="flex flex-wrap items-center gap-1.5">
                    <button type="button" onClick={() => setSelectedCategory("All")} className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${selectedCategory === "All" ? "bg-[#D4AF37] text-zinc-950" : "border border-zinc-800 bg-[#09090b] text-zinc-400 hover:text-white"}`}>All Collections</button>
                    {collections.map((col) => (
                        <button key={col.category} type="button" onClick={() => setSelectedCategory(col.category)} className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${selectedCategory === col.category ? "bg-[#D4AF37] text-zinc-950" : "border border-zinc-800 bg-[#09090b] text-zinc-400 hover:text-white"}`}>{col.category}</button>
                    ))}
                </div>

                <div className="relative w-full md:w-72">
                    <Search className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-zinc-500" />
                    <input type="text" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder="Search formula, notes, collection..." className="w-full rounded-lg border border-zinc-800 bg-[#09090b] py-2 pr-3 pl-8 text-xs text-white placeholder:text-zinc-500 focus:border-[#D4AF37] focus:outline-none" />
                </div>
            </div>

            {/* Formulas & Margin Breakdown Table */}
            <div className="overflow-hidden rounded-xl border border-zinc-800 bg-[#121215]">
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs">
                        <thead className="border-b border-zinc-800 bg-[#09090b]/70 text-zinc-400">
                            <tr>
                                <th className="px-4 py-3 font-medium">Fragrance</th>
                                <th className="px-4 py-3 font-medium">Collection</th>
                                <th className="px-4 py-3 font-medium">Volume</th>
                                <th className="px-4 py-3 font-medium">Cost</th>
                                <th className="px-4 py-3 font-medium">Price</th>
                                <th className="px-4 py-3 font-medium">Unit Profit</th>
                                <th className="px-4 py-3 font-medium">Status</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-zinc-800/80">
                            {isLoading ? (
                                <tr><td colSpan={7} className="px-4 py-10 text-center text-zinc-500">Loading formulas...</td></tr>
                            ) : filteredItems.length === 0 ? (
                                <tr><td colSpan={7} className="px-4 py-10 text-center text-zinc-500">No matching fragrances found.</td></tr>
                            ) : (
                                filteredItems.map((item) => {
                                    const cost = Number(item.costPrice) || 0;
                                    const sell = Number(item.price) || 0;
                                    const unitProfit = sell - cost;

                                    return (
                                        <tr key={item._id} className="transition-colors hover:bg-zinc-900/50">
                                            <td className="px-4 py-3.5">
                                                <div className="flex items-center gap-3">
                                                    <img src={`${apiURL}${item.imageURL}`} alt={item.name} className="h-9 w-9 shrink-0 rounded-lg border border-zinc-800 object-cover" />
                                                    <div>
                                                        <div className="font-medium text-white">{item.name}</div>
                                                        <div className="line-clamp-1 max-w-xs text-[11px] text-zinc-500">{item.description}</div>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-4 py-3.5 text-zinc-300">{item.category}</td>
                                            <td className="px-4 py-3.5 text-zinc-300">{item.volumeML} ml</td>
                                            <td className="px-4 py-3.5 text-zinc-400">{formatPKR(cost)}</td>
                                            <td className="px-4 py-3.5 font-medium text-white">{formatPKR(sell)}</td>
                                            <td className="px-4 py-3.5">
                                                <span className={`font-medium ${unitProfit >= 0 ? "text-emerald-400" : "text-red-400"}`}>{formatPKR(unitProfit)}</span>
                                            </td>
                                            <td className="px-4 py-3.5">
                                                <span className={`inline-flex items-center gap-1 rounded-md border px-2 py-0.5 text-[11px] ${item.inStock ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-300" : "border-zinc-700 bg-zinc-800 text-zinc-400"}`}><FlaskConical className="h-3 w-3" /> {item.inStock ? "Ready" : "Out"}</span>
                                            </td>
                                        </tr>
                                    );
                                })
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            <div className="flex justify-end">
                <Link href="/dashboard" className="inline-flex items-center gap-1 text-xs font-medium text-[#D4AF37] hover:underline">Back to Overview <ArrowUpRight className="h-3.5 w-3.5" /></Link>
            </div>
        </div>
    );
}