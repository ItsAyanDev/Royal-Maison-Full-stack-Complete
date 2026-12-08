import type { Metadata } from "next";
import React from "react";
import DashboardShell from "./DashboardShell";

export const metadata: Metadata = {
  title: "Atelier Dashboard | Royal Maison Admin",
  description: "Royal Maison atelier admin console for fragrances, orders, inquiries, and storefront settings.",
  icons: {
    icon: "/images/logo.webp",
    apple: "/images/logo.webp",
  },
};

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return <DashboardShell>{children}</DashboardShell>;
}