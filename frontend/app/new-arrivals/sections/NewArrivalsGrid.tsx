"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useStorefront } from "../../context/StorefrontContext";

const PAGE_SIZE = 6;

const badgeBaseClass =
  "absolute top-3 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.18em] z-10";

export default function NewArrivalsGrid() {
  const { allFragrances, resolveImageUrl, addToCart } = useStorefront();
  const [activeTab, setActiveTab] = useState("All");
  const [searchText, setSearchText] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const tabs = useMemo(() => {
    const uniqueCats = Array.from(
      new Set(allFragrances.map((p) => p.category).filter(Boolean))
    );
    return ["All", ...uniqueCats];
  }, [allFragrances]);

  const filteredItems = useMemo(() => {
    const q = searchText.trim().toLowerCase();
    return allFragrances.filter((p) => {
      const matchesTab =
        activeTab === "All" ||
        p.category.toLowerCase() === activeTab.toLowerCase();
      const matchesQuery =
        !q ||
        `${p.name} ${p.category} ${p.description}`.toLowerCase().includes(q);
      return matchesTab && matchesQuery;
    });
  }, [allFragrances, activeTab, searchText]);

  const totalPages = Math.max(1, Math.ceil(filteredItems.length / PAGE_SIZE));

  useEffect(() => {
    setCurrentPage(1);
  }, [activeTab, searchText]);

  const paginatedItems = useMemo(() => {
    const start = (currentPage - 1) * PAGE_SIZE;
    return filteredItems.slice(start, start + PAGE_SIZE);
  }, [filteredItems, currentPage]);

  return (
    <section
      id="new-arrivals-grid"
      className="bg-[#FAF8F5] text-[#141414] py-20 border-b border-[#B89768]/30"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-wrap items-end justify-between gap-4 pb-8 border-b border-[#141414]/15">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#8C7046]">
              Latest Releases ({filteredItems.length})
            </p>
            <h2 className="font-serif font-bold text-4xl sm:text-5xl mt-1">
              The New Drop
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <input
              type="text"
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              placeholder="Filter fragrance..."
              className="px-3.5 py-2 text-xs bg-[#F3EFE6] border border-[#B89768]/50 text-[#141414] focus:outline-none focus:border-[#141414]"
            />
            {tabs.map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] border cursor-pointer ${activeTab === tab
                  ? "bg-[#141414] text-[#FAF8F5] border-[#141414]"
                  : "bg-[#F3EFE6] border-[#B89768]/40"
                  }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {paginatedItems.map((item) => (
            <article
              key={item._id}
              className="bg-[#F5F2EA] border border-[#B89768]/35 flex flex-col justify-between"
            >
              <div>
                <div className="relative aspect-[4/3] overflow-hidden bg-[#EAE4D7]">
                  <Image
                    src={resolveImageUrl(item.imageURL)}
                    alt={item.name}
                    fill
                    sizes="33vw"
                    className={`object-cover ${!item.inStock ? "opacity-75" : ""
                      }`}
                  />

                  {item.featured && (
                    <span
                      className={`${badgeBaseClass} left-3 bg-[#141414] text-[#FAF8F5]`}
                    >
                      Featured
                    </span>
                  )}

                  {!item.inStock && (
                    <span className={`${badgeBaseClass} right-3 bg-[#b69320] text-white font-bold rounded-2xl border border-[#d4af37]`} >Out of Stock</span>
                  )}
                </div>

                <div className="p-5">
                  <div className="flex justify-between text-[11px] font-bold uppercase tracking-[0.16em] text-[#8C7046]">
                    <span>{item.category}</span>
                    <span>{item.volumeML}ml</span>
                  </div>
                  <h3 className="mt-1.5 font-serif font-bold text-2xl">
                    {item.name}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-[#5C5852] line-clamp-2">
                    {item.description}
                  </p>
                </div>
              </div>

              <div className="px-5 py-3.5 border-t border-[#141414]/10 bg-[#ECE7DC] flex items-center justify-between gap-2">
                <span className="font-serif font-bold text-xl"> PKR {item.price} </span>
                <div className="flex items-center gap-2">
                  <button type="button" disabled={!item.inStock} onClick={() => addToCart(item, 1)}
                    className="border border-[#141414] text-[#141414] px-3 py-2 text-[10px] font-bold uppercase tracking-[0.16em] hover:bg-[#141414] hover:text-[#FAF8F5] transition-colors disabled:opacity-40 cursor-pointer"
                  >{item.inStock ? "+ Bag" : "Out"}
                  </button>
                  <Link href={`/fragrances/${item.slug || item._id}`}
                    className="bg-[#141414] text-[#FAF8F5] px-3.5 py-2 text-[10px] font-bold uppercase tracking-[0.16em] hover:bg-[#8C7046] transition-colors"
                  > View -&gt;
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>

        {totalPages > 1 && (
          <div className="mt-10 flex items-center justify-center gap-2">
            <button
              type="button"
              disabled={currentPage <= 1}
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              className="px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] border border-[#B89768]/50 bg-[#F3EFE6] disabled:opacity-40 cursor-pointer"
            >
              Prev
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => (
              <button
                key={pageNum}
                type="button"
                onClick={() => setCurrentPage(pageNum)}
                className={`px-3.5 py-2 text-xs font-bold border cursor-pointer ${currentPage === pageNum
                  ? "bg-[#141414] text-[#FAF8F5] border-[#141414]"
                  : "bg-[#F3EFE6] border-[#B89768]/40"
                  }`}
              >
                {pageNum}
              </button>
            ))}
            <button type="button" disabled={currentPage >= totalPages} onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              className="px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] border border-[#B89768]/50 bg-[#F3EFE6] disabled:opacity-40 cursor-pointer"
            > Next
            </button>
          </div>
        )}
      </div>
    </section>
  );
}