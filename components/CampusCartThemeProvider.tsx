"use client";

// Nikhil: Makes the shared design tokens available to styled components.
import { ThemeProvider } from "styled-components";
import { campusCartTheme } from "@/lib/theme";

export default function CampusCartThemeProvider({ children }: { children: React.ReactNode }) {
  return <ThemeProvider theme={campusCartTheme}>{children}</ThemeProvider>;
} 

