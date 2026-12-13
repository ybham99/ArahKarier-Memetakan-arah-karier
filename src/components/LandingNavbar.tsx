"use client";

import { useState } from "react";
import { TransitionLink } from "./PageTransition";
import {
  IkonGitHub,
  IkonInstagram,
  TautanSosialNavbar,
  URL_GITHUB,
  URL_INSTAGRAM,
} from "./ProfilSosial";

const MENU_NAVIGASI = [
  { label: "Alur Studio", href: "#alur-studio" },
  { label: "Fitur Utama", href: "#fitur" },
  { label: "CV Contoh", href: "#contoh-cv" },
  { label: "Perbandingan", href: "#perbandingan" },
  { label: "Tentang Kami", href: "/tentang" },
  { label: "Privasi", href: "/privasi" },
];

export function LandingNavbar() {
  const [menuMobileBuka, setMenuMobileBuka] = useState(false);

  return (
    <header className="sticky top-3 z-50 mx-auto w-full max-w-6xl px-4 sm:px-6">
      <div className="flex items-center justify-between gap-3 rounded-full border border-tinta/12 bg-lembar/92 px-4 py-2.5 shadow-sm backdrop-blur-md sm:px-6">
        <TransitionLink
          href="/"
          className="inline-flex shrink-0 items-center gap-1.5 font-judul text-xl font-bold tracking-tight text-tinta"
        >
          <span>ArahKarier</span>
          <span
            className="h-2 w-2 rounded-full bg-stabilo ring-1 ring-tinta/20"
            aria-hidden="true"
          />
        </TransitionLink>

        <nav
          aria-label="Navigasi utama"
          className="hidden items-center gap-5 lg:flex"
        >
          {MENU_NAVIGASI.map((item) => (
            <TransitionLink
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-tinta/75 transition hover:text-tinta"
            >
              {item.label}
            </TransitionLink>
          ))}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <TautanSosialNavbar />

          <TransitionLink
            href="/analisis?contoh=lintas-bidang"
            className="rounded-full px-3.5 py-2 text-xs font-semibold text-tinta/80 transition hover:bg-tinta/6 hover:text-tinta"
          >
            Lihat Contoh
          </TransitionLink>

          <TransitionLink
            href="/analisis"
            className="group inline-flex items-center gap-2 rounded-full bg-kobalt py-1.5 pl-4 pr-1.5 text-xs font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md dark:text-[#10162a]"
          >
            <span>Pakai CV Saya</span>
            <span
              aria-hidden="true"
              className="flex h-6 w-6 items-center justify-center rounded-full bg-white/20 transition-transform duration-300 group-hover:translate-x-0.5 dark:bg-[#10162a]/20"
            >
              →
            </span>
          </TransitionLink>
        </div>

        <button
          type="button"
          aria-expanded={menuMobileBuka}
          aria-label={
            menuMobileBuka ? "Tutup menu navigasi" : "Buka menu navigasi"
          }
          onClick={() => setMenuMobileBuka((prev) => !prev)}
          className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-tinta/15 bg-kertas text-sm font-bold text-tinta transition active:scale-95 lg:hidden"
        >
          {menuMobileBuka ? "✕" : "☰"}
        </button>
      </div>

      {menuMobileBuka && (
        <div className="mt-2 rounded-2xl border border-tinta/12 bg-lembar p-4 shadow-lg lg:hidden">
          <nav aria-label="Menu seluler" className="flex flex-col space-y-1.5">
            {MENU_NAVIGASI.map((item) => (
              <TransitionLink
                key={item.href}
                href={item.href}
                onClick={() => setMenuMobileBuka(false)}
                className="rounded-xl px-3 py-2 text-sm font-medium text-tinta/85 transition hover:bg-kertas"
              >
                {item.label}
              </TransitionLink>
            ))}
          </nav>

          <div className="mt-3 grid grid-cols-2 gap-2 border-t border-tinta/10 pt-3">
            <a
              href={URL_INSTAGRAM}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-tinta/15 bg-kertas py-2 text-xs font-semibold text-tinta transition hover:border-kobalt hover:text-kobalt"
            >
              <IkonInstagram className="h-3.5 w-3.5" />
              <span>Instagram</span>
            </a>
            <a
              href={URL_GITHUB}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-tinta/15 bg-kertas py-2 text-xs font-semibold text-tinta transition hover:border-kobalt hover:text-kobalt"
            >
              <IkonGitHub className="h-3.5 w-3.5" />
              <span>GitHub</span>
            </a>
          </div>

          <div className="mt-2.5 grid grid-cols-2 gap-2 border-t border-tinta/10 pt-2.5">
            <TransitionLink
              href="/analisis?contoh=lintas-bidang"
              onClick={() => setMenuMobileBuka(false)}
              className="rounded-xl border border-tinta/20 bg-kertas py-2.5 text-center text-xs font-semibold text-tinta transition active:scale-98"
            >
              CV Contoh
            </TransitionLink>
            <TransitionLink
              href="/analisis"
              onClick={() => setMenuMobileBuka(false)}
              className="rounded-xl bg-kobalt py-2.5 text-center text-xs font-semibold text-white transition active:scale-98 dark:text-[#10162a]"
            >
              Pakai CV Saya
            </TransitionLink>
          </div>
        </div>
      )}
    </header>
  );
}