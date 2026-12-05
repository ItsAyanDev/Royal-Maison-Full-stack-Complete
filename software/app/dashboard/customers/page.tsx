"use client";

import React, { useEffect, useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Award, Crown, Eye, Mail, MapPin, Phone, Search, ShoppingBag, SlidersHorizontal, Users, X } from "lucide-react";

const apiURL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4800";
const VIP_RULES_STORAGE_KEY = "rm_vip_rules_v1";
const MANUAL_VIP_STORAGE_KEY = "rm_manual_vip_v1";

interface OrderItem {
    name: string;
    volumeML: number;
    quantity: number;
    price: number;
}

interface OrderRecord {
    _id: string;
    orderNumber: string;
    customerName: string;
    customerEmail: string;
    customerPhone: string;
    shippingAddress: { street: string; city: string; postalCode?: string };
    items: OrderItem[];
    totalAmount: number;
    netProfit: number;
    orderStatus: "Pending" | "Confirmed" | "Dispatched" | "Delivered" | "Cancelled";
    createdAt: string;
}

interface OrdersResponse {
    success: boolean;
    orders: OrderRecord[];
}

interface VipRules {
    minOrders: number;
    minSpend: number;
}

interface CustomerProfile {
    key: string;
    name: string;
    email: string;
    phone: string;
    city: string;
    address: string;
    ordersCount: number;
    bottlesCount: number;
    totalSpent: number;
    totalProfit: number;
    lastOrderDate: string;
    autoQualified: boolean;
    manualVip: boolean;
    isVIP: boolean;
    orders: OrderRecord[];
}

const DEFAULT_VIP_RULES: VipRules = { minOrders: 2, minSpend: 30000 };

const formatPKR = (amount: number) => `PKR ${new Intl.NumberFormat("en-PK", { maximumFractionDigits: 0 }).format(Math.round(amount || 0))}`;

const formatDate = (dateString: string) => {
    const d = new Date(dateString);
    if (Number.isNaN(d.getTime())) return "—";
    return d.toLocaleDateString("en-PK", { day: "2-digit", month: "short", year: "numeric" });
};

const fetchOrders = async (): Promise<OrdersResponse> => {
    const response = await fetch(`${apiURL}/api/orders`, { method: "GET", credentials: "include" });
    const data = await response.json();
    if (!response.ok) throw new Error(data.message || "Failed to load customer data");
    return data;
};

export default function VipCustomersPage() {
    const [searchQuery, setSearchQuery] = useState("");
    const [tierFilter, setTierFilter] = useState<"All" | "VIP">("All");
    const [selectedCustomerKey, setSelectedCustomerKey] = useState<string | null>(null);
    const [isRuleModalOpen, setIsRuleModalOpen] = useState(false);

    const [vipRules, setVipRules] = useState<VipRules>(DEFAULT_VIP_RULES);
    const [draftMinOrders, setDraftMinOrders] = useState("2");
    const [draftMinSpend, setDraftMinSpend] = useState("30000");
    const [manualVipMap, setManualVipMap] = useState<Record<string, boolean>>({});

    useEffect(() => {
        try {
            const savedRules = localStorage.getItem(VIP_RULES_STORAGE_KEY);
            if (savedRules) {
                const parsed = JSON.parse(savedRules);
                const minOrders = Math.max(1, Number(parsed.minOrders) || DEFAULT_VIP_RULES.minOrders);
                const minSpend = Math.max(0, Number(parsed.minSpend) || DEFAULT_VIP_RULES.minSpend);
                setVipRules({ minOrders, minSpend });
                setDraftMinOrders(String(minOrders));
                setDraftMinSpend(String(minSpend));
            }
            const savedManual = localStorage.getItem(MANUAL_VIP_STORAGE_KEY);
            if (savedManual) setManualVipMap(JSON.parse(savedManual));
        } catch {
            // Ignore malformed storage values
        }
    }, []);

    const { data, isLoading, isError, error } = useQuery<OrdersResponse>({
        queryKey: ["atelier-orders"],
        queryFn: fetchOrders,
    });

    const orders = data?.orders ?? [];

    const handleOpenRuleModal = () => {
        setDraftMinOrders(String(vipRules.minOrders));
        setDraftMinSpend(String(vipRules.minSpend));
        setIsRuleModalOpen(true);
    };

    const handleSaveRules = (e: React.FormEvent) => {
        e.preventDefault();
        const nextRules: VipRules = {
            minOrders: Math.max(1, Number(draftMinOrders) || 1),
            minSpend: Math.max(0, Number(draftMinSpend) || 0),
        };
        setVipRules(nextRules);
        setDraftMinOrders(String(nextRules.minOrders));
        setDraftMinSpend(String(nextRules.minSpend));
        try {
            localStorage.setItem(VIP_RULES_STORAGE_KEY, JSON.stringify(nextRules));
        } catch {
            // Ignore storage errors
        }
        setIsRuleModalOpen(false);
    };

    const handleToggleManualVip = (customerKey: string) => {
        setManualVipMap((prev) => {
            const updated = { ...prev, [customerKey]: !prev[customerKey] };
            try {
                localStorage.setItem(MANUAL_VIP_STORAGE_KEY, JSON.stringify(updated));
            } catch {
                // Ignore storage errors
            }
            return updated;
        });
    };

    const customers = useMemo(() => {
        const map = new Map<string, Omit<CustomerProfile, "autoQualified" | "manualVip" | "isVIP">>();

        for (const order of orders) {
            if (order.orderStatus === "Cancelled") continue;

            const key = (order.customerEmail || order.customerPhone || order.customerName).trim().toLowerCase();
            const orderQty = order.items.reduce((sum, item) => sum + (Number(item.quantity) || 0), 0);
            const existing = map.get(key);

            if (!existing) {
                map.set(key, {
                    key,
                    name: order.customerName,
                    email: order.customerEmail,
                    phone: order.customerPhone,
                    city: order.shippingAddress?.city || "—",
                    address: `${order.shippingAddress?.street || ""}, ${order.shippingAddress?.city || ""}`.replace(/^,\s*|,\s*$/g, ""),
                    ordersCount: 1,
                    bottlesCount: orderQty,
                    totalSpent: Number(order.totalAmount) || 0,
                    totalProfit: Number(order.netProfit) || 0,
                    lastOrderDate: order.createdAt,
                    orders: [order],
                });
            } else {
                existing.ordersCount += 1;
                existing.bottlesCount += orderQty;
                existing.totalSpent += Number(order.totalAmount) || 0;
                existing.totalProfit += Number(order.netProfit) || 0;
                existing.orders.push(order);

                if (new Date(order.createdAt) > new Date(existing.lastOrderDate)) {
                    existing.lastOrderDate = order.createdAt;
                    existing.name = order.customerName;
                    existing.phone = order.customerPhone;
                    existing.city = order.shippingAddress?.city || existing.city;
                }
            }
        }

        return Array.from(map.values())
            .map((c) => {
                const autoQualified = c.ordersCount >= vipRules.minOrders || c.totalSpent >= vipRules.minSpend;
                const manualVip = Boolean(manualVipMap[c.key]);
                return { ...c, autoQualified, manualVip, isVIP: autoQualified || manualVip };
            })
            .sort((a, b) => b.totalSpent - a.totalSpent);
    }, [orders, vipRules, manualVipMap]);

    const selectedCustomer = useMemo(
        () => customers.find((c) => c.key === selectedCustomerKey) || null,
        [customers, selectedCustomerKey]
    );

    const summary = useMemo(() => {
        const vipCount = customers.filter((c) => c.isVIP).length;
        const totalRevenue = customers.reduce((sum, c) => sum + c.totalSpent, 0);
        const topBuyer = customers[0] || null;
        return { total: customers.length, vipCount, totalRevenue, topBuyer };
    }, [customers]);

    const filteredCustomers = useMemo(() => {
        const q = searchQuery.trim().toLowerCase();
        return customers.filter((c) => {
            if (tierFilter === "VIP" && !c.isVIP) return false;
            if (!q) return true;

            return c.name.toLowerCase().includes(q) || c.email.toLowerCase().includes(q) || c.phone.toLowerCase().includes(q) || c.city.toLowerCase().includes(q);
        });
    }, [customers, searchQuery, tierFilter]);

    return (
        <div className="space-y-6 text-zinc-100">
            {/* Header */}
            <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-semibold tracking-tight text-white">VIP Customers</h1>
                    <p className="mt-1 text-xs text-zinc-400">Client directory, repeat buyers, lifetime spend, and configurable VIP criteria.</p>
                </div>

                <button type="button" onClick={handleOpenRuleModal} className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-[#D4AF37] px-4 py-2 text-xs font-semibold text-zinc-950 transition-colors hover:bg-[#e0bc46]"><SlidersHorizontal className="h-3.5 w-3.5" /> VIP Criteria</button>
            </div>

            {/* Summary Cards */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <div className="rounded-xl border border-zinc-800 bg-[#121215] p-4">
                    <div className="flex items-center justify-between text-xs text-zinc-400"><span>Total Clients</span><Users className="h-4 w-4 text-zinc-500" /></div>
                    <p className="mt-2 text-xl font-semibold text-white">{isLoading ? "—" : summary.total}</p>
                </div>

                <div className="rounded-xl border border-zinc-800 bg-[#121215] p-4">
                    <div className="flex items-center justify-between text-xs text-zinc-400"><span>VIP Members</span><Crown className="h-4 w-4 text-zinc-500" /></div>
                    <p className="mt-2 text-xl font-semibold text-white">{isLoading ? "—" : summary.vipCount}</p>
                    <p className="mt-1 text-[11px] text-zinc-500">{vipRules.minOrders}+ orders or {formatPKR(vipRules.minSpend)}+ spend</p>
                </div>

                <div className="rounded-xl border border-zinc-800 bg-[#121215] p-4">
                    <div className="flex items-center justify-between text-xs text-zinc-400"><span>Client Spend</span><ShoppingBag className="h-4 w-4 text-zinc-500" /></div>
                    <p className="mt-2 text-xl font-semibold text-white">{isLoading ? "—" : formatPKR(summary.totalRevenue)}</p>
                </div>

                <div className="rounded-xl border border-zinc-800 bg-[#121215] p-4">
                    <div className="flex items-center justify-between text-xs text-zinc-400"><span>Top Patron</span><Award className="h-4 w-4 text-zinc-500" /></div>
                    <p className="mt-2 truncate text-xl font-semibold text-white">{isLoading ? "—" : summary.topBuyer ? summary.topBuyer.name : "—"}</p>
                    <p className="mt-1 text-[11px] text-zinc-500">{summary.topBuyer ? formatPKR(summary.topBuyer.totalSpent) : "No orders yet"}</p>
                </div>
            </div>

            {/* Filters & Search */}
            <div className="flex flex-col gap-3 rounded-xl border border-zinc-800 bg-[#121215] p-4 md:flex-row md:items-center md:justify-between">
                <div className="flex items-center gap-1.5">
                    {(["All", "VIP"] as const).map((tier) => (
                        <button key={tier} type="button" onClick={() => setTierFilter(tier)} className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${tierFilter === tier ? "bg-[#D4AF37] text-zinc-950" : "border border-zinc-800 bg-[#09090b] text-zinc-400 hover:text-white"}`}>{tier === "All" ? "All Customers" : "VIP Only"}</button>
                    ))}
                </div>

                <div className="relative w-full md:w-72">
                    <Search className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-zinc-500" />
                    <input type="text" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder="Search name, email, phone, city..." className="w-full rounded-lg border border-zinc-800 bg-[#09090b] py-2 pr-3 pl-8 text-xs text-white placeholder:text-zinc-500 focus:border-[#D4AF37] focus:outline-none" />
                </div>
            </div>

            {/* Error State */}
            {isError && (
                <div className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-xs text-red-300">{error instanceof Error ? error.message : "Failed to load customers."}</div>
            )}

            {/* Customers Table */}
            <div className="overflow-hidden rounded-xl border border-zinc-800 bg-[#121215]">
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs">
                        <thead className="border-b border-zinc-800 bg-[#09090b]/70 text-zinc-400">
                            <tr>
                                <th className="px-4 py-3 font-medium">Customer</th>
                                <th className="px-4 py-3 font-medium">City</th>
                                <th className="px-4 py-3 font-medium">Tier</th>
                                <th className="px-4 py-3 font-medium">Orders</th>
                                <th className="px-4 py-3 font-medium">Total Spent</th>
                                <th className="px-4 py-3 font-medium">Last Order</th>
                                <th className="px-4 py-3 text-right font-medium">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-zinc-800/80">
                            {isLoading ? (
                                <tr><td colSpan={7} className="px-4 py-10 text-center text-zinc-500">Loading customers...</td></tr>
                            ) : filteredCustomers.length === 0 ? (
                                <tr><td colSpan={7} className="px-4 py-10 text-center text-zinc-500">No customers found yet.</td></tr>
                            ) : (
                                filteredCustomers.map((customer) => (
                                    <tr key={customer.key} className="transition-colors hover:bg-zinc-900/50">
                                        <td className="px-4 py-3.5">
                                            <div className="font-medium text-white">{customer.name}</div>
                                            <div className="text-[11px] text-zinc-500">{customer.phone} · {customer.email}</div>
                                        </td>
                                        <td className="px-4 py-3.5 text-zinc-300">{customer.city}</td>
                                        <td className="px-4 py-3.5">
                                            <span className={`inline-flex items-center gap-1 rounded-md border px-2 py-0.5 text-[11px] font-medium ${customer.isVIP ? "border-[#D4AF37]/40 bg-[#D4AF37]/10 text-[#e5c458]" : "border-zinc-700 bg-zinc-800/70 text-zinc-400"}`}>{customer.isVIP && <Crown className="h-3 w-3" />}{customer.isVIP ? "VIP" : "Standard"}</span>
                                        </td>
                                        <td className="px-4 py-3.5 text-zinc-300">{customer.ordersCount} ({customer.bottlesCount} btl)</td>
                                        <td className="px-4 py-3.5 font-medium text-white">{formatPKR(customer.totalSpent)}</td>
                                        <td className="px-4 py-3.5 text-zinc-400">{formatDate(customer.lastOrderDate)}</td>
                                        <td className="px-4 py-3.5 text-right">
                                            <div className="inline-flex items-center gap-2">
                                                <button type="button" onClick={() => handleToggleManualVip(customer.key)} className={`cursor-pointer rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors ${customer.isVIP ? "border-[#D4AF37]/40 bg-[#D4AF37]/10 text-[#e5c458] hover:bg-[#D4AF37]/20" : "border-zinc-800 bg-[#09090b] text-zinc-300 hover:border-zinc-700 hover:text-white"}`}>{customer.manualVip ? "Manual VIP" : customer.isVIP ? "VIP" : "Make VIP"}</button>
                                                <button type="button" onClick={() => setSelectedCustomerKey(customer.key)} className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-zinc-800 bg-[#09090b] px-2.5 py-1.5 text-xs text-zinc-300 transition-colors hover:border-zinc-700 hover:text-white"><Eye className="h-3.5 w-3.5" /> View</button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* VIP Rule Modal */}
            {isRuleModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs">
                    <div className="w-full max-w-md rounded-xl border border-zinc-800 bg-[#121215] p-6 text-zinc-100 shadow-2xl">
                        <div className="flex items-start justify-between border-b border-zinc-800 pb-4">
                            <div>
                                <h2 className="text-base font-semibold text-white">VIP Qualification Rules</h2>
                                <p className="mt-1 text-xs text-zinc-400">Customers matching either threshold qualify automatically as VIP.</p>
                            </div>
                            <button type="button" onClick={() => setIsRuleModalOpen(false)} className="cursor-pointer rounded-lg border border-zinc-800 bg-[#09090b] p-1.5 text-zinc-400 hover:text-white"><X className="h-4 w-4" /></button>
                        </div>

                        <form onSubmit={handleSaveRules} className="mt-4 space-y-4">
                            <div>
                                <label className="mb-1.5 block text-xs font-medium text-zinc-300">Minimum Orders Count</label>
                                <input type="number" min={1} value={draftMinOrders} onChange={(e) => setDraftMinOrders(e.target.value)} className="w-full rounded-lg border border-zinc-800 bg-[#09090b] px-3.5 py-2 text-xs text-white focus:border-[#D4AF37] focus:outline-none" />
                            </div>

                            <div>
                                <label className="mb-1.5 block text-xs font-medium text-zinc-300">Minimum Total Spend (PKR)</label>
                                <input type="number" min={0} step={500} value={draftMinSpend} onChange={(e) => setDraftMinSpend(e.target.value)} className="w-full rounded-lg border border-zinc-800 bg-[#09090b] px-3.5 py-2 text-xs text-white focus:border-[#D4AF37] focus:outline-none" />
                            </div>

                            <div className="flex items-center justify-end gap-2 border-t border-zinc-800 pt-4">
                                <button type="button" onClick={() => setIsRuleModalOpen(false)} className="cursor-pointer rounded-lg border border-zinc-800 bg-[#09090b] px-4 py-2 text-xs text-zinc-300 hover:text-white">Cancel</button>
                                <button type="submit" className="cursor-pointer rounded-lg bg-[#D4AF37] px-4 py-2 text-xs font-semibold text-zinc-950 hover:bg-[#e0bc46]">Save VIP Rules</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Customer Order History Drawer */}
            {selectedCustomer && (
                <div className="fixed inset-0 z-50 flex justify-end bg-black/70 backdrop-blur-xs">
                    <div className="flex h-full w-full max-w-lg flex-col justify-between overflow-y-auto border-l border-zinc-800 bg-[#121215] p-6 text-zinc-100">
                        <div className="space-y-5">
                            <div className="flex items-start justify-between border-b border-zinc-800 pb-4">
                                <div>
                                    <div className="flex items-center gap-2">
                                        <h2 className="text-lg font-semibold text-white">{selectedCustomer.name}</h2>
                                        <span className={`rounded-md border px-2 py-0.5 text-[11px] font-medium ${selectedCustomer.isVIP ? "border-[#D4AF37]/40 bg-[#D4AF37]/10 text-[#e5c458]" : "border-zinc-700 bg-zinc-800 text-zinc-400"}`}>{selectedCustomer.isVIP ? "VIP" : "Standard"}</span>
                                    </div>
                                    <p className="mt-1 text-xs text-zinc-500">{selectedCustomer.ordersCount} orders · Lifetime spend {formatPKR(selectedCustomer.totalSpent)}</p>
                                </div>
                                <button type="button" onClick={() => setSelectedCustomerKey(null)} className="cursor-pointer rounded-lg border border-zinc-800 bg-[#09090b] p-1.5 text-zinc-400 hover:text-white"><X className="h-4 w-4" /></button>
                            </div>

                            <div className="flex items-center justify-between rounded-xl border border-zinc-800 bg-[#09090b] p-4 text-xs">
                                <div>
                                    <div className="font-medium text-white">VIP Status Override</div>
                                    <div className="mt-0.5 text-[11px] text-zinc-500">{selectedCustomer.autoQualified ? "Qualifies automatically via orders or spend rule." : "Does not meet automatic rule yet."}</div>
                                </div>
                                <button type="button" onClick={() => handleToggleManualVip(selectedCustomer.key)} className="cursor-pointer rounded-lg border border-[#D4AF37]/40 bg-[#D4AF37]/10 px-3 py-1.5 text-xs font-medium text-[#e5c458] hover:bg-[#D4AF37]/20">{selectedCustomer.manualVip ? "Remove Manual VIP" : "Toggle Manual VIP"}</button>
                            </div>

                            <div className="space-y-2 rounded-xl border border-zinc-800 bg-[#09090b] p-4 text-xs">
                                <div className="flex items-center gap-2 text-zinc-400"><Phone className="h-3.5 w-3.5 text-zinc-500" /><span>{selectedCustomer.phone}</span></div>
                                <div className="flex items-center gap-2 text-zinc-400"><Mail className="h-3.5 w-3.5 text-zinc-500" /><span>{selectedCustomer.email}</span></div>
                                <div className="flex items-start gap-2 text-zinc-400"><MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-zinc-500" /><span>{selectedCustomer.address || selectedCustomer.city}</span></div>
                            </div>

                            <div className="space-y-2.5">
                                <h3 className="text-xs font-medium text-zinc-400">Purchase History</h3>
                                <div className="divide-y divide-zinc-800 rounded-xl border border-zinc-800 bg-[#09090b]">
                                    {selectedCustomer.orders.map((ord) => (
                                        <div key={ord._id} className="flex items-center justify-between gap-3 p-3 text-xs">
                                            <div>
                                                <div className="font-medium text-white">{ord.orderNumber} <span className="font-normal text-zinc-500">· {formatDate(ord.createdAt)}</span></div>
                                                <div className="mt-0.5 text-[11px] text-zinc-400">{ord.items.map((i) => `${i.name} ×${i.quantity}`).join(", ")}</div>
                                            </div>
                                            <div className="text-right">
                                                <div className="font-medium text-white">{formatPKR(ord.totalAmount)}</div>
                                                <div className="text-[11px] text-zinc-500">{ord.orderStatus}</div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        <div className="mt-6 flex justify-end border-t border-zinc-800 pt-4">
                            <button type="button" onClick={() => setSelectedCustomerKey(null)} className="cursor-pointer rounded-lg bg-[#D4AF37] px-4 py-2 text-xs font-semibold text-zinc-950 transition-colors hover:bg-[#e0bc46]">Done</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}