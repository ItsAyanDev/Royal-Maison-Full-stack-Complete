"use client";

import { useEffect, useMemo, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { AlertTriangle, CheckCircle2, Layers, Pencil, Plus, Search, Sparkles, Trash2, X } from "lucide-react";
import AddFragranceModal from "@/app/component/dashboard/AddFragranceModal";
import EditFragranceModal from "@/app/component/dashboard/EditFragranceModal";

interface FragranceItem {
    _id: string;
    name: string;
    slug: string;
    category: string;
    price: number;
    volumeML: number;
    description: string;
    imageURL: string;
    inStock: boolean;
    featured: boolean;
}

const apiURL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4800";
const PAGE_SIZE = 6;

const fetchFragrances = async (): Promise<FragranceItem[]> => {
    const response = await fetch(`${apiURL}/api/fragrances`, { credentials: "include" });
    const data = await response.json();
    if (!response.ok) throw new Error(data.message || "Failed to load fragrances");
    if (Array.isArray(data)) return data;
    return Array.isArray(data.fragrances) ? data.fragrances : [];
};

const deleteFragranceRequest = async (id: string) => {
    const response = await fetch(`${apiURL}/api/fragrances/${id}`, {
        method: "DELETE",
        credentials: "include",
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.message || "Failed to delete fragrance");
    return data;
};

export default function FragranceCatalogPage() {
    const queryClient = useQueryClient();

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingFragrance, setEditingFragrance] = useState<FragranceItem | null>(null);
    const [fragranceToDelete, setFragranceToDelete] = useState<FragranceItem | null>(null);
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("All");
    const [currentPage, setCurrentPage] = useState(1);

    const { data: fragrancesData = [], isLoading, isError, error } = useQuery({
        queryKey: ["fragrances"],
        queryFn: fetchFragrances,
    });

    const fragrances = useMemo(() => (Array.isArray(fragrancesData) ? fragrancesData : []), [fragrancesData]);

    const stats = useMemo(() => {
        const total = fragrances.length;
        const inStockCount = fragrances.filter((f) => f.inStock).length;
        const outOfStockCount = total - inStockCount;
        const featuredCount = fragrances.filter((f) => f.featured).length;
        const uniqueCategories = new Set(fragrances.map((f) => f.category).filter(Boolean)).size;
        const avgPrice = total > 0 ? Math.round(fragrances.reduce((acc, f) => acc + (Number(f.price) || 0), 0) / total) : 0;

        return { total, inStockCount, outOfStockCount, featuredCount, uniqueCategories, avgPrice };
    }, [fragrances]);

    const deleteMutation = useMutation({
        mutationFn: deleteFragranceRequest,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["fragrances"] });
            setFragranceToDelete(null);
        },
    });

    const filteredFragrances = useMemo(() => {
        return fragrances.filter((item) => {
            const matchesCategory = selectedCategory === "All" || item.category === selectedCategory;
            const q = searchQuery.trim().toLowerCase();
            const matchesSearch = !q || item.name.toLowerCase().includes(q) || item.category.toLowerCase().includes(q);
            return matchesCategory && matchesSearch;
        });
    }, [fragrances, searchQuery, selectedCategory]);

    useEffect(() => {
        setCurrentPage(1);
    }, [searchQuery, selectedCategory]);

    const totalPages = Math.max(1, Math.ceil(filteredFragrances.length / PAGE_SIZE));
    const safePage = Math.min(currentPage, totalPages);
    const startIndex = (safePage - 1) * PAGE_SIZE;
    const paginatedFragrances = filteredFragrances.slice(startIndex, startIndex + PAGE_SIZE);

    return (
        <div className="space-y-5">
            {/* Header */}
            <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                    <h1 className="font-serif text-2xl font-semibold text-white">Fragrance &amp; Catalog</h1>
                    <p className="text-xs text-zinc-400">Manage Royal Maison editions, volume, pricing, and stock status</p>
                </div>
                <button type="button" onClick={() => setIsModalOpen(true)} className="flex cursor-pointer items-center gap-2 rounded-lg bg-[#D4AF37] px-4 py-2.5 text-sm font-semibold text-black transition-colors hover:bg-[#e2c152]"><Plus className="h-4 w-4" /> Add Fragrance</button>
            </div>

            {/* Top 4 Live Summary Cards */}
            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 xl:grid-cols-4">
                <div className="rounded-xl border border-zinc-800/90 bg-[#141418] p-4 transition-colors hover:border-[#D4AF37]/40">
                    <div className="flex items-center justify-between">
                        <span className="text-[11px] font-medium tracking-wider text-zinc-400 uppercase">Total Editions</span>
                        <Layers className="h-4 w-4 text-[#D4AF37]" />
                    </div>
                    <p className="mt-2 font-serif text-2xl font-semibold text-white">{isLoading ? "..." : stats.total}</p>
                    <p className="mt-1 text-xs text-zinc-400">Across {stats.uniqueCategories} collections</p>
                </div>

                <div className="rounded-xl border border-zinc-800/90 bg-[#141418] p-4 transition-colors hover:border-emerald-500/40">
                    <div className="flex items-center justify-between">
                        <span className="text-[11px] font-medium tracking-wider text-zinc-400 uppercase">In Stock</span>
                        <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                    </div>
                    <p className="mt-2 font-serif text-2xl font-semibold text-emerald-300">{isLoading ? "..." : stats.inStockCount}</p>
                    <p className="mt-1 text-xs text-zinc-400">Ready to dispatch from atelier</p>
                </div>

                <div className="rounded-xl border border-zinc-800/90 bg-[#141418] p-4 transition-colors hover:border-[#D4AF37]/40">
                    <div className="flex items-center justify-between">
                        <span className="text-[11px] font-medium tracking-wider text-zinc-400 uppercase">Featured Spotlight</span>
                        <Sparkles className="h-4 w-4 text-[#D4AF37]" />
                    </div>
                    <p className="mt-2 font-serif text-2xl font-semibold text-[#D4AF37]">{isLoading ? "..." : stats.featuredCount}</p>
                    <p className="mt-1 text-xs text-zinc-400">Highlighted house signatures</p>
                </div>

                <div className="rounded-xl border border-zinc-800/90 bg-[#141418] p-4 transition-colors hover:border-amber-500/40">
                    <div className="flex items-center justify-between">
                        <span className="text-[11px] font-medium tracking-wider text-zinc-400 uppercase">Avg. Edition Price</span>
                        <AlertTriangle className="h-4 w-4 text-amber-400" />
                    </div>
                    <p className="mt-2 font-serif text-2xl font-semibold text-white">{isLoading ? "..." : `PKR ${stats.avgPrice.toLocaleString()}`}</p>
                    <p className="mt-1 text-xs text-zinc-400">{stats.outOfStockCount} currently out of stock</p>
                </div>
            </div>

            {/* Filter Bar */}
            <div className="flex flex-col gap-3 rounded-xl border border-zinc-800/90 bg-[#141418] p-3.5 sm:flex-row sm:items-center sm:justify-between">
                <div className="relative w-full sm:max-w-xs">
                    <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-zinc-500" />
                    <input type="text" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder="Search fragrances..." className="w-full rounded-lg border border-zinc-800 bg-[#0d0d10] py-2 pr-3 pl-9 text-sm text-white placeholder:text-zinc-600 focus:border-[#D4AF37] focus:outline-none" />
                </div>

                <select value={selectedCategory} onChange={(e) => setSelectedCategory(e.target.value)} className="rounded-lg border border-zinc-800 bg-[#0d0d10] px-3.5 py-2 text-sm text-white focus:border-[#D4AF37] focus:outline-none">
                    <option value="All">All Collections</option>
                    <option value="Oud Collection">Oud Collection</option>
                    <option value="Private Reserve">Private Reserve</option>
                    <option value="Signature">Signature</option>
                    <option value="Noire Collection">Noire Collection</option>
                </select>
            </div>

            {/* Catalog Table */}
            <div className="overflow-hidden rounded-xl border border-zinc-800/90 bg-[#141418]">
                <div className="overflow-x-auto">
                    <table className="w-full border-collapse text-left text-sm">
                        <thead>
                            <tr className="border-b border-zinc-800/90 bg-[#101014] text-[11px] font-medium tracking-wider text-zinc-400 uppercase">
                                <th className="px-4 py-3.5">Fragrance Name</th>
                                <th className="px-4 py-3.5">Collection / Category</th>
                                <th className="px-4 py-3.5">Volume</th>
                                <th className="px-4 py-3.5">Price</th>
                                <th className="px-4 py-3.5">Stock Status</th>
                                <th className="px-4 py-3.5 text-right">Actions</th>
                            </tr>
                        </thead>

                        <tbody className="divide-y divide-zinc-800/70">
                            {isLoading ? (
                                Array.from({ length: 4 }).map((_, idx) => (
                                    <tr key={idx}>
                                        <td colSpan={6} className="px-4 py-4">
                                            <div className="h-8 animate-pulse rounded-lg bg-zinc-800/60" />
                                        </td>
                                    </tr>
                                ))
                            ) : isError ? (
                                <tr>
                                    <td colSpan={6} className="px-4 py-6 text-center text-xs text-red-300">{error instanceof Error ? error.message : "Failed to load fragrances."}</td>
                                </tr>
                            ) : paginatedFragrances.length === 0 ? (
                                <tr>
                                    <td colSpan={6} className="px-4 py-8 text-center text-xs text-zinc-400">No fragrances found matching your filter.</td>
                                </tr>
                            ) : (
                                paginatedFragrances.map((item) => {
                                    const isRowDeleting = fragranceToDelete?._id === item._id && deleteMutation.isPending;
                                    return (
                                        <tr key={item._id} className="transition-colors hover:bg-zinc-900/50">
                                            <td className="px-4 py-3.5">
                                                <div className="flex items-center gap-3">
                                                    <img src={`${apiURL}${item.imageURL}`} alt={item.name} className="h-9 w-9 shrink-0 rounded-md border border-zinc-800 bg-[#0d0d10] object-cover" />
                                                    <span className="font-medium text-white">{item.name}</span>
                                                </div>
                                            </td>

                                            <td className="px-4 py-3.5 text-zinc-300">{item.category}</td>

                                            <td className="px-4 py-3.5 text-zinc-300">{item.volumeML} ml</td>

                                            <td className="px-4 py-3.5 font-medium text-white">PKR {item.price.toLocaleString()}</td>

                                            <td className="px-4 py-3.5">
                                                <span className={`inline-flex items-center rounded-md border px-2.5 py-0.5 text-xs font-medium ${item.inStock ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-300" : "border-zinc-700 bg-zinc-800/80 text-zinc-400"}`}>{item.inStock ? "In Stock" : "Out of Stock"}</span>
                                            </td>

                                            <td className="px-4 py-3.5 text-right">
                                                <div className="inline-flex items-center gap-2">
                                                    <button type="button" title="Edit" onClick={() => setEditingFragrance(item)} className="inline-flex cursor-pointer items-center gap-1 rounded-md border border-zinc-800 bg-[#0d0d10] px-2.5 py-1.5 text-xs text-zinc-300 transition-colors hover:border-[#D4AF37]/50 hover:text-white"><Pencil className="h-3.5 w-3.5" /> Edit</button>
                                                    <button type="button" title="Delete" disabled={isRowDeleting} onClick={() => { deleteMutation.reset(); setFragranceToDelete(item); }} className="inline-flex cursor-pointer items-center gap-1 rounded-md border border-zinc-800 bg-[#0d0d10] px-2.5 py-1.5 text-xs text-zinc-300 transition-colors hover:border-red-500/40 hover:text-red-300 disabled:opacity-50"><Trash2 className="h-3.5 w-3.5" /> {isRowDeleting ? "Deleting..." : "Delete"}</button>
                                                </div>
                                            </td>
                                        </tr>
                                    );
                                })
                            )}
                        </tbody>
                    </table>
                </div>

                {/* Pagination Footer */}
                {!isLoading && !isError && filteredFragrances.length > 0 && (
                    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-zinc-800/90 bg-[#111115] px-4 py-3 text-xs text-zinc-400">
                        <span>Showing {startIndex + 1}–{Math.min(startIndex + PAGE_SIZE, filteredFragrances.length)} of {filteredFragrances.length} Fragrances</span>

                        <div className="flex items-center gap-1.5">
                            <button type="button" disabled={safePage === 1} onClick={() => setCurrentPage((p) => Math.max(1, p - 1))} className="cursor-pointer rounded-md border border-zinc-800 bg-[#0d0d10] px-3 py-1.5 text-zinc-300 transition-colors hover:bg-zinc-800 disabled:cursor-not-allowed disabled:opacity-40">Previous</button>

                            {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => (
                                <button key={pageNum} type="button" onClick={() => setCurrentPage(pageNum)} className={`h-8 w-8 cursor-pointer rounded-md border text-xs font-medium transition-colors ${pageNum === safePage ? "border-[#D4AF37] bg-[#D4AF37] text-black" : "border-zinc-800 bg-[#0d0d10] text-zinc-300 hover:bg-zinc-800"}`}>{pageNum}</button>
                            ))}

                            <button type="button" disabled={safePage === totalPages} onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))} className="cursor-pointer rounded-md border border-zinc-800 bg-[#0d0d10] px-3 py-1.5 text-zinc-300 transition-colors hover:bg-zinc-800 disabled:cursor-not-allowed disabled:opacity-40">Next</button>
                        </div>
                    </div>
                )}
            </div>

            {/* Theme-Based Delete Confirmation Modal */}
            {fragranceToDelete && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs">
                    <div className="w-full max-w-md rounded-2xl border border-[#D4AF37]/40 bg-[#141418] p-5 text-white shadow-[0_20px_60px_rgba(0,0,0,0.85)] sm:p-6">
                        <div className="flex items-start justify-between gap-3 border-b border-zinc-800 pb-4">
                            <div className="flex items-center gap-3">
                                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-red-500/30 bg-red-500/10 text-red-400">
                                    <AlertTriangle className="h-5 w-5" />
                                </div>
                                <div>
                                    <h3 className="font-serif text-lg font-semibold text-white">Delete Fragrance</h3>
                                    <p className="text-xs text-zinc-400">This action cannot be undone</p>
                                </div>
                            </div>
                            <button type="button" onClick={() => setFragranceToDelete(null)} aria-label="Close modal" className="cursor-pointer rounded-lg border border-zinc-800 bg-[#0d0d10] p-1.5 text-zinc-400 transition-colors hover:text-white"><X className="h-4 w-4" /></button>
                        </div>

                        <div className="my-4 flex items-center gap-3 rounded-xl border border-zinc-800/90 bg-[#0d0d10] p-3">
                            <img src={`${apiURL}${fragranceToDelete.imageURL}`} alt={fragranceToDelete.name} className="h-12 w-12 shrink-0 rounded-lg border border-zinc-800 object-cover" />
                            <div className="min-w-0">
                                <p className="truncate text-sm font-semibold text-white">{fragranceToDelete.name}</p>
                                <p className="truncate text-xs text-zinc-400">{fragranceToDelete.category} • {fragranceToDelete.volumeML} ml</p>
                            </div>
                        </div>

                        <p className="text-xs leading-relaxed text-zinc-300">Are you sure you want to permanently remove <span className="font-semibold text-[#D4AF37]">{fragranceToDelete.name}</span> from the Royal Maison catalog?</p>

                        {deleteMutation.isError && (
                            <div className="mt-3 rounded-lg border border-red-500/40 bg-red-500/10 px-3 py-2 text-xs text-red-300">{deleteMutation.error instanceof Error ? deleteMutation.error.message : "Could not delete fragrance."}</div>
                        )}

                        <div className="mt-5 flex items-center justify-end gap-2.5 border-t border-zinc-800 pt-4">
                            <button type="button" onClick={() => setFragranceToDelete(null)} disabled={deleteMutation.isPending} className="cursor-pointer rounded-lg border border-zinc-800 bg-[#0d0d10] px-4 py-2 text-xs font-medium text-zinc-300 transition-colors hover:bg-zinc-800 disabled:opacity-50">Cancel</button>
                            <button type="button" onClick={() => deleteMutation.mutate(fragranceToDelete._id)} disabled={deleteMutation.isPending} className="cursor-pointer rounded-lg border border-red-500/50 bg-red-500 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-red-600 disabled:opacity-50">{deleteMutation.isPending ? "Deleting..." : "Confirm Delete"}</button>
                        </div>
                    </div>
                </div>
            )}

            {/* Add & Edit Fragrance Modals */}
            <AddFragranceModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
            <EditFragranceModal fragrance={editingFragrance} onClose={() => setEditingFragrance(null)} />
        </div>
    );
}