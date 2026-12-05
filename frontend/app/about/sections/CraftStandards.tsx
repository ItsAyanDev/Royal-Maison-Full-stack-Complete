import { Sparkles, Hourglass, Layers } from "lucide-react";

export default function CraftStandards() {
  return (
    <section className="bg-[#FAF8F5] text-[#141414] py-16 sm:py-24 border-b border-[#B89768]/20">
      <div className="max-w-7xl mx-auto px-5 sm:px-10 lg:px-12">
        
        {/* Main Card Container */}
        <div className="bg-[#F5F2EA] border border-[#B89768]/25 rounded-sm overflow-hidden shadow-sm">
          
          {/* Upper Section (Headline + Story Split) */}
          <div className="p-8 sm:p-12 lg:p-16 grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-16 items-start">
            
            {/* Left Headline Column */}
            <div className="md:col-span-5 space-y-4">
              <span className="text-[10px] uppercase tracking-[0.25em] text-[#8C7046] font-medium block">
                — ABOUT ROYAL MAISON COLLECTION
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#141414] leading-[1.15]">
                Tradition <br />
                Distilled <br />
                <span className="italic text-[#8C7046] font-normal">for Today.</span>
              </h2>
            </div>

            {/* Vertical Divider Arrow Line (hidden on mobile, visible on md+) */}
            <div className="hidden md:flex md:col-span-1 justify-center h-full pt-2">
              <div className="flex flex-col items-center h-32 relative">
                <span className="w-[1px] h-full bg-[#B89768]/40" />
                <span className="w-1.5 h-1.5 border-r border-b border-[#B89768] rotate-45 mt-[-2px]" />
              </div>
            </div>

            {/* Right Story Description Column */}
            <div className="md:col-span-6 space-y-4 text-sm sm:text-base text-[#5C5852] leading-relaxed">
              <p>
                Royal Maison honors the time-honored practices of haute parfumerie. 
                We harvest raw Cambodian agarwood, wild balsamic resins, and hand-plucked 
                saffron threads, allowing nature’s rarest materials to form the unhurried foundation 
                of every extrait.
              </p>
              <p>
                Our slow, hands-on distillation approach ensures that each formulation retains 
                unmatched longevity and complex nuance. Every flacon is filled, sealed, and 
                numbered individually within our atelier — crafted purely for those who appreciate 
                scent as an uncompromised art.
              </p>
            </div>
          </div>

          {/* Middle Dark Accent Ribbon */}
          <div className="bg-[#141414] text-white py-4 sm:py-5 px-6 sm:px-12 border-t border-b border-[#B89768]/30 flex flex-col sm:flex-row items-center justify-between gap-3">
            <span className="text-[10px] uppercase tracking-[0.2em] text-[#B89768]">
              — THE ATELIER STANDARD
            </span>
            <div className="text-sm sm:text-base font-medium tracking-wide text-center sm:text-left flex flex-wrap justify-center sm:justify-start gap-1">
              <span>Made around your preferences.</span>
              <span className="italic text-[#B89768] font-serif ml-1">Tailored for your presence.</span>
            </div>
            <div className="hidden lg:block text-[10px] text-[#B89768]/60 uppercase tracking-widest">
              EDITION NO. 01 — 12
            </div>
          </div>

          {/* Bottom 3-Column Steps Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#B89768]/20 bg-[#1D1C1A]">
            
            {/* Step 1 */}
            <div className="p-8 lg:p-10 space-y-4 hover:bg-[#252421] transition-colors duration-300">
              <div className="flex items-center justify-between">
                <Sparkles className="w-5 h-5 text-[#B89768]" />
                <span className="text-xs font-serif text-[#B89768]/50">01 / SOURCE</span>
              </div>
              <h3 className="font-serif text-lg text-white font-medium">
                Raw Material Sourcing
              </h3>
              <p className="text-xs text-[#9E978E] leading-relaxed">
                Wild-harvested Cambodian oud, aged resins, and first-dawn saffron gathered directly at origin without synthetic dilution.
              </p>
            </div>

            {/* Step 2 */}
            <div className="p-8 lg:p-10 space-y-4 hover:bg-[#252421] transition-colors duration-300">
              <div className="flex items-center justify-between">
                <Hourglass className="w-5 h-5 text-[#B89768]" />
                <span className="text-xs font-serif text-[#B89768]/50">02 / MATURATION</span>
              </div>
              <h3 className="font-serif text-lg text-white font-medium">
                French Oak Maceration
              </h3>
              <p className="text-xs text-[#9E978E] leading-relaxed">
                Aged for twelve weeks inside toasted dark French oak casks to develop rich, complex wood tannins and unparalleled sillage.
              </p>
            </div>

            {/* Step 3 */}
            <div className="p-8 lg:p-10 space-y-4 hover:bg-[#252421] transition-colors duration-300">
              <div className="flex items-center justify-between">
                <Layers className="w-5 h-5 text-[#B89768]" />
                <span className="text-xs font-serif text-[#B89768]/50">03 / FINISHING</span>
              </div>
              <h3 className="font-serif text-lg text-white font-medium">
                Hand-Numbered Bottling
              </h3>
              <p className="text-xs text-[#9E978E] leading-relaxed">
                Each flacon is individually hand-poured, hand-numbered, and authenticated directly within our private atelier.
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}