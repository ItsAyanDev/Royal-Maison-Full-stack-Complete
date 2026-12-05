"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import { ArrowUpRight, DollarSign, Package, ShoppingBag, Sparkles, TrendingUp, } from "lucide-react";

const apiURL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4800";

interface MonthlyStat {
    month: string;
    monthIndex: number;
    sales: number;
    profit: number;
    orders: number;
}

interface CollectionStat {
    category: string;
    count: number;
    percentage: number;
}

interface OverviewResponse {
    success: boolean;
    year: number;
    kpis: { totalOrders: number; fulfilledOrders: number; pendingOrders: number; totalSales: number; totalCostOfGoods: number; netProfit: number; profitMargin: number; totalPerfumes: number; activeCollections: number; };
    monthlyPerformance: MonthlyStat[];
    collectionShare: CollectionStat[];
}

const DEFAULT_MONTHS: MonthlyStat[] = [ "Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec", ].map((month, monthIndex) => ({
    month,
    monthIndex,
    sales: 0,
    profit: 0,
    orders: 0,
}));

const DONUT_COLORS = ["#D4AF37", "#A1822A", "#71717A", "#3F3F46"];

const formatPKR = (amount: number) => `PKR ${new Intl.NumberFormat("en-PK", { maximumFractionDigits: 0, }).format(Math.round(amount || 0))}`;

const buildSmoothPath = (points: { x: number; y: number }[]) => {
    if (points.length === 0) return "";
    if (points.length === 1) return `M ${points[0].x} ${points[0].y}`;

    let d = `M ${points[0].x} ${points[0].y}`;
    for (let i = 0; i < points.length - 1; i++) {
        const p0 = points[i === 0 ? i : i - 1];
        const p1 = points[i];
        const p2 = points[i + 1];
        const p3 = points[i + 2 < points.length ? i + 2 : i + 1];

        const cp1x = p1.x + (p2.x - p0.x) / 6;
        const cp1y = p1.y + (p2.y - p0.y) / 6;
        const cp2x = p2.x - (p3.x - p1.x) / 6;
        const cp2y = p2.y - (p3.y - p1.y) / 6;

        d += ` C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${p2.x} ${p2.y}`;
    }
    return d;
};

const fetchOverviewStats = async (year: number): Promise<OverviewResponse> => {
    const response = await fetch(`${apiURL}/api/orders/overview?year=${year}`, {
        method: "GET",
        credentials: "include",
    });
    const data = await response.json();
    if (!response.ok) {
        throw new Error(data.message || "Failed to load overview metrics");
    }
    return data;
};

export default function DashboardOverviewPage() {
    const [selectedYear] = useState<number>(new Date().getFullYear());
    const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

    const { data, isLoading, isError, error } = useQuery<OverviewResponse>({
        queryKey: ["dashboard-overview", selectedYear],
        queryFn: () => fetchOverviewStats(selectedYear),
    });

    const kpis = data?.kpis ?? {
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

    const months = data?.monthlyPerformance?.length ? data.monthlyPerformance : DEFAULT_MONTHS;
    const collections = data?.collectionShare ?? [];

    // Chart coordinate geometry
    const chartWidth = 680;
    const chartHeight = 230;
    const padLeft = 48;
    const padRight = 18;
    const padTop = 18;
    const padBottom = 30;
    const plotWidth = chartWidth - padLeft - padRight;
    const plotHeight = chartHeight - padTop - padBottom;

    const maxChartValue = useMemo(() => {
        const peak = Math.max(
            10000,
            ...months.map((m) => Math.max(m.sales || 0, m.profit || 0))
        );
        return Math.ceil(peak / 10000) * 10000;
    }, [months]);

    const { salesPoints, profitPoints, salesLinePath, profitLinePath, salesAreaPath, yTicks } =
        useMemo(() => {
            const stepX = months.length > 1 ? plotWidth / (months.length - 1) : 0;

            const sPts = months.map((m, idx) => {
                const x = padLeft + idx * stepX;
                const ratio = Math.min(1, Math.max(0, (m.sales || 0) / maxChartValue));
                const y = padTop + plotHeight - ratio * plotHeight;
                return { x, y, month: m.month, value: m.sales || 0, orders: m.orders || 0 };
            });

            const pPts = months.map((m, idx) => {
                const x = padLeft + idx * stepX;
                const ratio = Math.min(1, Math.max(0, (m.profit || 0) / maxChartValue));
                const y = padTop + plotHeight - ratio * plotHeight;
                return { x, y, month: m.month, value: m.profit || 0 };
            });

            const sPath = buildSmoothPath(sPts);
            const pPath = buildSmoothPath(pPts);
            const baseY = padTop + plotHeight;
            const areaPath =
                sPts.length > 0
                    ? `${sPath} L ${sPts[sPts.length - 1].x} ${baseY} L ${sPts[0].x} ${baseY} Z`
                    : "";

            const ticks = [0, 0.25, 0.5, 0.75, 1].map((t) => ({
                ratio: t,
                y: padTop + plotHeight - t * plotHeight,
                amount: Math.round(maxChartValue * t),
            }));

            return {
                salesPoints: sPts,
                profitPoints: pPts,
                salesLinePath: sPath,
                profitLinePath: pPath,
                salesAreaPath: areaPath,
                yTicks: ticks,
            };
        }, [months, maxChartValue, plotHeight, plotWidth]);

    // Donut ring segments
    const radius = 58;
    const circumference = 2 * Math.PI * radius;
    const donutSegments = useMemo(() => {
        const totalCount = collections.reduce((acc, item) => acc + (item.count || 0), 0);
        if (totalCount === 0) return [];

        let offsetAccum = 0;
        return collections.map((item, idx) => {
            const fraction = (item.count || 0) / totalCount;
            const dashLength = fraction * circumference;
            const segment = {
                ...item,
                color: DONUT_COLORS[idx % DONUT_COLORS.length],
                dashArray: `${dashLength} ${circumference}`,
                dashOffset: -offsetAccum,
            };
            offsetAccum += dashLength;
            return segment;
        });
    }, [collections, circumference]);

    const activePoint = hoveredIndex !== null ? salesPoints[hoveredIndex] : null;
    const activeProfitPoint = hoveredIndex !== null ? profitPoints[hoveredIndex] : null;

    return (
        <div className="space-y-6 text-zinc-100">
            {/* Page Header */}
            <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-semibold tracking-tight text-white">Overview</h1>
                    <p className="mt-1 text-xs text-zinc-400"> Orders, sales revenue, net profit margin, and perfume catalog summary for {selectedYear}. </p>
                </div>

                <div className="flex items-center gap-2.5">
                    <Link href="/dashboard/fragrance" className="inline-flex items-center gap-1.5 rounded-lg bg-[#D4AF37] px-4 py-2 text-xs font-semibold text-zinc-950 transition-colors hover:bg-[#e0bc46]" >
                        <Sparkles className="h-3.5 w-3.5" /> Manage Catalog
                    </Link>
                </div>
            </div>

            {/* Error Banner */}
            {isError && (
                <div className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-xs text-red-300">
                    {error instanceof Error ? error.message : "Could not load overview data."}
                </div>
            )}

            {/* Top 4 KPI Cards */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <div className="rounded-xl border border-zinc-800 bg-[#121215] p-5">
                    <div className="flex items-center justify-between text-xs text-zinc-400">
                        <span>Total Orders</span>
                        <ShoppingBag className="h-4 w-4 text-zinc-500" />
                    </div>
                    <p className="mt-3 text-2xl font-semibold tracking-tight text-white"> {isLoading ? "—" : kpis.totalOrders} </p>
                    <p className="mt-1.5 text-xs text-zinc-500"> {kpis.fulfilledOrders} delivered · {kpis.pendingOrders} active </p>
                </div>

                <div className="rounded-xl border border-zinc-800 bg-[#121215] p-5">
                    <div className="flex items-center justify-between text-xs text-zinc-400">
                        <span>Total Sales</span>
                        <TrendingUp className="h-4 w-4 text-zinc-500" />
                    </div>
                    <p className="mt-3 text-2xl font-semibold tracking-tight text-white"> {isLoading ? "—" : formatPKR(kpis.totalSales)} </p>
                    <p className="mt-1.5 text-xs text-zinc-500"> Gross order revenue ({selectedYear}) </p>
                </div>

                <div className="rounded-xl border border-zinc-800 bg-[#121215] p-5">
                    <div className="flex items-center justify-between text-xs text-zinc-400">
                        <span>Net Profit</span>
                        <DollarSign className="h-4 w-4 text-zinc-500" />
                    </div>
                    <p className="mt-3 text-2xl font-semibold tracking-tight text-white"> {isLoading ? "—" : formatPKR(kpis.netProfit)} </p>
                    <p className="mt-1.5 text-xs text-zinc-500"> {kpis.profitMargin}% margin · Cost {formatPKR(kpis.totalCostOfGoods)}</p>
                </div>

                <div className="rounded-xl border border-zinc-800 bg-[#121215] p-5">
                    <div className="flex items-center justify-between text-xs text-zinc-400">
                        <span>Total Perfumes</span>
                        <Package className="h-4 w-4 text-zinc-500" />
                    </div>
                    <p className="mt-3 text-2xl font-semibold tracking-tight text-white">{isLoading ? "—" : kpis.totalPerfumes} </p>
                    <p className="mt-1.5 text-xs text-zinc-500">Across {kpis.activeCollections} collections</p>
                </div>
            </div>

            {/* Main Analytics Row: 12-Month Chart + Collection Donut */}
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
                {/* 12-Month Sales & Profit Chart */}
                <div className="relative rounded-xl border border-zinc-800 bg-[#121215] p-5 lg:col-span-2">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                        <div>
                            <h2 className="text-sm font-medium text-white"> Monthly Sales &amp; Profit ({selectedYear})</h2>
                            <p className="mt-0.5 text-xs text-zinc-500">Hover any month to inspect sales, net profit, and order count. </p>
                        </div>

                        <div className="flex items-center gap-4 text-xs text-zinc-400">
                            <span className="inline-flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-[#D4AF37]" /> Sales</span>
                            <span className="inline-flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-zinc-400" /> Profit</span>
                        </div>
                    </div>

                    {/* Hover Readout Strip */}
                    <div className="mt-3 flex min-h-6 items-center justify-between rounded-lg border border-zinc-800/80 bg-[#09090b] px-3 py-1.5 text-xs">
                        {activePoint && activeProfitPoint ? (
                            <div className="flex flex-wrap items-center gap-4 text-zinc-300">
                                <span className="font-medium text-white"> {activePoint.month} {selectedYear} </span>
                                <span> Sales:{" "} <strong className="font-medium text-[#D4AF37]"> {formatPKR(activePoint.value)} </strong> </span>
                                <span> Profit:{" "} <strong className="font-medium text-white"> {formatPKR(activeProfitPoint.value)} </strong> </span>
                                <span className="text-zinc-500"> Orders: {activePoint.orders} </span>
                            </div>
                        ) : (
                            <span className="text-zinc-500"> Full-year view (Jan – Dec): move pointer across a month to compare high &amp; low performance. </span>
                        )}
                    </div>

                    {/* SVG Line + Area Chart */}
                    <div className="mt-4 w-full overflow-x-auto">
                        <svg viewBox={`0 0 ${chartWidth} ${chartHeight}`} className="h-56 w-full min-w-[520px] select-none" onMouseLeave={() => setHoveredIndex(null)} >
                            <defs>
                                <linearGradient id="rmSalesFill" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="0%" stopColor="#D4AF37" stopOpacity="0.18" />
                                    <stop offset="100%" stopColor="#D4AF37" stopOpacity="0.0" />
                                </linearGradient>
                            </defs>

                            {/* Horizontal Grid Lines & Y-Axis Labels */}
                            {yTicks.map((tick) => (
                                <g key={tick.ratio}>
                                    <line x1={padLeft} y1={tick.y} x2={chartWidth - padRight} y2={tick.y} stroke="#27272a" strokeDasharray={tick.ratio === 0 ? undefined : "3 3"} strokeWidth="1" />
                                    <text x={padLeft - 8} y={tick.y + 4} textAnchor="end" className="fill-zinc-500 text-[10px]" > {tick.amount >= 1000 ? `${Math.round(tick.amount / 1000)}k` : tick.amount} </text>
                                </g>
                            ))}

                            {/* Sales Area & Curves */}
                            {salesAreaPath && <path d={salesAreaPath} fill="url(#rmSalesFill)" />}

                            {profitLinePath && ( <path d={profitLinePath} fill="none" stroke="#a1a1aa" strokeWidth="1.75" strokeDasharray="4 4" /> )}

                            {salesLinePath && ( <path d={salesLinePath} fill="none" stroke="#D4AF37" strokeWidth="2.25" /> )}

                            {/* Active Vertical Guide */}
                            {activePoint && ( <line x1={activePoint.x} y1={padTop} x2={activePoint.x} y2={padTop + plotHeight} stroke="#3f3f46" strokeWidth="1" /> )}

                            {/* Month Points & Hover Columns */}
                            {salesPoints.map((pt, idx) => {
                                const pPt = profitPoints[idx];
                                const isHovered = hoveredIndex === idx;
                                const colWidth = salesPoints.length > 1 ? plotWidth / (salesPoints.length - 1) : plotWidth;

                                return (
                                    <g key={pt.month} onMouseEnter={() => setHoveredIndex(idx)} className="cursor-pointer" >
                                        <rect x={pt.x - colWidth / 2} y={padTop} width={Math.max(20, colWidth)} height={plotHeight + padBottom} fill="transparent" />
                                        {pPt && (
                                            <circle cx={pPt.x} cy={pPt.y} r={isHovered ? 4 : 2.5} fill="#121215" stroke="#a1a1aa" strokeWidth="1.75" />
                                        )}
                                        <circle cx={pt.x} cy={pt.y} r={isHovered ? 4.5 : 3} fill="#121215" stroke="#D4AF37" strokeWidth="2" />
                                        <text x={pt.x} y={chartHeight - 8} textAnchor="middle" className={`text-[10px] ${isHovered ? "fill-white font-medium" : "fill-zinc-500"}`} >
                                            {pt.month} </text>
                                    </g>
                                );
                            })}
                        </svg>
                    </div>
                </div>

                {/* Collection Share Donut Ring */}
                <div className="flex flex-col justify-between rounded-xl border border-zinc-800 bg-[#121215] p-5">
                    <div>
                        <h2 className="text-sm font-medium text-white">Collection Share</h2>
                        <p className="mt-0.5 text-xs text-zinc-500"> Catalog distribution by perfume collection. </p>
                    </div>

                    <div className="my-5 flex items-center justify-center">
                        <div className="relative flex h-36 w-36 items-center justify-center">
                            <svg viewBox="0 0 140 140" className="h-36 w-36 -rotate-90">
                                <circle cx="70" cy="70" r={radius} fill="none" stroke="#27272a" strokeWidth="12" />
                                {donutSegments.map((seg) => (
                                    <circle key={seg.category} cx="70" cy="70" r={radius} fill="none" stroke={seg.color} strokeWidth="12" strokeDasharray={seg.dashArray} strokeDashoffset={seg.dashOffset} />
                                ))}
                            </svg>

                            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
                                <span className="text-xl font-semibold text-white"> {isLoading ? "—" : kpis.totalPerfumes} </span>
                                <span className="text-[11px] text-zinc-500">Perfumes</span>
                            </div>
                        </div>
                    </div>

                    <div className="space-y-2.5 border-t border-zinc-800 pt-4">
                        {collections.length > 0 ? (
                            collections.map((item, idx) => (
                                <div key={item.category} className="flex items-center justify-between text-xs" >
                                    <div className="flex items-center gap-2 text-zinc-300">
                                        <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: DONUT_COLORS[idx % DONUT_COLORS.length], }} />
                                        <span>{item.category}</span>
                                    </div>
                                    <span className="text-zinc-400"> {item.percentage}%{" "} <span className="text-zinc-500">({item.count})</span> </span>
                                </div>
                            ))) : (
                            <p className="text-xs text-zinc-500"> No perfumes in catalog yet. </p>
                        )}

                        <div className="pt-2">
                            <Link href="/dashboard/fragrance" className="inline-flex items-center gap-1 text-xs font-medium text-[#D4AF37] hover:underline" >
                                View all perfumes <ArrowUpRight className="h-3.5 w-3.5" />
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}