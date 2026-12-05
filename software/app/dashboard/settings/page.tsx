"use client";

import React, { useState } from "react";
import { FolderOpen, KeyRound, ShieldCheck, Store } from "lucide-react";
import AccountPasswordTab from "./AccountPasswordTab";
import StorefrontPrefsTab from "./StorefrontPrefsTab";
import CatalogMediaTab from "./CatalogMediaTab";
import SecuritySessionTab from "./SecuritySessionTab";

type SettingsTabKey = "account" | "storefront" | "media" | "security";

const SETTINGS_TABS: { key: SettingsTabKey; label: string; icon: React.ElementType }[] = [
    { key: "account", label: "Account & Password", icon: KeyRound },
    { key: "storefront", label: "Storefront & Currency", icon: Store },
    { key: "media", label: "Catalog & Media", icon: FolderOpen },
    { key: "security", label: "Security & Sessions", icon: ShieldCheck },
];

export default function PortalSettingsPage() {
    const [activeTab, setActiveTab] = useState<SettingsTabKey>("account");

    return (
        <div className="space-y-6">
            {/* Header */}
            <div>
                <h1 className="font-serif text-2xl font-semibold text-white">Portal Settings</h1>
                <p className="text-xs text-zinc-400">Manage administrative credentials, atelier preferences, media rules, and active session security</p>
            </div>

            {/* Section Tabs */}
            <div className="flex items-center gap-1 overflow-x-auto border-b border-zinc-800/90">
                {SETTINGS_TABS.map((tab) => {
                    const Icon = tab.icon;
                    const isActive = activeTab === tab.key;
                    return (
                        <button key={tab.key} type="button" onClick={() => setActiveTab(tab.key)}
                            className={`inline-flex shrink-0 cursor-pointer items-center gap-2 border-b-2 px-4 py-3 text-xs font-medium transition-colors sm:text-sm ${
                                isActive
                                    ? "border-[#D4AF37] text-white"
                                    : "border-transparent text-zinc-400 hover:border-zinc-700 hover:text-zinc-200"
                            }`}>
                            <Icon className={`h-4 w-4 ${isActive ? "text-[#D4AF37]" : "text-zinc-500"}`} />
                            <span>{tab.label}</span>
                        </button>
                    );
                })}
            </div>

            {/* Active Tab Content */}
            <div>
                {activeTab === "account" && <AccountPasswordTab />}
                {activeTab === "storefront" && <StorefrontPrefsTab />}
                {activeTab === "media" && <CatalogMediaTab />}
                {activeTab === "security" && <SecuritySessionTab onSwitchToPasswordTab={() => setActiveTab("account")} />}
            </div>
        </div>
    );
}