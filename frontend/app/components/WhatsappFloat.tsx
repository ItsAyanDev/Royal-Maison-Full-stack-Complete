"use client";

const WHATSAPP_NUMBER = "923103805137";
const DEFAULT_TEXT = encodeURIComponent("Assalam-o-Alaikum Royal Maison, I would like to inquire about a fragrance.");

export default function WhatsAppFloat() {
  const href = `https://wa.me/${WHATSAPP_NUMBER}?text=${DEFAULT_TEXT}`;

  return (
    <a href={href} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp" className="print:hidden fixed bottom-6 right-6 z-40 flex h-14 w-14 items-center justify-center rounded-xl border-3 border-green-500 bg-[white] text-green-500 shadow-[0_12px_35px_rgba(0,0,0,0.55)] transition-transform duration-200 hover:scale-115 hover:border-green-500">
      <svg viewBox="0 0 32 32" className="h-9 w-9 fill-current" aria-hidden="true">
        <path d="M16.04 3C8.86 3 3.04 8.73 3.04 15.8c0 2.26.6 4.46 1.74 6.4L3 29l6.97-1.8a13.06 13.06 0 0 0 6.07 1.53h.01c7.17 0 12.99-5.73 12.99-12.8 0-3.42-1.35-6.64-3.8-9.06A12.92 12.92 0 0 0 16.04 3Zm7.57 18.18c-.32.9-1.86 1.72-2.6 1.83-.67.1-1.52.14-2.45-.16-.56-.18-1.29-.42-2.22-.82-3.9-1.66-6.45-5.52-6.65-5.78-.2-.26-1.59-2.09-1.59-3.99 0-1.9 1.01-2.83 1.37-3.22.36-.39.78-.49 1.04-.49.26 0 .52 0 .75.01.24.01.56-.09.88.67.32.78 1.1 2.64 1.2 2.83.1.19.16.42.03.68-.13.26-.2.42-.39.65-.2.23-.41.51-.59.69-.2.2-.4.41-.17.8.23.39 1.02 1.66 2.19 2.69 1.51 1.33 2.78 1.74 3.17 1.94.39.2.62.16.85-.1.23-.26.98-1.13 1.24-1.52.26-.39.52-.32.88-.19.36.13 2.28 1.06 2.67 1.25.39.2.65.29.75.46.1.16.1.95-.22 1.85Z" />
      </svg>
    </a>
  );
}