"use client";

import { useEffect, useState, FormEvent } from "react";
import { useMutation } from "@tanstack/react-query";
import { ArrowRight, Clock, Mail, MapPin, Phone } from "lucide-react";
import { useCustomerAuth } from "../../context/CustomerAuthContext";

const API_URL = (process.env.NEXT_PUBLIC_API_URL || "http://localhost:4800").replace(/\/+$/, "");

interface MessagePayload {
  phone: string;
  subject: string;
  message: string;
}

async function postMessage(payload: MessagePayload) {
  const res = await fetch(`${API_URL}/api/messages`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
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

const inputClass =
  "w-full rounded-xl bg-[#16120E] border border-[#C6A46D]/25 px-4 py-3.5 text-sm sm:text-base text-[#FAF7F2] placeholder:text-[#CFC5B4]/40 outline-none focus:border-[#DFC18D] transition-colors";
const labelClass = "block text-[11px] font-medium uppercase tracking-[0.2em] text-[#DFC18D] mb-2";

export default function ContactSection() {
  const { customer, openAuth } = useCustomerAuth();
  const [form, setForm] = useState<MessagePayload>({
    phone: customer?.phone || "",
    subject: "Private Consultation",
    message: "",
  });

  useEffect(() => {
    if (customer) setForm((current) => ({ ...current, phone: current.phone || customer.phone || "" }));
  }, [customer]);

  const { mutate, isPending, isSuccess, isError, error, reset } = useMutation({
    mutationFn: postMessage,
    onSuccess: () => {
      setForm({ phone: customer?.phone || "", subject: "Private Consultation", message: "" });
    },
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!customer) return;
    if (!form.subject.trim() || !form.message.trim()) return;
    mutate(form);
  };

  return (
    <section className="relative bg-[#16120E] text-[#FAF7F2] pt-32 pb-20 border-b border-[#C6A46D]/25 overflow-hidden">
      <div className="pointer-events-none absolute top-10 right-0 w-96 h-96 rounded-full bg-[#C6A46D]/10 blur-3xl" />

      <div className="relative z-10 max-w-[1380px] mx-auto px-6 md:px-12">
        <div className="pb-8 border-b border-[#C6A46D]/20 flex flex-col md:flex-row md:items-end justify-between gap-5">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="w-7 h-[1px] bg-[#C6A46D]" />
              <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#DFC18D]">Private Concierge</p>
            </div>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl leading-[1.06]">
              Speak With <span className="italic text-[#DFC18D] font-normal">The Atelier.</span>
            </h1>
          </div>
          <p className="text-sm sm:text-base text-[#CFC5B4]/80 max-w-md leading-relaxed">
            Private scent consultations, discovery sets, order assistance, and bespoke collector inquiries.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          <div className="lg:col-span-5 rounded-3xl p-8 sm:p-10 bg-[#F2ECE1] text-[#1C1612] border border-[#C6A46D]/50 shadow-[0_20px_50px_rgba(0,0,0,0.3)] flex flex-col justify-between gap-8">
            <div className="space-y-6">
              <div>
                <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#8B6A3E]">Atelier Hours &amp; Direct Desk</p>
                <h2 className="mt-2 font-serif text-2xl sm:text-3xl text-[#1C1612]">Direct Concierge</h2>
                <p className="mt-2 text-xs sm:text-sm text-[#665B50] leading-relaxed">
                  Reach our fragrance specialists directly for scent recommendations, bottle availability, or order support.
                </p>
              </div>

              <div className="space-y-4 pt-2 text-sm sm:text-base text-[#1C1612]">
                <div className="flex items-center gap-4">
                  <span className="w-10 h-10 rounded-full bg-[#FAF7F2] border border-[#C6A46D]/45 flex items-center justify-center shrink-0">
                    <Phone className="w-4 h-4 text-[#8B6A3E]" />
                  </span>
                  <span>+92 310 3805137</span>
                </div>
                <div className="flex items-center gap-4">
                  <span className="w-10 h-10 rounded-full bg-[#FAF7F2] border border-[#C6A46D]/45 flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4 text-[#8B6A3E]" />
                  </span>
                  <span>itscall.ayan@gmail.com</span>
                </div>
                <div className="flex items-center gap-4">
                  <span className="w-10 h-10 rounded-full bg-[#FAF7F2] border border-[#C6A46D]/45 flex items-center justify-center shrink-0">
                    <Clock className="w-4 h-4 text-[#8B6A3E]" />
                  </span>
                  <span>Mon–Sat, 11:00 AM – 8:00 PM</span>
                </div>
                <div className="flex items-center gap-4">
                  <span className="w-10 h-10 rounded-full bg-[#FAF7F2] border border-[#C6A46D]/45 flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4 text-[#8B6A3E]" />
                  </span>
                  <span>By Appointment Only — Private Atelier</span>
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-[#1C1612]/10 text-xs sm:text-sm text-[#665B50]">Replies within a few business hours · Nationwide delivery across Pakistan.</div>
          </div>

          {customer ? <form
            onSubmit={handleSubmit}
            className="lg:col-span-7 rounded-3xl bg-[#211B16] text-[#FAF7F2] p-8 sm:p-12 border border-[#C6A46D]/35 shadow-[0_24px_60px_rgba(0,0,0,0.4)] space-y-6"
          >
            <div className="pb-5 border-b border-[#C6A46D]/20">
              <h2 className="font-serif text-3xl sm:text-4xl text-[#FAF7F2]">Send an Inquiry</h2>
              <p className="mt-1.5 text-xs sm:text-sm text-[#CFC5B4]/75">Share your preferred notes, fragrance questions, or order details below.</p>
              <p className="mt-4 rounded-xl border border-[#C6A46D]/20 bg-[#16120E]/60 px-4 py-3 text-xs sm:text-sm text-[#CFC5B4]/75">Sending as <span className="text-[#FAF7F2]">{customer.name}</span> <span aria-hidden="true">·</span> {customer.email}</p>
            </div>

            <div>
              <label className={labelClass}>Inquiry Subject</label>
              <select value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} className={inputClass}>
                <option className="bg-[#16120E]">Private Consultation</option>
                <option className="bg-[#16120E]">3ml Discovery Set</option>
                <option className="bg-[#16120E]">Small-Batch Allocation</option>
                <option className="bg-[#16120E]">Order &amp; Concierge Support</option>
              </select>
            </div>

            <div>
                <label className={labelClass}>Phone / WhatsApp</label>
                <input
                  type="tel"
                  value={form.phone}
                  onChange={(e) => {
                    reset();
                    setForm({ ...form, phone: e.target.value });
                  }}
                  placeholder="03XX XXXXXXX"
                  className={inputClass}
                  style={{ WebkitBoxShadow: "0 0 0 1000px #16120E inset", WebkitTextFillColor: "#FAF7F2", caretColor: "#FAF7F2" }}
                  autoComplete="tel"
                />
            </div>

            <div>
              <label className={labelClass}>Message</label>
              <textarea
                rows={5}
                required
                value={form.message}
                onChange={(e) => {
                  reset();
                  setForm({ ...form, message: e.target.value });
                }}
                placeholder="Tell us which notes, extraits, or sessions interest you..."
                className={`${inputClass} resize-none`}
              />
            </div>

            <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
              <button
                type="submit"
                disabled={isPending}
                className="inline-flex items-center gap-2.5 rounded-full bg-[#C6A46D] text-[#16120E] font-semibold px-9 py-4 text-xs uppercase tracking-[0.2em] hover:bg-[#DFC18D] transition-colors disabled:opacity-50 cursor-pointer"
              >
                <span>{isPending ? "Sending..." : "Send Inquiry"}</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              {isSuccess && <p className="text-xs sm:text-sm font-medium text-[#DFC18D]">Inquiry received — our atelier concierge will reply shortly.</p>}
              {isError && <p className="text-xs sm:text-sm font-medium text-red-300">{error instanceof Error ? error.message : "Failed to send inquiry."}</p>}
            </div>
          </form> : <div className="lg:col-span-7 rounded-3xl bg-[#211B16] text-[#FAF7F2] p-8 sm:p-12 border border-[#C6A46D]/35 shadow-[0_24px_60px_rgba(0,0,0,0.4)]">
            <h2 className="font-serif text-3xl sm:text-4xl">Send an Inquiry</h2>
            <p className="mt-3 text-sm text-[#CFC5B4]/75">Please sign in to contact our atelier concierge.</p>
            <button type="button" onClick={() => openAuth("signin")} className="mt-6 rounded-full bg-[#C6A46D] px-7 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#16120E] hover:bg-[#DFC18D]">Sign In</button>
          </div>}
        </div>
      </div>
    </section>
  );
}
