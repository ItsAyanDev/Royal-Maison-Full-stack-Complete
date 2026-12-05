"use client"

import React, { useState } from "react"
import DashboardGuard from "../component/dashboard/DashboardGuard"
import Header from "../component/dashboard/Header"
import Sidebar from "../component/dashboard/Sidebar"

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
    const [sidebarOpen, setSidebarOpen] = useState(false)

    return (
        <DashboardGuard>
            <div className="flex min-h-screen w-full overflow-x-clip bg-[#101013] text-zinc-100">
                <Sidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />
                <div className="flex min-h-screen min-w-0 flex-1 flex-col">
                    <Header onMenuClick={() => setSidebarOpen((prev) => !prev)} />
                    <main className="min-w-0 flex-1 p-4 sm:p-6 lg:p-8">{children}</main>
                </div>
            </div>
        </DashboardGuard>
    )
}