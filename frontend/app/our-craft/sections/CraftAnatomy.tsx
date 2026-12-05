import Image from "next/image";
import Link from "next/link";

const specs = [
  {
    code: "01 / BOTANICAL ORIGIN",
    title: "Wild Cambodian Oud & Saffron",
    detail: "Single-harvest resins and crimson threads aged before blending.",
  },
  {
    code: "02 / EXTRAIT RATIO",
    title: "30% Pure Oil Concentration",
    detail: "Zero synthetic fillers — built for 12+ hour skin longevity.",
  },
  {
    code: "03 / HEAVY FLACON",
    title: "Weighted Glass & Brass Cap",
    detail: "Hand-polished crystal bottles sealed with gold-plated collars.",
  },
];

export default function CraftAnatomy() {
  return (
    <section className="bg-[#0A0A0A] text-white py-20 border-t border-[#B89768]/30">
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-6">
          <p className="text-xs font-bold uppercase tracking-[0.28em] text-[#D4B483]">
            — Material &amp; Vessel
          </p>
          <h2 className="mt-3 font-serif font-bold text-4xl sm:text-5xl leading-[1.08]">
            Built From Raw Resin
            <span className="block text-[#D4B483] mt-1">To Heavy Crystal.</span>
          </h2>

          <div className="mt-8 divide-y divide-white/15 border-t border-b border-white/15">
            {specs.map((item) => (
              <div key={item.code} className="py-4">
                <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#D4B483]">
                  {item.code}
                </p>
                <h3 className="mt-1 font-serif font-bold text-xl">{item.title}</h3>
                <p className="mt-1 text-xs sm:text-sm text-white/75">{item.detail}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/new-arrivals"
              className="bg-[#D4B483] text-[#0A0A0A] font-bold px-7 py-3.5 text-xs uppercase tracking-[0.22em] hover:bg-white transition-colors"
            >
              Shop New Arrivals -&gt;
            </Link>
            <Link
              href="/contact"
              className="border border-white/45 font-bold px-6 py-3.5 text-xs uppercase tracking-[0.22em] text-white hover:border-[#D4B483] hover:text-[#D4B483] transition-colors"
            >
              Book Atelier Visit
            </Link>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="relative aspect-[4/3] w-full overflow-hidden border border-[#B89768]/40 bg-[#141311]">
            <Image
              src="/images/products/craft-bottling.webp"
              alt="Royal Maison hand-bottled heavy crystal flacons"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}