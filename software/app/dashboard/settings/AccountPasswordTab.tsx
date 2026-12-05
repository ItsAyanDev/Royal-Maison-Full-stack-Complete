"use client";

import React, { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Eye, EyeOff, KeyRound, ShieldCheck } from "lucide-react";
import { useRouter } from "next/navigation";

interface AdminUser {
    _id?: string;
    id?: string;
    name?: string;
    email?: string;
    role?: string;
}

const apiURL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4800";
// Apne admin route ka exact path aur method yahan match kar lena:
const CHANGE_PASSWORD_URL = `${apiURL}/api/admin/change-password`;
const CHANGE_PASSWORD_METHOD = "PUT";

const changePasswordRequest = async (payload: { currentPassword: string; newPassword: string }) => {
    const response = await fetch(CHANGE_PASSWORD_URL, {
        method: CHANGE_PASSWORD_METHOD,
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(payload),
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.message || "Failed to update password");
    return data;
};

export default function AccountPasswordTab() {
    const router = useRouter();
    const queryClient = useQueryClient();

    const meData: any = queryClient.getQueryData(["admin", "me"]);
    const admin: AdminUser | undefined = meData?.admin ?? meData;

    const [currentPassword, setCurrentPassword] = useState("");
    const [newPassword, setNewPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [showCurrent, setShowCurrent] = useState(false);
    const [showNew, setShowNew] = useState(false);
    const [showConfirm, setShowConfirm] = useState(false);
    const [errorMsg, setErrorMsg] = useState("");

    const passwordMutation = useMutation({
        mutationFn: changePasswordRequest,
        onSuccess: () => {
            setCurrentPassword("");
            setNewPassword("");
            setConfirmPassword("");
            setShowCurrent(false);
            setShowNew(false);
            setShowConfirm(false);
            queryClient.removeQueries({ queryKey: ["admin", "me"] });
            router.replace("/login");
        },
        onError: (err: unknown) => {
            setErrorMsg(err instanceof Error ? err.message : "Could not change password");
        },
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setErrorMsg("");

        if (!currentPassword || !newPassword || !confirmPassword) {
            setErrorMsg("All password fields are required.");
            return;
        }
        if (newPassword.length < 6) {
            setErrorMsg("New password must be at least 6 characters long.");
            return;
        }
        if (newPassword !== confirmPassword) {
            setErrorMsg("New password and confirm password do not match.");
            return;
        }

        passwordMutation.mutate({ currentPassword, newPassword });
    };

    return (
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
            {/* Left: Admin Profile Card */}
            <div className="rounded-2xl border border-zinc-800/90 bg-[#141418] p-5 sm:p-6">
                <div className="flex items-center justify-between gap-2 border-b border-zinc-800 pb-4">
                    <h3 className="font-serif text-lg font-semibold text-white">Admin Profile</h3>
                    <span className="inline-flex items-center gap-1 rounded-full border border-[#D4AF37]/40 bg-[#D4AF37]/15 px-2.5 py-0.5 text-[10px] font-medium tracking-wider text-[#D4AF37] uppercase">
                        <ShieldCheck className="h-3 w-3" /> {admin?.role || "Admin"}
                    </span>
                </div>

                <div className="mt-4 space-y-3 text-sm">
                    <div>
                        <p className="text-[11px] tracking-wider text-zinc-400 uppercase">Full Name</p>
                        <p className="mt-0.5 font-medium text-white">{admin?.name || "Royal Maison Admin"}</p>
                    </div>

                    <div>
                        <p className="text-[11px] tracking-wider text-zinc-400 uppercase">Email Address</p>
                        <p className="mt-0.5 break-all text-zinc-300">{admin?.email || "Not available"}</p>
                    </div>

                    <div className="rounded-xl border border-zinc-800/80 bg-[#0d0d10] p-3 text-xs text-zinc-400">
                        Updating your password will clear the <span className="text-[#D4AF37]">rm_token</span> session, and you will need to log in again.
                    </div>
                </div>
            </div>

            {/* Right: Change Password Form */}
            <div className="rounded-2xl border border-zinc-800/90 bg-[#141418] p-5 sm:p-6 lg:col-span-2">
                <div className="mb-5 flex items-center gap-2.5 border-b border-zinc-800 pb-4">
                    <KeyRound className="h-5 w-5 text-[#D4AF37]" />
                    <div>
                        <h3 className="font-serif text-lg font-semibold text-white">Change Password</h3>
                        <p className="text-xs text-zinc-400">Use a strong password of at least 6 characters</p>
                    </div>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                    {errorMsg && (
                        <div className="rounded-lg border border-red-500/40 bg-red-500/10 px-3.5 py-2.5 text-xs text-red-300">
                            {errorMsg}
                        </div>
                    )}

                    <div>
                        <label className="mb-1.5 block text-xs font-medium text-zinc-300">Current Password</label>
                        <div className="relative">
                            <input type={showCurrent ? "text" : "password"} autoComplete="off" value={currentPassword} onChange={(e) => setCurrentPassword(e.target.value)}
                                className="w-full rounded-lg border border-zinc-800 bg-[#0d0d10] py-2.5 pr-10 pl-3.5 text-sm text-white focus:border-[#D4AF37] focus:outline-none" />
                            <button type="button" onClick={() => setShowCurrent((prev) => !prev)} aria-label={showCurrent ? "Hide current password" : "Show current password"}
                                className="absolute top-1/2 right-3 -translate-y-1/2 cursor-pointer text-zinc-400 transition-colors hover:text-[#D4AF37]">
                                {showCurrent ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                            </button>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div>
                            <label className="mb-1.5 block text-xs font-medium text-zinc-300">New Password</label>
                            <div className="relative">
                                <input type={showNew ? "text" : "password"} autoComplete="off" value={newPassword} onChange={(e) => setNewPassword(e.target.value)}
                                    className="w-full rounded-lg border border-zinc-800 bg-[#0d0d10] py-2.5 pr-10 pl-3.5 text-sm text-white focus:border-[#D4AF37] focus:outline-none" />
                                <button type="button" onClick={() => setShowNew((prev) => !prev)} aria-label={showNew ? "Hide new password" : "Show new password"}
                                    className="absolute top-1/2 right-3 -translate-y-1/2 cursor-pointer text-zinc-400 transition-colors hover:text-[#D4AF37]">
                                    {showNew ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                                </button>
                            </div>
                        </div>

                        <div>
                            <label className="mb-1.5 block text-xs font-medium text-zinc-300">Confirm New Password</label>
                            <div className="relative">
                                <input type={showConfirm ? "text" : "password"} autoComplete="off" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)}
                                    className="w-full rounded-lg border border-zinc-800 bg-[#0d0d10] py-2.5 pr-10 pl-3.5 text-sm text-white focus:border-[#D4AF37] focus:outline-none" />
                                <button type="button" onClick={() => setShowConfirm((prev) => !prev)} aria-label={showConfirm ? "Hide confirm password" : "Show confirm password"}
                                    className="absolute top-1/2 right-3 -translate-y-1/2 cursor-pointer text-zinc-400 transition-colors hover:text-[#D4AF37]">
                                    {showConfirm ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                                </button>
                            </div>
                        </div>
                    </div>

                    <div className="flex justify-end border-t border-zinc-800 pt-4">
                        <button type="submit" disabled={passwordMutation.isPending}
                            className="cursor-pointer rounded-lg bg-[#D4AF37] px-5 py-2.5 text-xs font-semibold text-black transition-colors hover:bg-[#e2c152] disabled:opacity-50">
                            {passwordMutation.isPending ? "Updating..." : "Update Password"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}