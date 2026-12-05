import Image from "next/image";
import Link from "next/link";

const highlights = [
  { code: "01 / BATCH RECORD", note: "Numbered small runs matured in French oak." },
  { code: "02 / EXTRAIT DENSITY", note: "Rich oil concentration for lasting projection." },
  { code: "03 / DISCOVERY VIALS", note: "Sample new releases in 3 ml atelier vials." },
];

export default function NewArrivalsAtelier() {
  return (
    <section className="bg-[#0A0A0A] text-white py-20 border-t min-h-screen flex justify-center items-center border-[#B89768]/30">
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-5">
          <div className="relative aspect-[4/3] w-full overflow-hidden border border-[#B89768]/40 bg-[#141311]">
            <Image
              src="/images/products/atelier-archive-bottles.webp"
              alt="Royal Maison perfumer in the atelier with copper still and oak casks"
              fill
              sizes="(max-width: 1024px) 100vw, 45vw"
              className="object-cover"
            />
          </div>
        </div>

        <div className="lg:col-span-7">
          <p className="text-xs font-bold uppercase tracking-[0.28em] text-[#D4B483]">
            — Atelier Highlights
          </p>
          <h2 className="mt-3 font-serif font-bold text-4xl sm:text-5xl leading-[1.08]">
            The Scent Experience.
            <span className="block text-[#D4B483] mt-1">Crafted Beyond Season.</span>
          </h2>
          <p className="mt-4 text-sm sm:text-base text-white/80 leading-relaxed max-w-2xl">
            Every release rests through slow maceration in dark oak with raw oud, amber, and rare botanicals for an unhurried, commanding presence.
          </p>

          <div className="mt-7 divide-y divide-white/15 border-t border-b border-white/15">
            {highlights.map((item) => (
              <div key={item.code} className="py-3.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1.5">
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#D4B483]">
                  {item.code}
                </span>
                <span className="text-xs sm:text-sm text-white/80">{item.note}</span>
              </div>
            ))}
          </div>

          <div className="mt-7 flex flex-wrap gap-4">
            <Link
              href="/contact"
              className="bg-[#D4B483] text-[#0A0A0A] font-bold px-6 py-3 text-xs uppercase tracking-[0.2em] hover:bg-white transition-colors"
            >
              Request Discovery Set -&gt;
            </Link>
            <Link
              href="/about"
              className="border border-white/45 font-bold px-6 py-3 text-xs uppercase tracking-[0.2em] text-white hover:border-[#D4B483] hover:text-[#D4B483] transition-colors"
            >
              Our Craft
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}