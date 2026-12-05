import Image from "next/image";

export default function Lineage() {
  return (
    <section className="bg-[#FAF8F5] text-[#141414] pt-28 pb-16 border-b border-[#B89768]/25">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Top Centered Editorial Header */}
        <div className="text-center max-w-4xl mx-auto">
          {/* Eyebrow with gold lines */}
          <div className="flex items-center justify-center gap-3 mb-5">
            <span className="w-6 h-[1px] bg-[#B89768]" />
            <p className="text-xs uppercase tracking-[0.28em] text-[#8C7046] font-medium">
              Our Lineage &amp; Craft
            </p>
            <span className="w-6 h-[1px] bg-[#B89768]" />
          </div>

          {/* Main Display Heading with side gold lines */}
          <div className="flex items-center justify-center gap-6">
            <span className="hidden lg:block w-20 h-[1px] bg-[#B89768]/50" />
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-[#141414] leading-tight">
              Where Rare Earth Becomes Extrait
            </h1>
            <span className="hidden lg:block w-20 h-[1px] bg-[#B89768]/50" />
          </div>

          {/* Subtext Paragraph */}
          <p className="mt-5 text-sm sm:text-base text-[#5C5852] max-w-xl mx-auto leading-relaxed">
            The silent maturation of wild Cambodian agarwood, charred French oak,
            and sacred balsamic resins.
          </p>
        </div>

        {/* Panoramic Framed Image */}
        <div className="mt-12 p-2.5 border border-[#B89768]/40 bg-white">
          <div className="relative w-full h-[260px] sm:h-[360px] lg:h-[430px] overflow-hidden">
            <Image
              src="/images/about/about-hero.webp"
              alt="Raw Cambodian agarwood and golden oud oil drops"
              fill
              priority
              sizes="(max-width: 1280px) 100vw, 1200px"
              className="object-cover"
            />
          </div>
        </div>

        {/* Bottom Editorial Strip */}
        <div className="mt-8 pt-6 border-t border-[#B89768]/20 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] uppercase tracking-[0.22em] text-[#8C7046]">
          <span>Edition No. 01 — Private Archive</span>
          <a
            href="#perfume-showcase"
            className="text-[#141414] hover:text-[#8C7046] transition-colors"
          >
            Discover Our Story ↓
          </a>
          <span>Est. 1994 · Hand-Bottled Atelier</span>
        </div>
      </div>
    </section>
  );
}