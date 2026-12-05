"use client";

import React, { useMemo, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { AlertTriangle, CheckCircle2, Layers, Package, Search } from "lucide-react";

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
    if (!response.ok) throw new Error(data.message || "Failed to load stock catalog");
    return data;
};

const toggleFragranceStockRequest = async ({ id, inStock }: { id: string; inStock: boolean }) => {
    const response = await fetch(`${apiURL}/api/fragrances/${id}`, {
        method: "PATCH",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ inStock }),
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.message || "Failed to update stock status");
    return data;
};

export default function StockAndIngredientsPage() {
    const queryClient = useQueryClient();

    const [stockFilter, setStockFilter] = useState<"All" | "InStock" | "OutOfStock">("All");
    const [searchQuery, setSearchQuery] = useState("");
    const [updatingId, setUpdatingId] = useState<string | null>(null);

    const { data, isLoading, isError, error } = useQuery<FragrancesResponse>({
        queryKey: ["fragrances"],
        queryFn: fetchFragrances,
    });

    const stockMutation = useMutation({
        mutationFn: toggleFragranceStockRequest,
        onMutate: ({ id }) => {
            setUpdatingId(id);
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["fragrances"] });
            queryClient.invalidateQueries({ queryKey: ["dashboard-overview"] });
        },
        onSettled: () => {
            setUpdatingId(null);
        },
    });

    const fragrances = useMemo(() => {
        if (Array.isArray(data)) return data as unknown as FragranceRecord[];
        return data?.fragrances ?? [];
    }, [data]);

    const summary = useMemo(() => {
        const total = fragrances.length;
        const inStockCount = fragrances.filter((f) => f.inStock).length;
        const outOfStockCount = fragrances.filter((f) => !f.inStock).length;
        const totalCostValue = fragrances.reduce((sum, f) => sum + (Number(f.costPrice) || 0), 0);

        return { total, inStockCount, outOfStockCount, totalCostValue };
    }, [fragrances]);

    const filteredFragrances = useMemo(() => {
        const q = searchQuery.trim().toLowerCase();
        return fragrances.filter((item) => {
            if (stockFilter === "InStock" && !item.inStock) return false;
            if (stockFilter === "OutOfStock" && item.inStock) return false;
            if (!q) return true;

            return item.name.toLowerCase().includes(q) || item.category.toLowerCase().includes(q) || `${item.volumeML}ml`.includes(q);
        });
    }, [fragrances, stockFilter, searchQuery]);

    return (
        <div className="space-y-6 text-zinc-100">
            {/* Header */}
            <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-semibold tracking-tight text-white">Stock &amp; Ingredients</h1>
                    <p className="mt-1 text-xs text-zinc-400">Monitor bottle availability, flag out-of-stock editions, and review unit cost exposure.</p>
                </div>
            </div>

            {/* Summary Strip */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <div className="rounded-xl border border-zinc-800 bg-[#121215] p-4">
                    <div className="flex items-center justify-between text-xs text-zinc-400"><span>Tracked Editions</span><Package className="h-4 w-4 text-zinc-500" /></div>
                    <p className="mt-2 text-xl font-semibold text-white">{isLoading ? "—" : summary.total}</p>
                </div>

                <div className="rounded-xl border border-zinc-800 bg-[#121215] p-4">
                    <div className="flex items-center justify-between text-xs text-zinc-400"><span>In Stock</span><CheckCircle2 className="h-4 w-4 text-zinc-500" /></div>
                    <p className="mt-2 text-xl font-semibold text-emerald-400">{isLoading ? "—" : summary.inStockCount}</p>
                </div>

                <div className="rounded-xl border border-zinc-800 bg-[#121215] p-4">
                    <div className="flex items-center justify-between text-xs text-zinc-400"><span>Out of Stock</span><AlertTriangle className="h-4 w-4 text-zinc-500" /></div>
                    <p className="mt-2 text-xl font-semibold text-amber-400">{isLoading ? "—" : summary.outOfStockCount}</p>
                </div>

                <div className="rounded-xl border border-zinc-800 bg-[#121215] p-4">
                    <div className="flex items-center justify-between text-xs text-zinc-400"><span>Unit Cost Sum</span><Layers className="h-4 w-4 text-zinc-500" /></div>
                    <p className="mt-2 text-xl font-semibold text-white">{isLoading ? "—" : formatPKR(summary.totalCostValue)}</p>
                </div>
            </div>

            {/* Filter & Search */}
            <div className="flex flex-col gap-3 rounded-xl border border-zinc-800 bg-[#121215] p-4 md:flex-row md:items-center md:justify-between">
                <div className="flex items-center gap-1.5">
                    <button type="button" onClick={() => setStockFilter("All")} className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${stockFilter === "All" ? "bg-[#D4AF37] text-zinc-950" : "border border-zinc-800 bg-[#09090b] text-zinc-400 hover:text-white"}`}>All ({summary.total})</button>
                    <button type="button" onClick={() => setStockFilter("InStock")} className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${stockFilter === "InStock" ? "bg-[#D4AF37] text-zinc-950" : "border border-zinc-800 bg-[#09090b] text-zinc-400 hover:text-white"}`}>In Stock ({summary.inStockCount})</button>
                    <button type="button" onClick={() => setStockFilter("OutOfStock")} className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${stockFilter === "OutOfStock" ? "bg-[#D4AF37] text-zinc-950" : "border border-zinc-800 bg-[#09090b] text-zinc-400 hover:text-white"}`}>Out of Stock ({summary.outOfStockCount})</button>
                </div>

                <div className="relative w-full md:w-72">
                    <Search className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-zinc-500" />
                    <input type="text" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder="Search perfume, collection, ml..." className="w-full rounded-lg border border-zinc-800 bg-[#09090b] py-2 pr-3 pl-8 text-xs text-white placeholder:text-zinc-500 focus:border-[#D4AF37] focus:outline-none" />
                </div>
            </div>

            {/* Error State */}
            {(isError || stockMutation.isError) && (
                <div className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-xs text-red-300">{error instanceof Error ? error.message : stockMutation.error instanceof Error ? stockMutation.error.message : "Failed to update stock."}</div>
            )}

            {/* Stock Table */}
            <div className="overflow-hidden rounded-xl border border-zinc-800 bg-[#121215]">
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs">
                        <thead className="border-b border-zinc-800 bg-[#09090b]/70 text-zinc-400">
                            <tr>
                                <th className="px-4 py-3 font-medium">Fragrance</th>
                                <th className="px-4 py-3 font-medium">Collection</th>
                                <th className="px-4 py-3 font-medium">Size</th>
                                <th className="px-4 py-3 font-medium">Cost Price</th>
                                <th className="px-4 py-3 font-medium">Availability</th>
                                <th className="px-4 py-3 text-right font-medium">Stock Action</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-zinc-800/80">
                            {isLoading ? (
                                <tr><td colSpan={6} className="px-4 py-10 text-center text-zinc-500">Loading stock status...</td></tr>
                            ) : filteredFragrances.length === 0 ? (
                                <tr><td colSpan={6} className="px-4 py-10 text-center text-zinc-500">No items match the selected stock filter.</td></tr>
                            ) : (
                                filteredFragrances.map((item) => {
                                    const isBusy = updatingId === item._id && stockMutation.isPending;

                                    return (
                                        <tr key={item._id} className="transition-colors hover:bg-zinc-900/50">
                                            <td className="px-4 py-3.5">
                                                <div className="flex items-center gap-3">
                                                    <img src={`${apiURL}${item.imageURL}`} alt={item.name} className="h-9 w-9 shrink-0 rounded-lg border border-zinc-800 object-cover" />
                                                    <div>
                                                        <div className="font-medium text-white">{item.name}</div>
                                                        <div className="text-[11px] text-zinc-500">Sell: {formatPKR(item.price)}</div>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-4 py-3.5 text-zinc-300">{item.category}</td>
                                            <td className="px-4 py-3.5 text-zinc-300">{item.volumeML} ml</td>
                                            <td className="px-4 py-3.5 text-zinc-300">{formatPKR(Number(item.costPrice) || 0)}</td>
                                            <td className="px-4 py-3.5">
                                                <span className={`inline-flex items-center gap-1.5 rounded-md border px-2 py-0.5 text-[11px] font-medium ${item.inStock ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-300" : "border-amber-500/30 bg-amber-500/10 text-amber-300"}`}>{item.inStock ? "In Stock" : "Out of Stock"}</span>
                                            </td>
                                            <td className="px-4 py-3.5 text-right">
                                                <button type="button" disabled={isBusy} onClick={() => stockMutation.mutate({ id: item._id, inStock: !item.inStock })} className="cursor-pointer rounded-lg border border-zinc-800 bg-[#09090b] px-3 py-1.5 text-xs font-medium text-zinc-200 transition-colors hover:border-[#D4AF37] hover:text-white disabled:opacity-50">{isBusy ? "Updating..." : item.inStock ? "Mark Out of Stock" : "Mark In Stock"}</button>
                                            </td>
                                        </tr>
                                    );
                                })
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}