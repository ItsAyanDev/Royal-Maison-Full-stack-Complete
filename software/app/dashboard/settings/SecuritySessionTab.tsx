"use client";

import React from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Cookie, KeyRound, Lock, LogOut, ShieldCheck } from "lucide-react";
import { useRouter } from "next/navigation";

const apiURL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4800";

const logoutRequest = async () => {
    const response = await fetch(`${apiURL}/api/admin/logout`, {
        method: "POST",
        credentials: "include",
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.message || "Logout failed");
    return data;
};

interface SecuritySessionTabProps {
    onSwitchToPasswordTab?: () => void;
}

export default function SecuritySessionTab({ onSwitchToPasswordTab }: SecuritySessionTabProps) {
    const router = useRouter();
    const queryClient = useQueryClient();

    const logoutMutation = useMutation({
        mutationFn: logoutRequest,
        onSuccess: () => {
            queryClient.removeQueries({ queryKey: ["admin", "me"] });
            router.replace("/login");
        },
    });

    return (
        <div className="space-y-5">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                <div className="rounded-2xl border border-zinc-800/90 bg-[#141418] p-5">
                    <div className="flex items-center justify-between">
                        <span className="text-[11px] font-medium tracking-wider text-zinc-400 uppercase">Auth Cookie</span>
                        <Cookie className="h-4 w-4 text-[#D4AF37]" />
                    </div>
                    <p className="mt-2 font-serif text-lg font-semibold text-white">rm_token (HttpOnly)</p>
                    <p className="mt-1 text-xs text-zinc-400">Sent with credentials across admin & catalog APIs</p>
                </div>

                <div className="rounded-2xl border border-zinc-800/90 bg-[#141418] p-5">
                    <div className="flex items-center justify-between">
                        <span className="text-[11px] font-medium tracking-wider text-zinc-400 uppercase">Session Policy</span>
                        <ShieldCheck className="h-4 w-4 text-emerald-400" />
                    </div>
                    <p className="mt-2 font-serif text-lg font-semibold text-emerald-300">7-Day JWT Window</p>
                    <p className="mt-1 text-xs text-zinc-400">SameSite Lax protection with role-guarded routes</p>
                </div>

                <div className="rounded-2xl border border-zinc-800/90 bg-[#141418] p-5">
                    <div className="flex items-center justify-between">
                        <span className="text-[11px] font-medium tracking-wider text-zinc-400 uppercase">Password Rotation</span>
                        <Lock className="h-4 w-4 text-[#D4AF37]" />
                    </div>
                    <p className="mt-2 font-serif text-lg font-semibold text-[#D4AF37]">Auto Re-Login</p>
                    <p className="mt-1 text-xs text-zinc-400">Clears rm_token cookie after password update</p>
                </div>
            </div>

            <div className="rounded-2xl border border-zinc-800/90 bg-[#141418] p-5 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-zinc-800 pb-4">
                    <div>
                        <h3 className="font-serif text-lg font-semibold text-white">Session & Access Controls</h3>
                        <p className="text-xs text-zinc-400">Manage your current admin session or rotate credentials</p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5">
                        {onSwitchToPasswordTab && (
                            <button type="button" onClick={onSwitchToPasswordTab}
                                className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[#D4AF37]/40 bg-[#D4AF37]/10 px-4 py-2 text-xs font-medium text-[#D4AF37] transition-colors hover:bg-[#D4AF37]/20">
                                <KeyRound className="h-3.5 w-3.5" /> Change Password
                            </button>
                        )}

                        <button type="button" onClick={() => logoutMutation.mutate()} disabled={logoutMutation.isPending}
                            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-red-500/40 bg-red-500/10 px-4 py-2 text-xs font-semibold text-red-300 transition-colors hover:bg-red-500/20 disabled:opacity-50">
                            <LogOut className="h-3.5 w-3.5" /> {logoutMutation.isPending ? "Signing out..." : "Sign Out Session"}
                        </button>
                    </div>
                </div>

                {logoutMutation.isError && (
                    <div className="mt-4 rounded-lg border border-red-500/40 bg-red-500/10 px-3.5 py-2.5 text-xs text-red-300">
                        {logoutMutation.error instanceof Error ? logoutMutation.error.message : "Could not sign out."}
                    </div>
                )}

                <p className="mt-4 text-xs text-zinc-400">
                    Always sign out when finishing work on a shared or office workstation so the session cookie is cleared properly.
                </p>
            </div>
        </div>
    );
}