import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { perfumes } from "@/app/data-objects/hero";

type Props = {
  params: Promise<{ slug: string }>;
};

export default async function CollectionDetailPage({ params }: Props) {
  const { slug } = await params;
  const targetHref = `/collections/${slug}`;

  const item = perfumes.find((p) => p.href === targetHref);
  if (!item) notFound();

  const related = perfumes.filter((p) => p.id !== item.id);

  return (
    <main className="min-h-screen bg-[#0A0A0A] text-white pt-28 pb-20">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <Link
          href="/"
          className="inline-block text-xs font-bold uppercase tracking-[0.22em] text-[#D4B483] hover:text-white transition-colors"
        >
          &lt;- Back To Home
        </Link>

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3] w-full overflow-hidden border border-[#B89768]/35 bg-[#141311]">
              <Image
                src={item.image}
                alt={item.name}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-6 space-y-5">
            <p className="text-xs font-bold uppercase tracking-[0.28em] text-[#D4B483]">
              — Royal Maison Reserve
            </p>
            <h1 className="font-serif font-bold text-4xl sm:text-6xl leading-[1.06]">
              {item.name}
            </h1>
            <p className="text-2xl font-serif text-[#D4B483]">
              {item.price} <span className="text-sm font-sans text-white/65">· {item.size}</span>
            </p>
            <p className="text-sm sm:text-base text-white/80 leading-relaxed border-t border-b border-white/15 py-5">
              {item.notes}
            </p>

            <div className="flex flex-wrap gap-4 pt-2">
              <Link
                href="/contact"
                className="bg-[#D4B483] text-[#0A0A0A] font-bold px-7 py-3.5 text-xs uppercase tracking-[0.22em] hover:bg-white transition-colors"
              >
                Inquire / Order -&gt;
              </Link>
              <Link
                href="/new-arrivals"
                className="border border-white/45 font-bold px-6 py-3.5 text-xs uppercase tracking-[0.22em] text-white hover:border-[#D4B483] hover:text-[#D4B483] transition-colors"
              >
                New Arrivals
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-20 pt-10 border-t border-white/15">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#D4B483]">
            More From The Olfactory Reserve
          </p>
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-6">
            {related.map((rel) => (
              <Link
                key={rel.id}
                href={rel.href}
                className="group bg-[#12110F] border border-white/10 hover:border-[#D4B483]/60 transition-colors overflow-hidden"
              >
                <div className="relative aspect-[4/3] w-full bg-[#191714]">
                  <Image
                    src={rel.image}
                    alt={rel.name}
                    fill
                    sizes="(max-width: 640px) 100vw, 33vw"
                    className="object-cover group-hover:scale-[1.02] transition-transform duration-300"
                  />
                </div>
                <div className="p-4 flex items-center justify-between">
                  <div>
                    <h2 className="font-serif text-lg text-white">{rel.name}</h2>
                    <p className="text-xs text-white/65">{rel.size}</p>
                  </div>
                  <span className="text-sm font-semibold text-[#D4B483]">{rel.price}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}