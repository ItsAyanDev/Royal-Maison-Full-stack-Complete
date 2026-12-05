"use client";

import React, { useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Award, BarChart3, DollarSign, Download, Percent, ShoppingBag, TrendingUp } from "lucide-react";

const apiURL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4800";

interface MonthlyStat {
    month: string;
    monthIndex: number;
    sales: number;
    profit: number;
    orders: number;
}

interface OverviewResponse {
    success: boolean;
    year: number;
    kpis: {
        totalOrders: number;
        fulfilledOrders: number;
        pendingOrders: number;
        totalSales: number;
        totalCostOfGoods: number;
        netProfit: number;
        profitMargin: number;
        totalPerfumes: number;
        activeCollections: number;
    };
    monthlyPerformance: MonthlyStat[];
}

interface OrderItem {
    name: string;
    volumeML: number;
    quantity: number;
    costPrice: number;
    price: number;
}

interface OrderRecord {
    _id: string;
    orderNumber: string;
    subtotal: number;
    totalAmount: number;
    totalCost: number;
    netProfit: number;
    paymentMethod: "COD" | "Bank Transfer" | "Card";
    orderStatus: "Pending" | "Confirmed" | "Dispatched" | "Delivered" | "Cancelled";
    items: OrderItem[];
    createdAt: string;
}

interface OrdersResponse {
    success: boolean;
    orders: OrderRecord[];
}

const formatPKR = (amount: number) => `PKR ${new Intl.NumberFormat("en-PK", { maximumFractionDigits: 0 }).format(Math.round(amount || 0))}`;

const fetchOverview = async (year: number): Promise<OverviewResponse> => {
    const response = await fetch(`${apiURL}/api/orders/overview?year=${year}`, { method: "GET", credentials: "include" });
    const data = await response.json();
    if (!response.ok) throw new Error(data.message || "Failed to load overview analytics");
    return data;
};

const fetchOrders = async (): Promise<OrdersResponse> => {
    const response = await fetch(`${apiURL}/api/orders`, { method: "GET", credentials: "include" });
    const data = await response.json();
    if (!response.ok) throw new Error(data.message || "Failed to load order records");
    return data;
};

export default function AnalyticsAndReportsPage() {
    const currentYear = new Date().getFullYear();
    const [selectedYear, setSelectedYear] = useState<number>(currentYear);

    const yearOptions = useMemo(() => {
        const startYear = 2025;
        const endYear = Math.max(2027, currentYear + 1);
        const list: number[] = [];
        for (let yr = endYear; yr >= startYear; yr--) {
            list.push(yr);
        }
        return list;
    }, [currentYear]);

    const overviewQuery = useQuery<OverviewResponse>({
        queryKey: ["dashboard-overview", selectedYear],
        queryFn: () => fetchOverview(selectedYear),
    });

    const ordersQuery = useQuery<OrdersResponse>({
        queryKey: ["atelier-orders"],
        queryFn: fetchOrders,
    });

    const kpis = overviewQuery.data?.kpis ?? {
        totalOrders: 0,
        fulfilledOrders: 0,
        pendingOrders: 0,
        totalSales: 0,
        totalCostOfGoods: 0,
        netProfit: 0,
        profitMargin: 0,
        totalPerfumes: 0,
        activeCollections: 0,
    };

    const months = overviewQuery.data?.monthlyPerformance ?? [];
    const orders = ordersQuery.data?.orders ?? [];

    const validOrders = useMemo(
        () => orders.filter((o) => o.orderStatus !== "Cancelled"),
        [orders]
    );

    const avgOrderValue = useMemo(
        () => (kpis.totalOrders > 0 ? kpis.totalSales / kpis.totalOrders : 0),
        [kpis.totalOrders, kpis.totalSales]
    );

    const topProducts = useMemo(() => {
        const map = new Map<string, { name: string; volumeML: number; unitsSold: number; revenue: number; profit: number }>();

        for (const order of validOrders) {
            for (const item of order.items) {
                const key = `${item.name}-${item.volumeML}`;
                const qty = Number(item.quantity) || 0;
                const rev = (Number(item.price) || 0) * qty;
                const prof = ((Number(item.price) || 0) - (Number(item.costPrice) || 0)) * qty;
                const existing = map.get(key);

                if (!existing) {
                    map.set(key, { name: item.name, volumeML: item.volumeML, unitsSold: qty, revenue: rev, profit: prof });
                } else {
                    existing.unitsSold += qty;
                    existing.revenue += rev;
                    existing.profit += prof;
                }
            }
        }

        return Array.from(map.values()).sort((a, b) => b.revenue - a.revenue).slice(0, 6);
    }, [validOrders]);

    const paymentBreakdown = useMemo(() => {
        const methods: Array<"COD" | "Bank Transfer" | "Card"> = ["COD", "Bank Transfer", "Card"];
        const totalCount = validOrders.length;

        return methods.map((method) => {
            const matched = validOrders.filter((o) => o.paymentMethod === method);
            const revenue = matched.reduce((sum, o) => sum + (Number(o.totalAmount) || 0), 0);
            const percentage = totalCount > 0 ? Math.round((matched.length / totalCount) * 100) : 0;
            return { method, count: matched.length, revenue, percentage };
        });
    }, [validOrders]);

    const peakMonthValue = useMemo(
        () => Math.max(10000, ...months.map((m) => Math.max(m.sales || 0, m.profit || 0))),
        [months]
    );

    const handleExportCSV = () => {
        const headers = ["Month", "Orders", "Gross Sales (PKR)", "Net Profit (PKR)"];
        const rows = months.map((m) => [m.month, m.orders, Math.round(m.sales), Math.round(m.profit)]);
        const csvContent = [headers, ...rows].map((r) => r.join(",")).join("\n");

        const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = `royal-maison-analytics-${selectedYear}.csv`;
        link.click();
        URL.revokeObjectURL(url);
    };

    const isLoading = overviewQuery.isLoading || ordersQuery.isLoading;
    const errorMessage =
        overviewQuery.error instanceof Error
            ? overviewQuery.error.message
            : ordersQuery.error instanceof Error
            ? ordersQuery.error.message
            : "";

    return (
        <div className="space-y-6 text-zinc-100">
            {/* Header */}
            <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-semibold tracking-tight text-white">Analytics &amp; Reports</h1>
                    <p className="mt-1 text-xs text-zinc-400">Revenue vs. cost performance, net profit margins, and top-selling editions.</p>
                </div>

                <div className="flex items-center gap-2.5">
                    <select aria-label="Select Year" value={selectedYear} onChange={(e) => setSelectedYear(Number(e.target.value))} className="cursor-pointer rounded-lg border border-zinc-800 bg-[#121215] px-3 py-2 text-xs text-zinc-200 focus:border-[#D4AF37] focus:outline-none">
                        {yearOptions.map((yr) => (
                            <option key={yr} value={yr}>{yr}</option>
                        ))}
                    </select>

                    <button type="button" onClick={handleExportCSV} className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-[#D4AF37] px-4 py-2 text-xs font-semibold text-zinc-950 transition-colors hover:bg-[#e0bc46]"><Download className="h-3.5 w-3.5" /> Export CSV</button>
                </div>
            </div>

            {/* Error State */}
            {errorMessage && (
                <div className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-xs text-red-300">{errorMessage}</div>
            )}

            {/* 4 Financial KPIs */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <div className="rounded-xl border border-zinc-800 bg-[#121215] p-5">
                    <div className="flex items-center justify-between text-xs text-zinc-400"><span>Gross Sales</span><TrendingUp className="h-4 w-4 text-zinc-500" /></div>
                    <p className="mt-2.5 text-xl font-semibold text-white">{isLoading ? "—" : formatPKR(kpis.totalSales)}</p>
                    <p className="mt-1 text-[11px] text-zinc-500">{kpis.totalOrders} valid orders ({selectedYear})</p>
                </div>

                <div className="rounded-xl border border-zinc-800 bg-[#121215] p-5">
                    <div className="flex items-center justify-between text-xs text-zinc-400"><span>Net Profit</span><DollarSign className="h-4 w-4 text-zinc-500" /></div>
                    <p className="mt-2.5 text-xl font-semibold text-emerald-400">{isLoading ? "—" : formatPKR(kpis.netProfit)}</p>
                    <p className="mt-1 text-[11px] text-zinc-500">COGS: {formatPKR(kpis.totalCostOfGoods)}</p>
                </div>

                <div className="rounded-xl border border-zinc-800 bg-[#121215] p-5">
                    <div className="flex items-center justify-between text-xs text-zinc-400"><span>Profit Margin</span><Percent className="h-4 w-4 text-zinc-500" /></div>
                    <p className="mt-2.5 text-xl font-semibold text-white">{isLoading ? "—" : `${kpis.profitMargin}%`}</p>
                    <p className="mt-1 text-[11px] text-zinc-500">Net return on sales</p>
                </div>

                <div className="rounded-xl border border-zinc-800 bg-[#121215] p-5">
                    <div className="flex items-center justify-between text-xs text-zinc-400"><span>Avg. Order Value</span><ShoppingBag className="h-4 w-4 text-zinc-500" /></div>
                    <p className="mt-2.5 text-xl font-semibold text-white">{isLoading ? "—" : formatPKR(avgOrderValue)}</p>
                    <p className="mt-1 text-[11px] text-zinc-500">{kpis.fulfilledOrders} delivered · {kpis.pendingOrders} active</p>
                </div>
            </div>

            {/* Monthly Sales vs Profit Bar Breakdown */}
            <div className="rounded-xl border border-zinc-800 bg-[#121215] p-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                        <h2 className="text-sm font-medium text-white">Monthly Sales vs. Net Profit ({selectedYear})</h2>
                        <p className="mt-0.5 text-xs text-zinc-500">Side-by-side comparison of monthly revenue and net profit.</p>
                    </div>

                    <div className="flex items-center gap-4 text-xs text-zinc-400">
                        <span className="inline-flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-xs bg-[#D4AF37]" /> Sales</span>
                        <span className="inline-flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-xs bg-emerald-500/80" /> Profit</span>
                    </div>
                </div>

                <div className="mt-6 grid grid-cols-6 gap-3 sm:grid-cols-12">
                    {months.map((m) => {
                        const salesPct = Math.min(100, Math.round(((m.sales || 0) / peakMonthValue) * 100));
                        const profitPct = Math.min(100, Math.round(((m.profit || 0) / peakMonthValue) * 100));

                        return (
                            <div key={m.month} title={`${m.month}: Sales ${formatPKR(m.sales)} | Profit ${formatPKR(m.profit)} (${m.orders} orders)`} className="flex flex-col items-center gap-2">
                                <div className="flex h-40 w-full items-end justify-center gap-1 rounded-lg border border-zinc-800/70 bg-[#09090b] px-1.5 pt-2">
                                    <div className="w-2 rounded-t-xs bg-[#D4AF37] transition-all" style={{ height: `${Math.max(m.sales > 0 ? 6 : 2, salesPct)}%` }} />
                                    <div className="w-2 rounded-t-xs bg-emerald-500/80 transition-all" style={{ height: `${Math.max(m.profit > 0 ? 6 : 2, profitPct)}%` }} />
                                </div>
                                <span className="text-[11px] text-zinc-400">{m.month}</span>
                            </div>
                        );
                    })}
                </div>
            </div>

            {/* Bottom Row: Top-Selling Perfumes + Payment Methods */}
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
                <div className="rounded-xl border border-zinc-800 bg-[#121215] p-5 lg:col-span-2">
                    <div className="mb-4 flex items-center justify-between">
                        <div>
                            <h2 className="text-sm font-medium text-white">Top-Performing Perfumes</h2>
                            <p className="mt-0.5 text-xs text-zinc-500">Ranked by total order revenue and profit contribution.</p>
                        </div>
                        <Award className="h-4 w-4 text-zinc-500" />
                    </div>

                    {topProducts.length === 0 ? (
                        <p className="py-8 text-center text-xs text-zinc-500">No sales recorded yet. Place orders from the storefront to populate product analytics.</p>
                    ) : (
                        <div className="overflow-x-auto">
                            <table className="w-full text-left text-xs">
                                <thead className="border-b border-zinc-800 text-zinc-400">
                                    <tr>
                                        <th className="pb-2.5 font-medium">Fragrance</th>
                                        <th className="pb-2.5 font-medium">Units Sold</th>
                                        <th className="pb-2.5 font-medium">Revenue</th>
                                        <th className="pb-2.5 text-right font-medium">Net Profit</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-zinc-800/80">
                                    {topProducts.map((item) => (
                                        <tr key={`${item.name}-${item.volumeML}`}>
                                            <td className="py-3 font-medium text-white">{item.name} <span className="font-normal text-zinc-500">({item.volumeML}ml)</span></td>
                                            <td className="py-3 text-zinc-300">{item.unitsSold}</td>
                                            <td className="py-3 text-zinc-200">{formatPKR(item.revenue)}</td>
                                            <td className="py-3 text-right font-medium text-emerald-400">{formatPKR(item.profit)}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>

                <div className="rounded-xl border border-zinc-800 bg-[#121215] p-5">
                    <div className="mb-4 flex items-center justify-between">
                        <div>
                            <h2 className="text-sm font-medium text-white">Payment Split</h2>
                            <p className="mt-0.5 text-xs text-zinc-500">Order distribution by payment method.</p>
                        </div>
                        <BarChart3 className="h-4 w-4 text-zinc-500" />
                    </div>

                    <div className="space-y-4">
                        {paymentBreakdown.map((pm) => (
                            <div key={pm.method} className="space-y-1.5">
                                <div className="flex items-center justify-between text-xs">
                                    <span className="font-medium text-zinc-200">{pm.method}</span>
                                    <span className="text-zinc-400">{pm.count} orders ({pm.percentage}%)</span>
                                </div>
                                <div className="h-2 w-full overflow-hidden rounded-full bg-zinc-800">
                                    <div className="h-full rounded-full bg-[#D4AF37]" style={{ width: `${pm.percentage}%` }} />
                                </div>
                                <p className="text-[11px] text-zinc-500">{formatPKR(pm.revenue)}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}