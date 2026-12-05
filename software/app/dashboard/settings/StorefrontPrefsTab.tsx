"use client";

import React, { useEffect, useState } from "react";
import { Check, RotateCcw, Store } from "lucide-react";

export interface StorefrontPrefs {
    currency: "PKR" | "USD" | "AED";
    defaultCollection: string;
    itemsPerPage: number;
    stockAlertsEnabled: boolean;
    showFeaturedFirst: boolean;
}

const STORAGE_KEY = "royal_maison_storefront_prefs";

const DEFAULT_PREFS: StorefrontPrefs = {
    currency: "PKR",
    defaultCollection: "All",
    itemsPerPage: 6,
    stockAlertsEnabled: true,
    showFeaturedFirst: true,
};

export default function StorefrontPrefsTab() {
    const [prefs, setPrefs] = useState<StorefrontPrefs>(DEFAULT_PREFS);
    const [savedNotice, setSavedNotice] = useState(false);

    useEffect(() => {
        try {
            const raw = window.localStorage.getItem(STORAGE_KEY);
            if (!raw) return;
            const parsed = JSON.parse(raw);
            setPrefs({
                currency: parsed.currency === "USD" || parsed.currency === "AED" ? parsed.currency : "PKR",
                defaultCollection: typeof parsed.defaultCollection === "string" ? parsed.defaultCollection : "All",
                itemsPerPage: [6, 10, 12, 20].includes(Number(parsed.itemsPerPage)) ? Number(parsed.itemsPerPage) : 6,
                stockAlertsEnabled: typeof parsed.stockAlertsEnabled === "boolean" ? parsed.stockAlertsEnabled : true,
                showFeaturedFirst: typeof parsed.showFeaturedFirst === "boolean" ? parsed.showFeaturedFirst : true,
            });
        } catch {
            setPrefs(DEFAULT_PREFS);
        }
    }, []);

    const handleSave = (e: React.FormEvent) => {
        e.preventDefault();
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs));
        setSavedNotice(true);
        window.setTimeout(() => setSavedNotice(false), 2500);
    };

    const handleReset = () => {
        setPrefs(DEFAULT_PREFS);
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_PREFS));
        setSavedNotice(true);
        window.setTimeout(() => setSavedNotice(false), 2500);
    };

    return (
        <form onSubmit={handleSave} className="rounded-2xl border border-zinc-800/90 bg-[#141418] p-5 sm:p-6">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-zinc-800 pb-4">
                <div className="flex items-center gap-2.5">
                    <Store className="h-5 w-5 text-[#D4AF37]" />
                    <div>
                        <h3 className="font-serif text-lg font-semibold text-white">Storefront & Currency Preferences</h3>
                        <p className="text-xs text-zinc-400">Configure display currency, default catalog collection, and alert behavior</p>
                    </div>
                </div>

                {savedNotice && (
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300">
                        <Check className="h-3.5 w-3.5" /> Preferences Saved
                    </span>
                )}
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                    <label className="mb-1.5 block text-xs font-medium text-zinc-300">Base Currency</label>
                    <select value={prefs.currency} onChange={(e) => setPrefs((prev) => ({ ...prev, currency: e.target.value as StorefrontPrefs["currency"] }))}
                        className="w-full rounded-lg border border-zinc-800 bg-[#0d0d10] px-3.5 py-2.5 text-sm text-white focus:border-[#D4AF37] focus:outline-none">
                        <option value="PKR">PKR (Pakistani Rupee)</option>
                        <option value="USD">USD (US Dollar)</option>
                        <option value="AED">AED (UAE Dirham)</option>
                    </select>
                </div>

                <div>
                    <label className="mb-1.5 block text-xs font-medium text-zinc-300">Default Collection Filter</label>
                    <select value={prefs.defaultCollection} onChange={(e) => setPrefs((prev) => ({ ...prev, defaultCollection: e.target.value }))}
                        className="w-full rounded-lg border border-zinc-800 bg-[#0d0d10] px-3.5 py-2.5 text-sm text-white focus:border-[#D4AF37] focus:outline-none">
                        <option value="All">All Collections</option>
                        <option value="Oud Collection">Oud Collection</option>
                        <option value="Private Reserve">Private Reserve</option>
                        <option value="Signature">Signature</option>
                        <option value="Noire Collection">Noire Collection</option>
                    </select>
                </div>

                <div>
                    <label className="mb-1.5 block text-xs font-medium text-zinc-300">Catalog Rows Per Page</label>
                    <select value={prefs.itemsPerPage} onChange={(e) => setPrefs((prev) => ({ ...prev, itemsPerPage: Number(e.target.value) }))}
                        className="w-full rounded-lg border border-zinc-800 bg-[#0d0d10] px-3.5 py-2.5 text-sm text-white focus:border-[#D4AF37] focus:outline-none">
                        <option value={6}>6 Editions</option>
                        <option value={10}>10 Editions</option>
                        <option value={12}>12 Editions</option>
                        <option value={20}>20 Editions</option>
                    </select>
                </div>
            </div>

            <div className="mt-5 space-y-3 rounded-xl border border-zinc-800/80 bg-[#0d0d10] p-4">
                <label className="flex cursor-pointer items-center justify-between gap-4">
                    <div>
                        <p className="text-xs font-medium text-white">Out-of-Stock Header Alerts</p>
                        <p className="text-[11px] text-zinc-400">Highlight fragrances marked out of stock in the notification bell</p>
                    </div>
                    <input type="checkbox" checked={prefs.stockAlertsEnabled} onChange={(e) => setPrefs((prev) => ({ ...prev, stockAlertsEnabled: e.target.checked }))}
                        className="h-4 w-4 accent-[#D4AF37]" />
                </label>

                <div className="border-t border-zinc-800/80 pt-3">
                    <label className="flex cursor-pointer items-center justify-between gap-4">
                        <div>
                            <p className="text-xs font-medium text-white">Prioritize Featured Editions</p>
                            <p className="text-[11px] text-zinc-400">Keep signature spotlight editions visible in catalog views</p>
                        </div>
                        <input type="checkbox" checked={prefs.showFeaturedFirst} onChange={(e) => setPrefs((prev) => ({ ...prev, showFeaturedFirst: e.target.checked }))}
                            className="h-4 w-4 accent-[#D4AF37]" />
                    </label>
                </div>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-end gap-2.5 border-t border-zinc-800 pt-4">
                <button type="button" onClick={handleReset}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-zinc-800 bg-[#0d0d10] px-4 py-2 text-xs font-medium text-zinc-300 transition-colors hover:bg-zinc-800">
                    <RotateCcw className="h-3.5 w-3.5" /> Reset Defaults
                </button>
                <button type="submit"
                    className="cursor-pointer rounded-lg bg-[#D4AF37] px-5 py-2 text-xs font-semibold text-black transition-colors hover:bg-[#e2c152]">
                    Save Preferences
                </button>
            </div>
        </form>
    );
}