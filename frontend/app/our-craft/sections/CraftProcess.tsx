import Image from "next/image";
import { craftSteps } from "@/app/data-objects/hero";

export default function CraftProcess() {
  return (
    <section id="craft-steps" className="bg-cream text-charcoal py-20 scroll-mt-24">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-wrap items-end justify-between gap-4 pb-8 border-b border-charcoal/15">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#8C7046]">
              From Raw Matter To Flacon
            </p>
            <h2 className="mt-1 font-serif font-bold text-3xl sm:text-5xl">
              Four Stages of Craft
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-charcoal/75 max-w-md">
            Every bottle follows a deliberate, unhurried sequence inside our atelier.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {craftSteps.map((item) => (
            <article
              key={item.step}
              className="bg-[#F5F2EA] border border-gold/30 flex flex-col"
            >
              <div className="relative aspect-[4/3] w-full bg-[#EAE4D7]">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover"
                />
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <span className="text-xs font-bold tracking-[0.22em] text-[#8C7046]">
                    {item.step}
                  </span>
                  <h3 className="mt-1.5 font-serif font-bold text-2xl text-charcoal">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs text-charcoal/75 leading-relaxed">
                    {item.text}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}