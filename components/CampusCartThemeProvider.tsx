"use client";

import { ThemeProvider } from "styled-components";
import { campusCartTheme } from "@/lib/theme";

export default function CampusCartThemeProvider({ children }: { children: React.ReactNode }) {
  return <ThemeProvider theme={campusCartTheme}>{children}</ThemeProvider>;
}