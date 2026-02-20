import type { Metadata } from "next";
import { Syne, DM_Mono } from "next/font/google";
import "./globals.css";

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-syne",
  weight: ["400", "500", "600", "700", "800"],
});

const dmMono = DM_Mono({
  subsets: ["latin"],
  variable: "--font-dm-mono",
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "WardScribe Registry",
  description: "The universal, open registry for AI agents, skills, and pipelines.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${syne.variable} ${dmMono.variable}`}>
      <body className="antialiased selection:bg-amber-primary/30 selection:text-amber-primary">
        <div className="relative z-10 max-w-[1440px] mx-auto px-6 py-6 md:py-12 min-h-screen flex flex-col">
          {children}
        </div>
      </body>
    </html>
  );
}
