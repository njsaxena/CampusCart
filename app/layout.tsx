import type { Metadata } from "next";
import { Suspense } from "react";
import "./globals.css";
import Navbar from "@/components/Navbar";
import { NavbarFallback } from "@/components/Navbar.styles";
import StyledComponentsRegistry from "@/lib/registry";
import CampusCartThemeProvider from "@/components/CampusCartThemeProvider";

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
      <body>
      {/* Collect component styles during server rendering. */}
      <StyledComponentsRegistry>
      <CampusCartThemeProvider>
      {/* wrap dynamic navbar in suspense for next.js 16 pre-rendering */}
      <Suspense fallback={<NavbarFallback />}>
        <Navbar />
      </Suspense>
      {children}
      </CampusCartThemeProvider>
      </StyledComponentsRegistry>
      </body>
      </html>
  );
}