"use client";

import React, { useState } from "react";
import { X, Plus, Minus, Trash2, ShoppingBag, ArrowLeft, CheckCircle2, Printer, Copy, Check, Loader2 } from "lucide-react";
import { useStorefront, OrderSlip } from "../context/StorefrontContext";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4800";
const scrollClass = "max-h-[62vh] overflow-y-auto px-6 py-5 space-y-4 [scrollbar-width:thin] [scrollbar-color:#D4AF37_#141414] [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-track]:bg-[#141414] [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-[#D4AF37]/60 hover:[&::-webkit-scrollbar-thumb]:bg-[#D4AF37]";

const formatPKR = (amount: number) => `PKR ${new Intl.NumberFormat("en-PK", { maximumFractionDigits: 0 }).format(Math.round(amount || 0))}`;

const formatSlipDate = (dateStr?: string) => {
  const d = dateStr ? new Date(dateStr) : new Date();
  if (Number.isNaN(d.getTime())) return "05 Dec 2026";
  return d.toLocaleString("en-PK", { dateStyle: "medium", timeStyle: "short" });
};

export default function BagDrawer() {
  const { cart, subtotal, bagOpen, closeBag, updateQty, removeFromCart, clearCart, resolveImageUrl, lastOrderSlip, setLastOrderSlip } = useStorefront();

  const [step, setStep] = useState<"bag" | "checkout" | "slip">("bag");
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [copied, setCopied] = useState(false);

  const [customerName, setCustomerName] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [street, setStreet] = useState("");
  const [city, setCity] = useState("");
  const [postalCode, setPostalCode] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<"COD" | "Bank Transfer" | "Card">("COD");
  const [notes, setNotes] = useState("");

  if (!bagOpen) return null;

  const activeSlip: OrderSlip | null = step === "slip" ? lastOrderSlip : null;
  const shippingFee = subtotal === 0 || subtotal >= 10000 ? 0 : 250;
  const grandTotal = subtotal + shippingFee;

  const handleClose = () => {
    setErrorMsg("");
    if (step === "slip") setStep("bag");
    closeBag();
  };

  const handleCheckoutSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    if (!customerName.trim() || !customerEmail.trim() || !customerPhone.trim()) {
      setErrorMsg("Please enter your name, email, and phone number.");
      return;
    }
    if (!street.trim() || !city.trim()) {
      setErrorMsg("Please enter your street address and city.");
      return;
    }
    if (cart.length === 0) {
      setErrorMsg("Your bag is empty.");
      return;
    }

    try {
      setSubmitting(true);
      const payload = {
        customerName: customerName.trim(),
        customerEmail: customerEmail.trim(),
        customerPhone: customerPhone.trim(),
        shippingAddress: {
          street: street.trim(),
          city: city.trim(),
          postalCode: postalCode.trim(),
        },
        items: cart.map((row) => ({
          fragranceId: row.fragrance._id,
          quantity: row.quantity,
        })),
        shippingFee,
        paymentMethod,
        notes: notes.trim(),
      };

      const res = await fetch(`${API_URL}/api/orders`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();

      if (!res.ok || !data.success || !data.slip) {
        setErrorMsg(data.message || "Could not place order. Please try again.");
        return;
      }

      setLastOrderSlip(data.slip);
      clearCart();
      setStep("slip");
    } catch {
      setErrorMsg("Network error while placing order.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleCopyOrderNo = async (orderNumber: string) => {
    try {
      await navigator.clipboard.writeText(orderNumber);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore clipboard error
    }
  };

  const handlePrintSlip = (slip: OrderSlip) => {
    const printWindow = window.open("", "_blank", "width=780,height=920");
    if (!printWindow) {
      window.print();
      return;
    }

    const origin = window.location.origin;
    const rowsHtml = slip.items
      .map(
        (item) => `
          <tr>
            <td style="padding:10px 8px;border-bottom:1px solid #e5e7eb;">
              <div style="font-weight:600;color:#111827;">${item.name}</div>
              <div style="font-size:12px;color:#6b7280;">${item.volumeML}ml × ${item.quantity} (${formatPKR(item.price)} each)</div>
            </td>
            <td style="padding:10px 8px;border-bottom:1px solid #e5e7eb;text-align:right;font-weight:600;color:#111827;">
              ${formatPKR(item.price * item.quantity)}
            </td>
          </tr>
        `
      )
      .join("");

    printWindow.document.write(`
      <!DOCTYPE html>
      <html>
        <head>
          <title>Order Slip - ${slip.orderNumber} | Royal Maison</title>
          <style>
            body { font-family: Georgia, 'Times New Roman', serif; margin: 0; padding: 28px; background: #ffffff; color: #111827; }
            .slip-box { max-width: 660px; margin: 0 auto; border: 1px solid #d4af37; border-radius: 12px; padding: 24px; }
            .header { display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid #e5e7eb; padding-bottom: 16px; gap: 12px; }
            .brand { display: flex; align-items: center; gap: 12px; }
            .brand img { height: 44px; width: auto; object-fit: contain; }
            .ref-box { margin-top: 16px; display: flex; justify-content: space-between; align-items: center; background: #fafafa; border: 1px solid #e5e7eb; border-radius: 8px; padding: 12px 16px; font-family: sans-serif; }
            .grid { margin-top: 16px; display: grid; grid-template-columns: 1fr 1fr; gap: 16px; font-family: sans-serif; font-size: 13px; border-bottom: 1px solid #e5e7eb; padding-bottom: 16px; }
            table { width: 100%; border-collapse: collapse; margin-top: 12px; font-family: sans-serif; font-size: 13px; }
            .totals { margin-top: 14px; font-family: sans-serif; font-size: 13px; }
            .row { display: flex; justify-content: space-between; margin: 6px 0; color: #374151; }
            .grand { display: flex; justify-content: space-between; margin-top: 10px; padding-top: 10px; border-top: 1px solid #d1d5db; font-size: 16px; font-weight: 700; color: #111827; }
            .footer { margin-top: 20px; padding-top: 12px; border-top: 1px solid #e5e7eb; text-align: center; font-family: sans-serif; font-size: 11px; color: #6b7280; }
            @media print { body { padding: 0; } .slip-box { border: none; padding: 0; max-width: 100%; } }
          </style>
        </head>
        <body>
          <div class="slip-box">
            <div class="header">
              <div class="brand">
                <img src="${origin}/images/main/logo.webp" alt="Royal Maison" />
                <div>
                  <div style="font-size:20px;font-weight:700;letter-spacing:1px;">ROYAL MAISON</div>
                  <div style="font-family:sans-serif;font-size:10px;letter-spacing:2px;text-transform:uppercase;color:#6b7280;">Haute Parfumerie · Official Order Slip</div>
                </div>
              </div>
              <div style="text-align:right;font-family:sans-serif;font-size:12px;">
                <div style="font-weight:600;color:#047857;">Order Confirmed</div>
                <div style="color:#6b7280;">${formatSlipDate(slip.createdAt)}</div>
              </div>
            </div>

            <div class="ref-box">
              <div>
                <div style="font-size:10px;text-transform:uppercase;letter-spacing:2px;color:#6b7280;">Order Reference</div>
                <div style="font-family:monospace;font-size:18px;font-weight:700;color:#111827;">${slip.orderNumber}</div>
              </div>
              <div style="font-size:12px;color:#374151;text-align:right;">
                ${slip.paymentMethod} · ${slip.paymentStatus}<br/>
                Status: <strong>${slip.orderStatus}</strong>
              </div>
            </div>

            <div class="grid">
              <div>
                <div style="font-size:10px;text-transform:uppercase;letter-spacing:1.5px;color:#6b7280;margin-bottom:4px;">Customer</div>
                <div style="font-weight:600;">${slip.customerName}</div>
                <div style="color:#4b5563;">${slip.customerPhone}</div>
                <div style="color:#4b5563;">${slip.customerEmail}</div>
              </div>
              <div>
                <div style="font-size:10px;text-transform:uppercase;letter-spacing:1.5px;color:#6b7280;margin-bottom:4px;">Delivery Address</div>
                <div>${slip.shippingAddress.street}, ${slip.shippingAddress.city}${slip.shippingAddress.postalCode ? ` (${slip.shippingAddress.postalCode})` : ""}</div>
              </div>
            </div>

            <table>
              <thead>
                <tr style="border-bottom:1px solid #d1d5db;color:#6b7280;font-size:11px;text-transform:uppercase;">
                  <th style="text-align:left;padding:8px;">Fragrance</th>
                  <th style="text-align:right;padding:8px;">Amount</th>
                </tr>
              </thead>
              <tbody>${rowsHtml}</tbody>
            </table>

            <div class="totals">
              <div class="row"><span>Subtotal</span><span>${formatPKR(slip.subtotal)}</span></div>
              <div class="row"><span>Shipping</span><span>${slip.shippingFee === 0 ? "Complimentary" : formatPKR(slip.shippingFee)}</span></div>
              <div class="grand"><span>Total Amount</span><span>${formatPKR(slip.totalAmount)}</span></div>
            </div>

            <div class="footer">Thank you for choosing Royal Maison — Crafted for Distinction</div>
          </div>
          <script>
            window.onload = function () {
              setTimeout(function () {
                window.print();
              }, 250);
            };
          </script>
        </body>
      </html>
    `);
    printWindow.document.close();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
      <div onClick={handleClose} className="fixed inset-0 bg-black/80 backdrop-blur-xs" />

      <div className="relative z-10 flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-[#D4AF37]/35 bg-[#111114] text-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-white/10 bg-[#151519] px-6 py-4">
          <div className="flex items-center gap-3">
            {step === "checkout" && (
              <button type="button" onClick={() => { setErrorMsg(""); setStep("bag"); }} aria-label="Back to bag" className="cursor-pointer rounded-lg border border-white/15 p-2 text-white/75 transition hover:border-[#D4AF37] hover:text-[#D4AF37]"><ArrowLeft className="h-4 w-4" /></button>
            )}
            <img src="/images/main/logo.webp" alt="Royal Maison" className="h-9 w-auto object-contain" />
            <div>
              <p className="text-[9px] uppercase tracking-[0.28em] text-[#D4AF37]">Royal Maison</p>
              <h2 className="font-serif text-xl text-white">{step === "slip" ? "Official Order Slip" : step === "checkout" ? "Atelier Checkout" : "Shopping Bag"}</h2>
            </div>
          </div>
          <button type="button" onClick={handleClose} aria-label="Close modal" className="cursor-pointer rounded-lg border border-white/15 p-2 text-white/75 transition hover:border-[#D4AF37] hover:text-[#D4AF37]"><X className="h-4 w-4" /></button>
        </div>

        {step === "bag" && (
          <>
            <div className={scrollClass}>
              {cart.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-14 text-center">
                  <ShoppingBag className="mb-3 h-10 w-10 text-[#D4AF37]/50" />
                  <p className="font-serif text-lg text-white">Your bag is currently empty</p>
                  <p className="mt-1 text-xs text-white/50">Add fragrances from the collection to place an order.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {cart.map((row) => (
                    <div key={row.fragrance._id} className="flex gap-3.5 rounded-xl border border-white/10 bg-[#17171C] p-3.5">
                      <img src={resolveImageUrl(row.fragrance.imageURL)} alt={row.fragrance.name} className="h-20 w-16 shrink-0 rounded-lg border border-white/10 object-cover" />
                      <div className="flex min-w-0 flex-1 flex-col justify-between">
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <p className="truncate font-serif text-sm text-white">{row.fragrance.name}</p>
                            <p className="text-[10px] uppercase tracking-[0.16em] text-[#D4AF37]/80">{row.fragrance.category} · {row.fragrance.volumeML}ml</p>
                          </div>
                          <button type="button" onClick={() => removeFromCart(row.fragrance._id)} aria-label="Remove item" className="cursor-pointer text-white/40 transition hover:text-red-400"><Trash2 className="h-4 w-4" /></button>
                        </div>

                        <div className="mt-3 flex items-center justify-between">
                          <div className="inline-flex items-center rounded-lg border border-white/15 bg-[#0C0C0F]">
                            <button type="button" onClick={() => updateQty(row.fragrance._id, row.quantity - 1)} aria-label="Decrease quantity" className="cursor-pointer px-2 py-1 text-white/75 transition hover:text-[#D4AF37]"><Minus className="h-3 w-3" /></button>
                            <span className="px-2 text-xs font-medium text-white">{row.quantity}</span>
                            <button type="button" onClick={() => updateQty(row.fragrance._id, row.quantity + 1)} aria-label="Increase quantity" className="cursor-pointer px-2 py-1 text-white/75 transition hover:text-[#D4AF37]"><Plus className="h-3 w-3" /></button>
                          </div>
                          <span className="text-xs font-semibold text-white">{formatPKR(row.fragrance.price * row.quantity)}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {cart.length > 0 && (
              <div className="flex flex-col gap-3 border-t border-white/10 bg-[#151519] px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="space-y-0.5 text-xs">
                  <p className="text-white/60">Subtotal: <span className="text-white">{formatPKR(subtotal)}</span> · Delivery: <span className="text-white">{shippingFee === 0 ? "Free" : formatPKR(shippingFee)}</span></p>
                  <p className="text-sm font-semibold text-white">Total Payable: <span className="text-[#D4AF37]">{formatPKR(grandTotal)}</span></p>
                </div>
                <button type="button" onClick={() => { setErrorMsg(""); setStep("checkout"); }} className="cursor-pointer rounded-lg bg-[#D4AF37] px-6 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-black transition hover:bg-[#e0be53]">Proceed to Checkout</button>
              </div>
            )}
          </>
        )}

        {step === "checkout" && (
          <form onSubmit={handleCheckoutSubmit} className="flex flex-1 flex-col overflow-hidden">
            <div className={scrollClass}>
              {errorMsg && (
                <div className="rounded-lg border border-red-500/30 bg-red-500/10 px-3.5 py-2.5 text-xs text-red-300">{errorMsg}</div>
              )}

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <input type="text" required value={customerName} onChange={(e) => setCustomerName(e.target.value)} placeholder="Full Name *" className="w-full rounded-lg border border-white/15 bg-[#17171C] px-3.5 py-2.5 text-xs text-white placeholder:text-white/40 focus:border-[#D4AF37] focus:outline-none" />
                <input type="tel" required value={customerPhone} onChange={(e) => setCustomerPhone(e.target.value)} placeholder="Phone / WhatsApp *" className="w-full rounded-lg border border-white/15 bg-[#17171C] px-3.5 py-2.5 text-xs text-white placeholder:text-white/40 focus:border-[#D4AF37] focus:outline-none" />
              </div>

              <input type="email" required value={customerEmail} onChange={(e) => setCustomerEmail(e.target.value)} placeholder="Email Address *" className="w-full rounded-lg border border-white/15 bg-[#17171C] px-3.5 py-2.5 text-xs text-white placeholder:text-white/40 focus:border-[#D4AF37] focus:outline-none" />

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <input type="text" required value={street} onChange={(e) => setStreet(e.target.value)} placeholder="House / Street / Area *" className="sm:col-span-2 w-full rounded-lg border border-white/15 bg-[#17171C] px-3.5 py-2.5 text-xs text-white placeholder:text-white/40 focus:border-[#D4AF37] focus:outline-none" />
                <input type="text" required value={city} onChange={(e) => setCity(e.target.value)} placeholder="City *" className="w-full rounded-lg border border-white/15 bg-[#17171C] px-3.5 py-2.5 text-xs text-white placeholder:text-white/40 focus:border-[#D4AF37] focus:outline-none" />
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <input type="text" value={postalCode} onChange={(e) => setPostalCode(e.target.value)} placeholder="Postal Code (Optional)" className="w-full rounded-lg border border-white/15 bg-[#17171C] px-3.5 py-2.5 text-xs text-white placeholder:text-white/40 focus:border-[#D4AF37] focus:outline-none" />
                <div className="grid grid-cols-3 gap-1.5">
                  {(["COD", "Bank Transfer", "Card"] as const).map((method) => (
                    <button key={method} type="button" onClick={() => setPaymentMethod(method)} className={`cursor-pointer rounded-lg border px-2 py-2 text-[10px] font-medium transition ${paymentMethod === method ? "border-[#D4AF37] bg-[#D4AF37]/15 text-[#D4AF37]" : "border-white/15 bg-[#17171C] text-white/65 hover:text-white"}`}>{method}</button>
                  ))}
                </div>
              </div>

              <textarea rows={2} value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Gift wrapping or delivery instructions (Optional)..." className="w-full rounded-lg border border-white/15 bg-[#17171C] px-3.5 py-2 text-xs text-white placeholder:text-white/40 focus:border-[#D4AF37] focus:outline-none" />
            </div>

            <div className="flex flex-col gap-3 border-t border-white/10 bg-[#151519] px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="text-xs text-white/70">Payable Total ({shippingFee === 0 ? "Free Delivery" : `+${formatPKR(shippingFee)} Delivery`}): <span className="text-sm font-semibold text-[#D4AF37]">{formatPKR(grandTotal)}</span></div>
              <button type="submit" disabled={submitting} className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#D4AF37] px-6 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-black transition hover:bg-[#e0be53] disabled:opacity-50">
                {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
                <span>{submitting ? "Placing Order..." : "Confirm Order"}</span>
              </button>
            </div>
          </form>
        )}

        {step === "slip" && activeSlip && (
          <>
            <div className={scrollClass}>
              <div id="royal-maison-print-slip" className="rounded-xl border border-[#D4AF37]/40 bg-[#17171C] p-5">
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-white/10 pb-4">
                  <div className="flex items-center gap-3">
                    <img src="/images/main/logo.webp" alt="Royal Maison" className="h-11 w-auto object-contain" />
                    <div>
                      <p className="font-serif text-lg tracking-wide text-[#D4AF37]">ROYAL MAISON</p>
                      <p className="text-[10px] uppercase tracking-[0.22em] text-white/55">Haute Parfumerie · Official Order Slip</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-400"><CheckCircle2 className="h-3.5 w-3.5" />Order Confirmed</span>
                    <p className="mt-0.5 text-[11px] text-white/50">{formatSlipDate(activeSlip.createdAt)}</p>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-white/10 bg-[#0D0D10] px-4 py-3">
                  <div>
                    <span className="block text-[9px] uppercase tracking-[0.24em] text-white/45">Order Reference</span>
                    <span className="font-mono text-base font-bold text-[#D4AF37]">{activeSlip.orderNumber}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="rounded border border-white/15 px-2.5 py-1 text-[10px] uppercase tracking-wider text-white/75">{activeSlip.paymentMethod} · {activeSlip.paymentStatus}</span>
                    <button type="button" onClick={() => handleCopyOrderNo(activeSlip.orderNumber)} className="inline-flex cursor-pointer items-center gap-1 rounded border border-white/15 px-2.5 py-1 text-[11px] text-white/80 transition hover:border-[#D4AF37] hover:text-[#D4AF37]">
                      {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
                      <span>{copied ? "Copied" : "Copy"}</span>
                    </button>
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-1 gap-3 border-b border-white/10 pb-4 text-xs sm:grid-cols-2">
                  <div>
                    <p className="text-[9px] uppercase tracking-[0.22em] text-[#D4AF37]">Customer</p>
                    <p className="mt-1 font-medium text-white">{activeSlip.customerName}</p>
                    <p className="text-white/60">{activeSlip.customerPhone} · {activeSlip.customerEmail}</p>
                  </div>
                  <div>
                    <p className="text-[9px] uppercase tracking-[0.22em] text-[#D4AF37]">Delivery Address</p>
                    <p className="mt-1 text-white/80">{activeSlip.shippingAddress.street}, {activeSlip.shippingAddress.city}{activeSlip.shippingAddress.postalCode ? ` (${activeSlip.shippingAddress.postalCode})` : ""}</p>
                    <p className="text-[11px] text-white/50">Status: {activeSlip.orderStatus}</p>
                  </div>
                </div>

                <div className="mt-4">
                  <p className="mb-2 text-[9px] uppercase tracking-[0.22em] text-[#D4AF37]">Fragrances Ordered</p>
                  <div className="divide-y divide-white/10">
                    {activeSlip.items.map((item, idx) => (
                      <div key={`${item.name}-${idx}`} className="flex items-center justify-between py-2.5 text-xs">
                        <div>
                          <p className="font-medium text-white">{item.name}</p>
                          <p className="text-[11px] text-white/50">{item.volumeML}ml × {item.quantity}</p>
                        </div>
                        <span className="font-semibold text-white">{formatPKR(item.price * item.quantity)}</span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-3 space-y-1.5 border-t border-white/10 pt-3 text-xs">
                    <div className="flex justify-between text-white/60"><span>Subtotal</span><span>{formatPKR(activeSlip.subtotal)}</span></div>
                    <div className="flex justify-between text-white/60"><span>Shipping</span><span>{activeSlip.shippingFee === 0 ? "Complimentary" : formatPKR(activeSlip.shippingFee)}</span></div>
                    <div className="flex justify-between pt-1 text-sm font-bold text-white"><span>Total Amount</span><span className="text-[#D4AF37]">{formatPKR(activeSlip.totalAmount)}</span></div>
                  </div>
                </div>

                <p className="mt-4 border-t border-white/10 pt-3 text-center text-[10px] tracking-wider text-white/45">Thank you for choosing Royal Maison — Crafted for Distinction</p>
              </div>
            </div>

            <div className="flex gap-3 border-t border-white/10 bg-[#151519] px-6 py-4">
              <button type="button" onClick={() => handlePrintSlip(activeSlip)} className="inline-flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-lg border border-white/20 py-2.5 text-xs font-medium text-white transition hover:border-[#D4AF37] hover:text-[#D4AF37]"><Printer className="h-4 w-4" /><span>Print Slip</span></button>
              <button type="button" onClick={handleClose} className="flex-1 cursor-pointer rounded-lg bg-[#D4AF37] py-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-black transition hover:bg-[#e0be53]">X</button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}   