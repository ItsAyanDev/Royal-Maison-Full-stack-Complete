"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import { useQuery } from "@tanstack/react-query";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4800";

interface Fragrance {
  _id: string;
  name: string;
  slug: string;
  category: string;
  price: number;
  description: string;
  volumeML: number;
  imageURL: string;
  inStock?: boolean;
}

function toSlug(text: string) {
  return text.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
}

function getImgSrc(url?: string) {
  if (!url) return "/images/main/maison-logo.png";
  if (url.startsWith("http")) return url;
  return `${API_URL}${url.startsWith("/") ? url : `/${url}`}`;
}

export default function FragrancePage() {
  const { slug } = useParams<{ slug: string }>();
  const currentSlug = (slug || "").toLowerCase();

  const { data: fragrances = [], isLoading } = useQuery<Fragrance[]>({
    queryKey: ["fragrances"],
    queryFn: async () => {
      const res = await fetch(`${API_URL}/api/fragrances`);
      const json = await res.json();
      return Array.isArray(json) ? json : json.fragrances || json.data || [];
    },
  });

  const item = fragrances.find((f) => f.slug?.toLowerCase() === currentSlug || f._id === slug);
  const categoryItems = !item ? fragrances.filter((f) => f.category && toSlug(f.category) === currentSlug) : [];
  const related = item ? fragrances.filter((f) => f._id !== item._id).slice(0, 12) : [];

  if (isLoading) return <main className="min-h-screen bg-[#0A0A0A] text-white pt-28 px-6"><p className="text-white/60 text-sm">Loading...</p></main>;

  if (!item && categoryItems.length > 0) {
    return (
      <main className="min-h-screen bg-[#0A0A0A] text-white pt-28 pb-20">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <Link href="/" className="text-xs font-bold uppercase tracking-[0.22em] text-[#D4B483] hover:text-white">&lt;- Back To Home</Link>
          <p className="mt-8 text-xs font-bold uppercase tracking-[0.28em] text-[#D4B483]">— Category</p>
          <h1 className="mt-2 font-serif font-bold text-4xl sm:text-5xl">{categoryItems[0].category}</h1>
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {categoryItems.map((prod) => (
              <Link key={prod._id} href={`/fragrances/${prod.slug}`} className="group bg-[#12110F] border border-white/10 hover:border-[#D4B483]/60 overflow-hidden">
                <div className="relative aspect-[4/3] w-full bg-[#191714]">
                  <img src={getImgSrc(prod.imageURL)} alt={prod.name} className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300" />
                  {prod.inStock === false && <span className="absolute top-3 right-3 bg-[#8C2D19] text-white px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.18em]">Out of Stock</span>}
                </div>
                <div className="p-4 flex items-center justify-between">
                  <div>
                    <h2 className="font-serif text-lg text-white">{prod.name}</h2>
                    <p className="text-xs text-white/65">{prod.volumeML} ML</p>
                  </div>
                  <span className="text-sm font-semibold text-[#D4B483]">PKR {prod.price.toLocaleString()}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </main>
    );
  }

  if (!item) return <main className="min-h-screen bg-[#0A0A0A] text-white pt-28 px-6"><p className="text-white/70">Fragrance nahi mili.</p><Link href="/" className="text-[#D4B483] text-sm mt-4 inline-block">&lt;- Back To Home</Link></main>;

  return (
    <main className="min-h-screen bg-[#0A0A0A] text-white pt-28 pb-20">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <Link href="/" className="text-xs font-bold uppercase tracking-[0.22em] text-[#D4B483] hover:text-white">&lt;- Back To Home</Link>
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3] w-full overflow-hidden border border-[#B89768]/35 bg-[#141311]">
              <img src={getImgSrc(item.imageURL)} alt={item.name} className="w-full h-full object-cover" />
              {item.inStock === false && <span className="absolute top-3 right-3 bg-[#8C2D19] text-white px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.18em]">Out of Stock</span>}
            </div>
          </div>
          <div className="lg:col-span-6 space-y-5">
            <p className="text-xs font-bold uppercase tracking-[0.28em] text-[#D4B483]">— {item.category}</p>
            <h1 className="font-serif font-bold text-4xl sm:text-6xl">{item.name}</h1>
            <p className="text-2xl font-serif text-[#D4B483]">PKR {item.price.toLocaleString()} <span className="text-sm font-sans text-white/65">· {item.volumeML} ML</span></p>
            <p className="text-sm sm:text-base text-white/80 leading-relaxed border-t border-b border-white/15 py-5">{item.description}</p>
            <div className="flex flex-wrap gap-4 pt-2">
              <Link href="/contact" className="bg-[#D4B483] text-[#0A0A0A] font-bold px-7 py-3.5 text-xs uppercase tracking-[0.22em] hover:bg-white">Inquire / Order -&gt;</Link>
              <Link href="/new-arrivals" className="border border-white/45 font-bold px-6 py-3.5 text-xs uppercase tracking-[0.22em] text-white hover:border-[#D4B483] hover:text-[#D4B483]">New Arrivals</Link>
            </div>
          </div>
        </div>
        {related.length > 0 && (
          <div className="mt-20 pt-10 border-t border-white/15">
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#D4B483]">More From The Olfactory Reserve</p>
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-6">
              {related.map((rel) => (
                <Link key={rel._id} href={`/fragrances/${rel.slug}`} className="group bg-[#12110F] border border-white/10 hover:border-[#D4B483]/60 overflow-hidden">
                  <div className="relative aspect-[4/3] w-full bg-[#191714]">
                    <img src={getImgSrc(rel.imageURL)} alt={rel.name} className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300" />
                    {rel.inStock === false && <span className="absolute top-3 right-3 bg-[#8C2D19] text-white px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.18em]">Out of Stock</span>}
                  </div>
                  <div className="p-4 flex items-center justify-between">
                    <div>
                      <h2 className="font-serif text-lg text-white">{rel.name}</h2>
                      <p className="text-xs text-white/65">{rel.volumeML} ML</p>
                    </div>
                    <span className="text-sm font-semibold text-[#D4B483]">PKR {rel.price.toLocaleString()}</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}