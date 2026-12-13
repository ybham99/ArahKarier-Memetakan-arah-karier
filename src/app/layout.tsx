import { Suspense } from "react";
import type { Metadata } from "next";
import { Bricolage_Grotesque, Instrument_Sans } from "next/font/google";
import { IntroSplashScreen } from "@/components/IntroSplashScreen";
import { PageTransitionProvider } from "@/components/PageTransition";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
  display: "swap",
});

const instrument = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-instrument",
  display: "swap",
});

export const metadata: Metadata = {
  title: "ArahKarier — Cari Tahu Posisi yang Cocok dari Isi CV Kamu",
  description:
    "Upload CV PDF atau coba CV contoh untuk melihat rekomendasi posisi realistis beserta kutipan bukti langsung dari pengalamanmu.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${bricolage.variable} ${instrument.variable}`}
    >
      <body className="min-h-screen antialiased selection:bg-stabilo selection:text-[#17213a]">
        <IntroSplashScreen />
        <Suspense fallback={children}>
          <PageTransitionProvider>{children}</PageTransitionProvider>
        </Suspense>
      </body>
    </html>
  );
}