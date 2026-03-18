import type { Metadata } from "next";
import { Cormorant_Garamond, Nunito_Sans, Source_Sans_3 } from "next/font/google";
import "@/app/globals.css";

const display = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-display"
});

const body = Source_Sans_3({
  subsets: ["latin"],
  variable: "--font-body"
});

const nunito = Nunito_Sans({
  subsets: ["latin"],
  variable: "--font-aux"
});

export const metadata: Metadata = {
  title: "Memorial Service",
  description: "Child memorial obituary service with moderated publishing and export support."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${nunito.variable}`}>
      <body>{children}</body>
    </html>
  );
}
