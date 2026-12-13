"use client";

import { useEffect, useRef, useState } from "react";
import { TransitionLink } from "./PageTransition";

interface TahapStudio {
  nomor: string;
  labelPendek: string;
  kicker: string;
  judulUtama: string;
  judulAksen: string;
  deskripsi: string;
  anchorScroll: number;
  kamera: { cx: number; cy: number; skala: number };
  posisiKarakter: { x: number; y: number };
}

const DAFTAR_TAHAP: TahapStudio[] = [
  {
    nomor: "01",
    labelPendek: "Gedung Studio",
    kicker: "PEMETAAN POSISI KERJA BERBASIS BUKTI CV",
    judulUtama: "Pengalamanmu Campur?",
    judulAksen: "Cari Tahu Arahnya.",
    deskripsi:
      "Gulir ke bawah untuk mengikuti perjalanan CV kamu masuk ke Studio ArahKarier—mulai dari pemindaian lokal, sorotan bukti nyata, hingga rekomendasi 3–5 posisi siap lamar.",
    anchorScroll: 0.04,
    kamera: { cx: 480, cy: 305, skala: 1 },
    posisiKarakter: { x: 162, y: 432 },
  },
  {
    nomor: "02",
    labelPendek: "Lobi Privasi",
    kicker: "LANGKAH 01 • PEMROSESAN LOKAL & PENYAMARAN",
    judulUtama: "PDF Dibaca di Browser,",
    judulAksen: "Kontak Otomatis Disamarkan.",
    deskripsi:
      "Pelamar masuk ke Lobi Privasi. File PDF diekstrak langsung di perangkatmu tanpa unggah ke server, sementara email, nomor HP, NIK, dan URL otomatis disamarkan.",
    anchorScroll: 0.28,
    kamera: { cx: 300, cy: 300, skala: 1.45 },
    posisiKarakter: { x: 294, y: 312 },
  },
  {
    nomor: "03",
    labelPendek: "Studio Bukti",
    kicker: "LANGKAH 02 • VALIDASI ANTI-HALUSINASI",
    judulUtama: "Rekomendasi Posisi,",
    judulAksen: "Wajib Punya Bukti di CV.",
    deskripsi:
      "Masuk ke Studio Bukti. Sistem menyorot 1–3 kutipan kalimat persis dari pengalamanmu untuk tiap posisi dan membuang otomatis rekomendasi tanpa bukti valid.",
    anchorScroll: 0.5,
    kamera: { cx: 480, cy: 205, skala: 1.48 },
    posisiKarakter: { x: 478, y: 222 },
  },
  {
    nomor: "04",
    labelPendek: "Lintas Bidang",
    kicker: "LANGKAH 03 • TRANSFERABLE SKILLS",
    judulUtama: "Pengalaman Beragam,",
    judulAksen: "Dipetakan ke Bidang Baru.",
    deskripsi:
      "Berpindah ke Galeri Lintas Bidang. Keterampilan dari kasir, admin, magang, maupun kepanitiaan diterjemahkan menjadi modal kuat untuk posisi tujuanmu.",
    anchorScroll: 0.72,
    kamera: { cx: 660, cy: 300, skala: 1.46 },
    posisiKarakter: { x: 648, y: 312 },
  },
  {
    nomor: "05",
    labelPendek: "Siap Lamar",
    kicker: "LANGKAH 04 • KATA KUNCI & EKSPOR",
    judulUtama: "Kata Kunci Siap Salin,",
    judulAksen: "Langsung Mulai Melamar.",
    deskripsi:
      "Tiba di Loket Siap Lamar. Salin kata kunci pencarian lowongan dalam satu ketukan atau unduh seluruh hasil analisis sebagai file Markdown (.md).",
    anchorScroll: 0.92,
    kamera: { cx: 480, cy: 395, skala: 1.45 },
    posisiKarakter: { x: 484, y: 396 },
  },
];

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function smoothstep(t: number): number {
  const c = Math.max(0, Math.min(1, t));
  return c * c * (3 - 2 * c);
}

function hitungInterpolasi(progres: number) {
  if (progres <= DAFTAR_TAHAP[0].anchorScroll) {
    return {
      cx: DAFTAR_TAHAP[0].kamera.cx,
      cy: DAFTAR_TAHAP[0].kamera.cy,
      skala: DAFTAR_TAHAP[0].kamera.skala,
      kx: DAFTAR_TAHAP[0].posisiKarakter.x,
      ky: DAFTAR_TAHAP[0].posisiKarakter.y,
      opasitasAtap: 1,
    };
  }

  const terakhir = DAFTAR_TAHAP[DAFTAR_TAHAP.length - 1];
  if (progres >= terakhir.anchorScroll) {
    return {
      cx: terakhir.kamera.cx,
      cy: terakhir.kamera.cy,
      skala: terakhir.kamera.skala,
      kx: terakhir.posisiKarakter.x,
      ky: terakhir.posisiKarakter.y,
      opasitasAtap: 0,
    };
  }

  for (let i = 0; i < DAFTAR_TAHAP.length - 1; i++) {
    const awal = DAFTAR_TAHAP[i];
    const akhir = DAFTAR_TAHAP[i + 1];
    if (progres >= awal.anchorScroll && progres <= akhir.anchorScroll) {
      const rasioMentah =
        (progres - awal.anchorScroll) /
        (akhir.anchorScroll - awal.anchorScroll);
      const t = smoothstep(rasioMentah);
      const opasitasAtap = i === 0 ? Math.max(0, 1 - t * 1.45) : 0;

      return {
        cx: lerp(awal.kamera.cx, akhir.kamera.cx, t),
        cy: lerp(awal.kamera.cy, akhir.kamera.cy, t),
        skala: lerp(awal.kamera.skala, akhir.kamera.skala, t),
        kx: lerp(awal.posisiKarakter.x, akhir.posisiKarakter.x, t),
        ky: lerp(awal.posisiKarakter.y, akhir.posisiKarakter.y, t),
        opasitasAtap,
      };
    }
  }

  return {
    cx: 480,
    cy: 305,
    skala: 1,
    kx: 162,
    ky: 432,
    opasitasAtap: 1,
  };
}

export function IsometricCareerScrollytelling() {
  const wadahRef = useRef<HTMLDivElement | null>(null);
  const [progres, setProgres] = useState(0);
  const [simulasiSamarkan, setSimulasiSamarkan] = useState(true);
  const [posisiSorotDemo, setPosisiSorotDemo] = useState<"admin" | "cs">(
    "admin"
  );
  const [kataDisalinDemo, setKataDisalinDemo] = useState<string | null>(null);

  useEffect(() => {
    let aktifRaf = false;

    const perbaruiScroll = () => {
      aktifRaf = false;
      const wadah = wadahRef.current;
      if (!wadah) return;

      const rect = wadah.getBoundingClientRect();
      const jarakGulirTotal = rect.height - window.innerHeight;
      if (jarakGulirTotal <= 0) return;

      const tergulir = -rect.top;
      const rasio = Math.max(0, Math.min(1, tergulir / jarakGulirTotal));
      setProgres(rasio);
    };

    const onScroll = () => {
      if (!aktifRaf) {
        aktifRaf = true;
        window.requestAnimationFrame(perbaruiScroll);
      }
    };

    perbaruiScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const indeksAktif =
    progres < 0.17
      ? 0
      : progres < 0.39
        ? 1
        : progres < 0.61
          ? 2
          : progres < 0.82
            ? 3
            : 4;

  const tahap = DAFTAR_TAHAP[indeksAktif];
  const interp = hitungInterpolasi(progres);
  const tx = 480 - interp.cx;
  const ty = 300 - interp.cy;

  const pergiKeTahap = (index: number) => {
    const wadah = wadahRef.current;
    if (!wadah) return;
    const puncakWadah = wadah.getBoundingClientRect().top + window.scrollY;
    const jarakGulirTotal = wadah.offsetHeight - window.innerHeight;
    const targetY =
      puncakWadah + jarakGulirTotal * DAFTAR_TAHAP[index].anchorScroll;
    window.scrollTo({ top: targetY, behavior: "smooth" });
  };

  const lewatiSection = () => {
    const fiturEl = document.getElementById("fitur");
    if (fiturEl) {
      fiturEl.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleSalinDemo = async (kata: string) => {
    try {
      await navigator.clipboard.writeText(kata);
    } catch {}
    setKataDisalinDemo(kata);
    window.setTimeout(() => {
      setKataDisalinDemo((prev) => (prev === kata ? null : prev));
    }, 1800);
  };

  return (
    <section
      id="alur-studio"
      ref={wadahRef}
      aria-label="Perjalanan interaktif pemetaan CV di Studio ArahKarier"
      className="relative h-[360vh] lg:h-[420vh]"
    >
      <div className="sticky top-16 mx-auto flex h-[calc(100dvh-4.25rem)] max-w-6xl flex-col justify-between px-4 pb-3 pt-2 sm:px-6 sm:pb-5 sm:pt-4">
        <div className="grid min-h-0 flex-1 grid-cols-1 items-center gap-3 sm:gap-5 lg:grid-cols-12 lg:gap-10">
          <div className="order-2 flex min-h-0 flex-col justify-center space-y-2.5 sm:space-y-4 lg:order-1 lg:col-span-5">
            <div className="inline-flex w-fit items-center gap-2 rounded-full border border-kobalt/25 bg-lembar px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-kobalt shadow-2xs">
              <span className="h-1.5 w-1.5 rounded-full bg-kobalt" />
              {tahap.kicker}
            </div>

            <h1 className="font-judul text-2xl font-bold leading-[1.12] tracking-tight text-tinta sm:text-4xl lg:text-[44px]">
              {tahap.judulUtama}
              <span className="mt-0.5 block text-kobalt">
                {tahap.judulAksen}
              </span>
            </h1>

            <p className="line-clamp-3 max-w-[72ch] text-xs leading-relaxed text-tinta/80 sm:line-clamp-none sm:text-sm lg:text-base">
              {tahap.deskripsi}
            </p>

            {indeksAktif === 0 && (
              <div className="space-y-2.5 pt-0.5 sm:space-y-4">
                <div className="flex flex-wrap items-center gap-2.5">
                  <TransitionLink
                    href="/analisis"
                    className="tombol-kilau group inline-flex items-center gap-2 rounded-full bg-kobalt px-5 py-2.5 text-xs font-semibold text-white shadow-sm hover:-translate-y-0.5 hover:shadow-md sm:text-sm dark:text-[#10162a]"
                  >
                    <span>Pakai CV Saya</span>
                    <span
                      aria-hidden="true"
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    >
                      →
                    </span>
                  </TransitionLink>

                  <TransitionLink
                    href="/analisis?contoh=lintas-bidang"
                    className="inline-flex items-center justify-center rounded-full border border-tinta/20 bg-lembar px-4 py-2.5 text-xs font-semibold text-tinta hover:-translate-y-0.5 hover:border-kobalt hover:shadow-xs sm:text-sm"
                  >
                    Coba CV Contoh
                  </TransitionLink>
                </div>

                <div className="grid grid-cols-3 gap-2 border-t border-tinta/10 pt-2.5 sm:gap-4 sm:pt-4">
                  <div className="rounded-xl border border-tinta/8 bg-lembar/70 px-3 py-2">
                    <p className="font-judul text-lg font-bold text-tinta sm:text-2xl">
                      100%
                    </p>
                    <p className="text-[11px] text-tinta/70 sm:text-xs">
                      Bukti valid di CV
                    </p>
                  </div>
                  <div className="rounded-xl border border-tinta/8 bg-lembar/70 px-3 py-2">
                    <p className="font-judul text-lg font-bold text-kobalt sm:text-2xl">
                      3–5
                    </p>
                    <p className="text-[11px] text-tinta/70 sm:text-xs">
                      Posisi realistis
                    </p>
                  </div>
                  <div className="rounded-xl border border-tinta/8 bg-lembar/70 px-3 py-2">
                    <p className="font-judul text-lg font-bold text-siap sm:text-2xl">
                      0 Byte
                    </p>
                    <p className="text-[11px] text-tinta/70 sm:text-xs">
                      Disimpan di server
                    </p>
                  </div>
                </div>
              </div>
            )}

            {indeksAktif === 1 && (
              <div className="space-y-2 rounded-2xl border border-tinta/12 bg-lembar p-3 shadow-xs sm:p-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-tinta">
                    Simulasi Penyamaran Otomatis
                  </span>
                  <button
                    type="button"
                    onClick={() => setSimulasiSamarkan((prev) => !prev)}
                    className={`rounded-full px-3 py-1 text-[11px] font-semibold ${
                      simulasiSamarkan
                        ? "bg-kobalt text-white dark:text-[#10162a]"
                        : "border border-tinta/20 bg-kertas text-tinta"
                    }`}
                  >
                    {simulasiSamarkan ? "Samarkan: AKTIF" : "Tampilkan Asli"}
                  </button>
                </div>
                <p className="rounded-xl bg-kertas p-2.5 text-xs leading-relaxed text-tinta">
                  Kontak:{" "}
                  <span className="font-semibold text-kobalt">
                    {simulasiSamarkan ? "[email]" : "dimas.karya@gmail.com"}
                  </span>{" "}
                  •{" "}
                  <span className="font-semibold text-kobalt">
                    {simulasiSamarkan ? "[telepon]" : "0812-3456-7890"}
                  </span>{" "}
                  • Tahun:{" "}
                  <span className="font-semibold text-siap">2023 – 2026</span>
                </p>
              </div>
            )}

            {indeksAktif === 2 && (
              <div className="space-y-2 rounded-2xl border border-tinta/12 bg-lembar p-3 shadow-xs sm:p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-tinta/75">
                    Pilih posisi untuk sorot bukti:
                  </span>
                  <div className="flex gap-1.5">
                    <button
                      type="button"
                      onClick={() => setPosisiSorotDemo("admin")}
                      className={`rounded-lg px-2.5 py-1 text-[11px] font-semibold ${
                        posisiSorotDemo === "admin"
                          ? "bg-kobalt text-white dark:text-[#10162a]"
                          : "bg-kertas text-tinta"
                      }`}
                    >
                      Sales Admin
                    </button>
                    <button
                      type="button"
                      onClick={() => setPosisiSorotDemo("cs")}
                      className={`rounded-lg px-2.5 py-1 text-[11px] font-semibold ${
                        posisiSorotDemo === "cs"
                          ? "bg-kobalt text-white dark:text-[#10162a]"
                          : "bg-kertas text-tinta"
                      }`}
                    >
                      Customer Service
                    </button>
                  </div>
                </div>
                <p className="rounded-xl bg-kertas p-2.5 text-xs leading-relaxed text-tinta">
                  <mark className="sorotan-stabilo font-medium">
                    {posisiSorotDemo === "admin"
                      ? "Mengelola pencatatan 80+ invoice penjualan mingguan."
                      : "Melayani rata-rata 60+ transaksi pelanggan per hari."}
                  </mark>
                </p>
              </div>
            )}

            {indeksAktif === 3 && (
              <div className="rounded-2xl border border-tinta/12 bg-lembar p-3 shadow-xs sm:p-4">
                <p className="text-xs font-semibold text-tinta/75">
                  Pemetaan skill lintas bidang:
                </p>
                <div className="mt-2 flex flex-wrap items-center gap-2 text-xs">
                  <span className="rounded-lg bg-kertas px-2.5 py-1 font-medium text-tinta">
                    Kasir Ritel
                  </span>
                  <span className="font-bold text-kobalt">→</span>
                  <span className="rounded-lg border border-siap/35 bg-siap/12 px-2.5 py-1 font-semibold text-siap">
                    Operations &amp; Client Support
                  </span>
                </div>
              </div>
            )}

            {indeksAktif === 4 && (
              <div className="space-y-2.5 rounded-2xl border border-tinta/12 bg-lembar p-3 shadow-xs sm:p-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-tinta/75">
                    Klik kata kunci untuk menyalin:
                  </span>
                  <span className="text-[11px] font-bold text-siap">
                    {kataDisalinDemo ? "Tersalin ✓" : ""}
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-1.5">
                  {["Sales Admin", "Customer Service", "Operations"].map(
                    (kata) => (
                      <button
                        key={kata}
                        type="button"
                        onClick={() => handleSalinDemo(kata)}
                        className="rounded-lg border border-kobalt/30 bg-kobalt/10 px-2.5 py-1 text-[11px] font-semibold text-kobalt hover:bg-kobalt/20"
                      >
                        {kataDisalinDemo === kata ? `✓ ${kata}` : `${kata} ⧉`}
                      </button>
                    )
                  )}
                  <TransitionLink
                    href="/analisis"
                    className="tombol-kilau ml-auto rounded-full bg-kobalt px-3.5 py-1 text-[11px] font-semibold text-white hover:opacity-95 dark:text-[#10162a]"
                  >
                    Mulai Sekarang →
                  </TransitionLink>
                </div>
              </div>
            )}
          </div>

          <div className="order-1 flex h-[34dvh] min-h-[220px] items-center justify-center sm:h-[42dvh] lg:order-2 lg:col-span-7 lg:h-[64dvh]">
            <div className="relative h-full w-full overflow-hidden rounded-3xl border border-tinta/12 bg-gradient-to-br from-lembar via-lembar to-kobalt/[0.06] latar-kertas-grid shadow-lg">
              <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-kobalt/10 blur-3xl" />
              <div className="pointer-events-none absolute -bottom-16 -left-16 h-48 w-48 rounded-full bg-stabilo/20 blur-3xl" />

              <div className="pointer-events-none absolute left-3 top-3 z-10 flex items-center gap-2 rounded-full border border-tinta/12 bg-lembar/92 px-3 py-1 text-[11px] font-semibold text-tinta shadow-2xs backdrop-blur-md sm:left-4 sm:top-4">
                <span className="h-2 w-2 rounded-full bg-siap" />
                <span>
                  {indeksAktif === 0
                    ? "Tampak Luar Studio"
                    : `Ruang ${tahap.nomor} • ${tahap.labelPendek}`}
                </span>
              </div>

              <div className="pointer-events-none absolute right-3 top-3 z-10 flex items-center gap-1.5 rounded-full border border-tinta/10 bg-stabilo px-2.5 py-0.5 text-[11px] font-bold text-[#17213a] shadow-2xs sm:right-4 sm:top-4">
                <span>{Math.round(progres * 100)}%</span>
              </div>

              <svg
                viewBox="0 0 960 620"
                role="img"
                aria-label="Ilustrasi isometrik gedung dan ruang studio pemetaan CV ArahKarier"
                className="h-full w-full select-none"
              >
                <defs>
                  <filter
                    id="bayangan-gedung"
                    x="-15%"
                    y="-15%"
                    width="130%"
                    height="135%"
                  >
                    <feDropShadow
                      dx="0"
                      dy="18"
                      stdDeviation="14"
                      floodColor="#17213a"
                      floodOpacity="0.14"
                    />
                  </filter>
                  <linearGradient
                    id="grad-lantai"
                    x1="0%"
                    y1="0%"
                    x2="100%"
                    y2="100%"
                  >
                    <stop offset="0%" stopColor="var(--lembar)" />
                    <stop offset="100%" stopColor="var(--kertas)" />
                  </linearGradient>
                  <linearGradient
                    id="grad-kobalt"
                    x1="0%"
                    y1="0%"
                    x2="100%"
                    y2="100%"
                  >
                    <stop offset="0%" stopColor="#3b59f0" />
                    <stop offset="100%" stopColor="#1b2d96" />
                  </linearGradient>
                  <linearGradient
                    id="grad-dinding-kiri"
                    x1="0%"
                    y1="0%"
                    x2="0%"
                    y2="100%"
                  >
                    <stop offset="0%" stopColor="#e5ecfb" />
                    <stop offset="100%" stopColor="#c7d4f0" />
                  </linearGradient>
                  <linearGradient
                    id="grad-dinding-kanan"
                    x1="0%"
                    y1="0%"
                    x2="0%"
                    y2="100%"
                  >
                    <stop offset="0%" stopColor="#d2ddf5" />
                    <stop offset="100%" stopColor="#b0c2e8" />
                  </linearGradient>
                </defs>

                <g
                  style={{
                    transformOrigin: "480px 300px",
                    transform: `scale(${interp.skala}) translate(${tx}px, ${ty}px)`,
                  }}
                >
                  <polygon
                    points="480,72 902,296 480,540 58,296"
                    fill="var(--kertas)"
                    stroke="var(--tinta)"
                    strokeOpacity="0.12"
                    strokeWidth="2"
                  />

                  <polygon
                    points="480,92 878,296 480,520 82,296"
                    fill="none"
                    stroke="var(--kobalt)"
                    strokeOpacity="0.14"
                    strokeWidth="1.5"
                    strokeDasharray="6 6"
                  />

                  <polygon
                    points="118,460 212,354 266,383 172,489"
                    fill="#dfe8fa"
                    stroke="var(--kobalt)"
                    strokeOpacity="0.3"
                    strokeWidth="1.5"
                  />
                  <line
                    x1="145"
                    y1="474"
                    x2="239"
                    y2="368"
                    stroke="var(--kobalt)"
                    strokeWidth="2.5"
                    strokeDasharray="6 6"
                  />

                  <polygon
                    points="480,490 660,395 734,434 554,529"
                    fill="#d5f3e7"
                    stroke="var(--siap)"
                    strokeOpacity="0.38"
                    strokeWidth="1.5"
                  />

                  <g transform="translate(765, 225)">
                    <ellipse
                      cx="0"
                      cy="12"
                      rx="14"
                      ry="7"
                      fill="#12805c"
                      fillOpacity="0.22"
                    />
                    <rect
                      x="-2.5"
                      y="-4"
                      width="5"
                      height="15"
                      rx="2"
                      fill="#7c5a3c"
                    />
                    <circle cx="0" cy="-12" r="14" fill="#18996f" />
                    <circle cx="-6" cy="-8" r="9" fill="#12805c" />
                  </g>

                  <g transform="translate(275, 445)">
                    <ellipse
                      cx="0"
                      cy="12"
                      rx="14"
                      ry="7"
                      fill="#12805c"
                      fillOpacity="0.22"
                    />
                    <rect
                      x="-2.5"
                      y="-4"
                      width="5"
                      height="15"
                      rx="2"
                      fill="#7c5a3c"
                    />
                    <circle cx="0" cy="-12" r="13" fill="#18996f" />
                    <circle cx="6" cy="-8" r="8" fill="#12805c" />
                  </g>

                  <g filter="url(#bayangan-gedung)">
                    <polygon
                      points="480,110 840,300 480,490 120,300"
                      fill="url(#grad-lantai)"
                      stroke="var(--tinta)"
                      strokeOpacity="0.24"
                      strokeWidth="2.5"
                    />

                    <polygon
                      points="480,110 480,52 120,242 120,300"
                      fill="url(#grad-dinding-kiri)"
                    />
                    <polygon
                      points="480,110 840,300 840,242 480,52"
                      fill="url(#grad-dinding-kanan)"
                    />

                    <polygon
                      points="300,205 480,300 300,395 120,300"
                      fill={
                        indeksAktif === 1 ? "var(--kobalt)" : "transparent"
                      }
                      fillOpacity={indeksAktif === 1 ? 0.1 : 0}
                    />
                    <polygon
                      points="480,110 660,205 480,300 300,205"
                      fill={
                        indeksAktif === 2 ? "var(--stabilo)" : "transparent"
                      }
                      fillOpacity={indeksAktif === 2 ? 0.2 : 0}
                    />
                    <polygon
                      points="660,205 840,300 660,395 480,300"
                      fill={
                        indeksAktif === 3 ? "var(--kobalt)" : "transparent"
                      }
                      fillOpacity={indeksAktif === 3 ? 0.1 : 0}
                    />
                    <polygon
                      points="480,300 660,395 480,490 300,395"
                      fill={indeksAktif === 4 ? "var(--siap)" : "transparent"}
                      fillOpacity={indeksAktif === 4 ? 0.14 : 0}
                    />

                    <line
                      x1="300"
                      y1="205"
                      x2="375"
                      y2="245"
                      stroke="var(--tinta)"
                      strokeOpacity="0.28"
                      strokeWidth="4"
                    />
                    <line
                      x1="415"
                      y1="266"
                      x2="545"
                      y2="334"
                      stroke="var(--tinta)"
                      strokeOpacity="0.28"
                      strokeWidth="4"
                    />
                    <line
                      x1="585"
                      y1="355"
                      x2="660"
                      y2="395"
                      stroke="var(--tinta)"
                      strokeOpacity="0.28"
                      strokeWidth="4"
                    />

                    <line
                      x1="660"
                      y1="205"
                      x2="585"
                      y2="245"
                      stroke="var(--tinta)"
                      strokeOpacity="0.28"
                      strokeWidth="4"
                    />
                    <line
                      x1="545"
                      y1="266"
                      x2="415"
                      y2="334"
                      stroke="var(--tinta)"
                      strokeOpacity="0.28"
                      strokeWidth="4"
                    />
                    <line
                      x1="375"
                      y1="355"
                      x2="300"
                      y2="395"
                      stroke="var(--tinta)"
                      strokeOpacity="0.28"
                      strokeWidth="4"
                    />

                    <g transform="translate(228, 262)">
                      <polygon
                        points="48,0 96,25 48,50 0,25"
                        fill="var(--kobalt)"
                      />
                      <polygon
                        points="0,25 48,50 48,72 0,47"
                        fill="#1e34a8"
                      />
                      <polygon
                        points="96,25 48,50 48,72 96,47"
                        fill="#3b59f0"
                      />
                      <rect
                        x="26"
                        y="-26"
                        width="44"
                        height="30"
                        rx="5"
                        fill="#10162a"
                        stroke="var(--stabilo)"
                        strokeWidth="2"
                      />
                      <line
                        x1="33"
                        y1="-17"
                        x2="63"
                        y2="-17"
                        stroke="#5fd3a8"
                        strokeWidth="2.5"
                        className="animasi-laser"
                      />
                      <line
                        x1="33"
                        y1="-8"
                        x2="54"
                        y2="-8"
                        stroke="var(--stabilo)"
                        strokeWidth="2.5"
                      />
                      <rect
                        x="-10"
                        y="-48"
                        width="116"
                        height="20"
                        rx="10"
                        fill="#17213a"
                      />
                      <text
                        x="48"
                        y="-35"
                        textAnchor="middle"
                        fill="#ffffff"
                        fontSize="9.5"
                        fontWeight="700"
                      >
                        01 LOBI PRIVASI
                      </text>
                    </g>

                    <g transform="translate(438, 142)">
                      <g className="animasi-melayang">
                        <rect
                          x="0"
                          y="0"
                          width="86"
                          height="58"
                          rx="9"
                          fill="#ffffff"
                          stroke="var(--kobalt)"
                          strokeWidth="2.5"
                        />
                        <rect
                          x="10"
                          y="11"
                          width="66"
                          height="9"
                          rx="3"
                          fill="var(--stabilo)"
                        />
                        <rect
                          x="10"
                          y="25"
                          width="50"
                          height="6"
                          rx="3"
                          fill="#cbd5e1"
                        />
                        <rect
                          x="10"
                          y="37"
                          width="60"
                          height="9"
                          rx="3"
                          fill="var(--stabilo)"
                        />
                      </g>
                      <rect
                        x="-12"
                        y="-26"
                        width="110"
                        height="20"
                        rx="10"
                        fill="#17213a"
                      />
                      <text
                        x="43"
                        y="-13"
                        textAnchor="middle"
                        fill="#ffe45c"
                        fontSize="9.5"
                        fontWeight="700"
                      >
                        02 STUDIO BUKTI
                      </text>
                    </g>

                    <g transform="translate(648, 258)">
                      <polygon
                        points="38,0 76,20 38,40 0,20"
                        fill="var(--stabilo)"
                      />
                      <polygon
                        points="0,20 38,40 38,58 0,38"
                        fill="#d9bc26"
                      />
                      <polygon
                        points="76,20 38,40 38,58 76,38"
                        fill="#edd03b"
                      />
                      <g className="animasi-melayang">
                        <circle
                          cx="38"
                          cy="-14"
                          r="15"
                          fill="var(--kobalt)"
                          stroke="#ffffff"
                          strokeWidth="2"
                        />
                        <text
                          x="38"
                          y="-10"
                          textAnchor="middle"
                          fill="#ffffff"
                          fontSize="9.5"
                          fontWeight="800"
                        >
                          SKILL
                        </text>
                      </g>
                      <rect
                        x="-20"
                        y="-50"
                        width="116"
                        height="20"
                        rx="10"
                        fill="#17213a"
                      />
                      <text
                        x="38"
                        y="-37"
                        textAnchor="middle"
                        fill="#ffffff"
                        fontSize="9.5"
                        fontWeight="700"
                      >
                        03 LINTAS BIDANG
                      </text>
                    </g>

                    <g transform="translate(462, 362)">
                      <polygon
                        points="42,0 84,22 42,44 0,22"
                        fill="var(--siap)"
                      />
                      <polygon
                        points="0,22 42,44 42,62 0,40"
                        fill="#0c5e43"
                      />
                      <polygon
                        points="84,22 42,44 42,62 84,40"
                        fill="#18996f"
                      />
                      <rect
                        x="-14"
                        y="-28"
                        width="112"
                        height="20"
                        rx="10"
                        fill="#12805c"
                      />
                      <text
                        x="42"
                        y="-15"
                        textAnchor="middle"
                        fill="#ffffff"
                        fontSize="9.5"
                        fontWeight="700"
                      >
                        04 SIAP LAMAR ✓
                      </text>
                    </g>
                  </g>

                  <g
                    style={{
                      opacity: interp.opasitasAtap,
                      pointerEvents: "none",
                    }}
                  >
                    <polygon
                      points="120,300 480,490 480,320 120,130"
                      fill="#eef2fb"
                      stroke="var(--tinta)"
                      strokeOpacity="0.2"
                      strokeWidth="2"
                    />
                    <polygon
                      points="840,300 480,490 480,320 840,130"
                      fill="#dce4f7"
                      stroke="var(--tinta)"
                      strokeOpacity="0.2"
                      strokeWidth="2"
                    />

                    <polygon
                      points="480,32 844,225 480,418 116,225"
                      fill="url(#grad-kobalt)"
                    />
                    <polygon
                      points="480,50 808,225 480,400 152,225"
                      fill="#233bc2"
                      stroke="#8c9bff"
                      strokeOpacity="0.45"
                      strokeWidth="1.5"
                    />

                    <polygon
                      points="208,348 256,374 256,314 208,288"
                      fill="var(--stabilo)"
                      stroke="#17213a"
                      strokeWidth="2"
                    />

                    <g transform="translate(384, 172)">
                      <rect
                        x="0"
                        y="0"
                        width="192"
                        height="46"
                        rx="14"
                        fill="#10162a"
                        stroke="var(--stabilo)"
                        strokeWidth="2.5"
                      />
                      <circle cx="24" cy="23" r="5" fill="#5fd3a8" />
                      <text
                        x="104"
                        y="29"
                        textAnchor="middle"
                        fill="#ffffff"
                        fontSize="17"
                        fontWeight="800"
                        letterSpacing="0.5"
                      >
                        ArahKarier
                      </text>
                    </g>

                    <polygon
                      points="160,260 280,324 280,350 160,286"
                      fill="#ffffff"
                      fillOpacity="0.92"
                    />
                    <polygon
                      points="310,340 430,404 430,430 310,366"
                      fill="#ffffff"
                      fillOpacity="0.92"
                    />
                    <polygon
                      points="530,404 650,340 650,366 530,430"
                      fill="#ffffff"
                      fillOpacity="0.82"
                    />
                    <polygon
                      points="680,324 800,260 800,286 680,350"
                      fill="#ffffff"
                      fillOpacity="0.82"
                    />
                  </g>

                  <g transform={`translate(${interp.kx}, ${interp.ky})`}>
                    <circle
                      cx="0"
                      cy="4"
                      r="22"
                      fill="var(--stabilo)"
                      fillOpacity="0.5"
                      className="animasi-denyut"
                    />
                    <ellipse
                      cx="0"
                      cy="7"
                      rx="12"
                      ry="6.5"
                      fill="#17213a"
                      fillOpacity="0.28"
                    />
                    <g className="animasi-karakter">
                      <rect
                        x="-8"
                        y="-23"
                        width="16"
                        height="21"
                        rx="7"
                        fill="var(--kobalt)"
                        stroke="#ffffff"
                        strokeWidth="1.8"
                      />
                      <circle
                        cx="0"
                        cy="-32"
                        r="8"
                        fill="#ffd7ba"
                        stroke="#17213a"
                        strokeWidth="1.6"
                      />
                      <path
                        d="M -7 -34 Q 0 -42 7 -34"
                        fill="none"
                        stroke="#17213a"
                        strokeWidth="3"
                        strokeLinecap="round"
                      />
                      <rect
                        x="8"
                        y="-19"
                        width="9"
                        height="12"
                        rx="2.5"
                        fill="var(--stabilo)"
                        stroke="#17213a"
                        strokeWidth="1.3"
                      />
                    </g>
                  </g>
                </g>
              </svg>
            </div>
          </div>
        </div>

        <div className="mt-2 rounded-2xl border border-tinta/12 bg-lembar/95 px-3 py-2 shadow-xs backdrop-blur-md sm:px-5 sm:py-2.5">
          <div className="flex items-center justify-between gap-2">
            <div
              role="tablist"
              aria-label="Tahapan eksplorasi studio ArahKarier"
              className="flex flex-1 items-center gap-1.5 overflow-x-auto sm:gap-2"
            >
              {DAFTAR_TAHAP.map((item, idx) => {
                const aktif = idx === indeksAktif;
                const sudahLewat = idx < indeksAktif;
                return (
                  <button
                    key={item.nomor}
                    type="button"
                    role="tab"
                    aria-selected={aktif}
                    onClick={() => pergiKeTahap(idx)}
                    className={`flex min-w-[74px] flex-1 flex-col rounded-xl px-2.5 py-1.5 text-left ${
                      aktif
                        ? "bg-kobalt/12 ring-1 ring-kobalt"
                        : "hover:bg-kertas"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-1">
                      <span
                        className={`text-[10px] font-bold sm:text-[11px] ${
                          aktif
                            ? "text-kobalt"
                            : sudahLewat
                              ? "text-siap"
                              : "text-tinta/50"
                        }`}
                      >
                        {item.nomor}
                      </span>
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          aktif
                            ? "bg-kobalt"
                            : sudahLewat
                              ? "bg-siap"
                              : "bg-tinta/20"
                        }`}
                      />
                    </div>
                    <span
                      className={`truncate text-[11px] font-semibold sm:text-xs ${
                        aktif ? "text-tinta" : "text-tinta/70"
                      }`}
                    >
                      {item.labelPendek}
                    </span>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={lewatiSection}
              className="shrink-0 rounded-xl border border-tinta/15 bg-kertas px-3 py-2 text-[11px] font-semibold text-tinta hover:border-kobalt hover:text-kobalt sm:text-xs"
            >
              Lewati ↓
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}