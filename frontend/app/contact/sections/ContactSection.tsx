"use client";

import { useState, FormEvent } from "react";
import Image from "next/image";
import { useMutation } from "@tanstack/react-query";

const API_URL = (process.env.NEXT_PUBLIC_API_URL || "http://localhost:4800").replace(/\/+$/, "");

interface MessagePayload {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

async function postMessage(payload: MessagePayload) {
  const res = await fetch(`${API_URL}/api/messages`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  const rawText = await res.text();
  let data: { message?: string } = {};
  try {
    data = rawText ? JSON.parse(rawText) : {};
  } catch {
    throw new Error(`Server returned non-JSON (${res.status}). Check /api/messages route & port 4800.`);
  }

  if (!res.ok) throw new Error(data.message || `Request failed (${res.status})`);
  return data;
}

export default function ContactSection() {
  const [form, setForm] = useState<MessagePayload>({
    name: "",
    email: "",
    phone: "",
    subject: "Private Consultation",
    message: "",
  });

  const { mutate, isPending, isSuccess, isError, error, reset } = useMutation({
    mutationFn: postMessage,
    onSuccess: () => {
      setForm({ name: "", email: "", phone: "", subject: "Private Consultation", message: "" });
    },
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.phone.trim() || !form.message.trim()) return;
    mutate(form);
  };

  return (
    <section className="bg-[#0A0A0A] text-white pt-30 pb-20 border-b border-[#B89768]/30">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="pb-8 border-b border-white/15 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.28em] text-[#D4B483]">— Private Concierge</p>
            <h1 className="mt-2 font-serif font-bold text-4xl sm:text-6xl leading-[1.06]">Speak With The Atelier.</h1>
          </div>
          <p className="text-xs sm:text-sm text-white/75 max-w-md">Private scent consultations, discovery sets, and bespoke collector inquiries.</p>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-6">
            <div className="relative aspect-[4/3] w-full overflow-hidden border border-[#B89768]/40 bg-[#141311]">
              <Image src="/images/products/atelier-lounge.webp" alt="Royal Maison private consultation lounge" fill priority sizes="(max-width: 1024px) 100vw, 45vw" className="object-cover" />
            </div>

            <div className="p-6 bg-[#12110F] border border-white/10 space-y-3 text-xs sm:text-sm text-white/80">
              <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#D4B483]">Atelier Hours &amp; Direct Desk</p>
              <p>Mon–Sat, 11:00 AM – 8:00 PM · By Appointment Only</p>
              <p className="text-white/90 font-medium">itscall.ayan@gmail.com · +92 310 3805137</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="lg:col-span-7 bg-[#FAF8F5] text-[#141414] p-7 sm:p-10 border border-[#B89768]/40 space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-[0.2em] text-[#6E5837] mb-2">Full Name</label>
                <input type="text" required value={form.name} onChange={(e) => { reset(); setForm({ ...form, name: e.target.value }); }} placeholder="Your name" className="w-full bg-white border border-[#141414]/20 px-4 py-3 text-sm outline-none focus:border-[#8C7046] transition-colors" />
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase tracking-[0.2em] text-[#6E5837] mb-2">Email Address</label>
                <input type="email" required value={form.email} onChange={(e) => { reset(); setForm({ ...form, email: e.target.value }); }} placeholder="you@example.com" className="w-full bg-white border border-[#141414]/20 px-4 py-3 text-sm outline-none focus:border-[#8C7046] transition-colors" />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-[0.2em] text-[#6E5837] mb-2">Phone / WhatsApp</label>
                <input type="tel" required value={form.phone} onChange={(e) => { reset(); setForm({ ...form, phone: e.target.value }); }} placeholder="03XX XXXXXXX" className="w-full bg-white border border-[#141414]/20 px-4 py-3 text-sm outline-none focus:border-[#8C7046] transition-colors" />
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase tracking-[0.2em] text-[#6E5837] mb-2">Inquiry Subject</label>
                <select value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} className="w-full bg-white border border-[#141414]/20 px-4 py-3 text-sm outline-none focus:border-[#8C7046] transition-colors">
                  <option>Private Consultation</option>
                  <option>3ml Discovery Set</option>
                  <option>Small-Batch Allocation</option>
                  <option>Order &amp; Concierge Support</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase tracking-[0.2em] text-[#6E5837] mb-2">Message</label>
              <textarea rows={4} required value={form.message} onChange={(e) => { reset(); setForm({ ...form, message: e.target.value }); }} placeholder="Tell us which notes, extraits, or sessions interest you..." className="w-full bg-white border border-[#141414]/20 px-4 py-3 text-sm outline-none focus:border-[#8C7046] transition-colors resize-none" />
            </div>

            <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
              <button type="submit" disabled={isPending} className="bg-[#0A0A0A] text-[#FAF8F5] font-bold px-8 py-3.5 text-xs uppercase tracking-[0.22em] hover:bg-[#8C7046] transition-colors disabled:opacity-50 cursor-pointer">{isPending ? "Sending..." : "Send Inquiry ->"}</button>

              {isSuccess && <p className="text-xs font-semibold text-[#6E5837]">Inquiry received — our atelier concierge will reply shortly.</p>}
              {isError && <p className="text-xs font-semibold text-[#8C2D19]">{error instanceof Error ? error.message : "Failed to send inquiry."}</p>}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}