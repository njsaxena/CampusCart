"use client";

// Nikhil: Composes the Browse page from its styled layout elements.
import { Header, Main, PageFrame } from "@/components/BrowsePage.styles";

export default function BrowsePage({ children }: { children: React.ReactNode }) {
  return <PageFrame>{children}</PageFrame>;
}

export const BrowseMain = ({ children }: { children: React.ReactNode }) => <Main>{children}</Main>;
export const BrowseHeader = ({ children }: { children: React.ReactNode }) => <Header>{children}</Header>;