import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-screen bg-[#0A0A0A] text-white flex items-center justify-center px-6 py-28 border-b border-[#B89768]/30">
      <div className="max-w-2xl w-full text-center space-y-6">
        <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#D4B483]">
          — Error 404 · Uncharted Trail
        </p>

        <h1 className="font-serif font-bold text-6xl sm:text-8xl tracking-tight text-white">
          404
        </h1>

        <h2 className="font-serif font-bold text-2xl sm:text-4xl text-[#D4B483]">
          This Flacon Has Vanished Into Mist.
        </h2>

        <p className="text-xs sm:text-sm text-white/75 leading-relaxed max-w-md mx-auto">
          The page or fragrance reserve you are looking for is unavailable or has moved. Return to the main atelier or explore our latest drops.
        </p>

        <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/"
            className="bg-[#D4B483] text-[#0A0A0A] font-bold px-7 py-3.5 text-xs uppercase tracking-[0.22em] hover:bg-white transition-colors"
          >
            Back To Home -&gt;
          </Link>

          <Link
            href="/new-arrivals"
            className="border border-white/45 font-bold px-6 py-3.5 text-xs uppercase tracking-[0.22em] text-white hover:border-[#D4B483] hover:text-[#D4B483] transition-colors"
          >
            New Arrivals
          </Link>

          <Link
            href="/contact"
            className="border border-[#B89768]/40 font-bold px-6 py-3.5 text-xs uppercase tracking-[0.22em] text-[#D4B483] hover:border-[#D4B483] transition-colors"
          >
            Concierge
          </Link>
        </div>
      </div>
    </main>
  );
}