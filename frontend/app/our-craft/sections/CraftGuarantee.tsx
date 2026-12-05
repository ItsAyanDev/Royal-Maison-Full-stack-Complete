import Link from "next/link";

const guarantees = [
  { label: "100% UNFILTERED", title: "Pure Resin Base", desc: "No synthetic diluents, pure agarwood & balsams." },
  { label: "12 WEEKS OAK", title: "Barrel Matured", desc: "Patient aging in French oak for velvet longevity." },
  { label: "HAND-NUMBERED", title: "Micro Runs", desc: "Limited seasonal pour, signed and recorded in our ledger." },
];

export default function CraftGuarantee() {
  return (
    <section className="bg-cream text-charcoal py-20 border-t border-gold/50">
      <div className="max-w-7xl mx-auto px-6 md:px-12 text-center">
        <p className="text-xs font-bold uppercase tracking-[0.28em] text-[#8C7046]">
          — The Royal Maison Guarantee
        </p>
        <h2 className="mt-2 font-serif font-bold text-3xl sm:text-4xl lg:text-5xl max-w-3xl mx-auto leading-tight">
          No Shortcuts. No Industrial Rush.
        </h2>
        <p className="mt-3 text-xs sm:text-sm text-charcoal/70 max-w-xl mx-auto leading-relaxed">
          Every extrait, private reserve, and pure attar that leaves our atelier carries the unhurried depth of true slow-maceration.
        </p>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8 text-left max-w-5xl mx-auto">
          {guarantees.map((g) => (
            <div key={g.label} className="p-6 bg-[#F5F2EA] border border-gold/30 flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#8C7046]">
                  {g.label}
                </span>
                <h3 className="mt-2 font-serif font-bold text-xl text-charcoal">
                  {g.title}
                </h3>
                <p className="mt-1.5 text-xs text-charcoal/75 leading-relaxed">
                  {g.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-wrap justify-center gap-4">
          <Link
            href="/new-arrivals"
            className="bg-[#141414] text-[#FAF8F5] font-bold px-7 py-3.5 text-xs uppercase tracking-[0.22em] hover:bg-[#8C7046] transition-colors"
          >
            Explore The Latest Releases -&gt;
          </Link>
          <Link
            href="/contact"
            className="border border-[#141414]/30 font-bold px-7 py-3.5 text-xs uppercase tracking-[0.22em] text-[#141414] hover:border-[#8C7046] hover:text-[#8C7046] transition-colors"
          >
            Consultation
          </Link>
        </div>
      </div>
    </section>
  );
}