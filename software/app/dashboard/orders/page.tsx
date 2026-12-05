"use client";

import React, { useMemo, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { CheckCircle2, Clock, Eye, Mail, MapPin, Phone, Search, ShoppingBag, Truck, X, XCircle } from "lucide-react";

const apiURL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4800";

type OrderStatus = "Pending" | "Confirmed" | "Dispatched" | "Delivered" | "Cancelled";
type PaymentStatus = "Unpaid" | "Paid" | "Refunded";

interface OrderItem {
    fragrance?: string;
    name: string;
    volumeML: number;
    imageURL?: string;
    quantity: number;
    costPrice: number;
    price: number;
}

interface ShippingAddress {
    street: string;
    city: string;
    postalCode?: string;
}

interface OrderRecord {
    _id: string;
    orderNumber: string;
    customerName: string;
    customerEmail: string;
    customerPhone: string;
    shippingAddress: ShippingAddress;
    items: OrderItem[];
    subtotal: number;
    shippingFee: number;
    totalAmount: number;
    totalCost: number;
    netProfit: number;
    paymentMethod: "COD" | "Bank Transfer" | "Card";
    paymentStatus: PaymentStatus;
    orderStatus: OrderStatus;
    notes?: string;
    createdAt: string;
}

interface OrdersResponse {
    success: boolean;
    orders: OrderRecord[];
}

const ORDER_STATUSES: OrderStatus[] = ["Pending", "Confirmed", "Dispatched", "Delivered", "Cancelled"];

const formatPKR = (amount: number) => `PKR ${new Intl.NumberFormat("en-PK", { maximumFractionDigits: 0 }).format(Math.round(amount || 0))}`;

const formatDate = (dateString: string) => {
    const d = new Date(dateString);
    if (Number.isNaN(d.getTime())) return "—";
    return d.toLocaleDateString("en-PK", { day: "2-digit", month: "short", year: "numeric" });
};

const statusBadgeClass = (status: OrderStatus) => {
    switch (status) {
        case "Delivered":
            return "border-emerald-500/30 bg-emerald-500/10 text-emerald-300";
        case "Dispatched":
            return "border-sky-500/30 bg-sky-500/10 text-sky-300";
        case "Confirmed":
            return "border-[#D4AF37]/40 bg-[#D4AF37]/10 text-[#e5c458]";
        case "Cancelled":
            return "border-red-500/30 bg-red-500/10 text-red-300";
        default:
            return "border-zinc-700 bg-zinc-800/70 text-zinc-300";
    }
};

const fetchOrders = async (): Promise<OrdersResponse> => {
    const response = await fetch(`${apiURL}/api/orders`, { method: "GET", credentials: "include" });
    const data = await response.json();
    if (!response.ok) throw new Error(data.message || "Failed to load orders");
    return data;
};

const updateOrderStatusRequest = async ({ id, orderStatus, paymentStatus }: { id: string; orderStatus?: OrderStatus; paymentStatus?: PaymentStatus }) => {
    const response = await fetch(`${apiURL}/api/orders/${id}/status`, {
        method: "PATCH",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ orderStatus, paymentStatus }),
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.message || "Failed to update order");
    return data;
};

export default function AtelierOrdersPage() {
    const queryClient = useQueryClient();

    const [searchQuery, setSearchQuery] = useState("");
    const [statusFilter, setStatusFilter] = useState<"All" | OrderStatus>("All");
    const [selectedOrder, setSelectedOrder] = useState<OrderRecord | null>(null);

    const { data, isLoading, isError, error } = useQuery<OrdersResponse>({
        queryKey: ["atelier-orders"],
        queryFn: fetchOrders,
    });

    const orders = data?.orders ?? [];

    const statusMutation = useMutation({
        mutationFn: updateOrderStatusRequest,
        onSuccess: (res) => {
            queryClient.invalidateQueries({ queryKey: ["atelier-orders"] });
            queryClient.invalidateQueries({ queryKey: ["dashboard-overview"] });
            if (res?.order && selectedOrder?._id === res.order._id) {
                setSelectedOrder(res.order);
            }
        },
    });

    const summary = useMemo(() => {
        const activeOrders = orders.filter((o) => o.orderStatus !== "Cancelled");
        const pendingCount = orders.filter((o) => o.orderStatus === "Pending").length;
        const deliveredCount = orders.filter((o) => o.orderStatus === "Delivered").length;
        const totalProfit = activeOrders.reduce((acc, o) => acc + (Number(o.netProfit) || 0), 0);

        return { total: orders.length, pendingCount, deliveredCount, totalProfit };
    }, [orders]);

    const filteredOrders = useMemo(() => {
        const q = searchQuery.trim().toLowerCase();
        return orders.filter((order) => {
            const matchesStatus = statusFilter === "All" || order.orderStatus === statusFilter;
            if (!matchesStatus) return false;
            if (!q) return true;

            return (
                order.orderNumber.toLowerCase().includes(q) ||
                order.customerName.toLowerCase().includes(q) ||
                order.customerPhone.toLowerCase().includes(q) ||
                order.shippingAddress?.city?.toLowerCase().includes(q)
            );
        });
    }, [orders, searchQuery, statusFilter]);

    return (
        <div className="space-y-6 text-zinc-100">
            {/* Header */}
            <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-semibold tracking-tight text-white">Atelier Orders</h1>
                    <p className="mt-1 text-xs text-zinc-400">Review customer orders, update fulfillment stages, and inspect order profit.</p>
                </div>
            </div>

            {/* Compact Summary Strip */}
            <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
                <div className="rounded-xl border border-zinc-800 bg-[#121215] p-4">
                    <div className="flex items-center justify-between text-xs text-zinc-400">
                        <span>All Orders</span>
                        <ShoppingBag className="h-4 w-4 text-zinc-500" />
                    </div>
                    <p className="mt-2 text-xl font-semibold text-white">{isLoading ? "—" : summary.total}</p>
                </div>

                <div className="rounded-xl border border-zinc-800 bg-[#121215] p-4">
                    <div className="flex items-center justify-between text-xs text-zinc-400">
                        <span>Pending Review</span>
                        <Clock className="h-4 w-4 text-zinc-500" />
                    </div>
                    <p className="mt-2 text-xl font-semibold text-white">{isLoading ? "—" : summary.pendingCount}</p>
                </div>

                <div className="rounded-xl border border-zinc-800 bg-[#121215] p-4">
                    <div className="flex items-center justify-between text-xs text-zinc-400">
                        <span>Delivered</span>
                        <CheckCircle2 className="h-4 w-4 text-zinc-500" />
                    </div>
                    <p className="mt-2 text-xl font-semibold text-white">{isLoading ? "—" : summary.deliveredCount}</p>
                </div>

                <div className="rounded-xl border border-zinc-800 bg-[#121215] p-4">
                    <div className="flex items-center justify-between text-xs text-zinc-400">
                        <span>Active Net Profit</span>
                        <Truck className="h-4 w-4 text-zinc-500" />
                    </div>
                    <p className="mt-2 text-xl font-semibold text-white">{isLoading ? "—" : formatPKR(summary.totalProfit)}</p>
                </div>
            </div>

            {/* Filters & Search */}
            <div className="flex flex-col gap-3 rounded-xl border border-zinc-800 bg-[#121215] p-4 md:flex-row md:items-center md:justify-between">
                <div className="flex flex-wrap items-center gap-1.5">
                    {(["All", ...ORDER_STATUSES] as const).map((tab) => {
                        const active = statusFilter === tab;
                        return (
                            <button key={tab} type="button" onClick={() => setStatusFilter(tab)} className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${active ? "bg-[#D4AF37] text-zinc-950" : "border border-zinc-800 bg-[#09090b] text-zinc-400 hover:text-white"}`}>{tab}</button>
                        );
                    })}
                </div>

                <div className="relative w-full md:w-72">
                    <Search className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-zinc-500" />
                    <input type="text" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder="Search order #, name, phone, city..." className="w-full rounded-lg border border-zinc-800 bg-[#09090b] py-2 pr-3 pl-8 text-xs text-white placeholder:text-zinc-500 focus:border-[#D4AF37] focus:outline-none" />
                </div>
            </div>

            {/* Error State */}
            {isError && (
                <div className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-xs text-red-300">{error instanceof Error ? error.message : "Failed to fetch orders."}</div>
            )}

            {/* Orders Table */}
            <div className="overflow-hidden rounded-xl border border-zinc-800 bg-[#121215]">
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs">
                        <thead className="border-b border-zinc-800 bg-[#09090b]/70 text-zinc-400">
                            <tr>
                                <th className="px-4 py-3 font-medium">Order #</th>
                                <th className="px-4 py-3 font-medium">Customer</th>
                                <th className="px-4 py-3 font-medium">Items</th>
                                <th className="px-4 py-3 font-medium">Total</th>
                                <th className="px-4 py-3 font-medium">Profit</th>
                                <th className="px-4 py-3 font-medium">Payment</th>
                                <th className="px-4 py-3 font-medium">Status</th>
                                <th className="px-4 py-3 text-right font-medium">Details</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-zinc-800/80">
                            {isLoading ? (
                                <tr><td colSpan={8} className="px-4 py-10 text-center text-zinc-500">Loading orders...</td></tr>
                            ) : filteredOrders.length === 0 ? (
                                <tr><td colSpan={8} className="px-4 py-10 text-center text-zinc-500">No orders match the current filter.</td></tr>
                            ) : (
                                filteredOrders.map((order) => {
                                    const totalQty = order.items.reduce((sum, item) => sum + (Number(item.quantity) || 0), 0);
                                    const isCancelled = order.orderStatus === "Cancelled";

                                    return (
                                        <tr key={order._id} className="transition-colors hover:bg-zinc-900/50">
                                            <td className="px-4 py-3.5 font-medium text-white">
                                                <div>{order.orderNumber}</div>
                                                <div className="text-[11px] font-normal text-zinc-500">{formatDate(order.createdAt)}</div>
                                            </td>

                                            <td className="px-4 py-3.5">
                                                <div className="font-medium text-zinc-200">{order.customerName}</div>
                                                <div className="text-[11px] text-zinc-500">{order.shippingAddress?.city || "—"} · {order.customerPhone}</div>
                                            </td>

                                            <td className="px-4 py-3.5 text-zinc-300">{totalQty} {totalQty === 1 ? "bottle" : "bottles"}</td>

                                            <td className="px-4 py-3.5 font-medium text-white">{formatPKR(order.totalAmount)}</td>

                                            <td className="px-4 py-3.5">
                                                <span className={`font-medium ${isCancelled ? "text-zinc-500 line-through" : order.netProfit >= 0 ? "text-emerald-400" : "text-red-400"}`}>{formatPKR(order.netProfit)}</span>
                                            </td>

                                            <td className="px-4 py-3.5">
                                                <div className="text-zinc-300">{order.paymentMethod}</div>
                                                <div className="text-[11px] text-zinc-500">{order.paymentStatus}</div>
                                            </td>

                                            <td className="px-4 py-3.5">
                                                <select
                                                    aria-label={`Change status for ${order.orderNumber}`}
                                                    value={order.orderStatus}
                                                    disabled={statusMutation.isPending}
                                                    onChange={(e) =>
                                                        statusMutation.mutate({
                                                            id: order._id,
                                                            orderStatus: e.target.value as OrderStatus,
                                                            paymentStatus: e.target.value === "Delivered" && order.paymentMethod === "COD" ? "Paid" : order.paymentStatus,
                                                        })
                                                    }
                                                    className={`cursor-pointer rounded-md border px-2.5 py-1 text-xs font-medium focus:outline-none ${statusBadgeClass(order.orderStatus)}`}
                                                >
                                                    {ORDER_STATUSES.map((st) => (
                                                        <option key={st} value={st} className="bg-[#121215] text-zinc-100">{st}</option>
                                                    ))}
                                                </select>
                                            </td>

                                            <td className="px-4 py-3.5 text-right">
                                                <button type="button" onClick={() => setSelectedOrder(order)} className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-zinc-800 bg-[#09090b] px-2.5 py-1.5 text-xs text-zinc-300 transition-colors hover:border-zinc-700 hover:text-white"><Eye className="h-3.5 w-3.5" /> View</button>
                                            </td>
                                        </tr>
                                    );
                                })
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Order Detail / Slip & Profit Drawer */}
            {selectedOrder && (
                <div className="fixed inset-0 z-50 flex justify-end bg-black/70 backdrop-blur-xs">
                    <div className="flex h-full w-full max-w-lg flex-col justify-between overflow-y-auto border-l border-zinc-800 bg-[#121215] p-6 text-zinc-100">
                        <div className="space-y-5">
                            <div className="flex items-start justify-between border-b border-zinc-800 pb-4">
                                <div>
                                    <div className="flex items-center gap-2.5">
                                        <h2 className="text-lg font-semibold text-white">{selectedOrder.orderNumber}</h2>
                                        <span className={`rounded-md border px-2 py-0.5 text-[11px] font-medium ${statusBadgeClass(selectedOrder.orderStatus)}`}>{selectedOrder.orderStatus}</span>
                                    </div>
                                    <p className="mt-1 text-xs text-zinc-500">Placed on {formatDate(selectedOrder.createdAt)} · {selectedOrder.paymentMethod} ({selectedOrder.paymentStatus})</p>
                                </div>

                                <button type="button" onClick={() => setSelectedOrder(null)} className="cursor-pointer rounded-lg border border-zinc-800 bg-[#09090b] p-1.5 text-zinc-400 hover:text-white"><X className="h-4 w-4" /></button>
                            </div>

                            {/* Customer & Shipping Info */}
                            <div className="space-y-2 rounded-xl border border-zinc-800 bg-[#09090b] p-4 text-xs">
                                <div className="font-medium text-white">{selectedOrder.customerName}</div>
                                <div className="flex items-center gap-2 text-zinc-400"><Phone className="h-3.5 w-3.5 text-zinc-500" /><span>{selectedOrder.customerPhone}</span></div>
                                <div className="flex items-center gap-2 text-zinc-400"><Mail className="h-3.5 w-3.5 text-zinc-500" /><span>{selectedOrder.customerEmail}</span></div>
                                <div className="flex items-start gap-2 text-zinc-400">
                                    <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-zinc-500" />
                                    <span>{selectedOrder.shippingAddress?.street}, {selectedOrder.shippingAddress?.city}{selectedOrder.shippingAddress?.postalCode ? ` (${selectedOrder.shippingAddress.postalCode})` : ""}</span>
                                </div>
                                {selectedOrder.notes && (
                                    <div className="border-t border-zinc-800/80 pt-2 text-zinc-400"><span className="text-zinc-500">Note: </span>{selectedOrder.notes}</div>
                                )}
                            </div>

                            {/* Ordered Items */}
                            <div className="space-y-2.5">
                                <h3 className="text-xs font-medium text-zinc-400">Ordered Fragrances</h3>
                                <div className="divide-y divide-zinc-800 rounded-xl border border-zinc-800 bg-[#09090b]">
                                    {selectedOrder.items.map((item, idx) => {
                                        const itemProfit = ((Number(item.price) || 0) - (Number(item.costPrice) || 0)) * (Number(item.quantity) || 1);

                                        return (
                                            <div key={`${item.name}-${idx}`} className="flex items-center justify-between gap-3 p-3 text-xs">
                                                <div>
                                                    <div className="font-medium text-white">{item.name} <span className="font-normal text-zinc-500">({item.volumeML}ml) × {item.quantity}</span></div>
                                                    <div className="mt-0.5 text-[11px] text-zinc-500">Cost {formatPKR(item.costPrice)} · Sell {formatPKR(item.price)}</div>
                                                </div>

                                                <div className="text-right">
                                                    <div className="font-medium text-white">{formatPKR((Number(item.price) || 0) * (Number(item.quantity) || 1))}</div>
                                                    <div className="text-[11px] text-emerald-400">+{formatPKR(itemProfit)} profit</div>
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>

                            {/* Totals & Admin Profit Breakdown */}
                            <div className="space-y-2 rounded-xl border border-zinc-800 bg-[#09090b] p-4 text-xs">
                                <div className="flex justify-between text-zinc-400"><span>Subtotal</span><span className="text-zinc-200">{formatPKR(selectedOrder.subtotal)}</span></div>
                                <div className="flex justify-between text-zinc-400"><span>Shipping Fee</span><span className="text-zinc-200">{formatPKR(selectedOrder.shippingFee)}</span></div>
                                <div className="flex justify-between border-t border-zinc-800 pt-2 text-sm font-semibold text-white"><span>Order Total</span><span>{formatPKR(selectedOrder.totalAmount)}</span></div>
                                <div className="flex justify-between border-t border-zinc-800/80 pt-2 text-xs">
                                    <span className="text-zinc-400">Total Cost ({formatPKR(selectedOrder.totalCost)})</span>
                                    <span className="font-medium text-emerald-400">Net Profit: {formatPKR(selectedOrder.netProfit)}</span>
                                </div>
                            </div>
                        </div>

                        <div className="mt-6 flex items-center justify-between border-t border-zinc-800 pt-4">
                            <button
                                type="button"
                                onClick={() => statusMutation.mutate({ id: selectedOrder._id, orderStatus: "Cancelled" })}
                                disabled={statusMutation.isPending || selectedOrder.orderStatus === "Cancelled"}
                                className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-red-500/30 bg-red-500/10 px-3.5 py-2 text-xs font-medium text-red-300 transition-colors hover:bg-red-500/20 disabled:opacity-40"
                            >
                                <XCircle className="h-3.5 w-3.5" /> Cancel Order
                            </button>

                            <button type="button" onClick={() => setSelectedOrder(null)} className="cursor-pointer rounded-lg bg-[#D4AF37] px-4 py-2 text-xs font-semibold text-zinc-950 transition-colors hover:bg-[#e0bc46]">Done</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}