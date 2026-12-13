"use client";

import { useEffect, useState } from "react";

export function IntroSplashScreen() {
  const [fase, setFase] = useState<"tampil" | "keluar">("tampil");
  const [selesai, setSelesai] = useState(false);

  useEffect(() => {
    const kurangiGerak = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const jedaKeluar = kurangiGerak ? 180 : 1750;
    const jedaSelesai = kurangiGerak ? 360 : 2350;

    const timerKeluar = window.setTimeout(() => {
      setFase("keluar");
    }, jedaKeluar);

    const timerSelesai = window.setTimeout(() => {
      setSelesai(true);
    }, jedaSelesai);

    return () => {
      window.clearTimeout(timerKeluar);
      window.clearTimeout(timerSelesai);
    };
  }, []);

  const handleLewati = () => {
    setFase("keluar");
    window.setTimeout(() => {
      setSelesai(true);
    }, 450);
  };

  if (selesai) {
    return null;
  }

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Memuat ArahKarier"
      className={`fixed inset-0 z-[9999] flex flex-col items-center justify-between overflow-hidden bg-kertas px-6 py-8 text-tinta transition-all duration-600 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        fase === "keluar"
          ? "pointer-events-none -translate-y-full opacity-0"
          : "translate-y-0 opacity-100"
      }`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-45"
        style={{
          backgroundImage:
            "radial-gradient(circle at 50% 42%, rgba(47, 75, 224, 0.12), transparent 58%)",
        }}
      />

      <div className="relative z-10 flex w-full max-w-5xl items-center justify-end">
        <button
          type="button"
          onClick={handleLewati}
          className="rounded-full border border-tinta/15 bg-lembar/80 px-3.5 py-1.5 text-[11px] font-semibold tracking-wide text-tinta/70 backdrop-blur-xs transition-colors hover:border-kobalt hover:text-kobalt"
        >
          Lewati
        </button>
      </div>

      <div className="relative z-10 flex flex-col items-center text-center">
        <div className="flex flex-col items-center gap-4 sm:flex-row sm:gap-5">
          <div className="splash-ikon-masuk relative flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-[#17213a] shadow-lg ring-1 ring-tinta/10 sm:h-20 sm:w-20 sm:rounded-[22px]">
            <svg
              viewBox="0 0 64 64"
              fill="none"
              className="h-11 w-11 sm:h-13 sm:w-13"
              aria-hidden="true"
            >
              <rect
                x="6"
                y="6"
                width="52"
                height="52"
                rx="14"
                stroke="#2f4be0"
                strokeWidth="3.5"
                className="splash-bingkai-svg"
              />
              <path
                d="M21 43L32 20L43 43"
                stroke="#ffffff"
                strokeWidth="4.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="splash-panah-svg"
              />
              <path
                d="M25.5 35.5H38.5"
                stroke="#ffe45c"
                strokeWidth="4.5"
                strokeLinecap="round"
                className="splash-palang-svg"
              />
              <circle
                cx="46"
                cy="18"
                r="4"
                fill="#ffe45c"
                className="splash-titik-svg"
              />
            </svg>
          </div>

          <div className="overflow-hidden py-1">
            <div className="splash-teks-masuk flex flex-col items-center sm:items-start">
              <div className="relative inline-flex items-baseline">
                <span className="font-judul text-3xl font-extrabold tracking-tight text-tinta sm:text-5xl">
                  Arah
                </span>
                <span className="font-judul text-3xl font-extrabold tracking-tight text-kobalt sm:text-5xl">
                  Karier
                </span>
              </div>

              <div className="splash-garis-stabilo mt-1.5 h-1.5 w-full rounded-full bg-stabilo" />

              <p className="splash-subteks-masuk mt-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-tinta/65 sm:text-xs">
                Pemetaan Karier Berbasis Bukti
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="relative z-10 flex w-full max-w-xs flex-col items-center gap-2">
        <div className="h-1 w-full overflow-hidden rounded-full bg-tinta/10">
          <div className="splash-progres-bar h-full rounded-full bg-kobalt" />
        </div>
        <span className="text-[11px] font-medium text-tinta/55">
          Menyiapkan ruang kerja karier...
        </span>
      </div>
    </div>
  );
}