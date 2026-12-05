"use client";

import React from "react";
import { ArrowUpRight, FolderOpen, HardDrive, Image as ImageIcon, ShieldAlert } from "lucide-react";
import Link from "next/link";

const apiURL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4800";

export default function CatalogMediaTab() {
    return (
        <div className="space-y-5">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                <div className="rounded-2xl border border-zinc-800/90 bg-[#141418] p-5">
                    <div className="flex items-center justify-between">
                        <span className="text-[11px] font-medium tracking-wider text-zinc-400 uppercase">Storage Engine</span>
                        <HardDrive className="h-4 w-4 text-[#D4AF37]" />
                    </div>
                    <p className="mt-2 font-serif text-lg font-semibold text-white">Local Disk (/uploads)</p>
                    <p className="mt-1 text-xs text-zinc-400">Served directly from Express backend ({apiURL}/uploads)</p>
                </div>

                <div className="rounded-2xl border border-zinc-800/90 bg-[#141418] p-5">
                    <div className="flex items-center justify-between">
                        <span className="text-[11px] font-medium tracking-wider text-zinc-400 uppercase">Upload Limit</span>
                        <ShieldAlert className="h-4 w-4 text-[#D4AF37]" />
                    </div>
                    <p className="mt-2 font-serif text-lg font-semibold text-[#D4AF37]">Max 5 MB</p>
                    <p className="mt-1 text-xs text-zinc-400">Multer enforces fileSize limit & image/* mime check</p>
                </div>

                <div className="rounded-2xl border border-zinc-800/90 bg-[#141418] p-5">
                    <div className="flex items-center justify-between">
                        <span className="text-[11px] font-medium tracking-wider text-zinc-400 uppercase">File Naming</span>
                        <ImageIcon className="h-4 w-4 text-[#D4AF37]" />
                    </div>
                    <p className="mt-2 font-serif text-lg font-semibold text-white">fragrance-timestamp</p>
                    <p className="mt-1 text-xs text-zinc-400">Unique suffix + original lowercase extension</p>
                </div>
            </div>

            <div className="rounded-2xl border border-zinc-800/90 bg-[#141418] p-5 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-800 pb-4">
                    <div className="flex items-center gap-2.5">
                        <FolderOpen className="h-5 w-5 text-[#D4AF37]" />
                        <div>
                            <h3 className="font-serif text-lg font-semibold text-white">Fragrance Media Rules</h3>
                            <p className="text-xs text-zinc-400">How edition images are stored and replaced during catalog updates</p>
                        </div>
                    </div>

                    <Link href="/dashboard/fragrance"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-[#D4AF37]/40 bg-[#D4AF37]/10 px-3.5 py-2 text-xs font-medium text-[#D4AF37] transition-colors hover:bg-[#D4AF37]/20">
                        Open Catalog <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                </div>

                <div className="mt-4 space-y-2.5 text-xs text-zinc-300">
                    <div className="rounded-xl border border-zinc-800/80 bg-[#0d0d10] p-3.5">
                        <span className="font-semibold text-white">Edit Image Replacement: </span>
                        When a new image is uploaded while editing a fragrance, the previous local `/uploads/...` file is automatically removed.
                    </div>
                    <div className="rounded-xl border border-zinc-800/80 bg-[#0d0d10] p-3.5">
                        <span className="font-semibold text-white">Delete Cleanup: </span>
                        Deleting a fragrance removes both the database record and its associated `/uploads` image file.
                    </div>
                </div>
            </div>
        </div>
    );
}