const layers = [
  {
    tier: "01 / TOP NOTES",
    title: "First Impression",
    notes: "First-Dawn Saffron · Pink Pepper · Bergamot Peel",
    time: "0 — 30 Mins",
  },
  {
    tier: "02 / HEART NOTES",
    title: "The Soul",
    notes: "Ashen Taif Rose · Orris Butter · Labdanum Resin",
    time: "1 — 6 Hours",
  },
  {
    tier: "03 / BASE NOTES",
    title: "Lasting Authority",
    notes: "Aged Cambodian Oud · Mysore Sandalwood · Smoked Amber",
    time: "12 — 24+ Hours",
  },
];

export default function CraftPyramid() {
  return (
    <section className="bg-cream min-h-[40em] text-charcoal flex justify-center items-center py-20 border-t border-[#B89768]/30">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-wrap items-end justify-between gap-4 pb-8 border-b border-white/15">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.28em] text-[#D4B483]">
              — Scent Evolution
            </p>
            <h2 className="mt-2 font-serif font-bold text-3xl sm:text-5xl">
              Three Layers of Sillage
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-charcoal/75 max-w-md">
            Structured like architecture so every extrait unfolds slowly on skin from dawn till midnight.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
          {layers.map((layer) => (
            <div
              key={layer.tier}
              className="p-7 bg-cream border border-[#B89768]/30 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#D4B483]">
                    {layer.tier}
                  </span>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/55">
                    {layer.time}
                  </span>
                </div>
                <h3 className="mt-3 font-serif font-bold text-2xl text-charcoal">
                  {layer.title}
                </h3>
                <p className="mt-3 text-xs sm:text-sm text-charcoal/80 leading-relaxed">
                  {layer.notes}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}