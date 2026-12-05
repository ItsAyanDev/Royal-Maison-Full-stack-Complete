"use client";

import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { X, Sparkles, Upload } from "lucide-react";

interface AddFragranceModalProps {
    isOpen: boolean;
    onClose: () => void;
}

const createFragrance = async (formData: FormData) => {
    const apiURL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4800";
    const response = await fetch(`${apiURL}/api/fragrances`, {
        method: "POST",
        credentials: "include",
        body: formData,
    });

    const data = await response.json();
    if (!response.ok) throw new Error(data.message || "Failed to add fragrance");
    return data;
};

export default function AddFragranceModal({ isOpen, onClose }: AddFragranceModalProps) {
    const queryClient = useQueryClient();

    const [name, setName] = useState("");
    const [slug, setSlug] = useState("");
    const [slugEdited, setSlugEdited] = useState(false);
    const [category, setCategory] = useState("Oud Collection");
    const [costPrice, setCostPrice] = useState("");
    const [price, setPrice] = useState("");
    const [volumeML, setVolumeML] = useState("100");
    const [description, setDescription] = useState("");
    const [imageFile, setImageFile] = useState<File | null>(null);
    const [inStock, setInStock] = useState(true);
    const [featured, setFeatured] = useState(false);
    const [formError, setFormError] = useState("");

    const resetForm = () => {
        setName("");
        setSlug("");
        setSlugEdited(false);
        setCategory("Oud Collection");
        setCostPrice("");
        setPrice("");
        setVolumeML("100");
        setDescription("");
        setImageFile(null);
        setInStock(true);
        setFeatured(false);
        setFormError("");
    };

    const handleClose = () => {
        resetForm();
        onClose();
    };

    const addMutation = useMutation({
        mutationFn: createFragrance,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["fragrances"] });
            resetForm();
            onClose();
        },
    });

    if (!isOpen) return null;

    const handleNameChange = (value: string) => {
        setName(value);
        if (!slugEdited) {
            const generatedSlug = value.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
            setSlug(generatedSlug);
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setFormError("");

        if (!name.trim() || !slug.trim() || !category.trim() || !costPrice || !price || !volumeML || !description.trim() || !imageFile) {
            setFormError("Please fill all required fields and select a perfume image.");
            return;
        }

        const numCostPrice = Number(costPrice);
        const numPrice = Number(price);
        const numVolume = Number(volumeML);

        if (!Number.isFinite(numCostPrice) || numCostPrice < 0) {
            setFormError("Cost price must be a valid non-negative number.");
            return;
        }

        if (!Number.isFinite(numPrice) || numPrice < 0) {
            setFormError("Selling price must be a valid non-negative number.");
            return;
        }

        if (!Number.isFinite(numVolume) || numVolume <= 0) {
            setFormError("Volume (ml) must be greater than 0.");
            return;
        }

        const payload = new FormData();
        payload.append("name", name.trim());
        payload.append("slug", slug.trim().toLowerCase());
        payload.append("category", category.trim());
        payload.append("costPrice", String(numCostPrice));
        payload.append("price", String(numPrice));
        payload.append("volumeML", String(numVolume));
        payload.append("description", description.trim());
        payload.append("inStock", String(inStock));
        payload.append("featured", String(featured));
        payload.append("image", imageFile);

        addMutation.mutate(payload);
    };

    const visibleError = formError || (addMutation.error instanceof Error ? addMutation.error.message : "");

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs">
            <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#D4AF37]/40 bg-[#141418] p-6 text-zinc-100 shadow-2xl">
                {/* Modal Header */}
                <div className="flex items-start justify-between border-b border-zinc-800 pb-4">
                    <div>
                        <h2 className="flex items-center gap-2 font-serif text-2xl font-semibold text-white">
                            <Sparkles className="h-5 w-5 text-[#D4AF37]" /> Add New Fragrance
                        </h2>
                        <p className="mt-1 text-xs text-zinc-400">Add a new edition to the Royal Maison catalog</p>
                    </div>
                    <button type="button" onClick={handleClose} className="rounded-lg p-1.5 text-zinc-400 transition-colors hover:bg-zinc-800 hover:text-white">
                        <X className="h-5 w-5" />
                    </button>
                </div>

                {/* Error Banner */}
                {visibleError && (
                    <div className="mt-4 rounded-lg border border-red-500/40 bg-red-500/10 px-4 py-2.5 text-xs text-red-300">{visibleError}</div>
                )}

                {/* Form */}
                <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                    {/* Row 1: Name & Slug */}
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div>
                            <label className="mb-1.5 block text-xs font-medium text-zinc-300">Fragrance Name *</label>
                            <input type="text" value={name} onChange={(e) => handleNameChange(e.target.value)} placeholder="e.g., Sultan Oud Royale"
                                className="w-full rounded-lg border border-zinc-800 bg-[#0d0d10] px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-600 focus:border-[#D4AF37] focus:outline-none" />
                        </div>

                        <div>
                            <label className="mb-1.5 block text-xs font-medium text-zinc-300">Slug (Unique URL) *</label>
                            <input type="text" value={slug} placeholder="e.g., sultan-oud-royale" onChange={(e) => { setSlugEdited(true); setSlug(e.target.value); }}
                                className="w-full rounded-lg border border-zinc-800 bg-[#0d0d10] px-3.5 py-2.5 text-sm text-zinc-300 placeholder:text-zinc-600 focus:border-[#D4AF37] focus:outline-none" />
                        </div>
                    </div>

                    {/* Row 2: Category, Cost Price, Selling Price & Volume */}
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                        <div>
                            <label className="mb-1.5 block text-xs font-medium text-zinc-300">Category *</label>
                            <select value={category} onChange={(e) => setCategory(e.target.value)}
                                className="w-full rounded-lg border border-zinc-800 bg-[#0d0d10] px-3.5 py-2.5 text-sm text-white focus:border-[#D4AF37] focus:outline-none">
                                <option value="Oud Collection">Oud Collection</option>
                                <option value="Private Reserve">Private Reserve</option>
                                <option value="Signature">Signature</option>
                                <option value="Noire Collection">Noire Collection</option>
                            </select>
                        </div>

                        <div>
                            <label className="mb-1.5 block text-xs font-medium text-zinc-300">Cost Price (PKR) *</label>
                            <input type="number" min={0} value={costPrice} onChange={(e) => setCostPrice(e.target.value)} placeholder="e.g., 10000"
                                className="w-full rounded-lg border border-zinc-800 bg-[#0d0d10] px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-600 focus:border-[#D4AF37] focus:outline-none" />
                        </div>

                        <div>
                            <label className="mb-1.5 block text-xs font-medium text-zinc-300">Selling Price (PKR) *</label>
                            <input type="number" min={0} value={price} onChange={(e) => setPrice(e.target.value)} placeholder="e.g., 14000"
                                className="w-full rounded-lg border border-zinc-800 bg-[#0d0d10] px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-600 focus:border-[#D4AF37] focus:outline-none" />
                        </div>

                        <div>
                            <label className="mb-1.5 block text-xs font-medium text-zinc-300">Volume (ml) *</label>
                            <input type="number" min={1} value={volumeML} onChange={(e) => setVolumeML(e.target.value)} placeholder="e.g., 100"
                                className="w-full rounded-lg border border-zinc-800 bg-[#0d0d10] px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-600 focus:border-[#D4AF37] focus:outline-none" />
                        </div>
                    </div>

                    {/* Row 3: Perfume Image */}
                    <div>
                        <label className="mb-1.5 block text-xs font-medium text-zinc-300">Perfume Image *</label>
                        <label className="flex cursor-pointer items-center justify-between gap-2 rounded-lg border border-zinc-800 bg-[#0d0d10] px-3.5 py-2.5 text-sm text-zinc-300 transition-colors hover:border-[#D4AF37]/60">
                            <span className="truncate text-xs text-zinc-400">{imageFile ? imageFile.name : "Choose image file..."}</span>
                            <Upload className="h-4 w-4 shrink-0 text-[#D4AF37]" />
                            <input type="file" accept="image/*" onChange={(e) => setImageFile(e.target.files?.[0] || null)} className="hidden" />
                        </label>
                    </div>

                    {/* Row 4: Description */}
                    <div>
                        <label className="mb-1.5 block text-xs font-medium text-zinc-300">Description *</label>
                        <textarea rows={3} value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Write the fragrance profile, longevity, and character..."
                            className="w-full rounded-lg border border-zinc-800 bg-[#0d0d10] px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-600 focus:border-[#D4AF37] focus:outline-none" />
                    </div>

                    {/* Row 5: Toggles */}
                    <div className="flex flex-wrap items-center gap-6 pt-1">
                        <label className="flex cursor-pointer items-center gap-2.5 text-sm text-zinc-300">
                            <input type="checkbox" checked={inStock} onChange={(e) => setInStock(e.target.checked)} className="h-4 w-4 accent-[#D4AF37]" />
                            In Stock
                        </label>

                        <label className="flex cursor-pointer items-center gap-2.5 text-sm text-zinc-300">
                            <input type="checkbox" checked={featured} onChange={(e) => setFeatured(e.target.checked)} className="h-4 w-4 accent-[#D4AF37]" />
                            Featured Edition
                        </label>
                    </div>

                    {/* Footer Actions */}
                    <div className="flex items-center justify-end gap-3 border-t border-zinc-800 pt-4">
                        <button type="button" onClick={handleClose} className="rounded-lg border border-zinc-700 px-4 py-2 text-sm text-zinc-300 transition-colors hover:bg-zinc-800">Cancel</button>
                        <button type="submit" disabled={addMutation.isPending} className="cursor-pointer rounded-lg bg-[#D4AF37] px-5 py-2 text-sm font-semibold text-black transition-colors hover:bg-[#e2c152] disabled:opacity-50">
                            {addMutation.isPending ? "Saving..." : "Save Fragrance"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}