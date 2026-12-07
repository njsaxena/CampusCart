import type { Metadata } from "next";
import { Suspense } from "react";
import "./globals.css";
import Navbar from "@/components/Navbar";

export const metadata: Metadata = {
  title: "CampusCart | BU Student Marketplace",
  description: "Buy, sell, and swap textbooks, caps & gowns, and dorm gear at BU.",
};

export default function RootLayout({
                                     children,
                                   }: Readonly<{
  children: React.ReactNode;
}>) {
  return (
      <html lang="en">
      <body className="bg-neutral-50 text-neutral-900 antialiased">
      {/* wrap dynamic navbar in suspense for next.js 16 pre-rendering */}
      <Suspense fallback={<div className=" bg-white border-b border-neutral-200" />}>
        <Navbar />
      </Suspense>
      {children}
      </body>
      </html>
  );
}