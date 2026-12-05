import { pillars } from "@/app/data-objects/hero";
import { Droplet, Flame, Gem } from "lucide-react";

const icons = [Droplet, Flame, Gem];

export default function NewArrivalsAtelierNote() {
  return (
    <section className="bg-cream text-charcoal py-40 border-t border-gold/25 ">
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-gold/25">
          {pillars.map((p, index) => {
            const Icon = icons[index % icons.length];
            return (
              <div key={p.num} className="py-8 md:py-4 md:px-8 flex flex-col items-center text-center">
                <div className="w-10 h-10 rounded-full border border-gold/35 bg-[#F4EFE6] flex items-center justify-center text-gold mb-4">
                  <Icon className="w-4 h-4 stroke-[1.6]" />
                </div>
                <h3 className="font-serif text-xl text-charcoal">{p.title}</h3>
                <p className="mt-2 text-xs text-charcoal/70 leading-relaxed max-w-[240px]">
                  {p.text}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}