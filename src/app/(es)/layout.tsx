import type { ReactNode } from "react";
import type { Viewport } from "next";
import { LocaleRootLayout, localeRootMetadata, localeViewport } from "@/components/locale-pages";
import "../globals.css";

export const metadata = localeRootMetadata("es-ES");
export const viewport: Viewport = localeViewport;

export default function Layout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return <LocaleRootLayout locale="es-ES">{children}</LocaleRootLayout>;
}
