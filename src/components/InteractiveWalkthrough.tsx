"use client";

import { useState } from "react";

interface LangkahData {
  nomor: string;
  labelPendek: string;
  kicker: string;
  judulUtama: string;
  judulAksen: string;
  deskripsi: string;
}

const DAFTAR_LANGKAH: LangkahData[] = [
  {
    nomor: "01",
    labelPendek: "Ekstrak PDF",
    kicker: "LANGKAH 1 • PEMROSESAN LOKAL",
    judulUtama: "Upload PDF,",
    judulAksen: "Teks Dibaca di Browser.",
    deskripsi:
      "File PDF diekstrak langsung di perangkat kamu menggunakan pustaka lokal. Dokumen asli tidak pernah dikirim maupun disimpan di server.",
  },
  {
    nomor: "02",
    labelPendek: "Samarkan Data",
    kicker: "LANGKAH 2 • PRIVASI OTOMATIS",
    judulUtama: "Kontak Disamarkan,",
    judulAksen: "Tahun Tetap Utuh.",
    deskripsi:
      "Email, nomor HP, NIK, dan URL otomatis diganti penanda anonim sebelum ditinjau. Rentang tahun pengalaman tetap dipertahankan agar konteks karier akurat.",
  },
  {
    nomor: "03",
    labelPendek: "Sorot Bukti",
    kicker: "LANGKAH 3 • VALIDASI ANTI-HALUSINASI",
    judulUtama: "Posisi Cocok,",
    judulAksen: "Lengkap dengan Bukti.",
    deskripsi:
      "Setiap rekomendasi posisi wajib memiliki kutipan kalimat yang benar-benar ada di CV kamu. Kutipan karangan AI otomatis dibuang oleh server.",
  },
  {
    nomor: "04",
    labelPendek: "Salin Kata Kunci",
    kicker: "LANGKAH 4 • SIAP CARI LOWONGAN",
    judulUtama: "Skill Kurang Jelas,",
    judulAksen: "Kata Kunci Siap Salin.",
    deskripsi:
      "Dapatkan daftar skill tambahan yang perlu dipelajari dan kata kunci pencarian lowongan yang bisa langsung disalin dalam satu ketukan.",
  },
];

export function InteractiveWalkthrough() {
  const [langkahAktif, setLangkahAktif] = useState(0);
  const [simulasiSamarkan, setSimulasiSamarkan] = useState(true);
  const [posisiSorotDemo, setPosisiSorotDemo] = useState<"admin" | "cs">(
    "admin"
  );
  const [kataDisalinDemo, setKataDisalinDemo] = useState<string | null>(null);

  const data = DAFTAR_LANGKAH[langkahAktif];

  const handleSalinDemo = async (kata: string) => {
    try {
      await navigator.clipboard.writeText(kata);
    } catch {}
    setKataDisalinDemo(kata);
    setTimeout(() => {
      setKataDisalinDemo((prev) => (prev === kata ? null : prev));
    }, 1800);
  };

  return (
    <section
      id="cara-kerja"
      aria-label="Alur kerja ArahKarier"
      className="scroll-mt-24 py-14 sm:py-20"
    >
      <div className="overflow-hidden rounded-3xl border border-tinta/12 bg-lembar shadow-sm">
        <div className="grid grid-cols-1 items-center gap-8 p-6 sm:p-10 lg:grid-cols-12 lg:gap-12">
          <div className="space-y-5 lg:col-span-5">
            <p className="text-xs font-bold uppercase tracking-widest text-kobalt">
              {data.kicker}
            </p>

            <h2 className="font-judul text-3xl font-bold leading-tight text-tinta sm:text-4xl">
              {data.judulUtama}{" "}
              <span className="block text-kobalt">{data.judulAksen}</span>
            </h2>

            <p className="max-w-[72ch] text-sm leading-relaxed text-tinta/80 sm:text-base">
              {data.deskripsi}
            </p>

            {langkahAktif === 0 && (
              <div className="rounded-2xl border border-tinta/12 bg-kertas p-4">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-tinta">
                    CV_Dimas_2026.pdf
                  </span>
                  <span className="rounded-full bg-siap/15 px-2.5 py-0.5 font-semibold text-siap">
                    0 KB ke server
                  </span>
                </div>
                <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-tinta/10">
                  <div className="h-full w-full rounded-full bg-kobalt" />
                </div>
                <p className="mt-2 text-xs text-tinta/70">
                  2 halaman • 1.420 karakter diekstrak lokal di browser
                </p>
              </div>
            )}

            {langkahAktif === 1 && (
              <div className="space-y-3 rounded-2xl border border-tinta/12 bg-kertas p-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-tinta">
                    Uji Penyamaran Otomatis
                  </span>
                  <button
                    type="button"
                    onClick={() => setSimulasiSamarkan((prev) => !prev)}
                    className={`rounded-full px-3 py-1 text-xs font-semibold transition ${
                      simulasiSamarkan
                        ? "bg-kobalt text-white dark:text-[#10162a]"
                        : "border border-tinta/20 bg-lembar text-tinta"
                    }`}
                  >
                    {simulasiSamarkan ? "Tersamarkan: AKTIF" : "Tampilkan Asli"}
                  </button>
                </div>
                <p className="rounded-xl bg-lembar p-3 text-xs leading-relaxed text-tinta">
                  Kontak:{" "}
                  <span className="font-semibold text-kobalt">
                    {simulasiSamarkan ? "[email]" : "dimas.karya@gmail.com"}
                  </span>{" "}
                  |{" "}
                  <span className="font-semibold text-kobalt">
                    {simulasiSamarkan ? "[telepon]" : "0812-3456-7890"}
                  </span>{" "}
                  • Pengalaman kerja:{" "}
                  <span className="font-semibold text-siap">2023 – 2026</span>
                </p>
              </div>
            )}

            {langkahAktif === 2 && (
              <div className="space-y-2.5 rounded-2xl border border-tinta/12 bg-kertas p-4">
                <p className="text-xs font-semibold text-tinta/75">
                  Pilih posisi untuk memindahkan stabilo:
                </p>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => setPosisiSorotDemo("admin")}
                    className={`rounded-xl border px-3 py-1.5 text-xs font-semibold transition ${
                      posisiSorotDemo === "admin"
                        ? "border-kobalt bg-kobalt text-white dark:text-[#10162a]"
                        : "border-tinta/15 bg-lembar text-tinta"
                    }`}
                  >
                    Sales Admin
                  </button>
                  <button
                    type="button"
                    onClick={() => setPosisiSorotDemo("cs")}
                    className={`rounded-xl border px-3 py-1.5 text-xs font-semibold transition ${
                      posisiSorotDemo === "cs"
                        ? "border-kobalt bg-kobalt text-white dark:text-[#10162a]"
                        : "border-tinta/15 bg-lembar text-tinta"
                    }`}
                  >
                    Customer Service
                  </button>
                </div>
              </div>
            )}

            {langkahAktif === 3 && (
              <div className="space-y-2.5 rounded-2xl border border-tinta/12 bg-kertas p-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-tinta/75">
                    Klik kata kunci untuk mencoba salin:
                  </span>
                  <span className="text-xs font-semibold text-siap">
                    {kataDisalinDemo ? "Disalin ✓" : ""}
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {[
                    "Sales Admin",
                    "Operations Support",
                    "Customer Service",
                  ].map((kata) => (
                    <button
                      key={kata}
                      type="button"
                      onClick={() => handleSalinDemo(kata)}
                      className="rounded-lg border border-kobalt/30 bg-kobalt/10 px-2.5 py-1 text-xs font-semibold text-kobalt transition hover:bg-kobalt/20"
                    >
                      {kataDisalinDemo === kata ? `✓ ${kata}` : `${kata} ⧉`}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="lg:col-span-7">
            <div className="relative overflow-hidden rounded-2xl border border-tinta/12 bg-kertas latar-kertas-grid p-5 sm:p-7">
              <div className="mb-4 flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-tinta/25" />
                  <span className="h-2.5 w-2.5 rounded-full bg-tinta/25" />
                  <span className="h-2.5 w-2.5 rounded-full bg-tinta/25" />
                </div>
                <span className="rounded-full border border-tinta/15 bg-lembar px-3 py-0.5 text-[11px] font-semibold text-tinta/75">
                  Meja Kerja ArahKarier • {data.nomor}/04
                </span>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-12">
                <div className="rounded-2xl border border-tinta/12 bg-lembar p-4 shadow-sm sm:col-span-7">
                  <div className="flex items-center justify-between border-b border-tinta/10 pb-2.5">
                    <span className="text-xs font-bold text-tinta">
                      DOKUMEN CV (TINJAUAN)
                    </span>
                    <span className="rounded bg-stabilo px-2 py-0.5 text-[10px] font-bold text-[#17213a]">
                      {langkahAktif === 0
                        ? "PDF TEKS"
                        : langkahAktif === 1
                          ? "TERSAMARKAN"
                          : "TERVERIFIKASI"}
                    </span>
                  </div>

                  <div className="mt-3 space-y-2.5 text-xs leading-relaxed text-tinta/85">
                    <p className="font-semibold text-tinta">
                      DIMAS [NAMA DISEMBUNYIKAN] •{" "}
                      {simulasiSamarkan ? "[email]" : "dimas@email.com"}
                    </p>
                    <p>
                      •{" "}
                      {langkahAktif >= 2 && posisiSorotDemo === "admin" ? (
                        <mark className="sorotan-stabilo font-medium">
                          Mengelola pencatatan 80+ invoice penjualan mingguan
                          dan memantau status piutang.
                        </mark>
                      ) : (
                        "Mengelola pencatatan 80+ invoice penjualan mingguan dan memantau status piutang."
                      )}
                    </p>
                    <p>
                      •{" "}
                      {langkahAktif >= 2 && posisiSorotDemo === "cs" ? (
                        <mark className="sorotan-stabilo font-medium">
                          Melayani rata-rata 60+ transaksi pelanggan per hari
                          dengan selisih kas nol.
                        </mark>
                      ) : (
                        "Melayani rata-rata 60+ transaksi pelanggan per hari dengan selisih kas nol."
                      )}
                    </p>
                  </div>
                </div>

                <div className="flex flex-col justify-between gap-3 sm:col-span-5">
                  <div className="rounded-2xl border border-kobalt/25 bg-lembar p-4 shadow-sm">
                    <p className="text-[11px] font-semibold uppercase tracking-wide text-kobalt">
                      Rekomendasi Terpilih
                    </p>
                    <p className="mt-1 font-judul text-base font-bold text-tinta">
                      {posisiSorotDemo === "admin"
                        ? "Sales Admin"
                        : "Customer Service"}
                    </p>
                    <span className="mt-2 inline-block rounded-full border border-siap/35 bg-siap/12 px-2.5 py-0.5 text-[11px] font-semibold text-siap">
                      Siap dilamar
                    </span>
                  </div>

                  <div className="rounded-2xl border border-tinta/12 bg-lembar p-4">
                    <p className="text-[11px] font-semibold text-tinta/65">
                      Skill Bisa Dipindahkan
                    </p>
                    <p className="mt-1 text-xs font-semibold text-tinta">
                      Ketelitian Transaksi &amp; Komunikasi Pelanggan
                    </p>
                    <div className="mt-2 flex flex-wrap gap-1">
                      <span className="rounded bg-kertas px-2 py-0.5 text-[10px] text-tinta/80">
                        Account Support
                      </span>
                      <span className="rounded bg-kertas px-2 py-0.5 text-[10px] text-tinta/80">
                        Operations
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-tinta/10 bg-kertas/80 px-4 py-3.5 sm:px-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div
              role="tablist"
              aria-label="Pilih tahapan cara kerja"
              className="flex flex-1 gap-2 overflow-x-auto pb-1 sm:pb-0"
            >
              {DAFTAR_LANGKAH.map((step, index) => {
                const aktif = index === langkahAktif;
                return (
                  <button
                    key={step.nomor}
                    type="button"
                    role="tab"
                    aria-selected={aktif}
                    onClick={() => setLangkahAktif(index)}
                    className={`flex min-w-[130px] flex-1 flex-col rounded-xl border px-3.5 py-2 text-left transition ${
                      aktif
                        ? "border-kobalt bg-lembar shadow-xs"
                        : "border-transparent hover:border-tinta/15 hover:bg-lembar/60"
                    }`}
                  >
                    <span
                      className={`text-[11px] font-bold ${
                        aktif ? "text-kobalt" : "text-tinta/55"
                      }`}
                    >
                      {step.nomor}
                    </span>
                    <span
                      className={`text-xs font-semibold ${
                        aktif ? "text-tinta" : "text-tinta/75"
                      }`}
                    >
                      {step.labelPendek}
                    </span>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() =>
                setLangkahAktif((prev) => (prev + 1) % DAFTAR_LANGKAH.length)
              }
              className="shrink-0 rounded-xl border border-tinta/15 bg-lembar px-3.5 py-2 text-xs font-semibold text-tinta transition hover:border-kobalt hover:text-kobalt"
            >
              Lanjut →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}