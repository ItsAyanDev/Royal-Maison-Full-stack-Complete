"use client";

import React, { useEffect, useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Upload, X } from "lucide-react";

export interface FragranceItem {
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

interface EditFragranceModalProps {
    fragrance: FragranceItem | null;
    onClose: () => void;
}

const apiURL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4800";

const updateFragranceRequest = async ({ id, formData }: { id: string; formData: FormData }) => {
    const response = await fetch(`${apiURL}/api/fragrances/${id}`, {
        method: "PATCH",
        credentials: "include",
        body: formData,
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.message || "Failed to update fragrance");
    return data;
};

export default function EditFragranceModal({ fragrance, onClose }: EditFragranceModalProps) {
    const queryClient = useQueryClient();

    const [name, setName] = useState("");
    const [category, setCategory] = useState("Oud Collection");
    const [costPrice, setCostPrice] = useState("");
    const [volumeML, setVolumeML] = useState("");
    const [price, setPrice] = useState("");
    const [description, setDescription] = useState("");
    const [inStock, setInStock] = useState(true);
    const [featured, setFeatured] = useState(false);
    const [imageFile, setImageFile] = useState<File | null>(null);
    const [errorMsg, setErrorMsg] = useState("");

    useEffect(() => {
        if (fragrance) {
            setName(fragrance.name || "");
            setCategory(fragrance.category || "Oud Collection");
            setCostPrice(String(fragrance.costPrice ?? 0));
            setVolumeML(String(fragrance.volumeML ?? ""));
            setPrice(String(fragrance.price ?? ""));
            setDescription(fragrance.description || "");
            setInStock(Boolean(fragrance.inStock));
            setFeatured(Boolean(fragrance.featured));
            setImageFile(null);
            setErrorMsg("");
        }
    }, [fragrance]);

    const editMutation = useMutation({
        mutationFn: updateFragranceRequest,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["fragrances"] });
            onClose();
        },
        onError: (err: unknown) => {
            setErrorMsg(err instanceof Error ? err.message : "Something went wrong");
        },
    });

    if (!fragrance) return null;

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setErrorMsg("");

        const numCostPrice = Number(costPrice);
        const numVolume = Number(volumeML);
        const numPrice = Number(price);

        if (!name.trim()) {
            setErrorMsg("Fragrance name is required.");
            return;
        }
        if (!Number.isFinite(numCostPrice) || numCostPrice < 0) {
            setErrorMsg("Cost price must be a valid non-negative number.");
            return;
        }
        if (!Number.isFinite(numVolume) || numVolume <= 0) {
            setErrorMsg("Volume (ML) must be greater than 0.");
            return;
        }
        if (!Number.isFinite(numPrice) || numPrice < 0) {
            setErrorMsg("Price must be a valid number.");
            return;
        }

        const formData = new FormData();
        formData.append("name", name.trim());
        formData.append("category", category);
        formData.append("costPrice", String(numCostPrice));
        formData.append("volumeML", String(numVolume));
        formData.append("price", String(numPrice));
        formData.append("description", description.trim());
        formData.append("inStock", String(inStock));
        formData.append("featured", String(featured));
        if (imageFile) formData.append("image", imageFile);

        editMutation.mutate({ id: fragrance._id, formData });
    };

    const previewSrc = imageFile ? URL.createObjectURL(imageFile) : `${apiURL}${fragrance.imageURL}`;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs">
            <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-[#D4AF37]/40 bg-[#141418] p-5 text-white shadow-2xl sm:p-6">
                <div className="mb-5 flex items-center justify-between border-b border-zinc-800 pb-3.5">
                    <div>
                        <h3 className="font-serif text-xl font-semibold text-white">Edit Fragrance</h3>
                        <p className="text-xs text-zinc-400">Update edition details, volume, cost, price, or availability</p>
                    </div>
                    <button type="button" onClick={onClose} aria-label="Close modal"
                        className="cursor-pointer rounded-lg border border-zinc-800 bg-[#0d0d10] p-1.5 text-zinc-400 transition-colors hover:text-white">
                        <X className="h-4 w-4" />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                    {errorMsg && (
                        <div className="rounded-lg border border-red-500/40 bg-red-500/10 px-3 py-2 text-xs text-red-300">
                            {errorMsg}
                        </div>
                    )}

                    <div>
                        <label className="mb-1.5 block text-xs font-medium text-zinc-300">Fragrance Name</label>
                        <input type="text" value={name} onChange={(e) => setName(e.target.value)}
                            className="w-full rounded-lg border border-zinc-800 bg-[#0d0d10] px-3.5 py-2 text-sm text-white focus:border-[#D4AF37] focus:outline-none" />
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div>
                            <label className="mb-1.5 block text-xs font-medium text-zinc-300">Collection</label>
                            <select value={category} onChange={(e) => setCategory(e.target.value)}
                                className="w-full rounded-lg border border-zinc-800 bg-[#0d0d10] px-3 py-2 text-sm text-white focus:border-[#D4AF37] focus:outline-none">
                                <option value="Oud Collection">Oud Collection</option>
                                <option value="Private Reserve">Private Reserve</option>
                                <option value="Signature">Signature</option>
                                <option value="Noire Collection">Noire Collection</option>
                            </select>
                        </div>

                        <div>
                            <label className="mb-1.5 block text-xs font-medium text-zinc-300">Volume (ML)</label>
                            <input type="number" min="1" value={volumeML} onChange={(e) => setVolumeML(e.target.value)}
                                className="w-full rounded-lg border border-zinc-800 bg-[#0d0d10] px-3 py-2 text-sm text-white focus:border-[#D4AF37] focus:outline-none" />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div>
                            <label className="mb-1.5 block text-xs font-medium text-zinc-300">Cost Price (PKR)</label>
                            <input type="number" min="0" value={costPrice} onChange={(e) => setCostPrice(e.target.value)}
                                className="w-full rounded-lg border border-zinc-800 bg-[#0d0d10] px-3 py-2 text-sm text-white focus:border-[#D4AF37] focus:outline-none" />
                        </div>

                        <div>
                            <label className="mb-1.5 block text-xs font-medium text-zinc-300">Selling Price (PKR)</label>
                            <input type="number" min="0" value={price} onChange={(e) => setPrice(e.target.value)}
                                className="w-full rounded-lg border border-zinc-800 bg-[#0d0d10] px-3 py-2 text-sm text-white focus:border-[#D4AF37] focus:outline-none" />
                        </div>
                    </div>

                    <div>
                        <label className="mb-1.5 block text-xs font-medium text-zinc-300">Description</label>
                        <textarea rows={3} value={description} onChange={(e) => setDescription(e.target.value)}
                            className="w-full rounded-lg border border-zinc-800 bg-[#0d0d10] px-3.5 py-2 text-sm text-white focus:border-[#D4AF37] focus:outline-none" />
                    </div>

                    <div className="flex items-center gap-3 rounded-xl border border-zinc-800 bg-[#0d0d10] p-3">
                        <img src={previewSrc} alt={name} className="h-14 w-14 shrink-0 rounded-lg border border-zinc-800 object-cover" />
                        <label className="flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-lg border border-dashed border-zinc-700 px-3 py-2.5 text-xs text-zinc-300 transition-colors hover:border-[#D4AF37] hover:text-white">
                            <Upload className="h-4 w-4 text-[#D4AF37]" />
                            <span className="truncate">{imageFile ? imageFile.name : "Replace Image (Optional)"}</span>
                            <input type="file" accept="image/*" onChange={(e) => setImageFile(e.target.files?.[0] || null)} className="hidden" />
                        </label>
                    </div>

                    <div className="flex flex-wrap items-center gap-6 pt-1">
                        <label className="flex cursor-pointer items-center gap-2 text-xs text-zinc-300">
                            <input type="checkbox" checked={inStock} onChange={(e) => setInStock(e.target.checked)} className="h-4 w-4 accent-[#D4AF37]" />
                            In Stock
                        </label>

                        <label className="flex cursor-pointer items-center gap-2 text-xs text-zinc-300">
                            <input type="checkbox" checked={featured} onChange={(e) => setFeatured(e.target.checked)} className="h-4 w-4 accent-[#D4AF37]" />
                            Featured Edition
                        </label>
                    </div>

                    <div className="flex items-center justify-end gap-2.5 border-t border-zinc-800 pt-4">
                        <button type="button" onClick={onClose}
                            className="cursor-pointer rounded-lg border border-zinc-800 bg-[#0d0d10] px-4 py-2 text-xs font-medium text-zinc-300 transition-colors hover:bg-zinc-800">
                            Cancel
                        </button>
                        <button type="submit" disabled={editMutation.isPending}
                            className="cursor-pointer rounded-lg bg-[#D4AF37] px-4 py-2 text-xs font-semibold text-black transition-colors hover:bg-[#e2c152] disabled:opacity-50">
                            {editMutation.isPending ? "Saving..." : "Save Changes"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}